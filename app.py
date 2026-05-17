import json
import os
import re
import tempfile
from pathlib import Path

import docx2txt
import fitz
from flask import Flask, jsonify, render_template, request
from werkzeug.utils import secure_filename


BASE_DIR = Path(__file__).resolve().parent
JOBS_PATH = BASE_DIR / "jobs.json"
ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024


def load_jobs():
    with JOBS_PATH.open("r", encoding="utf-8") as file:
        return json.load(file)


def tokens_from_text(text):
    return set(re.findall(r"[a-z0-9]+", text.lower()))


def skill_found(skill, resume_tokens):
    parts = re.findall(r"[a-z0-9]+", skill.lower())
    compact = "".join(parts)
    return compact in resume_tokens or all(part in resume_tokens for part in parts)


def extract_text(upload):
    filename = secure_filename(upload.filename or "")
    suffix = Path(filename).suffix.lower()

    if suffix not in ALLOWED_EXTENSIONS:
        raise ValueError("Only PDF, DOCX and TXT files are supported.")

    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        upload.save(tmp.name)
        temp_path = tmp.name

    try:
        if suffix == ".pdf":
            with fitz.open(temp_path) as document:
                return "\n".join(page.get_text() for page in document)
        if suffix == ".docx":
            return docx2txt.process(temp_path) or ""
        with open(temp_path, "r", encoding="utf-8", errors="ignore") as file:
            return file.read()
    finally:
        os.unlink(temp_path)


def match_jobs(text):
    resume_tokens = tokens_from_text(text)
    matches = []

    for job in load_jobs():
        skills = job["skills"].lower().split()
        matched = sorted({skill for skill in skills if skill_found(skill, resume_tokens)})
        score = round((len(matched) / len(skills)) * 100) if skills else 0
        matches.append(
            {
                "title": job["title"],
                "score": score,
                "matched_skills": matched,
                "missing_skills": [skill for skill in skills if skill not in matched][:6],
            }
        )

    return sorted(matches, key=lambda item: item["score"], reverse=True)[:3]


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/analyze", methods=["POST"])
def analyze():
    name = (request.form.get("name") or "Candidate").strip()
    files = [file for file in request.files.getlist("resumes") if file.filename]

    if not files:
        return jsonify({"error": "Please upload at least one resume."}), 400

    results = []

    for upload in files:
        filename = secure_filename(upload.filename)
        try:
            text = extract_text(upload)
            word_count = len(text.split())
            results.append(
                {
                    "filename": filename,
                    "word_count": word_count,
                    "matches": match_jobs(text),
                    "preview": " ".join(text.split())[:240],
                }
            )
        except Exception as exc:
            results.append({"filename": filename, "error": str(exc)})

    return jsonify({"name": name, "results": results})


if __name__ == "__main__":
    app.run(debug=True)
