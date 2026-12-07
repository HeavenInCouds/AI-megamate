def generate_campus_reply(user_message: str, campus_context: dict) -> str:
    q = user_message.lower().strip()
    info = campus_context.get("college_info", {})
    facilities = campus_context.get("facilities", [])
    notices = campus_context.get("notices", [])
    resources = campus_context.get("academic_resources", [])

    # Match specific facility names first
    for fac in facilities:
        if fac["name"].lower() in q:
            return f"{fac['name']} is at {fac['location']}. {fac['details']}"

    if any(word in q for word in ["lab", "library", "where", "office", "admin", "room", "map"]):
        lines = [f"- {f['name']} ({f['location']}): {f['details']}" for f in facilities]
        return "Here are the campus facilities:\n" + "\n".join(lines)

    if any(word in q for word in ["notice", "exam", "admit", "hackathon", "news", "schedule"]):
        lines = [f"- [{n['date']}] {n['title']}: {n['details']}" for n in notices]
        return "Here are the latest notices:\n" + "\n".join(lines)

    if any(word in q for word in ["subject", "course", "program", "note", "book", "syllabus"]):
        lines = [
            f"- {r['program']}: {', '.join(r['subjects'])}. {r['notes_info']}"
            for r in resources
        ]
        return "Here is the academic info:\n" + "\n".join(lines)

    if any(word in q for word in ["time", "hour", "open", "email", "contact", "address"]):
        return (
            f"{info.get('name', 'Mega College')} is located at {info.get('location', 'Lalitpur')}. "
            f"Office hours: {info.get('office_hours', 'Sunday - Friday, 7:00 AM - 4:00 PM')}. "
            f"Email: {info.get('contact_email', 'info@megacollege.edu.np')}."
        )

    return (
        f"I can help with {info.get('name', 'Mega College')} locations, notices, office hours, and subjects. "
        "Try asking: 'Where is the computer lab?' or 'What are the latest notices?'"
    )