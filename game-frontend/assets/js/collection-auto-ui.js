renderCollectionPage = async function() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container collection-auto-page">
      <div class="collection-auto-header flex items-center justify-between gap-3 mb-4">
        <div>
          <p class="text-xs uppercase tracking-wider text-cyan-400 font-bold">${escapeHtml(gameT("rest.270854d5f5c4"))}</p>
          <h2 class="text-lg font-bold mt-1">${escapeHtml(gameT("shortcut.collection"))}</h2>
          <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.d83c6ee3d267"))}</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button class="btn-sm btn-primary" onclick="collectionOpenAlbum()">${escapeHtml(gameT("rest.915106e17d40"))}</button>
          <button class="btn-sm" onclick="navigateTo('more')">${escapeHtml(gameT("common.back"))}</button>
        </div>
      </div>

      <div class="card mb-3 border-cyan-900/60 bg-cyan-950/20 collection-auto-notice">
        <div class="flex items-start gap-3">
          <span class="text-2xl" aria-hidden="true">✦</span>
          <div>
            <p class="font-bold text-sm text-cyan-200">${escapeHtml(gameT("rest.43132dad59f4"))}</p>
            <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.5bed02f76f1f"))}</p>
            <p class="text-xs text-amber-200 mt-2"><strong>${escapeHtml(gameT("rest.7d83c59755fd"))}</strong> ${escapeHtml(gameT("rest.875e4b855c07"))} <strong>${escapeHtml(gameT("rest.3b26db014bb6"))}</strong> ${escapeHtml(gameT("rest.ee58a915569a"))}</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 mb-3 collection-auto-stats">
        <div class="card text-center p-3 collection-stat-card">
          <p class="text-2xl font-black text-cyan-400" id="collection-points">—</p>
          <p class="text-[11px] text-slate-400 mt-1">${escapeHtml(gameT("rest.bcb13b012b65"))}</p>
        </div>
        <div class="card text-center p-3 collection-stat-card">
          <p class="text-2xl font-black text-fuchsia-300" id="collection-added">— / —</p>
          <p class="text-[11px] text-slate-400 mt-1">${escapeHtml(gameT("rest.9b823efec549"))}</p>
        </div>
        <div class="card text-center p-3 collection-stat-card">
          <p class="text-2xl font-black text-amber-300" id="collection-completed">—</p>
          <p class="text-[11px] text-slate-400 mt-1">${escapeHtml(gameT("rest.d6404a09d053"))}</p>
          <p class="text-[9px] text-slate-500">${escapeHtml(gameT("rest.56fcc19a605c"))}</p>
        </div>
      </div>

      <div class="collection-auto-content-grid">
        <div id="collection-milestones" class="card mb-3 collection-milestones-card"></div>
        <div id="collection-entries" class="card collection-entries-card"></div>
      </div>
    </div>
  `;

  try {
    const [summary, evolutionLines] = await Promise.all([
      apiGet("/collection"),
      apiGet("/evolution-lines/available")
    ]);
    collectionSummary = summary;
    collectionEvolutionLines = evolutionLines || [];
    collectionRenderAutomaticSummary(summary);
  } catch (err) {
    app.querySelector(".collection-auto-page").insertAdjacentHTML(
      "beforeend",
      `<div class="card border-red-900 mt-3"><p class="text-sm text-red-300">${escapeHtml(err.message || gameT("rest.c2c8d7a4f393"))}</p></div>`
    );
  }
};

function collectionRenderAutomaticSummary(summary) {
  document.getElementById("collection-points").textContent = Number(summary.points || 0).toLocaleString(getGameLocale());
  document.getElementById("collection-added").textContent = `${summary.addedDigimons || 0} / ${summary.totalDigimons || 0}`;
  document.getElementById("collection-completed").textContent = summary.completedDigimons || 0;

  const milestones = summary.milestones || [];
  const reached = milestones.filter(milestone => milestone.reached).length;
  document.getElementById("collection-milestones").innerHTML = `
    <div class="flex items-center justify-between gap-3 collection-milestones-summary">
      <div>
        <h3 class="font-bold">${escapeHtml(gameT("rest.bbf278d53212"))}</h3>
        <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.652c6bdce0ad", {v1:(reached),v2:(milestones.length)}))}</p>
      </div>
      <button class="btn-sm btn-primary shrink-0" type="button" onclick="collectionOpenMilestones()">${escapeHtml(gameT("rest.961848f0e05e"))}</button>
    </div>
  `;

  const entries = (summary.entries || []).slice(0, 6).map(entry => `
    <li class="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm collection-recent-entry">
      <span class="min-w-0">
        <strong class="break-words">${escapeHtml(entry.speciesName || "Digimon")}</strong>
        <span class="ml-2 badge badge-${String(entry.rarity || "COMMON").toLowerCase()}">${escapeHtml(entry.rarity || "COMMON")}</span>
      </span>
      <span class="text-xs text-emerald-300 shrink-0">${escapeHtml(gameT("play.storage.registrado"))}</span>
    </li>
  `).join("");

  document.getElementById("collection-entries").innerHTML = `
    <div class="flex items-center justify-between gap-3 mb-3 collection-entries-header">
      <div>
        <h3 class="font-bold">${escapeHtml(gameT("rest.5df30f0b9b97"))}</h3>
        <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.2c125d1fe152"))}</p>
      </div>
      <button class="text-xs text-cyan-400 hover:text-cyan-300 shrink-0" type="button" onclick="collectionOpenAlbum()">${escapeHtml(gameT("rest.a2cd59103dca"))}</button>
    </div>
    <ul class="grid grid-cols-1 gap-2 collection-recent-grid">${entries || `<li class="text-xs text-slate-400">${escapeHtml(gameT("rest.10bd11b428e9"))}</li>`}</ul>
  `;
}
