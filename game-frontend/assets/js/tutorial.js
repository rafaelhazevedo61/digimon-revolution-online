// Tutorial inicial — card "Primeiros Passos" no dashboard.
// As etapas são concluídas automaticamente pelos fluxos do jogo, mas suas
// recompensas ficam pendentes até o jogador resgatá-las manualmente.

const TUTORIAL_STEP_ROUTE = {
  SELECT_DIGITAMA: "starter",
  HATCH_DIGIMON: "starter",
  COMPLETE_MISSION: "missions",
  BUY_SHOP: "shop",
  EQUIP_ITEM: "inventory",
  EVOLVE_DIGIMON: "evolution"
};

const TUTORIAL_STEP_ICON = {
  SELECT_DIGITAMA: "🥚",
  HATCH_DIGIMON: "🐣",
  COMPLETE_MISSION: "🗺️",
  BUY_SHOP: "🛒",
  EQUIP_ITEM: "⚔️",
  EVOLVE_DIGIMON: "⚡"
};

async function loadTutorialCard() {
  const container = document.getElementById("tutorial-card");
  if (!container) return;

  let data;
  try {
    data = await apiGet("/tutorial");
  } catch (err) {
    return;
  }

  if (!data || data.finished) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = renderTutorialCard(data);
}

function renderTutorialCard(data) {
  const percent = data.totalSteps > 0
    ? Math.round((data.completedSteps / data.totalSteps) * 100)
    : 0;
  const collapsed = tutorialCardIsCollapsed();

  const nextStep = data.steps.find(s => !s.completed);
  const rows = data.steps
    .map(s => renderTutorialStep(s, nextStep && s.step === nextStep.step))
    .join("");

  const finishSection = data.canFinish
    ? `
      <div class="mt-3 pt-3 border-t border-slate-700">
        <p class="text-xs text-green-300 mb-2">${escapeHtml(gameT("rest.2666cbefc074"))}</p>
        <button class="btn-primary w-full" onclick="tutorialFinish()">${escapeHtml(gameT("rest.7b5bcdc3414d"))}</button>
      </div>
    `
    : data.allCompleted && data.pendingRewards > 0
      ? `<p class="text-xs text-yellow-400 mt-3 pt-3 border-t border-slate-700">${escapeHtml(gameT("rest.bbe329e81e8a"))}</p>`
      : "";

  return `
    <div class="card mb-4 border-cyan-800">
      <div class="flex items-center justify-between gap-3">
        <h3 class="text-sm font-bold text-cyan-300">${escapeHtml(gameT("rest.aa7d63a95062"))}</h3>
        <button
          type="button"
          class="btn-sm border border-cyan-700 text-cyan-300 hover:bg-cyan-950/50 shrink-0"
          data-tutorial-toggle
          aria-controls="tutorial-card-content"
          aria-expanded="${!collapsed}"
          aria-label="${collapsed ? gameT("rest.fad11e3f2117") : gameT("rest.f55c7726b5a7")}"
          onclick="toggleTutorialCard()"
        >${collapsed ? gameT("rest.772b8c9139d8") : gameT("rest.2243a3825314")}</button>
      </div>
      <div id="tutorial-card-content" data-tutorial-content class="${collapsed ? "hidden" : "mt-3"}">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs text-slate-400">${escapeHtml(gameT("rest.4f236f14c2be"))}</span>
          <span class="text-xs text-slate-400">${data.completedSteps}/${data.totalSteps}</span>
        </div>
        <div class="xp-bar mb-3">
          <div class="xp-bar-fill" style="width:${percent}%"></div>
        </div>
        <div class="flex flex-col gap-2">
          ${rows}
        </div>
        ${finishSection}
        <div class="mt-3 pt-3 border-t border-slate-700"><p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.bda8a1c15f0c"))}</p><button type="button" class="btn-secondary w-full" onclick="navigateTo('trainer-guide')">${escapeHtml(gameT("rest.373a5fba8c75"))}</button></div>
      </div>
    </div>
  `;
}

function tutorialCardIsCollapsed() {
  try {
    return window.localStorage.getItem("dro.tutorial.card.collapsed") === "true";
  } catch (err) {
    return false;
  }
}

function tutorialCardSetCollapsed(collapsed) {
  try {
    window.localStorage.setItem("dro.tutorial.card.collapsed", String(collapsed));
  } catch (err) {
    // A preferência visual não deve impedir o uso do tutorial.
  }
}

function toggleTutorialCard() {
  const content = document.querySelector("[data-tutorial-content]");
  const toggle = document.querySelector("[data-tutorial-toggle]");
  if (!content || !toggle) return;

  const collapsed = content.classList.toggle("hidden");
  content.classList.toggle("mt-3", !collapsed);
  toggle.setAttribute("aria-expanded", String(!collapsed));
  toggle.setAttribute("aria-label", collapsed ? gameT("rest.fad11e3f2117") : gameT("rest.f55c7726b5a7"));
  toggle.textContent = collapsed ? gameT("rest.772b8c9139d8") : gameT("rest.2243a3825314");
  tutorialCardSetCollapsed(collapsed);
}

function renderTutorialStep(step, isNext) {
  const route = TUTORIAL_STEP_ROUTE[step.step] || "dashboard";
  const icon = TUTORIAL_STEP_ICON[step.step] || "•";
  const hasReward = tutorialStepHasReward(step);
  const reward = tutorialRewardLabel(step);
  const completed = !!step.completed;
  const claimed = !hasReward || !!step.rewardClaimed;

  const stateIcon = !completed
    ? `<span class="text-slate-600 text-lg" aria-label="${escapeAttr(gameT("rest.87d9a87d27fa"))}">○</span>`
    : claimed
      ? `<span class="text-green-400 text-lg" aria-label="${escapeAttr(gameT("rest.2ef8d71001de"))}">✓</span>`
      : `<span class="text-yellow-400 text-lg" aria-label="${escapeAttr(gameT("rest.361cedbf8dd0"))}">🎁</span>`;

  const clickable = completed ? "" : `onclick="navigateTo('${route}')" style="cursor:pointer"`;
  const highlight = isNext
    ? "border border-cyan-600 bg-slate-800"
    : completed && !claimed
      ? "border border-yellow-700/60 bg-slate-800/70"
      : "bg-slate-900/40";
  const titleClass = completed && claimed
    ? "text-slate-500 line-through"
    : completed
      ? "text-yellow-100"
      : "text-slate-200";

  const rewardAction = !completed
    ? ""
    : !claimed
      ? `<button class="btn-sm btn-primary shrink-0" onclick="tutorialClaimReward(event, '${escapeHtml(step.step)}')">${escapeHtml(gameT("play.resgatar"))}</button>`
      : hasReward
        ? `<span class="text-xs text-green-400 shrink-0">${escapeHtml(gameT("rest.cdc13a06587b"))}</span>`
        : "";

  return `
    <div class="flex items-start gap-3 px-2 py-2 rounded-lg ${highlight}" ${clickable}>
      <span class="shrink-0 mt-0.5">${stateIcon}</span>
      <div class="text-xl shrink-0">${icon}</div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-bold leading-snug break-words ${titleClass}">${escapeHtml(gameContentField(step, "title"))}</p>
        ${!completed || !claimed ? `<p class="text-xs text-slate-400 leading-snug whitespace-normal break-words">${escapeHtml(gameContentField(step, "description"))}</p>` : ""}
        ${!completed && reward ? `<p class="text-xs text-yellow-500 mt-0.5 leading-snug whitespace-normal break-words">${escapeHtml(gameT("rest.7a6d21929635", {v0:(reward)}))}</p>` : ""}
        ${completed && !claimed && reward ? `<p class="text-xs text-yellow-400 mt-0.5 leading-snug whitespace-normal break-words">${escapeHtml(gameT("rest.ba458ba09f9e", {v0:(reward)}))}</p>` : ""}
      </div>
      ${rewardAction}
      ${!completed && isNext ? `<span class="text-cyan-400 text-lg shrink-0 mt-0.5">›</span>` : ""}
    </div>
  `;
}

function tutorialStepHasReward(step) {
  return Number(step.rewardBits || 0) > 0
    || (!!step.rewardItem && Number(step.rewardItemQuantity || 0) > 0);
}

async function tutorialClaimReward(event, stepName) {
  if (event) event.stopPropagation();
  const button = event && event.currentTarget;
  if (button) {
    button.disabled = true;
    button.textContent = gameT("rest.e591f49e96f2");
  }

  try {
    const data = await apiPost(`/tutorial/steps/${encodeURIComponent(stepName)}/claim`);
    showToast(gameT("rest.f8db8f1870fb"));
    const container = document.getElementById("tutorial-card");
    if (container) container.innerHTML = data && !data.finished ? renderTutorialCard(data) : "";
  } catch (err) {
    showToast(err.message, "error");
    if (button) {
      button.disabled = false;
      button.textContent = gameT("play.resgatar");
    }
  }
}

async function tutorialFinish() {
  if (!(await showConfirm(gameT("rest.1a97f50a4ec6"), { title: gameT("rest.9e4f51b7e234"), confirmText: gameT("rest.e9de3306bf15") }))) {
    return;
  }

  try {
    await apiPost("/tutorial/finish");
    showToast(gameT("rest.9b60073a55d6"));
    await loadTutorialCard();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function tutorialRewardLabel(step) {
  const parts = [];
  if (step.rewardBits > 0) parts.push(gameT("rest.030abd1ae229", {v0:(step.rewardBits)}));
  if (step.rewardItem && step.rewardItemQuantity > 0) {
    const itemName = gameServerText(step.rewardItemName) || gameT("rest.ecdda59aea5e");
    parts.push(gameT("rest.61174b4bd10b", {v0:(step.rewardItemQuantity),v1:(itemName)}));
  }
  return parts.join(" + ");
}
