const ACHIEVEMENT_CATEGORIES = {
  COLECAO_EQUIPAMENTOS: { get name(){return gameT("rest.a786c6541198");}, icon: "🛡" },
  PRIMEIROS_PASSOS: { get name(){return gameT("rest.318f59b9332a");}, icon: "✧" },
  RARIDADE: { get name(){return gameT("rest.ae138fd8f977");}, icon: "🎲" },
  EXPLORACAO: { get name(){return gameT("play.exploracao");}, icon: "🗺" },
  EQUIPES: { get name(){return gameT("rest.fd41798ebd83");}, icon: "◈" },
  CHEFES: { get name(){return gameT("shortcut.bosses");}, icon: "♜" },
  CRIACAO: { get name(){return gameT("rest.5da53a7a65e3");}, icon: "🥚" },
  EVOLUCAO: { get name(){return gameT("play.evolucao");}, icon: "ϟ" },
  RENASCIMENTO: { get name(){return gameT("shortcut.rebirth");}, icon: "↻" },
  COLECAO: { get name(){return gameT("shortcut.collection");}, icon: "◈" },
  MISSOES: { get name(){return gameT("play.missoes");}, icon: "🧭" },
  COMBATE: { get name(){return gameT("more.group.combat.title");}, icon: "⚔" },
  CLA: { get name(){return gameT("rest.6bdd17e9215f");}, icon: "⚑" },
  EQUIPAMENTOS: { get name(){return gameT("play.equipamentos");}, icon: "⚒" },
};

function achievementRewardIcon(code) {
  if (code === "VIP_DAY_PASS") return "✦";
  if (code === "VIP_ENERGY_CHARGE") return "⚡";
  if (code === "ENERGY_CELL") return "🔋";
  if (code.startsWith("STORAGE_SLOT_")) return "▣";
  if (code.startsWith("XP_DISC_")) return "💿";
  if (code.startsWith("INCUBATOR_")) return "🥚";
  if (code === "RARITY_REROLL") return "🎲";
  if (code === "RARITY_PRESERVATION") return "💎";
  return "◈";
}

function achievementCard(entry) {
  const category = ACHIEVEMENT_CATEGORIES[entry.category] || { name: gameT("rest.66cf6b3683b0"), icon: "✧" };
  const available = entry.status === "AVAILABLE";
  const claimed = entry.status === "CLAIMED";
  const progress = Math.max(0, Math.min(entry.target, entry.progress));
  const percentage = Math.min(100, Math.floor(progress / Math.max(1, entry.target) * 100));
  const number = value => Number(value).toLocaleString(getGameLocale());
  const code = escapeHtml(entry.code);
  return `<article class="achievement-card ${available ? "achievement-ready" : ""} ${claimed ? "achievement-claimed" : ""}">
    <div class="achievement-card-top">
      <span class="achievement-category-icon" aria-hidden="true">${category.icon}</span>
      <span class="achievement-category-label">${category.name}</span>
      <span class="achievement-status ${available ? "is-ready" : ""}">${claimed ? gameT("rest.a3df5b6babaa") : available ? gameT("rest.44399d9c7331") : gameT("play.em.andamento")}</span>
    </div>
    <h3>${escapeHtml(gameContentField(entry, "name"))}</h3>
    <p class="achievement-description">${escapeHtml(gameContentField(entry, "description"))}</p>
    <div class="achievement-progress-label"><span>${claimed ? gameT("rest.6a57b6705db1") : available ? gameT("rest.3d8e9106ea2c") : gameT("rest.3dd321a06662")}</span><strong>${number(progress)} / ${number(entry.target)}</strong></div>
    <progress class="achievement-progress" max="${Number(entry.target)}" value="${progress}" aria-label="${escapeAttr(gameT("rest.9add6b04daad", {v13:(gameContentField(entry, "name"))}))}"></progress>
    <div class="achievement-rewards" aria-label="${escapeAttr(gameT("play.recompensas"))}">
      <span class="achievement-bits"><span aria-hidden="true">◉</span> ${number(entry.reward.bits)} <small>${escapeHtml("Bits")}</small></span>
      <span class="achievement-item"><span aria-hidden="true">${achievementRewardIcon(entry.reward.itemCode)}</span> ${escapeHtml(gameT("rest.484129e589e0", {v18:(number(entry.reward.quantity)),v19:(gameContentField(entry.reward, "itemName"))}))}</span>
    </div>
    <button type="button" class="achievement-claim" data-claim="${code}" ${available ? "" : "disabled"}>
      ${claimed ? gameT("rest.bd2cf85c0a47") : available ? gameT("rest.3c797d8ad266") : gameT("rest.c2013ad8e9c9", {v0:(percentage)})}
    </button>
  </article>`;
}

async function renderAchievementsPage() {
  const app = document.getElementById("app");
  showBottomNav("more");
  app.innerHTML = `<div class="page-container achievements-page">
    <header class="achievements-header"><div><p class="achievements-eyebrow">${escapeHtml(gameT("rest.bcaa0c71c437"))}</p><h2>${escapeHtml(gameT("nav.achievements"))}</h2>
      <p>${escapeHtml(gameT("rest.ae74a32225b9"))}</p></div><button type="button" class="achievement-back" data-back>${escapeHtml(gameT("rest.d9001543d9bc"))}</button></header>
    <section class="achievements-hero" aria-label="${escapeAttr(gameT("rest.94a4ab4c3768"))}">
      <div class="achievements-emblem" aria-hidden="true">🏆</div><div class="achievements-hero-copy"><span>${escapeHtml(gameT("rest.f8fc325c654d"))}</span><h3>${escapeHtml(gameT("rest.d7e034a95141"))}</h3>
      <p>${escapeHtml(gameT("rest.646e7a01c889"))}</p></div></section>
    <div data-achievements-body aria-live="polite"><p class="achievements-message">${escapeHtml(gameT("rest.de235e4ed092"))}</p></div>
  </div>`;
  const page = app.querySelector(".achievements-page");
  page.querySelector("[data-back]").onclick = () => navigateTo("more");
  const body = page.querySelector("[data-achievements-body]");
  let data;
  let category = "ALL", status = "ALL", search = "", claiming = false;

  function render() {
    const summary = data.summary;
    const updatedAt = data.lastUpdatedAt ? new Date(data.lastUpdatedAt).toLocaleString(getGameLocale()) : null;
    const updateLabel = updatedAt ? gameT("rest.2b4d7b834fcb", {v0:(updatedAt)}) : gameT("rest.9cc439cc1589");
    body.innerHTML = `<div class="achievements-sync" role="status">
      <span>${escapeHtml(updateLabel)}</span>
      <span>${escapeHtml(gameT("rest.6a79c1a4c61f", {v1:(data.updatePending ? gameT("rest.16cbb53ede21") : gameT("rest.06fa14ab3594"))}))}</span>
    </div><div class="achievements-stats">
      <div><span>${escapeHtml(gameT("rest.aca53c022feb"))}</span><strong>${summary.completed}<small> / ${summary.total}</small></strong></div>
      <div class="achievements-stat-ready"><span>${escapeHtml(gameT("rest.e50db180353e"))}</span><strong>${summary.available}</strong></div>
      <div><span>${escapeHtml(gameT("rest.52af7c30ac76"))}</span><strong>${summary.claimed}</strong></div>
    </div>
    <nav class="achievements-categories" aria-label="${escapeAttr(gameT("rest.d9f6185666e9"))}">
      <button type="button" data-category="ALL">${escapeHtml(gameT("rest.8a3c3440366a"))}</button>
      ${Object.entries(ACHIEVEMENT_CATEGORIES).filter(([key]) => data.achievements.some(e => e.category === key))
        .map(([key, value]) => `<button type="button" data-category="${key}">${value.icon} ${value.name}</button>`).join("")}
    </nav>
    <div class="achievements-toolbar"><label class="achievement-search"><span aria-hidden="true">⌕</span><input type="search" placeholder="${escapeAttr(gameT("rest.9103cfea6907"))}" aria-label="${escapeAttr(gameT("rest.8257206e7bb8"))}" data-search></label>
      <label class="achievement-filter"><span>${escapeHtml(gameT("rest.bae7d5be7082"))}</span><select data-status><option value="ALL">${escapeHtml(gameT("rest.a1beb7aea50e"))}</option><option value="AVAILABLE">${escapeHtml(gameT("rest.e50db180353e"))}</option><option value="IN_PROGRESS">${escapeHtml(gameT("play.em.andamento"))}</option><option value="CLAIMED">${escapeHtml(gameT("rest.e6dd4e38227a"))}</option></select></label>
      <button type="button" class="achievement-refresh" data-refresh>${escapeHtml(gameT("rest.de6fe1844ffa"))}</button></div>
    <p class="achievements-result-count" data-count></p><div class="achievements-grid" data-grid></div>
    <p class="achievements-footnote">${escapeHtml(gameT("rest.2b19e778efd5"))}</p>`;
    body.querySelector("[data-status]").value = status;
    body.querySelector("[data-search]").value = search;
    body.querySelectorAll("[data-category]").forEach(button => {
      button.onclick = () => { category = button.dataset.category; renderGrid(); };
    });
    body.querySelector("[data-search]").oninput = event => { search = event.target.value; renderGrid(); };
    body.querySelector("[data-status]").onchange = event => { status = event.target.value; renderGrid(); };
    body.querySelector("[data-refresh]").onclick = refresh;
    renderGrid();
  }

  function renderGrid() {
    const order = { AVAILABLE: 0, IN_PROGRESS: 1, CLAIMED: 2 };
    const entries = data.achievements.filter(e => (category === "ALL" || e.category === category)
      && (status === "ALL" || e.status === status)
      && `${e.name} ${e.description} ${e.reward.itemName}`.toLocaleLowerCase(getGameLocale()).includes(search.toLocaleLowerCase(getGameLocale())))
      .sort((a, b) => order[a.status] - order[b.status]);
    body.querySelectorAll("[data-category]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    });
    body.querySelector("[data-count]").textContent = gameT("rest.ab3f4590d11f", {v0:(entries.length),v1:(entries.length === 1 ? gameT("rest.f527969d396f") : gameT("rest.b2d4c19551df"))});
    body.querySelector("[data-grid]").innerHTML = entries.length ? entries.map(achievementCard).join("")
      : `<p class="achievements-message">${escapeHtml(gameT("rest.5e192f9152d1"))}</p>`;
    if (claiming) body.querySelectorAll("[data-claim]").forEach(button => { button.disabled = true; });
  }

  async function refresh() {
    const button = body.querySelector("[data-refresh]");
    if (button) { button.disabled = true; button.textContent = gameT("rest.82aa98b6a98e"); }
    try {
      const result = await apiGet("/players/me/achievements");
      if (!page.isConnected) return;
      data = result;
      render();
    } catch (error) {
      if (!page.isConnected) return;
      if (data) {
        showToast(error.message, "error");
        if (button) { button.disabled = false; button.textContent = gameT("rest.de6fe1844ffa"); }
      } else {
        body.innerHTML = `<div class="achievements-message"><p>${escapeHtml(gameT("rest.e9f3faaee033"))}</p><button type="button" class="achievement-refresh" data-retry>${escapeHtml(gameT("cycle.tentar.novamente"))}</button></div>`;
        body.querySelector("[data-retry]").onclick = refresh;
      }
    }
  }

  body.addEventListener("click", async event => {
    const button = event.target.closest("[data-claim]");
    if (!button || button.disabled || claiming) return;
    claiming = true;
    const code = button.dataset.claim;
    body.querySelectorAll("[data-claim]").forEach(entry => { entry.disabled = true; });
    button.textContent = gameT("rest.71ada499466f");
    try {
      const result = await apiPost(`/players/me/achievements/${encodeURIComponent(code)}/claim`);
      if (!page.isConnected) return;
      // Atualiza localmente antes de recarregar: falha de rede posterior não oferece novo resgate.
      const entry = data.achievements.find(item => item.code === code);
      if (entry && entry.status !== "CLAIMED") {
        entry.status = "CLAIMED";
        data.summary.available--;
        data.summary.claimed++;
      }
      showToast(result.message);
      claiming = false;
      render();
      await refresh();
    } catch (error) {
      if (page.isConnected) { showToast(error.message, "error"); claiming = false; renderGrid(); }
    } finally { claiming = false; }
  });

  await refresh();
}
