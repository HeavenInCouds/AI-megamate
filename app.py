import json
import os
from pathlib import Path
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from ai_service import generate_campus_reply

load_dotenv()

FRONTEND_DIR = Path(__file__).resolve().parent / "MEGAMATE"
DATA_FILE = Path(__file__).resolve().parent / "campus_data.json"

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")
CORS(app)


def load_campus_data() -> dict:
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


@app.route("/", methods=["GET"])
def serve_index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/<path:filename>", methods=["GET"])
def serve_frontend_file(filename):
    target = FRONTEND_DIR / filename
    if target.is_file():
        return send_from_directory(FRONTEND_DIR, filename)
    return jsonify({"error": "File not found"}), 404


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "MegaMate Backend"})


@app.route("/api/campus", methods=["GET"])
def get_campus_data():
    return jsonify(load_campus_data())


@app.route("/api/chat", methods=["POST"])
def chat():
    body = request.get_json(silent=True) or {}
    user_message = (body.get("message") or "").strip()

    if not user_message:
        return jsonify({"error": "Message cannot be empty."}), 400

    campus_data = load_campus_data()
    reply = generate_campus_reply(user_message, campus_data)

    return jsonify({
        "reply": reply,
        "suggested_questions": campus_data.get("suggested_questions", []),
    })


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)