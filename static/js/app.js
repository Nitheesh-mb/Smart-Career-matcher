const form = document.getElementById("form");
const loading = document.getElementById("loading");
const results = document.getElementById("results");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderError(message) {
  results.replaceChildren(element("div", "alert", message));
}

function renderMatches(matches) {
  const list = element("div", "matches");

  matches.forEach((match) => {
    const item = element("article", "match");
    const top = element("div", "match-top");
    top.append(element("strong", "", match.title), element("span", "score", `${match.score}%`));

    const skills = match.matched_skills.length
      ? match.matched_skills.join(", ")
      : "No listed skills found yet";

    item.append(top, element("p", "", `Matched skills: ${skills}`));
    list.append(item);
  });

  return list;
}

function renderResults(data) {
  const heading = element("h2", "", `Results for ${data.name}`);
  const output = element("div", "result-list");

  data.results.forEach((resume) => {
    const card = element("article", "result-card");
    card.append(element("h3", "", resume.filename));

    if (resume.error) {
      card.append(element("p", "error", resume.error));
    } else {
      card.append(element("p", "meta", `${resume.word_count} words found`));
      card.append(renderMatches(resume.matches));
      if (resume.preview) card.append(element("p", "preview", resume.preview));
    }

    output.append(card);
  });

  results.replaceChildren(heading, output);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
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
  }
});
