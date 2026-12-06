let incubTimerIntervals = new Map();
let incubRefreshInterval = null;
let incubRefreshInFlight = false;
let incubAutomationStateBySlot = new Map();

async function renderIncubationPage() {
  const app = document.getElementById("app");
  showBottomNav("more");
  incubStopTimer();
  incubStopAutoRefresh();
  incubAutomationStateBySlot = new Map();

  app.innerHTML = `
    <div class="page-container incubation-page">
      <header class="incubation-page-header">
        <div class="incubation-title-group">
          <div class="incubation-title-icon">🥚</div>
          <div>
            <p class="incubation-eyebrow" data-i18n="cycle.sistema.de.digimons">${escapeHtml(gameT("cycle.sistema.de.digimons"))}</p>
            <h2 class="incubation-page-title" data-i18n="nav.incubation">${escapeHtml(gameT("nav.incubation"))}</h2>
          </div>
        </div>
        <div class="incubation-header-status">
          <span class="incubation-status-dot"></span>
          <span data-i18n="cycle.ativa">${escapeHtml(gameT("cycle.ativa"))}</span>
        </div>
      </header>
      <div id="incub-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>
    </div>
  `;

  try {
    const [slotsResponse, dashboard] = await Promise.all([
      incubFetchSlots(),
      apiGet("/players/me/dashboard")
    ]);

    const inventory = invAggregateItems(await apiGet("/inventory") || []);
    window._incubSlotInfo = dashboard?.slotInfo;
    window._incubSlotsResponse = slotsResponse;
    incubNotifyAutomationPause(slotsResponse);
    incubRenderSlots(slotsResponse, inventory, window._incubSlotInfo);
    incubStartAutoRefresh();
  } catch (err) {
    const content = document.getElementById("incub-content");
    if (content) {
      content.innerHTML = `
        <div class="card border-red-900">
          <p class="text-red-300">${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }
}

async function incubFetchSlots() {
  return await apiGet("/incubation/me");
}

function incubRenderSlots(response, inventory = [], slotInfo = window._incubSlotInfo) {
  const content = document.getElementById("incub-content");
  if (!content) return;

  const slots = Array.isArray(response?.slots) ? response.slots : [];
  const totalSlots = Number(response?.totalSlots) || 3;
  const unlockedSlots = Number(response?.unlockedSlots) || 1;
  const renderSlots = Array.from({ length: totalSlots }, (_, index) => slots.find(item => Number(item.slotNumber) === index + 1) || {
    slotNumber: index + 1,
    unlocked: index < unlockedSlots,
    incubation: null
  });
  const availableSlots = renderSlots.filter(slot => slot.unlocked && !slot.incubation);
  const incubators = inventory.filter(item => incubIsItem(item, "INCUBATOR") && Number(item.quantity) > 0);
  const availableIncubators = availableSlots.length;
  const vipActive = new Date(response?.vipExpiresAt).getTime() > Date.now();
  const automationSource = renderSlots.find(slot => slot.incubation)?.incubation || null;
  const storedDigimons = Number(slotInfo?.storedDigimons);
  const maxStorageSlots = Number(slotInfo?.maxStorageSlots);
  const storageFull = Number.isFinite(storedDigimons) && Number.isFinite(maxStorageSlots)
    && storedDigimons >= maxStorageSlots;
  window._incubInventory = inventory;

  content.innerHTML = `
    <section class="incubation-section mb-6">
      <div class="incubation-section-heading flex items-end justify-between gap-3 mb-3">
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-500 font-semibold" data-i18n="cycle.comece.uma.nova.incubacao">${escapeHtml(gameT("cycle.comece.uma.nova.incubacao"))}</p>
          <h3 class="text-sm font-bold text-slate-200 mt-1" data-i18n="cycle.escolha.uma.incubadora">${escapeHtml(gameT("cycle.escolha.uma.incubadora"))}</h3>
        </div>
        <div class="rounded-lg border border-cyan-800/70 bg-cyan-950/30 px-3 py-2 text-right">
          <p class="text-sm font-bold text-cyan-300">${availableIncubators}/${totalSlots}</p>
          <p class="text-[10px] text-slate-500" data-i18n="cycle.incubadoras.disponiveis">${escapeHtml(gameT("cycle.incubadoras.disponiveis"))}</p>
        </div>
      </div>
      <div class="incubator-card-grid grid grid-cols-2 sm:grid-cols-4 gap-2" id="incub-incubator-options">
        ${incubators.length > 0
          ? incubators.map(item => incubRenderIncubatorCard(item, availableSlots.length > 0)).join("")
          : `<div class="card-sm col-span-full text-center text-sm text-slate-500" data-i18n="cycle.voce.nao.possui.incubadoras.disponiveis">${escapeHtml(gameT("cycle.voce.nao.possui.incubadoras.disponiveis"))}</div>`}
      </div>
    </section>

    <section class="incubation-automation-panel card mb-6">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p class="incubation-eyebrow text-cyan-300" data-i18n="cycle.automacao.global">${escapeHtml(gameT("cycle.automacao.global"))}</p>
          <h3 class="incubation-section-title" data-i18n="cycle.configuracao.de.todos.os.slots">${escapeHtml(gameT("cycle.configuracao.de.todos.os.slots"))}</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="btn-sm incubation-global-toggle ${automationSource?.autoClaimEnabled ? "btn-primary" : "btn-secondary"}" ${vipActive && automationSource ? `onclick="incubToggleAutomation('${escapeAttr(String(automationSource.id))}', 'autoClaim', ${!automationSource.autoClaimEnabled})"` : "disabled"}>${automationSource?.autoClaimEnabled ? gameT("cycle.auto.coleta.ativa") : gameT("cycle.ativar.auto.coleta")}</button>
          <button type="button" class="btn-sm incubation-global-toggle ${automationSource?.autoRepeatEnabled ? "btn-primary" : "btn-secondary"}" ${vipActive && automationSource ? `onclick="incubToggleAutomation('${escapeAttr(String(automationSource.id))}', 'autoRepeat', ${!automationSource.autoRepeatEnabled})"` : "disabled"}>${automationSource?.autoRepeatEnabled ? gameT("play.repeticao.ativa") : gameT("cycle.ativar.repeticao")}</button>
        </div>
      </div>
      <p class="text-xs text-slate-500 mt-2">${vipActive ? gameT("cycle.as.alteracoes.valem.para.todas.as.incubacoes.ativas") : gameT("cycle.automacao.exclusiva.vip.a.coleta.manual.continua.disponivel")}</p>
    </section>

    <section class="incubation-section">
      <div class="incubation-section-heading flex items-center justify-between mb-3">
        <div>
          <p class="incubation-eyebrow text-cyan-300" data-i18n="cycle.acompanhe.o.progresso">${escapeHtml(gameT("cycle.acompanhe.o.progresso"))}</p>
          <h3 class="incubation-section-title" data-i18n="cycle.incubacoes.ativas">${escapeHtml(gameT("cycle.incubacoes.ativas"))}</h3>
        </div>
        <span class="text-xs text-slate-500">${renderSlots.filter(slot => slot.unlocked && slot.incubation).length}/${unlockedSlots}</span>
      </div>
      <div class="active-incubation-list grid grid-cols-1 gap-3" id="incub-slots">
        ${renderSlots.map(slot => incubRenderSlot(slot, storageFull, storedDigimons, maxStorageSlots)).join("")}
      </div>
    </section>
  `;

  slots.forEach(slot => {
    if (slot.unlocked && slot.incubation) incubRenderTimer(slot);
  });
}

function incubIsItem(item, category) {
  const type = String(item.itemType || "");
  const itemCategory = String(item.itemDefinition?.category || "").toUpperCase();
  if (category === "INCUBATOR") return itemCategory === "INCUBATOR" || type.startsWith("INCUBATOR_");
  if (category === "DIGITAMA") return itemCategory === "DIGITAMA" || type.startsWith("DIGITAMA_");
  return itemCategory === category;
}

function incubRenderIncubatorCard(item, hasAvailableSlot) {
  const type = String(item.itemType || "");
  const incubatorName = gameItemName(item.itemDefinition?.code || type,item.itemDefinition?.name || incubItemName(type));
  const duration = incubDuration(type);
  const disabled = !hasAvailableSlot;
  const rarity = type.replace(/^INCUBATOR_/, "").toLowerCase();
  return `
    <button type="button" class="card-sm text-center incubator-option-card ${disabled ? "is-disabled opacity-50 cursor-not-allowed" : ""}" data-rarity="${escapeAttr(rarity)}"
      onclick="incubChooseIncubator('${escapeAttr(type)}')" ${disabled ? "disabled" : ""}>
      <span class="text-3xl block mb-2">${incubIncubatorEmoji(type)}</span>
      <p class="text-xs font-bold text-slate-200">${escapeHtml(incubatorName)}</p>
      <p class="text-[11px] text-slate-500 mt-1">◷ ${escapeHtml(duration)}</p>
      <p class="text-[11px] text-cyan-300 mt-1">${escapeHtml(gameT("cycle.quantity", {count:Number(item.quantity)||0}))}</p>
    </button>
  `;
}

function incubRenderSlot(slot, storageFull = false, storedDigimons = null, maxStorageSlots = null) {
  const slotNumber = Number(slot.slotNumber);
  const slotLabel = gameT("cycle.slot", {number:slotNumber});

  if (!slot.unlocked) {
    return `
      <article class="card active-incubation-card is-locked border-slate-700 bg-slate-900/60 opacity-80" data-incub-slot="${slotNumber}">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="text-3xl">🔒</span>
            <div>
              <p class="text-xs uppercase tracking-wider text-slate-500 font-semibold">${slotLabel}</p>
              <h3 class="font-bold text-slate-300 mt-1" data-i18n="play.slot.bloqueado">${escapeHtml(gameT("play.slot.bloqueado"))}</h3>
            </div>
          </div>
          <span class="badge" data-i18n="cycle.bloqueado">${escapeHtml(gameT("cycle.bloqueado"))}</span>
        </div>
        <p class="text-sm text-slate-500 mt-3" data-i18n="cycle.libere.este.slot.futuramente.para.incubar.um.segundo.ovo.em.paralelo">${escapeHtml(gameT("cycle.libere.este.slot.futuramente.para.incubar.um.segundo.ovo.em.paralelo"))}</p>
      </article>
    `;
  }

  if (!slot.incubation) {
    return `
      <article class="card active-incubation-card is-empty border-emerald-800 bg-emerald-950/10" data-incub-slot="${slotNumber}">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="text-3xl">🥚</span>
            <div>
              <p class="text-xs uppercase tracking-wider text-emerald-400 font-semibold">${slotLabel}</p>
              <h3 class="font-bold text-slate-200 mt-1" data-i18n="play.slot.livre">${escapeHtml(gameT("play.slot.livre"))}</h3>
            </div>
          </div>
          <span class="badge text-emerald-300" data-i18n="cycle.livre">${escapeHtml(gameT("cycle.livre"))}</span>
        </div>
        <p class="text-xs text-slate-500 mt-3" data-i18n="cycle.escolha.uma.incubadora.acima.para.usar.este.slot.automaticamente">${escapeHtml(gameT("cycle.escolha.uma.incubadora.acima.para.usar.este.slot.automaticamente"))}</p>
      </article>
    `;
  }

  const incubation = slot.incubation;
  const remaining = Math.max(0, Number(incubation.remainingSeconds) || 0);
  const done = incubation.status === "READY" || remaining <= 0;
  const autoClaimEnabled = Boolean(incubation.autoClaimEnabled);
  const digitamaName = incubItemName(incubation.digitamaType);
  const digitamaEmoji = incubDigitamaEmoji(incubation.digitamaType);
  const incubatorName = incubItemName(incubation.incubatorType);
  const incubatorEmoji = incubIncubatorEmoji(incubation.incubatorType);

  return `
    <article class="card active-incubation-card ${done ? "is-ready" : "is-minimal"}" data-incub-slot="${slotNumber}" data-incubation-id="${escapeAttr(String(incubation.id))}" data-incub-auto-claim="${autoClaimEnabled ? "true" : "false"}">
      <div class="active-incubation-header flex items-start justify-between gap-3">
        <div class="active-incubation-main flex items-center gap-3 min-w-0">
          <span class="active-incubation-icon text-3xl shrink-0">${incubatorEmoji}</span>
          <div class="active-incubation-copy min-w-0">
            <p class="active-incubation-incubator text-xs uppercase tracking-wider text-amber-400 font-semibold">${escapeHtml(incubatorName)}</p>
            <p class="active-incubation-slot text-xs text-slate-500 mt-1">${slotLabel}</p>
            <div class="active-incubation-digitama flex items-center gap-1.5 mt-2">
              <span class="text-base" aria-hidden="true">${digitamaEmoji}</span>
              <h3 class="font-bold text-slate-200 break-words">${escapeHtml(digitamaName)}</h3>
            </div>
          </div>
        </div>
        <div class="active-incubation-meta flex items-center gap-2 shrink-0">
          <span class="text-lg text-slate-500" aria-hidden="true">⋯</span>
          <span class="badge whitespace-nowrap ${done ? "text-green-300" : "text-amber-300"}">${done ? gameT("cycle.pronto") : gameT("cycle.in.progress")}</span>
        </div>
      </div>

      <div class="mt-4">
        <p class="text-2xl font-bold text-center w-full ${done ? "text-green-400" : "text-amber-400"}" id="incub-timer-${slotNumber}">
          ${done ? (autoClaimEnabled ? gameT("cycle.coleta.automatica.em.andamento") : gameT("cycle.pronta.para.chocar")) : incubFormatTime(remaining)}
        </p>
        ${done ? "" : `<div class="w-full bg-slate-800 rounded-full h-2 mt-3"><div class="h-2 rounded-full" style="background:#f59e0b;width:${incubProgress(incubation)}%" id="incub-bar-${slotNumber}"></div></div>`}
      </div>

      <div id="incub-slot-action-${slotNumber}" class="mt-4">
        ${done
          ? (autoClaimEnabled
            ? incubAutomaticClaimStatus()
            : incubClaimButton(incubation.id, storageFull, storedDigimons, maxStorageSlots))
          : `<p class="text-xs text-slate-500" data-i18n="cycle.aguardando.incubacao">${escapeHtml(gameT("cycle.aguardando.incubacao"))}</p>`}
      </div>
    </article>
  `;
}

function incubRenderTimer(slot) {
  const incubation = slot.incubation;
  if (!incubation || incubation.status === "READY") return;

  const remaining = Math.max(0, Number(incubation.remainingSeconds) || 0);
  if (remaining <= 0) {
    incubMarkReady(slot.slotNumber, incubation.id, incubation.autoClaimEnabled);
    return;
  }

  incubStartTimer({
    key: `slot-${slot.slotNumber}`,
    finishAt: incubation.finishAt,
    remainingSeconds: remaining,
    timerId: `incub-timer-${slot.slotNumber}`,
    barId: `incub-bar-${slot.slotNumber}`,
    startedAt: incubation.startedAt,
    formatter: incubFormatTime,
    onComplete: () => incubMarkReady(slot.slotNumber, incubation.id, incubation.autoClaimEnabled)
  });
}

function incubMarkReady(slotNumber, incubationId, autoClaimEnabled = false) {
  const timerEl = document.getElementById(`incub-timer-${slotNumber}`);
  const actionEl = document.getElementById(`incub-slot-action-${slotNumber}`);
  const slotEl = document.querySelector(`[data-incub-slot="${slotNumber}"]`);
  if (!timerEl || !actionEl || !slotEl) return;

  timerEl.textContent = autoClaimEnabled ? gameT("cycle.coleta.automatica.em.andamento") : gameT("cycle.pronta.para.chocar");
  timerEl.className = "text-2xl font-bold text-center w-full text-green-400";
  slotEl.classList.remove("border-amber-800", "bg-amber-950/10");
  slotEl.classList.add("border-green-800", "bg-green-950/10");
  actionEl.innerHTML = autoClaimEnabled ? incubAutomaticClaimStatus() : incubClaimButton(incubationId);
  const badge = slotEl.querySelector(".badge");
  if (badge) {
    badge.textContent = autoClaimEnabled ? gameT("cycle.coletando") : gameT("cycle.pronto");
    badge.className = autoClaimEnabled ? "badge text-cyan-300" : "badge text-green-300";
  }
}

function incubAutomaticClaimStatus() {
  return `<div class="rounded-lg border border-cyan-800/70 bg-cyan-950/30 px-3 py-3 text-center text-xs text-cyan-200" role="status" data-i18n="cycle.auto.coleta.ativa.o.digimon.sera.armazenado.automaticamente">${escapeHtml(gameT("cycle.auto.coleta.ativa.o.digimon.sera.armazenado.automaticamente"))}</div>`;
}

function incubNotifyAutomationPause(response) {
  const slots = Array.isArray(response?.slots) ? response.slots : [];
  slots.forEach(slot => {
    const incubation = slot?.incubation;
    if (!incubation) return;

    const key = String(slot.slotNumber);
    const previous = incubAutomationStateBySlot.get(key);
    const wasAutomatic = Boolean(previous?.autoClaimEnabled || previous?.autoRepeatEnabled);
    const isPaused = !incubation.autoClaimEnabled && !incubation.autoRepeatEnabled;
    incubAutomationStateBySlot.set(key, {
      autoClaimEnabled: Boolean(incubation.autoClaimEnabled),
      autoRepeatEnabled: Boolean(incubation.autoRepeatEnabled)
    });

    if (wasAutomatic && isPaused) incubShowStorageFullModal(slot.slotNumber);
  });
}

function incubShowStorageFullModal(slotNumber) {
  if (document.getElementById("incub-storage-full-modal")) return;
  const overlay = document.createElement("div");
  overlay.id = "incub-storage-full-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/85";
  overlay.setAttribute("role", "alertdialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "incub-storage-full-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-md border-amber-700 bg-slate-950 shadow-2xl">
      <div class="flex items-start gap-3">
        <span class="text-3xl" aria-hidden="true">⚠️</span>
        <div>
          <p class="text-xs uppercase tracking-wider text-amber-400 font-bold" data-i18n="cycle.incubacao.pausada">${escapeHtml(gameT("cycle.incubacao.pausada"))}</p>
          <h3 id="incub-storage-full-title" class="text-xl font-bold mt-1" data-i18n="cycle.armazem.de.digimons.lotado">${escapeHtml(gameT("cycle.armazem.de.digimons.lotado"))}</h3>
        </div>
      </div>
      <p class="text-sm text-slate-300 mt-4">${escapeHtml(gameT("cycle.storage.pause", {number:Number(slotNumber)}))}</p>
      <p class="text-xs text-slate-500 mt-3" data-i18n="cycle.libere.um.espaco.no.armazem.e.reative.a.automacao.quando.estiver.pronto">${escapeHtml(gameT("cycle.libere.um.espaco.no.armazem.e.reative.a.automacao.quando.estiver.pronto"))}</p>
      <button type="button" class="btn-primary w-full mt-6" onclick="document.getElementById('incub-storage-full-modal')?.remove()" data-i18n="play.entendi">${escapeHtml(gameT("play.entendi"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
}

function incubProgress(inc) {
  const total = (new Date(inc.finishAt) - new Date(inc.startedAt)) / 1000;
  if (!Number.isFinite(total) || total <= 0) return 0;

  const remaining = Math.max(0, Number(inc.remainingSeconds) || 0);
  const elapsed = Math.max(0, total - remaining);
  return Math.min(100, Math.round((elapsed / total) * 100));
}

function incubStopAutoRefresh() {
  if (incubRefreshInterval) clearInterval(incubRefreshInterval);
  incubRefreshInterval = null;
}

function incubStartAutoRefresh() {
  incubStopAutoRefresh();
  incubRefreshInterval = setInterval(() => {
    if (!document.getElementById("incub-content")) {
      incubStopAutoRefresh();
      return;
    }
    if (incubRefreshInFlight) return;
    incubRefreshInFlight = true;
    Promise.all([incubFetchSlots(), apiGet("/inventory"), apiGet("/players/me/dashboard")])
      .then(([slotsResponse, inventoryResponse, dashboard]) => {
        const inventory = invAggregateItems(inventoryResponse || []);
        window._incubSlotsResponse = slotsResponse;
        window._incubInventory = inventory;
        incubNotifyAutomationPause(slotsResponse);
        window._incubSlotInfo = dashboard?.slotInfo;
        incubRenderSlots(slotsResponse, inventory, window._incubSlotInfo);
      })
      .catch(() => {})
      .finally(() => {
        incubRefreshInFlight = false;
      });
  }, 5000);
}

function incubStopTimer(key = null) {
  if (key !== null) {
    const interval = incubTimerIntervals.get(key);
    if (interval) clearInterval(interval);
    incubTimerIntervals.delete(key);
    return;
  }

  incubTimerIntervals.forEach(interval => clearInterval(interval));
  incubTimerIntervals.clear();
}

function incubStartTimer({ key, finishAt, remainingSeconds, timerId, barId, startedAt, formatter, onComplete }) {
  const timerKey = key || timerId;
  incubStopTimer(timerKey);

  const timerEl = document.getElementById(timerId);
  if (!timerEl) return;

  const initialRemaining = Number(remainingSeconds);
  if (!Number.isFinite(initialRemaining)) {
    timerEl.textContent = "--:--";
    return;
  }

  const deadline = Date.now() + Math.max(0, initialRemaining) * 1000;
  const finishTimestamp = new Date(finishAt).getTime();
  const startedTimestamp = new Date(startedAt).getTime();

  const updateProgress = remaining => {
    const barEl = document.getElementById(barId);
    if (!barEl) return;

    const total = finishTimestamp - startedTimestamp;
    if (!Number.isFinite(total) || total <= 0) return;

    const elapsed = Math.max(0, total - remaining * 1000);
    barEl.style.width = Math.min(100, Math.round((elapsed / total) * 100)) + "%";
  };

  const tick = () => {
    const currentTimerEl = document.getElementById(timerId);
    if (!currentTimerEl) {
      incubStopTimer(timerKey);
      return false;
    }

    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (remaining <= 0) {
      incubStopTimer(timerKey);
      onComplete?.();
      return false;
    }

    currentTimerEl.textContent = formatter(remaining);
    updateProgress(remaining);
    return true;
  };

  if (tick()) {
    incubTimerIntervals.set(timerKey, setInterval(tick, 1000));
  }
}

async function incubToggleAutomation(incubationId, mode, enabled) {
  const params = new URLSearchParams({ autoClaim: String(mode === "autoClaim" ? enabled : true) });
  if (mode === "autoRepeat") params.set("autoRepeat", String(enabled));
  try {
    await apiPatch(`/incubation/${encodeURIComponent(incubationId)}/automation?${params.toString()}`, null);
    await renderIncubationPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function incubClaim(incubationId) {
  const btn = document.getElementById(`incub-claim-${incubationId}`);
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.chocando");
  }

  if (Number(window._incubSlotInfo?.storedDigimons) >= Number(window._incubSlotInfo?.maxStorageSlots)) {
    incubShowStorageFullModal();
    return;
  }

  try {
    const digimon = await apiPost(`/incubation/${encodeURIComponent(incubationId)}/claim`, {});
    if (!digimon || !digimon.id) {
      throw new Error(gameT("cycle.o.servidor.nao.retornou.o.digimon.chocado"));
    }

    showToast(gameT("cycle.hatched", {name:gameContentField(digimon, "name"),rarity:formatRarity(digimon.rarity)}));
    renderIncubationPage();
    incubShowHatchResult(digimon);
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("cycle.chocar");
    }
  }
}

function incubCloseHatchResult() {
  document.getElementById("incub-hatch-result-modal")?.remove();
}

function incubHatchRarityTheme(rarity) {
  const themes = {
    COMMON: { box: "rarity-box-common", badge: "badge-common", label: gameT("play.comum") },
    RARE: { box: "rarity-box-rare", badge: "badge-rare", label: gameT("play.rara") },
    EPIC: { box: "rarity-box-epic", badge: "badge-epic", label: gameT("play.epica") },
    LEGENDARY: { box: "rarity-box-legendary", badge: "badge-legendary", label: gameT("play.lendaria") }
  };
  return themes[String(rarity || "COMMON").toUpperCase()] || themes.COMMON;
}

function incubShowHatchResult(digimon) {
  incubCloseHatchResult();
  const rarityTheme = incubHatchRarityTheme(digimon.rarity);

  const overlay = document.createElement("div");
  overlay.id = "incub-hatch-result-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "incub-hatch-result-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-sm text-center ${rarityTheme.box} shadow-2xl">
      <div class="flex justify-center mb-3">
        ${renderDigimonVisual(digimon.imageUrl, digimon.stage, "w-28 h-28", "text-6xl")}
      </div>
      <h3 id="incub-hatch-result-title" class="text-xl font-bold">${escapeHtml(gameT("rest.7c9cc589f8b1", {v2:(gameContentField(digimon, "name") || gameT("cycle.novo.digimon"))}))}</h3>

      <p class="text-sm text-slate-400 mt-2" data-i18n="cycle.o.digimon.foi.adicionado.a.sua.colecao">${escapeHtml(gameT("cycle.o.digimon.foi.adicionado.a.sua.colecao"))}</p>
      <div class="mt-4 rounded-lg bg-slate-900/70 p-3 text-left text-xs text-slate-300">
        <div class="flex justify-between"><span data-i18n="play.estagio">${escapeHtml(gameT("play.estagio"))}</span><strong>${escapeHtml(digimon.stage || "BABY")}</strong></div>
        <div class="flex justify-between items-center mt-1"><span data-i18n="play.raridade">${escapeHtml(gameT("play.raridade"))}</span><strong class="badge ${rarityTheme.badge}">${rarityTheme.label}</strong></div>
      </div>
      <div class="grid gap-2 mt-5">
        <button class="hatch-choice-btn hatch-choice-primary" id="incub-select-hatched-btn" onclick="incubSelectHatched('${escapeAttr(String(digimon.id))}')" data-i18n="play.tornar.ativo">${escapeHtml(gameT("play.tornar.ativo"))}</button>
        <button class="hatch-choice-btn hatch-choice-secondary" id="incub-store-hatched-btn" onclick="incubStoreHatched('${escapeAttr(String(digimon.id))}')" data-i18n="cycle.enviar.para.storage">${escapeHtml(gameT("cycle.enviar.para.storage"))}</button>
        <button class="hatch-choice-btn" id="incub-sacrifice-hatched-btn" style="background:#7f1d1d;color:#fecaca" onclick="incubSacrificeHatched('${escapeAttr(String(digimon.id))}', '${escapeAttr(encodeURIComponent(gameContentField(digimon, "name") || "Digimon"))}')" data-i18n="play.sacrifice">${escapeHtml(gameT("play.sacrifice"))}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

async function incubSelectHatched(digimonId) {
  const btn = document.getElementById("incub-select-hatched-btn");
  const storeBtn = document.getElementById("incub-store-hatched-btn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.tornando.ativo");
  }
  if (storeBtn) storeBtn.disabled = true;

  try {
    await apiPost("/digimon/select", { digimonId });
    incubCloseHatchResult();
    showToast(gameT("cycle.o.digimon.chocado.agora.e.seu.parceiro.ativo"));
    navigateTo("dashboard");
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("play.tornar.ativo");
    }
    if (storeBtn) storeBtn.disabled = false;
  }
}

async function incubSacrificeHatched(digimonId, encodedDigimonName) {
  const digimonName = decodeURIComponent(encodedDigimonName || "Digimon");
  const confirmed = await showConfirm(
    gameT("play.storage.sacrifice.confirm",{name:digimonName}),
    {
      title: gameT("play.sacrifice.title"),
      confirmText: gameT("play.sacrifice"),
      cancelText: gameT("play.cancelar"),
      danger: true
    }
  );
  if (!confirmed) return;

  const btn = document.getElementById("incub-sacrifice-hatched-btn");
  const selectBtn = document.getElementById("incub-select-hatched-btn");
  const storeBtn = document.getElementById("incub-store-hatched-btn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.sacrificando");
  }
  if (selectBtn) selectBtn.disabled = true;
  if (storeBtn) storeBtn.disabled = true;

  try {
    const result = await apiPost(`/digimon/${encodeURIComponent(digimonId)}/sacrifice`, {});
    incubCloseHatchResult();
    showToast(gameT("play.sacrifice.done",{count:1,value:result.digitalDataReceived}));
    renderIncubationPage();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("play.sacrifice");
    }
    if (selectBtn) selectBtn.disabled = false;
    if (storeBtn) storeBtn.disabled = false;
  }
}

async function incubStoreHatched(digimonId) {
  const btn = document.getElementById("incub-store-hatched-btn");
  const selectBtn = document.getElementById("incub-select-hatched-btn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.enviando");
  }
  if (selectBtn) selectBtn.disabled = true;

  try {
    await apiPost(`/digimon/${encodeURIComponent(digimonId)}/store`, {});
    incubCloseHatchResult();
    showToast(gameT("cycle.o.digimon.chocado.foi.enviado.para.o.storage"));
    renderIncubationPage();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("cycle.enviar.para.storage");
    }
    if (selectBtn) selectBtn.disabled = false;
  }
}

function incubClaimButton(incubationId, storageFull = false, storedDigimons = null, maxStorageSlots = null) {
  const safeId = escapeAttr(String(incubationId));
  if (storageFull) {
    const capacity = Number.isFinite(storedDigimons) && Number.isFinite(maxStorageSlots)
      ? ` (${storedDigimons}/${maxStorageSlots})`
      : "";
    return `<button type="button" class="btn-secondary w-full text-lg py-3 opacity-70 cursor-not-allowed" disabled title="${escapeAttr(gameT("cycle.armazem.de.digimons.lotado"))}">${escapeHtml(gameT("cycle.armazem.de.digimons.lotado"))}${capacity}</button><p class="text-xs text-amber-300 text-center mt-2" data-i18n="cycle.libere.um.espaco.no.armazem.para.chocar.esta.digitama">${escapeHtml(gameT("cycle.libere.um.espaco.no.armazem.para.chocar.esta.digitama"))}</p>`;
  }
  return `<button class="btn-primary w-full text-lg py-3" id="incub-claim-${safeId}" onclick="incubClaim('${safeId}')" data-i18n="cycle.chocar">${escapeHtml(gameT("cycle.chocar"))}</button>`;
}

// ==================== START INCUBATION ====================

function incubChooseIncubator(incubatorType) {
  const slots = Array.isArray(window._incubSlotsResponse?.slots) ? window._incubSlotsResponse.slots : [];
  const totalSlots = Number(window._incubSlotsResponse?.totalSlots) || 3;
  const unlockedSlots = Number(window._incubSlotsResponse?.unlockedSlots) || 1;
  const firstFreeSlot = Array.from({ length: totalSlots }, (_, index) => slots.find(slot => Number(slot.slotNumber) === index + 1) || {
    slotNumber: index + 1,
    unlocked: index < unlockedSlots,
    incubation: null
  }).find(slot => slot.unlocked && !slot.incubation);
  if (!firstFreeSlot) {
    showToast(gameT("cycle.nenhum.slot.de.incubacao.esta.livre"), "error");
    return;
  }

  const inventory = Array.isArray(window._incubInventory) ? window._incubInventory : [];
  const digitamas = inventory.filter(item => incubIsItem(item, "DIGITAMA") && Number(item.quantity) > 0);
  incubShowDigitamaPicker(incubatorType, firstFreeSlot.slotNumber, digitamas);
}

function incubShowDigitamaPicker(incubatorType, slotNumber, digitamas) {
  document.getElementById("incub-digitama-picker-modal")?.remove();
  const incubatorName = incubItemName(incubatorType);
  const overlay = document.createElement("div");
  overlay.id = "incub-digitama-picker-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "incub-digitama-picker-title");
  overlay.innerHTML = `
    <div class="card w-full max-w-md border-cyan-800 bg-slate-950 shadow-2xl">
      <div class="flex items-start justify-between gap-3 mb-4">
        <div>
          <p class="text-xs uppercase tracking-wider text-cyan-400 font-semibold">${escapeHtml(incubatorName)}</p>
          <h3 id="incub-digitama-picker-title" class="text-xl font-bold mt-1" data-i18n="cycle.escolha.a.digitama">${escapeHtml(gameT("cycle.escolha.a.digitama"))}</h3>
          <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("cycle.digitama.picker.slot",{number:Number(slotNumber)}))}</p>
        </div>
        <button type="button" class="text-2xl text-slate-500 hover:text-slate-200" onclick="incubCloseDigitamaPicker()" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar">${escapeHtml("×")}</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${digitamas.length > 0
          ? digitamas.map(item => {
              const type = String(item.itemType || "");
              const name = gameItemName(item.itemDefinition?.code || type,item.itemDefinition?.name || incubItemName(type));
              return `<button type="button" class="card-sm text-center hover:border-cyan-500" onclick="incubStartFromPicker('${escapeAttr(incubatorType)}', '${escapeAttr(type)}', ${Number(slotNumber)})">
                <span class="incub-picker-egg">${incubDigitamaVisual(type)}</span>
                <p class="text-xs font-bold text-slate-200">${escapeHtml(name)}</p>
                <p class="text-[11px] text-slate-500 mt-1">${escapeHtml(gameT("cycle.quantity", {count:Number(item.quantity)||0}))}</p>
              </button>`;
            }).join("")
          : `<p class="col-span-full text-center text-sm text-slate-500 py-4" data-i18n="cycle.voce.nao.possui.digitamas.disponiveis">${escapeHtml(gameT("cycle.voce.nao.possui.digitamas.disponiveis"))}</p>`}
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function incubCloseDigitamaPicker() {
  document.getElementById("incub-digitama-picker-modal")?.remove();
}

async function incubStartFromPicker(incubatorType, digitamaType, slotNumber) {
  incubCloseDigitamaPicker();
  try {
    await apiPost("/incubation/start", { slotNumber: Number(slotNumber), digitamaType, incubatorType });
    showToast(gameT("cycle.incubacao.iniciada"));
    await renderIncubationPage();
    incubShowStartResult(digitamaType, incubatorType);
  } catch (err) {
    showToast(err.message, "error");
  }
}

function incubShowStartResult(digitamaType, incubatorType) {
  document.getElementById("incub-start-result-modal")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "incub-start-result-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `
    <div class="card w-full max-w-sm text-center border-cyan-700 bg-slate-950 shadow-2xl">
      <div class="text-6xl mb-4">${incubIncubatorEmoji(incubatorType)}</div>
      <h3 class="text-xl font-bold" data-i18n="cycle.incubacao.iniciada">${escapeHtml(gameT("cycle.incubacao.iniciada"))}</h3>
      <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("cycle.incubating.with", {digitama:incubItemName(digitamaType),incubator:incubItemName(incubatorType)}))}</p>
      <div class="mt-4 rounded-lg border border-slate-700 bg-slate-900/70 p-3">
        <p class="text-xs text-slate-400" data-i18n="cycle.tempo.de.incubacao">${escapeHtml(gameT("cycle.tempo.de.incubacao"))}</p>
        <p class="text-lg font-bold text-cyan-300 mt-1">◷ ${escapeHtml(incubDuration(incubatorType))}</p>
      </div>
      <p class="text-xs text-slate-500 mt-4" data-i18n="cycle.acompanhe.o.progresso.na.lista.de.incubacoes.ativas">${escapeHtml(gameT("cycle.acompanhe.o.progresso.na.lista.de.incubacoes.ativas"))}</p>
      <button type="button" class="btn-primary w-full mt-5" onclick="incubCloseStartResult()" data-i18n="cycle.perfeito">${escapeHtml(gameT("cycle.perfeito"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
}

function incubCloseStartResult() {
  document.getElementById("incub-start-result-modal")?.remove();
}

async function incubRenderStart(response) {
  const form = document.getElementById("incub-start-form");
  if (!form) return;

  const slots = Array.isArray(response?.slots) ? response.slots : [];
  const availableSlots = slots
    .filter(slot => slot.unlocked && !slot.incubation)
    .sort((a, b) => Number(a.slotNumber) - Number(b.slotNumber));

  if (availableSlots.length === 0) {
    form.innerHTML = `
      <div class="card border-slate-700 text-center">
        <p class="text-2xl mb-2">⏳</p>
        <p class="text-slate-300 font-bold" data-i18n="cycle.nenhum.slot.desbloqueado.esta.livre">${escapeHtml(gameT("cycle.nenhum.slot.desbloqueado.esta.livre"))}</p>
        <p class="text-xs text-slate-500 mt-1" data-i18n="cycle.aguarde.uma.incubacao.terminar.ou.libere.novos.slots.futuramente">${escapeHtml(gameT("cycle.aguarde.uma.incubacao.terminar.ou.libere.novos.slots.futuramente"))}</p>
      </div>
    `;
    return;
  }

  let inventory = [];
  try {
    inventory = invAggregateItems(await apiGet("/inventory") || []);
  } catch (e) {
    form.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(e.message)}</p></div>`;
    return;
  }

  const digitamas = inventory.filter(i => {
    const itemType = String(i.itemType || "");
    const def = i.itemDefinition;
    if (def && def.category === "DIGITAMA" && i.quantity > 0) return true;
    return itemType.startsWith("DIGITAMA_") && i.quantity > 0;
  });

  const incubators = inventory.filter(i => {
    const def = i.itemDefinition;
    if (def && def.category === "INCUBATOR" && i.quantity > 0) return true;
    return ["INCUBATOR_COMMON", "INCUBATOR_RARE", "INCUBATOR_EPIC", "INCUBATOR_LEGENDARY"].includes(i.itemType) && i.quantity > 0;
  });

  if (digitamas.length === 0 || incubators.length === 0) {
    const itemLabel = digitamas.length === 0 && incubators.length === 0
      ? gameT("rest.ba2530c9d839")
      : digitamas.length === 0 ? "digitamas" : "incubadoras";
    form.innerHTML = `
      <div class="card text-center">
        <p class="text-2xl mb-2">${digitamas.length === 0 ? "🥚" : "📦"}</p>
        <p class="text-slate-400">${escapeHtml(gameT("cycle.items.unavailable", {items:itemLabel}))}</p>
        <p class="text-xs text-slate-500 mt-1" data-i18n="cycle.compre.na.loja.ou.ganhe.em.missoes">${escapeHtml(gameT("cycle.compre.na.loja.ou.ganhe.em.missoes"))}</p>
        <button class="btn-primary mt-3" onclick="navigateTo('shop')" data-i18n="cycle.ir.para.loja">${escapeHtml(gameT("cycle.ir.para.loja"))}</button>
      </div>
    `;
    return;
  }

  window._incubSelected = {
    slotNumber: Number(availableSlots[0].slotNumber),
    digitama: null,
    incubator: null
  };

  form.innerHTML = `
    <div class="card border-cyan-800" id="incub-start-panel">
      <h3 class="text-sm font-bold text-slate-300 mb-1" data-i18n="cycle.iniciar.nova.incubacao">${escapeHtml(gameT("cycle.iniciar.nova.incubacao"))}</h3>
      <p class="text-xs text-slate-500 mb-4" data-i18n="cycle.escolha.um.slot.desbloqueado.e.vazio.uma.digitama.e.uma.incubadora">${escapeHtml(gameT("cycle.escolha.um.slot.desbloqueado.e.vazio.uma.digitama.e.uma.incubadora"))}</p>

      <h4 class="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2" data-i18n="cycle.slot.label">${escapeHtml(gameT("cycle.slot.label"))}</h4>
      <div class="grid grid-cols-3 gap-2 mb-4" id="incub-slot-options">
        ${availableSlots.map(slot => `
          <button class="card-sm text-center incub-slot-select-btn ${Number(slot.slotNumber) === Number(availableSlots[0].slotNumber) ? "border-cyan-500" : ""}" data-slot-number="${Number(slot.slotNumber)}" onclick="incubSelectSlot(${Number(slot.slotNumber)}, this)">
            <span class="text-lg">🥚</span>
            <p class="text-xs font-bold mt-1">${escapeHtml(gameT("cycle.slot",{number:Number(slot.slotNumber)}))}</p>
          </button>
        `).join("")}
      </div>

      <h4 class="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2" data-i18n="cycle.digitamas.label">${escapeHtml("Digitamas")}</h4>
      <div class="flex flex-col gap-2 mb-4" id="incub-digitamas">
        ${digitamas.map(d => {
          const def = d.itemDefinition;
          const name = gameItemName(def?.code || d.itemType,def?.name || incubItemName(d.itemType));
          return `
            <button class="card-sm flex items-center gap-3 text-left w-full incub-select-btn" data-type="digitama" data-value="${escapeAttr(d.itemType)}" onclick="incubSelect(this, 'digitama')">
              ${incubDigitamaVisual(d.itemType)}
              <div class="flex-1"><p class="font-bold text-sm">${escapeHtml(name)}</p><p class="text-xs text-slate-500">${escapeHtml(gameT("cycle.quantity",{count:d.quantity}))}</p></div>
            </button>
          `;
        }).join("")}
      </div>

      <h4 class="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2" data-i18n="play.incubadoras">${escapeHtml(gameT("play.incubadoras"))}</h4>
      <div class="flex flex-col gap-2 mb-4" id="incub-incubators">
        ${incubators.map(i => {
          const def = i.itemDefinition;
          const name = gameItemName(def?.code || i.itemType,def?.name || incubItemName(i.itemType));
          const emoji = incubIncubatorEmoji(i.itemType);
          return `
            <button class="card-sm flex items-center gap-3 text-left w-full incub-select-btn" data-type="incubator" data-value="${escapeAttr(i.itemType)}" onclick="incubSelect(this, 'incubator')">
              <span class="text-2xl">${emoji}</span>
              <div class="flex-1"><p class="font-bold text-sm">${escapeHtml(name)}</p><p class="text-xs text-slate-500">${escapeHtml(gameT("cycle.quantity",{count:i.quantity}))} · ${incubDuration(i.itemType)}</p></div>
            </button>
          `;
        }).join("")}
      </div>

      <button class="btn-primary w-full py-3 opacity-50 cursor-not-allowed" id="incub-start-btn" disabled onclick="incubStart()" data-i18n="cycle.selecione.digitama.e.incubadora">${escapeHtml(gameT("cycle.selecione.digitama.e.incubadora"))}</button>
    </div>
  `;
}

function incubChooseEmptySlot(slotNumber) {
  const form = document.getElementById("incub-start-form");
  if (!form) return;
  const button = form.querySelector(`[data-slot-number="${Number(slotNumber)}"]`);
  if (button) incubSelectSlot(Number(slotNumber), button);
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function incubSelectSlot(slotNumber, el) {
  document.querySelectorAll(".incub-slot-select-btn").forEach(btn => {
    btn.classList.remove("border-cyan-500");
    btn.style.borderColor = "";
  });
  el.classList.add("border-cyan-500");
  el.style.borderColor = "#06b6d4";
  if (window._incubSelected) window._incubSelected.slotNumber = Number(slotNumber);
}

function incubSelect(el, type) {
  document.querySelectorAll(`[data-type="${type}"]`).forEach(btn => {
    btn.classList.remove("border-cyan-500");
    btn.style.borderColor = "";
  });
  el.classList.add("border-cyan-500");
  el.style.borderColor = "#06b6d4";

  if (!window._incubSelected) window._incubSelected = { slotNumber: 1, digitama: null, incubator: null };
  window._incubSelected[type] = el.dataset.value;

  const startBtn = document.getElementById("incub-start-btn");
  if (!startBtn) return;
  if (window._incubSelected.digitama && window._incubSelected.incubator && window._incubSelected.slotNumber) {
    startBtn.disabled = false;
    startBtn.classList.remove("opacity-50", "cursor-not-allowed");
    startBtn.textContent = gameT("cycle.iniciar.incubacao");
  }
}

async function incubStart() {
  const btn = document.getElementById("incub-start-btn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.iniciando");
  }

  try {
    await apiPost("/incubation/start", {
      slotNumber: Number(window._incubSelected.slotNumber),
      digitamaType: window._incubSelected.digitama,
      incubatorType: window._incubSelected.incubator
    });
    showToast(gameT("cycle.incubation.started.slot", {number:window._incubSelected.slotNumber}));
    renderIncubationPage();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("cycle.iniciar.incubacao");
    }
  }
}

// ==================== HELPERS ====================

function incubItemName(type) {
  const map = {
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
    INCUBATOR_LEGENDARY: gameT("play.incubadora.lendaria")
  };
  return map[type] || type;
}

function incubDigitamaVisual(type) {
  const element = String(type || "").replace(/^DIGITAMA_/, "").toLowerCase();
  const themes = new Set(["fire", "water", "nature", "earth", "wind", "light", "dark", "thunder", "neutral", "ice", "steel"]);
  const theme = themes.has(element) ? element : "neutral";
  return `<span class="starter-egg starter-egg--${theme} incub-selection-egg" aria-hidden="true"></span>`;
}

function incubDigitamaEmoji(type) {
  const map = {
    DIGITAMA_STARTER: "⭐", DIGITAMA_FIRE: "🔥", DIGITAMA_WATER: "💧", DIGITAMA_NATURE: "🌿",
    DIGITAMA_EARTH: "🌍", DIGITAMA_WIND: "🌪️", DIGITAMA_LIGHT: "✨", DIGITAMA_DARK: "🌑",
    DIGITAMA_THUNDER: "⚡", DIGITAMA_NEUTRAL: "⚪", DIGITAMA_ICE: "❄️", DIGITAMA_STEEL: "⚙️"
  };
  return map[type] || "🥚";
}

function incubIncubatorEmoji(type) {
  const map = { INCUBATOR_COMMON: "📦", INCUBATOR_RARE: "💎", INCUBATOR_EPIC: "👑", INCUBATOR_LEGENDARY: "🌟" };
  return map[type] || "📦";
}

function incubDuration(type) {
  const map = { INCUBATOR_COMMON: "5 min", INCUBATOR_RARE: "2 min", INCUBATOR_EPIC: "30 s", INCUBATOR_LEGENDARY: "10 s" };
  return map[type] || "?";
}

function incubFormatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
