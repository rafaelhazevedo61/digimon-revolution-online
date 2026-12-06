let rankTab = "power";
let rankPage = 0;
let rankEntries = [];
let rankLoading = false;
let rankHasMore = true;
let rankGeneration = 0;
let rankSearch = "";
let rankSearchTimeout = null;
let rankArenaMode = "current";
let rankArenaStatistics = null;
let rankTrainerData = null;
let rankTrainerMode = "overall";
const RANK_PAGE_SIZE = 10;

async function renderRankingPage(params = {}) {
  const app = document.getElementById("app");
  rankGeneration++;
  rankLoading = false;
  clearTimeout(rankSearchTimeout);
  rankTrainerData = null;
  rankTrainerMode = "overall";
  showBottomNav("more");

  const validTabs = ["players", "power", "rebirth", "arena", "clans"];
  rankTab = validTabs.includes(params.tab) ? params.tab : "power";
  rankPage = 0;
  rankSearch = "";
  rankEntries = [];
  rankHasMore = true;
  rankArenaMode = "current";
  rankArenaStatistics = null;

  app.innerHTML = `
    <div class="page-container">
      <h2 class="text-lg font-bold mb-4 px-1">${escapeHtml(gameT("rest.c9cbae9adf38"))}</h2>

      <div class="flex flex-wrap gap-2 mb-4" id="rank-tabs">
        <button class="tab-btn ${rankTab === "players" ? "active" : ""}" data-tab="players" onclick="rankSwitchTab(\'players\')">${escapeHtml(gameT("rest.c702ea656c01"))}</button>
        <button class="tab-btn ${rankTab === "power" ? "active" : ""}" data-tab="power" onclick="rankSwitchTab('power')">${escapeHtml(gameT("rest.60d2d92759b7"))}</button>
        <button class="tab-btn ${rankTab === "rebirth" ? "active" : ""}" data-tab="rebirth" onclick="rankSwitchTab('rebirth')">${escapeHtml(gameT("rest.89992da5b314"))}</button>
        <button class="tab-btn ${rankTab === "arena" ? "active" : ""}" data-tab="arena" onclick="rankSwitchTab('arena')">${escapeHtml("Arena")}</button>
        <button class="tab-btn ${rankTab === "clans" ? "active" : ""}" data-tab="clans" onclick="rankSwitchTab('clans')">${escapeHtml(gameT("shortcut.clans"))}</button>
      </div>

      <div id="rank-arena-toggle" class="${rankTab === "arena" ? "flex" : "hidden"} gap-2 mb-4">
        <button class="tab-btn text-xs ${rankArenaMode === "current" ? "active" : ""}" data-arena-mode="current" onclick="rankSwitchArenaMode('current')">${escapeHtml(gameT("play.atual"))}</button>
        <button class="tab-btn text-xs ${rankArenaMode === "season" ? "active" : ""}" data-arena-mode="season" onclick="rankSwitchArenaMode('season')">${escapeHtml(gameT("rest.b11349f63682"))}</button>
      </div>

      <div id="rank-trainer-toggle" class="${rankTab === "players" ? "flex" : "hidden"} gap-2 mb-4" aria-label="${escapeAttr(gameT("rest.79fe9db8d7b4"))}">
        <button class="tab-btn active" data-trainer-mode="overall" onclick="rankSwitchTrainerMode('overall')">${escapeHtml(gameT("rest.b6748d4ef8da"))}</button>
        <button class="tab-btn" data-trainer-mode="weekly" onclick="rankSwitchTrainerMode('weekly')">${escapeHtml(gameT("rest.b8ea79387a11"))}</button>
      </div>
      <div class="mb-4" id="rank-search-wrap">
        <input
          id="rank-search"
          type="text"
          placeholder="${rankTab === "players" ? gameT("rest.e5fbf05f687a") : rankTab === "power" ? gameT("rest.e5a400071db0") : gameT("rest.e9720fcd7138")}"
          class="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          value="${escapeHtml(rankSearch)}"
          ${["power", "players"].includes(rankTab) ? "" : "disabled"} ${rankTab === "players" ? 'maxlength="50"' : ""}
          oninput="rankOnSearchInput(this.value)"
        />
      </div>

      <div id="rank-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>

      <div id="rank-pagination" class="mt-4"></div>
    </div>
  `;

  await rankLoadPage();
}

function rankSwitchTab(tab) {
  clearTimeout(rankSearchTimeout);
  rankTrainerData = null;
  rankTrainerMode = "overall";
  rankTab = tab;
  rankPage = 0;
  rankSearch = "";
  rankEntries = [];
  rankHasMore = true;
  rankArenaMode = "current";
  rankArenaStatistics = null;
  rankGeneration++;
  rankLoading = false;

  document.querySelectorAll("#rank-tabs .tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });

  const arenaToggle = document.getElementById("rank-arena-toggle");
  if (arenaToggle) {
    arenaToggle.classList.toggle("hidden", tab !== "arena");
    arenaToggle.classList.toggle("flex", tab === "arena");
  }
  document.querySelectorAll("#rank-arena-toggle .tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.arenaMode === rankArenaMode);
  });

  const trainerToggle = document.getElementById("rank-trainer-toggle");
  if (trainerToggle) {
    trainerToggle.classList.toggle("hidden", tab !== "players");
    trainerToggle.classList.toggle("flex", tab === "players");
    trainerToggle.querySelectorAll("button").forEach(button => button.classList.toggle("active", button.dataset.trainerMode === rankTrainerMode));
  }
  const searchInput = document.getElementById("rank-search");
  if (searchInput) {
    searchInput.value = "";
    searchInput.disabled = !["power", "players"].includes(tab);
    if (tab === "players") searchInput.maxLength = 50; else searchInput.removeAttribute("maxlength");
    searchInput.placeholder = tab === "players" ? gameT("rest.e5fbf05f687a") : tab === "power" ? gameT("rest.e5a400071db0") : gameT("rest.e9720fcd7138");
  }

  rankLoadPage();
}

function rankSwitchTrainerMode(mode) {
  if (rankTab !== "players" || !["overall", "weekly"].includes(mode)) return;
  clearTimeout(rankSearchTimeout);
  rankTrainerMode = mode;
  rankPage = 0;
  rankTrainerData = null;
  rankSearch = (document.getElementById("rank-search")?.value || rankSearch).trim();
  rankGeneration++;
  rankLoading = false;
  document.querySelectorAll("[data-trainer-mode]").forEach(button => button.classList.toggle("active", button.dataset.trainerMode === mode));
  rankLoadPage();
}

function rankSwitchArenaMode(mode) {
  if (!["current", "season"].includes(mode) || rankTab !== "arena") return;
  rankArenaMode = mode;
  rankPage = 0;
  rankEntries = [];
  rankHasMore = true;
  rankArenaStatistics = null;
  rankGeneration++;
  rankLoading = false;

  document.querySelectorAll("#rank-arena-toggle .tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.arenaMode === mode);
  });

  rankLoadPage();
}

function rankOnSearchInput(value) {
  clearTimeout(rankSearchTimeout);
  if (!["power", "players"].includes(rankTab)) return;
  const tab = rankTab;
  const root = document.getElementById("rank-content");
  rankGeneration++;
  rankLoading = false;
  rankSearchTimeout = setTimeout(() => {
    if (rankTab !== tab || !root?.isConnected) return;
    rankSearch = value.trim();
    rankPage = 0;
    rankLoadPage();
  }, 300);
}

function rankChangePage(delta) {
  if (rankLoading) return;
  rankPage = Math.max(0, rankPage + delta);
  rankLoadPage();
}

async function rankLoadPage() {
  if (rankLoading) return;
  rankLoading = true;
  const gen = ++rankGeneration;
  const tab = rankTab;
  const arenaMode = rankArenaMode;

  const content = document.getElementById("rank-content");
  if (rankPage === 0) {
    content.innerHTML = `<div class="card animate-pulse"><div class="h-32"></div></div>`;
  }

  const params = { page: rankPage, size: RANK_PAGE_SIZE };
  if (tab === "players") params.mode = rankTrainerMode;
  if (["power", "players"].includes(rankTab) && rankSearch) {
    params.search = rankSearch;
  }

  try {
    let data;
    if (tab === "arena") {
      const rankingRequest = apiGet(
        arenaMode === "season" ? "/arena/season-ranking" : "/arena/ranking",
        params
      );
      const statisticsRequest = arenaMode === "current"
        ? apiGet("/arena/statistics").catch(() => null)
        : Promise.resolve(null);
      const [ranking, statistics] = await Promise.all([rankingRequest, statisticsRequest]);
      data = ranking || [];
      if (gen === rankGeneration) rankArenaStatistics = statistics;
    } else if (tab === "clans") {
      data = await apiGet("/clans/ranking", params);
    } else {
      data = await apiGet(`/ranking/${tab}`, params);
    }
    if (gen !== rankGeneration || !content.isConnected) return;
    if (tab === "players") {
      rankTrainerData = data;
      rankEntries = data.entries || [];
      rankHasMore = Boolean(data.hasNext);
      rankRender();
      return;
    }
    rankEntries = tab === "clans" ? (data.content || []) : (data || []);
    rankHasMore = tab === "clans" ? !data.last : rankEntries.length === RANK_PAGE_SIZE;
    rankRender();
  } catch (err) {
    if (gen !== rankGeneration) return;
    content.innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  } finally {
    if (gen === rankGeneration) rankLoading = false;
  }
}

function rankRender() {
  const content = document.getElementById("rank-content");
  const pagination = document.getElementById("rank-pagination");

  if (rankTab === "players") {
    content.innerHTML = trainerRankingContent(rankTrainerData);
    bindTrainerProfileLinks(content);
  } else if (rankTab === "arena") {
    const summary = rankArenaMode === "current" && rankArenaStatistics
      ? `<div class="arena-ranking-summary"><div class="arena-summary-title">${escapeHtml(gameT("rest.ca8f63510586"))}</div><div class="arena-summary-grid"><div><span>${escapeHtml(gameT("rest.8b0fcd0c1f89"))}</span><strong class="${rankArenaStatistics.netPoints >= 0 ? "is-positive" : "is-negative"}">${Number(rankArenaStatistics.netPoints || 0).toLocaleString(getGameLocale())}</strong></div><div><span>${escapeHtml(gameT("rest.ad418b90a874"))}</span><strong>${Number(rankArenaStatistics.pointsWon || 0).toLocaleString(getGameLocale())}</strong></div><div><span>${escapeHtml(gameT("rest.370da8ac446e"))}</span><strong class="is-negative">${Number(rankArenaStatistics.pointsLost || 0).toLocaleString(getGameLocale())}</strong></div></div></div>`
      : "";

    if (rankEntries.length === 0) {
      content.innerHTML = `${summary}<p class="text-slate-400 text-sm text-center py-8">${escapeHtml(gameT("rest.6b289122573a"))}</p>`;
      if (pagination) pagination.innerHTML = "";
      return;
    }

    const myPlayerId = getPlayerId();
    const html = rankEntries.map(e => {
      const posIcon = e.position === 1 ? "🥇" : e.position === 2 ? "🥈" : e.position === 3 ? "🥉" : `#${e.position}`;
      const isMine = myPlayerId && e.playerId === myPlayerId;
      if (rankArenaMode === "season") {
        return `<article class="arena-ranking-row ${isMine ? "is-mine" : ""}"><span class="arena-ranking-position">${posIcon}</span><div class="arena-ranking-identity"><strong>@${escapeHtml(e.playerName)}</strong>${isMine ? `<span class="arena-you-badge">${escapeHtml(gameT("rest.4e55c9bfde76"))}</span>` : ""}<p><span class="is-positive">${escapeHtml(gameT("rest.3e19cd316fc5", {v4:(e.wins)}))}</span> / <span class="is-negative">${escapeHtml(gameT("rest.f2b598d963e3", {v5:(e.losses)}))}</span> ${escapeHtml(gameT("rest.4186f931443d", {v6:(Number(e.pointsWon || 0).toLocaleString(getGameLocale())),v7:(Number(e.pointsLost || 0).toLocaleString(getGameLocale()))}))}</p></div><strong class="arena-ranking-score">${Number(e.netPoints || 0).toLocaleString(getGameLocale())}<small>${escapeHtml("pts")}</small></strong></article>`;
      }
      return `<article class="arena-ranking-row ${isMine ? "is-mine" : ""}"><span class="arena-ranking-position">${posIcon}</span><div class="arena-ranking-identity"><div class="arena-ranking-name-row"><strong>${escapeHtml(e.digimonName)}</strong>${arenaTierBadge(e.tier)}${isMine ? `<span class="arena-you-badge">${escapeHtml(gameT("rest.4e55c9bfde76"))}</span>` : ""}</div><p>${escapeHtml(gameT("rest.186b37351657", {v5:(e.playerName),v6:(ARENA_STAGE_LABELS[e.stage] || e.stage),v7:(e.level)}))} <span class="is-positive">${escapeHtml(gameT("rest.1ac91fa0efcd", {v8:(e.wins)}))}</span> / <span class="is-negative">${escapeHtml(gameT("rest.db9d8b2550b7", {v9:(e.losses)}))}</span></p></div><strong class="arena-ranking-score">${Number(e.rating || 0).toLocaleString(getGameLocale())}<small>${escapeHtml("pts")}</small></strong></article>`;
    }).join("");
    content.innerHTML = `${summary}${html}`;
  } else if (rankTab === "clans") {
    if (rankEntries.length === 0) {
      content.innerHTML = `<p class="text-slate-400 text-sm text-center py-8">${escapeHtml(gameT("rest.93812859df74"))}</p>`;
      if (pagination) pagination.innerHTML = "";
      return;
    }

    content.innerHTML = rankEntries.map(e => {
      const posIcon = e.position === 1 ? "🥇" : e.position === 2 ? "🥈" : e.position === 3 ? "🥉" : `<span class="text-slate-500 font-bold text-sm">#${e.position}</span>`;
      return `
        <article class="clan-ranking-row" onclick="clanShowPreview('${e.id}')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' ') { event.preventDefault(); clanShowPreview('${e.id}'); }">
          <div class="clan-ranking-position">${posIcon}</div>
          <div class="clan-ranking-identity"><p class="clan-ranking-name">${escapeHtml(gameContentField(e, "name"))} <span>${escapeHtml(e.tag)}</span></p><p class="clan-ranking-members">${escapeHtml(gameT("rest.cf6e5dad71dc", {v5:(e.memberCount)}))}</p></div>
          <div class="clan-ranking-power"><span>${escapeHtml(gameT("rest.8230abfdbc38"))}</span><strong>${Number(e.totalPower || 0).toLocaleString(getGameLocale())}</strong></div>
          <div class="clan-icon-button" aria-hidden="true">◉</div>
        </article>
      `;
    }).join("");
  }

  if (rankTab === "arena" || rankTab === "clans" || rankTab === "players") {
    if (pagination) {
      pagination.innerHTML = `
        <div class="flex justify-between items-center gap-2">
          <button class="btn-secondary text-xs" ${rankPage <= 0 ? "disabled" : ""} onclick="rankChangePage(-1)">${escapeHtml(gameT("rest.87b0f80933cd"))}</button>
          <span class="text-sm text-slate-400">${escapeHtml(gameT("rest.de0702817884", {v2:(rankPage + 1)}))}</span>
          <button class="btn-secondary text-xs" ${!rankHasMore ? "disabled" : ""} onclick="rankChangePage(1)">${escapeHtml(gameT("rest.55175a216b97"))}</button>
        </div>
      `;
    }
    return;
  }

  if (rankEntries.length === 0) {
    const emptyMsg = rankTab === "rebirth"
      ? gameT("rest.559c7d7ea3ff")
      : rankSearch
        ? gameT("rest.9837e6348867")
        : gameT("rest.2dda7a4378b6");
    content.innerHTML = `<p class="text-slate-400 text-sm text-center py-8">${emptyMsg}</p>`;
    if (pagination) pagination.innerHTML = "";
    return;
  }

  const stageMap = { BABY: "Baby", BABY_II: "Baby II", ROOKIE: "Rookie", CHAMPION: "Champion", ULTIMATE: "Ultimate", MEGA: "Mega" };
  const myPlayerId = getPlayerId();

  let html = rankEntries.map(e => {
    const posIcon = e.position === 1 ? "🥇" : e.position === 2 ? "🥈" : e.position === 3 ? "🥉" : `<span class="text-slate-500 font-bold text-sm">#${e.position}</span>`;
    const stage = stageMap[e.digimonStage] || e.digimonStage;
    const gradeBadge = rankGradeBadge(e.grade);
    const isOwn = e.playerId === myPlayerId;
    const power = rankTab === "power" ? e.power : null;

    const detail = rankTab === "power"
      ? `<span class="text-amber-400 font-bold">⚔ ${Number(e.power || 0).toLocaleString(getGameLocale())}</span>`
      : `<span class="text-amber-400 font-bold">${escapeHtml(gameT("rest.bf0c905d5c3c", {v0:(e.rebirthCount)}))}</span>`;

    return `
      <div class="card-sm mb-2 flex items-center gap-3 cursor-pointer ${isOwn ? "border-cyan-500 bg-cyan-950/30" : ""}" onclick="rankShowPreview('${e.digimonId}', ${power ?? 'null'})">
        <div class="w-8 text-center text-lg">${posIcon}</div>
        ${renderDigimonVisual(e.imageUrl, e.digimonStage, "w-12 h-12", "text-3xl")}
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <p class="font-bold text-sm truncate">${escapeHtml(e.digimonName)}</p>
            ${detail}
          </div>
          <div class="flex gap-2 mt-1 flex-wrap">
            <span class="badge badge-${e.digimonStage.toLowerCase()}">${stage}</span>
            <span class="badge ${gradeBadge}">${escapeHtml(e.grade)}</span>
            ${rankTab === "power" ? `<span class="text-cyan-400 text-xs font-bold">${escapeHtml(gameT("rest.397a41b49d97", {v0:(e.level)}))}</span>` : ""}
            ${e.rebirthCount > 0 && rankTab === "power" ? `<span class="text-xs text-amber-400">${escapeHtml(gameT("rest.f94ff3570246", {v0:(e.rebirthCount)}))}</span>` : ""}
          </div>
          <p class="text-xs ${isOwn ? "text-cyan-400" : "text-slate-500"} mt-1">👤 ${escapeHtml(e.playerName)}${isOwn ? ` <span class="text-cyan-300 font-bold">${escapeHtml(gameT("rest.7b398e6519d8"))}</span>` : ''}</p>
        </div>
        <div class="text-slate-500 text-lg">👁️</div>
      </div>
    `;
  }).join("");

  content.innerHTML = html;

  if (pagination) {
    pagination.innerHTML = `
      <div class="flex justify-between items-center gap-2">
        <button class="btn-secondary text-xs" ${rankPage <= 0 ? "disabled" : ""} onclick="rankChangePage(-1)">${escapeHtml(gameT("rest.87b0f80933cd"))}</button>
        <span class="text-sm text-slate-400">${escapeHtml(gameT("rest.de0702817884", {v2:(rankPage + 1)}))}</span>
        <button class="btn-secondary text-xs" ${!rankHasMore ? "disabled" : ""} onclick="rankChangePage(1)">${escapeHtml(gameT("rest.55175a216b97"))}</button>
      </div>
    `;
  }
}

function rankGradeBadge(grade) {
  const map = {
    SSS: "badge-legendary", SS: "badge-legendary", S: "badge-epic",
    A: "badge-rare", B: "badge-champion", C: "badge-common",
    D: "badge-common", E: "badge-common"
  };
  return map[grade] || "badge-common";
}

async function rankShowPreview(digimonId, power) {
  const overlay = document.createElement("div");
  overlay.id = "rank-modal-overlay";
  overlay.className = "fixed inset-0 z-50 flex items-end justify-center";
  overlay.style.background = "rgba(0,0,0,0.6)";
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  overlay.innerHTML = `
    <div class="w-full max-w-md rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:80vh;overflow-y:auto">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-lg">${escapeHtml(gameT("play.detalhes.do.digimon"))}</h3>
        <button class="text-slate-400 text-xl" onclick="document.getElementById('rank-modal-overlay').remove()">${escapeHtml("×")}</button>
      </div>
      <div id="rank-modal-body">
        <div class="card animate-pulse"><div class="h-24"></div></div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  try {
    const d = await apiGet(`/digimon/${digimonId}`);
    const entry = rankEntries.find(e => e.digimonId === digimonId);
    const playerName = entry ? entry.playerName : "";
    rankRenderModal(d, playerName, power);
  } catch (err) {
    document.getElementById("rank-modal-body").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>
    `;
  }
}

function rankRenderModal(d, playerName, power) {
  const body = document.getElementById("rank-modal-body");
  const stageMap = { BABY: "Baby", BABY_II: "Baby II", ROOKIE: "Rookie", CHAMPION: "Champion", ULTIMATE: "Ultimate", MEGA: "Mega" };
  const stage = stageMap[d.stage] || d.stage;
  const gradeBadge = rankGradeBadge(d.grade);

  const totalHp = d.hp + d.equipBonusHp + (d.clanBonusHp || 0);
  const totalAtk = d.attack + d.equipBonusAttack + (d.clanBonusAttack || 0);
  const totalDef = d.defense + d.equipBonusDefense + (d.clanBonusDefense || 0);
  const modalPower = power != null ? power : Math.round(totalHp * 0.3 + totalAtk * 1.5 + totalDef * 1);

  body.innerHTML = `
    <div class="flex items-center gap-3 mb-4">
      ${renderDigimonVisual(d.imageUrl, d.stage, "w-16 h-16", "text-4xl")}
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <h3 class="font-bold text-lg truncate">${escapeHtml(gameContentField(d, "name"))}</h3>
          <span class="text-cyan-400 font-bold">${escapeHtml(gameT("rest.4c09243cf86c", {v2:(d.level)}))}</span>
        </div>
        <div class="flex gap-2 mt-1 flex-wrap">
          <span class="badge badge-${d.stage.toLowerCase()}">${stage}</span>
          <span class="badge ${gradeBadge}">${escapeHtml(d.grade)}</span>
          <span class="badge badge-${(d.rarity || 'COMMON').toLowerCase()}">${escapeHtml(formatRarity(d.rarity))}</span>${renderRarityDieIndicator(d)}
        </div>
        <div class="flex gap-2 mt-1 flex-wrap">
          ${d.attribute ? `<span class="badge badge-common">${escapeHtml(d.attribute)}</span>` : ""}
          ${d.element ? `<span class="badge badge-common">${escapeHtml(d.element)}</span>` : ""}
          ${d.personality ? `<span class="badge badge-common">${escapeHtml(d.personality)}</span>` : ""}
        </div>
        ${d.rebirthCount > 0 ? `<p class="text-xs text-amber-400 mt-1">${escapeHtml(gameT("rest.d218e454765f", {v0:(d.rebirthCount)}))}</p>` : ""}
        ${playerName ? `<p class="text-xs text-slate-500 mt-1">👤 ${escapeHtml(playerName)}</p>` : ""}
        ${renderRarityDieDetails(d)}
      </div>
    </div>

    <div class="card-sm mb-2 flex justify-between items-center">
      <span class="text-xs text-slate-500">${escapeHtml(gameT("rest.60d2d92759b7"))}</span>
      <span class="font-bold text-amber-400 text-lg">⚔ ${Number(modalPower).toLocaleString(getGameLocale())}</span>
    </div>

    <div class="grid grid-cols-3 gap-2 mb-4">
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("HP")}</p>
        <p class="font-bold text-red-400">${totalHp}</p>
        ${d.equipBonusHp > 0 ? `<p class="text-xs text-green-400">+${d.equipBonusHp}</p>` : ""}
      </div>
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("ATK")}</p>
        <p class="font-bold text-orange-400">${totalAtk}</p>
        ${d.equipBonusAttack > 0 ? `<p class="text-xs text-green-400">+${d.equipBonusAttack}</p>` : ""}
      </div>
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("DEF")}</p>
        <p class="font-bold text-blue-400">${totalDef}</p>
        ${d.equipBonusDefense > 0 ? `<p class="text-xs text-green-400">+${d.equipBonusDefense}</p>` : ""}
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2 mb-4">
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("IV HP")}</p>
        <p class="font-bold text-sm text-red-300">${d.ivHp}</p>
      </div>
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("IV ATK")}</p>
        <p class="font-bold text-sm text-orange-300">${d.ivAttack}</p>
      </div>
      <div class="card-sm text-center">
        <p class="text-xs text-slate-500">${escapeHtml("IV DEF")}</p>
        <p class="font-bold text-sm text-blue-300">${d.ivDefense}</p>
      </div>
    </div>

    ${d.trait ? `
    <div class="card-sm mb-2">
      <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.b36366d44b43"))}</p>
      <p class="font-bold text-sm">${escapeHtml(d.trait)}</p>
    </div>
    ` : ""}
  `;
}
