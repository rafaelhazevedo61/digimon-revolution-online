const ARENA_STAGE_LABELS = {
  get BABY(){return "Baby";}, get BABY_II(){return "Baby II";}, get ROOKIE(){return "Rookie";}, get CHAMPION(){return "Champion";}, get ULTIMATE(){return "Ultimate";}, get MEGA(){return "Mega";}
};

const ARENA_MAX_STACK_QUANTITY = 999;

let arenaShopModalUnitPrice = 0;
let arenaShopModalBalance = 0;

function arenaWinChanceColor(chance) {
  return chance >= 60 ? "text-green-400" : chance >= 40 ? "text-yellow-400" : "text-red-400";
}

const ARENA_TIER_STYLES = {
  Bronze: "bg-amber-900/60 text-amber-300 border border-amber-700",
  Prata: "bg-slate-500/40 text-slate-100 border border-slate-400",
  Ouro: "bg-yellow-700/50 text-yellow-300 border border-yellow-500",
  Platina: "bg-cyan-800/50 text-cyan-200 border border-cyan-500",
  Diamante: "bg-fuchsia-800/50 text-fuchsia-200 border border-fuchsia-400"
};

function arenaTierBadge(tier) {
  if (!tier) return "";
  const cls = ARENA_TIER_STYLES[tier] || "bg-slate-600 text-slate-200";
  return `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${cls}">${escapeHtml(tier)}</span>`;
}

function arenaFormatCooldown(seconds) {
  if (seconds <= 0) return "";
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return min > 0 ? `${min}min` : `${sec}s`;
}

async function renderArenaPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container arena-page-container">
      <header class="arena-page-header">
        <div class="arena-page-heading">
          <p class="arena-eyebrow">${escapeHtml(gameT("rest.5e3cbedba453"))}</p>
          <h1 class="arena-page-title">${escapeHtml("Arena")}</h1>
          <p class="arena-page-subtitle">${escapeHtml(gameT("rest.0d7dde325d4c"))}</p>
        </div>
        <nav class="arena-page-nav" aria-label="${escapeAttr(gameT("rest.7fa45848e829"))}">
          <button type="button" class="arena-nav-link is-active" aria-current="page">${escapeHtml(gameT("rest.fdb6d91a8e9a"))}</button>
          <button type="button" class="arena-nav-link" onclick="navigateTo('ranking', {tab: 'arena'})">${escapeHtml(gameT("shortcut.ranking"))}</button>
          <button type="button" class="arena-nav-link" onclick="navigateTo('arena-history')">${escapeHtml(gameT("rest.bea29e92ac2b"))}</button>
          <button type="button" class="arena-nav-link" onclick="navigateTo('arena-shop')">${escapeHtml(gameT("play.loja"))}</button>
        </nav>
      </header>
      <div id="arena-lobby">
        <div class="arena-profile-card arena-loading-card"><div class="arena-loading-bar"></div><div class="arena-loading-bar short"></div></div>
        <div class="arena-loading-card"><div class="arena-loading-bar"></div><div class="arena-loading-bar"></div></div>
      </div>
    </div>
  `;

  try {
    const lobby = await apiGet("/arena/lobby");
    const rewardPreview = await loadChestLootPreview(`CHEST_ARENA_${String(lobby.tier || "BRONZE").toUpperCase()}`);
    renderArenaLobby(lobby, rewardPreview);
  } catch (err) {
    document.getElementById("arena-lobby").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300 text-sm">${escapeHtml(err.message)}</p></div>
    `;
  }
}

function renderArenaLobby(lobby, rewardPreview = null) {
  const container = document.getElementById("arena-lobby");
  const total = Number(lobby.wins || 0) + Number(lobby.losses || 0);
  const winRate = total > 0 ? Math.round((Number(lobby.wins || 0) / total) * 100) : 0;
  const dailyLimitReached = lobby.dailyChallengeLimit > 0 && lobby.challengesRemaining <= 0;

  const myCard = `
    <section class="arena-profile-card">
      <div class="arena-profile-topline">
        <div class="arena-profile-identity">
          <div class="arena-profile-avatar" aria-hidden="true">⚔</div>
          <div class="arena-profile-copy">
            <p class="arena-eyebrow arena-eyebrow-cyan">${escapeHtml(gameT("rest.30122ec113fc"))}</p>
            <div class="arena-profile-name-row"><h2>${escapeHtml(lobby.digimonName)}</h2>${arenaTierBadge(lobby.tier)}</div>
            <p class="arena-profile-caption">${lobby.nextTier ? gameT("rest.3284d3270105", {v0:(lobby.pointsToNextTier),v1:(lobby.nextTier)}) : gameT("rest.e8a8d87c7ab5")}</p>
          </div>
        </div>
        <div class="arena-rating-block"><span>${escapeHtml(gameT("rest.7a1623751f5a"))}</span><strong>${Number(lobby.rating || 0).toLocaleString(getGameLocale())}</strong><small>${escapeHtml(gameT("rest.76fba5152f93"))}</small></div>
      </div>
      <div class="arena-profile-metrics">
        <div class="arena-profile-metric"><span>${escapeHtml(gameT("rest.fdf48a6cd536"))}</span><strong class="is-positive">${Number(lobby.wins || 0)}</strong><small>${escapeHtml(gameT("rest.9e1e892734ff"))}</small></div>
        <div class="arena-profile-metric"><span>${escapeHtml(gameT("rest.a80f28ed47f0"))}</span><strong class="is-negative">${Number(lobby.losses || 0)}</strong><small>${escapeHtml(gameT("rest.2d275fb16fcb"))}</small></div>
        <div class="arena-profile-metric"><span>${escapeHtml(gameT("rest.ff732ca55c74"))}</span><strong>${winRate}%</strong><small>${escapeHtml(gameT("rest.615007cde634"))}</small></div>
        <div class="arena-profile-metric"><span>${escapeHtml(gameT("rest.ad1f5c3e948b"))}</span><strong>${Number(lobby.power || 0).toLocaleString(getGameLocale())}</strong><small>${escapeHtml(gameT("rest.062fa636f2d4"))}</small></div>
      </div>
    </section>
  `;

  const resourcesPanel = `
    <aside class="arena-lobby-sidebar">
      <section class="arena-resource-card arena-energy-card">
        <div class="arena-sidebar-heading"><div><p class="arena-eyebrow arena-eyebrow-cyan">${escapeHtml(gameT("rest.aed50be30879"))}</p><h3>${escapeHtml(gameT("play.energia"))}</h3></div><span class="arena-sidebar-glyph">◈</span></div>
        <div class="arena-energy-value"><strong>${Number(lobby.energy || 0)}</strong><span>${escapeHtml(gameT("rest.86edebbdada8"))}</span></div>
        <p>${escapeHtml(gameT("rest.b4c26c257d1f", {v4:(Number(lobby.energyCost || 0))}))}</p>
      </section>
      <section class="arena-resource-card">
        <div class="arena-sidebar-heading"><div><p class="arena-eyebrow">${escapeHtml(gameT("rest.fb7f240fb3f7"))}</p><h3>${escapeHtml(gameT("rest.135bf1c7fbe8"))}</h3></div><span class="arena-sidebar-glyph is-amber">✦</span></div>
        <div class="arena-resource-grid"><div><span>${escapeHtml(gameT("rest.bfbe692e8999"))}</span><strong>${Number(lobby.arenaCoins || 0).toLocaleString(getGameLocale())}</strong></div><div><span>${escapeHtml(gameT("rest.54e4581c94e5"))}</span><strong class="${dailyLimitReached ? "is-negative" : ""}">${Number(lobby.challengesUsedToday || 0)}/${Number(lobby.dailyChallengeLimit || 0)}</strong></div></div>
        <p>${dailyLimitReached ? gameT("rest.d1f6bd861ea8") : gameT("rest.e0752b024194", {v0:(Number(lobby.challengesRemaining || 0))})}</p>
      </section>
      <section class="arena-resource-card arena-tip-card"><p class="arena-eyebrow">${escapeHtml(gameT("rest.4369b3b3c7dd"))}</p><h3>${escapeHtml(gameT("rest.5dffc9e2065f"))}</h3><p>${escapeHtml(gameT("rest.aaf15fb18ba8"))}</p></section>
    </aside>
  `;

  if (!lobby.opponents || lobby.opponents.length === 0) {
    container.innerHTML = myCard + `<div class="arena-lobby-layout"><section class="arena-opponents-section"><div class="arena-section-heading"><div><p class="arena-eyebrow">${escapeHtml(gameT("rest.2d51bf79574c"))}</p><h2>${escapeHtml(gameT("rest.85dbabb11ba5"))}</h2></div></div><div class="arena-empty-state"><span>◎</span><p>${escapeHtml(gameT("rest.20194a6f3772"))}</p></div></section>${resourcesPanel}</div>${modeLootPreviewMarkup([rewardPreview], gameT("rest.ad5aae8603ac"))}`;
    return;
  }

  const opponentsHtml = lobby.opponents.map(o => {
    const onCooldown = (o.cooldownSecondsRemaining || 0) > 0;
    const canFight = lobby.energy >= lobby.energyCost && !dailyLimitReached && !onCooldown;
    let btnLabel = gameT("rest.59c639b3b63b");
    if (onCooldown) btnLabel = gameT("rest.e46ebaf5245d", {v0:(arenaFormatCooldown(o.cooldownSecondsRemaining))});
    else if (dailyLimitReached) btnLabel = gameT("rest.b069f8a94b84");
    return `
      <article class="arena-opponent-card ${onCooldown ? "is-cooldown" : ""}">
        <div class="arena-opponent-heading">
          <div class="arena-opponent-identity"><div class="arena-opponent-avatar" aria-hidden="true">⚡</div><div class="min-w-0"><div class="arena-opponent-name-row"><h3>${escapeHtml(o.digimonName)}</h3>${o.bot ? `<span class="arena-opponent-badge is-bot">${escapeHtml("BOT")}</span>` : ""}${arenaTierBadge(o.tier)}</div><p>@${escapeHtml(o.playerName)}</p></div></div>
          <strong class="arena-opponent-rating">${Number(o.rating || 0).toLocaleString(getGameLocale())}<small>${escapeHtml("pts")}</small></strong>
        </div>
        <div class="arena-opponent-compact-meta"><span>${escapeHtml(ARENA_STAGE_LABELS[o.stage] || o.stage)}</span><span>${escapeHtml(gameT("rest.a891dfb4fa3d", {v8:(o.level)}))}</span><span>${escapeHtml(gameT("rest.426964e5c9dc", {v9:(Number(o.power || 0).toLocaleString(getGameLocale()))}))}</span><strong class="${arenaWinChanceColor(o.winChance)}">${escapeHtml(gameT("rest.b0eb565f5f24", {v11:(o.winChance)}))}</strong></div>
        <div class="arena-opponent-footer"><span class="arena-opponent-reward"><strong>${escapeHtml(gameT("rest.c988f2549ff4", {v12:(Number(o.bitsReward || 0).toLocaleString(getGameLocale()))}))}</strong></span>${onCooldown ? `<span class="arena-opponent-cooldown">${escapeHtml(gameT("rest.e46ebaf5245d", {v0:(arenaFormatCooldown(o.cooldownSecondsRemaining))}))}</span>` : ""}<button type="button" class="arena-challenge-button ${canFight ? "" : "is-disabled"}" ${canFight ? `data-arena-opponent-id="${escapeAttr(o.digimonId)}" data-arena-opponent-name="${escapeAttr(o.digimonName)}"` : "disabled"}>${btnLabel}</button></div>
      </article>
    `;
  }).join("");

  container.innerHTML = `${myCard}<div class="arena-lobby-layout"><section class="arena-opponents-section"><div class="arena-section-heading"><div><p class="arena-eyebrow">${escapeHtml(gameT("rest.2d51bf79574c"))}</p><h2>${escapeHtml(gameT("rest.948f2e7875cf"))}</h2><p>${escapeHtml(gameT("rest.4a1fe8c7bb78"))}</p></div><span class="arena-opponent-count">${escapeHtml(gameT("rest.5d038ed2ba39", {v4:(lobby.opponents.length)}))}</span></div>${dailyLimitReached ? `<div class="arena-inline-alert is-danger">${escapeHtml(gameT("rest.f84675c0704b"))}</div>` : lobby.energy < lobby.energyCost ? `<div class="arena-inline-alert is-danger">${escapeHtml(gameT("rest.e7d75dfc6110"))}</div>` : ""}<div class="arena-opponents-grid">${opponentsHtml}</div></section>${resourcesPanel}</div>${modeLootPreviewMarkup([rewardPreview], gameT("rest.ad5aae8603ac"))}`;
  container.querySelectorAll("[data-arena-opponent-id]").forEach(button => {
    button.addEventListener("click", () => {
      startArenaChallenge(button.dataset.arenaOpponentId, button.dataset.arenaOpponentName);
    });
  });
}

async function startArenaChallenge(opponentDigimonId, opponentName) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="page-container flex flex-col items-center justify-center min-h-[60vh]">
      <div class="text-4xl mb-4 animate-bounce">⚔️</div>
      <p class="text-lg font-bold mb-2">${escapeHtml(gameT("rest.fb3b944b9214"))}</p>
      <p class="text-sm text-slate-400">${escapeHtml(gameT("rest.669d5c6e2f57", {v1:(opponentName || "")}))}</p>
    </div>
  `;

  try {
    const result = await apiPost("/arena/challenge", { opponentDigimonId });
    renderArenaResult(result);
  } catch (err) {
    app.innerHTML = `
      <div class="page-container">
        <div class="card border-red-900 mb-4"><p class="text-red-300 text-sm">${escapeHtml(err.message)}</p></div>
        <button class="btn-primary w-full" onclick="renderArenaPage()">${escapeHtml(gameT("common.back"))}</button>
      </div>
    `;
  }
}

function renderArenaResult(result) {
  const app = document.getElementById("app");
  const victory = result.victory;
  const change = result.ratingChange;
  const changeStr = change >= 0 ? `+${change}` : `${change}`;

  app.innerHTML = `
    <div class="page-container flex flex-col items-center">
      <div class="text-5xl mb-3 mt-6">${victory ? "🏆" : "💀"}</div>
      <h2 class="text-xl font-bold mb-1 ${victory ? "text-yellow-400" : "text-red-400"}">
        ${victory ? gameT("rest.7ac311408901") : gameT("rest.c3ce59dcc3dc")}
      </h2>
      <p class="text-sm text-slate-400 mb-4">${escapeHtml(gameT("rest.8632a3e7addc", {v3:(result.opponentName)}))}</p>

      <div class="card-sm w-full mb-3">
        <div class="grid grid-cols-2 gap-3 text-center text-sm">
          <div>
            <span class="text-slate-400 text-xs">${result.combat?gameT("rest.4e4aa5a9c3ab"):gameT("rest.13cc2ac7de7f")}</span><br>
            <span class="font-bold ${arenaWinChanceColor(result.winChance)}">${result.combat?result.combat.rounds:result.winChance+"%"}</span>
          </div>
          <div>
            <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.60d2d92759b7"))}</span><br>
            <span class="font-bold text-cyan-400">${Math.round(result.attackerPower)}</span>
            <span class="text-slate-500 text-xs">${escapeHtml("vs")}</span>
            <span class="font-bold text-red-400">${Math.round(result.defenderPower)}</span>
          </div>
        </div>
      </div>

      <div class="card-sm w-full mb-3">
        <div class="flex items-center justify-between text-sm">
          <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.6437b7bf6558"))}</span>
          <span class="font-bold ${change >= 0 ? "text-green-400" : "text-red-400"}">${escapeHtml(gameT("rest.881e3920dd7f", {v13:(changeStr),v14:(result.newRating),v15:(arenaTierBadge(result.tier))}))}</span>
        </div>
        ${result.bitsGained > 0 ? `<div class="flex items-center justify-between text-sm mt-1">
          <span class="text-slate-400 text-xs">${escapeHtml(gameT("play.recompensa"))}</span>
          <span class="text-amber-400 font-bold">${escapeHtml(gameT("rest.d53d54b41c6b", {v1:(result.bitsGained)}))}</span>
        </div>` : ""}
        ${result.arenaCoinsGained > 0 ? `<div class="flex items-center justify-between text-sm mt-1">
          <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.bfbe692e8999"))}</span>
          <span class="text-amber-300 font-bold">🪙 +${result.arenaCoinsGained} (${result.arenaCoinsBalance})</span>
        </div>` : ""}
        ${victory && result.rewardChestName ? `<div class="flex items-center justify-between text-sm mt-2 pt-2 border-t border-slate-700">
          <span class="text-slate-400 text-xs">${escapeHtml(gameT("rest.224490847dc0"))}</span>
          <span class="text-cyan-300 font-bold">${escapeHtml(result.rewardChestName)}</span>
        </div>` : ""}
      </div>

      ${renderSkillCombat(result.combat)}
      <div class="flex gap-2 w-full">
        <button class="btn-primary flex-1" onclick="navigateTo('arena')">${escapeHtml(gameT("rest.a910a0b89b7f"))}</button>
        <button class="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-700 hover:bg-slate-600 transition-colors" onclick="navigateTo('ranking', {tab: 'arena'})">
          ${escapeHtml(gameT("rest.b5b772652e36"))}
        </button>
      </div>
    </div>
  `;
}

async function renderArenaHistoryPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container arena-page-container arena-subpage">
      <header class="arena-page-header">
        <div class="arena-page-heading"><p class="arena-eyebrow">${escapeHtml(gameT("rest.5e3cbedba453"))}</p><h1 class="arena-page-title">${escapeHtml(gameT("rest.bea29e92ac2b"))}</h1><p class="arena-page-subtitle">${escapeHtml(gameT("rest.ccc8170bb772"))}</p></div>
        <nav class="arena-page-nav" aria-label="${escapeAttr(gameT("rest.7fa45848e829"))}"><button type="button" class="arena-nav-link" onclick="navigateTo('arena')">${escapeHtml(gameT("rest.fdb6d91a8e9a"))}</button><button type="button" class="arena-nav-link" onclick="navigateTo('ranking', {tab: 'arena'})">${escapeHtml(gameT("shortcut.ranking"))}</button><button type="button" class="arena-nav-link is-active" aria-current="page">${escapeHtml(gameT("rest.bea29e92ac2b"))}</button><button type="button" class="arena-nav-link" onclick="navigateTo('arena-shop')">${escapeHtml(gameT("play.loja"))}</button></nav>
      </header>
      <section class="arena-subpage-panel"><div class="arena-subpage-heading"><div><p class="arena-eyebrow arena-eyebrow-cyan">${escapeHtml(gameT("rest.a1b4d95a9660"))}</p><h2>${escapeHtml(gameT("rest.44b92e47f7b8"))}</h2><p>${escapeHtml(gameT("rest.ebf2a110d7cd"))}</p></div><span class="arena-subpage-icon">◷</span></div><div id="arena-history-list"><div class="arena-history-row arena-loading-row"><div class="arena-loading-bar"></div><div class="arena-loading-bar short"></div></div></div></section>
    </div>
  `;

  try {
    const history = await apiGet("/arena/history", { page: 0, size: 30 });
    const container = document.getElementById("arena-history-list");
    if (!history || history.length === 0) { container.innerHTML = `<div class="arena-empty-state"><span>◷</span><p>${escapeHtml(gameT("rest.e9801f6d7f25"))}</p></div>`; return; }
    container.innerHTML = history.map(m => {
      const date = new Date(m.createdAt);
      const dateStr = date.toLocaleDateString(getGameLocale()) + " · " + date.toLocaleTimeString(getGameLocale(), { hour: "2-digit", minute: "2-digit" });
      const changeStr = m.ratingChange >= 0 ? `+${m.ratingChange}` : `${m.ratingChange}`;
      return `<article class="arena-history-row"><div class="arena-history-result ${m.won ? "is-win" : "is-loss"}">${m.won ? "V" : "D"}</div><div class="arena-history-opponent"><div><strong>${escapeHtml(m.opponentName)}</strong><span class="arena-history-outcome ${m.won ? "is-win" : "is-loss"}">${m.won ? gameT("rest.fdaa95bd59c0") : gameT("rest.c3ce59dcc3dc")}</span></div><p>${m.attacker ? gameT("rest.05886749016b") : gameT("rest.63b91dfd925a")}</p></div><div class="arena-history-power"><span>${escapeHtml(gameT("rest.60d2d92759b7"))}</span><strong>${Number(m.myPower || 0).toLocaleString(getGameLocale())} <small>${escapeHtml("vs")}</small> ${Number(m.opponentPower || 0).toLocaleString(getGameLocale())}</strong></div><div class="arena-history-change ${m.ratingChange >= 0 ? "is-win" : "is-loss"}"><span>${escapeHtml(gameT("rest.6437b7bf6558"))}</span><strong>${escapeHtml(gameT("rest.1e32e27ae992", {v12:(changeStr)}))}</strong>${m.bitsGained > 0 ? `<small>${escapeHtml(gameT("rest.8c9dce0fa303", {v0:(Number(m.bitsGained).toLocaleString(getGameLocale()))}))}</small>` : ""}</div><time>${dateStr}</time></article>${m.matchId?`<button type="button" class="btn-secondary arena-history-skill-button" data-skill-match="${escapeAttr(m.matchId)}">${escapeHtml(gameT("rest.76e5cb5f9d88"))}</button><div data-arena-skill-log="${escapeAttr(m.matchId)}"></div>`:""}`;
    }).join("");
    container.querySelectorAll("[data-skill-match]").forEach(b=>b.onclick=()=>showArenaSkillHistory(b.dataset.skillMatch));
  } catch (err) {
    document.getElementById("arena-history-list").innerHTML = `<div class="card border-red-900"><p class="text-red-300 text-sm">${escapeHtml(err.message)}</p></div>`;
  }
}

async function renderArenaShopPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container arena-page-container arena-subpage">
      <header class="arena-page-header">
        <div class="arena-page-heading"><p class="arena-eyebrow">${escapeHtml(gameT("rest.5e3cbedba453"))}</p><h1 class="arena-page-title">${escapeHtml(gameT("play.loja"))}</h1><p class="arena-page-subtitle">${escapeHtml(gameT("rest.35433c4f993a"))}</p></div>
        <nav class="arena-page-nav" aria-label="${escapeAttr(gameT("rest.7fa45848e829"))}"><button type="button" class="arena-nav-link" onclick="navigateTo('arena')">${escapeHtml(gameT("rest.fdb6d91a8e9a"))}</button><button type="button" class="arena-nav-link" onclick="navigateTo('ranking', {tab: 'arena'})">${escapeHtml(gameT("shortcut.ranking"))}</button><button type="button" class="arena-nav-link" onclick="navigateTo('arena-history')">${escapeHtml(gameT("rest.bea29e92ac2b"))}</button><button type="button" class="arena-nav-link is-active" aria-current="page">${escapeHtml(gameT("play.loja"))}</button></nav>
      </header>
      <section class="arena-subpage-panel"><div class="arena-subpage-heading"><div><p class="arena-eyebrow arena-eyebrow-cyan">${escapeHtml(gameT("rest.c995e7d3f7f0"))}</p><h2>${escapeHtml(gameT("rest.aa1c177ff2f0"))}</h2><p>${escapeHtml(gameT("rest.ab17731db056"))}</p></div><span class="arena-subpage-icon">✦</span></div><div id="arena-shop-content"><div class="arena-shop-loading arena-loading-row"><div class="arena-loading-bar"></div><div class="arena-loading-bar short"></div></div></div></section>
    </div>
  `;

  try {
    const [shop, inventory] = await Promise.all([
      apiGet("/arena/shop"),
      apiGet("/inventory")
    ]);
    renderArenaShop(shop, inventory || []);
  } catch (err) {
    document.getElementById("arena-shop-content").innerHTML = `
      <div class="card border-red-900"><p class="text-red-300 text-sm">${escapeHtml(err.message)}</p></div>
    `;
  }
}

function renderArenaShop(shop, inventoryItems = []) {
  const container = document.getElementById("arena-shop-content");
  const coins = shop.arenaCoins || 0;

  if (!shop.products || shop.products.length === 0) {
    container.innerHTML = `<div class="arena-shop-balance"><span><span class="arena-eyebrow">${escapeHtml(gameT("rest.af39ed0dc19d"))}</span><strong>🪙 ${Number(coins).toLocaleString(getGameLocale())} <small>${escapeHtml(gameT("rest.bfbe692e8999"))}</small></strong></span></div><div class="arena-empty-state"><span>✦</span><p>${escapeHtml(gameT("rest.447785f9b07c"))}</p></div>`;
    return;
  }

  const productsHtml = shop.products.map(p => {
    const inventoryQuantity = arenaShopInventoryQuantity(p.itemDefinitionCode || p.itemType, inventoryItems);
    const maxQty = arenaShopMaxPurchaseQuantity(p, coins, inventoryQuantity);
    const canBuy = maxQty >= 1;
    const unavailableLabel = coins < p.priceCoins ? gameT("rest.08864a702b62") : gameT("rest.e29ac0ee9f3f");
    return `<article class="arena-shop-card"><div class="arena-shop-icon">✦</div><div class="arena-shop-copy"><h3>${escapeHtml(gameContentField(p, "name"))}${p.quantity > 1 ? `<small>${escapeHtml(gameT("rest.41e0ec5c24b5", {v0:(p.quantity)}))}</small>` : ""}</h3></div><div class="arena-shop-purchase"><strong>🪙 ${Number(p.priceCoins).toLocaleString(getGameLocale())}</strong><button type="button" class="arena-shop-button ${canBuy ? "" : "is-disabled"}" ${canBuy ? `data-arena-shop-code="${escapeAttr(p.code)}" data-arena-shop-name="${escapeAttr(gameContentField(p, "name"))}" data-arena-shop-price="${p.priceCoins}" data-arena-shop-inventory="${inventoryQuantity}" data-arena-shop-quantity="${p.quantity}"` : "disabled"}>${canBuy ? gameT("play.comprar") : unavailableLabel}</button></div></article>`;
  }).join("");

  container.innerHTML = `<div class="arena-shop-balance"><span><span class="arena-eyebrow">${escapeHtml(gameT("rest.af39ed0dc19d"))}</span><strong>🪙 ${Number(coins).toLocaleString(getGameLocale())} <small>${escapeHtml(gameT("rest.bfbe692e8999"))}</small></strong></span><p>${escapeHtml(gameT("rest.d96f3a89ff71"))}</p></div><div class="arena-shop-grid">${productsHtml}</div>`;
  container.querySelectorAll("[data-arena-shop-code]").forEach(button => {
    button.addEventListener("click", () => {
      openArenaShopPurchase(
        button.dataset.arenaShopCode,
        button.dataset.arenaShopName,
        Number(button.dataset.arenaShopPrice || 0),
        coins,
        Number(button.dataset.arenaShopInventory || 0),
        Number(button.dataset.arenaShopQuantity || 1)
      );
    });
  });
}

function arenaShopInventoryQuantity(itemType, inventoryItems = []) {
  const targetType = String(itemType || "");
  return inventoryItems
    .filter(item => {
      const definitionCode = item.itemDefinition && item.itemDefinition.code;
      return definitionCode === targetType || (!definitionCode && item.itemType === targetType);
    })
    .reduce((total, item) => total + Math.max(0, Number(item.quantity) || 0), 0);
}

function arenaShopMaxPurchaseQuantity(product, balance, inventoryQuantity) {
  const productQuantity = Math.max(1, Number(product.quantity) || 1);
  const remainingStackQuantity = Math.max(0, ARENA_MAX_STACK_QUANTITY - Math.max(0, Number(inventoryQuantity) || 0));
  const stackPurchaseQuantity = Math.floor(remainingStackQuantity / productQuantity);
  const affordableQuantity = product.priceCoins > 0
    ? Math.floor(Math.max(0, Number(balance) || 0) / product.priceCoins)
    : ARENA_MAX_STACK_QUANTITY;
  return Math.max(0, Math.min(ARENA_MAX_STACK_QUANTITY, stackPurchaseQuantity, affordableQuantity));
}

function openArenaShopPurchase(productCode, productName, priceCoins, balance, inventoryQuantity = 0, productQuantity = 1) {
  arenaShopModalUnitPrice = Number(priceCoins || 0);
  arenaShopModalBalance = Number(balance || 0);
  const product = { quantity: productQuantity, priceCoins: Number(priceCoins || 0) };
  const maxQty = arenaShopMaxPurchaseQuantity(product, balance, inventoryQuantity);
  const remainingStackQuantity = Math.max(0, ARENA_MAX_STACK_QUANTITY - Math.max(0, Number(inventoryQuantity) || 0));
  if (maxQty < 1) return;
  const overlay = document.createElement("div");
  overlay.id = "arena-shop-modal";
  overlay.className = "shop-modal-overlay";
  overlay.innerHTML = `<div class="shop-modal arena-shop-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="arena-shop-modal-title" onclick="event.stopPropagation()"><div class="arena-shop-confirm-heading"><div><p class="arena-eyebrow arena-eyebrow-amber">${escapeHtml(gameT("rest.00617e4b0bd6"))}</p><h3 id="arena-shop-modal-title">${escapeHtml(productName)}</h3></div><button type="button" class="arena-shop-modal-close" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="closeArenaShopPurchase()">${escapeHtml("×")}</button></div><div class="arena-shop-quantity-row"><button type="button" class="arena-shop-quantity-button" onclick="arenaShopQtyChange(-1)" aria-label="${escapeAttr(gameT("play.diminuir.quantidade"))}">−</button><input id="arena-shop-qty" class="arena-shop-quantity-input" type="number" value="1" min="1" max="${maxQty}" inputmode="numeric" oninput="arenaShopQtyUpdate()"><button type="button" class="arena-shop-quantity-button" onclick="arenaShopQtyChange(1)" aria-label="${escapeAttr(gameT("play.aumentar.quantidade"))}">+</button><button type="button" class="arena-shop-max-button" onclick="arenaShopQtyMax()">${escapeHtml("MAX")}</button></div><p class="arena-shop-quantity-hint">${escapeHtml(gameT("rest.a2e822647738", {v6:(Number(inventoryQuantity).toLocaleString(getGameLocale())),v7:(ARENA_MAX_STACK_QUANTITY),v8:(remainingStackQuantity.toLocaleString(getGameLocale()))}))}</p><div class="arena-shop-total-row"><span><small>${escapeHtml(gameT("play.preco.unitario"))}</small><strong>🪙 ${Number(priceCoins).toLocaleString(getGameLocale())}</strong></span><span><small>${escapeHtml("Total")}</small><strong id="arena-shop-total">🪙 ${Number(priceCoins).toLocaleString(getGameLocale())}</strong></span><span><small>${escapeHtml(gameT("rest.738a91c1d4e3"))}</small><strong id="arena-shop-remaining">🪙 ${Number(balance - priceCoins).toLocaleString(getGameLocale())}</strong></span></div><div class="arena-shop-modal-actions"><button type="button" class="arena-shop-modal-buy" onclick="confirmArenaShopQuantity('${escapeAttr(productCode)}','${escapeAttr(productName)}',${Number(priceCoins)})">${escapeHtml(gameT("play.comprar"))}</button><button type="button" class="arena-shop-modal-cancel" onclick="closeArenaShopPurchase()">${escapeHtml(gameT("play.cancelar"))}</button></div></div>`;
  overlay.addEventListener("click", event => { if (event.target === overlay) closeArenaShopPurchase(); });
  document.body.appendChild(overlay);
}

function arenaShopQtyChange(delta) {
  const input = document.getElementById("arena-shop-qty");
  if (!input) return;
  input.value = Math.max(1, Math.min(Number(input.max) || ARENA_MAX_STACK_QUANTITY, (Number(input.value) || 1) + delta));
  arenaShopQtyUpdate();
}

function arenaShopQtyMax() {
  const input = document.getElementById("arena-shop-qty");
  if (!input) return;
  input.value = input.max;
  arenaShopQtyUpdate();
}

function arenaShopQtyUpdate() {
  const input = document.getElementById("arena-shop-qty");
  if (!input) return;
  const qty = Math.max(1, Math.min(Number(input.max) || ARENA_MAX_STACK_QUANTITY, Number(input.value) || 1));
  input.value = qty;
  const total = qty * arenaShopModalUnitPrice;
  const totalEl = document.getElementById("arena-shop-total");
  const remainingEl = document.getElementById("arena-shop-remaining");
  if (totalEl) totalEl.textContent = `🪙 ${total.toLocaleString(getGameLocale())}`;
  if (remainingEl) remainingEl.textContent = `🪙 ${Math.max(0, arenaShopModalBalance - total).toLocaleString(getGameLocale())}`;
}

async function confirmArenaShopQuantity(productCode, productName, priceCoins) {
  const input = document.getElementById("arena-shop-qty");
  const max = Number(input?.max) || ARENA_MAX_STACK_QUANTITY;
  const quantity = Math.max(1, Math.min(max, Number(input?.value) || 1));
  const button = document.querySelector(".arena-shop-modal-buy");
  if (button) { button.disabled = true; button.textContent = gameT("play.comprando"); }
  const purchased = await buyArenaShopItem(productCode, productName, quantity);
  if (purchased) closeArenaShopPurchase();
  else if (button) { button.disabled = false; button.textContent = gameT("play.comprar"); }
}

function closeArenaShopPurchase() {
  document.getElementById("arena-shop-modal")?.remove();
}

function arenaShopPurchaseErrorMessage(err) {
  const message = gameMessageSource(err);
  const maxStack = message.match(/Maximum stack:\s*(\d+)/i);
  if (/stack/i.test(message)) return maxStack ? gameT("rest.cbe022cde867", {v0:(maxStack[1])}) : gameT("rest.65cc79d2025d");
  return message;
}

async function buyArenaShopItem(productCode, productName, quantity = 1) {
  try {
    const result = await apiPost("/arena/shop/buy", { productCode, quantity });
    showToast(gameT("rest.0c02fb0bbdfc", {v0:(result.quantity),v1:(productName),v2:(result.arenaCoinsBalance)}));
    const [shop, inventory] = await Promise.all([
      apiGet("/arena/shop"),
      apiGet("/inventory")
    ]);
    renderArenaShop(shop, inventory || []);
    return true;
  } catch (err) {
    showToast(arenaShopPurchaseErrorMessage(err), "error");
    return false;
  }
}
