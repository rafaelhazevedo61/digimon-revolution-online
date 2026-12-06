let missionTeamContextPromise = null;
let missionTeamEditingId = null;
let missionTeamEditorSelectedIds = [];
let missionTeamEditorCaptainId = null;
let missionTeamPickerDigimons = [];
let missionTeamPickerQuery = "";
let missionTeamPickerAssignedTeams = new Map();
let missionTeamPickerCurrentTeamId = null;

async function loadMissionTeamContext(force = false) {
  if (!force && missionTeamContextPromise) return missionTeamContextPromise;
  missionTeamContextPromise = Promise.all([
    apiGet("/mission-teams"),
    apiGet("/digimon/me"),
    apiGet("/missions/active")
  ]).then(([teams, digimons, activeMissions]) => ({
    teams: Array.isArray(teams) ? teams : [],
    digimons: Array.isArray(digimons) ? digimons : [],
    activeMissions: Array.isArray(activeMissions) ? activeMissions : []
  })).catch(error => {
    missionTeamContextPromise = null;
    throw error;
  });
  return missionTeamContextPromise;
}

function missionTeamUsableDigimons(digimons) {
  return digimons.filter(digimon => !["REBORN", "SACRIFICED", "COLLECTION_CONSUMED"].includes(String(digimon.status || "")));
}

function missionTeamDigimonMap(digimons) {
  return new Map(digimons.map(digimon => [String(digimon.id), digimon]));
}

function missionTeamDigimonName(digimon) {
  if (!digimon) return gameT("rest.63770f8dc2b5");
  return gameT("rest.d44cec3d4f77", {v0:(gameContentField(digimon, "name") || "Digimon"),v1:(Number(digimon.level) || 0)});
}

function missionTeamStatusLabel(digimon) {
  const labels = { ACTIVE: gameT("cycle.ativo.8263fd"), HATCHED: gameT("play.disponivel"), STORED: gameT("rest.7e7fefc0bab0") };
  return labels[String(digimon && digimon.status || "")] || gameT("play.disponivel");
}

function renderMissionTeamMember(digimon, captainId) {
  const isCaptain = String(digimon && digimon.id) === String(captainId);
  return `
    <div class="flex items-center gap-2 rounded-lg border ${isCaptain ? "border-amber-700 bg-amber-950/30" : "border-slate-700 bg-slate-900/50"} px-2 py-2">
      ${digimon ? renderDigimonVisual(digimon.imageUrl, digimon.stage, "w-10 h-10", "text-3xl") : `<span class="flex w-10 h-10 items-center justify-center rounded-lg bg-slate-800 text-xl">?</span>`}
      <div class="min-w-0 flex-1">
        <p class="truncate text-xs font-bold text-slate-100">${escapeHtml(digimon ? gameContentField(digimon, "name") : gameT("rest.63770f8dc2b5"))}</p>
        <p class="text-[0.62rem] text-slate-400">${digimon ? gameT("rest.3972dd1ab553", {v0:(Number(digimon.level) || 0),v1:(formatStage(digimon.stage)),v2:(digimon.rarity || "—")}) : gameT("rest.b560758da072")}</p>
      </div>
      ${isCaptain ? `<span class="rounded-full border border-amber-700/70 bg-amber-900/30 px-2 py-1 text-[0.55rem] font-bold uppercase tracking-wider text-amber-300">${escapeHtml(gameT("rest.752b84ce1438"))}</span>` : ""}
    </div>
  `;
}

function renderMissionTeamCard(team, digimonById, activeMissionDigimonIds = new Set()) {
  const members = (team.digimonIds || []).map(id => digimonById.get(String(id))).filter(Boolean);
  const unavailable = members.some(digimon => activeMissionDigimonIds.has(String(digimon.id)));
  return `
    <article class="card flex h-full flex-col border-slate-700 bg-slate-900/40">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-xs font-bold uppercase tracking-wider text-cyan-400">${escapeHtml(gameT("rest.d487cd4cd34f"))}</p>
          <h3 class="mt-1 truncate text-lg font-bold text-slate-100">${escapeHtml(gameContentField(team, "name"))}</h3>
          <p class="mt-1 text-xs ${unavailable ? "text-amber-300" : "text-slate-400"}">${unavailable ? gameT("rest.0d4f9686590f") : gameT("rest.5845b5612353", {v0:(members.length)})}</p>
        </div>
        <span class="rounded-full border ${unavailable ? "border-amber-800 bg-amber-950/30 text-amber-300" : "border-emerald-800 bg-emerald-950/30 text-emerald-300"} px-2 py-1 text-[0.58rem] font-bold uppercase tracking-wider">${unavailable ? gameT("rest.43bb96a4f14b") : gameT("cycle.pronto.eb72a6")}</span>
      </div>
      <div class="mt-4 space-y-2">
        ${[0, 1, 2].map(index => renderMissionTeamMember(members[index], team.captainDigimonId)).join("")}
      </div>
      <div class="mt-auto grid grid-cols-2 gap-2 pt-5">
        <button type="button" class="btn-primary col-span-2 w-full text-xs" onclick="openMissionTeamEnergy('${escapeAttr(team.id)}')">${escapeHtml(gameT("rest.a258cb0e0720"))}</button>
        <button type="button" class="btn-secondary w-full text-xs" onclick="openMissionTeamEditor('${escapeAttr(team.id)}')">${escapeHtml(gameT("rest.2b5f23437f58"))}</button>
        <button type="button" class="btn-secondary w-full text-xs" onclick="deleteMissionTeam('${escapeAttr(team.id)}')">${escapeHtml(gameT("rest.8e7c1314fe0b"))}</button>
      </div>
    </article>
  `;
}

async function renderMissionTeamsPage() {
  const app = document.getElementById("app");
  showBottomNav("mission-teams");
  app.innerHTML = `
    <div class="page-container mission-teams-page">
      <header class="mb-4 flex items-start justify-between gap-3 border-b border-slate-800 pb-4 lg:items-end">
        <div>
          <button class="progression-back-button mb-3" onclick="navigateTo('missions')"><span aria-hidden="true">←</span> ${escapeHtml(gameT("rest.7466cc70ba99"))}</button>
          <p class="progression-eyebrow progression-eyebrow-cyan">${escapeHtml(gameT("rest.126cee3a50f1"))}</p>
          <h2 class="progression-page-title">${escapeHtml(gameT("play.meus.times"))}</h2>
          <p class="progression-page-subtitle">${escapeHtml(gameT("rest.40b07046b08b"))}</p>
        </div>
        <div class="flex shrink-0 flex-col items-end gap-2">
          <button id="mission-team-new" type="button" class="btn-primary text-xs disabled:opacity-50" onclick="openMissionTeamEditor()" disabled>${escapeHtml(gameT("rest.df44ce46f85e"))}</button>
          <p id="mission-team-capacity" class="text-right text-xs text-slate-400" aria-live="polite">${escapeHtml(gameT("rest.123e2ed2798f"))}</p>
        </div>
      </header>
      <section class="mb-5 rounded-xl border border-cyan-800/70 bg-cyan-950/20 p-3 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-4">
        <p class="text-sm font-bold text-cyan-200">${escapeHtml(gameT("rest.a3a7b250b243"))}</p>
        <p class="mt-1 text-xs leading-relaxed text-slate-400">${escapeHtml(gameT("rest.a1e59f4994b1"))}</p>
      </section>
      <div id="mission-teams-list" class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        <div class="card h-48 animate-pulse"></div>
        <div class="card h-48 animate-pulse"></div>
      </div>
    </div>
  `;

  try {
    const container = document.getElementById("mission-teams-list");
    const capacity = document.getElementById("mission-team-capacity");
    const newButton = document.getElementById("mission-team-new");
    const [context, dashboard] = await Promise.all([
      loadMissionTeamContext(true),
      apiGet("/players/me/dashboard").catch(() => null)
    ]);
    if (!container.isConnected) return;
    const slots = dashboard?.slotInfo?.maxTeamSlots;
    newButton.disabled = false;
    if (Number.isInteger(slots)) {
      const limit = Math.max(3, Math.min(10, slots));
      newButton.dataset.teamLimit = String(limit);
      const full = context.teams.length >= limit;
      capacity.textContent = gameT("rest.291132a70344", {v0:(context.teams.length),v1:(limit),v2:(full ? gameT("rest.cc3d19f04e59") : "")});
      capacity.classList.toggle("text-amber-300", full);
      capacity.classList.toggle("text-slate-400", !full);
    } else {
      capacity.textContent = gameT("rest.a9dbb1674fbf");
    }
    const digimonById = missionTeamDigimonMap(context.digimons);
    const activeMissionDigimonIds = new Set(context.activeMissions.flatMap(mission => mission.digimonIds || [] ).map(String));
    if (context.teams.length === 0) {
      container.innerHTML = `
        <div class="card border-dashed border-cyan-800 bg-cyan-950/15 text-center md:col-span-2 xl:col-span-3 2xl:col-span-4">
          <p class="text-3xl">◈</p>
          <p class="mt-2 font-bold text-slate-100">${escapeHtml(gameT("rest.3465a01aec31"))}</p>
          <p class="mt-1 text-sm text-slate-400">${escapeHtml(gameT("rest.f79af292a1ec"))}</p>
          <button type="button" class="btn-primary mt-4" onclick="openMissionTeamEditor()">${escapeHtml(gameT("rest.02bbc223d3f9"))}</button>
        </div>
      `;
      return;
    }
    container.innerHTML = context.teams.map(team => renderMissionTeamCard(team, digimonById, activeMissionDigimonIds)).join("");
  } catch (error) {
    const container = document.getElementById("mission-teams-list");
    if (container) container.innerHTML = `<div class="card border-red-900 md:col-span-2 xl:col-span-3 2xl:col-span-4"><p class="text-red-300">${escapeHtml(error.message)}</p></div>`;
  }
}

async function openMissionTeamEnergy(teamId) {
  if (document.getElementById("mission-team-energy-dialog")) return;
  const dialog = document.createElement("dialog");
  dialog.id = "mission-team-energy-dialog";
  dialog.className = "card m-auto w-[calc(100%-2rem)] max-w-md max-h-[85vh] overflow-y-auto text-slate-100 backdrop:bg-black/70";
  dialog.setAttribute("aria-labelledby", "mission-team-energy-title");
  dialog.innerHTML = `
    <h3 id="mission-team-energy-title" class="text-lg font-bold">${escapeHtml(gameT("rest.a258cb0e0720"))}</h3>
    <p data-energy-status class="mt-2 text-sm text-slate-300" aria-live="polite">${escapeHtml(gameT("rest.a55e4e7ba00e"))}</p>
    <form method="dialog" class="mt-4"><button class="btn-secondary w-full">${escapeHtml(gameT("play.fechar"))}</button></form>
  `;
  document.querySelector(".mission-teams-page").appendChild(dialog);
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
  const endpoint = `/inventory/energy/team/${encodeURIComponent(teamId)}`;
  const status = dialog.querySelector("[data-energy-status]");
  try {
    const preview = await apiGet(endpoint);
    if (!dialog.open) return;

    const items = [
      { type: "ENERGY_CELL", label: gameT("play.celula.de.energia"), quantity: preview.energyCells, gain: "cellRecovery" },
      { type: "VIP_ENERGY_CHARGE", label: gameT("play.carga.de.energia.total"), quantity: preview.vipCharges, gain: "vipRecovery" }
    ];
    const full = preview.members.every(member => member.vipRecovery === 0);
    const hasItems = items.some(item => item.quantity > 0);
    status.textContent = full ? gameT("rest.a34dc04d8e25") :
      hasItems ? gameT("rest.00c408216a19") :
      gameT("rest.e9da1d6f64c5");
    const controls = document.createElement("form");
    controls.className = "mt-4 space-y-3";
    controls.innerHTML = `
      <p class="break-words text-sm font-semibold">${escapeHtml(preview.teamName)}</p>
      <label class="block text-sm" for="mission-team-energy-item">${escapeHtml(gameT("rest.a8c5851712ef"))}</label>
      <select id="mission-team-energy-item" class="input w-full">
        ${items.map(item => `<option value="${item.type}" ${item.quantity <= 0 ? "disabled" : ""}>${escapeHtml(gameT("rest.a36e35be4d9b", {v2:(item.label),v3:(item.quantity)}))}</option>`).join("")}
      </select>
      <ul class="space-y-2 text-sm" data-energy-members></ul>
      <button class="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50" type="submit">${escapeHtml(gameT("rest.928b1dfa01d1"))}</button>
    `;
    status.after(controls);
    const selector = controls.querySelector("select");
    const members = controls.querySelector("[data-energy-members]");
    const submit = controls.querySelector("button");
    const close = dialog.querySelector('form[method="dialog"] button');
    const refreshPreview = () => {
      const item = items.find(option => option.type === selector.value);
      members.innerHTML = preview.members.map(member => {
        const gain = item ? member[item.gain] : 0;
        return `<li class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg bg-slate-800 px-3 py-2">
          <span class="min-w-0 break-words font-semibold">${escapeHtml(gameContentField(member, "name"))}</span>
          <span class="text-slate-300">${member.energy}/${member.maxEnergy}${gain > 0 ? ` <strong class="text-emerald-300">+${gain}</strong>` : ""}</span>
        </li>`;
      }).join("");
      submit.disabled = full || !item || item.quantity <= 0;
    };
    selector.disabled = full || !hasItems;
    selector.addEventListener("change", refreshPreview);
    refreshPreview();
    dialog.addEventListener("cancel", event => {
      if (close.disabled) event.preventDefault();
    });
    controls.addEventListener("submit", async event => {
      event.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      close.disabled = true;
      selector.disabled = true;
      try {
        const result = await apiPost(endpoint, {
          itemType: selector.value,
          memberIds: preview.members.map(member => member.id)
        });
        dialog.close();
        missionTeamContextPromise = null;
        showToast(gameT("rest.1b04a4bdcbd7", {v0:(result.energyRecovered)}));
      } catch (error) {
        status.textContent = error.message;
        close.disabled = false;
        selector.disabled = false;
        refreshPreview();
      }
    });
  } catch (error) {
    status.textContent = error.message;
  }
}

function missionTeamPickerFilteredDigimons() {
  const query = missionTeamPickerQuery.trim().toLowerCase();
  const stage = document.getElementById("mission-team-picker-stage")?.value || "";
  return missionTeamPickerDigimons.filter(digimon => {
    const searchable = [digimon.name, digimon.stage, digimon.type, digimon.rarity, digimon.personality]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return (!query || searchable.includes(query)) && (!stage || String(digimon.stage) === stage);
  });
}

function renderMissionTeamPickerList() {
  const container = document.getElementById("mission-team-picker-results");
  const count = document.getElementById("mission-team-picker-count");
  if (!container) return;
  const filtered = missionTeamPickerFilteredDigimons();
  const visible = missionTeamPickerQuery.trim() || document.getElementById("mission-team-picker-stage")?.value
    ? filtered.slice(0, 60)
    : filtered.slice(0, 30);
  if (count) count.textContent = gameT("rest.5faa9049eb55", {v0:(filtered.length),v1:(filtered.length === 1 ? "" : "s")});
  if (!visible.length) {
    container.innerHTML = `<div class="rounded-xl border border-dashed border-slate-700 p-5 text-center text-sm text-slate-400">${escapeHtml(gameT("rest.de977ae8cba0"))}</div>`;
    return;
  }
  container.innerHTML = visible.map(digimon => {
    const id = String(digimon.id);
    const selected = missionTeamEditorSelectedIds.includes(id);
    const assignedTeam = missionTeamPickerAssignedTeams.get(id);
    const assignedElsewhere = Boolean(assignedTeam);
    const blocked = !selected && (assignedElsewhere || missionTeamEditorSelectedIds.length >= 3);
    const assignmentLabel = assignedElsewhere
      ? gameT("rest.659152a7dc55", {v0:(gameContentField(assignedTeam, "name"))})
      : missionTeamStatusLabel(digimon);
    const statusLabel = selected && assignedElsewhere ? gameT("rest.b96eb9fc14b3", {v0:(assignmentLabel)}) : assignmentLabel;
    return `
      <button type="button" class="flex items-center gap-3 rounded-xl border ${selected ? "border-cyan-500 bg-cyan-950/40" : assignedElsewhere ? "border-amber-800/70 bg-amber-950/20" : "border-slate-700 bg-slate-900/60 hover:border-slate-500"} ${blocked ? "cursor-not-allowed opacity-55" : ""} p-2 text-left transition" ${blocked ? "disabled" : ""} onclick="toggleMissionTeamDigimon('${escapeAttr(id)}')">
        ${renderDigimonVisual(digimon.imageUrl, digimon.stage, "h-12 w-12", "text-3xl")}
        <span class="min-w-0 flex-1"><span class="block truncate text-xs font-bold text-slate-100">${escapeHtml(gameContentField(digimon, "name") || "Digimon")}</span><span class="mt-1 block truncate text-[0.62rem] text-slate-400">${escapeHtml(gameT("rest.2db7c3950f11", {v6:(Number(digimon.level) || 0),v7:(formatStage(digimon.stage)),v8:(digimon.rarity || "—")}))}</span><span class="mt-1 block truncate text-[0.58rem] ${assignedElsewhere ? "text-amber-300" : "text-slate-500"}">${escapeHtml(statusLabel)}</span></span>
        <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${selected ? "border-cyan-400 bg-cyan-500 text-slate-950" : assignedElsewhere ? "border-amber-700 text-amber-300" : "border-slate-600 text-slate-500"} text-xs font-bold">${selected ? "✓" : assignedElsewhere ? "×" : "+"}</span>
      </button>
    `;
  }).join("");
  if (filtered.length > visible.length) {
    container.insertAdjacentHTML("beforeend", `<p class="px-2 pt-1 text-center text-[0.65rem] text-slate-500">${escapeHtml(gameT("rest.625f33244cfe", {v0:(visible.length),v1:(filtered.length)}))}</p>`);
  }
}

function renderMissionTeamEditorSelection() {
  const container = document.getElementById("mission-team-selected-list");
  const count = document.getElementById("mission-team-selected-count");
  if (count) count.textContent = gameT("rest.8c258f616756", {v0:(missionTeamEditorSelectedIds.length)});
  if (container) {
    const byId = missionTeamDigimonMap(missionTeamPickerDigimons);
    container.innerHTML = [0, 1, 2].map(index => {
      const digimon = byId.get(String(missionTeamEditorSelectedIds[index]));
      return digimon
        ? `<div class="flex items-center gap-2 rounded-lg border border-cyan-800/70 bg-cyan-950/20 px-2 py-2"><span class="text-xs font-bold text-cyan-400">${index + 1}</span>${renderDigimonVisual(digimon.imageUrl, digimon.stage, "h-9 w-9", "text-2xl")}<span class="min-w-0 flex-1 truncate text-xs font-bold text-slate-100">${escapeHtml(gameContentField(digimon, "name"))}</span><button type="button" class="text-slate-500 hover:text-red-300" aria-label="${escapeAttr(gameT("rest.b3c4a83f9dd9", {v3:(gameContentField(digimon, "name"))}))}" onclick="toggleMissionTeamDigimon('${escapeAttr(digimon.id)}')">${escapeHtml("×")}</button></div>`
        : `<div class="flex items-center gap-2 rounded-lg border border-dashed border-slate-700 px-2 py-2 text-xs text-slate-500"><span class="font-bold">${index + 1}</span> ${escapeHtml(gameT("rest.69d2c2b4c7bf"))}</div>`;
    }).join("");
  }
  const captain = document.getElementById("mission-team-captain");
  if (captain) {
    if (!missionTeamEditorSelectedIds.includes(String(missionTeamEditorCaptainId))) {
      missionTeamEditorCaptainId = missionTeamEditorSelectedIds[0] || null;
    }
    const byId = missionTeamDigimonMap(missionTeamPickerDigimons);
    captain.innerHTML = missionTeamEditorSelectedIds.map(id => {
      const digimon = byId.get(String(id));
      return digimon ? `<option value="${escapeAttr(id)}" ${String(id) === String(missionTeamEditorCaptainId) ? "selected" : ""}>${escapeHtml(missionTeamDigimonName(digimon))}</option>` : "";
    }).join("");
    captain.disabled = missionTeamEditorSelectedIds.length === 0;
    captain.onchange = event => { missionTeamEditorCaptainId = event.target.value || null; };
  }
}

function toggleMissionTeamDigimon(digimonId) {
  const id = String(digimonId);
  if (missionTeamEditorSelectedIds.includes(id)) {
    missionTeamEditorSelectedIds = missionTeamEditorSelectedIds.filter(selectedId => selectedId !== id);
  } else if (missionTeamEditorSelectedIds.length < 3) {
    missionTeamEditorSelectedIds = [...missionTeamEditorSelectedIds, id];
  } else {
    showToast(gameT("rest.8380202bf841"), "error");
    return;
  }
  renderMissionTeamEditorSelection();
  renderMissionTeamPickerList();
}

function openMissionTeamPicker() {
  const existing = document.getElementById("mission-team-picker-modal");
  if (existing) existing.remove();
  missionTeamPickerQuery = "";
  const overlay = document.createElement("div");
  overlay.id = "mission-team-picker-modal";
  overlay.className = "fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `
      <div class="card max-h-[94vh] w-[calc(100vw-2rem)] overflow-y-auto p-4 sm:p-5 lg:w-[92vw] lg:p-6 xl:w-[94vw] 2xl:max-w-[1800px]" onclick="event.stopPropagation()">
      <div class="mb-4 flex items-start justify-between gap-3"><div><p class="text-xs font-bold uppercase tracking-wider text-cyan-400">${escapeHtml(gameT("rest.a39cd79ccba8"))}</p><h3 class="mt-1 text-xl font-bold text-slate-100">${escapeHtml(gameT("rest.69e2f10e2e53"))}</h3><p class="mt-1 text-sm text-slate-400">${escapeHtml(gameT("rest.36360d124a90"))}</p><p class="mt-2 text-xs text-amber-300/90">${escapeHtml(gameT("rest.c1737ca9a4ea"))}</p></div><button type="button" class="text-2xl leading-none text-slate-400 hover:text-white" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('mission-team-picker-modal')?.remove()">${escapeHtml("×")}</button></div>
      <div class="mb-3 flex flex-col gap-2 sm:flex-row"><input id="mission-team-picker-search" class="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-500" autocomplete="off" placeholder="${escapeAttr(gameT("rest.d6188e1a68e1"))}" aria-label="${escapeAttr(gameT("cycle.buscar.digimon"))}" /><select id="mission-team-picker-stage" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-500" aria-label="${escapeAttr(gameT("play.filtrar.por.estagio"))}"><option value="">${escapeHtml(gameT("play.todos.os.estagios"))}</option>${["BABY", "BABY_II", "ROOKIE", "CHAMPION", "ULTIMATE", "MEGA"].map(stage => `<option value="${stage}">${escapeHtml(formatStage(stage))}</option>`).join("")}</select></div>
      <div class="mb-3 flex items-center justify-between gap-2"><span id="mission-team-picker-count" class="text-xs font-bold text-slate-400"></span><span class="rounded-full border border-cyan-800 bg-cyan-950/30 px-2 py-1 text-xs font-bold text-cyan-300">${escapeHtml(gameT("rest.992032fd7710", {v10:(missionTeamEditorSelectedIds.length)}))}</span></div>
      <div id="mission-team-picker-results" class="grid max-h-[55vh] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:max-h-[64vh] lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"></div>
      <button type="button" class="btn-primary mt-4 w-full" onclick="document.getElementById('mission-team-picker-modal')?.remove()">${escapeHtml(gameT("rest.7ca3718e7857"))}</button>
    </div>
  `;
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  const search = document.getElementById("mission-team-picker-search");
  search?.addEventListener("input", event => { missionTeamPickerQuery = event.target.value; renderMissionTeamPickerList(); });
  document.getElementById("mission-team-picker-stage")?.addEventListener("change", renderMissionTeamPickerList);
  renderMissionTeamPickerList();
  search?.focus();
}

function openMissionTeamEditor(teamId = null) {
  loadMissionTeamContext().then(context => {
    const limit = document.getElementById("mission-team-new")?.dataset.teamLimit;
    if (!teamId && limit && context.teams.length >= Number(limit)) {
      showMissionTeamCapacityModal(Number(limit));
      return;
    }
    const team = teamId ? context.teams.find(item => String(item.id) === String(teamId)) : null;
    if (teamId && !team) {
      showToast(gameT("rest.91fd94739b1d"), "error");
      return;
    }
    missionTeamEditingId = team ? team.id : null;
    missionTeamPickerDigimons = missionTeamUsableDigimons(context.digimons);
    missionTeamPickerCurrentTeamId = team ? String(team.id) : null;
    missionTeamPickerAssignedTeams = new Map();
    context.teams.forEach(existingTeam => {
      if (String(existingTeam.id) === String(missionTeamPickerCurrentTeamId)) return;
      (existingTeam.digimonIds || []).forEach(id => missionTeamPickerAssignedTeams.set(String(id), existingTeam));
    });
    missionTeamEditorSelectedIds = team && Array.isArray(team.digimonIds) ? team.digimonIds.map(String) : [];
    missionTeamEditorCaptainId = team ? String(team.captainDigimonId) : null;
    const overlay = document.createElement("div");
    overlay.id = "mission-team-editor-modal";
    overlay.className = "fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
      <div class="card max-h-[92vh] w-[calc(100vw-2rem)] overflow-y-auto p-4 sm:p-5 lg:w-[92vw] lg:p-6 xl:w-[94vw] 2xl:max-w-[1800px]" onclick="event.stopPropagation()">
        <div class="mb-5 flex items-start justify-between gap-3"><div><p class="text-xs font-bold uppercase tracking-wider text-cyan-400">${escapeHtml(gameT("rest.8fb2e0e8749d"))}</p><h3 class="mt-1 text-xl font-bold text-slate-100">${team ? gameT("rest.34fe6845a93f") : gameT("rest.df44ce46f85e")}</h3><p class="mt-1 max-w-2xl text-sm text-slate-400">${escapeHtml(gameT("rest.73f8b4085654"))}</p></div><button type="button" class="text-2xl leading-none text-slate-400 hover:text-white" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('mission-team-editor-modal')?.remove()">${escapeHtml("×")}</button></div>
        <div class="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-start">
          <div>
            <label class="mb-4 block text-xs font-bold uppercase tracking-wider text-slate-400">${escapeHtml(gameT("rest.cf4a15a92f04"))}<input id="mission-team-name" class="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-500" maxlength="40" value="${escapeAttr(team ? gameContentField(team, "name") : gameT("rest.df44ce46f85e"))}" placeholder="${escapeAttr(gameT("rest.437137a39725"))}" /></label>
            <div class="rounded-xl border border-slate-700 bg-slate-950/40 p-3 sm:p-4"><div class="flex items-center justify-between gap-2"><div><p class="text-xs font-bold uppercase tracking-wider text-slate-400">${escapeHtml(gameT("rest.7ab9269cd69d"))}</p><p id="mission-team-selected-count" class="mt-1 text-xs text-cyan-300"></p></div><button type="button" class="btn-secondary text-xs" onclick="openMissionTeamPicker()">${escapeHtml(gameT("rest.2f8044244cd9"))}</button></div><div id="mission-team-selected-list" class="mt-3 space-y-2 lg:grid lg:grid-cols-3 lg:gap-2 lg:space-y-0"></div></div>
          </div>
          <div class="flex flex-col rounded-xl border border-cyan-900/70 bg-cyan-950/15 p-4 lg:min-h-[18rem]">
            <p class="text-xs font-bold uppercase tracking-wider text-cyan-300">${escapeHtml(gameT("rest.ebc0e3746eed"))}</p>
            <p class="mt-2 text-sm leading-relaxed text-slate-300">${escapeHtml(gameT("rest.fd954f206ba2"))}</p>
            <label class="mt-5 block text-xs font-bold uppercase tracking-wider text-amber-300">${escapeHtml(gameT("rest.26c9a40065fa"))}<select id="mission-team-captain" class="mt-2 w-full rounded-lg border border-amber-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-amber-500"></select></label>
            ${missionTeamPickerDigimons.length < 1 ? `<p class="mt-4 rounded-lg border border-amber-800 bg-amber-950/30 px-3 py-2 text-xs text-amber-200">${escapeHtml(gameT("rest.d156cfd47b25"))}</p>` : `<p class="mt-4 text-xs leading-relaxed text-slate-500">${escapeHtml(gameT("rest.bfde975bf0e2"))}</p>`}
            <div class="mt-auto flex gap-2 pt-6"><button type="button" class="btn-secondary flex-1" onclick="document.getElementById('mission-team-editor-modal')?.remove()">${escapeHtml(gameT("play.cancelar"))}</button><button id="mission-team-save-button" type="button" class="btn-primary flex-1" ${missionTeamPickerDigimons.length < 1 ? "disabled" : ""} onclick="saveMissionTeamFromEditor()">${escapeHtml(gameT("rest.f073029018cb"))}</button></div>
          </div>
        </div>
      </div>
    `;
    overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
    renderMissionTeamEditorSelection();
  }).catch(error => showToast(error.message, "error"));
}

function isMissionTeamCapacityError(error) {
  return /limite de times atingido|expansor de slot de time/i.test(gameMessageSource(error));
}

function showMissionTeamCapacityModal(limit = Number(document.getElementById("mission-team-new")?.dataset.teamLimit)) {
  const maxReached = limit >= 10;
  document.getElementById("mission-team-capacity-modal")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "mission-team-capacity-modal";
  overlay.className = "fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "mission-team-capacity-modal-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-md" onclick="event.stopPropagation()">
      <div class="mb-5 flex items-start justify-between gap-3">
        <div>
          <p class="text-xs font-bold uppercase tracking-wider text-amber-400">${escapeHtml(gameT("rest.1383792d776b"))}</p>
          <h3 id="mission-team-capacity-modal-title" class="mt-1 text-xl font-bold text-slate-100">${escapeHtml(gameT("rest.1a5fa59d4de1"))}</h3>
        </div>
        <button type="button" class="text-2xl leading-none text-slate-400 hover:text-white" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('mission-team-capacity-modal')?.remove()">${escapeHtml("×")}</button>
      </div>
      ${maxReached ? `<p class="text-sm leading-relaxed text-slate-300">${escapeHtml(gameT("rest.01a812e59516"))}</p>` : `<p class="text-sm leading-relaxed text-slate-300">${escapeHtml(gameT("rest.7f0e51fb9672"))} <strong class="text-amber-300">${escapeHtml(gameT("rest.c47aab46bc35"))}</strong> ${escapeHtml(gameT("rest.7768e635bb47"))}</p>
      <p class="mt-3 text-xs leading-relaxed text-slate-500">${escapeHtml(gameT("rest.cc0d73d7a478"))}</p>`}
      <div class="mt-6 flex gap-2">
        <button type="button" class="btn-secondary flex-1" onclick="document.getElementById('mission-team-capacity-modal')?.remove()">${escapeHtml(gameT("play.fechar"))}</button>
        ${maxReached ? "" : `<button type="button" class="btn-primary flex-1" onclick="document.getElementById('mission-team-capacity-modal')?.remove(); navigateTo('shop')">${escapeHtml(gameT("rest.b35794b6927b"))}</button>`}
      </div>
    </div>
  `;
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

async function saveMissionTeamFromEditor() {
  const name = document.getElementById("mission-team-name")?.value?.trim();
  const digimonIds = missionTeamEditorSelectedIds.map(String);
  const captainDigimonId = document.getElementById("mission-team-captain")?.value;
  if (!name || digimonIds.length < 1 || digimonIds.length > 3 || new Set(digimonIds).size !== digimonIds.length || !captainDigimonId) {
    showToast(gameT("rest.f56171ad07e5"), "error");
    return;
  }
  const button = document.getElementById("mission-team-save-button");
  if (button) { button.disabled = true; button.textContent = gameT("play.saving"); }
  const editing = Boolean(missionTeamEditingId);
  try {
    const body = { name, digimonIds, captainDigimonId };
    if (editing) await apiPut(`/mission-teams/${missionTeamEditingId}`, body);
    else await apiPost("/mission-teams", body);
    document.getElementById("mission-team-editor-modal")?.remove();
    missionTeamContextPromise = null;
    showToast(editing ? gameT("rest.63e7c85aa6e5") : gameT("rest.1647d7f00b25"));
    await renderMissionTeamsPage();
  } catch (error) {
    if (isMissionTeamCapacityError(error)) showMissionTeamCapacityModal();
    else showToast(error.message, "error");
    if (button) { button.disabled = false; button.textContent = gameT("rest.f073029018cb"); }
  }
}

function openMissionTeamEditorForCurrent(teamId) {
  openMissionTeamEditor(teamId);
}

async function deleteMissionTeam(teamId) {
  if (!(await showConfirm(gameT("rest.bbbe785c3e75"), { title: gameT("rest.61add7511016"), confirmText: gameT("rest.8e7c1314fe0b"), danger: true }))) return;
  try {
    await apiDelete(`/mission-teams/${teamId}`);
    missionTeamContextPromise = null;
    showToast(gameT("rest.69c71f127175"));
    await renderMissionTeamsPage();
  } catch (error) {
    showToast(error.message, "error");
  }
}

function openMissionTeamSelectionModal(missionId) {
  const mission = window._missionDefinitions && window._missionDefinitions[missionId];
  if (!mission) {
    showToast(gameT("rest.e8bbebb63627"), "error");
    return;
  }
  loadMissionTeamContext().then(context => {
    const activeIds = new Set(context.activeMissions.flatMap(item => item.digimonIds || []).map(String));
    const occupiedSlots = context.activeMissions.length;
    const digimonById = missionTeamDigimonMap(context.digimons);
    const overlay = document.createElement("div");
    overlay.id = "mission-team-selection-modal";
    overlay.className = "fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    const cards = context.teams.map(team => {
      const members = (team.digimonIds || []).map(id => digimonById.get(String(id)));
      const missing = members.some(member => !member);
      const lowLevel = members.some(member => member && (Number(member.level) < Number(mission.requiredLevel) || (typeof stageProgressionRank === "function" && stageProgressionRank(member.stage) < stageProgressionRank(mission.requiredStage))));
      const busy = members.some(member => member && activeIds.has(String(member.id)));
      const valid = !missing && !lowLevel && !busy && occupiedSlots < 3;
      const reason = occupiedSlots >= 3 ? gameT("rest.d67ce20c79d1") : missing ? gameT("rest.43c1d88d5124") : busy ? gameT("rest.0eb0a704342d") : lowLevel ? gameT("rest.d7464ffa99ee", {v0:(Number(mission.requiredLevel) || 0),v1:(formatStage(mission.requiredStage))}) : gameT("rest.aa0f06b032ea");
      return `
        <article class="rounded-xl border ${valid ? "border-cyan-700 bg-cyan-950/20" : "border-slate-700 bg-slate-900/50 opacity-75"} p-3">
          <div class="flex items-start justify-between gap-2">
            <div><p class="font-bold text-slate-100">${escapeHtml(gameContentField(team, "name"))}</p><p class="mt-1 text-xs ${valid ? "text-emerald-300" : "text-amber-300"}">${reason}</p></div>
            <span class="text-[0.65rem] font-bold text-slate-500">${members.filter(Boolean).length}/3</span>
          </div>
          <div class="mt-3 grid grid-cols-3 gap-2">${members.map(member => member ? `<div class="rounded-lg border border-slate-700 bg-slate-900/60 p-2 text-center">${renderDigimonVisual(member.imageUrl, member.stage, "mx-auto h-10 w-10", "text-3xl")}<p class="mt-1 truncate text-[0.6rem] font-bold text-slate-200">${escapeHtml(gameContentField(member, "name"))}</p><p class="text-[0.55rem] text-slate-500">${escapeHtml(gameT("rest.fe0949dd48ef", {v2:(Number(member.level) || 0)}))}</p></div>` : `<div class="rounded-lg border border-red-900 bg-red-950/20 p-2 text-center text-xs text-red-300">?</div>`).join("")}</div>
          <button type="button" class="btn-primary mt-3 w-full text-xs" ${valid ? "" : "disabled"} onclick="confirmMissionTeam('${escapeAttr(team.id)}', '${escapeAttr(missionId)}')">${escapeHtml(gameT("rest.a725f19c032e"))}</button>
        </article>
      `;
    }).join("");
    overlay.innerHTML = `
      <div class="card max-h-[90vh] w-full max-w-2xl overflow-y-auto" onclick="event.stopPropagation()">
        <div class="mb-5 flex items-start justify-between gap-3">
          <div><p class="text-xs font-bold uppercase tracking-wider text-cyan-400">${escapeHtml(gameT("rest.bb19b7a025c8"))}</p><h3 class="mt-1 text-xl font-bold text-slate-100">${escapeHtml(gameT("rest.96c56b549c9d"))}</h3><p class="mt-1 text-sm text-slate-400">${escapeHtml(gameT("rest.29b53ae96e89", {v2:(formatMissionName(mission)),v3:(Math.min(occupiedSlots + 1, 3))}))}</p></div>
          <button type="button" class="text-2xl leading-none text-slate-400 hover:text-white" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('mission-team-selection-modal')?.remove()">${escapeHtml("×")}</button>
        </div>
        <p class="mb-3 text-sm text-slate-300">${escapeHtml(gameT("rest.a5bf3478f837", {v5:(missionDurationComparison(mission.durationSeconds))}))}</p>
        ${context.teams.length ? `<div class="space-y-3">${cards}</div>` : `<div class="rounded-xl border border-dashed border-cyan-800 bg-cyan-950/20 p-5 text-center"><p class="font-bold text-slate-100">${escapeHtml(gameT("rest.61d692af3d9d"))}</p><p class="mt-1 text-sm text-slate-400">${escapeHtml(gameT("rest.f06e76b49a97"))}</p><button type="button" class="btn-primary mt-4" onclick="document.getElementById('mission-team-selection-modal')?.remove(); navigateTo('mission-teams')">${escapeHtml(gameT("rest.2af3a25a66b2"))}</button></div>`}
        <button type="button" class="btn-secondary mt-4 w-full" onclick="document.getElementById('mission-team-selection-modal')?.remove()">${escapeHtml(gameT("play.cancelar"))}</button>
      </div>
    `;
    overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  }).catch(error => showToast(error.message, "error"));
}

async function confirmMissionTeam(teamId, missionId) {
  const buttons = document.querySelectorAll("#mission-team-selection-modal button");
  buttons.forEach(button => { button.disabled = true; });
  try {
    await apiPost("/missions/start", { missionId, teamId });
    document.getElementById("mission-team-selection-modal")?.remove();
    missionTeamContextPromise = null;
    showToast(gameT("rest.0bf59eef37d1"));
    navigateTo("missions");
  } catch (error) {
    showToast(error.message, "error");
    buttons.forEach(button => { button.disabled = false; });
  }
}
