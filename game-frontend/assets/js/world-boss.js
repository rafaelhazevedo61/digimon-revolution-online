async function renderWorldBossPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container world-boss-page">
      <header class="world-boss-page-header">
        <button class="world-boss-back" onclick="navigateTo('more')">← <span>${escapeHtml(gameT("rest.bdeef65811d3"))}</span></button>
        <div class="world-boss-kicker"><span class="world-boss-kicker-dot"></span> ${escapeHtml(gameT("rest.6c536afa846c"))}</div>
        <div class="world-boss-heading-row">
          <div>
            <h2 class="world-boss-page-title">${escapeHtml(gameT("nav.world-boss"))}</h2>
            <p class="world-boss-page-subtitle">${escapeHtml(gameT("rest.0bb7e154b3b7"))}</p>
          </div>
          <div class="world-boss-header-mark" aria-hidden="true">⚔</div>
        </div>
      </header>

      <div id="world-boss-content">
        <div class="world-boss-loading" aria-label="${escapeAttr(gameT("rest.fb5b8c5b8b3a"))}">
          <div class="world-boss-loading-hero"></div>
          <div class="world-boss-loading-line world-boss-loading-line-wide"></div>
          <div class="world-boss-loading-line"></div>
        </div>
      </div>
    </div>
  `;

  await loadWorldBoss();
}

async function loadWorldBoss() {
  const container = document.getElementById("world-boss-content");
  if (!container) return;

  try {
    const boss = await apiGet("/world-boss/me");
    const bossCode = String(boss.bossCode || "").toUpperCase();
    const chestBossCode = bossCode.replace(/^WORLD_BOSS_/, "");
    boss.rewardPreviews = await Promise.all([
      loadChestLootPreview(`CHEST_BOSS_WORLD_${chestBossCode}_ATTEMPT`),
      loadChestLootPreview(`CHEST_BOSS_WORLD_${chestBossCode}_TOP_DAMAGE`),
      loadChestLootPreview(`CHEST_BOSS_WORLD_${chestBossCode}_FINAL_BLOW`)
    ]);
    renderWorldBossContent(boss);
  } catch (err) {
    container.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

let worldBossCooldownTimer = null;

function renderWorldBossContent(boss) {
  const container = document.getElementById("world-boss-content");
  if (!container) return;

  clearWorldBossCooldownTimer();
  const percent = boss.maxHp > 0
    ? Math.min(100, Math.round((boss.remainingHp / boss.maxHp) * 100))
    : 100;
  const defeated = boss.status === "DEFEATED" || boss.remainingHp <= 0;
  const summary = boss.defeatSummary;
  const formatAliveDuration = (seconds) => { const total = Math.max(0, Number(seconds) || 0); const days = Math.floor(total / 86400); const hours = Math.floor((total % 86400) / 3600); const minutes = Math.floor((total % 3600) / 60); const secs = total % 60; return gameT("rest.84c390f226a7", {v0:(days),v1:(hours),v2:(minutes),v3:(secs)}); };
  const formatBossDateTime = (value) => { if (!value) return gameT("rest.0cd27ebeee66"); const date = new Date(value); return `${date.toLocaleDateString(getGameLocale())} - ${date.toLocaleTimeString(getGameLocale(), { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`; };
  const defeatSummaryHtml = defeated && summary ? `<div class="mt-3 rounded-lg border border-green-800/70 bg-green-950/20 p-3 text-xs"><p class="font-bold text-green-300 mb-2">${escapeHtml(gameT("rest.2c14a97eaad7"))}</p><div class="grid grid-cols-2 gap-2"><div class="rounded-md bg-slate-900/60 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.b41b8900ede7"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(summary.finalBlowUsername || gameT("play.desconhecido"))}</p></div><div class="rounded-md bg-slate-900/60 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.fe9fb249c560"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(summary.topDamageUsername || gameT("play.desconhecido"))}<br><span class="text-cyan-300">${escapeHtml(gameT("rest.1dfc05479f5f", {v5:(Number(summary.topDamage || 0).toLocaleString(getGameLocale()))}))}</span></p></div><div class="rounded-md bg-slate-900/60 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.d575b2c63f68"))}</p><p class="mt-1 font-semibold text-white">${Number(summary.totalAttacks || 0).toLocaleString(getGameLocale())}</p></div><div class="rounded-md bg-slate-900/60 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.cf83a12f6571"))}</p><p class="mt-1 font-semibold text-white">${formatAliveDuration(summary.aliveDurationSeconds)}</p></div><div class="col-span-2 rounded-md bg-slate-900/60 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.1eccb226912b"))}</p><p class="mt-1 font-semibold text-amber-300">${formatBossDateTime(summary.nextCycleAt)}</p></div></div></div>` : "";
  const rewardPreviewHtml = modeLootPreviewMarkup(boss.rewardPreviews, gameT("rest.5f5a7b2e745b"));
  const cooldownMinutes = Number.isFinite(Number(boss.attackCooldownMinutes)) && Number(boss.attackCooldownMinutes) > 0
    ? Number(boss.attackCooldownMinutes)
    : 5;
  const cooldownEnabled = boss.cooldownEnabled !== false;
  const nextAttackAt = boss.nextAttackAvailableAt ? Date.parse(boss.nextAttackAvailableAt) : NaN;
  const cooldownActive = cooldownEnabled
    && !defeated
    && Number.isFinite(nextAttackAt)
    && nextAttackAt > Date.now();
  const cooldownInfoHtml = cooldownEnabled
    ? `<p class="world-boss-cooldown-info">${escapeHtml(gameT("rest.61f75c9ab4fd", {v0:(cooldownMinutes.toLocaleString(getGameLocale()))}))}</p>`
    : `<p class="world-boss-cooldown-info world-boss-cooldown-info-safe">${escapeHtml(gameT("rest.fa2506d0ba38"))}</p>`;
  const attackButtonHtml = !defeated
    ? `${cooldownInfoHtml}<button id="world-boss-attack-button" class="btn-primary world-boss-attack-button" onclick="attackWorldBoss()"${cooldownActive ? " disabled" : ""}>${cooldownActive ? "Próximo ataque em <span id=\"world-boss-countdown\">--:--</span>" : gameT("rest.2741fea70928")}</button>`
    : "";

  let rankingHtml = "";
  if (boss.ranking && boss.ranking.length > 0) {
    const rankColor = (index) => {
      if (index === 0) return "text-yellow-400";
      if (index === 1) return "text-slate-300";
      if (index === 2) return "text-amber-600";
      return "text-slate-400";
    };
    rankingHtml = `
      <section class="world-boss-panel world-boss-ranking-panel">
        <div class="world-boss-panel-heading"><div><p class="world-boss-panel-kicker">${escapeHtml(gameT("rest.4784b8e3b712"))}</p><h3 class="world-boss-panel-title">${escapeHtml(gameT("rest.c4ea62e24b76"))}</h3></div><span class="world-boss-panel-mark">#</span></div>
        <div class="world-boss-ranking-list">
          ${boss.ranking.map((entry, i) => `
            <div class="world-boss-ranking-row">
              <div class="world-boss-ranking-player"><span class="world-boss-ranking-position ${rankColor(i)}">${entry.position}.</span><span>${escapeHtml(entry.username)}</span></div>
              <span class="world-boss-ranking-damage">${Number(entry.totalDamage || 0).toLocaleString(getGameLocale())}</span>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  } else {
    rankingHtml = `
      <section class="world-boss-panel world-boss-ranking-panel world-boss-empty-panel">
        <div class="world-boss-panel-heading"><div><p class="world-boss-panel-kicker">${escapeHtml(gameT("rest.4784b8e3b712"))}</p><h3 class="world-boss-panel-title">${escapeHtml(gameT("rest.c4ea62e24b76"))}</h3></div><span class="world-boss-panel-mark">#</span></div>
        <p class="world-boss-empty-copy">${escapeHtml(gameT("rest.ff8d93d1ad72"))}</p>
      </section>
    `;
  }

  let attacksHtml = "";
  if (boss.recentAttacks && boss.recentAttacks.length > 0) {
    attacksHtml = `
      <section class="world-boss-panel world-boss-attacks-panel">
        <div class="world-boss-panel-heading"><div><p class="world-boss-panel-kicker">${escapeHtml(gameT("rest.0b7b175b2af9"))}</p><h3 class="world-boss-panel-title">${escapeHtml(gameT("rest.e76d96077f0a"))}</h3></div><span class="world-boss-panel-mark">↯</span></div>
        <div class="world-boss-attacks-list">
          ${boss.recentAttacks.map(a => `
            <div class="world-boss-attack-row"><span>${escapeHtml(a.username)}</span><span class="world-boss-attack-damage">${Number(a.damage || 0).toLocaleString(getGameLocale())}</span></div>
          `).join("")}
        </div>
      </section>
    `;
  }

  const remainingHp = Number(boss.remainingHp || 0).toLocaleString(getGameLocale());
  const maxHp = Number(boss.maxHp || 0).toLocaleString(getGameLocale());
  const myDamage = Number(boss.myTotalDamage || 0).toLocaleString(getGameLocale());
  const statusLabel = defeated ? gameT("rest.4fc108af22c8") : gameT("rest.60feefe5625f");
  const statusClass = defeated ? "world-boss-status-defeated" : "world-boss-status-active";

  container.innerHTML = `
    <section class="world-boss-combat-card ${defeated ? "is-defeated" : ""}">
      <div class="world-boss-combat-topline">
        <span class="world-boss-live-badge ${statusClass}"><span class="world-boss-live-dot"></span>${statusLabel}</span>
        <span class="world-boss-cycle-label">${escapeHtml(gameT("cycle.ciclo.atual"))}</span>
      </div>
      <div class="world-boss-identity">
        <div class="world-boss-portrait">
          <div class="world-boss-portrait-ring"></div>
          ${boss.bossImageUrl ? `<img src="${escapeHtml(boss.bossImageUrl)}" class="world-boss-portrait-image" alt="${escapeHtml(boss.bossName || gameT("nav.world-boss"))}" onerror="this.style.display='none'; this.parentElement.classList.add('has-fallback')">` : ""}
          <span class="world-boss-portrait-fallback" aria-hidden="true">👾</span>
        </div>
        <div class="world-boss-identity-copy">
          <p class="world-boss-identity-eyebrow">${escapeHtml(gameT("rest.7e0ea1daf920"))}</p>
          <h3 class="world-boss-name">${escapeHtml(boss.bossName)}</h3>
          <p class="world-boss-identity-description">${escapeHtml(gameT("rest.c4087c26dfff"))}</p>
        </div>
      </div>

      <div class="world-boss-hp-block">
        <div class="world-boss-hp-heading"><span>${escapeHtml(gameT("rest.afd445f18fd7"))}</span><strong>${remainingHp} <small>${escapeHtml(gameT("rest.10371cb4352f", {v10:(maxHp)}))}</small></strong></div>
        <div class="world-boss-hp-track" role="progressbar" aria-label="${escapeAttr(gameT("rest.55867c55984f"))}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="world-boss-hp-fill ${defeated ? "is-defeated" : ""}" style="width:${percent}%"></div>
        </div>
        <div class="world-boss-hp-foot"><span>${escapeHtml(gameT("rest.41f70ac476d7", {v15:(percent)}))}</span><span>${defeated ? gameT("rest.e7805e6d06cd") : gameT("rest.6ee073561fcd")}</span></div>
      </div>

      <div class="world-boss-stat-grid">
        <div class="world-boss-stat-card"><span class="world-boss-stat-icon">✦</span><div><span class="world-boss-stat-label">${escapeHtml(gameT("rest.43772e222b3c"))}</span><strong>${myDamage}</strong></div></div>
        <div class="world-boss-stat-card"><span class="world-boss-stat-icon world-boss-stat-icon-muted">◎</span><div><span class="world-boss-stat-label">${escapeHtml(gameT("rest.fc0d4994d379"))}</span><strong>${boss.ranking && boss.ranking.length ? gameT("rest.ebb40d77b61c") : gameT("rest.f6455193ea8c")}</strong></div></div>
      </div>

      ${attackButtonHtml}
      ${defeated ? `<p class="world-boss-defeated-message">${escapeHtml(gameT("rest.e9986596e624"))}</p>${defeatSummaryHtml}` : ""}
    </section>

    <div class="world-boss-secondary-grid">
      ${rankingHtml}
      ${attacksHtml}
    </div>
    ${rewardPreviewHtml}
  `;

  if (cooldownActive) {
    startWorldBossCooldownCountdown(nextAttackAt);
  }
}

function clearWorldBossCooldownTimer() {
  if (worldBossCooldownTimer !== null) {
    clearInterval(worldBossCooldownTimer);
    worldBossCooldownTimer = null;
  }
}

function formatWorldBossCountdown(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startWorldBossCooldownCountdown(nextAttackAt) {
  clearWorldBossCooldownTimer();
  const button = document.getElementById("world-boss-attack-button");
  const countdown = document.getElementById("world-boss-countdown");
  if (!button || !countdown || !Number.isFinite(nextAttackAt)) return;

  const tick = () => {
    const remainingSeconds = Math.max(0, Math.ceil((nextAttackAt - Date.now()) / 1000));
    if (remainingSeconds === 0) {
      clearWorldBossCooldownTimer();
      loadWorldBoss();
      return;
    }
    countdown.textContent = formatWorldBossCountdown(remainingSeconds);
  };

  tick();
  worldBossCooldownTimer = setInterval(tick, 1000);
}

async function attackWorldBoss() {
  const btn = document.querySelector('#world-boss-attack-button');
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("rest.37768c906797");
  }

  try {
    const requestId = createWorldBossRequestId();
    const result = await apiPost("/world-boss/attack", null, {
      "Idempotency-Key": requestId
    });
    showWorldBossAttackModal(result);
    await loadWorldBoss();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("rest.2741fea70928");
    }
  }
}

function createWorldBossRequestId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `world-boss-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatBossDateTime(value) { if (!value) return gameT("rest.0cd27ebeee66"); const date = new Date(value); return `${date.toLocaleDateString(getGameLocale())} - ${date.toLocaleTimeString(getGameLocale(), { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`; }

function showWorldBossAttackModal(result) {
  const existing = document.getElementById("world-boss-attack-modal");
  if (existing) existing.remove();

  const rewardMeta = {
    ATTEMPT: { label: gameT("rest.d5b3c81fdb7a"), tone: "text-cyan-300" },
    TOP_DAMAGE: { label: gameT("rest.278f57617433"), tone: "text-amber-300" },
    FINAL_BLOW: { label: gameT("rest.9bbe8d9f77b5"), tone: "text-rose-300" }
  };
  const rewards = Array.isArray(result.rewards) ? result.rewards : [];
  const rewardRows = rewards.map((reward, index) => {
    const meta = rewardMeta[reward.rewardType] || { label: gameT("rest.224490847dc0"), tone: "text-amber-300" };
    return `
      <div class="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-800/70 p-3">
        <div class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-slate-300">${index + 1}</div>
        <div class="min-w-0 flex-1">
          <p class="text-[11px] font-semibold uppercase tracking-wide ${meta.tone}">${meta.label}</p>
          <p class="mt-1 break-words text-sm font-bold leading-snug text-white">${escapeHtml(gameContentField(reward, "chestName") || gameT("play.bau"))}</p>
        </div>
      </div>
    `;
  }).join("");
  const rewardSectionHtml = rewards.length > 0 ? `
    <section class="mt-4 border-t border-slate-700 pt-4" aria-label="${escapeAttr(gameT("rest.c6e75dac52bb"))}">
      <div class="mb-2 flex items-center justify-between gap-2">
        <p class="text-sm font-bold text-amber-300">${escapeHtml(gameT("rest.c6e75dac52bb"))}</p>
        <span class="text-[11px] text-slate-500">${rewards.length} ${rewards.length === 1 ? "recompensa" : "recompensas"}</span>
      </div>
      <div class="space-y-2">${rewardRows}</div>
    </section>
  ` : "";
  const defeatSummary = result.defeatSummary;
  const defeatSummaryHtml = result.defeated && defeatSummary ? `<div class="mt-3 rounded-lg border border-green-800/70 bg-green-950/20 p-3 text-xs"><p class="font-bold text-green-300 mb-2">${escapeHtml(gameT("rest.2c14a97eaad7"))}</p><div class="grid grid-cols-2 gap-2"><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.b41b8900ede7"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(defeatSummary.finalBlowUsername || gameT("play.desconhecido"))}</p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.fe9fb249c560"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(defeatSummary.topDamageUsername || gameT("play.desconhecido"))}<br><span class="text-cyan-300">${escapeHtml(gameT("rest.1dfc05479f5f", {v5:(Number(defeatSummary.topDamage || 0).toLocaleString(getGameLocale()))}))}</span></p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.d575b2c63f68"))}</p><p class="mt-1 font-semibold text-white">${Number(defeatSummary.totalAttacks || 0).toLocaleString(getGameLocale())}</p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.cf83a12f6571"))}</p><p class="mt-1 font-semibold text-white">${formatAliveDuration(defeatSummary.aliveDurationSeconds)}</p></div><div class="col-span-2 rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.1eccb226912b"))}</p><p class="mt-1 font-semibold text-amber-300">${formatBossDateTime(defeatSummary.nextCycleAt)}</p></div></div></div>` : "";
  const defeatBonusHtml = result.defeated ? `
    <div class="mt-4 rounded-lg border border-green-800/70 bg-green-950/30 p-3">
      <p class="text-sm font-bold text-green-300">${escapeHtml(gameT("rest.7411abb871c0"))}</p>
      <p class="mt-1 text-xs leading-relaxed text-green-200">${escapeHtml(gameT("rest.ea6e765cabe1"))} <strong>${escapeHtml(gameT("rest.7a1ad1d71f42", {v2:(result.defeatedRewardXp.toLocaleString())}))}</strong> ${escapeHtml(gameT("rest.58e6b3a414a1"))} <strong>${escapeHtml(gameT("rest.2260e1a194eb", {v4:(result.defeatedRewardBits.toLocaleString())}))}</strong>.</p>
    </div>
  ` : "";

  const overlay = document.createElement("div");
  overlay.id = "world-boss-attack-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70";
  overlay.innerHTML = `
    <div role="dialog" aria-modal="true" aria-labelledby="world-boss-result-title" class="bg-slate-900 border border-cyan-900 rounded-xl max-w-md max-h-[90vh] w-full overflow-y-auto p-5 shadow-2xl">
      <div class="flex justify-between items-center mb-3">
        <h3 id="world-boss-result-title" class="font-bold text-lg text-cyan-400">${escapeHtml(gameT("rest.c0a4d4c1722d"))}</h3>
        <button class="text-slate-400 text-2xl" onclick="document.getElementById('world-boss-attack-modal').remove()">${escapeHtml("×")}</button>
      </div>
      <div class="text-center mb-4">
        <p class="text-3xl font-bold text-white mb-1">${result.damage.toLocaleString()}</p>
        <p class="text-xs text-slate-400">${escapeHtml(gameT("rest.05ee436f6d19"))}</p>
      </div>
      <div class="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div class="bg-slate-800 rounded-lg p-2 text-center">
          <p class="font-bold text-cyan-400">+${result.xpGained.toLocaleString()}</p>
          <p class="text-xs text-slate-400">${escapeHtml("XP")}</p>
        </div>
        <div class="bg-slate-800 rounded-lg p-2 text-center">
          <p class="font-bold text-yellow-400">+${result.bitsGained.toLocaleString()}</p>
          <p class="text-xs text-slate-400">${escapeHtml("Bits")}</p>
        </div>
      </div>
      ${defeatBonusHtml}
      ${defeatSummaryHtml}
      ${rewardSectionHtml}
      <section class="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800 pt-3" aria-label="${escapeAttr(gameT("rest.bd08b9b406ff"))}">
        <div class="rounded-lg bg-slate-800/60 p-2 text-center">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.aaee88b32af8"))}</p>
          <p class="mt-1 text-sm font-bold text-slate-200">${result.winChance}%</p>
        </div>
        <div class="rounded-lg bg-slate-800/60 p-2 text-center">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.60610fe73e7b"))}</p>
          <p class="mt-1 break-words text-sm font-bold text-slate-200">${result.remainingHp.toLocaleString()} / ${result.maxHp.toLocaleString()}</p>
        </div>
      </section>
      <button class="btn-primary w-full" onclick="document.getElementById('world-boss-attack-modal').remove()">${escapeHtml(gameT("play.fechar"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
}
