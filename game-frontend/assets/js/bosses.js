const BOSS_TYPE_INFO = {
  NORMAL: { get label(){return "Normal";}, color: "bg-slate-700 text-slate-200", get desc(){return gameT("rest.13a648717d5d");} },
  DAILY: { get label(){return gameT("rest.8006028d66bd");}, color: "bg-blue-700 text-blue-100", get desc(){return gameT("rest.14917fdce1f9");} },
  WEEKLY: { get label(){return gameT("rest.5fc5fa13bb7d");}, color: "bg-purple-700 text-purple-100", get desc(){return gameT("rest.d81e1bbdc1cd");} },
  MONTHLY: { get label(){return gameT("rest.6cb71f655e29");}, color: "bg-yellow-700 text-yellow-100", get desc(){return gameT("rest.db50ef9bae0b");} }
};

const BOSS_STAGE_TABS = [
  { key: "ROOKIE", get label(){return "Rookie";}, color: "bg-green-700 text-green-100" },
  { key: "CHAMPION", get label(){return "Champion";}, color: "bg-blue-700 text-blue-100" },
  { key: "ULTIMATE", get label(){return "Ultimate";}, color: "bg-purple-700 text-purple-100" },
  { key: "MEGA", get label(){return "Mega";}, color: "bg-red-700 text-red-100" }
];

const STAGE_LABELS = {
  get BABY(){return "Baby";}, get BABY_II(){return "Baby II";}, get ROOKIE(){return "Rookie";}, get CHAMPION(){return "Champion";}, get ULTIMATE(){return "Ultimate";}, get MEGA(){return "Mega";}
};

let bossesData = [];
let bossActiveStage = "ROOKIE";
let bossActiveType = "NORMAL";

async function renderBossesPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container">
      <section class="relative overflow-hidden rounded-2xl border border-red-900/60 bg-gradient-to-br from-red-950/80 via-slate-900 to-slate-950 p-5 mb-4">
        <div class="absolute -right-8 -top-10 text-[9rem] opacity-10">👹</div>
        <div class="relative">
          <div class="flex items-center justify-between gap-3 mb-3">
            <span class="badge badge-legendary">${escapeHtml(gameT("rest.7db75fa5b22b"))}</span>
            <button class="text-xs text-cyan-300 hover:text-cyan-200" onclick="navigateTo('boss-history')">${escapeHtml(gameT("rest.5da6146df598"))}</button>
          </div>
          <h2 class="text-2xl font-black tracking-tight">${escapeHtml(gameT("shortcut.bosses"))}</h2>
          <p class="text-sm text-slate-300 mt-1 max-w-sm">${escapeHtml(gameT("rest.a7d43ed18336"))}</p>
          <div class="flex gap-2 mt-4 text-[11px] text-slate-400">
            <span id="boss-total-count" class="rounded-lg bg-black/20 px-2 py-1">${escapeHtml(gameT("rest.5a08eb64df05"))}</span>
            <span class="rounded-lg bg-black/20 px-2 py-1">${escapeHtml(gameT("rest.ee932644b3e0"))}</span>
          </div>
        </div>
      </section>
      <div class="card mb-3">
        <p class="text-[10px] uppercase tracking-wider text-slate-500 mb-2">${escapeHtml(gameT("rest.09061469f4f8"))}</p>
        <div class="grid grid-cols-4 gap-1.5" id="boss-stage-tabs"></div>
      </div>
      <div class="flex items-center justify-between gap-3 mb-2">
        <div><h3 class="font-bold">${escapeHtml(gameT("rest.56d4a8915625"))}</h3><p class="text-xs text-slate-500">${escapeHtml(gameT("rest.d7a2a947e713"))}</p></div>
        <span id="boss-visible-count" class="text-xs text-slate-500"></span>
      </div>
      <div class="flex items-center gap-2 mb-3 text-[10px] text-slate-500"><span class="inline-block w-2 h-2 rounded-full bg-green-400"></span> ${escapeHtml(gameT("rest.cb8647089636"))} <span class="text-slate-700">•</span> ${escapeHtml(gameT("rest.2643b3f8b62a"))}</div>
      <div class="grid grid-cols-2 gap-1.5 mb-4" id="boss-type-tabs"></div>
      <div id="bosses-list">
        <div class="card animate-pulse mb-3"><div class="h-24"></div></div>
        <div class="card animate-pulse mb-3"><div class="h-24"></div></div>
      </div>
    </div>
  `;

  try {
    bossesData = await apiGet("/bosses/available");
    const totalCount = document.getElementById("boss-total-count");
    if (totalCount) totalCount.textContent = gameT("rest.512e8f669b68", {v0:(bossesData.length)});
    renderBossStageTabs();
    renderBossTypeTabs();
    renderBossList();
  } catch (err) {
    document.getElementById("bosses-list").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>
    `;
  }
}

function renderBossStageTabs() {
  const tabs = document.getElementById("boss-stage-tabs");
  tabs.innerHTML = BOSS_STAGE_TABS.map(s => {
    const active = s.key === bossActiveStage;
    const available = bossesData.some(boss => boss.requiredStage === s.key && boss.available);
    const availableCount = bossesData.filter(boss => boss.requiredStage === s.key && boss.available).length;
    return `
      <button class="relative flex-1 py-2 rounded-xl text-xs font-bold text-center transition-all border
        ${available ? "boss-stage-available" : "border-transparent"}
        ${active ? s.color : "bg-slate-800 text-slate-400 hover:bg-slate-700"}"
        onclick="bossActiveStage='${s.key}'; renderBossStageTabs(); renderBossTypeTabs(); renderBossList();">
        ${escapeHtml(s.label)}${available ? `<span class="boss-stage-availability-dot" title="${escapeAttr(gameT("rest.259a6bb8c4b9", {v0:(availableCount)}))}" aria-label="${escapeAttr(gameT("rest.def8b6dc8ca3", {v1:(availableCount)}))}">${availableCount}</span>` : ""}
      </button>
    `;
  }).join("");
}

function renderBossTypeTabs() {
  const tabs = document.getElementById("boss-type-tabs");
  const types = ["NORMAL", "DAILY", "WEEKLY", "MONTHLY"];
  tabs.innerHTML = types.map(t => {
    const info = BOSS_TYPE_INFO[t];
    const active = t === bossActiveType;
    const count = bossesData.filter(b => b.requiredStage === bossActiveStage && b.bossType === t).length;
    const availableCount = bossesData.filter(b => b.requiredStage === bossActiveStage && b.bossType === t && b.available).length;
    const available = availableCount > 0;
    return `
      <button class="relative py-2 rounded-xl text-xs font-bold text-center transition-colors border border-transparent
        ${available ? "boss-stage-available" : ""}
        ${active ? info.color : "bg-slate-800 text-slate-400 hover:bg-slate-700"}"
        onclick="bossActiveType='${t}'; renderBossTypeTabs(); renderBossList();">
        ${escapeHtml(info.label)} (${count})${available ? `<span class="boss-stage-availability-dot" title="${escapeAttr(gameT("rest.c3ea191f79e0", {v0:(availableCount)}))}" aria-label="${escapeAttr(gameT("rest.d4b52602b2b4", {v1:(availableCount)}))}">${availableCount}</span>` : ""}
      </button>
    `;
  }).join("");
  const visibleCount = document.getElementById("boss-visible-count");
  if (visibleCount) visibleCount.textContent = gameT("rest.dc83e007c134", {v0:(bossesData.filter(b => b.requiredStage === bossActiveStage && b.bossType === bossActiveType).length)});
}

function renderBossList() {
  const container = document.getElementById("bosses-list");
  const filtered = bossesData.filter(b => b.requiredStage === bossActiveStage && b.bossType === bossActiveType);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="card text-center py-8"><div class="text-4xl mb-3">🗺️</div><p class="text-sm text-slate-300 font-semibold">${escapeHtml(gameT("rest.e05076da614b"))}</p><p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("rest.84c69e0d4e0b"))}</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(boss => {
    const available = boss.available;
    const cooldown = boss.cooldownRemainingSeconds;
    const typeInfo = BOSS_TYPE_INFO[boss.bossType] || BOSS_TYPE_INFO.NORMAL;

    let statusBadge = "";
    if (!available && cooldown && cooldown > 0) {
      statusBadge = `<span class="text-xs text-orange-400">${escapeHtml(gameT("rest.b4f1b27a2098", {v0:(formatCooldown(cooldown))}))}</span>`;
    } else if (!available) {
      statusBadge = `<span class="text-xs text-red-400">${escapeHtml(gameT("rest.e5557acb2885"))}</span>`;
    } else {
      const chanceColor = boss.winChance >= 60 ? "text-green-400" : boss.winChance >= 30 ? "text-yellow-400" : "text-red-400";
      statusBadge = `<span class="text-xs ${chanceColor}">${escapeHtml(gameT("rest.4d102f0ee67e", {v1:(boss.winChance)}))}</span>`;
    }

    return `
      <div class="card mb-3 cursor-pointer transition-all hover:-translate-y-0.5 hover:border-red-700/70 ${!available ? "opacity-65" : ""}"
        onclick="openBossDetail('${boss.code}')">
        <div class="flex items-start gap-3">
          <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 flex items-center justify-center overflow-hidden flex-shrink-0">
            ${boss.imageUrl
              ? `<img src="${escapeHtml(boss.imageUrl)}" class="w-full h-full object-cover" onerror="this.parentElement.innerHTML='<span class=\\'text-2xl\\'>👹</span>'">`
              : `<span class="text-2xl">👹</span>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2 mb-1">
              <div class="min-w-0"><p class="font-bold text-sm truncate">${escapeHtml(gameContentField(boss, "name"))}</p><p class="text-[10px] text-slate-500 mt-0.5">${escapeHtml(gameT("rest.497f6b51e2e6", {v4:(STAGE_LABELS[boss.requiredStage] || boss.requiredStage),v5:(boss.requiredLevel)}))}</p></div>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${typeInfo.color}">${escapeHtml(typeInfo.label)}</span>
            </div>
            <div class="flex items-center gap-2 text-[11px] mb-2">
              <span class="text-red-400">${escapeHtml(gameT("rest.7367ba282864", {v8:(boss.hp)}))}</span>
              <span class="text-orange-400">${escapeHtml(gameT("rest.7e81075a654f", {v9:(boss.atk)}))}</span>
              <span class="text-blue-400">${escapeHtml(gameT("rest.d8af4c279261", {v10:(boss.def)}))}</span>
            </div>
            <div class="flex items-center gap-2 flex-wrap">${statusBadge}${boss.requiredRebirths > 0 ? `<span class="text-[10px] text-slate-500">${escapeHtml(gameT("rest.848901b2c3db", {v0:(boss.requiredRebirths)}))}</span>` : ""}</div>
          </div>
          <div class="text-right text-[10px] text-slate-400 flex-shrink-0 space-y-1">
            <div>⚡ ${boss.energyCost}</div>
            <div class="text-yellow-400">${escapeHtml(gameT("rest.17f0b68ef2d3", {v14:(boss.baseXpReward)}))}</div>
            <div class="text-amber-400">${escapeHtml(gameT("rest.2e5c86f29503", {v15:(boss.baseBitsReward)}))}</div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

async function openBossDetail(bossCode) {
  const boss = bossesData.find(b => b.code === bossCode);
  if (!boss) return;

  const typeInfo = BOSS_TYPE_INFO[boss.bossType] || BOSS_TYPE_INFO.NORMAL;

  const equipDrops = (boss.drops || []).filter(d => d.dropType === "EQUIPMENT");
  const itemDrops = (boss.drops || []).filter(d => d.dropType !== "EQUIPMENT");
  const chestPreview = boss.chestCode ? await loadChestLootPreview(boss.chestCode) : null;

  let dropsHtml = "";
  if (boss.chestCode && boss.chestName) {
    dropsHtml += `
      <div class="flex justify-between text-xs py-1 border-b border-slate-700">
        <span class="text-cyan-400 font-semibold flex items-center gap-2">${renderChestIcon("w-8 h-8")} ${escapeHtml(gameContentField(boss, "chestName"))}</span>
        <span class="text-slate-400">100%</span>
      </div>
    `;
  }

  if (equipDrops.length > 0) {
    const chance = equipDrops[0].chance;
    dropsHtml += `<div class="flex justify-between text-xs py-1 border-b border-slate-700">
      <span class="text-purple-300">${escapeHtml(gameT("rest.c62e66cdc30b", {v0:(equipDrops.length)}))}</span>
      <span class="text-slate-400">${chance}%</span>
    </div>`;
  }

  // Itens diretos legados (se houver algum não migrado)
  dropsHtml += itemDrops.map(d => {
    const name = escapeHtml(d.itemCode || gameT("rest.ecdda59aea5e"));
    const qty = d.minQuantity === d.maxQuantity ? `x${d.minQuantity}` : `x${d.minQuantity}-${d.maxQuantity}`;
    return `<div class="flex justify-between text-xs py-1 border-b border-slate-700 last:border-0">
      <span class="text-slate-200">${name} ${qty}</span>
      <span class="text-slate-400">${d.chance}%</span>
    </div>`;
  }).join("");
  if (!dropsHtml) dropsHtml = `<p class="text-xs text-slate-500">${escapeHtml(gameT("rest.c081c2848517"))}</p>`;

  const overlay = document.createElement("div");
  overlay.id = "boss-detail-overlay";
  overlay.className = "fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 animate-fade-in";
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  overlay.innerHTML = `
    <div class="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
          ${boss.imageUrl
            ? `<img src="${escapeHtml(boss.imageUrl)}" class="w-full h-full object-cover" onerror="this.parentElement.innerHTML='<span class=\\'text-3xl\\'>👹</span>'">`
            : `<span class="text-3xl">👹</span>`}
        </div>
        <div>
          <h3 class="font-bold text-lg">${escapeHtml(gameContentField(boss, "name"))}</h3>
          <div class="flex items-center gap-2 mt-0.5">
            <span class="px-2 py-0.5 rounded text-xs font-bold ${typeInfo.color}">${escapeHtml(typeInfo.label)}</span>
            <span class="text-xs text-slate-400">${escapeHtml(gameT("rest.6933f4445f98", {v4:(STAGE_LABELS[boss.requiredStage] || boss.requiredStage),v5:(boss.requiredLevel)}))}</span>
          </div>
        </div>
      </div>

      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.cbd9c46a366a"))}</p>
        <div class="grid grid-cols-3 gap-2 text-center text-sm">
          <div><span class="text-red-400 font-bold">${boss.hp}</span><br><span class="text-[10px] text-slate-400">${escapeHtml("HP")}</span></div>
          <div><span class="text-orange-400 font-bold">${boss.atk}</span><br><span class="text-[10px] text-slate-400">${escapeHtml("ATK")}</span></div>
          <div><span class="text-blue-400 font-bold">${boss.def}</span><br><span class="text-[10px] text-slate-400">${escapeHtml("DEF")}</span></div>
        </div>
      </div>

      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("play.recompensas"))}</p>
        <div class="flex gap-4 text-sm mb-2">
          <span class="text-yellow-400">${escapeHtml(gameT("rest.cdcab7d3dc1a", {v11:(boss.baseXpReward)}))}</span>
          <span class="text-amber-400">${escapeHtml(gameT("rest.67cfc8a3c18d", {v12:(boss.baseBitsReward)}))}</span>
          <span class="text-slate-400">${escapeHtml(gameT("rest.9f35db844d2e", {v13:(boss.energyCost)}))}</span>
        </div>
        <p class="text-xs text-slate-400 mb-1">${escapeHtml(gameT("rest.5100cdb0ecb5"))}</p>
        ${dropsHtml}
      </div>

      ${modeLootPreviewMarkup([chestPreview], gameT("rest.e5fffcb67a6b"))}

      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.7c9589a5fd8a"))}</p>
        <div class="flex gap-4 text-sm">
          <span class="text-slate-200">${escapeHtml(gameT("rest.b61d8eab0f30", {v18:(STAGE_LABELS[boss.requiredStage] || boss.requiredStage)}))}</span>
          <span class="text-slate-200">${escapeHtml(gameT("rest.0603118ed834", {v19:(boss.requiredLevel)}))}</span>
          ${boss.requiredRebirths > 0 ? `<span class="text-slate-200">${escapeHtml(gameT("rest.27013618d69f", {v0:(boss.requiredRebirths)}))}</span>` : ""}
        </div>
      </div>

      ${boss.available && boss.winChance != null
        ? `<div class="card-sm mb-3">
            <div class="flex items-center justify-between">
              <span class="text-xs text-slate-400">${escapeHtml(gameT("rest.86a4f2ffa5b5"))}</span>
              <span class="text-sm font-bold ${boss.winChance >= 60 ? "text-green-400" : boss.winChance >= 30 ? "text-yellow-400" : "text-red-400"}">${boss.winChance}%</span>
            </div>
            ${boss.winChance < 30 ? `<p class="text-xs text-red-400 mt-1">${escapeHtml(gameT("rest.b9c7bd69863a"))}</p>` : ''}
          </div>`
        : ''}

      ${boss.available && boss.winChance != null && boss.winChance >= 30
        ? `<button class="btn-primary w-full text-sm py-3" onclick="startBossChallenge('${boss.code}')">
            ${escapeHtml(gameT("rest.b1580b48a825", {v1:(gameContentField(boss, "name"))}))}
          </button>`
        : boss.available && boss.winChance != null && boss.winChance < 30
        ? `<button class="w-full text-sm py-3 rounded-xl font-bold bg-red-900/50 text-red-400 cursor-not-allowed" disabled>
            ${escapeHtml(gameT("rest.9fd232a7fdc4"))}
          </button>`
        : `<button class="w-full text-sm py-3 rounded-xl font-bold bg-slate-700 text-slate-400 cursor-not-allowed" disabled>
            ${boss.cooldownRemainingSeconds && boss.cooldownRemainingSeconds > 0
              ? gameT("rest.b4f1b27a2098", {v0:(formatCooldown(boss.cooldownRemainingSeconds))})
              : gameT("rest.e5557acb2885")}
          </button>`}
    </div>
  `;

  document.body.appendChild(overlay);
}

async function startBossChallenge(bossCode) {
  const overlay = document.getElementById("boss-detail-overlay");
  if (overlay) overlay.remove();

  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="page-container flex flex-col items-center justify-center min-h-[60vh]">
      <div class="text-4xl mb-4 animate-bounce">⚔️</div>
      <p class="text-lg font-bold mb-2">${escapeHtml(gameT("rest.6b0028adb1c4"))}</p>
      <p class="text-sm text-slate-400">${escapeHtml(gameT("rest.3fdcd56c14e7"))}</p>
    </div>
  `;

  try {
    const dashboard = await apiGet("/players/me/dashboard");
    const digimonId = dashboard.activeDigimon.id;

    const result = await apiPost(`/bosses/${bossCode}/challenge`, { digimonId });
    renderBossResult(result);
  } catch (err) {
    app.innerHTML = `
      <div class="page-container">
        <div class="card border-red-900 mb-4">
          <p class="text-red-300 text-sm">${escapeHtml(err.message)}</p>
        </div>
        <button class="btn-primary w-full" onclick="renderBossesPage()">${escapeHtml(gameT("common.back"))}</button>
      </div>
    `;
  }
}

function renderBossResult(result) {
  const app = document.getElementById("app");
  const victory = result.result === "VICTORY";

  const rarityColor = { COMMON: "text-slate-300", RARE: "text-blue-400", EPIC: "text-purple-400", LEGENDARY: "text-yellow-400" };

  let dropsHtml = "";
  if (result.chestCode && result.chestName) {
    dropsHtml += `
      <div class="flex justify-between text-sm py-1.5 border-b border-slate-700">
        <span class="text-cyan-400 font-semibold flex items-center gap-2">${renderChestIcon("w-8 h-8")} ${escapeHtml(gameContentField(result, "chestName"))}</span>
        <span class="text-slate-400">${escapeHtml("x1")}</span>
      </div>
    `;
  }

  if (result.drops && result.drops.length > 0) {
    dropsHtml += result.drops.map(d => {
      if (d.type === "CHEST") return ""; // Já exibido acima de forma destacada
      const label = d.type === "EQUIPMENT" && d.rarity
        ? `${escapeHtml(gameContentField(d, "name") || d.code)} <span class="${rarityColor[d.rarity] || 'text-slate-300'}">(${d.rarity})</span>`
        : escapeHtml(gameContentField(d, "name") || d.code);
      return `
      <div class="flex justify-between text-sm py-1.5 border-b border-slate-700 last:border-0">
        <span class="${d.type === "EQUIPMENT" ? "text-purple-300" : "text-slate-200"}">${label}</span>
        <span class="text-slate-400">${escapeHtml(gameT("rest.533785e8515f", {v2:(d.quantity)}))}</span>
      </div>`;
    }).join("");
  }

  app.innerHTML = `
    <div class="page-container flex flex-col items-center">
      <div class="text-5xl mb-3 mt-6">${victory ? "🏆" : "💀"}</div>
      <h2 class="text-xl font-bold mb-1 ${victory ? "text-yellow-400" : "text-red-400"}">
        ${victory ? gameT("rest.7ac311408901") : gameT("rest.c3ce59dcc3dc")}
      </h2>
      <p class="text-sm text-slate-400 mb-4">${escapeHtml(gameT("rest.8632a3e7addc", {v3:(result.bossName)}))}</p>

      <div class="card-sm w-full mb-3">
        <div class="grid grid-cols-2 gap-3 text-center text-sm">
          <div>
            <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.826b07e8e3ae"))}</span><br>
            <span class="font-bold ${result.winChance >= 50 ? "text-green-400" : "text-red-400"}">${result.winChance}%</span>
          </div>
          <div>
            <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.60d2d92759b7"))}</span><br>
            <span class="font-bold text-cyan-400">${Math.round(result.digimonPower)}</span>
            <span class="text-slate-500 text-xs">${escapeHtml("vs")}</span>
            <span class="font-bold text-red-400">${Math.round(result.bossPower)}</span>
          </div>
        </div>
      </div>

      <div class="card-sm w-full mb-3">
        <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("play.recompensas"))}</p>
        <div class="flex gap-4 text-sm mb-2">
          <span class="text-yellow-400">${escapeHtml(gameT("rest.cac3d0eece8d", {v12:(result.xpGained)}))}</span>
          ${result.bitsGained > 0 ? `<span class="text-amber-400">${escapeHtml(gameT("rest.8c9dce0fa303", {v0:(result.bitsGained)}))}</span>` : ""}
        </div>
        ${dropsHtml ? `<p class="text-xs text-slate-400 mb-1">${escapeHtml(gameT("rest.b7d697aaad6a"))}</p>${dropsHtml}` : ""}
      </div>

      <div class="flex gap-2 w-full">
        <button class="btn-primary flex-1" onclick="renderBossesPage()">${escapeHtml(gameT("common.back"))}</button>
        <button class="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-700 hover:bg-slate-600 transition-colors" onclick="navigateTo('bosses')">
          ${escapeHtml(gameT("rest.ec99240295c3"))}
        </button>
      </div>
    </div>
  `;
}

function formatCooldown(seconds) {
  if (seconds <= 0) return gameT("cycle.pronto.eb72a6");
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return gameT("rest.768e50e63cea", {v0:(h),v1:(m)});
  if (m > 0) return `${m}m`;
  return `${seconds}s`;
}

async function renderBossHistoryPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold px-1">${escapeHtml(gameT("rest.c5f16e236b1d"))}</h2>
        <button class="text-sm text-cyan-400" onclick="renderBossesPage()">${escapeHtml(gameT("common.back"))}</button>
      </div>
      <div id="boss-history-list">
        <div class="card animate-pulse mb-3"><div class="h-16"></div></div>
      </div>
    </div>
  `;

  try {
    const history = await apiGet("/bosses/history", { page: 0, size: 30 });
    const container = document.getElementById("boss-history-list");

    if (!history || history.length === 0) {
      container.innerHTML = `<div class="card text-center text-slate-400 text-sm">${escapeHtml(gameT("rest.7df02882003e"))}</div>`;
      return;
    }

    container.innerHTML = history.map(a => {
      const victory = a.status === "VICTORY";
      const date = new Date(a.createdAt);
      const dateStr = date.toLocaleDateString(getGameLocale()) + " " + date.toLocaleTimeString(getGameLocale(), { hour: "2-digit", minute: "2-digit" });

      return `
        <div class="card-sm mb-2 flex items-center gap-3">
          <span class="text-xl">${victory ? "🏆" : "💀"}</span>
          <div class="flex-1">
            <span class="font-bold text-sm">${escapeHtml(a.bossName)}</span>
            <span class="ml-2 text-xs ${victory ? "text-green-400" : "text-red-400"}">${victory ? gameT("rest.fb4bca4b29c6") : gameT("rest.c3ce59dcc3dc")}</span>
            <div class="text-xs text-slate-400 mt-0.5">
              ${escapeHtml(gameT("rest.4c077539d1fd", {v4:(a.xpGained),v5:(a.bitsGained > 0 ? gameT("rest.9b585118d361", {v0:(a.bitsGained)}) : "")}))}
            </div>
          </div>
          <span class="text-[10px] text-slate-500">${dateStr}</span>
        </div>
      `;
    }).join("");
  } catch (err) {
    document.getElementById("boss-history-list").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300 text-sm">${escapeHtml(err.message)}</p></div>
    `;
  }
}
