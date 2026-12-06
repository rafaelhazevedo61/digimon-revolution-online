let trainerGuideGeneration = 0;

async function renderTrainerGuidePage() {
  const generation = ++trainerGuideGeneration;
  showBottomNav("more");
  const app = document.getElementById("app");
  app.innerHTML = `<div class="page-container trainer-guide-page" aria-busy="true">${escapeHtml(gameT("rest.81870f08c1e8"))}</div>`;
  const root = app.firstElementChild;
  const live = () => generation === trainerGuideGeneration && app.contains(root);
  let data, busy = false;
  try {
    data = await apiGet("/tutorial/guide");
    if (live()) draw();
  } catch (error) { if (live()) showError(error); }

  function showError(error) {
    root.removeAttribute("aria-busy");
    root.innerHTML = `<h1>${escapeHtml(gameT("nav.trainer-guide"))}</h1><p role="alert"></p><button type="button" class="btn-primary">${escapeHtml(gameT("cycle.tentar.novamente"))}</button>`;
    root.querySelector("p").textContent = error.message;
    root.querySelector("button").onclick = renderTrainerGuidePage;
  }
  function topicCard(topic, recommended = false) {
    return `<article class="guide-topic ${recommended ? "is-recommended" : ""} ${topic.read ? "is-read" : ""}">
      <div class="guide-topic-heading"><h3>${escapeHtml(gameContentField(topic, "title"))}</h3><span>${topic.read ? gameT("rest.c2563a0887b2") : topic.available ? gameT("play.disponivel") : gameT("rest.6fba005efb4c")}</span></div>
      <p>${escapeHtml(gameContentField(topic, "description"))}</p>
      ${!topic.available ? `<small>${escapeHtml(gameT("rest.9eb589e01d45", {v0:(gameContentField(topic, "unlockHint"))}))}</small>` : `<div class="guide-actions"><button type="button" class="btn-primary" data-guide-route="${escapeAttr(topic.route)}">${escapeHtml(gameT("rest.3880f7287507"))}</button>${!topic.read ? `<button type="button" class="btn-secondary" data-guide-read="${escapeAttr(topic.code)}">${escapeHtml(gameT("play.entendi"))}</button>` : ""}</div>`}
    </article>`;
  }
  function draw() {
    root.removeAttribute("aria-busy");
    const next = data.topics.find(topic => topic.available && !topic.read);
    const groups = [...new Set(data.topics.map(topic => topic.group))];
    root.innerHTML = `<header class="guide-header"><div><p class="guide-eyebrow">${escapeHtml(gameT("rest.ade355f49c6b"))}</p><h1>${escapeHtml(gameT("nav.trainer-guide"))}</h1><p>${escapeHtml(gameT("rest.1ba721ee74ce"))}</p></div><button type="button" class="btn-secondary" data-guide-back>${escapeHtml(gameT("common.back"))}</button></header>
      <section id="tutorial-card">${data.initial.finished ? `<div class="guide-finished"><strong>${escapeHtml(gameT("rest.98e895db2528"))}</strong><p>${escapeHtml(gameT("rest.66a20dea9284"))}</p></div>` : renderTutorialCard(data.initial)}</section>
      <section class="guide-discovery-header"><h2>${escapeHtml(gameT("rest.f17c15c184c2"))}</h2><p>${escapeHtml(gameT("rest.e1e4cbcde488", {v6:(data.readTopics),v7:(data.totalTopics)}))}</p><progress value="${data.readTopics}" max="${data.totalTopics}" aria-label="${escapeAttr(gameT("rest.788af940fdb8"))}"></progress><p>${escapeHtml(gameT("rest.a6d7049c325a"))}</p></section>
      ${next ? `<section aria-label="${escapeAttr(gameT("rest.16e260e6cdf9"))}"><p class="guide-eyebrow">${escapeHtml(gameT("rest.16e260e6cdf9"))}</p>${topicCard(next, true)}</section>` : `<p class="guide-finished">${data.readTopics === data.totalTopics ? gameT("rest.89dd74c505ae") : gameT("rest.549e44be0ee6")}</p>`}
      <p class="guide-achievement-note">${escapeHtml(gameT("rest.024de4972c4d"))} <button type="button" class="btn-secondary" data-guide-achievements>${escapeHtml(gameT("nav.achievements"))}</button>${escapeHtml(gameT("rest.d034871bc981"))}</p><div id="guide-read-error" role="alert"></div>
      ${groups.map(group => { const topics = data.topics.filter(topic => topic.group === group); return `<details class="guide-group"><summary>${escapeHtml(group)} <span>${escapeHtml(gameT("rest.4bba73361655", {v1:(topics.filter(topic => topic.read).length),v2:(topics.length)}))}</span></summary><div class="guide-grid">${topics.map(topic => topicCard(topic)).join("")}</div></details>`; }).join("")}`;
    root.querySelector("[data-guide-achievements]").onclick = () => navigateTo("achievements");
    root.querySelector("[data-guide-back]").onclick = () => navigateTo("dashboard");
    root.querySelectorAll("[data-guide-route]").forEach(button => button.onclick = () => {
      const route = button.dataset.guideRoute;
      navigateTo(route, route === "ranking" ? { tab: "players" } : {});
    });
    root.querySelectorAll("[data-guide-read]").forEach(button => button.onclick = async () => {
      if (busy) return;
      busy = true;
      root.querySelectorAll("[data-guide-read]").forEach(b => b.disabled = true);
      try {
        const updated = await apiPost(`/tutorial/guide/${encodeURIComponent(button.dataset.guideRead)}/acknowledge`);
        if (live()) { data = updated; draw(); }
      } catch (error) {
        if (live()) {
          root.querySelector("#guide-read-error").textContent = error.message;
          root.querySelectorAll("[data-guide-read]").forEach(b => b.disabled = false);
        }
      } finally { busy = false; }
    });
  }
}
