const AREA_INFO = {
  NATIVE_FOREST: { get name(){return gameT("play.floresta.nativa");}, emoji: "🌲", color: "from-green-900 to-green-950", border: "border-green-700" },
  GEAR_SAVANNA: { get name(){return gameT("play.savana.gear");}, emoji: "⚙️", color: "from-amber-900 to-amber-950", border: "border-amber-700" },
  FACTORIAL_TOWN: { get name(){return gameT("play.cidade.fatorial");}, emoji: "🏭", color: "from-slate-800 to-slate-900", border: "border-slate-600" },
  FREEZELAND: { get name(){return gameT("play.terra.congelada");}, emoji: "❄️", color: "from-blue-900 to-blue-950", border: "border-blue-700" },
  SERVER_DESERT: { get name(){return gameT("play.deserto.server");}, emoji: "🏜️", color: "from-orange-900 to-orange-950", border: "border-orange-700" },
  INFINITY_MOUNTAIN: { get name(){return gameT("play.montanha.infinita");}, emoji: "🏔️", color: "from-purple-900 to-purple-950", border: "border-purple-700" }
};

const STAGE_ORDER = ["BABY", "BABY_II", "ROOKIE", "CHAMPION", "ULTIMATE", "MEGA"];
const AREA_ORDER = ["NATIVE_FOREST", "GEAR_SAVANNA", "FACTORIAL_TOWN", "FREEZELAND", "SERVER_DESERT", "INFINITY_MOUNTAIN"];

function areaProgressionRank(area) {
  return AREA_ORDER.indexOf(String(area || ""));
}

function stageProgressionRank(stage) {
  return STAGE_ORDER.indexOf(String(stage || ""));
}

function missionNumber(mission) {
  const id = String(mission && (mission.id || mission.missionId) || "");
  const match = id.match(/_(\d+)$/);
  return match ? Number(match[1]) : -1;
}

function missionIdentity(mission) {
  return String(mission && (mission.id || mission.missionId) || "");
}

function compareMissionsByDescendingProgression(a, b) {
  const requiredLevelA = Number(a.requiredLevel) || 0;
  const requiredLevelB = Number(b.requiredLevel) || 0;
  if (requiredLevelA !== requiredLevelB) return requiredLevelB - requiredLevelA;

  const missionNumberA = missionNumber(a);
  const missionNumberB = missionNumber(b);
  if (missionNumberA !== missionNumberB) return missionNumberB - missionNumberA;

  return missionIdentity(b).localeCompare(missionIdentity(a));
}

function compareMissionsByAscendingProgression(a, b) {
  const requiredLevelA = Number(a.requiredLevel) || 0;
  const requiredLevelB = Number(b.requiredLevel) || 0;
  if (requiredLevelA !== requiredLevelB) return requiredLevelA - requiredLevelB;

  const missionNumberA = missionNumber(a);
  const missionNumberB = missionNumber(b);
  if (missionNumberA !== missionNumberB) return missionNumberA - missionNumberB;

  return missionIdentity(a).localeCompare(missionIdentity(b));
}

async function renderMissionsPage() {
  const app = document.getElementById("app");
  showBottomNav("missions");

  app.innerHTML = `
    <div class="page-container missions-page-container">
      <header class="missions-page-header mb-4">
        <div>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.central.de.operacoes">${escapeHtml(gameT("play.central.de.operacoes"))}</p>
          <h2 class="progression-page-title" data-i18n="play.mapa.de.missoes">${escapeHtml(gameT("play.mapa.de.missoes"))}</h2>
          <p class="progression-page-subtitle" data-i18n="play.envie.formacoes.completas.para.explorar.areas.e.conquistar.recompensas">${escapeHtml(gameT("play.envie.formacoes.completas.para.explorar.areas.e.conquistar.recompensas"))}</p>
        </div>
        <div class="flex items-center gap-2"><button type="button" class="btn-secondary text-xs" onclick="navigateTo('mission-teams')" data-i18n="play.meus.times">${escapeHtml(gameT("play.meus.times"))}</button><div class="missions-hero-emblem" aria-hidden="true">✦</div></div>
      </header>
      <div class="missions-page-layout">
        <div id="active-missions" class="missions-page-active-column"></div>
        <section class="missions-map-section">
          <div class="dashboard-section-heading">
            <div><p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.exploracao">${escapeHtml(gameT("play.exploracao"))}</p><h3 class="progression-panel-title" data-i18n="play.areas.disponiveis">${escapeHtml(gameT("play.areas.disponiveis"))}</h3></div>
            <span class="missions-map-key"><span class="missions-map-key-dot"></span> ${escapeHtml(gameT("play.acessivel.4f2e6e"))}</span>
          </div>
          <p class="dashboard-section-note" data-i18n="play.avance.pelas.areas.para.desbloquear.missoes.mais.desafiadoras.e.envie.se">${escapeHtml(gameT("play.avance.pelas.areas.para.desbloquear.missoes.mais.desafiadoras.e.envie.se"))}</p>
          <div id="areas-list">
            <div class="mission-area-skeleton"></div>
            <div class="mission-area-skeleton"></div>
          </div>
        </section>
      </div>
    </div>
  `;

  loadActiveMissions();

  try {
    const areas = await apiGet("/areas");
    renderAreaCards(areas);
  } catch (err) {
    document.getElementById("areas-list").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>
    `;
  }
}

async function loadActiveMissions() {
  const container = document.getElementById("active-missions");
  if (!container) return;

  let slotResponse;
  try {
    slotResponse = await apiGet("/missions/slots");
  } catch (err) {
    return;
  }

  const active = Array.isArray(slotResponse) ? slotResponse : (slotResponse?.activeMissions || []);
  const totalSlots = Math.max(1, Number(slotResponse?.totalSlots) || 3);
  const unlockedSlots = Math.max(1, Math.min(totalSlots, Number(slotResponse?.unlockedSlots) || 1));
  const missionBySlot = new Map(active.map(mission => [Number(mission.slotNumber), mission]));
  const slotCards = Array.from({ length: totalSlots }, (_, index) => {
    const slotNumber = index + 1;
    const mission = missionBySlot.get(slotNumber);
    if (slotNumber > unlockedSlots) {
      return `
        <article class="missions-slot-card missions-slot-card-locked" data-mp-slot="${slotNumber}">
          <div class="missions-slot-card-header">
            <div class="missions-slot-card-info"><span class="missions-slot-card-icon" aria-hidden="true">🔒</span><div class="missions-slot-card-copy"><p class="missions-active-label">${escapeHtml(gameT("rest.6b7e59af8275", {v1:(slotNumber)}))}</p><p class="missions-slot-card-title" data-i18n="play.slot.bloqueado">${escapeHtml(gameT("play.slot.bloqueado"))}</p></div></div>
            <span class="missions-active-badge" data-i18n="play.bloqueado">${escapeHtml(gameT("play.bloqueado"))}</span>
          </div>
          <p class="missions-slot-card-description" data-i18n="play.use.um.expansor.de.slot.de.missao.no.inventario.para.liberar.este.espaco">${escapeHtml(gameT("play.use.um.expansor.de.slot.de.missao.no.inventario.para.liberar.este.espaco"))}</p>
        </article>
      `;
    }
    if (!mission) {
      return `
        <article class="missions-slot-card missions-slot-card-empty" data-mp-slot="${slotNumber}">
          <div class="missions-slot-card-header">
            <div class="missions-slot-card-info"><span class="missions-slot-card-icon" aria-hidden="true">✦</span><div class="missions-slot-card-copy"><p class="missions-active-label">${escapeHtml(gameT("rest.6b7e59af8275", {v1:(slotNumber)}))}</p><p class="missions-slot-card-title" data-i18n="play.slot.livre">${escapeHtml(gameT("play.slot.livre"))}</p></div></div>
            <span class="missions-active-badge" data-i18n="play.disponivel">${escapeHtml(gameT("play.disponivel"))}</span>
          </div>
          <p class="missions-slot-card-description" data-i18n="play.escolha.uma.missao.e.envie.um.time.para.ocupar.este.slot">${escapeHtml(gameT("play.escolha.uma.missao.e.envie.um.time.para.ocupar.este.slot"))}</p>
        </article>
      `;
    }
    return renderActiveMissionCard(mission, slotResponse?.vipExpiresAt);
  }).join("");

  container.innerHTML = `
    <section class="missions-active-section mb-4">
      <div class="dashboard-section-heading">
        <div><p class="progression-eyebrow progression-eyebrow-blue" data-i18n="play.atividade.em.campo">${escapeHtml(gameT("play.atividade.em.campo"))}</p><h3 class="progression-panel-title" data-i18n="play.slots.de.missao">${escapeHtml(gameT("play.slots.de.missao"))}</h3></div>
        <span class="dashboard-section-count dashboard-section-count-blue">${active.length}/${unlockedSlots}</span>
      </div>
      <p class="dashboard-section-note">${escapeHtml(gameT("play.mission.slots", {open:unlockedSlots,total:totalSlots}))}</p>
      <div class="missions-active-list grid grid-cols-1 gap-3">${slotCards}</div>
    </section>
  `;

  startMissionsPageTimers();
}

function formatMissionName(mission) {
  const id = mission.id || mission.missionId;
  const names = {
    MISSION_ADMIN: gameT("play.missao.de.teste"),
    MISSION_1: gameT("play.patrulha.na.floresta.nativa"),
    MISSION_2: gameT("play.cacada.na.savana.gear"),
    MISSION_3: gameT("play.investigacao.na.cidade.fatorial"),
    MISSION_4: gameT("play.expedicao.na.terra.congelada"),
    MISSION_5: gameT("play.travessia.do.deserto.server"),
    MISSION_6: gameT("play.ascensao.a.montanha.infinita")
  };
  if (names[id]) return names[id];

  const friendlyName = mission.name || mission.missionName;
  if (!friendlyName) return gameT("play.missao");

  return String(gameServerText(friendlyName))
    .replace(/Gear Savanna/g, gameT("play.savana.gear"))
    .replace(/Factorial Town/g, gameT("play.cidade.fatorial"))
    .replace(/Freezeland/g, gameT("play.terra.congelada"))
    .replace(/Server Desert/g, gameT("play.deserto.server"))
    .replace(/Infinity Mountain/g, gameT("play.montanha.infinita"));
}

function renderActiveMissionCard(m, vipExpiresAt) {
  const vipActive = new Date(vipExpiresAt).getTime() > Date.now();
  const now = Date.now();
  const endsAt = new Date(m.endsAt).getTime();
  const remaining = Math.max(0, Math.floor((endsAt - now) / 1000));
  const done = m.status === "COMPLETED" || remaining <= 0;
  const missionStatus = done ? `<button class="btn-sm btn-primary" onclick="claimMissionFromList('${m.missionInstanceId}')" data-i18n="play.resgatar">${escapeHtml(gameT("play.resgatar"))}</button>` : `<span class="missions-active-badge" data-i18n="play.em.andamento">${escapeHtml(gameT("play.em.andamento"))}</span>`;
  const automationLocked = Boolean(m.teamId && !vipActive);
  const autoRepeatControls = m.teamId && vipActive
    ? `<div class="missions-auto-mode-actions">
        <button class="btn-sm ${m.autoRepeatEnabled ? "btn-primary" : "btn-secondary"}" onclick="toggleMissionAutoRepeat('${m.missionInstanceId}', ${!m.autoRepeatEnabled})">${m.autoRepeatEnabled ? gameT("play.repeticao.ativa") : gameT("play.repeat.after.claim")}</button>
        <button type="button" class="btn-sm ${m.autoClaimEnabled ? "btn-primary" : "btn-secondary"}" onclick="toggleMissionAutoClaim('${m.missionInstanceId}', ${!m.autoClaimEnabled})">${m.autoClaimEnabled ? gameT("play.automatico.ativo") : gameT("play.full.auto")}</button>
      </div>`
    : "";

  return `
    <article class="missions-active-card ${done ? "missions-active-card-ready" : ""}" data-mp-instance="${m.missionInstanceId}" data-mp-ends-at="${m.endsAt}" data-mp-vip-expires-at="${escapeAttr(vipExpiresAt || "")}" data-mp-auto-claim="${vipActive && m.autoClaimEnabled ? "true" : "false"}">
      <div class="missions-active-icon" aria-hidden="true">✦</div>
      <div class="missions-active-main">
        <p class="missions-active-label">${escapeHtml(gameT("rest.553830fee4ed", {v5:(m.slotNumber ? gameT("rest.375fdca7304b", {v0:(m.slotNumber)}) : "")}))}</p>
        <p class="missions-active-name">${escapeHtml(formatMissionName(m))}</p>
        <p class="missions-active-team">${escapeHtml(m.teamName || (m.teamId ? gameT("play.time.de.missao") : gameT("play.missao.legada")))}${m.teamId ? "· 3 Digimons" : ""}</p>
        <div class="missions-active-state"><span class="missions-active-dot ${done ? "missions-active-dot-ready" : ""}"></span><span class="mp-timer">${done ? gameT("play.concluida") : gameT("play.return.in",{time:formatTime(remaining)})}</span></div>
        ${automationLocked ? `
          <div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span class="inline-flex items-center gap-1 whitespace-nowrap text-xs text-amber-300">
              <span aria-hidden="true">🔒</span> ${escapeHtml(gameT("play.vip.automation"))}
            </span>
            ${missionStatus}
          </div>` : ""}
      </div>
      ${automationLocked ? "" : `
        <div class="missions-active-action">
          ${autoRepeatControls}
          ${missionStatus}
        </div>`}
    </article>
  `;
}

async function refreshMissionAutomationView() {
  if (document.getElementById("active-missions")) await loadActiveMissions();
  if (document.querySelector(".dashboard-missions-list") && typeof renderDashboardPage === "function") {
    await renderDashboardPage();
  }
}

async function toggleMissionAutoClaim(instanceId, enabled) {
  try {
    await apiPatch(`/missions/${instanceId}/auto-claim`, { enabled });
    showToast(enabled ? gameT("play.modo.automatico.completo.ativado") : gameT("play.modo.automatico.completo.pausado"), "success");
        await refreshMissionAutomationView();
  } catch (err) {
    showToast(err.message, "error");
  }
}
async function toggleMissionAutoRepeat(instanceId, enabled) {
  try {
    await apiPatch(`/missions/${instanceId}/auto-repeat`, { enabled });
    showToast(enabled ? gameT("play.auto.missao.ativada.para.este.slot") : gameT("play.auto.missao.pausada"), "success");
        await refreshMissionAutomationView();
  } catch (err) {
    showToast(err.message, "error");
  }
}
async function startMissionAutoRepeat(result, autoClaim = false) {
  if (!result || !result.autoRepeatEnabled || !result.missionId || !result.teamId) return false;
  try {
    const nextMission = await apiPost("/missions/start-auto", {
      missionId: result.missionId,
      teamId: result.teamId,
      autoClaim
    });
    const repeatButton = document.getElementById("mission-repeat-button");
    if (repeatButton) {
      repeatButton.disabled = true;
      repeatButton.textContent = gameT("play.auto.missao.ativa");
      repeatButton.classList.add("opacity-70", "cursor-not-allowed");
    }
    showToast(gameT("play.auto.missao.o.mesmo.time.foi.reenviado"), "success");
    return nextMission;
  } catch (err) {
    if (autoClaim && isMissionAlreadyClaimedError(err)) return false;
    showToast(gameT("play.auto.paused.error",{error:err.message}), "error");
    return false;
  }
}

const MISSION_AUTO_CLAIM_MAX_ATTEMPTS = 4;
const MISSION_AUTO_CLAIM_RETRY_DELAY_MS = 1000;

function isMissionNotCompletedError(err) {
  return /missão ainda não foi concluída/i.test(gameMessageSource(err));
}

function isMissionAlreadyClaimedError(err) {
  return /missão já foi resgatada|mission already claimed/i.test(gameMessageSource(err));
}

function waitForMissionAutoClaimRetry(attempt) {
  return new Promise(resolve => setTimeout(resolve, MISSION_AUTO_CLAIM_RETRY_DELAY_MS * attempt));
}

async function claimMissionWithRetry(instanceId) {
  for (let attempt = 1; attempt <= MISSION_AUTO_CLAIM_MAX_ATTEMPTS; attempt += 1) {
    try {
      return await apiPost(`/missions/${instanceId}/claim-auto`);
    } catch (err) {
      const canRetry = isMissionNotCompletedError(err) && attempt < MISSION_AUTO_CLAIM_MAX_ATTEMPTS;
      if (!canRetry) throw err;
      await waitForMissionAutoClaimRetry(attempt);
    }
  }

  throw new Error(gameT("play.nao.foi.possivel.resgatar.a.missao.automaticamente"));
}

function isInventoryStackLimitError(err) {
  return /stack limit exceeded|maximum stack|limite.*stack/i.test(gameMessageSource(err));
}

async function pauseMissionAutomation(instanceId) {
  await Promise.allSettled([
    apiPatch(`/missions/${instanceId}/auto-claim`, { enabled: false }),
    apiPatch(`/missions/${instanceId}/auto-repeat`, { enabled: false })
  ]);
}

function getMissionStackLimitItemName(err) {
  const message = gameMessageSource(err);
  const match = message.match(/Item stack limit exceeded for item ['"](.+?)['"]\. Maximum stack/i);
  return match ? match[1] : gameT("rest.dcbb38abf3d1");
}

function showMissionStackLimitModal(itemName = gameT("rest.dcbb38abf3d1")) {
  const existing = document.getElementById("mission-stack-limit-modal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "mission-stack-limit-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80";
  overlay.setAttribute("role", "alertdialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "mission-stack-limit-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-md border border-amber-700 bg-slate-900" onclick="event.stopPropagation()">
      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-700 bg-amber-950/50 text-xl text-amber-300" aria-hidden="true">!</div>
        <div>
          <p class="text-xs uppercase tracking-wider text-amber-400 font-bold" data-i18n="play.atencao.necessaria">${escapeHtml(gameT("play.atencao.necessaria"))}</p>
          <h3 id="mission-stack-limit-title" class="text-xl font-bold mt-1" data-i18n="play.automacao.pausada">${escapeHtml(gameT("play.automacao.pausada"))}</h3>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-slate-200">${escapeHtml(gameT("play.mission.stack.limit", {name:itemName}))}</p>
      <p class="mt-3 text-sm leading-relaxed text-slate-400" data-i18n="play.a.missao.continua.concluida.e.pendente.de.resgate.libere.espaco.no.inven">${escapeHtml(gameT("play.a.missao.continua.concluida.e.pendente.de.resgate.libere.espaco.no.inven"))}</p>
      <button id="mission-stack-limit-confirm" class="btn-primary mt-6 w-full" data-i18n="play.entendi">${escapeHtml(gameT("play.entendi"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
  const confirmButton = overlay.querySelector("#mission-stack-limit-confirm");
  confirmButton?.focus();
  confirmButton?.addEventListener("click", () => overlay.remove());
}

async function claimMissionAutomatically(instanceId) {
  // O retry cobre somente o claim. Se o claim funcionar e o reenvio falhar,
  // não tentamos reivindicar a mesma missão novamente.
  const result = await claimMissionWithRetry(instanceId);
  const nextMission = await startMissionAutoRepeat(result, true);
  return { result, nextMission };
}

async function claimMissionFromList(instanceId) {
  try {
    const result = await apiPost(`/missions/${instanceId}/claim`);
    const fullAutomatic = Boolean(result && result.autoClaimEnabled);
    if (!fullAutomatic) showMissionClaimModal(result);
    await startMissionAutoRepeat(result, fullAutomatic);
    await loadActiveMissions();
  } catch (err) {
    if (isInventoryStackLimitError(err)) {
      await pauseMissionAutomation(instanceId);
      await loadActiveMissions();
      showMissionStackLimitModal(getMissionStackLimitItemName(err));
      return;
    }
    showToast(err.message, "error");
  }
}

function missionRewardLabel(reward) {
  if (reward && reward.itemName) return gameItemName(reward.itemCode || reward.item, reward.itemName);
  if (reward && String(reward.itemCode || "").startsWith("CHEST_")) return gameT("play.bau");
  if (reward && reward.itemCode) return reward.itemCode;

  const labels = {
    POTION_SMALL: gameT("play.pocao.pequena"),
    ENERGY_CELL: gameT("play.celula.de.energia"),
    TRAINING_STONE: gameT("play.pedra.de.treino"),
    DATA_CORE: gameT("play.nucleo.de.dados"),
    DIGITAMA_STARTER: gameT("play.digitama.inicial"),
    DIGITAMA_FIRE: gameT("play.digitama.de.fogo"),
    DIGITAMA_WATER: gameT("play.digitama.de.agua"),
    DIGITAMA_NATURE: gameT("play.digitama.de.planta"),
    DIGITAMA_EARTH: gameT("play.digitama.de.terra"),
    DIGITAMA_WIND: gameT("play.digitama.de.vento"),
    DIGITAMA_LIGHT: gameT("play.digitama.de.luz"),
    DIGITAMA_DARK: gameT("play.digitama.de.trevas"),
    DIGITAMA_THUNDER: gameT("play.digitama.de.trovao"),
    DIGITAMA_NEUTRAL: gameT("play.digitama.neutro"),
    DIGITAMA_ICE: gameT("play.digitama.de.gelo"),
    DIGITAMA_STEEL: gameT("play.digitama.de.metal"),
    INCUBATOR_COMMON: gameT("play.incubadora.comum"),
    INCUBATOR_RARE: gameT("play.incubadora.rara"),
    INCUBATOR_EPIC: gameT("play.incubadora.epica"),
    INCUBATOR_LEGENDARY: gameT("play.incubadora.lendaria"),
    LOOT_CHEST: gameT("play.bau")
  };
  return labels[reward && reward.item] || (reward && reward.item) || gameT("play.recompensa");
}

function missionRewardChestCode(reward) {
  const code = String(reward && reward.itemCode || "").trim();
  if (reward && reward.item === "LOOT_CHEST" && code) return code;
  return code.startsWith("CHEST_") ? code : null;
}

function missionRewardIcon(reward) {
  if (reward && (reward.item === "LOOT_CHEST" || missionRewardChestCode(reward))) {
    return renderChestIcon("w-10 h-10");
  }
  if (reward && String(reward.item || "").startsWith("DIGITAMA")) return "🥚";
  if (reward && String(reward.item || "").startsWith("INCUBATOR")) return "📦";
  if (reward && String(reward.item || "").includes("FRAGMENT")) return "🧩";
  return "✨";
}

function missionFriendlyCode(code) {
  return String(code || "")
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function missionLootItemLabel(item) {
  const itemType = String(item && item.itemType || "");
  const itemCode = String(item && (item.equipmentTemplateName || item.itemCode || item.materialCode) || itemType);
  if (item && item.itemName && ![itemType, itemCode].includes(String(item.itemName))) return gameItemName(item.itemCode || item.itemType,item.itemName);
  if (typeof invItemName === "function" && itemType) {
    const inventoryName = invItemName(itemType);
    if (inventoryName && inventoryName !== itemType) return inventoryName;
  }

  if (itemCode.startsWith("FRAGMENT_")) {
    return gameT("play.fragment.name", {name:missionFriendlyCode(itemCode.slice("FRAGMENT_".length))});
  }
  if (itemCode === "EVOLUTION_MATERIAL") return gameT("play.material.de.evolucao.85bab8");
  if (itemCode === "LOOT_CHEST") return gameT("play.bau");
  return missionFriendlyCode(itemCode) || gameT("play.recompensa");
}

function missionLootItemIcon(item) {
  const itemType = String(item && item.itemType || item && item.itemCode || "");
  if (typeof invItemEmoji === "function") return invItemEmoji(itemType);

  if (itemType.startsWith("DIGITAMA")) return "🥚";
  if (itemType.startsWith("INCUBATOR")) return "📦";
  if (itemType.startsWith("FRAGMENT") || itemType === "EVOLUTION_MATERIAL") return "🧩";
  if (itemType === "LOOT_CHEST") return renderChestIcon("w-10 h-10");
  return "✨";
}

function missionLootRarityLabel(rarity) {
  return typeof formatRarity === "function" ? formatRarity(rarity) : missionFriendlyCode(rarity);
}

function missionLootRarityClass(rarity) {
  const normalized = String(rarity || "common").toLowerCase();
  return `badge-${normalized}`;
}

function missionLootQuantityLabel(item) {
  const min = Number(item && (item.minQuantity ?? item.quantity)) || 0;
  const max = Number(item && (item.maxQuantity ?? item.quantity)) || min;
  return min === max ? `x${min}` : `x${min}–${max}`;
}

function missionLootItemMarkup(item, includeWeight = false) {
  const isEquipment = String(item && item.itemType || "") === "EQUIPMENT";
  const displayRarity = isEquipment ? item.equipmentRarity : item && item.rarity;
  const weightMarkup = includeWeight && Number(item && item.weight) > 0
    ? `<span class="text-xs text-slate-500">${escapeHtml(gameT("rest.7017a1746688", {v0:(Number(item.weight))}))}</span>`
    : "";
  const rarityMarkup = isEquipment
    ? `<span class="badge ${displayRarity ? missionLootRarityClass(displayRarity) : "badge-common"}">${displayRarity ? escapeHtml(missionLootRarityLabel(displayRarity)) : gameT("play.aleatoria")}</span><span class="text-xs text-slate-500" data-i18n="play.raridade.do.equipamento">${escapeHtml(gameT("play.raridade.do.equipamento"))}</span>`
    : `<span class="badge ${missionLootRarityClass(displayRarity)}">${escapeHtml(missionLootRarityLabel(displayRarity))}</span>`;
  return `
    <div class="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-3">
      <span class="text-2xl" aria-hidden="true">${missionLootItemIcon(item)}</span>
      <div class="min-w-0 flex-1">
        <p class="font-semibold text-slate-100 truncate">${escapeHtml(missionLootItemLabel(item))}</p>
        <div class="flex items-center gap-2 mt-1 flex-wrap">
          ${rarityMarkup}
          ${weightMarkup}
        </div>
      </div>
      <span class="font-bold text-cyan-300 whitespace-nowrap">${missionLootQuantityLabel(item)}</span>
    </div>
  `;
}

async function loadChestLootPreview(chestCode) {
  if (!chestCode) return null;
  try {
    return await apiGet(`/loot/chests/${encodeURIComponent(chestCode)}/preview`);
  } catch (err) {
    console.warn(gameT("play.nao.foi.possivel.carregar.o.preview.do.bau"), chestCode, err);
    return null;
  }
}

function modeLootPreviewMarkup(previews, title = gameT("play.possiveis.drops")) {
  const validPreviews = (previews || []).filter(preview => preview && Array.isArray(preview.items));
  if (!validPreviews.length) return "";
  return `<section class="card mt-3 mode-loot-preview"><div class="flex items-center justify-between gap-3 mb-3"><div><p class="text-xs uppercase tracking-wide text-cyan-400 font-bold" data-i18n="play.recompensas">${escapeHtml(gameT("play.recompensas"))}</p><h3 class="font-bold">${escapeHtml(title)}</h3></div><span class="text-xs text-slate-400" data-i18n="play.clique.em.cada.bau.para.ver.o.conteudo">${escapeHtml(gameT("play.clique.em.cada.bau.para.ver.o.conteudo"))}</span></div>${validPreviews.map((preview, index) => `<details class="mode-loot-chest border-t border-slate-700 py-3"${index === 0 ? "" : ""}><summary class="flex cursor-pointer list-none items-center justify-between gap-3"><span class="min-w-0"><span class="block text-sm font-semibold text-slate-100">${escapeHtml(gameContentField(preview, "name") || preview.code || gameT("play.bau"))}</span><span class="mt-1 block text-xs text-slate-500">${Number(preview.minItems) === Number(preview.maxItems) ? gameT("play.loot.draw.fixed",{count:Number(preview.minItems)||0}) : gameT("play.loot.draw.range",{min:Number(preview.minItems)||0,max:Number(preview.maxItems)||0})}</span></span><span class="text-xs font-bold text-cyan-300">${escapeHtml(gameT("play.ver.drops"))} <span aria-hidden="true">▾</span></span></summary><div class="grid grid-cols-1 gap-2 mt-3">${preview.items.map(item => missionLootItemMarkup(item, true)).join("")}</div>${renderChestBonusDrops(preview.bonusItems)}</details>`).join("")}</section>`;
}

function missionRaritySort(a, b) {
  const order = ["COMMON", "RARE", "EPIC", "LEGENDARY"];
  return order.indexOf(String(a && a.rarity || "").toUpperCase()) - order.indexOf(String(b && b.rarity || "").toUpperCase());
}

function missionRenderLootPreview(preview) {
  const fixedRewards = Array.isArray(preview && preview.fixedRewards) ? preview.fixedRewards : [];
  const chest = preview && preview.chest;
  const legacyChances = Array.isArray(preview && preview.lootChances) ? preview.lootChances : [];
  const legacyItems = Array.isArray(preview && preview.lootItems) ? [...preview.lootItems].sort(missionRaritySort) : [];
  const chestItems = chest && Array.isArray(chest.items) ? [...chest.items].sort(missionRaritySort) : [];
  const hasLegacyLoot = !chest && (legacyChances.length > 0 || legacyItems.length > 0);

  const fixedMarkup = fixedRewards.length > 0
    ? `
      <section class="mb-5">
        <h4 class="text-sm font-bold text-slate-300 mb-2" data-i18n="play.itens.garantidos">${escapeHtml(gameT("play.itens.garantidos"))}</h4>
        <div class="space-y-2">
          ${fixedRewards.map(item => missionLootItemMarkup({
            ...item,
            quantity: item.quantity,
            rarity: "COMMON"
          })).join("")}
        </div>
      </section>
    `
    : "";

  const chestMarkup = chest
    ? `
      <section class="mb-5">
        <div class="rounded-lg border border-cyan-700 bg-cyan-950/30 px-3 py-3 mb-3">
          <div class="flex items-start gap-3">
            ${renderChestIcon("w-14 h-14")}
            <div class="min-w-0">
              <h4 class="font-bold text-cyan-200">${escapeHtml(gameContentField(chest, "name") || gameT("play.bau.da.missao"))}</h4>
              ${chest.description ? `<p class="text-xs text-cyan-100/70 mt-1">${escapeHtml(gameContentField(chest, "description"))}</p>` : ""}
              <p class="text-xs text-cyan-300 mt-2">${escapeHtml(gameT("play.chest.contents.count", {min:Number(chest.minItems)||0,max:Number(chest.maxItems)||0}))}</p>
            </div>
          </div>
        </div>
        <h4 class="text-sm font-bold text-slate-300 mb-2" data-i18n="play.possiveis.itens.do.bau">${escapeHtml(gameT("play.possiveis.itens.do.bau"))}</h4>
        ${chestItems.length > 0
          ? `<div class="space-y-2">${chestItems.map(item => missionLootItemMarkup(item, true)).join("")}</div>`
          : `<p class="text-sm text-slate-400" data-i18n="play.nenhum.item.ativo.foi.configurado.neste.bau">${escapeHtml(gameT("play.nenhum.item.ativo.foi.configurado.neste.bau"))}</p>`}
        ${renderChestBonusDrops(chest.bonusItems)}
        ${Array.isArray(chest.rarityWeights) && chest.rarityWeights.length > 0 ? `
          <div class="mt-3 rounded-lg border border-slate-700 bg-slate-900/50 px-3 py-3">
            <p class="text-xs font-bold text-slate-300 mb-2" data-i18n="play.pesos.das.raridades">${escapeHtml(gameT("play.pesos.das.raridades"))}</p>
            <div class="flex gap-2 flex-wrap">
              ${chest.rarityWeights.map(weight => `<span class="badge ${missionLootRarityClass(weight.rarity)}">${escapeHtml(missionLootRarityLabel(weight.rarity))}: ${Number(weight.weight) || 0}</span>`).join("")}
            </div>
            <p class="text-xs text-slate-500 mt-2" data-i18n="play.os.valores.sao.pesos.relativos.do.sorteio.nao.percentuais.fixos.por.aber">${escapeHtml(gameT("play.os.valores.sao.pesos.relativos.do.sorteio.nao.percentuais.fixos.por.aber"))}</p>
          </div>
        ` : ""}
      </section>
    `
    : "";

  const legacyMarkup = hasLegacyLoot
    ? `
      <section class="mb-5">
        <h4 class="text-sm font-bold text-slate-300 mb-2" data-i18n="play.loot.aleatorio.da.missao">${escapeHtml(gameT("play.loot.aleatorio.da.missao"))}</h4>
        ${legacyChances.length > 0 ? `
          <p class="text-xs text-slate-400 mb-2" data-i18n="play.chance.por.raridade">${escapeHtml(gameT("play.chance.por.raridade"))}</p>
          <div class="flex gap-2 flex-wrap mb-3">
            ${legacyChances.map(chance => `<span class="badge ${missionLootRarityClass(chance.rarity)}">${escapeHtml(missionLootRarityLabel(chance.rarity))}: ${Number(chance.chance) || 0}%</span>`).join("")}
          </div>
        ` : ""}
        ${legacyItems.length > 0
          ? `<div class="space-y-2">${legacyItems.map(item => missionLootItemMarkup(item)).join("")}</div>`
          : `<p class="text-sm text-slate-400" data-i18n="play.nenhum.item.aleatorio.foi.configurado">${escapeHtml(gameT("play.nenhum.item.aleatorio.foi.configurado"))}</p>`}
      </section>
    `
    : "";

  const hasAnyReward = fixedRewards.length > 0 || chest || hasLegacyLoot;
  const overlay = document.createElement("div");
  overlay.id = "mission-loot-modal";
  overlay.className = "fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "mission-loot-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-lg max-h-[88vh] overflow-y-auto" onclick="event.stopPropagation()">
      <div class="flex items-start justify-between gap-4 mb-5">
        <div>
          <p class="text-xs uppercase tracking-wider text-cyan-400 font-bold" data-i18n="play.recompensas.possiveis">${escapeHtml(gameT("play.recompensas.possiveis"))}</p>
          <h3 id="mission-loot-title" class="text-xl font-bold mt-1">${escapeHtml(preview && gameContentField(preview, "missionName") || gameT("play.missao"))}</h3>
        </div>
        <button type="button" class="text-slate-400 hover:text-white text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="document.getElementById('mission-loot-modal')?.remove()">${escapeHtml("×")}</button>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-5">
        <div class="rounded-lg border border-purple-800 bg-purple-950/40 px-3 py-3 text-center">
          <p class="text-xs text-purple-300" data-i18n="play.xp.base">${escapeHtml(gameT("play.xp.base"))}</p>
          <p class="text-xl font-bold text-purple-200 mt-1">+${Number(preview && preview.xpReward) || 0}</p>
        </div>
        <div class="rounded-lg border border-yellow-800 bg-yellow-950/40 px-3 py-3 text-center">
          <p class="text-xs text-yellow-300" data-i18n="play.bits.base">${escapeHtml(gameT("play.bits.base"))}</p>
          <p class="text-xl font-bold text-yellow-200 mt-1">+${Number(preview && preview.bitsReward) || 0}</p>
        </div>
      </div>

      ${fixedMarkup}
      ${chestMarkup}
      ${legacyMarkup}
      ${!hasAnyReward ? `<p class="text-sm text-slate-400" data-i18n="play.nenhuma.recompensa.de.item.foi.configurada.para.esta.missao">${escapeHtml(gameT("play.nenhuma.recompensa.de.item.foi.configurada.para.esta.missao"))}</p>` : ""}

      <button type="button" class="btn-secondary w-full mt-2" onclick="document.getElementById('mission-loot-modal')?.remove()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button>
    </div>
  `;
  overlay.addEventListener("click", event => {
    if (event.target === overlay) overlay.remove();
  });
  document.body.appendChild(overlay);
}

async function missionShowLootPreview(missionId, button) {
  if (!missionId || (button && button.disabled)) return;

  const existing = document.getElementById("mission-loot-modal");
  if (existing) existing.remove();

  const originalText = button ? button.textContent : gameT("play.ver.recompensas");
  if (button) {
    button.disabled = true;
    button.textContent = gameT("rest.9e0a4030b889");
  }

  try {
    const preview = await apiGet(`/missions/${encodeURIComponent(missionId)}/loot`);
    missionRenderLootPreview(preview);
  } catch (err) {
    showToast(err.message, "error");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = originalText || gameT("play.ver.recompensas");
    }
  }
}

async function missionOpenRewardChest(chestCode, quantity = 1, button) {
  if (!chestCode || typeof invOpenChest !== "function") {
    showToast(gameT("play.abertura.de.bau.indisponivel"), "error");
    return;
  }
  if (button && button.disabled) return;

  const requestedQuantity = Number.parseInt(quantity, 10) || 1;
  if (button) {
    button.disabled = true;
    button.textContent = gameT("play.opening");
  }

  const result = await invOpenChest(chestCode, requestedQuantity);
  if (result && button) {
    button.textContent = requestedQuantity > 1 ? gameT("play.baus.abertos.43c75a") : gameT("play.bau.aberto.747d9e");
  } else if (button) {
    button.disabled = false;
    button.textContent = requestedQuantity > 1 ? gameT("play.open.chests",{count:requestedQuantity}) : gameT("play.abrir.bau");
  }
}

async function repeatMissionFromReward(missionId, teamId = null) {
  const button = document.getElementById("mission-repeat-button");
  if (!missionId || !button) return;
  button.disabled = true;
  button.textContent = gameT("cycle.enviando");
  try {
    if (teamId) {
      await apiPost("/missions/start", { missionId, teamId });
      document.getElementById("mission-claim-modal")?.remove();
      missionTeamContextPromise = null;
      showToast(gameT("play.time.reenviado.para.a.missao"));
      navigateTo("missions");
      return;
    }

    if (!window._missionDefinitions || !window._missionDefinitions[missionId]) {
      const missions = await apiGet("/missions");
      window._missionDefinitions = Object.fromEntries((missions || []).map(mission => [missionIdentity(mission), mission]));
    }
    document.getElementById("mission-claim-modal")?.remove();
    openMissionTeamSelectionModal(missionId);
  } catch (err) {
    showToast(err.message, "error");
    button.disabled = false;
    button.textContent = gameT("play.repetir.missao");
  }
}

function missionMultiplierLabel(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "1x";
  return `${number.toFixed(2).replace(/\.?0+$/, "")}x`;
}

function missionRewardBreakdownMarkup(title, breakdown, unit, digimonLabel) {
  if (!breakdown) return "";
  const base = Number(breakdown.baseAmount) || 0;
  const progress = Number(breakdown.missionProgressMultiplier) || 1;
  const clan = Number(breakdown.clanMultiplier) || 1;
  const event = Number(breakdown.eventMultiplier) || 1;
  const digimon = Number(breakdown.digimonMultiplier) || 1;
  const combined = Number(breakdown.combinedMultiplier) || 1;
  const effective = Number(breakdown.effectiveMultiplier) || 0;
  const beforeDigimon = Number(breakdown.amountBeforeDigimonMultiplier) || 0;
  const total = Number(breakdown.finalAmount) || 0;
  const row = "flex items-center justify-between gap-3 rounded-md border border-slate-700/80 bg-slate-900/40 px-2.5 py-2";
  const label = "text-xs text-slate-400";
  const value = "text-xs font-semibold text-slate-200 whitespace-nowrap";
  return `
    <details class="mt-3 rounded-lg border border-slate-700 bg-slate-900/40 px-2.5 py-2">
      <summary class="cursor-pointer select-none text-xs font-semibold text-slate-300">${escapeHtml(gameT("rest.2736e09a51c3", {v0:(title)}))}</summary>
      <div class="mt-3 space-y-3">
        <section>
          <h5 class="mb-1.5 border-b border-slate-700/80 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500" data-i18n="play.composicao">${escapeHtml(gameT("play.composicao"))}</h5>
          <div class="grid grid-cols-1 gap-1.5">
            <div class="${row}"><span class="${label}" data-i18n="play.valor.base">${escapeHtml(gameT("play.valor.base"))}</span><strong class="${value}">${base} ${unit}</strong></div>
            <div class="${row}"><span class="${label}" data-i18n="play.progressao.da.missao">${escapeHtml(gameT("play.progressao.da.missao"))}</span><strong class="${value}">${missionMultiplierLabel(progress)}</strong></div>
            <div class="${row}"><span class="${label}" data-i18n="play.bonus.de.cla">${escapeHtml(gameT("play.bonus.de.cla"))}</span><strong class="${value}">${missionMultiplierLabel(clan)}</strong></div>
            <div class="${row}"><span class="${label}" data-i18n="play.evento.de.recompensa">${escapeHtml(gameT("play.evento.de.recompensa"))}</span><strong class="${value}">${missionMultiplierLabel(event)}</strong></div>
            <div class="${row}"><span class="${label}">${escapeHtml(digimonLabel)}</span><strong class="${value}">${missionMultiplierLabel(digimon)}</strong></div>
          </div>
        </section>

        <section class="border-t border-slate-700/80 pt-3">
          <h5 class="mb-1.5 border-b border-slate-700/80 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500" data-i18n="play.resultado">${escapeHtml(gameT("play.resultado"))}</h5>
          <div class="grid grid-cols-1 gap-1.5">
            <div class="${row}"><span class="${label}" data-i18n="play.apos.missao.cla.e.evento">${escapeHtml(gameT("play.apos.missao.cla.e.evento"))}</span><strong class="${value}">${beforeDigimon} ${unit}</strong></div>
            <div class="${row}"><span class="${label}" data-i18n="play.multiplicador.consolidado">${escapeHtml(gameT("play.multiplicador.consolidado"))}</span><strong class="${value} text-cyan-200">${missionMultiplierLabel(combined)}</strong></div>
            <div class="${row}"><span class="${label}" data-i18n="play.multiplicador.efetivo">${escapeHtml(gameT("play.multiplicador.efetivo"))}</span><strong class="${value} text-cyan-200">${missionMultiplierLabel(effective)}</strong></div>
          </div>
        </section>

        <section class="border-t border-slate-700/80 pt-3">
          <h5 class="mb-1.5 border-b border-slate-700/80 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500" data-i18n="play.conferencia">${escapeHtml(gameT("play.conferencia"))}</h5>
          <div class="rounded-md border border-purple-700/80 bg-purple-950/40 px-2.5 py-2 text-center">
            <p class="text-xs font-semibold text-purple-100">${escapeHtml(gameT("rest.863ebc1fe53c", {v46:(base),v47:(missionMultiplierLabel(effective)),v48:(total),v49:(unit)}))}</p>
            <p class="mt-0.5 text-[10px] text-purple-200/70" data-i18n="play.valor.base.multiplicador.efetivo.total.aplicado">${escapeHtml(gameT("play.valor.base.multiplicador.efetivo.total.aplicado"))}</p>
          </div>
        </section>
      </div>
    </details>
  `;
}

function missionDigimonExperienceMarkup(result) {
  const members = Array.isArray(result && result.digimonExperience) ? result.digimonExperience : [];
  if (members.length === 0) return "";

  const cards = members.map(member => {
    const percent = Math.max(0, Math.min(100, Number(member.experiencePercent) || 0));
    const percentLabel = `${percent.toFixed(1).replace(/\.0$/, "")}%`;
    const levelsGained = Math.max(0, Number(member.levelsGained) || 0);
    const levelUpMarkup = levelsGained > 0
      ? `<span class="whitespace-nowrap rounded-full border border-emerald-600/70 bg-emerald-950/50 px-2 py-1 text-[0.62rem] font-bold uppercase tracking-wide text-emerald-300">+${levelsGained} ${levelsGained === 1 ? gameT("play.nivel") : gameT("play.niveis")}</span>`
      : "";
    const isMaxLevel = Number(member.experienceToNextLevel) <= 0;
    const xpLabel = isMaxLevel
      ? gameT("play.nivel.maximo")
      : gameT("rest.34e4423380d4", {v0:(Number(member.experience) || 0),v1:(Number(member.experienceToNextLevel) || 0)});
    return `
      <article class="rounded-xl border border-purple-800/70 bg-purple-950/20 p-3">
        <div class="flex items-center gap-3">
          <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-purple-700/70 bg-slate-950/60">
            ${renderDigimonVisual(member.imageUrl, member.stage, "h-12 w-12", "text-3xl")}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="truncate font-bold text-slate-100">${escapeHtml(gameContentField(member, "name") || "Digimon")}</p>
              <div class="flex items-center gap-2">
                ${levelUpMarkup}
                <span class="whitespace-nowrap text-xs font-bold text-purple-200">${escapeHtml(gameT("rest.9c189c637d69", {v3:(Number(member.level) || 0)}))}</span>
              </div>
            </div>
            <div class="mt-2 flex items-center justify-between gap-2 text-[0.68rem]">
              <span class="text-slate-400">${xpLabel}</span>
              <strong class="text-purple-200">${percentLabel}</strong>
            </div>
            <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-label="${escapeAttr(gameT("rest.0b5ca6d1f06b", {v6:(gameContentField(member, "name") || "Digimon")}))}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all" style="width:${percent}%"></div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  return `
    <section class="mb-5 rounded-xl border border-purple-800/70 bg-purple-950/10 p-3">
      <div class="mb-3 flex items-start justify-between gap-3">
        <div>
          <p class="text-xs font-bold uppercase tracking-wider text-purple-300" data-i18n="play.formacao.recompensada">${escapeHtml(gameT("play.formacao.recompensada"))}</p>
          <h4 class="mt-1 text-sm font-bold text-slate-200" data-i18n="play.xp.de.cada.digimon">${escapeHtml(gameT("play.xp.de.cada.digimon"))}</h4>
        </div>
        <span class="text-xs text-slate-500" data-i18n="play.apos.o.resgate">${escapeHtml(gameT("play.apos.o.resgate"))}</span>
      </div>
      <div class="space-y-2">${cards}</div>
    </section>
  `;
}

function showMissionClaimModal(result) {
  const existing = document.getElementById("mission-claim-modal");
  if (existing) existing.remove();

  const rewards = Array.isArray(result && result.rewards) ? result.rewards : [];
  const missionName = formatMissionName({ id: result && result.missionId });
  const hasFriendlyMissionName = missionName !== gameT("play.missao");
  const rewardMarkup = rewards.length > 0
      ? rewards.map(reward => {
        const chestCode = missionRewardChestCode(reward);
        const chestQuantity = Math.max(1, Number(reward.quantity) || 1);
        const isChest = reward.item === "LOOT_CHEST" || !!chestCode;
        return `
          <div class="flex items-center gap-3 rounded-lg border ${isChest ? "border-cyan-700 bg-cyan-950/40" : "border-slate-700 bg-slate-900/60"} px-3 py-3">
            <span class="text-2xl" aria-hidden="true">${missionRewardIcon(reward)}</span>
            <div class="min-w-0 flex-1">
              <p class="font-semibold ${isChest ? "text-cyan-200" : "text-slate-100"}">${escapeHtml(missionRewardLabel(reward))}</p>
              ${isChest ? `<p class="text-xs text-cyan-400 mt-1" data-i18n="play.abra.aqui.ou.pelo.inventario.para.revelar.o.loot">${escapeHtml(gameT("play.abra.aqui.ou.pelo.inventario.para.revelar.o.loot"))}</p>` : ""}
            </div>
            <div class="flex flex-col items-end gap-2">
              <span class="font-bold text-cyan-300">${escapeHtml(gameT("rest.a5bd427b6b77", {v5:(Number(reward.quantity) || 0)}))}</span>
              ${chestCode ? `<button type="button" class="btn-sm btn-secondary whitespace-nowrap" onclick="missionOpenRewardChest('${escapeAttr(chestCode)}', ${chestQuantity}, this)">${chestQuantity > 1 ? gameT("play.open.chests",{count:chestQuantity}) : gameT("play.abrir.bau")}</button>` : ""}
            </div>
          </div>
        `;
      }).join("")
    : `<p class="text-sm text-slate-400" data-i18n="play.nenhuma.recompensa.de.item.foi.registrada">${escapeHtml(gameT("play.nenhuma.recompensa.de.item.foi.registrada"))}</p>`;

  const overlay = document.createElement("div");
  overlay.id = "mission-claim-modal";
  overlay.className = "fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "mission-claim-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-lg max-h-[88vh] overflow-y-auto" onclick="event.stopPropagation()">
      <div class="flex items-start justify-between gap-4 mb-5">
        <div>
          <p class="text-xs uppercase tracking-wider text-cyan-400 font-bold" data-i18n="play.recompensa.recebida">${escapeHtml(gameT("play.recompensa.recebida"))}</p>
          <h3 id="mission-claim-title" class="text-xl font-bold mt-1" data-i18n="play.missao.concluida">${escapeHtml(gameT("play.missao.concluida"))}</h3>
          ${hasFriendlyMissionName ? `<p class="text-sm text-slate-400 mt-1">${escapeHtml(missionName)}</p>` : ""}
        </div>
        <button class="text-slate-400 hover:text-white text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="document.getElementById('mission-claim-modal')?.remove()">${escapeHtml("×")}</button>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-5">
        <div class="rounded-lg border border-purple-800 bg-purple-950/40 px-3 py-3 text-center">
          <p class="text-xs text-purple-300" data-i18n="play.experiencia">${escapeHtml(gameT("play.experiencia"))}</p>
          <p class="text-xl font-bold text-purple-200 mt-1">${escapeHtml(gameT("rest.aa38d8e333e2", {v5:(Number(result && result.xpGained) || 0)}))}</p>
        </div>
        <div class="rounded-lg border border-yellow-800 bg-yellow-950/40 px-3 py-3 text-center">
          <p class="text-xs text-yellow-300">${escapeHtml("Bits")}</p>
          <p class="text-xl font-bold text-yellow-200 mt-1">+${Number(result && result.bitsGained) || 0}</p>
        </div>
      </div>

      ${missionDigimonExperienceMarkup(result)}

      ${result && result.missionId ? `
        <div class="flex flex-col sm:flex-row gap-2 mt-5 mb-5">
          <button id="mission-repeat-button" class="btn-primary flex-1" onclick="repeatMissionFromReward('${escapeAttr(result.missionId)}', '${escapeAttr(result.teamId || "")}')" data-i18n="play.repetir.missao">${escapeHtml(gameT("play.repetir.missao"))}</button>
          <button id="mission-claim-continue" class="btn-secondary flex-1" data-i18n="play.continuar">${escapeHtml(gameT("play.continuar"))}</button>
        </div>
      ` : `
        <button id="mission-claim-continue" class="btn-primary w-full mt-5 mb-5" data-i18n="play.continuar">${escapeHtml(gameT("play.continuar"))}</button>
      `}

      <div class="mb-4">
        <h4 class="text-sm font-bold text-slate-300 mb-2" data-i18n="play.itens.recebidos">${escapeHtml(gameT("play.itens.recebidos"))}</h4>
        <div class="space-y-2">${rewardMarkup}</div>
      </div>

      ${missionRewardBreakdownMarkup(gameT("play.experiencia"), result && result.experienceBreakdown, "XP", gameT("play.multiplicadores.do.digimon"))}
      ${missionRewardBreakdownMarkup("Bits", result && result.bitsBreakdown, "bits", gameT("play.multiplicador.do.digimon"))}

    </div>
  `;
  overlay.addEventListener("click", event => {
    if (event.target === overlay) overlay.remove();
  });
  document.body.appendChild(overlay);
  const continueButton = overlay.querySelector("#mission-claim-continue");
  if (continueButton) {
    continueButton.addEventListener("click", () => {
      overlay.remove();
      if (typeof showNewlyUnlockedContent === "function") {
        showNewlyUnlockedContent(result.newlyUnlockedContent);
      }
    });
  }
}

let missionsPageTimerInterval = null;

function startMissionsPageTimers() {
  if (missionsPageTimerInterval) clearInterval(missionsPageTimerInterval);
  missionsPageTimerInterval = setInterval(() => {
    const cards = document.querySelectorAll("[data-mp-instance]");
    if (cards.length === 0) { clearInterval(missionsPageTimerInterval); return; }

    cards.forEach(el => {
      const endsAt = new Date(el.dataset.mpEndsAt).getTime();
      const remaining = Math.max(0, Math.floor((endsAt - Date.now()) / 1000));
      const timerEl = el.querySelector(".mp-timer");
      if (!timerEl) return;

      if (remaining <= 0) {
        if (new Date(el.dataset.mpVipExpiresAt).getTime() > Date.now() && el.dataset.mpAutoClaim === "true" && el.dataset.mpAutoClaiming !== "true") {
          el.dataset.mpAutoClaiming = "true";
          timerEl.textContent = gameT("rest.e591f49e96f2");
          claimMissionAutomatically(el.dataset.mpInstance)
            .then(() => loadActiveMissions())
            .catch(async err => {
              el.dataset.mpAutoClaiming = "false";
              if (isMissionAlreadyClaimedError(err) || /VIP ativo|Resgate automático desativado/.test(gameMessageSource(err))) {
                await loadActiveMissions();
                return;
              }
              if (isInventoryStackLimitError(err)) {
                await pauseMissionAutomation(el.dataset.mpInstance);
                await loadActiveMissions();
                showMissionStackLimitModal(getMissionStackLimitItemName(err));
                return;
              }
              showToast(gameT("play.claim.paused.error",{error:err.message}), "error");
            });
          return;
        }

        timerEl.textContent = gameT("play.concluida");
        el.classList.add("missions-active-card-ready");
        const dot = el.querySelector(".missions-active-dot");
        if (dot) dot.classList.add("missions-active-dot-ready");
        const badge = el.querySelector(".missions-active-badge");
        if (badge) {
          badge.outerHTML = `<button class="btn-sm btn-primary" onclick="claimMissionFromList('${el.dataset.mpInstance}')" data-i18n="play.resgatar">${escapeHtml(gameT("play.resgatar"))}</button>`;
        }
      } else {
        timerEl.textContent = gameT("rest.6f0550a84984", {v0:(formatTime(remaining))});
      }
    });
  }, 1000);
}

function toggleMissionAreaGroup(groupId, button) {
  const content = document.getElementById(groupId);
  if (!content || !button) return;
  const expanded = button.getAttribute("aria-expanded") === "true";
  content.hidden = expanded;
  button.setAttribute("aria-expanded", String(!expanded));
  const icon = button.querySelector(".mission-area-group-toggle-icon");
  if (icon) icon.textContent = expanded ? "+" : "−";
}

function renderMissionAreaGroup({ id, title, description, areas, expanded }) {
  if (areas.length === 0) return "";
  return `
    <section class="mission-area-group">
      <button type="button" class="mission-area-group-header" aria-expanded="${expanded}" aria-controls="${id}" onclick="toggleMissionAreaGroup('${id}', this)">
        <span class="mission-area-group-heading"><span class="mission-area-group-dot"></span><span><span class="mission-area-group-title">${title}</span><span class="mission-area-group-description">${description}</span></span></span>
        <span class="mission-area-group-toggle-icon" aria-hidden="true">${expanded ? "−" : "+"}</span>
      </button>
      <div id="${id}" class="mission-area-group-content" ${expanded ? "" : "hidden"}>${areas.map(renderMissionAreaCard).join("")}</div>
    </section>
  `;
}

function renderMissionAreaCard(a, index) {
  const info = AREA_INFO[a.area] || { name: a.area, emoji: "📍" };
  const locked = !a.unlocked;
  const progressionNumber = areaProgressionRank(a.area) >= 0 ? areaProgressionRank(a.area) + 1 : index + 1;
  const areaNumber = String(progressionNumber).padStart(2, "0");

  return `
    <article class="mission-area-card ${locked ? "mission-area-card-locked" : "mission-area-card-open"}" ${locked ? "" : `onclick="navigateTo('mission-area', { area: '${a.area}' })" role="button" tabindex="0" onkeydown="if(event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigateTo('mission-area', { area: '${a.area}' }); }"`}>
      <div class="mission-area-icon" aria-hidden="true">${info.emoji}</div>
      <div class="mission-area-main">
        <p class="mission-area-label">${escapeHtml(gameT("play.area.number", {number:areaNumber}))}</p>
        <h3 class="mission-area-name">${info.name}</h3>
        <p class="mission-area-requirement">${a.requiredStage
          ? gameT("play.minimum.stage",{stage:formatStage(a.requiredStage)})+(a.requiredLevel!=null ? " · "+gameT("play.level.value",{level:a.requiredLevel}) : "")
          : gameT("play.missao.inicial.indisponivel")}</p>
      </div>
      <div class="mission-area-status">${locked ? `<span class="mission-area-lock" aria-hidden="true">🔒</span><span data-i18n="play.bloqueada">${escapeHtml(gameT("play.bloqueada"))}</span>` : `<span class="mission-area-access-dot"></span><span data-i18n="play.acessivel">${escapeHtml(gameT("play.acessivel"))}</span>`}<span class="mission-area-arrow" aria-hidden="true">›</span></div>
    </article>
  `;
}

function renderAreaCards(areas) {
  const container = document.getElementById("areas-list");
  const sorted = [...areas].sort((a, b) => {
    const areaDifference = areaProgressionRank(b.area) - areaProgressionRank(a.area);
    if (areaDifference !== 0) return areaDifference;
    return stageProgressionRank(b.requiredStage) - stageProgressionRank(a.requiredStage);
  });
  const available = sorted.filter(area => area.unlocked);
  const locked = sorted.filter(area => !area.unlocked);

  container.innerHTML = [
    renderMissionAreaGroup({
      id: "mission-areas-available",
      title: gameT("play.areas.disponiveis"),
      description: gameT("play.acessiveis.pelas.formacoes.do.jogador"),
      areas: available,
      expanded: true
    }),
    renderMissionAreaGroup({
      id: "mission-areas-locked",
      title: gameT("rest.a8e998d94043"),
      description: gameT("play.desbloqueie.com.um.estagio.mais.avancado"),
      areas: locked,
      expanded: available.length === 0
    })
  ].join("");
}


// Mission list for a specific area
async function renderMissionAreaPage(params) {
  const area = (params && params.area) || (window._routeParams && window._routeParams.area);
  if (!area) return navigateTo("missions");

  const app = document.getElementById("app");
  const info = AREA_INFO[area] || { name: area, emoji: "📍" };
  showBottomNav("missions");

  app.innerHTML = `
    <div class="page-container mission-area-page-container">
      <header class="mission-area-page-header mb-4">
        <button class="progression-back-button mb-3" onclick="navigateTo('missions')"><span aria-hidden="true">←</span> ${escapeHtml(gameT("play.voltar.as.areas"))}</button>
        <div class="mission-area-title-row">
          <div class="mission-area-title-lockup">
            <div class="mission-area-header-emoji" aria-hidden="true">${info.emoji}</div>
            <div>
              <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.area.de.exploracao">${escapeHtml(gameT("play.area.de.exploracao"))}</p>
              <h2 class="progression-page-title">${info.name}</h2>
              <p class="progression-page-subtitle" data-i18n="play.selecione.uma.missao.para.escolher.o.time.que.sera.enviado">${escapeHtml(gameT("play.selecione.uma.missao.para.escolher.o.time.que.sera.enviado"))}</p>
            </div>
          </div>
          <div class="mission-area-terminal-mark" aria-hidden="true"><span></span><span></span><span></span></div>
        </div>
      </header>
      <section class="mission-area-missions-strip">
        <div><p class="mission-area-strip-label" data-i18n="play.protocolo.de.campo">${escapeHtml(gameT("play.protocolo.de.campo"))}</p><p class="mission-area-strip-title" data-i18n="play.operacoes.disponiveis">${escapeHtml(gameT("play.operacoes.disponiveis"))}</p></div>
        <div class="mission-area-strip-status"><span class="mission-area-strip-dot"></span><span id="mission-area-count">—</span> ${escapeHtml(gameT("play.missoes"))}</div>
      </section>

      <div id="mission-list">
        <div class="mission-detail-skeleton"></div>
        <div class="mission-detail-skeleton"></div>
      </div>
    </div>
  `;

  try {
    const missions = await apiGet("/missions");
    const areaMissions = missions.filter(m => {
      const missionArea = getMissionArea(m);
      return missionArea === area;
    });
    renderMissionCards(areaMissions, area);
  } catch (err) {
    document.getElementById("mission-list").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>
    `;
  }
}

function getMissionArea(mission) {
  return mission.area || null;
}

function missionDurationComparison(seconds) {
  const regularDuration = formatTime(seconds);
  const vipDuration = formatTime(Math.ceil(seconds / 2));
  return gameT("rest.8c6ddde253d6", {v0:(regularDuration),v1:(vipDuration)});
}

function renderMissionCards(missions, area) {
  const container = document.getElementById("mission-list");
  window._missionDefinitions = Object.fromEntries(missions.map(mission => [missionIdentity(mission), mission]));

  const countElement = document.getElementById("mission-area-count");
  if (countElement) countElement.textContent = String(missions.length);

  if (missions.length === 0) {
    container.innerHTML = `
      <div class="mission-area-empty-state">
        <div class="mission-area-empty-icon" aria-hidden="true">⌁</div>
        <p class="mission-area-empty-title" data-i18n="play.nenhuma.missao.disponivel">${escapeHtml(gameT("play.nenhuma.missao.disponivel"))}</p>
        <p class="mission-area-empty-note" data-i18n="play.nenhuma.missao.foi.configurada.para.esta.area">${escapeHtml(gameT("play.nenhuma.missao.foi.configurada.para.esta.area"))}</p>
      </div>
    `;
    return;
  }

    const sortedMissions = [...missions].sort(compareMissionsByDescendingProgression);
  const progressionNumbers = new Map(
    [...missions]
      .sort(compareMissionsByAscendingProgression)
      .map((mission, index) => [missionIdentity(mission), index + 1])
  );
  container.innerHTML = sortedMissions.map((m, index) => `
    <article class="mission-detail-card">
      <div class="mission-detail-topline"><p class="progression-eyebrow progression-eyebrow-cyan">${escapeHtml(gameT("play.mission.number", {number:String(progressionNumbers.get(missionIdentity(m))||index+1).padStart(2,"0")}))}</p><span class="mission-detail-code">${escapeHtml(missionFriendlyCode(m.id || "OPS"))}</span></div>
      <div class="mission-detail-heading"><div><h3 class="mission-detail-title">${escapeHtml(formatMissionName(m))}</h3><span class="mission-detail-status"><span></span> ${escapeHtml(gameT("play.operacao.disponivel"))}</span></div><span class="mission-detail-arrow" aria-hidden="true">✦</span></div>
      <p class="mission-detail-description">${escapeHtml(gameContentField(m, "description")) || gameT("play.sem.descricao.disponivel")}</p>
      <div class="mission-detail-reward-row"><span class="mission-detail-reward-label" data-i18n="play.retorno.previsto">${escapeHtml(gameT("play.retorno.previsto"))}</span><span class="mission-detail-reward-xp">+${m.xpReward} ${escapeHtml(gameT("play.xp.base"))}</span>${m.bitsReward > 0 ? `<span class="mission-detail-reward-bits">+${m.bitsReward} ${escapeHtml(gameT("play.bits.base"))}</span>` : ""}</div>
      <div class="mission-detail-meta">
        <span><small data-i18n="play.requisito">${escapeHtml(gameT("play.requisito"))}</small>⚡ ${escapeHtml(gameT("play.level.value", {level:m.requiredLevel}))}</span>
        <span><small data-i18n="play.custo">${escapeHtml(gameT("play.custo"))}</small>${escapeHtml(gameT("rest.12f6bbc9096c", {v12:(m.energyCost)}))}</span>
        <span><small data-i18n="play.duracao">${escapeHtml(gameT("play.duracao"))}</small>${missionDurationComparison(m.durationSeconds)}</span>
      </div>
      <div class="mission-detail-actions">
        <button type="button" class="btn-secondary flex-1 text-sm" onclick="missionShowLootPreview('${escapeAttr(m.id)}', this)" data-i18n="play.ver.recompensas">${escapeHtml(gameT("play.ver.recompensas"))}</button>
        <button type="button" class="btn-primary flex-1 text-sm" onclick="startMission('${escapeAttr(m.id)}', '${escapeAttr(area)}')" data-i18n="play.iniciar.missao">${escapeHtml(gameT("play.iniciar.missao"))}</button>
      </div>
    </article>
  `).join("");
}

async function startMission(missionId, area) {
  openMissionTeamSelectionModal(missionId);
}

function renderChestBonusDrops(items){
  if(!Array.isArray(items)||!items.length)return '';
  return `<section class="mt-3 rounded-lg border border-violet-700 p-3"><h4>${escapeHtml(gameT('skills.discs.bonusTitle'))}</h4><p>${escapeHtml(gameT('skills.discs.bonusNote'))}</p>${items.map(item=>`<p><strong>${Number(item.quantity)} × ${escapeHtml(gameItemName(item.itemCode,item.itemName))}</strong> · ${new Intl.NumberFormat(getGameLocale(),{maximumFractionDigits:2}).format(Number(item.chanceBasisPoints)/100)}%</p>`).join('')}</section>`;
}
