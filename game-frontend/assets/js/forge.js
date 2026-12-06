let forgeEquipments = [];
let forgeSearchQuery = "";
let forgeInventory = [];
let forgeAutoEquipmentId = null;
let forgeAutoAttempts = 0;
let forgeAutoTimer = null;
let forgeAutoSessionStats = null;
const FORGE_SUPPORT_PREFERENCES_KEY = "dro-forge-support-preferences";

function forgeSupportPreferences() {
  try {
    return JSON.parse(localStorage.getItem(FORGE_SUPPORT_PREFERENCES_KEY) || "{}");
  } catch (err) {
    return {};
  }
}

function forgeSetSupportPreference(type, active) {
  const preferences = forgeSupportPreferences();
  preferences[type] = active;
  localStorage.setItem(FORGE_SUPPORT_PREFERENCES_KEY, JSON.stringify(preferences));
}

function forgeShowMaximized() {
  return forgeSupportPreferences().showMaximized !== false;
}

function forgeToggleMaximized() {
  const preferences = forgeSupportPreferences();
  preferences.showMaximized = !forgeShowMaximized();
  localStorage.setItem(FORGE_SUPPORT_PREFERENCES_KEY, JSON.stringify(preferences));
  renderForgeEquipmentList();
}

async function renderForgePage() {
  const app = document.getElementById("app");
  showBottomNav("more");
  app.innerHTML = `
    <div class="page-container pb-24">
      <div class="flex items-center gap-3 mb-4 px-1">
        <button class="text-xs text-cyan-400" onclick="navigateTo('more')">${escapeHtml(gameT("rest.d9001543d9bc"))}</button>
        <div>
          <h2 class="text-xl font-bold">${escapeHtml(gameT("shortcut.forge"))}</h2>
          <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.806ed63f15ae"))}</p>
        </div>
      </div>
      <div class="card mb-4 border-amber-900/60 bg-gradient-to-br from-amber-950/40 to-slate-900">
        <div class="flex items-center gap-3">
          <span class="text-4xl">🔨</span>
          <div>
            <p class="font-bold text-amber-200">${escapeHtml(gameT("rest.61a24c468fe9"))}</p>
            <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.b36e512a7ef6"))}</p>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 mb-4" role="tablist" aria-label="${escapeAttr(gameT("rest.9b78ad4ddfe8"))}">
        <button id="forge-tab-refine" class="btn-primary py-2" role="tab" aria-selected="true" onclick="forgeSelectTab('refine')">${escapeHtml(gameT("rest.5109d9d34ce1"))}</button>
        <button id="forge-tab-craft" class="py-2 rounded-lg font-bold text-sm bg-slate-800 text-slate-400 hover:bg-slate-700" role="tab" aria-selected="false" onclick="forgeSelectTab('craft')">${escapeHtml(gameT("rest.33e6db43dafe"))}</button>
      </div>
      <div id="forge-content"><div class="card animate-pulse"><div class="h-24"></div></div></div>
    </div>
  `;

  try {
    [forgeEquipments, forgeInventory] = await Promise.all([apiGet("/equipment/inventory"), apiGet("/inventory")]);
    renderForgeEquipmentList();
  } catch (err) {
    document.getElementById("forge-content").innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

function forgeSelectTab(tab) {
  const refineTab = document.getElementById("forge-tab-refine");
  const craftTab = document.getElementById("forge-tab-craft");
  if (!refineTab || !craftTab) return;
  const refining = tab === "refine";
  refineTab.className = refining ? "btn-primary py-2" : "py-2 rounded-lg font-bold text-sm bg-slate-800 text-slate-400 hover:bg-slate-700";
  craftTab.className = refining ? "py-2 rounded-lg font-bold text-sm bg-slate-800 text-slate-400 hover:bg-slate-700" : "btn-primary py-2";
  refineTab.setAttribute("aria-selected", String(refining));
  craftTab.setAttribute("aria-selected", String(!refining));
  if (refining) renderForgeEquipmentList();
  else renderForgeCraftTab();
}

function renderForgeCraftTab() {
  const container = document.getElementById("forge-content");
  if (!container) return;
  const recipes = [
    { name: gameT("rest.4f2fbb9049b9"), icon: "🛡️", result: gameT("rest.e946e74ec635"), materials: [gameT("rest.5fb4c105041e"), gameT("rest.fdfc516cb8d7"), "500 Bits"] },
    { name: gameT("rest.196b2856d282"), icon: "⚔️", result: gameT("rest.3a80b5a6e690"), materials: [gameT("rest.b90278cc0ac6"), gameT("rest.95d6de4f5366"), gameT("rest.c7a779c481f0")] },
    { name: gameT("rest.06c3601a0a63"), icon: "💍", result: gameT("rest.2df7ba537de5"), materials: [gameT("rest.9211d5f08416"), gameT("rest.89f4337d52d4"), gameT("rest.60d3bdc0b93a")] }
  ];
  container.innerHTML = `
    <div class="card border-cyan-900/60 bg-cyan-950/10 mb-3"><p class="text-xs text-cyan-300 font-semibold">${escapeHtml(gameT("rest.ebb82320e93c"))}</p><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.0056d038a478"))}</p></div>
    <div class="flex items-center justify-between mb-2 px-1"><h3 class="text-sm font-bold text-slate-300">${escapeHtml(gameT("rest.81b347341f54"))}</h3><span class="badge text-amber-300">${escapeHtml(gameT("rest.0f6dfca7d303"))}</span></div>
    <div class="flex flex-col gap-2">
      ${recipes.map(recipe => `<div class="card-sm flex items-start gap-3 opacity-80"><span class="text-3xl">${recipe.icon}</span><div class="flex-1 min-w-0"><p class="font-bold text-sm">${recipe.name}</p><p class="text-xs text-emerald-300 mt-1">${escapeHtml(gameT("rest.3253eb008a6c", {v2:(recipe.result)}))}</p><div class="flex flex-wrap gap-1 mt-2">${recipe.materials.map(material => `<span class="badge text-[10px]">${material}</span>`).join("")}</div></div><button class="btn-sm shrink-0 opacity-60" disabled title="${escapeAttr(gameT("rest.6a0bead74ece"))}">${escapeHtml(gameT("rest.af3d3c69e687"))}</button></div>`).join("")}
    </div>
  `;
}

function renderForgeEquipmentList() {
  const container = document.getElementById("forge-content");
  if (!container) return;
  container.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-3 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2">
      <span class="text-xs text-slate-300">${escapeHtml(gameT("rest.f8b6473f07dc"))}</span>
      <button id="forge-maximized-toggle" type="button" role="switch" aria-checked="${forgeShowMaximized()}" data-active="${forgeShowMaximized()}" class="forge-support-toggle ${forgeShowMaximized() ? "is-active" : ""}" onclick="forgeToggleMaximized()">${forgeShowMaximized() ? "ON" : "OFF"}</button>
    </div>
    <div class="flex items-center gap-2 mb-3">
      <input id="forge-search" class="input flex-1" type="search" value="${escapeAttr(forgeSearchQuery)}" placeholder="${escapeAttr(gameT("rest.35dc857374e3"))}" aria-label="${escapeAttr(gameT("rest.68793ff89727"))}" oninput="forgeSearchQuery=this.value; renderForgeEquipmentCards()">
      <span id="forge-count" class="text-xs text-slate-500 whitespace-nowrap"></span>
    </div>
    <div id="forge-equipment-items" class="flex flex-col gap-2"></div>
  `;
  renderForgeEquipmentCards();
}

function renderForgeEquipmentCards() {
  const container = document.getElementById("forge-equipment-items");
  const count = document.getElementById("forge-count");
  if (!container || !count) return;
  const query = forgeSearchQuery.trim().toLocaleLowerCase(getGameLocale());
  const visibleEquipments = forgeEquipments.filter(eq => forgeShowMaximized() || Number(eq.refinementLevel || 0) < 11);
  const filteredEquipments = visibleEquipments.filter(eq => !query || String(eq.name || "").toLocaleLowerCase(getGameLocale()).includes(query));
  count.textContent = `${filteredEquipments.length}/${forgeEquipments.length}`;
  if (!filteredEquipments.length) {
    const emptyMessage = forgeEquipments.length && !visibleEquipments.length ? gameT("rest.925587339410") : forgeEquipments.length ? gameT("rest.19e51ddcb4fb") : gameT("rest.5f99ee615ec1");
    const emptyHint = forgeEquipments.length && !visibleEquipments.length ? gameT("rest.beebfafb4136") : forgeEquipments.length ? gameT("rest.6c54522d6fdc") : gameT("rest.73255c067e68");
    container.innerHTML = `<div class="card text-center py-8"><div class="text-4xl mb-3">🧰</div><p class="font-semibold text-slate-300">${emptyMessage}</p><p class="text-xs text-slate-500 mt-1">${emptyHint}</p></div>`;
    return;
  }
  const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
  container.innerHTML = `
      ${filteredEquipments.map(eq => {
        const rarity = String(eq.rarity || "COMMON").toLowerCase();
        const ref = Number(eq.refinementLevel || 0);
        return `
          <div class="card-sm flex items-center gap-3 border-${rarity === "legendary" ? "yellow" : rarity === "epic" ? "purple" : rarity === "rare" ? "blue" : "slate"}-500/60">
            <span class="text-2xl">${slotEmoji[eq.slot] || "⚙️"}</span>
            <div class="flex-1 min-w-0">
              <p class="font-bold text-sm truncate">${escapeHtml(gameContentField(eq, "name"))}${ref > 0 ? ` +${ref}` : ""}</p>
              <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(gameT("rest.91ba9f5e9c84", {v4:(eq.slot || gameT("play.equipamento")),v5:(eq.rarity || "COMMON"),v6:(eq.tier || "?")}))}</p>
            </div>
            ${ref >= 11 ? `<span class="btn-sm shrink-0 opacity-60 text-center" style="background:#334155;color:#cbd5e1" title="${escapeAttr(gameT("rest.e9c8b9dcfa01"))}">${escapeHtml(gameT("rest.68d169343f83"))}</span>` : `<button class="btn-sm shrink-0" style="background:#4a2800;color:#f59e0b" onclick="forgeShowRefine('${eq.id}')">${escapeHtml(gameT("rest.b38a3002bd88"))}</button>`}
          </div>
        `;
      }).join("")}
  `;
}

async function forgeReload() {
  forgeEquipments = await apiGet("/equipment/inventory");
  renderForgeEquipmentList();
}

window.forgeReload = forgeReload;
window.renderForgePage = renderForgePage;
window.forgeEquipments = forgeEquipments;
// Crafting will be added here in a future iteration without changing the refinement flow.

async function forgeShowRefine(equipmentId) {
  const eq = forgeEquipments.find(e => e.id === equipmentId);
  if (!eq) return;

  let preview;
  try {
    preview = await apiGet(`/equipment/${equipmentId}/refine-preview`);
  } catch (err) {
    showToast(err.message, "error");
    return;
  }
  if (preview.currentRefinementLevel >= preview.nextRefinementLevel) {
    showToast(gameT("rest.14d580ca30ba"), "error");
    return;
  }
  eq.refinementLevel = preview.currentRefinementLevel;
  if (!forgeAutoSessionStats || forgeAutoSessionStats.equipmentId !== equipmentId) {
    forgeAutoSessionStats = { equipmentId, attempts: 0, bits: 0, stones: 0, boosts: 0, protections: 0 };
  }

  const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
  const emoji = slotEmoji[eq.slot] || "⚙️";
  const refLabel = Number(eq.refinementLevel) > 0 ? ` +${eq.refinementLevel}` : "";
  const nextLevel = preview.nextRefinementLevel;
  const nextHp = eq.bonusHp > 0 ? Number(eq.effectiveBonusHp || 0) + 2 : 0;
  const nextAtk = eq.bonusAttack > 0 ? Number(eq.effectiveBonusAttack || 0) + 2 : 0;
  const nextDef = eq.bonusDefense > 0 ? Number(eq.effectiveBonusDefense || 0) + 2 : 0;
  const preferences = forgeSupportPreferences();
  const successBoostActive = preferences.successBoost === true && forgeFindItemCount("REFINEMENT_SUCCESS_BOOST") > 0;
  const protectionActive = preferences.protection === true && forgeFindItemCount("REFINEMENT_PROTECTION") > 0 && preview.breakChance > 0;
  const overlay = document.createElement("div");
  overlay.id = "forge-refine-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:50;display:flex;align-items:flex-end;justify-content:center;";
  overlay.onclick = event => {
    if (event.target === overlay) {
      forgeStopAutoRefine();
      overlay.remove();
    }
  };
  overlay.innerHTML = `
    <div class="card" style="max-width:420px;width:100%;max-height:85vh;overflow-y:auto;border-radius:1rem 1rem 0 0;margin:0 auto;">
      <div class="text-center mb-3">
        <div class="text-3xl mb-1">${emoji}</div>
        <h3 class="text-lg font-bold">${escapeHtml(gameContentField(eq, "name"))}${refLabel}</h3>
        <span class="badge badge-${forgeRarityBadge(eq.rarity)}">${escapeHtml(gameT("rest.1bf598f0a17b", {v4:(eq.tier || "?")}))}</span>
      </div>
      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.91f5b6b711d3", {v5:(preview.currentRefinementLevel),v6:(nextLevel)}))}</p>
        <div class="grid grid-cols-3 gap-2 text-center text-sm">
          ${eq.bonusHp > 0 ? `<div><span class="text-slate-400">${escapeHtml("HP")}</span><br><span class="text-red-400 font-bold">${eq.effectiveBonusHp} → ${nextHp}</span></div>` : ""}
          ${eq.bonusAttack > 0 ? `<div><span class="text-slate-400">${escapeHtml("ATK")}</span><br><span class="text-orange-400 font-bold">${eq.effectiveBonusAttack} → ${nextAtk}</span></div>` : ""}
          ${eq.bonusDefense > 0 ? `<div><span class="text-slate-400">${escapeHtml("DEF")}</span><br><span class="text-blue-400 font-bold">${eq.effectiveBonusDefense} → ${nextDef}</span></div>` : ""}
        </div>
      </div>
      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.684dec8e5eff"))}</p>
        <div class="flex justify-around text-sm">
          <div class="text-center"><span class="text-yellow-400 font-bold">${Number(preview.costBits).toLocaleString(getGameLocale())}</span><span class="text-slate-400"> ${escapeHtml("Bits")}</span><br><span class="text-xs ${preview.currentBits >= preview.costBits ? "text-green-400" : "text-red-400"}">${escapeHtml(gameT("rest.d0ea1f01aaee", {v14:(Number(preview.currentBits).toLocaleString(getGameLocale()))}))}</span></div>
          <div class="text-center"><span class="text-purple-400 font-bold">${preview.costStones}</span><span class="text-slate-400"> ${escapeHtml(gameT("rest.40526c888d7c"))}</span><br><span class="text-xs ${preview.currentStones >= preview.costStones ? "text-green-400" : "text-red-400"}">${escapeHtml(gameT("rest.bd29e4cdd080", {v18:(preview.currentStones)}))}</span></div>
          <div class="text-center"><span id="forge-success-rate" data-base-rate="${preview.baseSuccessRate ?? preview.successRate}" class="font-bold ${forgeSuccessRateClass(preview.successRate)}">${preview.successRate}%</span><span class="text-slate-400"> ${escapeHtml(gameT("rest.826b07e8e3ae"))}</span></div>
        </div>
      </div>
      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.88df4d6d95e4"))}</p>
        <div class="flex items-center justify-between gap-2 text-xs ${forgeFindItemCount("REFINEMENT_SUCCESS_BOOST") > 0 ? "text-slate-300" : "text-slate-600"}">
          <span>${escapeHtml(gameT("rest.e780c51d10ba"))} <span class="text-[10px] text-slate-500">(+10%)</span></span>
          <button id="forge-success-boost" type="button" role="switch" aria-checked="${successBoostActive}" data-active="${successBoostActive}" class="forge-support-toggle ${successBoostActive ? "is-active" : ""}" onclick="forgeToggleSupport('success-boost')" ${forgeFindItemCount("REFINEMENT_SUCCESS_BOOST") < 1 ? "disabled" : ""}>${successBoostActive ? "ON" : "OFF"}</button>
        </div>
        <div class="flex items-center justify-between gap-2 text-xs mt-2 ${forgeFindItemCount("REFINEMENT_PROTECTION") > 0 && preview.breakChance > 0 ? "text-slate-300" : "text-slate-600"}">
          <span>${escapeHtml(gameT("rest.77d8a397f864"))} <span class="text-[10px] text-slate-500">${escapeHtml(gameT("rest.03f124757299", {v33:(forgeFindItemCount("REFINEMENT_PROTECTION"))}))}</span></span>
          <button id="forge-protection" type="button" role="switch" aria-checked="${protectionActive}" data-active="${protectionActive}" class="forge-support-toggle ${protectionActive ? "is-active" : ""}" onclick="forgeToggleSupport('protection')" ${forgeFindItemCount("REFINEMENT_PROTECTION") < 1 || preview.breakChance < 1 ? "disabled" : ""}>${protectionActive ? "ON" : "OFF"}</button>
        </div>
        ${preview.breakChance > 0 ? `<p class="text-[10px] text-red-300 mt-2">${escapeHtml(gameT("rest.f2f6a238b4e5", {v0:(preview.breakChance)}))}</p>` : ""}
      </div>
      <div class="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2 mb-3">
        <span class="text-xs text-slate-300">${escapeHtml(gameT("rest.73de29c0f681"))} <span class="block text-[10px] text-slate-500">${escapeHtml(gameT("rest.f5ea718adbe5"))}</span></span>
        <button id="forge-auto-toggle" type="button" role="switch" aria-checked="false" data-active="false" class="forge-support-toggle" onclick="forgeToggleAuto('${equipmentId}', ${Boolean(preview.canRefine)})">${escapeHtml("OFF")}</button>
      </div>
      <div class="flex items-center justify-between gap-2 rounded-lg border border-red-950/60 bg-red-950/10 px-3 py-2 mb-3 ${preview.breakChance > 0 ? "" : "opacity-50"}">
        <span class="text-xs text-slate-300">${escapeHtml(gameT("rest.3ee8dd757407"))} <span class="block text-[10px] text-red-300/70">${escapeHtml(gameT("rest.d7b7fddaab29"))}</span></span>
        <button id="forge-break-risk-toggle" type="button" role="switch" aria-checked="false" data-active="false" class="forge-support-toggle" onclick="forgeToggleBreakRisk()" ${preview.breakChance < 1 ? "disabled" : ""}>${escapeHtml("OFF")}</button>
      </div>
      ${forgeRenderAutoSummary()}
      <button id="forge-refine-btn" data-next-level="${nextLevel}" class="btn-primary w-full py-3 text-base font-bold ${!preview.canRefine ? "opacity-60" : ""}" onclick="forgeDoRefine('${equipmentId}', ${Boolean(preview.canRefine)})">${escapeHtml(gameT("rest.ea8ba57d1154", {v53:(nextLevel)}))}<span id="forge-refine-button-rate">${preview.successRate}%</span>)</button>
      ${!preview.canRefine ? `<p class="text-red-400 text-xs text-center mt-2">${escapeHtml(gameT("rest.31dd0bd48b95"))}</p>` : ""}
    </div>
  `;
  document.body.appendChild(overlay);
  if (successBoostActive) forgeUpdateRefineChance();
}

async function forgeDoRefine(equipmentId, canRefine = true) {
  if (forgeAutoEquipmentId) return;
  if (!canRefine) {
    const preview = await apiGet(`/equipment/${equipmentId}/refine-preview`).catch(() => null);
    if (preview) {
      const missing = [];
      if (preview.currentBits < preview.costBits) missing.push(gameT("rest.00c6002fda51", {v0:(preview.currentBits),v1:(preview.costBits)}));
      if (preview.currentStones < preview.costStones) missing.push(gameT("rest.da800fc6964a", {v0:(preview.currentStones),v1:(preview.costStones)}));
      showToast(missing.length ? gameT("rest.aec73f4214c0", {v0:(missing.join(" · "))}) : gameT("rest.344e3d5b022e"), "error");
    } else {
      showToast(gameT("rest.8540a83483a2"), "error");
    }
    return;
  }
  const button = document.getElementById("forge-refine-btn");
  if (button) { button.disabled = true; button.textContent = gameT("rest.9201665b0bbe"); }
  try {
    const result = await apiPost("/equipment/refine", {
      equipmentId,
      successBoostItemCode: document.getElementById("forge-success-boost")?.dataset.active === "true" ? "REFINEMENT_SUCCESS_BOOST" : null,
      protectionItemCode: document.getElementById("forge-protection")?.dataset.active === "true" ? "REFINEMENT_PROTECTION" : null
    });
    showToast(result.success ? (result.message || gameT("rest.ebe6af3fc17f")) : (result.message || gameT("rest.8a0a9697d6d9")), result.success ? "success" : "error");
    if (result.equipmentDestroyed) {
      document.getElementById("forge-refine-overlay")?.remove();
      await renderForgePage();
      return;
    }
    if (result.newRefinementLevel >= 11) {
      document.getElementById("forge-refine-overlay")?.remove();
      await forgeReload();
      return;
    }
    forgeInventory = await apiGet("/inventory").catch(() => forgeInventory);
    document.getElementById("forge-refine-overlay")?.remove();
    await forgeShowRefine(equipmentId);
  } catch (err) {
    showToast(err.message, "error");
    if (button) { button.disabled = false; button.textContent = gameT("rest.b38a3002bd88"); }
  }
}

function forgeRarityBadge(rarity) {
  return String(rarity || "COMMON").toLowerCase();
}

function forgeSuccessRateClass(rate) {
  return rate >= 70 ? "text-green-400" : rate >= 40 ? "text-yellow-400" : "text-red-400";
}

function forgeToggleSupport(type) {
  const id = type === "success-boost" ? "forge-success-boost" : "forge-protection";
  const toggle = document.getElementById(id);
  if (!toggle || toggle.disabled) return;
  const active = toggle.dataset.active !== "true";
  toggle.dataset.active = String(active);
  forgeSetSupportPreference(type === "success-boost" ? "successBoost" : "protection", active);
  toggle.textContent = active ? "ON" : "OFF";
  toggle.setAttribute("aria-checked", String(active));
  toggle.classList.toggle("is-active", active);
  if (type === "success-boost") forgeUpdateRefineChance();
}

function forgeUpdateRefineChance(baseRate) {
  const boost = document.getElementById("forge-success-boost");
  const rateElement = document.getElementById("forge-success-rate");
  const base = Number(baseRate ?? rateElement?.dataset.baseRate ?? 0);
  const rate = Math.min(100, base + (boost?.dataset.active === "true" ? 10 : 0));
  const buttonRate = document.getElementById("forge-refine-button-rate");
  if (rateElement) {
    rateElement.textContent = `${rate}%`;
    rateElement.className = `font-bold ${forgeSuccessRateClass(rate)}`;
  }
  if (buttonRate) buttonRate.textContent = `${rate}%`;
}

function forgeFindItemCount(code) {
  return forgeInventory.filter(item => item.quantity > 0 && (item.itemDefinition?.code === code || item.itemType === code))
    .reduce((sum, item) => sum + Number(item.quantity || 0), 0);
}

function forgeRenderAutoSummary() {
  const stats = forgeAutoSessionStats || { attempts: 0, bits: 0, stones: 0, boosts: 0, protections: 0 };
  return `<div class="card-sm mb-3 border-cyan-900/50 bg-cyan-950/10"><p class="text-xs text-cyan-300 font-semibold mb-2">${escapeHtml(gameT("rest.92978e028dfd"))}</p><div class="grid grid-cols-2 gap-y-1 text-xs text-slate-400"><span>${escapeHtml(gameT("rest.b717dbcf983b"))}</span><strong id="forge-summary-attempts" class="text-slate-200 text-right">${stats.attempts}</strong><span>${escapeHtml(gameT("rest.9b4f0f6062b0"))}</span><strong id="forge-summary-bits" class="text-yellow-300 text-right">${Number(stats.bits).toLocaleString(getGameLocale())}</strong><span>${escapeHtml(gameT("rest.f94997417138"))}</span><strong id="forge-summary-stones" class="text-purple-300 text-right">${stats.stones}</strong><span>${escapeHtml(gameT("rest.8937abeac0a1"))}</span><strong id="forge-summary-boosts" class="text-cyan-300 text-right">${stats.boosts}</strong><span>${escapeHtml(gameT("rest.196b7c2edbeb"))}</span><strong id="forge-summary-protections" class="text-emerald-300 text-right">${stats.protections}</strong></div></div>`;
}

function forgeUpdateAutoSummary() {
  const stats = forgeAutoSessionStats;
  if (!stats) return;
  const values = { "forge-summary-attempts": stats.attempts, "forge-summary-bits": Number(stats.bits).toLocaleString(getGameLocale()), "forge-summary-stones": stats.stones, "forge-summary-boosts": stats.boosts, "forge-summary-protections": stats.protections };
  Object.entries(values).forEach(([id, value]) => { const element = document.getElementById(id); if (element) element.textContent = value; });
}

function forgeToggleBreakRisk() {
  const toggle = document.getElementById("forge-break-risk-toggle");
  if (!toggle || toggle.disabled) return;
  const active = toggle.dataset.active !== "true";
  toggle.dataset.active = String(active);
  toggle.textContent = active ? "ON" : "OFF";
  toggle.setAttribute("aria-checked", String(active));
  toggle.classList.toggle("is-active", active);
}

function forgeToggleAuto(equipmentId, canRefine) {
  const toggle = document.getElementById("forge-auto-toggle");
  if (!toggle) return;
  const active = toggle.dataset.active !== "true";
  if (active && !canRefine) {
    showToast(gameT("rest.0fdef140c5b9"), "error");
    return;
  }
  toggle.dataset.active = String(active);
  toggle.textContent = active ? "ON" : "OFF";
  toggle.setAttribute("aria-checked", String(active));
  toggle.classList.toggle("is-active", active);
  if (active) {
    forgeAutoEquipmentId = equipmentId;
    forgeAutoAttempts = 0;
    forgeAutoSessionStats = { equipmentId, attempts: 0, bits: 0, stones: 0, boosts: 0, protections: 0 };
    const button = document.getElementById("forge-refine-btn");
    if (button) { button.disabled = true; button.textContent = gameT("rest.09d83b4c2691"); }
    forgeAutoStep();
  } else {
    forgeStopAutoRefine();
  }
}

function forgeStopAutoRefine() {
  forgeAutoEquipmentId = null;
  forgeAutoAttempts = 0;
  if (forgeAutoTimer) {
    clearTimeout(forgeAutoTimer);
    forgeAutoTimer = null;
  }
  const toggle = document.getElementById("forge-auto-toggle");
  if (toggle) {
    toggle.dataset.active = "false";
    toggle.textContent = "OFF";
    toggle.setAttribute("aria-checked", "false");
    toggle.classList.remove("is-active");
  }
  const button = document.getElementById("forge-refine-btn");
  if (button) button.disabled = false;
}

async function forgeAutoStep() {
  const equipmentId = forgeAutoEquipmentId;
  if (!equipmentId || !document.getElementById("forge-refine-btn")) return;
  if (forgeAutoAttempts >= 50) {
    forgeStopAutoRefine();
    showToast(gameT("rest.d56988a7e29f"), "error");
    return;
  }
  try {
    const preview = await apiGet(`/equipment/${equipmentId}/refine-preview`);
    if (preview.currentRefinementLevel >= preview.nextRefinementLevel || !preview.canRefine) {
      forgeStopAutoRefine();
      const maxed = preview.currentRefinementLevel >= preview.nextRefinementLevel;
      showToast(maxed ? gameT("rest.c3cb1f1a0ee3") : gameT("rest.92dabe3049b4"), "error");
      if (maxed) {
        await renderForgePage();
      } else {
        forgeInventory = await apiGet("/inventory").catch(() => forgeInventory);
        document.getElementById("forge-refine-overlay")?.remove();
        await forgeShowRefine(equipmentId);
      }
      return;
    }
    if (preview.breakChance > 0 && document.getElementById("forge-break-risk-toggle")?.dataset.active !== "true") {
      forgeStopAutoRefine();
      showToast(gameT("rest.8610240d4b09"), "error");
      forgeInventory = await apiGet("/inventory").catch(() => forgeInventory);
      document.getElementById("forge-refine-overlay")?.remove();
      await forgeShowRefine(equipmentId);
      return;
    }
    const boostUsed = document.getElementById("forge-success-boost")?.dataset.active === "true";
    const protectionSelected = document.getElementById("forge-protection")?.dataset.active === "true";
    const result = await apiPost("/equipment/refine", {
      equipmentId,
      successBoostItemCode: boostUsed ? "REFINEMENT_SUCCESS_BOOST" : null,
      protectionItemCode: protectionSelected ? "REFINEMENT_PROTECTION" : null
    });
    if (forgeAutoEquipmentId !== equipmentId) return;
    forgeAutoAttempts += 1;
    forgeAutoSessionStats.attempts += 1;
    forgeAutoSessionStats.bits += Number(preview.costBits || 0);
    forgeAutoSessionStats.stones += Number(preview.costStones || 0);
    if (boostUsed) forgeAutoSessionStats.boosts += 1;
    if (result.protectionConsumed) forgeAutoSessionStats.protections += 1;
    forgeUpdateAutoSummary();
    if (result.equipmentDestroyed) {
      forgeStopAutoRefine();
      document.getElementById("forge-refine-overlay")?.remove();
      showToast(result.message || gameT("rest.393b9e30614b"), "error");
      await renderForgePage();
      return;
    }
    const button = document.getElementById("forge-refine-btn");
    if (button) button.textContent = gameT("rest.474a04640426", {v0:(result.newRefinementLevel)});
    if (result.newRefinementLevel >= 11) {
      forgeStopAutoRefine();
      document.getElementById("forge-refine-overlay")?.remove();
      showToast(result.message || gameT("rest.c3cb1f1a0ee3"));
      await renderForgePage();
      return;
    }
    forgeAutoTimer = setTimeout(forgeAutoStep, 350);
  } catch (err) {
    forgeStopAutoRefine();
    showToast(err.message, "error");
  }
}
