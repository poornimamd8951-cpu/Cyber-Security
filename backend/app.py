import time
from collections import defaultdict, deque

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request

load_dotenv()

from checker import advice as A  # noqa: E402
from checker.analyzer import analyze  # noqa: E402

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB upload limit

HITS = defaultdict(deque)


def too_many(ip, limit=30, window=60):
    """Simple per-visitor limit so the Safe Browsing quota is not used up."""
    now, q = time.time(), HITS[ip]
    while q and now - q[0] > window:
        q.popleft()
    q.append(now)
    return len(q) > limit


def lang_of(value):
    return value if value in A.LANGS else "en"


@app.route("/")
@app.route("/login")
def login():
    return render_template("login.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.post("/api/check")
def api_check():
    data = request.get_json(silent=True) or {}
    lang = lang_of(data.get("lang"))
    if too_many(request.remote_addr):
        return jsonify(error=A.pick(A.ERRORS, "too_many", lang)), 429
    text = str(data.get("input", "")).strip()
    if not text:
        return jsonify(error=A.pick(A.ERRORS, "empty", lang)), 400
    return jsonify(analyze(text, lang))


@app.post("/api/check-image")
def api_check_image():
    lang = lang_of(request.form.get("lang"))
    if too_many(request.remote_addr, limit=10):
        return jsonify(error=A.pick(A.ERRORS, "too_many", lang)), 429
    file = request.files.get("image")
    if not file:
        return jsonify(error=A.pick(A.ERRORS, "empty", lang)), 400
    try:
        from checker.ocr import image_to_text
        text = image_to_text(file.read())
    except Exception:
        return jsonify(error=A.pick(A.ERRORS, "no_text", lang)), 422
    if len(text) < 5:
        return jsonify(error=A.pick(A.ERRORS, "no_text", lang)), 422
    return jsonify(analyze(text, lang))


if __name__ == "__main__":
    app.run(debug=True)