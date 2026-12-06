let clanListPage = 0;
let clanListQuery = "";
let clanListEntries = [];
let clanListHasMore = true;
let clanListLoading = false;

let currentClan = null;
let currentClanTab = "members";
let clanRaidCooldownTimer = null;
let clanStorageDepositItems = [];
let clanStorageDepositSearch = "";
let clanStorageDepositPage = 0;
let clanStorageDepositSelectedItemId = null;
const clanStorageDepositPageSize = 6;
let clanStorageHistory = [];
let clanStorageHistoryPage = 0;
const clanStorageHistoryPageSize = 8;
let clanStorageItems = [];
let clanStorageItemsSearch = "";
let clanStorageItemsPage = 0;
const clanStorageItemsPageSize = 8;

const clanActionHandlers = {
  promote: clanPromote,
  demote: clanDemote,
  kick: clanKick,
  transfer: clanTransfer
};

function safeContent(id) {
  return document.getElementById(id);
}

function setHtml(id, html) {
  const el = safeContent(id);
  if (el) el.innerHTML = html;
  return el;
}

async function renderClansPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container clan-page-container">
      <div id="clan-content">
        <div class="card animate-pulse"><div class="h-40"></div></div>
      </div>
    </div>
  `;

  try {
    const myClan = await apiGet("/clans/me");
    if (myClan) {
      renderClanDetail(myClan);
      return;
    }
  } catch (err) {
    // not in a clan — continue to listing
  }

  renderClanList();
  await clanLoadList();
}

function renderClanList() {
  const el = setHtml("clan-content", `
    <header class="clan-page-header">
      <div class="clan-page-header-copy">
        <p class="clan-eyebrow">${escapeHtml(gameT("rest.f12172752547"))}</p>
        <h1 class="clan-page-title">${escapeHtml(gameT("shortcut.clans"))}</h1>
        <p class="clan-page-subtitle">${escapeHtml(gameT("rest.14621ca89567"))}</p>
      </div>
      <button class="btn-primary clan-header-action" onclick="renderClanCreate()">
        <span class="clan-header-action-icon" aria-hidden="true">+</span>
        <span><strong>${escapeHtml(gameT("rest.1bd9db862bf4"))}</strong><small>${escapeHtml(gameT("rest.57717e825990"))}</small></span>
      </button>
    </header>

    <div class="clan-list-layout">
      <main class="clan-list-main">
        <section class="clan-surface clan-discovery-panel">
          <div class="clan-section-heading">
            <div>
              <p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.af5aec0ee2e7"))}</p>
              <h2 class="clan-section-title">${escapeHtml(gameT("rest.08cd8730c9c2"))}</h2>
            </div>
            <span class="clan-section-mark" aria-hidden="true">⌕</span>
          </div>
          <form class="clan-search-row" onsubmit="event.preventDefault(); clanSearch()">
            <label class="sr-only" for="clan-search">${escapeHtml(gameT("rest.e6d2defe7ea4"))}</label>
            <span class="clan-search-input-wrap"><span class="clan-search-icon" aria-hidden="true">⌕</span><input type="search" id="clan-search" class="input" placeholder="${escapeAttr(gameT("rest.744cbdccc848"))}" value="${escapeHtml(clanListQuery)}" autocomplete="off"></span>
            <button type="submit" class="btn-secondary">${escapeHtml(gameT("play.buscar"))}</button>
          </form>
        </section>

        <section class="clan-list-surface">
          <div class="clan-section-heading clan-list-heading">
            <div>
              <p class="clan-eyebrow">${escapeHtml(gameT("rest.204d6b6eb017"))}</p>
              <h2 class="clan-section-title">${escapeHtml(gameT("rest.8fb71e1ad89e"))}</h2>
            </div>
            <span class="clan-section-caption">${escapeHtml(gameT("rest.75fc53a2726f"))}</span>
          </div>
          <div id="clan-list" class="clan-list-grid">
            <div class="card animate-pulse"><div class="h-32"></div></div>
          </div>
        </section>
      </main>

      <aside class="clan-list-aside">
        <section class="clan-aside-card clan-ranking-promo">
          <div class="clan-aside-icon" aria-hidden="true">✦</div>
          <p class="clan-eyebrow clan-eyebrow-amber">${escapeHtml(gameT("rest.7518fb5ff072"))}</p>
          <h2 class="clan-aside-title">${escapeHtml(gameT("rest.d4d3b422462b"))}</h2>
          <p class="clan-aside-copy">${escapeHtml(gameT("rest.8809b7c48056"))}</p>
          <button class="btn-primary w-full" onclick="navigateTo('ranking', {tab: 'clans'})">${escapeHtml(gameT("rest.1c1b52346b38"))}</button>
        </section>
        <section class="clan-aside-card clan-aside-note">
          <span class="clan-aside-note-mark" aria-hidden="true">${escapeHtml("i")}</span>
          <div>
            <p class="font-bold text-sm">${escapeHtml(gameT("rest.e996d29c45ce"))}</p>
            <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.f432648f9731"))}</p>
          </div>
        </section>
      </aside>
    </div>
  `);
  return el;
}

async function clanLoadList() {
  if (clanListLoading) return;
  clanListLoading = true;

  const list = safeContent("clan-list");
  if (list && clanListPage === 0) {
    list.innerHTML = `<div class="card animate-pulse"><div class="h-32"></div></div>`;
  }

  try {
    const data = await apiGet(`/clans?query=${encodeURIComponent(clanListQuery)}&page=${clanListPage}&size=10`);
    const newEntries = data.content || [];
    clanListEntries = clanListPage === 0 ? newEntries : [...clanListEntries, ...newEntries];
    clanListHasMore = !data.last;
    clanRenderList();
  } catch (err) {
    if (list) list.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  } finally {
    clanListLoading = false;
  }
}

function clanRenderList() {
  const list = safeContent("clan-list");
  if (!list) return;

  if (clanListEntries.length === 0) {
    list.innerHTML = `<p class="text-slate-400 text-sm text-center py-8">${escapeHtml(gameT("rest.76b9d536fa0d"))}</p>`;
    return;
  }

  let html = clanListEntries.map(c => `
    <article class="clan-list-card" onclick="clanOpenDetail('${c.id}')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' ') { event.preventDefault(); clanOpenDetail('${c.id}'); }">
      <div class="clan-card-emblem" aria-hidden="true">${c.emblem ? escapeHtml(c.emblem) : "✦"}</div>
      <div class="clan-card-body">
        <div class="clan-card-title-row">
          <p class="clan-card-title">${escapeHtml(gameContentField(c, "name"))}</p>
          <span class="clan-card-tag">[${escapeHtml(c.tag)}]</span>
        </div>
        <p class="clan-card-description">${escapeHtml(gameContentField(c, "description") || gameT("rest.583d8a24557b"))}</p>
        <div class="clan-card-meta">
          <span>${escapeHtml(gameT("rest.14365f6026ab", {v6:(c.memberCount),v7:(c.maxMembers)}))}</span>
          <span>${escapeHtml(gameT("rest.b4ff3cd95309", {v8:(c.level)}))}</span>
        </div>
      </div>
      <div class="clan-card-actions">
        <button class="clan-icon-button" aria-label="${escapeAttr(gameT("rest.161e5ca4a4d9", {v9:(gameContentField(c, "name"))}))}" title="${escapeAttr(gameT("rest.b656f8a75db2"))}" onclick="event.stopPropagation(); clanShowPreview('${c.id}')">◉</button>
        <button class="btn-primary clan-card-join" onclick="event.stopPropagation(); clanJoin('${c.id}')">${escapeHtml(gameT("auth.signIn"))}</button>
      </div>
    </article>
  `).join("");

  if (clanListHasMore) {
    html += `<button class="btn-secondary clan-list-load-more" id="clan-load-more" onclick="clanLoadMore()">${escapeHtml(gameT("rest.eb48bbd37055"))}</button>`;
  }

  list.innerHTML = html;
}

function clanSearch() {
  const input = document.getElementById("clan-search");
  clanListQuery = input ? input.value : "";
  clanListPage = 0;
  clanListEntries = [];
  clanListHasMore = true;
  clanLoadList();
}

async function clanLoadMore() {
  clanListPage++;
  await clanLoadList();
}

async function clanOpenDetail(id) {
  try {
    const clan = await apiGet(`/clans/${id}`);
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanShowPreview(id) {
  try {
    const clan = await apiGet(`/clans/${id}`);
    const previewClan = {
      ...clan,
      isMember: false,
      myRole: null,
      members: Array.isArray(clan.members) ? clan.members : []
    };
    const previousClan = currentClan;
    const previousTab = currentClanTab;
    const overlay = document.createElement("div");
    overlay.id = "clan-preview-overlay";
    overlay.className = "clan-preview-overlay fixed inset-0 z-50 flex items-end justify-center";
    overlay.style.background = "rgba(0,0,0,0.6)";

    const closePreview = () => {
      overlay.remove();
      currentClan = previousClan;
      currentClanTab = previousTab;
    };
    overlay.onclick = (e) => { if (e.target === overlay) closePreview(); };

    overlay.innerHTML = `
      <div class="clan-preview-modal w-full max-w-md rounded-t-2xl p-4 pb-8" style="background:#0f172a;max-height:85vh;overflow-y:auto">
        <div class="flex justify-between items-center mb-3">
          <h3 class="font-bold text-lg">${escapeHtml(gameT("rest.83b0f10d49c9"))}</h3>
          <button type="button" class="text-slate-400 text-xl" data-clan-preview-close aria-label="${escapeAttr(gameT("rest.4826e71db2aa"))}">${escapeHtml("×")}</button>
        </div>
        <div id="clan-preview-body"></div>
      </div>
    `;

    document.body.appendChild(overlay);
    overlay.querySelector("[data-clan-preview-close]")?.addEventListener("click", closePreview);
    currentClan = previewClan;
    currentClanTab = "members";
    setHtml("clan-preview-body", renderClanDetailHtml(previewClan, { preview: true }));
    clanShowTab("members", "clan-preview-");
  } catch (err) {
    showToast(err.message, "error");
  }
}

function renderClanDetail(clan) {
  currentClan = clan;
  currentClanTab = "members";
  setHtml("clan-content", renderClanDetailHtml(clan, { preview: false }));
  clanShowTab("members");
}

function clanShowTab(tab, idPrefix = "") {
  currentClanTab = tab;
  const container = safeContent(`${idPrefix}clan-tab-content`);
  if (!container) return;

  const activeBtn = safeContent(`${idPrefix}clan-tab-${tab}`);
  const tabNav = activeBtn?.parentElement;
  (tabNav ? tabNav.querySelectorAll(".clan-tab-btn") : document.querySelectorAll(".clan-tab-btn")).forEach(b => {
    b.classList.remove("bg-cyan-600", "text-white", "is-active");
    b.classList.add("bg-slate-800", "text-slate-300");
  });
  if (activeBtn) {
    activeBtn.classList.remove("bg-slate-800", "text-slate-300");
    activeBtn.classList.add("bg-cyan-600", "text-white", "is-active");
  }

  if (tab === "members") {
    clanRenderMembersTab(idPrefix);
  } else if (tab === "upgrades") {
    clanLoadUpgrades(idPrefix);
  } else if (tab === "storage") {
    clanLoadStorage();
  } else if (tab === "missions") {
    clanLoadMissions();
  } else if (tab === "raid") {
    clanLoadRaid();
  }
}

function renderClanDetailHtml(clan, opts = {}) {
  const preview = !!opts.preview;
  const isLeader = clan.myRole && clan.myRole.role === "LEADER";
  const isOfficer = clan.myRole && clan.myRole.role === "OFFICER";
  const canManage = (isLeader || isOfficer) && !preview;

  const xpPercent = clan.xpToNextLevel > 0
    ? Math.min(100, Math.round((clan.experience / (clan.experience + clan.xpToNextLevel)) * 100))
    : 100;

  const backButton = !clan.isMember && !preview
    ? `<div class="mb-4"><button class="text-sm text-slate-400" onclick="renderClansPage()">${escapeHtml(gameT("rest.d9001543d9bc"))}</button></div>`
    : "";

  const managementButtons = !preview && clan.isMember
    ? `
      <div class="clan-management-actions">
        <p class="clan-rail-label">${escapeHtml(gameT("rest.ab784d9f50b6"))}</p>
        ${!isLeader ? `<button class="btn-secondary w-full" onclick="clanLeave('${clan.id}')">${escapeHtml(gameT("rest.f779b4ac762f"))}</button>` : ""}
        ${isLeader ? `<button class="btn-red w-full" onclick="clanDissolve('${clan.id}')">${escapeHtml(gameT("rest.0d5d4f7a3f64"))}</button>` : ""}
      </div>
    `
    : "";

  const showMemberTabs = clan.isMember && !preview;

  return `
    ${backButton}

    <section class="clan-detail-hero">
      <div class="clan-detail-identity">
        <div class="clan-detail-emblem" aria-hidden="true">${clan.emblem ? escapeHtml(clan.emblem) : "✦"}</div>
        <div class="clan-detail-identity-copy">
          <p class="clan-eyebrow ${clan.isMember ? "clan-eyebrow-cyan" : ""}">${clan.isMember ? gameT("rest.4e5fdae8303c") : gameT("rest.85d8211554ae")}</p>
          <div class="clan-detail-title-row">
            <h1 class="clan-detail-title">${escapeHtml(gameContentField(clan, "name"))}</h1>
            <span class="clan-detail-tag">[${escapeHtml(clan.tag)}]</span>
          </div>
          <p class="clan-detail-description">${escapeHtml(gameContentField(clan, "description") || gameT("rest.583d8a24557b"))}</p>
        </div>
        ${canManage ? `<button class="clan-edit-action" onclick="clanEdit('${clan.id}')"><span aria-hidden="true">✎</span> ${escapeHtml(gameT("rest.2b5f23437f58"))}</button>` : ""}
      </div>

      <div class="clan-stat-grid">
        <div class="clan-stat-card clan-stat-cyan"><span>${escapeHtml(gameT("play.nivel"))}</span><strong>${clan.level}</strong><small>${escapeHtml(gameT("rest.b75b3bb9ade8"))}</small></div>
        <div class="clan-stat-card"><span>${escapeHtml(gameT("rest.152ec8eea8ac"))}</span><strong>${clan.memberCount}/${clan.maxMembers}</strong><small>${escapeHtml(gameT("rest.7ac9a8151ff1"))}</small></div>
        <div class="clan-stat-card clan-stat-green"><span>${escapeHtml(gameT("rest.0652b50822d9"))}</span><strong>${clan.baseMaxMembers}</strong><small>${escapeHtml(gameT("rest.8660ccc5c4a8"))}</small></div>
        <div class="clan-stat-card clan-stat-amber"><span>${escapeHtml(gameT("rest.233d942ea249"))}</span><strong>+${clan.memberCapacityUpgradeLevel}</strong><small>${escapeHtml(gameT("rest.24e36a9157c4"))}</small></div>
        <div class="clan-stat-card clan-stat-purple"><span>${escapeHtml(gameT("rest.253db003746a"))}</span><strong>${Number(clan.honorMarks || 0).toLocaleString(getGameLocale())}</strong><small>${escapeHtml(gameT("rest.6a8312bb6d1e"))}</small></div>
      </div>

      <div class="clan-xp-block">
        <div class="clan-xp-heading"><span>${escapeHtml(gameT("rest.46c2ff225a82"))}</span><strong>${xpPercent}%</strong></div>
        <div class="clan-xp-track" role="progressbar" aria-valuenow="${xpPercent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("rest.b5be49c736d0", {v27:(xpPercent)}))}"><span style="width:${xpPercent}%"></span></div>
        <div class="clan-xp-meta"><span>${escapeHtml(gameT("rest.461c6977eab1", {v29:(Number(clan.experience || 0).toLocaleString(getGameLocale()))}))}</span><span>${clan.xpToNextLevel > 0 ? Number(clan.xpToNextLevel).toLocaleString(getGameLocale()) + gameT("rest.b8fa1b5c0ab2") : gameT("rest.2f65656aa6ea")}</span></div>
      </div>
    </section>

    <nav class="clan-tabs ${showMemberTabs ? "clan-tabs--full" : "clan-tabs--compact"}" aria-label="${escapeAttr(gameT("rest.ed16bb42f931"))}">
      <button id="${preview ? "clan-preview-" : ""}clan-tab-members" class="clan-tab-btn font-bold bg-cyan-600 text-white is-active" onclick="clanShowTab('members', '${preview ? "clan-preview-" : ""}')"><span aria-hidden="true">◉</span> ${escapeHtml(gameT("rest.152ec8eea8ac"))}</button>
      <button id="${preview ? "clan-preview-" : ""}clan-tab-upgrades" class="clan-tab-btn font-bold bg-slate-800 text-slate-300" onclick="clanShowTab('upgrades', '${preview ? "clan-preview-" : ""}')"><span aria-hidden="true">◇</span> ${escapeHtml(gameT("rest.944ffb06f131"))}</button>
      ${showMemberTabs ? `<button id="${preview ? "clan-preview-" : ""}clan-tab-storage" class="clan-tab-btn font-bold bg-slate-800 text-slate-300" onclick="clanShowTab('storage', '${preview ? "clan-preview-" : ""}')"><span aria-hidden="true">▣</span> ${escapeHtml(gameT("play.armazem"))}</button>` : ""}
      ${showMemberTabs ? `<button id="${preview ? "clan-preview-" : ""}clan-tab-missions" class="clan-tab-btn font-bold bg-slate-800 text-slate-300" onclick="clanShowTab('missions', '${preview ? "clan-preview-" : ""}')"><span aria-hidden="true">✦</span> ${escapeHtml(gameT("play.missoes"))}</button>` : ""}
      ${showMemberTabs ? `<button id="${preview ? "clan-preview-" : ""}clan-tab-raid" class="clan-tab-btn font-bold bg-slate-800 text-slate-300" onclick="clanShowTab('raid', '${preview ? "clan-preview-" : ""}')"><span aria-hidden="true">ϟ</span> ${escapeHtml(gameT("rest.294792e70e5c"))}</button>` : ""}
    </nav>

    <div class="clan-detail-layout ${preview ? "clan-detail-layout--preview" : ""}">
      <main id="${preview ? "clan-preview-" : ""}clan-tab-content" class="clan-tab-content"></main>
      ${!preview ? `
        <aside class="clan-detail-rail">
          ${managementButtons}
          <div class="clan-rail-card">
            <p class="clan-eyebrow clan-eyebrow-amber">${escapeHtml(gameT("rest.7518fb5ff072"))}</p>
            <h2 class="clan-rail-title">${escapeHtml(gameT("rest.d4d3b422462b"))}</h2>
            <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.703ab2c90623"))}</p>
            <button class="btn-secondary w-full mt-3" onclick="navigateTo('ranking', {tab: 'clans'})">${escapeHtml(gameT("rest.1c1b52346b38"))}</button>
          </div>
        </aside>
      ` : ""}
    </div>
  `;
}

function clanRenderMembersTab(idPrefix = "") {
  const clan = currentClan;
  if (!clan) return;
  const container = safeContent(`${idPrefix}clan-tab-content`);
  if (!container) return;

  const isLeader = clan.myRole && clan.myRole.role === "LEADER";
  const isOfficer = clan.myRole && clan.myRole.role === "OFFICER";
  const canManage = isLeader || isOfficer;
  const currentPlayerId = getPlayerId() || "";

  const membersHtml = clan.members.map(m => {
    const roleLabel = { LEADER: gameT("rest.75af883de5f8"), OFFICER: gameT("rest.45ce87990a42"), MEMBER: gameT("rest.e05fad492f2f") }[m.role] || m.role;
    const roleKey = String(m.role || "MEMBER").toLowerCase();
    const isSelf = m.id === currentPlayerId;
    const avatar = String(m.username || "?").trim().slice(0, 1).toUpperCase();
    let actions = "";
    if (canManage && !isSelf && m.role !== "LEADER") {
      if (isLeader && m.role === "MEMBER") {
        actions += `<button class="clan-action-link clan-action-cyan" data-clan-action="promote" data-clan-id="${escapeAttr(clan.id)}" data-clan-username="${escapeAttr(m.username)}">${escapeHtml(gameT("rest.f13f2d9fdcf2"))}</button>`;
      }
      if (isLeader && m.role === "OFFICER") {
        actions += `<button class="clan-action-link clan-action-amber" data-clan-action="demote" data-clan-id="${escapeAttr(clan.id)}" data-clan-username="${escapeAttr(m.username)}">${escapeHtml(gameT("rest.48a441792913"))}</button>`;
      }
      if ((isLeader && m.role !== "LEADER") || (isOfficer && m.role === "MEMBER")) {
        actions += `<button class="clan-action-link clan-action-red" data-clan-action="kick" data-clan-id="${escapeAttr(clan.id)}" data-clan-username="${escapeAttr(m.username)}">${escapeHtml(gameT("rest.c58db7051c58"))}</button>`;
      }
      if (isLeader) {
        actions += `<button class="clan-action-link clan-action-amber" data-clan-action="transfer" data-clan-id="${escapeAttr(clan.id)}" data-clan-username="${escapeAttr(m.username)}">${escapeHtml(gameT("rest.b8e878f90943"))}</button>`;
      }
    }
    return `
      <article class="clan-member-card">
        <div class="clan-member-avatar" aria-hidden="true">${escapeHtml(avatar)}</div>
        <div class="clan-member-identity">
          <div class="clan-member-name-row">
            <p class="clan-member-name">${escapeHtml(m.username)}</p>
            ${isSelf ? `<span class="clan-member-self">${escapeHtml(gameT("rest.281007a88312"))}</span>` : ""}
          </div>
          <div class="clan-member-meta">
            <span class="clan-member-role clan-role-${roleKey}">${escapeHtml(roleLabel)}</span>
            ${m.activeDigimonPower ? `<span>${escapeHtml(gameT("rest.39ac58d22f79", {v0:(Number(m.activeDigimonPower).toLocaleString(getGameLocale()))}))}</span>` : `<span>${escapeHtml(gameT("rest.042b7931d87e"))}</span>`}
          </div>
        </div>
        <div class="clan-member-actions">${actions || `<span class="clan-member-muted">—</span>`}</div>
      </article>
    `;
  }).join("");

  const inviteHtml = canManage ? `
    <form class="clan-invite-card" onsubmit="clanInvite(event, '${clan.id}')">
      <div class="clan-section-heading">
        <div><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.e028cca66a7b"))}</p><p class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.c850394ad536"))}</p></div>
        <span class="clan-section-mark" aria-hidden="true">+</span>
      </div>
      <p class="text-xs text-slate-400 mt-2 mb-3">${escapeHtml(gameT("rest.3334c0d5d605"))}</p>
      <div class="clan-inline-form">
        <input id="clan-invite-username" class="input" maxlength="30" required placeholder="${escapeAttr(gameT("rest.b644477e0672"))}">
        <button class="btn-primary" type="submit">${escapeHtml(gameT("rest.65c996201d28"))}</button>
      </div>
    </form>
  ` : "";
  container.innerHTML = `${inviteHtml}<div class="clan-tab-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.fdf9434d4102"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.152ec8eea8ac"))}</h2></div><span class="clan-section-count">${clan.members.length}</span></div><div class="clan-members-grid">${membersHtml}</div>`;
  container.querySelectorAll("[data-clan-action]").forEach(button => {
    const action = button.dataset.clanAction;
    const id = button.dataset.clanId;
    const username = button.dataset.clanUsername;
    button.addEventListener("click", () => clanActionHandlers[action]?.(id, username));
  });
}

async function clanLoadUpgrades(idPrefix = "") {
  const clan = currentClan;
  const container = safeContent(`${idPrefix}clan-tab-content`);
  if (!container || !clan) return;
  container.innerHTML = `<div class="card animate-pulse"><div class="h-24"></div></div>`;

  try {
    const upgrades = await apiGet(`/clans/${clan.id}/upgrades`);
    const isPublicReadOnly = !clan.isMember || !clan.id || !currentClan || String(clan.id) !== String(currentClan.id);
    const isLeader = !isPublicReadOnly && clan.myRole && clan.myRole.role === "LEADER";
    const upgradeCaption = isPublicReadOnly ? gameT("rest.db32fd8a4716") : gameT("rest.0b6dd265b169");

    let html = `<div class="clan-tab-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.5ffbd030a30f"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.944ffb06f131"))}</h2></div><span class="clan-section-caption">${upgradeCaption}</span></div>`;
    if (upgrades.length === 0) {
      html += `<p class="text-slate-400 text-sm">${escapeHtml(gameT("rest.c3da4820880e"))}</p>`;
    } else if (isPublicReadOnly) {
      html += `<div class="clan-upgrades-public-list">${upgrades.map(u => `
        <article class="clan-upgrade-public-row">
          <span class="clan-upgrade-public-icon" aria-hidden="true">${u.maxed ? "✓" : "◇"}</span>
          <p class="clan-upgrade-public-name">${escapeHtml(gameContentField(u, "name"))}</p>
          <strong class="clan-upgrade-public-level">${escapeHtml(gameT("rest.35dbfc13e369", {v2:(Number(u.currentLevel || 0))}))}</strong>
        </article>
      `).join("")}</div>`;
    } else {
      html += `<div class="clan-upgrades-grid">${upgrades.map(u => {
        const locked = !u.unlocked;
        const maxed = u.maxed;
        const canBuy = isLeader && u.unlocked && !maxed && clan.honorMarks >= u.nextCostHonorMarks;
        return `
          <article class="clan-upgrade-card ${locked ? 'is-locked' : ''}">
            <div class="clan-upgrade-heading">
              <div class="clan-upgrade-icon" aria-hidden="true">${locked ? "◇" : maxed ? "✓" : "↗"}</div>
              <div class="min-w-0"><p class="clan-upgrade-name">${escapeHtml(gameContentField(u, "name"))}</p><p class="clan-upgrade-level">${escapeHtml(gameT("rest.5417092c736f", {v3:(u.currentLevel),v4:(u.maxLevel)}))}</p></div>
              <div class="clan-upgrade-status">
                ${locked ? `<span>${escapeHtml(gameT("rest.6ebec81f3d6e", {v0:(u.unlockedAtClanLevel)}))}</span>` : ""}
                ${!locked && !maxed ? `<strong class="${canBuy ? 'is-affordable' : ''}">${escapeHtml(gameT("rest.e8628f846579", {v1:(Number(u.nextCostHonorMarks).toLocaleString(getGameLocale()))}))}</strong>` : ""}
                ${maxed ? `<strong class="is-maxed">${escapeHtml(gameT("play.max"))}</strong>` : ""}
              </div>
            </div>
            <p class="clan-upgrade-description">${escapeHtml(gameContentField(u, "description") || "")}</p>
            <div class="clan-upgrade-effect"><span>${escapeHtml(gameT("rest.c8aded57d61f"))}</span><strong>${formatEffect(u)}</strong></div>
            ${isPublicReadOnly ? `<div class="clan-upgrade-readonly" role="note"><span aria-hidden="true">◉</span><span>${escapeHtml(gameT("rest.b8dfdf55075b"))}</span></div>` : isLeader && !locked && !maxed ? `
              <button class="btn-primary w-full clan-upgrade-action ${canBuy ? '' : 'opacity-50 cursor-not-allowed'}"
                ${canBuy ? `onclick="clanBuyUpgrade('${clan.id}', '${escapeHtml(u.code)}')"` : 'disabled'}>
                ${escapeHtml(gameT("rest.543442e21836", {v2:(Number(u.nextCostHonorMarks).toLocaleString(getGameLocale()))}))}
              </button>
            ` : ""}
          </article>
        `;
      }).join("")}</div>`;
    }
    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

function formatEffect(u) {
  if (u.code === "MAX_ENERGY_BONUS" || u.code === "MEMBER_CAPACITY" || u.code === "CLAN_STORAGE_CAPACITY") {
    return `+${Math.round(u.totalEffect)}${u.code === "CLAN_STORAGE_CAPACITY" ? " slots" : ""}`;
  }
  return `+${(u.totalEffect * 100).toFixed(0)}%`;
}

async function clanBuyUpgrade(clanId, code) {
  const canManageCurrentClan = currentClan
    && currentClan.isMember
    && String(currentClan.id) === String(clanId)
    && currentClan.myRole
    && currentClan.myRole.role === "LEADER";
  if (!canManageCurrentClan) {
    showToast(gameT("rest.d74bad26339d"), "error");
    return;
  }

  try {
    await apiPost(`/clans/${clanId}/upgrades/${encodeURIComponent(code)}/buy`);
    showToast(gameT("rest.04407d183f96"), "success");
    const clan = await apiGet(`/clans/${clanId}`);
    renderClanDetail(clan);
    clanShowTab("upgrades");
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanLoadStorage() {
  const clan = currentClan;
  const container = safeContent("clan-tab-content");
  if (!container || !clan) return;
  container.innerHTML = `<div class="card animate-pulse"><div class="h-48"></div></div>`;

  try {
    const [storage, inventory] = await Promise.all([
      apiGet(`/clans/${clan.id}/storage`),
      apiGet("/inventory")
    ]);
    const isLeader = clan.myRole && clan.myRole.role === "LEADER";
    const isOfficer = clan.myRole && clan.myRole.role === "OFFICER";
    const canWithdraw = isLeader || isOfficer;
    const depositableItems = (inventory || []).filter(item => item.quantity > 0 && item.itemDefinition && item.itemDefinition.tradable && item.itemDefinition.id);
    clanStorageDepositItems = depositableItems;
    clanStorageDepositSelectedItemId = null;
    clanStorageHistory = Array.isArray(storage.history) ? storage.history : [];
    clanStorageHistoryPage = 0;
    clanStorageItems = Array.isArray(storage.items) ? storage.items : [];
    clanStorageItemsSearch = "";
    clanStorageItemsPage = 0;

    let html = `
      <div class="clan-tab-heading clan-storage-heading">
        <div><p class="clan-eyebrow">${escapeHtml(gameT("rest.8e240b40e6b4"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.d98bcf0154a7"))}</h2></div>
        <span class="clan-storage-capacity-label">${escapeHtml(gameT("rest.380454a94b5b", {v2:(storage.usedSlots),v3:(storage.capacity)}))}</span>
      </div>
      <div class="clan-storage-overview-grid">
        <section class="clan-storage-capacity-card">
          <div class="clan-storage-card-heading"><div><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.e7d99c63db89"))}</p><p class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.24277224466f"))}</p></div><strong>${escapeHtml(gameT("rest.1f072f168405", {v6:(storage.availableSlots)}))}</strong></div>
          <div class="clan-xp-track clan-storage-progress"><span style="width:${storage.capacity ? Math.min(100, Math.round(storage.usedSlots / storage.capacity * 100)) : 0}%"></span></div>
          <p class="clan-storage-progress-meta">${escapeHtml(gameT("rest.1c6eebfdeed9", {v8:(storage.usedSlots),v9:(storage.capacity)}))}</p>
        </section>
        <section class="clan-storage-deposit-card">
          <div class="clan-storage-card-heading"><div><p class="clan-eyebrow clan-eyebrow-amber">${escapeHtml(gameT("rest.fb26c338e005"))}</p><p class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.55ad4073c522"))}</p></div><span class="clan-section-mark" aria-hidden="true">↗</span></div>
          <p class="text-xs text-slate-400 mt-2">${escapeHtml(gameT("rest.4ea7117d2020"))}</p>
          <div class="clan-storage-deposit-footer"><span class="text-xs text-slate-500">${depositableItems.length ? gameT("rest.32e6b3e775b2") : gameT("rest.3244eddc59c8")}</span><button type="button" class="btn-primary text-sm" ${depositableItems.length ? "" : "disabled"} onclick="clanOpenStorageDepositModal()">${escapeHtml(gameT("rest.2bab953c8640"))}</button></div>
        </section>
      </div>
    `;

    html += `
      <section class="clan-storage-items-panel">
        <div class="clan-tab-heading clan-storage-items-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.14f01d02f88e"))}</p><h3 class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.2cfaa77475d9"))}</h3></div><span class="clan-section-caption">${clanStorageItems.length} ${clanStorageItems.length === 1 ? gameT("rest.5b3f07a9f67b") : gameT("rest.0f52235020b0")}</span></div>
        <form id="clan-storage-items-search-form" class="clan-search-row clan-storage-search-row" onsubmit="clanStorageSearchItems(event)">
          <label class="sr-only" for="clan-storage-items-search">${escapeHtml(gameT("rest.9fb9bb00905e"))}</label>
          <span class="clan-search-input-wrap"><span class="clan-search-icon" aria-hidden="true">⌕</span><input id="clan-storage-items-search" class="input" type="search" placeholder="${escapeAttr(gameT("rest.06627966cd10"))}" aria-label="${escapeAttr(gameT("rest.9fb9bb00905e"))}" autocomplete="off"></span>
          <button type="submit" class="btn-primary">${escapeHtml(gameT("play.buscar"))}</button>
        </form>
        <div id="clan-storage-items-list">${clanStorageRenderItemsHtml()}</div>
      </section>
    `;

    html += `<details class="clan-storage-history"><summary class="cursor-pointer font-bold text-sm">${escapeHtml(gameT("rest.bdf2fa82e317"))}</summary><div id="clan-storage-history-list" class="mt-3">${clanStorageRenderHistoryHtml()}</div></details>`;
    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

function clanStorageFilteredItems() {
  if (!clanStorageItemsSearch) return clanStorageItems;
  return clanStorageItems.filter(item => {
    return [item.name, item.code, item.category]
      .filter(Boolean)
      .some(value => String(value).toLowerCase().includes(clanStorageItemsSearch));
  });
}

function clanStorageRenderItemsHtml() {
  const filteredItems = clanStorageFilteredItems();
  if (filteredItems.length === 0) {
    return clanStorageItems.length === 0
      ? `<p class="text-slate-400 text-sm mb-4">${escapeHtml(gameT("rest.b4a874380444"))}</p>`
      : `<p class="text-slate-500 text-sm mb-4">${escapeHtml(gameT("rest.4857af0fe46d"))}</p>`;
  }

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / clanStorageItemsPageSize));
  clanStorageItemsPage = Math.min(clanStorageItemsPage, totalPages - 1);
  const start = clanStorageItemsPage * clanStorageItemsPageSize;
  const pageItems = filteredItems.slice(start, start + clanStorageItemsPageSize);
  const end = start + pageItems.length;
  const itemLabel = filteredItems.length === 1 ? "item" : "itens";
  const canWithdraw = currentClan && currentClan.myRole && ["LEADER", "OFFICER"].includes(currentClan.myRole.role);
  const clanId = currentClan ? currentClan.id : "";
  const rows = pageItems.map(item => `
    <article class="clan-storage-item-card">
      ${item.icon ? `<img src="${escapeAttr(item.icon)}" class="clan-storage-item-icon" alt="" onerror="this.style.display='none'">` : `<span class="clan-storage-item-icon clan-storage-item-icon-fallback" aria-hidden="true">▣</span>`}
      <div class="clan-storage-item-body">
        <p class="clan-storage-item-name">${escapeHtml(gameContentField(item, "name") || item.code)}</p>
        <p class="clan-storage-item-meta">${escapeHtml(gameT("rest.4ad6b2483170", {v2:(Number(item.quantity).toLocaleString(getGameLocale())),v3:(item.maxStack ? `/${Number(item.maxStack).toLocaleString(getGameLocale())}` : "")}))}</p>
      </div>
      ${canWithdraw ? `<button class="btn-secondary clan-storage-withdraw" onclick="clanStorageWithdraw('${clanId}', ${item.itemDefinitionId}, '${escapeAttr(gameContentField(item, "name") || item.code)}', ${item.quantity})">${escapeHtml(gameT("rest.a8e1962115cd"))}</button>` : ""}
    </article>
  `).join("");

  return `
    <div class="clan-storage-pagination-toolbar clan-storage-items-pagination flex flex-wrap items-center justify-between gap-2">
      <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.563624b3d38e", {v0:(start + 1),v1:(end),v2:(filteredItems.length),v3:(itemLabel)}))}</p>
      ${totalPages > 1 ? `
        <div class="clan-storage-pagination-controls flex items-center gap-2">
          <button type="button" class="btn-secondary text-xs" onclick="clanStorageChangeItemsPage(-1)" ${clanStorageItemsPage === 0 ? "disabled" : ""}>${escapeHtml(gameT("play.anterior"))}</button>
          <span class="text-xs text-slate-400 whitespace-nowrap">${clanStorageItemsPage + 1}/${totalPages}</span>
          <button type="button" class="btn-secondary text-xs" onclick="clanStorageChangeItemsPage(1)" ${clanStorageItemsPage >= totalPages - 1 ? "disabled" : ""}>${escapeHtml(gameT("play.proxima"))}</button>
        </div>
      ` : ""}
    </div>
    <div>${rows}</div>
  `;
}

function clanStorageSearchItems(event) {
  event.preventDefault();
  clanStorageItemsSearch = document.getElementById("clan-storage-items-search")?.value.trim().toLowerCase() || "";
  clanStorageItemsPage = 0;
  const container = document.getElementById("clan-storage-items-list");
  if (container) container.innerHTML = clanStorageRenderItemsHtml();
}

function clanStorageChangeItemsPage(delta) {
  const filteredItems = clanStorageFilteredItems();
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / clanStorageItemsPageSize));
  clanStorageItemsPage = Math.max(0, Math.min(totalPages - 1, clanStorageItemsPage + delta));
  const container = document.getElementById("clan-storage-items-list");
  if (container) container.innerHTML = clanStorageRenderItemsHtml();
}

function clanStorageRenderHistoryHtml() {
  if (clanStorageHistory.length === 0) {
    return `<p class="text-slate-500 text-xs">${escapeHtml(gameT("rest.5b847d642f01"))}</p>`;
  }

  const totalPages = Math.max(1, Math.ceil(clanStorageHistory.length / clanStorageHistoryPageSize));
  clanStorageHistoryPage = Math.min(clanStorageHistoryPage, totalPages - 1);
  const start = clanStorageHistoryPage * clanStorageHistoryPageSize;
  const pageEntries = clanStorageHistory.slice(start, start + clanStorageHistoryPageSize);
  const end = start + pageEntries.length;
  const rows = pageEntries.map(entry => `
    <article class="clan-history-row">
      <div class="clan-history-action ${entry.action === "DEPOSIT" ? "is-deposit" : "is-withdraw"}"><span aria-hidden="true">${entry.action === "DEPOSIT" ? "↓" : "↑"}</span>${entry.action === "DEPOSIT" ? gameT("rest.3b8f3be09583") : gameT("rest.d4e32d58e24e")}</div>
      <div class="clan-history-copy"><strong>${escapeHtml(gameContentField(entry, "itemName"))}</strong><span>${escapeHtml(gameT("rest.78477d83cf5c", {v4:(entry.actorUsername),v5:(entry.quantity)}))}</span></div>
      <time class="clan-history-date">${new Date(entry.createdAt).toLocaleString(getGameLocale())}</time>
    </article>
  `).join("");

  return `
    <div class="clan-storage-pagination-toolbar clan-storage-history-pagination flex items-center justify-between gap-3">
      <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.95925e2da6c1", {v0:(start + 1),v1:(end),v2:(clanStorageHistory.length)}))}</p>
      ${totalPages > 1 ? `
        <div class="clan-storage-pagination-controls flex items-center gap-2">
          <button type="button" class="btn-secondary text-xs" onclick="clanStorageChangeHistoryPage(-1)" ${clanStorageHistoryPage === 0 ? "disabled" : ""}>${escapeHtml(gameT("play.anterior"))}</button>
          <span class="text-xs text-slate-400 whitespace-nowrap">${clanStorageHistoryPage + 1}/${totalPages}</span>
          <button type="button" class="btn-secondary text-xs" onclick="clanStorageChangeHistoryPage(1)" ${clanStorageHistoryPage >= totalPages - 1 ? "disabled" : ""}>${escapeHtml(gameT("play.proxima"))}</button>
        </div>
      ` : ""}
    </div>
    <div>${rows}</div>
  `;
}

function clanStorageChangeHistoryPage(delta) {
  const totalPages = Math.max(1, Math.ceil(clanStorageHistory.length / clanStorageHistoryPageSize));
  clanStorageHistoryPage = Math.max(0, Math.min(totalPages - 1, clanStorageHistoryPage + delta));
  const container = document.getElementById("clan-storage-history-list");
  if (container) container.innerHTML = clanStorageRenderHistoryHtml();
}

async function clanStorageDeposit(event, clanId) {
  event.preventDefault();
  const itemDefinitionId = Number(document.getElementById("clan-storage-deposit-item")?.value);
  const quantity = Number(document.getElementById("clan-storage-deposit-quantity")?.value);
  const item = clanStorageDepositItems.find(entry => Number(entry.itemDefinition?.id) === itemDefinitionId);
  if (!item || !Number.isInteger(itemDefinitionId) || itemDefinitionId <= 0) {
    showToast(gameT("rest.32cf60175b8f"), "error");
    return;
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > item.quantity) {
    showToast(gameT("rest.3f73c41b4fec"), "error");
    return;
  }

  const button = document.getElementById("clan-storage-deposit-submit");
  if (button) {
    button.disabled = true;
    button.textContent = gameT("rest.ab8885231702");
  }
  try {
    await apiPost(`/clans/${clanId}/storage/deposit`, { itemDefinitionId, quantity });
    showToast(gameT("rest.ee356a32843b"), "success");
    clanCloseStorageDepositModal();
    await clanLoadStorage();
  } catch (err) {
    showToast(err.message, "error");
    if (button) {
      button.disabled = false;
      button.textContent = gameT("rest.55ad4073c522");
    }
  }
}

function clanOpenStorageDepositModal() {
  if (!clanStorageDepositItems.length || document.getElementById("clan-storage-deposit-modal")) return;
  clanStorageDepositSearch = "";
  clanStorageDepositPage = 0;
  clanStorageDepositSelectedItemId = null;

  const overlay = document.createElement("div");
  overlay.id = "clan-storage-deposit-modal";
  overlay.className = "shop-modal-overlay";
  overlay.innerHTML = `
    <div class="shop-modal auction-item-modal clan-storage-deposit-modal" role="dialog" aria-modal="true" aria-labelledby="clan-storage-deposit-modal-title">
      <div class="flex items-start justify-between gap-4 mb-5">
        <div>
          <h3 id="clan-storage-deposit-modal-title" class="text-xl font-bold">${escapeHtml(gameT("rest.55ad4073c522"))}</h3>
          <p class="text-sm text-slate-400 mt-1">${escapeHtml(gameT("rest.5e3a1da78927"))}</p>
        </div>
        <button type="button" class="text-slate-400 hover:text-white text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" data-clan-storage-deposit-close>${escapeHtml("×")}</button>
      </div>
      <label class="block text-xs text-slate-400 mb-2" for="clan-storage-deposit-search">${escapeHtml(gameT("rest.0a0a850f9863"))}</label>
      <input id="clan-storage-deposit-search" class="input mb-4" type="search" placeholder="${escapeAttr(gameT("rest.8879c0039a31"))}" autocomplete="off">
      <div id="clan-storage-deposit-modal-results" class="space-y-2 min-h-48"></div>
      <div id="clan-storage-deposit-selected" class="mt-4"></div>
      <form id="clan-storage-deposit-form" class="mt-4 border-t border-slate-800 pt-4">
        <label class="block text-xs text-slate-400" for="clan-storage-deposit-quantity">${escapeHtml(gameT("play.quantidade"))}</label>
        <input id="clan-storage-deposit-item" type="hidden">
        <input id="clan-storage-deposit-quantity" class="input w-full mt-1" type="number" min="1" value="1" required disabled>
        <button id="clan-storage-deposit-submit" class="btn-primary w-full mt-3" type="submit" disabled>${escapeHtml(gameT("rest.55ad4073c522"))}</button>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector("[data-clan-storage-deposit-close]").addEventListener("click", clanCloseStorageDepositModal);
  overlay.querySelector("#clan-storage-deposit-search").addEventListener("input", event => {
    clanStorageDepositSearch = event.target.value.trim().toLowerCase();
    clanStorageDepositPage = 0;
    clanStorageRenderDepositModalResults();
  });
  overlay.querySelector("#clan-storage-deposit-form").addEventListener("submit", event => clanStorageDeposit(event, currentClan.id));
  overlay.addEventListener("click", event => { if (event.target === overlay) clanCloseStorageDepositModal(); });
  document.addEventListener("keydown", clanHandleStorageDepositModalKeydown);
  clanStorageRenderDepositModalResults();
  clanStorageRenderDepositSelection();
  overlay.querySelector("#clan-storage-deposit-search").focus();
}

function clanHandleStorageDepositModalKeydown(event) {
  if (event.key === "Escape") clanCloseStorageDepositModal();
}

function clanCloseStorageDepositModal() {
  document.getElementById("clan-storage-deposit-modal")?.remove();
  document.removeEventListener("keydown", clanHandleStorageDepositModalKeydown);
}

function clanStorageFilteredDepositItems() {
  if (!clanStorageDepositSearch) return clanStorageDepositItems;
  return clanStorageDepositItems.filter(item => {
    const definition = item.itemDefinition || {};
    return [definition.name, definition.code, definition.category]
      .filter(Boolean)
      .some(value => String(value).toLowerCase().includes(clanStorageDepositSearch));
  });
}

function clanStorageChangeDepositPage(delta) {
  const filteredItems = clanStorageFilteredDepositItems();
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / clanStorageDepositPageSize));
  clanStorageDepositPage = Math.max(0, Math.min(totalPages - 1, clanStorageDepositPage + delta));
  clanStorageRenderDepositModalResults();
}

function clanStorageRenderDepositModalResults() {
  const container = document.getElementById("clan-storage-deposit-modal-results");
  if (!container) return;

  const filteredItems = clanStorageFilteredDepositItems();
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / clanStorageDepositPageSize));
  clanStorageDepositPage = Math.min(clanStorageDepositPage, totalPages - 1);
  const start = clanStorageDepositPage * clanStorageDepositPageSize;
  const pageItems = filteredItems.slice(start, start + clanStorageDepositPageSize);
  const results = pageItems.length
    ? pageItems.map(item => {
      const definition = item.itemDefinition || {};
      const itemId = Number(definition.id);
      const selected = itemId === Number(clanStorageDepositSelectedItemId);
      return `
        <button type="button" class="card-sm w-full text-left clan-storage-deposit-option overflow-hidden ${selected ? "border-cyan-500 bg-cyan-950/30" : "hover:border-cyan-600"}" data-clan-storage-deposit-item-id="${escapeAttr(String(itemId))}">
          <div class="clan-storage-deposit-option-layout">
            <span class="w-9 h-9 shrink-0 rounded-lg bg-slate-800 flex items-center justify-center">${clanStorageDepositItemIcon(item)}</span>
            <span class="clan-storage-deposit-option-details">
              <span class="clan-storage-deposit-option-name text-cyan-300 font-medium">${escapeHtml(gameContentField(definition, "name") || definition.code || gameT("rest.ecdda59aea5e"))}</span>
              <span class="clan-storage-deposit-option-meta text-xs text-slate-500">${escapeHtml(gameT("rest.75be0c7aff86", {v4:(clanStorageDepositCategoryLabel(definition.category)),v5:(Number(item.quantity).toLocaleString(getGameLocale()))}))}</span>
            </span>
            <span class="clan-storage-deposit-option-action text-xs text-slate-400">${selected ? gameT("rest.995a3d979245") : gameT("play.selecionar")}</span>
          </div>
        </button>
      `;
    }).join("")
    : `<p class="text-sm text-slate-500 py-6 text-center">${escapeHtml(gameT("rest.648f48454e61"))}</p>`;

  container.innerHTML = `
    <div class="clan-storage-pagination-toolbar clan-storage-deposit-pagination flex items-center justify-between gap-3">
      <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.a5d9a16ccf3d", {v0:(filteredItems.length)}))}</p>
      ${totalPages > 1 ? `
        <div class="clan-storage-pagination-controls flex items-center gap-2">
          <button type="button" class="btn-secondary text-xs" data-clan-storage-deposit-page="-1" ${clanStorageDepositPage === 0 ? "disabled" : ""}>${escapeHtml(gameT("play.anterior"))}</button>
          <span class="text-xs text-slate-400 whitespace-nowrap">${clanStorageDepositPage + 1}/${totalPages}</span>
          <button type="button" class="btn-secondary text-xs" data-clan-storage-deposit-page="1" ${clanStorageDepositPage >= totalPages - 1 ? "disabled" : ""}>${escapeHtml(gameT("play.proxima"))}</button>
        </div>
      ` : ""}
    </div>
    <div class="space-y-2">${results}</div>
  `;

  container.querySelectorAll("[data-clan-storage-deposit-page]").forEach(button => {
    button.addEventListener("click", () => clanStorageChangeDepositPage(Number(button.dataset.clanStorageDepositPage)));
  });
  container.querySelectorAll("[data-clan-storage-deposit-item-id]").forEach(button => {
    button.addEventListener("click", () => clanStorageSelectDepositItem(button.dataset.clanStorageDepositItemId));
  });
}

function clanStorageDepositCategoryLabel(category) {
  return {
    CONSUMABLE: gameT("play.consumivel"),
    MATERIAL: "Material",
    EVOLUTION_MATERIAL: gameT("play.material.de.evolucao"),
    FRAGMENT: gameT("rest.6d73a0a0f7b6"),
    DIGITAMA: "Digitama",
    INCUBATOR: gameT("rest.6ee3551d1fda"),
    CHEST: gameT("play.bau")
  }[String(category || "").toUpperCase()] || gameT("rest.04fd09ab8913");
}

function clanStorageDepositItemIcon(item) {
  const definition = item.itemDefinition || {};
  const icon = String(definition.icon || "").trim();
  const isImageUrl = icon.startsWith("http://")
    || icon.startsWith("https://")
    || icon.startsWith("/")
    || icon.startsWith("./")
    || icon.startsWith("../")
    || icon.startsWith("assets/")
    || /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(icon);
  if (isImageUrl) {
    return `<img src="${escapeAttr(icon)}" alt="" class="w-7 h-7 object-contain" onerror="this.style.display='none'">`;
  }

  const emojiByIcon = {
    xp_disc_15: "💿",
    xp_disc_20: "💿",
    xp_disc_30: "💿",
    incubation_slot_unlock: "🔓",
    training_stone: "💎",
    potion_small: "🧪",
    data_core: "🔮",
    digitama_starter: "🥚",
    incubator_common: "📦",
    incubator_rare: "📦",
    incubator_epic: "📦"
  };
  const emojiByCategory = {
    CONSUMABLE: "🧪",
    MATERIAL: "🧱",
    EVOLUTION_MATERIAL: "🧬",
    FRAGMENT: "🧩",
    DIGITAMA: "🥚",
    INCUBATOR: "📦",
    CHEST: renderChestIcon("w-6 h-6")
  };
  const emoji = emojiByIcon[icon.toLowerCase()] || emojiByCategory[String(definition.category || "").toUpperCase()] || "📦";
  return `<span class="text-xl leading-none" aria-hidden="true">${emoji}</span>`;
}

function clanStorageSelectDepositItem(itemDefinitionId) {
  const item = clanStorageDepositItems.find(entry => Number(entry.itemDefinition?.id) === Number(itemDefinitionId));
  if (!item) return;
  clanStorageDepositSelectedItemId = Number(item.itemDefinition.id);
  const hiddenInput = document.getElementById("clan-storage-deposit-item");
  if (hiddenInput) hiddenInput.value = item.itemDefinition.id;
  clanStorageRenderDepositModalResults();
  clanStorageRenderDepositSelection();
}

function clanStorageRenderDepositSelection() {
  const container = document.getElementById("clan-storage-deposit-selected");
  const quantityInput = document.getElementById("clan-storage-deposit-quantity");
  const submitButton = document.getElementById("clan-storage-deposit-submit");
  if (!container || !quantityInput || !submitButton) return;

  const item = clanStorageDepositItems.find(entry => Number(entry.itemDefinition?.id) === Number(clanStorageDepositSelectedItemId));
  if (!item) {
    container.innerHTML = `<p class="text-xs text-slate-500">${escapeHtml(gameT("rest.9afd998303e6"))}</p>`;
    quantityInput.value = "1";
    quantityInput.removeAttribute("max");
    quantityInput.disabled = true;
    submitButton.disabled = true;
    return;
  }

  const definition = item.itemDefinition || {};
  container.innerHTML = `
    <div class="card-sm flex items-center gap-3 border-cyan-800 bg-cyan-950/30">
      <span class="w-9 h-9 shrink-0 rounded-lg bg-slate-800 flex items-center justify-center">${clanStorageDepositItemIcon(item)}</span>
      <div class="min-w-0">
        <p class="font-semibold text-cyan-200 truncate">${escapeHtml(gameContentField(definition, "name") || definition.code || gameT("rest.ecdda59aea5e"))}</p>
        <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.d2b7332d0403", {v2:(Number(item.quantity).toLocaleString(getGameLocale()))}))}</p>
      </div>
      <span class="text-xs text-cyan-300 shrink-0">${escapeHtml(gameT("rest.995a3d979245"))}</span>
    </div>
  `;
  quantityInput.max = String(item.quantity);
  quantityInput.disabled = false;
  if (!quantityInput.value || Number(quantityInput.value) > item.quantity) quantityInput.value = "1";
  submitButton.disabled = false;
}

async function clanStorageWithdraw(clanId, itemDefinitionId, itemName, availableQuantity) {
  const value = window.prompt(gameT("rest.a5862bf76325", {v0:(itemName),v1:(availableQuantity)}), "1");
  if (value === null) return;
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > availableQuantity) {
    showToast(gameT("rest.3f73c41b4fec"), "error");
    return;
  }
  try {
    await apiPost(`/clans/${clanId}/storage/withdraw`, { itemDefinitionId, quantity });
    showToast(gameT("rest.3ec30a23aeec"), "success");
    await clanLoadStorage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanLoadMissions() {
  const clan = currentClan;
  const container = safeContent("clan-tab-content");
  if (!container || !clan) return;
  container.innerHTML = `<div class="card animate-pulse"><div class="h-24"></div></div>`;

  try {
    const [catalog, myMission, ranking] = await Promise.all([
      apiGet("/clan-missions"),
      apiGet("/clan-missions/me").catch(() => null),
      apiGet("/clan-missions/ranking").catch(() => [])
    ]);

    const hasActive = myMission && myMission.status !== "CLAIMED";

    let html = `
      <div class="clan-missions-section">
        <div class="clan-tab-heading clan-missions-heading">
          <div>
            <p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.77b8d9c3456f"))}</p>
            <h2 class="clan-section-title">${escapeHtml(gameT("rest.322acb42c4e1"))}</h2>
          </div>
          <span class="clan-section-count">${catalog.length}</span>
        </div>
    `;

    if (hasActive) {
      html += renderPlayerMission(myMission);
    }

    html += `<div class="clan-missions-grid">`;
    html += catalog.map(m => {
      const active = myMission && myMission.missionId === m.id && myMission.status !== "CLAIMED";
      const doneToday = m.alreadyAccepted && !active;
      const locked = !active && !doneToday && m.minClanLevel > clan.level;
      const canAccept = !hasActive && !doneToday && !active && !locked;
      const missionStateClass = active ? "is-active" : doneToday ? "is-done" : locked ? "is-locked" : "";
      const stateHtml = active
        ? `<span class="clan-mission-status clan-status-cyan"><span class="clan-status-dot"></span>${escapeHtml(gameT("rest.91265a168bfd"))}</span>`
        : doneToday
          ? `<span class="clan-mission-status clan-status-muted">${escapeHtml(gameT("rest.5a18d2097354"))}</span>`
          : locked
            ? `<span class="clan-mission-status clan-status-amber">${escapeHtml(gameT("rest.7055345707b2", {v0:(m.minClanLevel)}))}</span>`
            : `<span class="clan-mission-status clan-status-green"><span class="clan-status-dot"></span>${escapeHtml(gameT("play.disponivel"))}</span>`;
      return `
        <article class="clan-mission-card ${missionStateClass}">
          <div class="clan-mission-card-topline">
            <span class="clan-mission-type">${escapeHtml(formatObjective(m.objectiveType).replace(/:$/, ""))}</span>
            ${stateHtml}
          </div>
          <div class="clan-mission-card-body">
            <h3 class="clan-mission-title">${escapeHtml(gameContentField(m, "title"))}</h3>
            <p class="clan-mission-description">${escapeHtml(gameContentField(m, "description") || gameT("play.sem.descricao.disponivel"))}</p>
          </div>
          <div class="clan-mission-specs">
            <div class="clan-mission-spec"><span>${escapeHtml(gameT("rest.fb097b23d223"))}</span><strong>${formatObjective(m.objectiveType)} ${Number(m.targetValue).toLocaleString(getGameLocale())}</strong></div>
            <div class="clan-mission-spec"><span>${escapeHtml(gameT("rest.ba230f249f6a"))}</span><strong>${escapeHtml(gameT("rest.633614949262", {v9:(Number(m.minHonorMarksReward).toLocaleString(getGameLocale())),v10:(Number(m.maxHonorMarksReward).toLocaleString(getGameLocale()))}))}</strong><small>${escapeHtml(gameT("rest.8151d6d89a2e", {v11:(Number(m.clanXpReward).toLocaleString(getGameLocale()))}))}</small></div>
            ${renderClanPersonalReward(m)}
          </div>
          <div class="clan-mission-card-footer">
            <span class="clan-mission-availability">${locked ? gameT("rest.aa93967b59b9", {v0:(clan.level)}) : active ? gameT("rest.13d545abaff9") : gameT("rest.0fe9a352c9e5")}</span>
            ${canAccept ? `<button class="btn-primary clan-mission-action" onclick="clanAcceptMission('${m.id}')">${escapeHtml(gameT("rest.a75762dc8293"))}</button>` : ""}
          </div>
        </article>
      `;
    }).join("");
    html += `</div></div>`;

    html += renderHonorMarksRanking(ranking);

    container.innerHTML = html;
  } catch (err) {
    container.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

function renderClanPersonalReward(m) {
  if (!m.personalRewardItemCode || !(m.personalRewardQuantity > 0)) return "";
  return `<div class="clan-mission-spec" style="grid-column:1 / -1"><span>${escapeHtml(gameT("rest.de4780f1e590"))}</span><strong>${escapeHtml(gameT("rest.b7f14d99c5fc", {v1:(Number(m.personalRewardQuantity).toLocaleString(getGameLocale())),v2:(m.personalRewardItemName || m.personalRewardItemCode)}))}</strong><small>${escapeHtml(gameT("rest.b39f6be9222e"))}</small></div>`;
}

function renderPlayerMission(m) {
  const complete = m.progress >= m.targetValue;
  const percent = Math.min(100, Math.round((m.progress / m.targetValue) * 100));
  return `
    <article class="clan-current-mission-card">
      <div class="clan-current-mission-heading"><div><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.1ca6ebeac8ed"))}</p><h3 class="clan-current-mission-title">${escapeHtml(gameContentField(m, "title"))}</h3></div><span class="clan-current-mission-progress">${percent}%</span></div>
      <div class="clan-current-mission-meta"><span>${formatObjective(m.objectiveType)} ${Number(m.progress).toLocaleString(getGameLocale())}/${Number(m.targetValue).toLocaleString(getGameLocale())}</span><span>${escapeHtml(gameT("rest.f4078962bc78", {v6:(Number(m.honorMarksReward).toLocaleString(getGameLocale())),v7:(Number(m.clanXpReward).toLocaleString(getGameLocale()))}))}</span></div>
      ${renderClanPersonalReward(m)}
      <div class="clan-current-mission-track"><span style="width:${percent}%"></span></div>
      <div class="clan-current-mission-footer">${m.status === "COMPLETED" || complete ? `<button class="btn-primary clan-mission-action" onclick="clanClaimMission('${m.id}')">${escapeHtml(gameT("rest.82a7ffa1bb5a"))}</button>` : `<span class="clan-mission-status clan-status-cyan">${formatMissionStatus(m.status)}</span>`}<span class="clan-mission-availability">${escapeHtml(gameT("rest.476135120feb"))}</span></div>
    </article>
  `;
}

function formatMissionStatus(status) {
  const map = {
    IN_PROGRESS: gameT("play.em.andamento"),
    COMPLETED: gameT("rest.c384beb215bf"),
    CLAIMED: gameT("rest.cdc13a06587b")
  };
  return map[status] || status;
}

function formatObjective(type) {
  const map = {
    MISSIONS_COMPLETED: gameT("rest.29ecfeb83bf7"),
    BOSSES_DEFEATED: gameT("rest.afbbc0b2a7e1"),
    ARENA_WINS: gameT("rest.a0a2ea9166b5"),
    ARENA_DUELS: gameT("rest.f13ea1564dd0"),
    REBIRTHS_DONE: gameT("rest.092bb77dd539")
  };
  return map[type] || type;
}

function renderHonorMarksRanking(ranking) {
  if (!ranking || ranking.length === 0) return "";

  const rankColor = (index) => {
    if (index === 0) return "text-yellow-400";
    if (index === 1) return "text-slate-300";
    if (index === 2) return "text-amber-600";
    return "text-slate-400";
  };

  const rows = ranking.map((entry, i) => `
    <div class="clan-mission-ranking-row flex justify-between items-center py-1.5 border-b border-slate-800 last:border-0">
      <div class="flex items-center gap-2">
        <span class="font-bold w-5 ${rankColor(i)}">${i + 1}.</span>
        <span class="text-sm text-slate-200">${escapeHtml(entry.username)}</span>
      </div>
      <span class="text-xs text-cyan-400 font-mono">${escapeHtml(gameT("rest.5fc4a7cd9b7c", {v3:(Number(entry.contribution).toLocaleString(getGameLocale()))}))}</span>
    </div>
  `).join("");

  return `
    <section class="clan-mission-ranking card mt-4 border-cyan-900">
      <div class="clan-tab-heading"><div><p class="clan-eyebrow clan-eyebrow-amber">${escapeHtml(gameT("rest.bc5b6b9edbf5"))}</p><h3 class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.85992839079f"))}</h3></div><span class="clan-section-mark">✦</span></div>
      <div class="clan-mission-ranking-list">${rows}</div>
    </section>
  `;
}

async function clanAcceptMission(missionId) {
  try {
    await apiPost(`/clan-missions/${missionId}/accept`);
    showToast(gameT("rest.6646353c57c1"), "success");
    clanLoadMissions();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanClaimMission(playerMissionId) {
  try {
    const result = await apiPost(`/clan-missions/${playerMissionId}/claim`);
    const personal = result.personalRewardQuantity > 0
      ? gameT("rest.79427d989fe9", {v0:(result.personalRewardQuantity),v1:(result.personalRewardItemName || result.personalRewardItemCode)}) : "";
    showToast(gameT("rest.27c05c59d6ae", {v0:(personal)}), "success");
    const clan = await apiGet(`/clans/${currentClan.id}`);
    renderClanDetail(clan);
    clanShowTab("missions");
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanLoadRaid() {
  const container = safeContent("clan-tab-content");
  if (!container) return;
  clearClanRaidCooldownTimer();
  container.innerHTML = `<div class="card animate-pulse"><div class="h-24"></div></div>`;

  try {
    const raid = await apiGet("/clan-raids/me");
    const raidBossCode = String(raid.bossCode || "CLAN_RAID_OMEGAMON").toUpperCase().replace(/^CLAN_RAID_/, "");
    raid.rewardPreviews = await Promise.all([
      loadChestLootPreview(`CHEST_CLAN_RAID_${raidBossCode}_ATTEMPT`),
      loadChestLootPreview(`CHEST_CLAN_RAID_${raidBossCode}_TOP_DAMAGE`),
      loadChestLootPreview(`CHEST_CLAN_RAID_${raidBossCode}_FINAL_BLOW`)
    ]);
    const percent = raid.maxHp > 0
      ? Math.min(100, Math.round((raid.remainingHp / raid.maxHp) * 100))
      : 100;
    const defeated = raid.status === "DEFEATED" || raid.remainingHp <= 0;
    const cooldownMinutes = Number.isFinite(Number(raid.attackCooldownMinutes)) && Number(raid.attackCooldownMinutes) > 0
      ? Number(raid.attackCooldownMinutes)
      : 5;
    const cooldownEnabled = raid.cooldownEnabled !== false;
    const nextAttackAt = raid.nextAttackAvailableAt ? Date.parse(raid.nextAttackAvailableAt) : NaN;
    const cooldownActive = cooldownEnabled
      && !defeated
      && Number.isFinite(nextAttackAt)
      && nextAttackAt > Date.now();
    const formatNumber = (value) => Number(value || 0).toLocaleString(getGameLocale());
    const cooldownCopy = cooldownEnabled
      ? gameT("rest.7277e76f0ec0", {v0:(cooldownMinutes.toLocaleString(getGameLocale()))})
      : gameT("rest.47f6e575e373");
    let rankingHtml = "";
    if (raid.ranking && raid.ranking.length > 0) {
      rankingHtml = `
        <section class="clan-raid-panel clan-raid-ranking-panel">
          <div class="clan-raid-panel-heading"><div><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.596f36224ddf"))}</p><h3 class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.0baa666267f6"))}</h3></div><span class="clan-section-mark">✦</span></div>
          <div class="clan-raid-ranking-list">
            ${raid.ranking.map((entry, i) => `
              <div class="clan-raid-ranking-row">
                <span class="clan-raid-rank ${i < 3 ? `clan-raid-rank--${i + 1}` : ""}">${entry.position || i + 1}</span>
                <div class="clan-raid-ranking-identity"><strong>${escapeHtml(entry.username)}</strong><span>${escapeHtml(gameT("rest.08afe5ec8b63"))}</span></div>
                <strong class="clan-raid-ranking-damage">${formatNumber(entry.totalDamage)}</strong>
              </div>
            `).join("")}
          </div>
        </section>
      `;
    }

    let attacksHtml = "";
    if (raid.recentAttacks && raid.recentAttacks.length > 0) {
      attacksHtml = `
        <section class="clan-raid-panel clan-raid-attacks-panel">
          <div class="clan-raid-panel-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.a2c31cbd761b"))}</p><h3 class="clan-section-title clan-section-title-sm">${escapeHtml(gameT("rest.e76d96077f0a"))}</h3></div><span class="clan-section-count">${raid.recentAttacks.length}</span></div>
          <div class="clan-raid-attacks-list">
            ${raid.recentAttacks.map(a => `
              <div class="clan-raid-attack-row"><span>${escapeHtml(a.username)}</span><strong>+${formatNumber(a.damage)}</strong></div>
            `).join("")}
          </div>
        </section>
      `;
    }

    const defeatSummary = raid.defeatSummary;
    const defeatSummaryHtml = defeated && defeatSummary ? `
      <div class="clan-raid-defeat-summary">
        <div class="clan-raid-summary-heading"><span class="clan-raid-summary-icon">✓</span><div><p>${escapeHtml(gameT("rest.3d0554257f1f"))}</p><span>${escapeHtml(gameT("rest.082b385d7828"))}</span></div></div>
        <div class="clan-raid-summary-grid">
          <div><span>${escapeHtml(gameT("rest.b41b8900ede7"))}</span><strong>${escapeHtml(defeatSummary.finalBlowUsername || gameT("play.desconhecido"))}</strong></div>
          <div><span>${escapeHtml(gameT("rest.fe9fb249c560"))}</span><strong>${escapeHtml(defeatSummary.topDamageUsername || gameT("play.desconhecido"))}</strong><small>${escapeHtml(gameT("rest.5d270babb671", {v6:(formatNumber(defeatSummary.topDamage))}))}</small></div>
          <div><span>${escapeHtml(gameT("rest.d575b2c63f68"))}</span><strong>${formatNumber(defeatSummary.totalAttacks)}</strong></div>
          <div><span>${escapeHtml(gameT("rest.cf83a12f6571"))}</span><strong>${formatBossAliveDuration(defeatSummary.aliveDurationSeconds)}</strong></div>
        </div>
        <div class="clan-raid-next-cycle"><span>${escapeHtml(gameT("rest.1eccb226912b"))}</span><strong>${formatBossDateTime(defeatSummary.nextCycleAt)}</strong></div>
      </div>
    ` : "";

    container.innerHTML = `
      <div class="clan-raid-shell">
        <header class="clan-raid-heading">
          <div><p class="clan-eyebrow clan-eyebrow-red">${escapeHtml(gameT("rest.6f513b0242b3"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.873005f4b9da"))}</h2><p class="clan-raid-subtitle">${escapeHtml(gameT("rest.88efb71a46fd"))}</p></div>
          <span class="clan-raid-status ${defeated ? "clan-raid-status--success" : "clan-raid-status--battle"}"><span class="clan-status-dot"></span>${defeated ? gameT("rest.94dc7c626983") : gameT("rest.6cdc320ef7e8")}</span>
        </header>

        <div class="clan-raid-stage">
          <section class="clan-raid-boss-card">
            <div class="clan-raid-boss-intro">
              <div class="clan-raid-boss-portrait">${raid.bossImageUrl ? `<img src="${escapeHtml(raid.bossImageUrl)}" alt="${escapeHtml(raid.bossName || gameT("rest.d7e4ca3f840e"))}" onerror="this.style.display='none'">` : "👾"}</div>
              <div class="clan-raid-boss-copy"><p class="clan-eyebrow">${escapeHtml(gameT("rest.50132ac1b7ee"))}</p><h3>${escapeHtml(raid.bossName)}</h3><span>${defeated ? gameT("rest.e5d5149aa024") : gameT("rest.d8337d49c488")}</span></div>
            </div>
            <div class="clan-raid-health-block">
              <div class="clan-raid-health-heading"><span>${escapeHtml(gameT("rest.afd445f18fd7"))}</span><strong>${formatNumber(raid.remainingHp)} <small>${escapeHtml(gameT("rest.6e7113f5051a", {v11:(formatNumber(raid.maxHp))}))}</small></strong></div>
              <div class="clan-raid-health-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("rest.1088da33f19f", {v13:(percent)}))}"><span class="${defeated ? "clan-raid-health-fill--success" : ""}" style="width:${percent}%"></span></div>
              <div class="clan-raid-health-meta"><span>${escapeHtml(gameT("rest.1e868d6a2e01", {v16:(percent)}))}</span><span>${defeated ? gameT("rest.2c3baad0c879") : gameT("rest.6a7982b79e04")}</span></div>
            </div>
            <div class="clan-raid-contribution-grid"><div><span>${escapeHtml(gameT("rest.522a73756499"))}</span><strong>${formatNumber(raid.myTotalDamage)}</strong><small>${escapeHtml(gameT("rest.9ab339f7bdc3"))}</small></div><div><span>${escapeHtml(gameT("rest.8d182885f22f"))}</span><strong>${formatNumber(raid.recentAttacks?.length || 0)}</strong><small>${escapeHtml(gameT("rest.6fa033a6d041"))}</small></div></div>
          </section>

          <section class="clan-raid-command-card">
            <div class="clan-raid-command-heading"><div><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.619759e2dcaa"))}</p><h3>${defeated ? gameT("rest.7aed0e4110e8") : gameT("rest.a5ff32ca3db9")}</h3></div><span class="clan-raid-command-icon">ϟ</span></div>
            <p class="clan-raid-command-copy">${defeated ? gameT("rest.e5d33ea6d4da") : gameT("rest.5bf82ac5c48b")}</p>
            ${!defeated ? `<div class="clan-raid-cooldown-block"><div><span class="clan-raid-cooldown-label">${escapeHtml(gameT("rest.a76b5222b048"))}</span><p>${cooldownCopy}</p></div><strong class="${cooldownActive ? "is-waiting" : "is-ready"}">${cooldownActive ? `Aguardar <span id="clan-raid-countdown">--:--</span>` : gameT("rest.62ada494dc46")}</strong></div><button id="clan-raid-attack-button" class="btn-primary clan-raid-attack-btn" onclick="clanAttackRaid()"${cooldownActive ? " disabled" : ""}>${cooldownActive ? gameT("rest.6ea65971d8a7") : gameT("rest.c9662b4d16d1")}</button>` : `<div class="clan-raid-complete-block"><span class="clan-raid-complete-icon">✓</span><p>${escapeHtml(gameT("rest.f233575d5257"))}<br><small>${escapeHtml(gameT("rest.7e4bc47312da"))}</small></p></div>${defeatSummaryHtml}`}
          </section>
        </div>

        ${rankingHtml || attacksHtml ? `<div class="clan-raid-support-grid">${rankingHtml}${attacksHtml}</div>` : ""}
        ${modeLootPreviewMarkup(raid.rewardPreviews, gameT("rest.a3854bc558b2"))}
      </div>
    `;

    if (cooldownActive) {
      startClanRaidCooldownCountdown(nextAttackAt);
    }
  } catch (err) {
    container.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

async function clanAttackRaid() {
  const btn = document.getElementById("clan-raid-attack-button");
  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("rest.37768c906797");
  }
  try {
    const result = await apiPost("/clan-raids/attack");
    showRaidAttackModal(result);
    clanLoadRaid();
  } catch (err) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("rest.bdfb869adbf1");
    }
    showToast(err.message, "error");
  }
}

function clearClanRaidCooldownTimer() {
  if (clanRaidCooldownTimer !== null) {
    clearInterval(clanRaidCooldownTimer);
    clanRaidCooldownTimer = null;
  }
}

function formatClanRaidCountdown(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startClanRaidCooldownCountdown(nextAttackAt) {
  clearClanRaidCooldownTimer();
  const button = document.getElementById("clan-raid-attack-button");
  const countdown = document.getElementById("clan-raid-countdown");
  if (!button || !countdown || !Number.isFinite(nextAttackAt)) return;

  const tick = () => {
    const remainingSeconds = Math.max(0, Math.ceil((nextAttackAt - Date.now()) / 1000));
    if (remainingSeconds === 0) {
      clearClanRaidCooldownTimer();
      clanLoadRaid();
      return;
    }
    countdown.textContent = formatClanRaidCountdown(remainingSeconds);
  };

  tick();
  clanRaidCooldownTimer = setInterval(tick, 1000);
}

function formatBossAliveDuration(seconds) { const total = Math.max(0, Number(seconds) || 0); const days = Math.floor(total / 86400); const hours = Math.floor((total % 86400) / 3600); const minutes = Math.floor((total % 3600) / 60); const secs = total % 60; return gameT("rest.84c390f226a7", {v0:(days),v1:(hours),v2:(minutes),v3:(secs)}); }
function formatBossDateTime(value) { if (!value) return gameT("rest.0cd27ebeee66"); const date = new Date(value); return `${date.toLocaleDateString(getGameLocale())} - ${date.toLocaleTimeString(getGameLocale(), { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`; }

function showRaidAttackModal(result) {
  const existing = document.getElementById("raid-attack-modal");
  if (existing) existing.remove();

  const defeatSummary = result.defeatSummary;
  const defeatSummaryHtml = result.defeated && defeatSummary ? `<div class="mt-3 rounded-lg border border-green-800/70 bg-green-950/20 p-3 text-xs"><p class="font-bold text-green-300 mb-2">${escapeHtml(gameT("rest.2c14a97eaad7"))}</p><div class="grid grid-cols-2 gap-2"><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.b41b8900ede7"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(defeatSummary.finalBlowUsername || gameT("play.desconhecido"))}</p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.fe9fb249c560"))}</p><p class="mt-1 font-semibold text-white">${escapeHtml(defeatSummary.topDamageUsername || gameT("play.desconhecido"))}<br><span class="text-cyan-300">${escapeHtml(gameT("rest.1dfc05479f5f", {v5:(Number(defeatSummary.topDamage || 0).toLocaleString(getGameLocale()))}))}</span></p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.d575b2c63f68"))}</p><p class="mt-1 font-semibold text-white">${Number(defeatSummary.totalAttacks || 0).toLocaleString(getGameLocale())}</p></div><div class="rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.cf83a12f6571"))}</p><p class="mt-1 font-semibold text-white">${formatBossAliveDuration(defeatSummary.aliveDurationSeconds)}</p></div><div class="col-span-2 rounded-md bg-slate-800/70 p-2"><p class="text-[10px] uppercase text-slate-500">${escapeHtml(gameT("rest.1eccb226912b"))}</p><p class="mt-1 font-semibold text-amber-300">${formatBossDateTime(defeatSummary.nextCycleAt)}</p></div></div></div>` : "";
  const rewardRow = result.defeated
    ? `<p class="text-green-400 text-sm font-bold mb-1">${escapeHtml(gameT("rest.4ef09a32458d", {v0:(result.clanHonorMarksGained.toLocaleString()),v1:(result.clanXpGained.toLocaleString())}))}</p>`
    : "";
  const rewardLabel = (type) => ({ ATTEMPT: gameT("rest.e7a939cf7611"), TOP_DAMAGE: gameT("rest.dfa4afb19dec"), FINAL_BLOW: gameT("rest.b41b8900ede7") }[type] || type || gameT("play.recompensa"));
  const chestRewards = Array.isArray(result.rewards) ? result.rewards : [];
  const chestRewardsHtml = chestRewards.length > 0 ? `<div class="mt-3 rounded-lg border border-amber-800/60 bg-amber-950/20 p-3 text-xs"><p class="font-bold text-amber-300 mb-2">${escapeHtml(gameT("rest.c6e75dac52bb"))}</p><div class="space-y-1">${chestRewards.map(reward => `<div class="flex justify-between gap-3"><span class="text-slate-300">${escapeHtml(rewardLabel(reward.rewardType))}</span><strong class="text-amber-200">${escapeHtml(gameContentField(reward, "chestName") || reward.chestCode || gameT("play.bau"))}</strong></div>`).join("")}</div></div>` : "";

  const overlay = document.createElement("div");
  overlay.id = "raid-attack-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70";
  overlay.innerHTML = `
    <div class="bg-slate-900 border border-cyan-900 rounded-xl max-w-sm w-full p-5 shadow-2xl">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold text-lg text-cyan-400">${escapeHtml(gameT("rest.c0a4d4c1722d"))}</h3>
        <button class="text-slate-400 text-2xl" onclick="document.getElementById('raid-attack-modal').remove()">${escapeHtml("×")}</button>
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
      ${rewardRow}
      ${chestRewardsHtml}
      ${defeatSummaryHtml}
      <button class="btn-primary w-full" onclick="document.getElementById('raid-attack-modal').remove()">${escapeHtml(gameT("play.fechar"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
}

function renderClanCreate() {
    setHtml("clan-content", `
    <div class="clan-form-page">
      <button class="clan-back-action" onclick="renderClansPage()">${escapeHtml(gameT("rest.d9001543d9bc"))}</button>
      <header class="clan-form-header"><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("rest.d444eb713529"))}</p><h1 class="clan-page-title">${escapeHtml(gameT("rest.1bd9db862bf4"))}</h1><p class="clan-page-subtitle">${escapeHtml(gameT("rest.e27773ce43b9"))}</p></header>
      <div class="clan-form-card">
        <div class="clan-section-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.75d0676d0ad9"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.5a75b977aa56"))}</h2></div><span class="clan-section-mark" aria-hidden="true">✦</span></div>
      <label class="block text-sm text-slate-400 mb-1">${escapeHtml(gameT("rest.47bd3c8c337a"))}</label>
      <input type="text" id="clan-create-name" class="input w-full mb-3" maxlength="30" placeholder="${escapeAttr(gameT("rest.09c7f595db1f"))}">

      <label class="block text-sm text-slate-400 mb-1">${escapeHtml(gameT("rest.315873334d13"))}</label>
      <input type="text" id="clan-create-tag" class="input w-full mb-3" maxlength="3" placeholder="${escapeAttr(gameT("rest.8740158fe1e6"))}">

      <label class="block text-sm text-slate-400 mb-1">${escapeHtml(gameT("rest.58be2787698a"))}</label>
      <textarea id="clan-create-desc" class="input w-full mb-4" maxlength="280" rows="3" placeholder="${escapeAttr(gameT("rest.ed2ccb682c54"))}"></textarea>

        <button class="btn-primary w-full" onclick="clanCreate()">${escapeHtml(gameT("rest.1bd9db862bf4"))}</button>
      </div>
    </div>
  `);
}

async function clanCreate() {
  const name = document.getElementById("clan-create-name").value.trim();
  const tag = document.getElementById("clan-create-tag").value.trim();
  const desc = document.getElementById("clan-create-desc").value.trim();

  if (!name || !tag) {
    showToast(gameT("rest.5b89d62e3fda"), "error");
    return;
  }

  try {
    const clan = await apiPost("/clans", { name, tag, description: desc || null });
    showToast(gameT("rest.55351d59add6"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanInvite(event, clanId) {
  event.preventDefault();
  const input = document.getElementById("clan-invite-username");
  const username = input?.value.trim();
  if (!username) return;

  try {
    await apiPost(`/clans/${clanId}/invite`, { username });
    showToast(gameT("rest.f505ff15dbc0"), "success");
    if (input) input.value = "";
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanJoin(id) {
  try {
    const clan = await apiPost(`/clans/${id}/join`);
    showToast(gameT("rest.cd5f368940b3"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanLeave(id) {
  if (!(await showConfirm(gameT("rest.13b0b74dcd98"), { title: gameT("rest.f779b4ac762f"), confirmText: gameT("play.sair"), danger: true }))) return;
  try {
    await apiPost(`/clans/${id}/leave`);
    showToast(gameT("rest.4096dd96ef57"), "success");
    renderClansPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanKick(id, username) {
  if (!(await showConfirm(gameT("rest.5cc2bb85fd26", {v0:(username)}), { title: gameT("rest.9beb8cf8416f"), confirmText: gameT("rest.c58db7051c58"), danger: true }))) return;
  try {
    const clan = await apiPost(`/clans/${id}/members/${encodeURIComponent(username)}/kick`);
    showToast(gameT("rest.42dcaef677e6"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanPromote(id, username) {
  try {
    const clan = await apiPost(`/clans/${id}/members/${encodeURIComponent(username)}/role`, { role: "OFFICER" });
    showToast(gameT("rest.b00977930ca4"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanDemote(id, username) {
  try {
    const clan = await apiPost(`/clans/${id}/members/${encodeURIComponent(username)}/role`, { role: "MEMBER" });
    showToast(gameT("rest.4730a74027a2"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanTransfer(id, username) {
  if (!(await showConfirm(gameT("rest.e0cce91504c5", {v0:(username)}), { title: gameT("rest.ab0074ab7e89"), confirmText: gameT("rest.b8e878f90943"), danger: true }))) return;
  try {
    const clan = await apiPost(`/clans/${id}/members/${encodeURIComponent(username)}/transfer`);
    showToast(gameT("rest.2ac0b9e02ae4"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function clanDissolve(id) {
  if (!(await showConfirm(gameT("rest.5f55ce2f722b"), { title: gameT("rest.0d5d4f7a3f64"), confirmText: gameT("rest.6ef727202380"), danger: true }))) return;
  try {
    await apiDelete(`/clans/${id}`);
    showToast(gameT("rest.477653e5bf07"), "success");
    renderClansPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function clanEdit(id) {
  setHtml("clan-content", `
    <div class="clan-form-page">
      <button class="clan-back-action" onclick="renderClansPage()">${escapeHtml(gameT("rest.d9001543d9bc"))}</button>
      <header class="clan-form-header"><p class="clan-eyebrow clan-eyebrow-cyan">${escapeHtml(gameT("nav.settings"))}</p><h1 class="clan-page-title">${escapeHtml(gameT("rest.1a5c2c5aa78a"))}</h1><p class="clan-page-subtitle">${escapeHtml(gameT("rest.2e2a679f1764"))}</p></header>
      <div class="clan-form-card">
        <div class="clan-section-heading"><div><p class="clan-eyebrow">${escapeHtml(gameT("rest.75d0676d0ad9"))}</p><h2 class="clan-section-title">${escapeHtml(gameT("rest.c9d35b02e631"))}</h2></div><span class="clan-section-mark" aria-hidden="true">✎</span></div>
      <label class="block text-sm text-slate-400 mb-1">${escapeHtml(gameT("rest.469768598e0f"))}</label>
      <textarea id="clan-edit-desc" class="input w-full mb-3" maxlength="280" rows="3"></textarea>

      <label class="block text-sm text-slate-400 mb-1">${escapeHtml(gameT("rest.b694b1a25277"))}</label>
      <input type="text" id="clan-edit-emblem" class="input w-full mb-4" maxlength="50" placeholder="${escapeAttr(gameT("rest.bb6d780266ff"))}">

        <button class="btn-primary w-full" onclick="clanUpdate('${id}')">${escapeHtml(gameT("play.salvar"))}</button>
      </div>
    </div>
  `);
}

async function clanUpdate(id) {
  const description = document.getElementById("clan-edit-desc").value.trim();
  const emblem = document.getElementById("clan-edit-emblem").value.trim();
  try {
    const body = {};
    if (description) body.description = description;
    if (emblem) body.emblem = emblem;
    const clan = await apiPatch(`/clans/${id}`, body);
    showToast(gameT("rest.ff7273b9895b"), "success");
    renderClanDetail(clan);
  } catch (err) {
    showToast(err.message, "error");
  }
}
