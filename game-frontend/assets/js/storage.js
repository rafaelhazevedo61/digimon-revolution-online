let storageDigimons = [];
let storageTeamMemberIds = new Set();

function storageCanSacrifice(digimon) {
  return Boolean(digimon && !digimon.locked && !storageTeamMemberIds.has(String(digimon.id)));
}
let storageSelectedDigimonIds = new Set();
let storageCollectionEntries = new Set();
const STORAGE_PAGE_SIZE = 5;
let storageCurrentPage = 1;

let storageFilterState = {
  search: "",
  stage: "ALL",
  rarity: "ALL",
  sort: "level-desc",
  open: false
};

async function renderStoragePage() {
  storageSelectedDigimonIds.clear();
  storageCollectionEntries.clear();
  storageCurrentPage = 1;
  const app = document.getElementById("app");
  showBottomNav("digimons");
  storageFilterState.open = false;

  app.innerHTML = `
    <div class="page-container storage-page">
      <header class="progression-page-header storage-page-header">
        <div class="storage-page-heading">
          <button type="button" class="storage-back-button" onclick="navigateTo('dashboard')"><span aria-hidden="true">←</span> ${escapeHtml(gameT("play.voltar.para.a.home"))}</button>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.gestao.de.digimons">${escapeHtml(gameT("play.gestao.de.digimons"))}</p>
          <h2 class="progression-page-title" data-i18n="play.armazem.digimon">${escapeHtml(gameT("play.armazem.digimon"))}</h2>
          <p class="progression-page-subtitle" data-i18n="play.organize.sua.colecao.proteja.seus.favoritos.e.transforme.duplicatas.em.d">${escapeHtml(gameT("play.organize.sua.colecao.proteja.seus.favoritos.e.transforme.duplicatas.em.d"))}</p>
        </div>
        <div class="storage-header-tools">
          <button id="storage-config-btn" type="button" class="storage-config-button" aria-expanded="false"><span aria-hidden="true">⚙</span> ${escapeHtml(gameT("play.filtros"))}</button>
          <div class="storage-header-emblem" aria-hidden="true">▦</div>
        </div>
      </header>

      <section class="progression-hero progression-hero-cyan storage-hero mb-4">
        <div class="progression-hero-topline">
          <span class="progression-hero-kicker" data-i18n="play.colecao.do.jogador">${escapeHtml(gameT("play.colecao.do.jogador"))}</span>
          <span class="progression-hero-status" data-i18n="play.armazem.ativo">${escapeHtml(gameT("play.armazem.ativo"))}</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="progression-hero-visual storage-hero-visual" aria-hidden="true">◈</div>
          <div class="min-w-0">
            <h3 class="progression-panel-title" data-i18n="play.seu.proximo.parceiro.comeca.aqui">${escapeHtml(gameT("play.seu.proximo.parceiro.comeca.aqui"))}</h3>
            <p class="storage-hero-copy" data-i18n="play.pesquise.sua.colecao.mantenha.os.digimons.importantes.protegidos.e.recup">${escapeHtml(gameT("play.pesquise.sua.colecao.mantenha.os.digimons.importantes.protegidos.e.recup"))}</p>
          </div>
        </div>
      </section>

      <div class="storage-workspace">
        <aside class="storage-control-rail">
          <div class="storage-control-heading">
            <span class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.visao.geral">${escapeHtml(gameT("play.visao.geral"))}</span>
            <p data-i18n="play.capacidade.recursos.e.filtros.da.colecao">${escapeHtml(gameT("play.capacidade.recursos.e.filtros.da.colecao"))}</p>
          </div>
          <div id="storage-info" class="storage-info-grid mb-3"></div>

          <div id="storage-config-panel" class="card-sm storage-config-panel mb-3 hidden">
            <div class="storage-pagination-toggle">
              <label class="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input id="storage-pagination-enabled" type="checkbox" class="accent-cyan-500" checked>
                ${escapeHtml(gameT("play.usar.paginacao.no.armazem"))}
              </label>
              <p data-i18n="play.desative.para.exibir.todos.os.digimons.de.uma.vez">${escapeHtml(gameT("play.desative.para.exibir.todos.os.digimons.de.uma.vez"))}</p>
            </div>
            <div class="grid grid-cols-1 gap-3">
              <label class="text-xs text-slate-400 flex flex-col min-w-0">
                <span class="storage-filter-label" data-i18n="play.estagio">${escapeHtml(gameT("play.estagio"))}</span>
                <select id="storage-stage-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.por.estagio"))}" data-i18n-aria="play.filtrar.por.estagio">
                  <option value="ALL" data-i18n="play.todos.os.estagios">${escapeHtml(gameT("play.todos.os.estagios"))}</option>
                  <option value="MEGA">${escapeHtml("Mega")}</option>
                  <option value="ULTIMATE">${escapeHtml("Ultimate")}</option>
                  <option value="CHAMPION">${escapeHtml("Champion")}</option>
                  <option value="ROOKIE">${escapeHtml("Rookie")}</option>
                  <option value="BABY_II">${escapeHtml("Baby II")}</option>
                  <option value="BABY">${escapeHtml("Baby")}</option>
                </select>
              </label>
              <label class="text-xs text-slate-400 flex flex-col min-w-0">
                <span class="storage-filter-label" data-i18n="play.raridade">${escapeHtml(gameT("play.raridade"))}</span>
                <select id="storage-rarity-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.por.raridade"))}" data-i18n-aria="play.filtrar.por.raridade">
                  <option value="ALL" data-i18n="play.todas.as.raridades">${escapeHtml(gameT("play.todas.as.raridades"))}</option>
                  <option value="LEGENDARY">${formatRarity("LEGENDARY")}</option>
                  <option value="EPIC">${formatRarity("EPIC")}</option>
                  <option value="RARE">${formatRarity("RARE")}</option>
                  <option value="COMMON">${formatRarity("COMMON")}</option>
                </select>
              </label>
              <label class="text-xs text-slate-400 flex flex-col min-w-0">
                <span class="storage-filter-label" data-i18n="play.ordenar.por">${escapeHtml(gameT("play.ordenar.por"))}</span>
                <select id="storage-sort" class="input mt-1" aria-label="${escapeAttr(gameT("play.storage.ordenar.armazem.digimon"))}" data-i18n-aria="play.storage.ordenar.armazem.digimon">
                  <option value="level-desc" data-i18n="play.nivel.maior.para.menor">${escapeHtml(gameT("play.nivel.maior.para.menor"))}</option>
                  <option value="level-asc" data-i18n="play.nivel.menor.para.maior">${escapeHtml(gameT("play.nivel.menor.para.maior"))}</option>
                  <option value="stage-desc" data-i18n="play.estagio.maior.para.menor">${escapeHtml(gameT("play.estagio.maior.para.menor"))}</option>
                  <option value="stage-asc" data-i18n="play.estagio.menor.para.maior">${escapeHtml(gameT("play.estagio.menor.para.maior"))}</option>
                  <option value="rarity-desc" data-i18n="play.raridade.maior.para.menor">${escapeHtml(gameT("play.raridade.maior.para.menor"))}</option>
                  <option value="rarity-asc" data-i18n="play.raridade.menor.para.maior">${escapeHtml(gameT("play.raridade.menor.para.maior"))}</option>
                  <option value="name-asc" data-i18n="play.nome.a.z">${escapeHtml(gameT("play.nome.a.z"))}</option>
                  <option value="name-desc" data-i18n="play.nome.z.a">${escapeHtml(gameT("play.nome.z.a"))}</option>
                </select>
              </label>
            </div>
          </div>
        </aside>

        <main class="storage-content-column">
          <form id="storage-search-form" class="storage-search-row mb-3">
            <span class="storage-search-icon" aria-hidden="true">⌕</span>
            <input
              id="storage-search"
              class="input storage-search-input flex-1"
              type="search"
              value="${escapeHtml(storageFilterState.search)}"
              placeholder="${escapeAttr(gameT("play.storage.pesquisar.digimon.por.nome.estagio.ou.raridade"))}" data-i18n-placeholder="${escapeAttr("play.storage.pesquisar.digimon.por.nome.estagio.ou.raridade")}"
              aria-label="${escapeAttr(gameT("play.storage.pesquisar.digimon.no.armazem.digimon"))}" data-i18n-aria="play.storage.pesquisar.digimon.no.armazem.digimon"
            />
            <div>
              <button type="submit" class="storage-search-button" data-i18n="play.buscar">${escapeHtml(gameT("play.buscar"))}</button>
              <button id="storage-clear-search" type="button" class="storage-clear-button" data-i18n="play.limpar">${escapeHtml(gameT("play.limpar"))}</button>
            </div>
          </form>

          <div class="storage-list-heading">
            <div>
              <p class="storage-list-title" data-i18n="play.digimons.armazenados">${escapeHtml(gameT("play.digimons.armazenados"))}</p>
              <p id="storage-filter-summary" class="storage-list-summary" data-i18n="play.carregando.armazem">${escapeHtml(gameT("play.carregando.armazem"))}</p>
            </div>
            <span id="storage-list-state" class="storage-list-state" data-i18n="play.filtros.rapidos">${escapeHtml(gameT("play.filtros.rapidos"))}</span>
          </div>

          <div id="storage-bulk-actions" class="mb-3"></div>
          <div id="storage-list">
            <div class="storage-digimon-skeleton"></div>
          </div>
          <div id="storage-pagination" class="storage-pagination mt-4"></div>
        </main>
      </div>
    </div>
  `;

  document
    .getElementById("storage-config-btn")
    ?.addEventListener("click", storageToggleConfig);
  document
    .getElementById("storage-search-form")
    ?.addEventListener("submit", storageSubmitSearch);
  document
    .getElementById("storage-clear-search")
    ?.addEventListener("click", storageClearSearch);
  document
    .getElementById("storage-stage-filter")
    ?.addEventListener("change", (event) => {
      storageFilterState.stage = event.target.value;
      storageCurrentPage = 1;
      storageRenderList();
    });
  document
    .getElementById("storage-rarity-filter")
    ?.addEventListener("change", (event) => {
      storageFilterState.rarity = event.target.value;
      storageCurrentPage = 1;
      storageRenderList();
    });
  document
    .getElementById("storage-sort")
    ?.addEventListener("change", (event) => {
      storageFilterState.sort = event.target.value;
      storageCurrentPage = 1;
      storageRenderList();
    });
  storageSyncFilterControls();
  await loadPlayerPaginationPreference();
  const paginationToggle = document.getElementById("storage-pagination-enabled");
  if (paginationToggle) {
    paginationToggle.checked = playerPaginationEnabled;
    paginationToggle.addEventListener("change", async () => {
      paginationToggle.disabled = true;
      try {
        await savePlayerPaginationPreference(paginationToggle.checked);
        storageCurrentPage = 1;
        storageRenderList();
      } finally {
        paginationToggle.disabled = false;
      }
    });
  }

  try {
    const [stored, dashboard, collection, teams] = await Promise.all([
      apiGet("/digimon/storage"),
      apiGet("/players/me/dashboard"),
      apiGet("/collection"),
      apiGet("/mission-teams")
    ]);

    storageTeamMemberIds = new Set(teams.flatMap(team => team.digimonIds || []).map(String));
    storageDigimons = Array.isArray(stored) ? stored : [];
    storageCollectionEntries = new Set((collection?.entries || []).map(entry => `${entry.digimonInfoId}:${String(entry.rarity || "").toUpperCase()}`));

    const slotInfo = dashboard.slotInfo;
    const infoEl = document.getElementById("storage-info");
    infoEl.innerHTML = `
      <div class="storage-stat-card">
        <span class="storage-stat-icon" aria-hidden="true">▦</span>
        <div>
          <p class="storage-stat-label" data-i18n="play.slots.ocupados">${escapeHtml(gameT("play.slots.ocupados"))}</p>
          <p class="storage-stat-value ${slotInfo.storedDigimons >= slotInfo.maxStorageSlots ? "storage-stat-value-danger" : ""}">${slotInfo.storedDigimons}/${slotInfo.maxStorageSlots}</p>
        </div>
      </div>
      <div class="storage-stat-card storage-stat-card-data">
        <span class="storage-stat-icon" aria-hidden="true">✦</span>
        <div>
          <p class="storage-stat-label" data-i18n="play.dados.digitais.fb1bb5">${escapeHtml(gameT("play.dados.digitais.fb1bb5"))}</p>
          <p class="storage-stat-value">${Number(dashboard.digitalData || 0).toLocaleString(getGameLocale())}</p>
        </div>
      </div>
    `;

    storageRenderList();
    storageUpdateBulkActions();
  } catch (err) {
      document.getElementById("storage-list").innerHTML = `
      <div class="storage-empty-state storage-empty-state-error"><p data-i18n="play.nao.foi.possivel.carregar.o.armazem">${escapeHtml(gameT("play.nao.foi.possivel.carregar.o.armazem"))}</p><span>${escapeHtml(err.message)}</span></div>
    `;
  }
}

function storageToggleConfig() {
  const panel = document.getElementById("storage-config-panel");
  const button = document.getElementById("storage-config-btn");
  if (!panel || !button) return;

  storageFilterState.open = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !storageFilterState.open);
  button.setAttribute("aria-expanded", String(storageFilterState.open));
  const state = document.getElementById("storage-list-state");
  if (state) state.textContent = storageFilterState.open ? gameT("play.filtros.visiveis") : gameT("play.filtros.rapidos");
}

function storageSubmitSearch(event) {
  event.preventDefault();
  storageFilterState.search = document.getElementById("storage-search")?.value.trim() || "";
  storageCurrentPage = 1;
  storageRenderList();
}

function storageClearSearch() {
  storageFilterState.search = "";
  storageCurrentPage = 1;
  const input = document.getElementById("storage-search");
  if (input) input.value = "";
  storageRenderList();
}

function storageSyncFilterControls() {
  const stage = document.getElementById("storage-stage-filter");
  const rarity = document.getElementById("storage-rarity-filter");
  const sort = document.getElementById("storage-sort");
  if (stage) stage.value = storageFilterState.stage;
  if (rarity) rarity.value = storageFilterState.rarity;
  if (sort) sort.value = storageFilterState.sort;
}

function storageRenderList() {
  const container = document.getElementById("storage-list");
  if (!container) return;

  const filtered = storageGetFilteredDigimons();
  const totalPages = playerPaginationEnabled ? Math.max(1, Math.ceil(filtered.length / STORAGE_PAGE_SIZE)) : 1;
  storageCurrentPage = Math.min(Math.max(1, storageCurrentPage), totalPages);
  const pageStart = playerPaginationEnabled ? (storageCurrentPage - 1) * STORAGE_PAGE_SIZE : 0;
  const pageItems = playerPaginationEnabled ? filtered.slice(pageStart, pageStart + STORAGE_PAGE_SIZE) : filtered;
  const summary = document.getElementById("storage-filter-summary");
  if (summary) {
    summary.textContent = filtered.length === 0
      ? gameT("play.storage.nenhum.digimon.encontrado")
      : playerPaginationEnabled
        ? gameT("play.storage.summary", {from:pageStart+1,to:Math.min(pageStart+STORAGE_PAGE_SIZE,filtered.length),total:filtered.length})
        : gameT("play.storage.all", {count:filtered.length});
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="storage-empty-state"><span class="storage-empty-icon" aria-hidden="true">◈</span><p>${storageDigimons.length === 0 ? gameT("play.storage.armazem.digimon.vazio") : gameT("play.storage.nenhum.digimon.corresponde.aos.filtros.atuais")}</p><span>${storageDigimons.length === 0 ? gameT("play.storage.quando.um.digimon.for.armazenado.ele.aparecera.aqui") : gameT("play.storage.tente.ajustar.a.busca.ou.os.filtros.da.colecao")}</span></div>`;
    storageRenderPagination(0, 1);
    storageUpdateBulkActions();
    return;
  }

  container.innerHTML = pageItems.map(d => {
    const locked = d.locked === true;
    const inTeam = storageTeamMemberIds.has(String(d.id));
    const canSacrifice = storageCanSacrifice(d);
    const sacrificeBlock = inTeam ? gameT("play.storage.remova.o.digimon.do.time.para.sacrifica.lo") : gameT("play.storage.protegido.contra.sacrificio");
    const registered = storageCollectionEntries.has(`${d.digimonInfoId}:${String(d.rarity || "").toUpperCase()}`);
    const selected = canSacrifice && storageSelectedDigimonIds.has(String(d.id));
    return `
      <article class="storage-digimon-card ${locked ? "storage-digimon-card-locked" : ""}">
        <label class="storage-selection-control ${!canSacrifice ? "storage-selection-control-locked" : ""}" title="${!canSacrifice ? sacrificeBlock : gameT("play.storage.selecionar.digimon.para.sacrificio")}">
          <input
            type="checkbox"
            class="storage-sacrifice-checkbox"
            data-digimon-id="${escapeAttr(d.id)}"
            ${selected ? "checked" : ""}
            ${!canSacrifice ? "disabled" : ""}
            onchange="storageToggleSelection('${escapeAttr(d.id)}', this.checked)"
            aria-label="${escapeAttr(gameT("play.storage.select.name", {name:gameContentField(d, "name")||"Digimon"}))}"
          />
          <span class="storage-selection-label" data-i18n="play.selecionar">${escapeHtml(gameT("play.selecionar"))}</span>
        </label>
        <div class="storage-digimon-visual-column">
          ${renderDigimonVisual(d.imageUrl, d.stage, "storage-digimon-visual w-16 h-16", "text-4xl")}
          <button type="button" class="storage-info-button storage-info-button-desktop" onclick="storageOpenInfoModal('${escapeAttr(d.id)}')" aria-label="${escapeAttr(gameT("play.storage.info.name", {name:gameContentField(d, "name")||"Digimon"}))}">${escapeHtml("+Info")}</button>
        </div>
        <div class="storage-digimon-body">
          <div class="storage-digimon-heading">
            <p class="storage-digimon-name">${escapeHtml(gameContentField(d, "name"))}</p>
          </div>
          <div class="storage-digimon-status-row">
            <span class="storage-collection-badge ${registered ? "storage-collection-badge-registered" : "storage-collection-badge-available"}" title="${registered ? gameT("play.storage.esta.especie.e.raridade.ja.estao.registradas.na.colecao") : gameT("play.storage.esta.especie.e.raridade.ainda.nao.estao.registradas.na.colecao")}">${registered ? gameT("play.storage.registrado") : gameT("play.storage.nao.registrado")}</span>
            ${locked ? `<span class="storage-locked-badge" title="${escapeAttr(gameT("play.storage.protegido.contra.sacrificio"))}">🔒 ${escapeHtml(gameT("play.bloqueado"))}</span>` : ""}
          </div>
          <p class="storage-digimon-meta">${escapeHtml(gameT("rest.eff499c7de13", {v18:(d.level)}))} <span>•</span> ${escapeHtml(d.stage)} <span>•</span> ${formatRarity(d.rarity)} ${renderRarityDieIndicator(d)}</p>
          <p class="storage-digimon-stats"><span>${escapeHtml(gameT("rest.c28ed95ca2b0", {v22:(d.hp)}))}</span><span>${escapeHtml(gameT("rest.b65a2f893c61", {v23:(d.attack)}))}</span><span>${escapeHtml(gameT("rest.73242ffe8f80", {v24:(d.defense)}))}</span></p>
          <p class="storage-digimon-reward ${!canSacrifice ? "storage-digimon-reward-locked" : ""}">${!canSacrifice ? sacrificeBlock : gameT("play.sacrifice.reward", {value:calculateDigitalDataPreview(d)})}</p>
        </div>
        <div class="storage-digimon-actions">
          <button type="button" class="storage-info-button storage-info-button-mobile" onclick="storageOpenInfoModal('${escapeAttr(d.id)}')" aria-label="${escapeAttr(gameT("play.storage.info.name", {name:gameContentField(d, "name")||"Digimon"}))}">${escapeHtml("+Info")}</button>
          <button type="button" class="storage-action-button storage-action-lock ${locked ? "storage-action-lock-active" : ""}"
            onclick="storageToggleLock('${escapeAttr(d.id)}')"
            aria-label="${locked ? gameT("rest.53971128cbc6") : gameT("rest.5c3d5c59968f")} ${escapeAttr(gameContentField(d, "name") || "Digimon")}">
            <span aria-hidden="true">${locked ? "🔓" : "🔒"}</span><span>${locked ? gameT("rest.53971128cbc6") : gameT("rest.5c3d5c59968f")}</span>
          </button>
          <button type="button" class="storage-action-button storage-action-retrieve"
            onclick="storageRetrieve('${escapeHtml(d.id)}')">
            <span aria-hidden="true">↗</span><span data-i18n="play.tornar.ativo">${escapeHtml(gameT("play.tornar.ativo"))}</span>
          </button>
          <button type="button" class="storage-action-button storage-action-danger"
            onclick="storageSacrifice('${escapeHtml(d.id)}', '${encodeURIComponent(d.name || "Digimon")}')"
            ${!canSacrifice ? "disabled" : ""}>
            <span aria-hidden="true">${escapeHtml("×")}</span><span>${inTeam ? gameT("rest.445f7f7277a3") : locked ? gameT("play.bloqueado") : gameT("play.sacrifice")}</span>
          </button>
        </div>
      </article>
    `;
  }).join("");

  storageRenderPagination(filtered.length, totalPages);
  storageUpdateBulkActions();
}

function storageOpenInfoModal(digimonId) {
  const digimon = storageDigimons.find(item => String(item.id) === String(digimonId));
  if (!digimon) return;

  storageCloseInfoModal();
  const registered = storageCollectionEntries.has(`${digimon.digimonInfoId}:${String(digimon.rarity || "").toUpperCase()}`);
  const level = Math.max(1, Number(digimon.level) || 1);
  const experience = Math.max(0, Number(digimon.experience) || 0);
  const xpNeeded = typeof getXpForLevel === "function" ? getXpForLevel(level) : level * 100;
  const xpPercent = level >= 100 || xpNeeded <= 0 ? 100 : Math.min(100, Math.round((experience / xpNeeded) * 100));
  const formatNumber = value => Number(value || 0).toLocaleString(getGameLocale());
  const stageLabel = typeof formatStage === "function" ? formatStage(digimon.stage) : (digimon.stage || "—");
  const personalityLabel = typeof formatPersonality === "function" ? formatPersonality(digimon.personality) : (digimon.personality || "—");
  const personalityEffect = typeof formatPersonalityEffect === "function" ? formatPersonalityEffect(digimon.personality) : "";
  const traitLabel = typeof formatTraitName === "function" ? formatTraitName(digimon.trait) : (digimon.trait || "—");
  const traitEffect = typeof formatTraitEffect === "function" ? formatTraitEffect(digimon.trait) : "";
  const attributeLabel = typeof formatAttribute === "function" ? formatAttribute(digimon.attribute) : (digimon.attribute || "—");
  const elementLabel = typeof formatElement === "function" ? formatElement(digimon.element) : (digimon.element || "—");
  const baseHp = Number(digimon.hp) || 0;
  const baseAttack = Number(digimon.attack) || 0;
  const baseDefense = Number(digimon.defense) || 0;
  const equipHp = Number(digimon.equipBonusHp) || 0;
  const equipAttack = Number(digimon.equipBonusAttack) || 0;
  const equipDefense = Number(digimon.equipBonusDefense) || 0;
  const clanHp = Number(digimon.clanBonusHp) || 0;
  const clanAttack = Number(digimon.clanBonusAttack) || 0;
  const clanDefense = Number(digimon.clanBonusDefense) || 0;
  const ivHp = Math.min(100, Math.max(0, Number(digimon.ivHp) || 0));
  const ivAttack = Math.min(100, Math.max(0, Number(digimon.ivAttack) || 0));
  const ivDefense = Math.min(100, Math.max(0, Number(digimon.ivDefense) || 0));
  const averageIv = Math.round((ivHp + ivAttack + ivDefense) / 3);
  const overlay = document.createElement("div");
  overlay.id = "storage-info-modal-overlay";
  overlay.className = "storage-info-modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "storage-info-modal-title");
  overlay.innerHTML = `
    <div class="storage-info-modal" role="document">
      <div class="storage-info-modal-heading">
        <div>
          <p class="storage-info-modal-kicker" data-i18n="play.detalhes.do.digimon">${escapeHtml(gameT("play.detalhes.do.digimon"))}</p>
          <h3 id="storage-info-modal-title" class="storage-info-modal-title">${escapeHtml(gameContentField(digimon, "name") || "Digimon")}</h3>
        </div>
        <button type="button" class="storage-info-modal-close" onclick="storageCloseInfoModal()" aria-label="${escapeAttr(gameT("rest.44d2a4974215"))}">${escapeHtml("×")}</button>
      </div>
      <div class="storage-info-identity">
        ${renderDigimonVisual(digimon.imageUrl, digimon.stage, "storage-info-visual", "text-6xl")}
        <div class="storage-info-identity-copy">
          <div class="storage-info-badges">
            <span class="badge badge-${String(digimon.rarity || "common").toLowerCase()}">${escapeHtml(formatRarity(digimon.rarity))}</span>
            <span class="storage-collection-badge ${registered ? "storage-collection-badge-registered" : "storage-collection-badge-available"}">${registered ? gameT("play.storage.registrado") : gameT("play.storage.nao.registrado")}</span>
            ${digimon.locked ? `<span class="storage-locked-badge">${escapeHtml(gameT("rest.f09558f4107c"))}</span>` : ""}
          </div>
          <p class="storage-info-identity-meta">${escapeHtml(gameT("rest.c756764b2feb", {v9:(level)}))} <span>•</span> ${escapeHtml(stageLabel)}</p>
          <p class="storage-info-identity-note">${digimon.rarityChangedByDie ? gameT("play.storage.raridade.alterada.pelo.dado.de.raridade") : gameT("play.storage.digimon.armazenado.na.sua.colecao")}</p>
        </div>
      </div>
      <section class="storage-info-section" aria-labelledby="storage-info-progress-title">
        <div class="storage-info-section-heading"><h4 id="storage-info-progress-title" data-i18n="play.progressao">${escapeHtml(gameT("play.progressao"))}</h4><span>${level >= 100 ? gameT("play.nivel.maximo") : gameT("rest.34e4423380d4", {v0:(formatNumber(experience)),v1:(formatNumber(xpNeeded))})}</span></div>
        <div class="storage-info-progress-track" role="progressbar" aria-valuenow="${xpPercent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("play.xp.progress",{percent:xpPercent}))}"><span style="width:${xpPercent}%"></span></div>
        <div class="storage-info-progress-meta"><span>${escapeHtml(gameT("play.xp.short", {percent:xpPercent}))}</span><span>${escapeHtml(gameT("play.rebirth.count", {count:formatNumber(digimon.rebirthCount)}))}</span></div>
      </section>
      <section class="storage-info-section" aria-labelledby="storage-info-profile-title">
        <div class="storage-info-section-heading"><h4 id="storage-info-profile-title" data-i18n="play.perfil.e.especializacoes">${escapeHtml(gameT("play.perfil.e.especializacoes"))}</h4><span data-i18n="play.dados.do.digimon">${escapeHtml(gameT("play.dados.do.digimon"))}</span></div>
        <div class="storage-info-profile-grid">
          <div class="storage-info-profile-item"><span data-i18n="play.personalidade">${escapeHtml(gameT("play.personalidade"))}</span><strong>${escapeHtml(personalityLabel)}</strong><small>${escapeHtml(personalityEffect)}</small></div>
          <div class="storage-info-profile-item"><span data-i18n="play.especialidade">${escapeHtml(gameT("play.especialidade"))}</span><strong>${escapeHtml(traitLabel)}</strong><small>${escapeHtml(traitEffect)}</small></div>
          <div class="storage-info-profile-item"><span data-i18n="play.atributo">${escapeHtml(gameT("play.atributo"))}</span><strong>${escapeHtml(attributeLabel)}</strong></div>
          <div class="storage-info-profile-item"><span data-i18n="play.elemento">${escapeHtml(gameT("play.elemento"))}</span><strong>${escapeHtml(elementLabel)}</strong></div>
          <div class="storage-info-profile-item"><span>${escapeHtml(gameT("rest.5bd44ebe63cd"))}</span><strong>${escapeHtml(digimon.grade || "—")}</strong></div>
          <div class="storage-info-profile-item"><span data-i18n="play.energia">${escapeHtml(gameT("play.energia"))}</span><strong>${formatNumber(digimon.energy)} / ${formatNumber(digimon.maxEnergy)}</strong>${Number(digimon.clanBonusMaxEnergy) ? `<small>${escapeHtml(gameT("play.clan.energy", {value:formatNumber(digimon.clanBonusMaxEnergy)}))}</small>` : ""}</div>
        </div>
      </section>
      <section class="storage-info-section" aria-labelledby="storage-info-potential-title">
        <div class="storage-info-section-heading"><h4 id="storage-info-potential-title" data-i18n="play.potencial.base">${escapeHtml(gameT("play.potencial.base"))}</h4><span>${escapeHtml(gameT("play.iv.average",{value:averageIv}))}</span></div>
        <div class="storage-info-potential-grid">
          ${storageRenderInfoPotential("HP", ivHp, "storage-info-potential-hp")}
          ${storageRenderInfoPotential("ATK", ivAttack, "storage-info-potential-atk")}
          ${storageRenderInfoPotential("DEF", ivDefense, "storage-info-potential-def")}
        </div>
      </section>
      <section class="storage-info-section" aria-labelledby="storage-info-combat-title">
        <div class="storage-info-section-heading"><h4 id="storage-info-combat-title" data-i18n="play.leitura.de.combate">${escapeHtml(gameT("play.leitura.de.combate"))}</h4><span data-i18n="play.valores.efetivos">${escapeHtml(gameT("play.valores.efetivos"))}</span></div>
        <div class="storage-info-combat-grid">
          ${storageRenderInfoCombatStat("HP", baseHp, equipHp, clanHp, "storage-info-combat-hp")}
          ${storageRenderInfoCombatStat("ATK", baseAttack, equipAttack, clanAttack, "storage-info-combat-atk")}
          ${storageRenderInfoCombatStat("DEF", baseDefense, equipDefense, clanDefense, "storage-info-combat-def")}
        </div>
      </section>
      <div class="storage-info-modal-footer"><button type="button" class="btn-secondary" onclick="storageCloseInfoModal()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button></div>
    </div>
  `;
  overlay.addEventListener("click", event => { if (event.target === overlay) storageCloseInfoModal(); });
  overlay.addEventListener("keydown", event => { if (event.key === "Escape") storageCloseInfoModal(); });
  document.body.appendChild(overlay);
  overlay.querySelector(".storage-info-modal-close")?.focus();
}

function storageCloseInfoModal() {
  document.getElementById("storage-info-modal-overlay")?.remove();
}

function storageRenderInfoPotential(label, value, toneClass) {
  return `<div class="storage-info-potential-item"><div><span>${label}</span><strong>${value}%</strong></div><div class="storage-info-potential-track" role="progressbar" aria-label="${escapeAttr(gameT("rest.3fe1cc22c470", {v2:(label)}))}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"><span class="${toneClass}" style="width:${value}%"></span></div></div>`;
}

function storageRenderInfoCombatStat(label, base, equipment, clan, toneClass) {
  const total = base + equipment + clan;
  const bonuses = [];
  if (equipment) bonuses.push(gameT("rest.e33cae866049", {v0:(equipment.toLocaleString(getGameLocale()))}));
  if (clan) bonuses.push(gameT("play.clan.stat",{value:clan.toLocaleString(getGameLocale())}));
  return `<div class="storage-info-combat-stat"><div class="storage-info-combat-heading"><span class="${toneClass}">${label}</span><strong>${total.toLocaleString(getGameLocale())}</strong></div><div class="storage-info-combat-breakdown"><span>${escapeHtml(gameT("rest.d91da842116f", {v3:(base.toLocaleString(getGameLocale()))}))}</span>${bonuses.map(bonus => `<span>${escapeHtml(bonus)}</span>`).join("")}</div></div>`;
}

function storageRenderPagination(totalItems, totalPages) {
  const container = document.getElementById("storage-pagination");
  if (!container) return;
  if (!playerPaginationEnabled || totalItems <= STORAGE_PAGE_SIZE) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <div class="flex items-center justify-center gap-3">
      <button type="button" class="btn-secondary" onclick="storageGoToPage(${storageCurrentPage - 1})" ${storageCurrentPage === 1 ? "disabled" : ""} data-i18n="play.anterior">${escapeHtml(gameT("play.anterior"))}</button>
      <span class="text-sm text-slate-400 whitespace-nowrap">${escapeHtml(gameT("play.pagination",{page:storageCurrentPage,total:totalPages}))}</span>
      <button type="button" class="btn-secondary" onclick="storageGoToPage(${storageCurrentPage + 1})" ${storageCurrentPage === totalPages ? "disabled" : ""} data-i18n="play.proxima">${escapeHtml(gameT("play.proxima"))}</button>
    </div>
  `;
}

function storageGoToPage(page) {
  if (!playerPaginationEnabled) return;
  const totalPages = Math.max(1, Math.ceil(storageGetFilteredDigimons().length / STORAGE_PAGE_SIZE));
  const nextPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  if (nextPage === storageCurrentPage) return;
  storageCurrentPage = nextPage;
  storageRenderList();
}

function storageUpdateBulkActions() {
  const container = document.getElementById("storage-bulk-actions");
  if (!container) return;

  storageDigimons.forEach(digimon => {
    if (!storageCanSacrifice(digimon)) storageSelectedDigimonIds.delete(String(digimon.id));
  });

  const eligible = storageDigimons.filter(storageCanSacrifice);
  const selected = eligible.filter(d => storageSelectedDigimonIds.has(String(d.id)));
  const count = selected.length;
  const totalReward = selected.reduce((sum, digimon) => sum + calculateDigitalDataPreview(digimon), 0);
  const selectionActions = count === 0 ? "" : `
        <div class="storage-bulk-selection">
          <div>
            <p class="storage-bulk-selection-title">${escapeHtml(gameT("play.storage.selected", {count}))}</p>
            <p class="storage-bulk-selection-reward">${escapeHtml(gameT("play.storage.estimated", {value:totalReward.toLocaleString(getGameLocale())}))}</p>
          </div>
          <div class="storage-bulk-selection-actions">
            <button type="button" class="storage-bulk-clear" onclick="storageClearSelection()" data-i18n="play.limpar">${escapeHtml(gameT("play.limpar"))}</button>
            <button type="button" class="storage-action-button storage-action-danger" onclick="storageSacrificeSelected()" data-i18n="play.sacrificar.selecionados">${escapeHtml(gameT("play.sacrificar.selecionados"))}</button>
          </div>
        </div>
  `;

  container.innerHTML = `
    <section class="storage-bulk-card">
      <div class="storage-bulk-heading">
        <div>
          <p class="storage-bulk-title" data-i18n="play.selecao.em.massa">${escapeHtml(gameT("play.selecao.em.massa"))}</p>
          <p class="storage-bulk-copy">${escapeHtml(gameT("play.storage.eligible", {count:eligible.length}))}</p>
        </div>
        <button type="button" class="storage-select-all-button" onclick="storageSelectAllUnlocked()" ${eligible.length === 0 ? "disabled" : ""}>
          ${escapeHtml(gameT("play.selecionar.todos"))}
        </button>
      </div>
      ${selectionActions}
    </section>
  `;
}

function storageSelectAllUnlocked() {
  storageDigimons
    .filter(storageCanSacrifice)
    .forEach(digimon => storageSelectedDigimonIds.add(String(digimon.id)));
  storageRenderList();
}

function storageToggleSelection(digimonId, selected) {
  const id = String(digimonId);
  const digimon = storageDigimons.find(item => String(item.id) === id);
  if (!storageCanSacrifice(digimon)) {
    storageSelectedDigimonIds.delete(id);
    storageUpdateBulkActions();
    return;
  }
  if (selected) storageSelectedDigimonIds.add(id);
  else storageSelectedDigimonIds.delete(id);
  storageUpdateBulkActions();
}

async function storageToggleLock(digimonId) {
  const id = String(digimonId);
  const digimon = storageDigimons.find(item => String(item.id) === id);
  if (!digimon) return;

  try {
    const updated = await apiPatch(`/digimon/${encodeURIComponent(id)}/lock`, null);
    const locked = updated?.locked === true;
    digimon.locked = locked;
    if (locked) storageSelectedDigimonIds.delete(id);
    showToast(locked ? gameT("play.storage.digimon.bloqueado.contra.sacrificio") : gameT("play.storage.digimon.desbloqueado"));
    storageRenderList();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function storageClearSelection() {
  storageSelectedDigimonIds.clear();
  document.querySelectorAll(".storage-sacrifice-checkbox").forEach(input => { input.checked = false; });
  storageUpdateBulkActions();
}

function storageGetFilteredDigimons() {
  const search = storageNormalize(storageFilterState.search);
  const stage = storageFilterState.stage;
  const rarity = storageFilterState.rarity;

  return [...storageDigimons]
    .filter(digimon => {
      const matchesSearch = !search || [digimon.name, digimon.stage, digimon.rarity]
        .some(value => storageNormalize(value).includes(search));
      const matchesStage = stage === "ALL" || String(digimon.stage || "").toUpperCase() === stage;
      const matchesRarity = rarity === "ALL" || String(digimon.rarity || "").toUpperCase() === rarity;
      return matchesSearch && matchesStage && matchesRarity;
    })
    .sort(storageCompareDigimons);
}

function storageCompareDigimons(a, b) {
  const sort = storageFilterState.sort;
  const aName = String(a.name || "");
  const bName = String(b.name || "");
  let comparison = 0;

  if (sort === "name-asc" || sort === "name-desc") {
    comparison = aName.localeCompare(bName, getGameLocale(), { sensitivity: "base" });
    return sort === "name-desc" ? -comparison : comparison;
  }

  if (sort === "level-asc" || sort === "level-desc") {
    comparison = (Number(a.level) || 0) - (Number(b.level) || 0);
    if (sort === "level-desc") comparison = -comparison;
  } else if (sort === "stage-asc" || sort === "stage-desc") {
    comparison = storageStageRank(a.stage) - storageStageRank(b.stage);
    if (sort === "stage-desc") comparison = -comparison;
  } else if (sort === "rarity-asc" || sort === "rarity-desc") {
    comparison = storageRarityRank(a.rarity) - storageRarityRank(b.rarity);
    if (sort === "rarity-desc") comparison = -comparison;
  }

  return comparison || aName.localeCompare(bName, getGameLocale(), { sensitivity: "base" });
}

function storageStageRank(stage) {
  return {
    BABY: 1,
    BABY_II: 2,
    ROOKIE: 3,
    CHAMPION: 4,
    ULTIMATE: 5,
    MEGA: 6
  }[String(stage || "").toUpperCase()] || 0;
}

function storageRarityRank(rarity) {
  return {
    COMMON: 1,
    RARE: 2,
    EPIC: 3,
    LEGENDARY: 4
  }[String(rarity || "").toUpperCase()] || 0;
}

function storageNormalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function calculateDigitalDataPreview(digimon) {
  const stageBase = {
    BABY: 1,
    BABY_II: 2,
    ROOKIE: 5,
    CHAMPION: 12,
    ULTIMATE: 30,
    MEGA: 60
  }[digimon.stage] || 1;
  const level = Math.min(Math.max(Number(digimon.level) || 1, 1), 100);
  const ivHp = Math.min(Math.max(Number(digimon.ivHp) || 0, 0), 100);
  const ivAttack = Math.min(Math.max(Number(digimon.ivAttack) || 0, 0), 100);
  const ivDefense = Math.min(Math.max(Number(digimon.ivDefense) || 0, 0), 100);
  const averageIv = Math.floor((ivHp + ivAttack + ivDefense) / 3);
  const levelFactor = 25 + Math.floor((75 * level) / 100);
  const ivFactor = 50 + Math.floor(averageIv / 2);
  return Math.max(1, Math.floor((stageBase * levelFactor * ivFactor) / 10000));
}

async function storageSacrifice(digimonId, encodedDigimonName) {
  const digimon = storageDigimons.find(item => String(item.id) === String(digimonId));
  if (!storageCanSacrifice(digimon)) {
    showToast(storageTeamMemberIds.has(String(digimonId))
      ? gameT("play.storage.remova.o.digimon.do.time.antes.de.sacrifica.lo")
      : gameT("play.storage.este.digimon.nao.esta.disponivel.para.sacrificio"), "error");
    return;
  }
  const digimonName = decodeURIComponent(encodedDigimonName || "Digimon");
  const confirmed = await showConfirm(
    gameT("play.storage.sacrifice.confirm", {name:digimonName}),
    {
      title: gameT("play.sacrifice.title"),
      confirmText: gameT("play.sacrifice"),
      cancelText: gameT("play.cancelar"),
      danger: true
    }
  );
  if (!confirmed) return;
  try {
    const result = await apiPost(`/digimon/${digimonId}/sacrifice`, {});
    showToast(gameT("play.sacrifice.done",{count:1,value:result.digitalDataReceived}));
    renderStoragePage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function storageSacrificeSelected() {
  const selected = storageDigimons.filter(d => storageCanSacrifice(d) && storageSelectedDigimonIds.has(String(d.id)));
  if (selected.length === 0) return;

  const totalReward = selected.reduce((sum, digimon) => sum + calculateDigitalDataPreview(digimon), 0);
  const confirmed = await showConfirm(
    gameT("play.storage.sacrifice.batch",{count:selected.length,value:totalReward.toLocaleString(getGameLocale())}),
    {
      title: gameT("play.sacrifice.batch.title"),
      confirmText: gameT("play.sacrificar.selecionados"),
      cancelText: gameT("play.cancelar"),
      danger: true
    }
  );
  if (!confirmed) return;

  try {
    const result = await apiPost("/digimon/sacrifice/bulk", {
      digimonIds: selected.map(digimon => digimon.id)
    });
    storageSelectedDigimonIds.clear();
    showToast(gameT("play.sacrifice.done",{count:result.sacrificedCount,value:result.digitalDataReceived}));
    await renderStoragePage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function storageRetrieve(digimonId) {
  try {
    await apiPost(`/digimon/${digimonId}/retrieve`, {});
    showToast(gameT("play.storage.digimon.agora.e.o.parceiro.ativo"));
    renderStoragePage();
  } catch (err) {
    showToast(err.message, "error");
  }
}
