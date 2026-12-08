const API_BASE = "https://ai-megamate.onrender.com";

// 1. Tab Switching
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((sec) => sec.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(targetId).classList.add("active");
  });
});

// 2. Chatbot Messaging & Suggested Chips
const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const sendBtn = chatForm.querySelector("button");
const chips = document.querySelectorAll(".chip");

function appendMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

async function askMegaMate(question) {
  if (!question.trim()) return;

  appendMessage(question, "user");
  userInput.value = "";
  userInput.disabled = true;
  sendBtn.disabled = true;

  const thinkingMsg = appendMessage("Searching Mega College knowledge base...", "bot");

  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question }),
    });

    const data = await res.json();
    thinkingMsg.textContent = data.reply || "No response received.";
  } catch (err) {
    thinkingMsg.textContent =
      "Cannot reach backend at https://ai-megamate.onrender.com. Make sure Abishek has started 'python app.py'.";
  } finally {
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => askMegaMate(chip.textContent));
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  askMegaMate(userInput.value);
});

// 3. Load Cards from Flask /api/data (with fallback if offline)
const fallbackData = {
  notices: [
    {
      title: "Upcoming Terminal Examination",
      meta: "Exam Cell",
      desc: "Start Flask backend to sync live notices from college_data.json.",
    },
  ],
  academics: [
    {
      title: "Computer Science & IT",
      meta: "Departments",
      desc: "Start Flask backend to sync academic resources from college_data.json.",
    },
  ],
  campus: [
    {
      title: "Computer Laboratory",
      meta: "3rd Floor, Block A",
      desc: "Start Flask backend to sync campus facilities from college_data.json.",
    },
  ],
};

function renderCards(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <h3>${item.title}</h3>
        <div class="meta">${item.meta}</div>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join("");
}

async function loadCampusSections() {
  try {
    const res = await fetch(`${API_BASE}/api/data`);
    if (!res.ok) throw new Error("Failed to fetch /api/data");
    const data = await res.json();

    renderCards("notices-list", data.notices || fallbackData.notices);
    renderCards("academics-list", data.academics || fallbackData.academics);
    renderCards("campus-list", data.campus || fallbackData.campus);
  } catch (err) {
    renderCards("notices-list", fallbackData.notices);
    renderCards("academics-list", fallbackData.academics);
    renderCards("campus-list", fallbackData.campus);
  }
}

loadCampusSections();

// 4. Logo Click -> Navigate to Separate Admin Login Page
const logoBtn = document.getElementById("logo-btn");
if (logoBtn) {
  logoBtn.addEventListener("click", () => {
    window.location.href = "./login\\login.html";
  });
}

// 5. Dark / Light Mode Toggle (#theme-toggle)
const themeToggle = document.getElementById("theme-toggle");
const SAVED_THEME_KEY = "megamate_theme";

function applyTheme(mode) {
  const isLight = mode === "light";
  document.body.classList.toggle("light-mode", isLight);
  if (themeToggle) {
    themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
  }
}

const initialTheme = localStorage.getItem(SAVED_THEME_KEY) || "dark";
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
    localStorage.setItem(SAVED_THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}