function collectionRarities(){return [["COMMON", gameT("play.comum"), "rarity-box-common"], ["RARE", gameT("play.rara"), "rarity-box-rare"], ["EPIC", gameT("play.epica"), "rarity-box-epic"], ["LEGENDARY", gameT("play.lendaria"), "rarity-box-legendary"]];}
let collectionSummary = null;
let collectionDigimons = [];
let collectionInventory = [];
let collectionEvolutionLines = [];

async function renderCollectionPage() {
  const app = document.getElementById("app");
  showBottomNav("more");
  app.innerHTML = `<div class="page-container"><div class="flex items-center justify-between mb-4"><div><h2 class="text-lg font-bold">${escapeHtml(gameT("shortcut.collection"))}</h2><p class="text-xs text-slate-400">${escapeHtml(gameT("rest.d8c5e8445fcb"))}</p></div><div class="flex items-center gap-2"><button class="btn-sm btn-primary" onclick="collectionOpenAlbum()">${escapeHtml(gameT("rest.915106e17d40"))}</button><button class="btn-sm" onclick="navigateTo('more')">${escapeHtml(gameT("common.back"))}</button></div></div><div class="card grid grid-cols-2 divide-x divide-slate-700 p-0 overflow-hidden"><div class="flex min-h-24 flex-col items-center justify-center px-4 py-4 text-center"><p class="text-3xl font-black leading-none text-cyan-400" id="collection-points">—</p><p class="mt-2 text-xs text-slate-400">${escapeHtml(gameT("rest.599042dc2bab"))}</p></div><div class="flex min-h-24 flex-col items-center justify-center px-4 py-4 text-center"><p class="text-3xl font-black leading-none text-fuchsia-300" id="collection-digivices">—</p><p class="mt-2 text-xs text-slate-400">${escapeHtml(gameT("rest.439f9d7fa98b"))}</p></div></div><div class="card mt-3 grid grid-cols-2 divide-x divide-slate-700 p-0 overflow-hidden"><div class="flex flex-col items-center justify-center px-4 py-3 text-center"><p class="text-xl font-black text-cyan-300" id="collection-added">— / —</p><p class="text-xs text-slate-400">${escapeHtml(gameT("rest.68ace68793cc"))}</p></div><div class="flex flex-col items-center justify-center px-4 py-3 text-center"><p class="text-xl font-black text-amber-300" id="collection-completed">—</p><p class="text-xs text-slate-400">${escapeHtml(gameT("rest.ca2bed69b8b0"))}</p><p class="text-[10px] text-slate-500">${escapeHtml(gameT("rest.ba73d8248959"))}</p></div></div><div id="collection-milestones" class="card mt-3"></div><div class="card mt-3"><h3 class="font-bold mb-2">${escapeHtml(gameT("rest.8377ff269b03"))}</h3><p class="text-xs text-slate-400 mb-3">${escapeHtml(gameT("rest.75ed11838a4d"))}</p><div class="flex w-full items-center gap-2 mb-3"><input id="collection-search" class="input flex-1 min-w-0" type="search" placeholder="${escapeAttr(gameT("rest.2357f6b76ccb"))}" autocomplete="off" onkeydown="if (event.key === 'Enter') collectionApplySearch()" /><button type="button" class="btn-primary shrink-0" onclick="collectionApplySearch()">${escapeHtml(gameT("play.buscar"))}</button></div><select id="collection-filter" class="input w-full mb-3" onchange="collectionApplySearch()"><option value="ALL">${escapeHtml(gameT("rest.970aa22f45cb"))}</option><option value="ELIGIBLE">${escapeHtml(gameT("rest.3ad0afd99c9e"))}</option><option value="REGISTERED">${escapeHtml(gameT("rest.f828786221a2"))}</option><option value="LOCKED">${escapeHtml(gameT("rest.feed4b5d897b"))}</option></select><p class="text-xs text-amber-200 mb-3">${escapeHtml(gameT("rest.76cc00e9dbe7"))}</p><div id="collection-digimons"><p class="text-sm text-slate-400">${escapeHtml(gameT("rest.1d1a51de3152"))}</p></div></div><div id="collection-entries" class="card mt-3"></div></div>`;
  try {
    const [summary, digimons, inventory, evolutionLines] = await Promise.all([apiGet("/collection"), apiGet("/digimon/storage"), apiGet("/inventory"), apiGet("/evolution-lines/available")]);
    collectionSummary = summary;
    collectionDigimons = digimons || [];
    collectionInventory = inventory || [];
    collectionEvolutionLines = evolutionLines || [];
    collectionRenderSummary(summary);
    collectionRenderDigimons();
  } catch (err) {
    document.getElementById("collection-digimons").innerHTML = `<p class="text-sm text-red-300">${escapeHtml(err.message || gameT("rest.c2c8d7a4f393"))}</p>`;
  }
}

function collectionDigiviceCount() {
  return collectionInventory.filter(item => item.itemType === "COLLECTION_DIGIVICE" || item.itemDefinition?.code === "COLLECTION_DIGIVICE").reduce((total, item) => total + Number(item.quantity || 0), 0);
}

function collectionRenderSummary(summary) {
  document.getElementById("collection-points").textContent = summary.points;
  document.getElementById("collection-digivices").textContent = collectionDigiviceCount();
  document.getElementById("collection-added").textContent = `${summary.addedDigimons} / ${summary.totalDigimons}`;
  document.getElementById("collection-completed").textContent = summary.completedDigimons;
  const reached = (summary.milestones || []).filter(milestone => milestone.reached).length;
  document.getElementById("collection-milestones").innerHTML = `<div class="flex items-center justify-between gap-3"><div><h3 class="font-bold">${escapeHtml(gameT("rest.430f742d6145"))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.652c6bdce0ad", {v1:(reached),v2:((summary.milestones || []).length)}))}</p></div><button class="btn-sm btn-primary shrink-0" type="button" onclick="collectionOpenMilestones()">${escapeHtml(gameT("rest.961848f0e05e"))}</button></div>`;
  const entries = (summary.entries || []).slice(0, 3).map(entry => `<li class="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm"><span><strong>${escapeHtml(entry.speciesName || "Digimon")}</strong><span class="ml-2 badge badge-${String(entry.rarity).toLowerCase()}">${escapeHtml(entry.rarity)}</span></span><span class="text-xs text-slate-500">${escapeHtml(gameT("rest.3a7c6d6cb751"))}</span></li>`).join("");
  document.getElementById("collection-entries").innerHTML = `<div class="flex items-center justify-between mb-2"><h3 class="font-bold">${escapeHtml(gameT("rest.5df30f0b9b97"))}</h3><button class="text-xs text-cyan-400 hover:text-cyan-300" type="button" onclick="collectionOpenAlbum()">${escapeHtml(gameT("rest.2138a4412731"))}</button></div><ul class="space-y-2">${entries || `<li class="text-xs text-slate-400">${escapeHtml(gameT("rest.10bd11b428e9"))}</li>`}</ul>`;
}

function collectionRenderDigimons() {
  const entries = new Set((collectionSummary?.entries || []).map(e => `${e.digimonInfoId}:${e.rarity}`));
  const search = String(document.getElementById("collection-search")?.value || "").trim().toLowerCase();
  const filter = document.getElementById("collection-filter")?.value || "ALL";
  const filtered = collectionDigimons.filter(d => !search || String(d.name || "").toLowerCase().includes(search)).filter(d => { const registered = entries.has(`${d.digimonInfoId}:${d.rarity}`); const locked = Boolean(d.locked); return filter === "ELIGIBLE" ? !locked && !registered : filter === "REGISTERED" ? registered : filter === "LOCKED" ? locked : true; });
  const target = document.getElementById("collection-digimons");
  if (!target) return;
  target.innerHTML = filtered.length ? filtered.map(d => { const registered = entries.has(`${d.digimonInfoId}:${d.rarity}`); const locked = Boolean(d.locked); const stateClass = locked ? "border-amber-900/70 bg-amber-950/20" : registered ? "border-emerald-900/70 bg-emerald-950/20" : "border-slate-800 bg-slate-900/20"; const stateLabel = locked ? `<span class="text-xs font-semibold text-amber-300">${escapeHtml(gameT("rest.7fd82b46c7cd"))}</span>` : registered ? `<span class="text-xs font-semibold text-emerald-300">${escapeHtml(gameT("rest.cbfaac11fa99"))}</span>` : `<button class="btn-sm btn-primary" onclick="collectionOpenRegisterModal('${d.id}')">${escapeHtml(gameT("rest.caacc66c8901"))}</button>`; return `<div class="flex items-center justify-between gap-2 rounded-lg border ${stateClass} px-3 py-2 mb-2"><div><p class="font-bold text-sm">${escapeHtml(gameContentField(d, "name") || "Digimon")}</p><p class="text-xs text-slate-400">${escapeHtml(d.rarity)} · ${escapeHtml(d.stage)}</p></div>${stateLabel}</div>`; }).join("") : `<div class="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-center"><p class="text-sm text-slate-400">${filter === "ELIGIBLE" ? gameT("rest.f41507b9aec2") : search ? gameT("rest.982a0019d0bb") : filter === "REGISTERED" ? gameT("rest.8fd73cfdaabe") : filter === "LOCKED" ? gameT("rest.d30d8b000a45") : gameT("rest.6bbff0325b40")}</p>${search ? `<button class="btn-secondary mt-3" type="button" onclick="document.getElementById('collection-search').value=''; collectionApplySearch()">${escapeHtml(gameT("rest.7a08afed9250"))}</button>` : ""}</div>`;
}

function collectionApplySearch() {
  collectionRenderDigimons();
}

function collectionOpenMilestones() {
  document.getElementById("collection-milestones-overlay")?.remove();
  const milestones = collectionSummary?.milestones || [];
  const overlay = document.createElement("div");
  overlay.id = "collection-milestones-overlay";
  overlay.className = "fixed inset-0 z-[60] flex items-end justify-center";
  overlay.style.background = "rgba(0,0,0,0.72)";
  overlay.innerHTML = `<div class="w-full max-w-lg rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:88vh;overflow-y:auto" onclick="event.stopPropagation()"><div class="flex items-center justify-between gap-3 mb-4"><div><p class="text-xs uppercase tracking-wider text-fuchsia-400 font-bold">${escapeHtml(gameT("shortcut.collection"))}</p><h3 class="font-bold text-lg">${escapeHtml(gameT("rest.bbf278d53212"))}</h3><p class="text-xs text-slate-400">${escapeHtml(gameT("rest.725b00e0207c"))}</p></div><button class="text-slate-400 text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="collectionCloseMilestones()">${escapeHtml("×")}</button></div><div class="flex flex-col gap-2">${milestones.map(milestone => `<div class="flex items-center justify-between gap-3 rounded-lg border ${milestone.reached ? "border-emerald-900/70 bg-emerald-950/20" : "border-slate-700 bg-slate-900/60"} px-3 py-3"><div><p class="font-bold text-sm">${escapeHtml(gameT("rest.87d8cf04f71f", {v1:(milestone.pointsRequired)}))}</p><p class="text-xs text-slate-400">${escapeHtml(milestone.reward)}</p></div><span class="text-xs font-semibold ${milestone.reached ? "text-emerald-300" : "text-slate-500"}">${milestone.reached ? gameT("rest.9297d4b63d17") : gameT("play.bloqueado")}</span></div>`).join("")}</div></div>`;
  overlay.onclick = event => { if (event.target === overlay) collectionCloseMilestones(); };
  document.body.appendChild(overlay);
}

function collectionCloseMilestones() {
  document.getElementById("collection-milestones-overlay")?.remove();
}

async function collectionOpenAlbum() {
  document.getElementById("collection-album-overlay")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "collection-album-overlay";
  overlay.className = "fixed inset-0 z-[60] flex items-end justify-center";
  overlay.style.background = "rgba(0,0,0,0.72)";
  overlay.innerHTML = `<div class="w-full max-w-4xl rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:92vh;overflow-y:auto" onclick="event.stopPropagation()"><div class="flex items-center justify-between gap-3 mb-3"><div><p class="text-xs uppercase tracking-wider text-fuchsia-400 font-bold">${escapeHtml(gameT("shortcut.collection"))}</p><h3 class="font-bold text-lg">${escapeHtml(gameT("rest.915106e17d40"))}</h3><p class="text-xs text-slate-400">${escapeHtml(gameT("rest.c184664ce93d"))}</p></div><button class="text-slate-400 text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="collectionCloseAlbum()">${escapeHtml("×")}</button></div><section id="collection-tracked-line" class="mb-3" hidden></section><div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
      <input id="collection-album-search" class="input w-full min-w-0" type="search" aria-label="${escapeAttr(gameT("rest.45153779a0cb"))}" placeholder="${escapeAttr(gameT("rest.45153779a0cb"))}" oninput="collectionRenderAlbum()" disabled />
      <select id="collection-album-stage" class="input w-full min-w-0" aria-label="${escapeAttr(gameT("play.filtrar.por.estagio"))}" onchange="collectionRenderAlbum()" disabled>
        <option value="ALL">${escapeHtml(gameT("play.todos.os.estagios"))}</option>
        <option value="BABY">${escapeHtml("Baby")}</option>
        <option value="BABY_II">${escapeHtml("Baby II")}</option>
        <option value="ROOKIE">${escapeHtml("Rookie")}</option>
        <option value="CHAMPION">${escapeHtml("Champion")}</option>
        <option value="ULTIMATE">${escapeHtml("Ultimate")}</option>
        <option value="MEGA">${escapeHtml("Mega")}</option>
      </select>
    </div>
    <p id="collection-album-count" class="text-xs text-slate-400 mb-3" aria-live="polite"></p><div id="collection-album-content"><p class="text-sm text-slate-400 text-center py-8">${escapeHtml(gameT("rest.0cddb1dce3d0"))}</p></div></div>`;
  overlay.onclick = event => { if (event.target === overlay) collectionCloseAlbum(); };
  document.body.appendChild(overlay);
  collectionLoadTrackedLine(overlay.querySelector("#collection-tracked-line"));
  try {
    let page = 0;
    const catalog = [];
    let hasNext = true;
    while (hasNext) {
      const result = await apiGet(`/digimon-infos?page=${page}&size=100`);
      if (!overlay.isConnected) return;
      catalog.push(...(result.items || []));
      hasNext = Boolean(result.hasNext);
      page++;
    }
    window.collectionAlbumEntries = catalog;
    overlay.querySelector("#collection-album-search").disabled = false;
    overlay.querySelector("#collection-album-stage").disabled = false;
    collectionRenderAlbum();
  } catch (err) {
    if (!overlay.isConnected) return;
    overlay.querySelector("#collection-album-content").innerHTML = `<p class="text-sm text-red-300 text-center py-8">${escapeHtml(err.message || gameT("rest.77d514684bb6"))}</p>`;
  }
}

async function collectionLoadTrackedLine(panel) {
  const endpoint = "/collection/tracked-evolution-line";
  try {
    const [status, lines, summary] = await Promise.all([
      apiGet(endpoint), apiGet("/evolution-lines/available"), apiGet("/collection")
    ]);
    if (!panel.isConnected) return;

    panel.hidden = false;
    panel.className = "mb-4 rounded-xl border border-slate-700 bg-slate-900 p-3";
    panel.innerHTML = `<div data-line-header class="flex flex-wrap items-center justify-between gap-2"><h4 class="text-sm font-semibold text-slate-100">${escapeHtml(gameT("rest.88f88e1dc1ce"))}</h4></div>`;
    if (!status.vipActive) {
      panel.insertAdjacentHTML("beforeend", `<p class="mt-1 text-xs text-slate-400">${escapeHtml(gameT("rest.21ddb6ffe4da"))}</p>`);
      return;
    }

    panel.querySelector("[data-line-header]").insertAdjacentHTML("beforeend", `
      <select class="input w-full sm:w-auto sm:max-w-xs" aria-label="${escapeAttr(gameT("rest.f61a0936142f"))}">
        <option value="">${escapeHtml(gameT("rest.f61a0936142f"))}</option>
        ${lines.map(line => `<option value="${escapeAttr(line.code)}">${escapeHtml(gameContentField(line, "name"))}</option>`).join("")}
      </select>`);
    panel.insertAdjacentHTML("beforeend", `
      <div data-line-progress aria-live="polite"></div>
      <p data-line-error role="alert" class="text-xs text-red-300"></p>`);
    const select = panel.querySelector("select");
    const progress = panel.querySelector("[data-line-progress]");
    const error = panel.querySelector("[data-line-error]");
    const registered = new Set((summary.entries || []).map(entry => `${entry.digimonInfoId}:${entry.rarity}`));
    let trackedCode = status.lineCode || "";

    function updateProgress() {
      select.options[0].textContent = trackedCode ? gameT("rest.c21cb55f1c02") : gameT("rest.f61a0936142f");
      select.value = trackedCode;
      const line = lines.find(candidate => candidate.code === trackedCode);
      if (!line) {
        progress.textContent = "";
        return;
      }
      const steps = line.steps.map(step => ({
        ...step,
        rarities: collectionRarities().map(([code, label, cssClass]) => ({
          label, cssClass, registered: registered.has(`${step.digimonInfoId}:${code}`)
        }))
      }));
      const next = steps.find(step => step.rarities.some(rarity => !rarity.registered));
      const total = steps.length * collectionRarities().length;
      const completed = steps.reduce((count, step) =>
        count + step.rarities.filter(rarity => rarity.registered).length, 0);
      progress.innerHTML = `
        <div class="mt-3 flex items-center gap-3">
          <progress class="h-2 min-w-0 flex-1 overflow-hidden rounded-full accent-cyan-400"
                    aria-label="${escapeAttr(gameT("rest.5adfed7bf6d4"))}" value="${completed}" max="${total}"></progress>
          <span class="shrink-0 text-xs font-semibold text-slate-300">${escapeHtml(gameT("rest.40d71bcaaf87", {v3:(completed),v4:(total)}))}</span>
        </div>
        <ol class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          ${steps.map(step => `<li class="min-w-0 rounded-lg border p-2 text-center ${step === next ? "border-cyan-500 bg-cyan-950/50" : "border-slate-700 bg-slate-950/50"}">
            <div class="mx-auto mb-1 flex h-12 w-12 items-center justify-center">
              ${renderDigimonVisual(step.imageUrl, step.stage, "w-12 h-12", "text-2xl")}
            </div>
            <p class="break-words text-xs font-semibold">${escapeHtml(step.digimon)}</p>
            <ul class="mt-2 grid grid-cols-2 gap-1">
              ${step.rarities.map(rarity => `
                <li class="${rarity.cssClass} rounded border px-1 py-1 text-[10px] ${rarity.registered ? "" : "opacity-60 grayscale"}">
                  <span aria-hidden="true">${rarity.registered ? "✓" : "–"}</span>
                  ${rarity.label}<span class="sr-only">, ${rarity.registered ? "registrada" : "pendente"}</span>
                </li>`).join("")}
            </ul>
            <p class="mt-1 text-[10px] ${step === next ? "text-cyan-300" : "text-emerald-300"}">${step === next ? gameT("rest.12219b82173d") : step.rarities.every(rarity => rarity.registered) ? gameT("rest.35e01c791885") : ""}</p>
          </li>`).join("")}
        </ol>`;
    }

    updateProgress();
    select.addEventListener("change", async () => {
      const code = select.value;
      select.disabled = true;
      error.textContent = "";
      try {
        const updated = code ? await apiPut(endpoint, { lineCode: code }) : await apiDelete(endpoint);
        trackedCode = updated.lineCode || "";
      } catch (err) {
        error.textContent = err.message || gameT("rest.85036881a3db");
      } finally {
        updateProgress();
        select.disabled = false;
      }
    });
  } catch {
    if (!panel.isConnected) return;
    panel.hidden = false;
    panel.textContent = gameT("rest.6cec5aab39db");
  }
}

function collectionEvolutionLinesForDigimon(digimonInfoId) {
  return collectionEvolutionLines.filter(line => (line.steps || []).some(step => Number(step.digimonInfoId) === Number(digimonInfoId)));
}

function collectionRenderEvolutionLines(digimonInfoId) {
  const lines = collectionEvolutionLinesForDigimon(digimonInfoId);
  if (!lines.length) return `<p class="text-[10px] text-slate-500 mt-2">${escapeHtml(gameT("rest.4ae8aefcb57f"))}</p>`;
  return `<div class="mt-3 border-t border-slate-700/70 pt-3"><p class="text-[10px] uppercase tracking-wider text-cyan-300 font-bold mb-2">${escapeHtml(gameT("rest.6da634edea40"))}</p><div class="space-y-2">${lines.map(line => `<div class="rounded-lg border border-cyan-900/60 bg-cyan-950/20 p-2"><p class="text-xs font-semibold text-slate-200">${escapeHtml(gameContentField(line, "name") || line.code || gameT("rest.621f73e6f3f0"))}</p><div class="mt-2 flex items-center gap-1 overflow-x-auto pb-1">${(line.steps || []).map((step, index) => `<div class="flex items-center gap-1 shrink-0"><div class="flex items-center gap-1 rounded-md bg-slate-900/70 px-1.5 py-1" title="${escapeAttr(step.digimon || "Digimon")}">${renderDigimonVisual(step.imageUrl, step.stage, "w-7 h-7", "text-lg")}<span class="text-[10px] max-w-16 truncate">${escapeHtml(step.digimon || "Digimon")}</span></div>${index < line.steps.length - 1 ? '<span class="text-cyan-400 text-xs" aria-hidden="true">→</span>' : ""}</div>`).join("")}</div></div>`).join("")}</div></div>`;
}

function collectionRenderAlbum() {
  const target = document.getElementById("collection-album-content");
  if (!target) return;
  const search = String(document.getElementById("collection-album-search")?.value || "").trim().toLowerCase();
  const entries = new Set((collectionSummary?.entries || []).map(e => `${e.digimonInfoId}:${e.rarity}`));
  const stage = document.getElementById("collection-album-stage")?.value || "ALL";
  const items = (window.collectionAlbumEntries || []).filter(item =>
    (stage === "ALL" || item.stage === stage) &&
    (!search || String(item.name || "").toLowerCase().includes(search))
  );
  const count = document.getElementById("collection-album-count");
  if (count) count.textContent = gameT("rest.8c6f3f22a174", {v0:(items.length)});
  const rarities = collectionRarities();
  target.innerHTML = items.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${items.map(item => { const masteryComplete = rarities.every(([code]) => entries.has(`${item.id}:${code}`)); return `<div class="rounded-xl border ${masteryComplete ? "border-amber-500/70 bg-amber-950/20" : "border-slate-700 bg-slate-900/60"} p-3"><div class="flex items-center gap-2 mb-3"><div class="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">${renderDigimonVisual(item.imageUrl, item.stage, "w-full h-full", "text-2xl")}</div><div class="min-w-0 flex-1"><div class="flex items-center justify-between gap-2"><p class="font-bold truncate">${escapeHtml(gameContentField(item, "name"))}</p>${masteryComplete ? `<span class="badge badge-legendary whitespace-nowrap">${escapeHtml(gameT("rest.fd51ce329489"))}</span>` : ""}</div><p class="text-xs text-slate-500">${escapeHtml(item.stage)}</p></div></div><div class="grid grid-cols-4 gap-1.5">${rarities.map(([code, label, rarityClass]) => { const registered = entries.has(`${item.id}:${code}`); return `<div class="${rarityClass} rounded-lg border p-1.5 text-center ${registered ? "opacity-100" : "opacity-50 grayscale"}" title="${registered ? gameT("rest.3a7c6d6cb751") : gameT("rest.e6b65958f485")}"><div class="aspect-square rounded bg-slate-950/60 flex items-center justify-center overflow-hidden">${renderDigimonVisual(item.imageUrl, item.stage, "w-full h-full", "text-2xl")}</div><p class="text-[9px] font-semibold mt-1 truncate">${label}</p><p class="text-[10px]">${registered ? "✓" : "—"}</p></div>`; }).join("")}</div>${collectionRenderEvolutionLines(item.id)}</div>`; }).join("")}</div>` : `<p class="text-sm text-slate-400 text-center py-8">${escapeHtml(gameT("rest.e0b8bc522eb5"))}</p>`;
}

function collectionCloseAlbum() {
  document.getElementById("collection-album-overlay")?.remove();
  window.collectionAlbumEntries = [];
}

function collectionOpenRegisterModal(digimonId) {
  const digimon = collectionDigimons.find(item => item.id === digimonId);
  if (!digimon || digimon.locked) {
    showToast(gameT("rest.b09f37967322"), "error");
    return;
  }
  document.getElementById("collection-register-overlay")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "collection-register-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,.82);z-index:70;display:flex;align-items:center;justify-content:center;padding:1rem;";
  overlay.innerHTML = `<div class="card w-full max-w-md" role="dialog" aria-modal="true"><div class="flex justify-between items-start gap-4 mb-5"><div><p class="text-xs uppercase tracking-wider text-fuchsia-400 font-bold">${escapeHtml(gameT("shortcut.collection"))}</p><h3 class="text-xl font-bold mt-1">${escapeHtml(gameT("rest.913cd8647fd4"))}</h3></div><button class="text-slate-400 hover:text-white text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="collectionCloseRegisterModal()">${escapeHtml("×")}</button></div><div class="rounded-lg border border-amber-700/60 bg-amber-950/30 p-4 mb-5"><p class="font-bold">${escapeHtml(gameContentField(digimon, "name") || "Digimon")} — ${escapeHtml(digimon.rarity)}</p><p class="text-sm text-amber-100 mt-2">${escapeHtml(gameT("rest.9681f0518d8a"))}</p></div><div class="grid grid-cols-1 gap-2"><button class="btn-primary" onclick="collectionRegister('${digimon.id}')">${escapeHtml(gameT("rest.913cd8647fd4"))}</button><button class="btn-secondary" onclick="collectionCloseRegisterModal()">${escapeHtml(gameT("common.back"))}</button></div></div>`;
  overlay.onclick = event => { if (event.target === overlay) collectionCloseRegisterModal(); };
  document.body.appendChild(overlay);
}

function collectionCloseRegisterModal() {
  document.getElementById("collection-register-overlay")?.remove();
}

async function collectionRegister(digimonId) {
  const selectedFilter = document.getElementById("collection-filter")?.value || "ALL";
  const searchValue = document.getElementById("collection-search")?.value || "";
  collectionCloseRegisterModal();
  try {
    const result = await apiPost("/collection/register", { digimonId });
    showToast(result.message || gameT("rest.746502a60225"));
    await renderCollectionPage();
    const filter = document.getElementById("collection-filter");
    const search = document.getElementById("collection-search");
    if (filter) filter.value = selectedFilter;
    if (search) search.value = searchValue;
    collectionRenderDigimons();
  } catch (err) {
    showToast(err.message || gameT("rest.4d59efbdee30"), "error");
  }
}
