const form = document.getElementById("form");
const loading = document.getElementById("loading");
const results = document.getElementById("results");
const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("resumes");
const fileSelected = document.getElementById("file-selected");
const fileCount = document.getElementById("file-count");
const submitBtn = document.getElementById("submit-btn");

/* ---------- Helpers ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Drag & Drop ---------- */

["dragenter", "dragover"].forEach((evt) =>
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  })
);

["dragleave", "drop"].forEach((evt) =>
  dropZone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
  })
);

dropZone.addEventListener("drop", (e) => {
  if (e.dataTransfer.files.length) {
    fileInput.files = e.dataTransfer.files;
    updateFileUI();
  }
});

fileInput.addEventListener("change", updateFileUI);

function updateFileUI() {
  const count = fileInput.files.length;
  if (count > 0) {
    fileSelected.hidden = false;
    fileCount.textContent =
      count === 1
        ? `${fileInput.files[0].name}`
        : `${count} files selected`;
    dropZone.querySelector(".file-drop-content").style.display = "none";
  } else {
    fileSelected.hidden = true;
    dropZone.querySelector(".file-drop-content").style.display = "";
  }
}

/* ---------- Render Helpers ---------- */

function renderError(message) {
  results.replaceChildren(el("div", "error", message));
}

function scoreColor(score) {
  if (score >= 70) return "score score-high";
  if (score >= 40) return "score score-mid";
  return "score score-low";
}

function renderMatches(matches) {
  const list = el("div", "matches");

  matches.forEach((match) => {
    const item = el("article", "match");
    const top = el("div", "match-top");
    top.append(
      el("h4", "", match.title),
      el("span", scoreColor(match.score), `${match.score}%`)
    );

    const skillsRow = el("div", "skills-row");
    const matchedSkills = match.matched_skills;
    const missingSkills = match.missing_skills || [];

    if (matchedSkills.length) {
      matchedSkills.forEach((s) => {
        skillsRow.append(el("span", "skill-tag matched", s));
      });
    }
    if (missingSkills.length) {
      missingSkills.forEach((s) => {
        skillsRow.append(el("span", "skill-tag missing", s));
      });
    }

    item.append(top, skillsRow);
    list.append(item);
  });

  return list;
}

function renderResults(data) {
  const heading = el("h2", "results-heading", `Results for ${data.name}`);
  const output = el("div", "result-list");

  data.results.forEach((resume, idx) => {
    const card = el("article", "result-card");
    card.style.animationDelay = `${idx * 0.1}s`;

    card.append(el("h3", "result-card-title", resume.filename));

    if (resume.error) {
      card.append(el("p", "error", resume.error));
    } else {
      card.append(el("p", "meta", `${resume.word_count} words extracted`));
      card.append(renderMatches(resume.matches));
      if (resume.preview) {
        const pre = el("p", "preview", resume.preview);
        card.append(pre);
      }
    }

    output.append(card);
  });

  results.replaceChildren(heading, output);
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Submit ---------- */

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitBtn.disabled = true;
  submitBtn.querySelector("span").textContent = "Analyzing…";
  loading.hidden = false;
  results.replaceChildren();

  try {
    const response = await fetch("/analyze", {
      method: "POST",
      body: new FormData(form),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to analyze the selected files.");
    }

    renderResults(data);
  } catch (error) {
    renderError(error.message);
  } finally {
    loading.hidden = true;
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = "Analyze Resumes";
  }
});
