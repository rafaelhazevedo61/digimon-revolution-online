let dexPage = 0;
let dexEntries = [];
let dexLoading = false;
let dexHasMore = true;
let dexFilters = { name: "", stage: "", attribute: "", element: "" };
let dexEvolutionLinesCache = null;
let dexEvolutionLinesLoading = false;
let dexMasteryInfoIds = new Set();

async function renderPokedexPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  dexPage = 0;
  dexEntries = [];
  dexHasMore = true;
  dexFilters = { name: "", stage: "", attribute: "", element: "" };

  app.innerHTML = `
    <div class="page-container">
      <h2 class="text-lg font-bold mb-4 px-1">${escapeHtml(gameT("rest.836faa81cb2d"))}</h2>

      <div class="card mb-4" id="dex-filters">
        <div class="mb-2">
          <input type="text" id="dex-search" class="w-full px-3 py-2 rounded-lg text-sm text-white" style="background:#1e293b;border:1px solid #334155" placeholder="${escapeAttr(gameT("rest.d8e25051d310"))}" oninput="dexOnSearch(this.value)">
        </div>
        <div class="flex flex-col gap-2">
          <select id="dex-stage" class="w-full px-3 py-2 rounded text-sm text-white" style="background:#1e293b;border:1px solid #334155" onchange="dexOnFilter()">
            <option value="">${escapeHtml(gameT("play.todos.os.estagios"))}</option>
            <option value="BABY">${escapeHtml("Baby")}</option>
            <option value="BABY_II">${escapeHtml("Baby II")}</option>
            <option value="ROOKIE">${escapeHtml("Rookie")}</option>
            <option value="CHAMPION">${escapeHtml("Champion")}</option>
            <option value="ULTIMATE">${escapeHtml("Ultimate")}</option>
            <option value="MEGA">${escapeHtml("Mega")}</option>
          </select>
          <select id="dex-attr" class="w-full px-3 py-2 rounded text-sm text-white" style="background:#1e293b;border:1px solid #334155" onchange="dexOnFilter()">
            <option value="">${escapeHtml(gameT("rest.e7e320649c12"))}</option>
            <option value="DATA">${escapeHtml("Data")}</option>
            <option value="VACCINE">${escapeHtml("Vaccine")}</option>
            <option value="VIRUS">${escapeHtml("Virus")}</option>
            <option value="NONE">${escapeHtml(gameT("rest.6eef6648406c"))}</option>
          </select>
          <select id="dex-elem" class="w-full px-3 py-2 rounded text-sm text-white" style="background:#1e293b;border:1px solid #334155" onchange="dexOnFilter()">
            <option value="">${escapeHtml(gameT("rest.d86a18ad2850"))}</option>
            <option value="FIRE">${escapeHtml(gameT("play.fogo"))}</option>
            <option value="WATER">${escapeHtml(gameT("play.agua"))}</option>
            <option value="ICE">${escapeHtml(gameT("play.gelo"))}</option>
            <option value="WIND">${escapeHtml(gameT("play.vento"))}</option>
            <option value="EARTH">${escapeHtml(gameT("play.terra"))}</option>
            <option value="THUNDER">${escapeHtml(gameT("play.trovao"))}</option>
            <option value="LIGHT">${escapeHtml(gameT("play.luz"))}</option>
            <option value="DARK">${escapeHtml(gameT("play.sombrio"))}</option>
            <option value="PITCH_BLACK">${escapeHtml(gameT("play.negro"))}</option>
            <option value="STEEL">${escapeHtml(gameT("play.metal"))}</option>
            <option value="WOOD">${escapeHtml(gameT("play.madeira"))}</option>
            <option value="NEUTRAL">${escapeHtml(gameT("play.neutro"))}</option>
          </select>
        </div>
      </div>

      <div id="dex-count" class="text-xs text-slate-500 mb-2 px-1"></div>

      <div id="dex-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>
    </div>
  `;

  await dexLoadPage();
}

let dexSearchTimeout = null;
function dexOnSearch(val) {
  clearTimeout(dexSearchTimeout);
  dexSearchTimeout = setTimeout(() => {
    dexFilters.name = val.trim();
    dexReset();
  }, 300);
}

function dexOnFilter() {
  dexFilters.stage = document.getElementById("dex-stage").value;
  dexFilters.attribute = document.getElementById("dex-attr").value;
  dexFilters.element = document.getElementById("dex-elem").value;
  dexReset();
}

function dexReset() {
  dexPage = 0;
  dexEntries = [];
  dexHasMore = true;
  dexLoading = false;
  dexLoadPage();
}

async function dexLoadPage() {
  if (dexLoading || !dexHasMore) return;
  dexLoading = true;

  const content = document.getElementById("dex-content");
  if (dexPage === 0) {
    content.innerHTML = `<div class="card animate-pulse"><div class="h-32"></div></div>`;
  }

  try {
    let url = `/digimon-infos?page=${dexPage}&size=20`;
    if (dexFilters.name) url += `&name=${encodeURIComponent(dexFilters.name)}`;
    if (dexFilters.stage) url += `&stage=${encodeURIComponent(dexFilters.stage)}`;
    if (dexFilters.attribute) url += `&attribute=${encodeURIComponent(dexFilters.attribute)}`;
    if (dexFilters.element) url += `&element=${encodeURIComponent(dexFilters.element)}`;

    const data = await apiGet(url);
    const items = data.items || [];

    dexEntries = dexEntries.concat(items);
    dexHasMore = data.hasNext;

    const countEl = document.getElementById("dex-count");
    if (countEl) countEl.textContent = gameT("rest.201093d2793b", {v0:(dexEntries.length),v1:(data.totalItems)});

    dexRender();
  } catch (err) {
    content.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }

  dexLoading = false;
}

function dexRender() {
  const content = document.getElementById("dex-content");

  if (dexEntries.length === 0) {
    content.innerHTML = `
      <div class="card text-center">
        <p class="text-2xl mb-2">🔍</p>
        <p class="text-slate-400">${escapeHtml(gameT("play.storage.nenhum.digimon.encontrado"))}</p>
        <p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("rest.9f1701c6577c"))}</p>
      </div>
    `;
    return;
  }

  let html = `
    <div class="grid grid-cols-4 gap-1.5" aria-label="${escapeAttr(gameT("rest.b1d28364f894"))}">
      ${dexEntries.map(d => `
        <button type="button" class="card-sm group text-center p-1 cursor-pointer transition-all hover:border-cyan-500 hover:bg-slate-800/80 focus:outline-none focus:ring-2 focus:ring-cyan-400" onclick="dexShowDetail(${d.id})" aria-label="${escapeAttr(gameT("rest.cf37a8c51060", {v1:(gameContentField(d, "name"))}))}">
          <div class="w-full aspect-square rounded-lg overflow-hidden bg-slate-900/70 flex items-center justify-center group-hover:bg-slate-900 transition-colors">
            ${renderDigimonVisual(d.imageUrl, d.stage, "w-full h-full", "text-5xl")}
          </div>
          <p class="font-bold text-[10px] sm:text-[11px] text-center truncate mt-1" title="${escapeAttr(gameContentField(d, "name"))}">${escapeHtml(gameContentField(d, "name"))}</p>
        </button>
      `).join("")}
    </div>
  `;

  if (dexHasMore) {
    html += `
      <button class="btn-primary w-full mt-3" id="dex-load-more" onclick="dexLoadMore()">
        ${escapeHtml(gameT("rest.eb48bbd37055"))}
      </button>
    `;
  }

  content.innerHTML = html;
}

async function dexLoadMore() {
  const btn = document.getElementById("dex-load-more");
  if (btn) { btn.disabled = true; btn.textContent = gameT("rest.9e0a4030b889"); }
  dexPage++;
  await dexLoadPage();
}

async function dexShowEvolutionLines(digimonInfoId) {
  const current = dexEntries.find(entry => Number(entry.id) === Number(digimonInfoId));
  if (!current) return;

  const overlay = document.createElement("div");
  overlay.id = "dex-evolution-overlay";
  overlay.className = "fixed inset-0 z-[60] flex items-end justify-center";
  overlay.style.background = "rgba(0,0,0,0.7)";
  overlay.onclick = (event) => { if (event.target === overlay) overlay.remove(); };
  overlay.innerHTML = `
    <div class="w-full max-w-2xl rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:88vh;overflow-y:auto" onclick="event.stopPropagation()">
      <div class="flex justify-between items-center mb-3">
        <div>
          <h3 class="font-bold text-lg">${escapeHtml(gameT("rest.621f73e6f3f0"))}</h3>
          <p class="text-xs text-slate-400">${escapeHtml(gameContentField(current, "name"))}</p>
        </div>
        <button class="text-slate-400 text-xl" onclick="document.getElementById('dex-evolution-overlay').remove()">${escapeHtml("×")}</button>
      </div>
      <div id="dex-evolution-content" class="space-y-3">
        <div class="card animate-pulse"><div class="h-24"></div></div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  try {
    if (!dexEvolutionLinesCache) {
      dexEvolutionLinesLoading = true;
      dexEvolutionLinesCache = await apiGet("/evolution-lines/available");
    }
    const lines = (dexEvolutionLinesCache || [])
      .filter(line => (line.steps || []).some(step => Number(step.digimonInfoId) === Number(digimonInfoId)));
    const content = document.getElementById("dex-evolution-content");
    if (!content) return;

    if (lines.length === 0) {
      content.innerHTML = `<div class="card text-center"><p class="text-slate-400">${escapeHtml(gameT("rest.76ee07dbf804"))}</p></div>`;
      return;
    }

    content.innerHTML = lines.map(line => {
      const steps = [...(line.steps || [])].sort((a, b) => a.order - b.order);
      return `
        <div class="card">
          <div class="mb-3">
            <h4 class="font-bold text-cyan-300">${escapeHtml(gameContentField(line, "name") || line.code || gameT("rest.621f73e6f3f0"))}</h4>
            ${line.description ? `<p class="text-xs text-slate-400 mt-1">${escapeHtml(gameContentField(line, "description"))}</p>` : ""}
          </div>
          <div class="flex flex-col gap-2">
            ${steps.map((step, index) => `
              <div class="flex items-center gap-2">
                <button type="button" class="flex-1 rounded-lg border ${Number(step.digimonInfoId) === Number(digimonInfoId) ? "border-cyan-400 bg-cyan-950/50" : "border-slate-700 bg-slate-900/60"} p-2 text-left hover:border-cyan-400 transition-colors" onclick="event.stopPropagation(); dexShowEvolutionStep(${step.digimonInfoId}, this.dataset.name)" data-name="${escapeAttr(step.digimon || "")}">
                  <div class="flex items-center gap-2">
                    <div class="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                      ${renderDigimonVisual(step.imageUrl, step.stage, "w-full h-full", "text-2xl")}
                    </div>
                    <div class="min-w-0">
                      <p class="font-bold text-sm truncate">${escapeHtml(step.digimon || gameT("rest.0e208e63ab7a"))}</p>
                      <p class="text-xs text-slate-400">${escapeHtml(dexStageName(step.stage))}</p>
                    </div>
                    <div class="ml-auto flex items-center gap-1">${dexMasteryInfoIds.has(Number(step.digimonInfoId)) ? `<span class="badge badge-legendary whitespace-nowrap" title="${escapeAttr(gameT("rest.fd51ce329489"))}">${escapeHtml(gameT("rest.fd51ce329489"))}</span>` : ""}${Number(step.digimonInfoId) === Number(digimonInfoId) ? `<span class="badge badge-common">${escapeHtml(gameT("play.atual"))}</span>` : ""}</div>
                  </div>
                </button>
                ${index < steps.length - 1 ? `<span class="text-cyan-400 text-lg" aria-hidden="true">↓</span>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");
  } catch (err) {
    const content = document.getElementById("dex-evolution-content");
    if (content) content.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  } finally {
    dexEvolutionLinesLoading = false;
  }
}

async function dexShowEvolutionStep(infoId, name) {
  let entry = dexEntries.find(e => e.id === infoId);
  if (!entry && name) {
    try {
      const data = await apiGet(`/digimon-infos?name=${encodeURIComponent(name)}&page=0&size=1`);
      entry = (data.items || []).find(e => e.id === infoId) || data.items?.[0];
      if (entry && !dexEntries.some(e => e.id === entry.id)) dexEntries.push(entry);
    } catch (err) {
      showToast(err.message, "error");
      return;
    }
  }
  if (!entry) return;
  const evolutionOverlay = document.getElementById("dex-evolution-overlay");
  if (evolutionOverlay) evolutionOverlay.remove();
  await dexShowDetail(entry.id);
}

async function dexShowDetail(infoId) {
  const d = dexEntries.find(e => e.id === infoId);
  if (!d) return;

  const overlay = document.createElement("div");
  overlay.id = "dex-modal-overlay";
  overlay.className = "fixed inset-0 z-50 flex items-end justify-center";
  overlay.style.background = "rgba(0,0,0,0.6)";
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  const stage = dexStageName(d.stage);
  const total = d.baseHp + d.baseAtk + d.baseDef;
  const digitamaOrigins = Array.isArray(d.digitamaOrigins) ? d.digitamaOrigins : [];
  const digitamaOriginsMarkup = d.stage === "BABY" ? `
    <div class="card mb-3 border-cyan-900 bg-cyan-950/20">
      <h4 class="text-xs text-cyan-300 font-bold mb-2">${escapeHtml(gameT("rest.e60fd0d77c78"))}</h4>
      ${digitamaOrigins.length > 0
        ? `<div class="flex flex-wrap gap-2">${digitamaOrigins.map(origin => `<span class="badge badge-common" title="${escapeAttr(origin.code || "")}">${escapeHtml(gameContentField(origin, "name") || origin.code || "Digi Egg")}</span>`).join("")}</div>`
        : `<p class="text-xs text-slate-400">${escapeHtml(gameT("rest.f5e0312a7141"))}</p>`}
    </div>
  ` : "";

  const maxStat = Math.max(d.baseHp, d.baseAtk, d.baseDef, 1);
  const hpPct = Math.round((d.baseHp / maxStat) * 100);
  const atkPct = Math.round((d.baseAtk / maxStat) * 100);
  const defPct = Math.round((d.baseDef / maxStat) * 100);

  overlay.innerHTML = `
    <div class="w-full max-w-md rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:80vh;overflow-y:auto" onclick="event.stopPropagation()">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-lg">${escapeHtml(gameT("rest.6dd94e23a8f9"))}</h3>
        <button class="text-slate-400 text-xl" onclick="document.getElementById('dex-modal-overlay').remove()">${escapeHtml("×")}</button>
      </div>

      <div class="flex items-center gap-3 mb-4">
        ${renderDigimonVisual(d.imageUrl, d.stage, "w-20 h-20", "text-5xl")}
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-xl">${escapeHtml(gameContentField(d, "name"))}</h3>
          <div class="flex gap-2 mt-1 flex-wrap">
            <span class="badge badge-${d.stage.toLowerCase()}">${stage}</span>
            ${d.rarity ? `<span class="badge badge-${d.rarity.toLowerCase()}">${escapeHtml(formatRarity(d.rarity))}</span>` : ""}
            <span class="badge badge-common">${escapeHtml(formatAttribute(d.attribute))}</span>
            <span class="badge badge-common">${dexElementLabel(d.element)}</span>
            <span class="badge badge-common">${escapeHtml(d.specie)}</span>
          </div>
          <button type="button" class="btn-sm btn-primary mt-2 w-full" onclick="dexShowEvolutionLines(${d.id})">${escapeHtml(gameT("rest.c58c67ffa7eb"))}</button>
        </div>
      </div>

      ${digitamaOriginsMarkup}

      <div class="card mb-3">
        <h4 class="text-xs text-slate-500 font-bold mb-2">${escapeHtml(gameT("rest.d55281afbbe4"))}</h4>
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2">
            <span class="text-xs text-red-400 w-8 text-right font-bold">${escapeHtml("HP")}</span>
            <div class="flex-1 bg-slate-800 rounded-full h-3">
              <div class="h-3 rounded-full" style="background:#f87171;width:${hpPct}%"></div>
            </div>
            <span class="text-sm font-bold text-red-400 w-10 text-right">${d.baseHp}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-orange-400 w-8 text-right font-bold">${escapeHtml("ATK")}</span>
            <div class="flex-1 bg-slate-800 rounded-full h-3">
              <div class="h-3 rounded-full" style="background:#fb923c;width:${atkPct}%"></div>
            </div>
            <span class="text-sm font-bold text-orange-400 w-10 text-right">${d.baseAtk}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-blue-400 w-8 text-right font-bold">${escapeHtml("DEF")}</span>
            <div class="flex-1 bg-slate-800 rounded-full h-3">
              <div class="h-3 rounded-full" style="background:#60a5fa;width:${defPct}%"></div>
            </div>
            <span class="text-sm font-bold text-blue-400 w-10 text-right">${d.baseDef}</span>
          </div>
        </div>
        <p class="text-xs text-slate-500 mt-2 text-right">${escapeHtml("Total:")} <span class="font-bold text-slate-300">${total}</span></p>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
}

// ==================== HELPERS ====================

function dexStageName(stage) {
  const map = { BABY: "Baby", BABY_II: "Baby II", ROOKIE: "Rookie", CHAMPION: "Champion", ULTIMATE: "Ultimate", MEGA: "Mega" };
  return map[stage] || stage;
}

function dexStageEmoji(stage) {
  const map = { BABY: "🥒", BABY_II: "🐣", ROOKIE: "🐉", CHAMPION: "⚔️", ULTIMATE: "🔥", MEGA: "👑" };
  return map[stage] || "🐉";
}

function dexElementLabel(element) {
  const emoji = {
    FIRE: "🔥", WATER: "💧", ICE: "❄️", WIND: "🌪️",
    EARTH: "🌍", THUNDER: "⚡", LIGHT: "✨", DARK: "🌑",
    PITCH_BLACK: "🖤", STEEL: "⚙️", WOOD: "🌿", NEUTRAL: "⚪"
  }[element] || "";
  return `${formatElement(element)} ${emoji}`.trim();
}
