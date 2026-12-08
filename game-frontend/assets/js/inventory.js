let invItems = [];
let invEquipments = [];
let invSelectedDismantleIds = new Set();
// Deve ficar igual ao limite validado no backend (DismantleEquipmentBatchRequest, @Size(max = 50)).
const INVENTORY_DISMANTLE_BATCH_LIMIT = 50;
let invDigimonId = null;
let invTab = "items"; // "items" or "equipment"
let invChestOpeningInProgress = false;
let invItemUseInProgress = false;
let invPagination = { items: 0, equipment: 0, pageSize: 5 };
let invPageData = { items: { content: [], totalElements: 0, totalPages: 0 }, equipment: { content: [], totalElements: 0, totalPages: 0 } };
let invFilterState = {
  search: "",
  category: "ALL",
  fragmentStage: "ALL",
  rarity: "ALL",
  slot: "ALL",
  sort: "name-asc",
  open: false
};

async function renderInventoryPage() {
  const app = document.getElementById("app");
  showBottomNav("inventory");

  app.innerHTML = `
    <div class="page-container inventory-page">
      <header class="progression-page-header inventory-page-header">
        <div>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.gestao.de.recursos">${escapeHtml(gameT("play.gestao.de.recursos"))}</p>
          <h2 class="progression-page-title" data-i18n="play.mochila">${escapeHtml(gameT("play.mochila"))}</h2>
          <p class="progression-page-subtitle" data-i18n="play.organize.seus.itens.e.equipamentos.para.manter.seu.digimon.pronto.para.q">${escapeHtml(gameT("play.organize.seus.itens.e.equipamentos.para.manter.seu.digimon.pronto.para.q"))}</p>
        </div>
        <button
          id="inv-config-btn"
          type="button"
          class="inventory-config-button"
          aria-expanded="false"
        >
          <span aria-hidden="true">⚙</span> ${escapeHtml(gameT("play.filtros"))}
        </button>
      </header>

      <section class="progression-hero progression-hero-cyan inventory-hero mb-4">
        <div class="progression-hero-topline">
          <span class="progression-hero-kicker" data-i18n="play.mochila.do.jogador">${escapeHtml(gameT("play.mochila.do.jogador"))}</span>
          <span class="progression-hero-status" data-i18n="play.organizacao.ativa">${escapeHtml(gameT("play.organizacao.ativa"))}</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="progression-hero-visual inventory-hero-visual" aria-hidden="true">🎒</div>
          <div class="min-w-0">
            <h3 class="progression-panel-title" data-i18n="play.tudo.em.um.so.lugar">${escapeHtml(gameT("play.tudo.em.um.so.lugar"))}</h3>
            <p class="inventory-hero-copy" data-i18n="play.pesquise.filtre.e.use.seus.recursos.sem.perder.de.vista.o.que.esta.dispo">${escapeHtml(gameT("play.pesquise.filtre.e.use.seus.recursos.sem.perder.de.vista.o.que.esta.dispo"))}</p>
          </div>
        </div>
      </section>

      <div class="inventory-workspace">
        <aside class="inventory-control-rail">
          <div class="inventory-control-heading">
            <span class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.organizacao">${escapeHtml(gameT("play.organizacao"))}</span>
            <p data-i18n="play.filtre.e.encontre.seus.recursos">${escapeHtml(gameT("play.filtre.e.encontre.seus.recursos"))}</p>
          </div>

      <div id="inv-config-panel" class="card-sm inventory-config-panel mb-3 hidden">
        <div class="mb-3 rounded-lg border border-slate-700 bg-slate-900/50 px-3 py-2">
          <label class="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input id="inv-pagination-enabled" type="checkbox" class="accent-cyan-500" checked>
            ${escapeHtml(gameT("play.usar.paginacao.no.inventario"))}
          </label>
          <p class="text-xs text-slate-500 mt-1" data-i18n="play.desative.para.exibir.todos.os.itens.de.uma.vez">${escapeHtml(gameT("play.desative.para.exibir.todos.os.itens.de.uma.vez"))}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="text-xs text-slate-400 flex flex-col min-w-0">
            <span class="min-h-8 leading-4 flex items-start" data-i18n="play.categoria.dos.itens">${escapeHtml(gameT("play.categoria.dos.itens"))}</span>
            <select id="inv-category-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.itens.por.categoria"))}" data-i18n-aria="play.filtrar.itens.por.categoria">
              <option value="ALL" data-i18n="play.todas.as.categorias">${escapeHtml(gameT("play.todas.as.categorias"))}</option>
              <option value="CONSUMABLE" data-i18n="play.consumiveis">${escapeHtml(gameT("play.consumiveis"))}</option>
              <option value="MATERIAL" data-i18n="play.materiais">${escapeHtml(gameT("play.materiais"))}</option>
              <option value="EVOLUTION_MATERIAL" data-i18n="play.evolucao">${escapeHtml(gameT("play.evolucao"))}</option>
              <option value="FRAGMENT" data-i18n="play.fragmentos">${escapeHtml(gameT("play.fragmentos"))}</option>
              <option value="DIGITAMA">${escapeHtml("Digitamas")}</option>
              <option value="INCUBATOR" data-i18n="play.incubadoras">${escapeHtml(gameT("play.incubadoras"))}</option>
              <option value="CHEST" data-i18n="play.baus">${escapeHtml(gameT("play.baus"))}</option>
              <option value="OTHER" data-i18n="play.outros">${escapeHtml(gameT("play.outros"))}</option>
            </select>
          </label>
          <label id="inv-fragment-stage-filter-wrapper" class="text-xs text-slate-400 flex flex-col min-w-0 hidden">
            <span class="min-h-8 leading-4 flex items-start" data-i18n="play.estagio.do.fragmento">${escapeHtml(gameT("play.estagio.do.fragmento"))}</span>
            <select id="inv-fragment-stage-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.fragmentos.por.estagio"))}" data-i18n-aria="play.filtrar.fragmentos.por.estagio">
              <option value="ALL" data-i18n="play.todos.os.estagios">${escapeHtml(gameT("play.todos.os.estagios"))}</option>
              <option value="BABY_II">${escapeHtml("Baby II")}</option>
              <option value="ROOKIE">${escapeHtml("Rookie")}</option>
              <option value="CHAMPION">${escapeHtml("Champion")}</option>
              <option value="ULTIMATE">${escapeHtml("Ultimate")}</option>
              <option value="MEGA">${escapeHtml("Mega")}</option>
            </select>
          </label>
          <label class="text-xs text-slate-400 flex flex-col min-w-0">
            <span class="min-h-8 leading-4 flex items-start" data-i18n="play.raridade">${escapeHtml(gameT("play.raridade"))}</span>
            <select id="inv-rarity-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.por.raridade"))}" data-i18n-aria="play.filtrar.por.raridade">
              <option value="ALL" data-i18n="play.todas.as.raridades">${escapeHtml(gameT("play.todas.as.raridades"))}</option>
              <option value="LEGENDARY" data-i18n="play.lendaria">${escapeHtml(gameT("play.lendaria"))}</option>
              <option value="EPIC" data-i18n="play.epica">${escapeHtml(gameT("play.epica"))}</option>
              <option value="RARE" data-i18n="play.rara">${escapeHtml(gameT("play.rara"))}</option>
              <option value="COMMON" data-i18n="play.comum">${escapeHtml(gameT("play.comum"))}</option>
            </select>
          </label>
          <label class="text-xs text-slate-400 flex flex-col min-w-0">
            <span class="min-h-8 leading-4 flex items-start" data-i18n="play.slot.de.equipamento">${escapeHtml(gameT("play.slot.de.equipamento"))}</span>
            <select id="inv-slot-filter" class="input mt-1" aria-label="${escapeAttr(gameT("play.filtrar.equipamentos.por.slot"))}" data-i18n-aria="play.filtrar.equipamentos.por.slot">
              <option value="ALL" data-i18n="play.todos.os.slots">${escapeHtml(gameT("play.todos.os.slots"))}</option>
              <option value="WEAPON" data-i18n="play.armas">${escapeHtml(gameT("play.armas"))}</option>
              <option value="ARMOR" data-i18n="play.armaduras">${escapeHtml(gameT("play.armaduras"))}</option>
              <option value="ACCESSORY" data-i18n="play.acessorios">${escapeHtml(gameT("play.acessorios"))}</option>
            </select>
          </label>
          <label class="text-xs text-slate-400 flex flex-col min-w-0">
            <span class="min-h-8 leading-4 flex items-start" data-i18n="play.ordenar.por">${escapeHtml(gameT("play.ordenar.por"))}</span>
            <select id="inv-sort" class="input mt-1" aria-label="${escapeAttr(gameT("play.ordenar.inventario"))}" data-i18n-aria="play.ordenar.inventario">
              <option value="name-asc" data-i18n="play.nome.a.z">${escapeHtml(gameT("play.nome.a.z"))}</option>
              <option value="name-desc" data-i18n="play.nome.z.a">${escapeHtml(gameT("play.nome.z.a"))}</option>
              <option value="quantity-desc" data-i18n="play.quantidade.maior.para.menor">${escapeHtml(gameT("play.quantidade.maior.para.menor"))}</option>
              <option value="quantity-asc" data-i18n="play.quantidade.menor.para.maior">${escapeHtml(gameT("play.quantidade.menor.para.maior"))}</option>
              <option value="category-asc" data-i18n="play.categoria.a.z">${escapeHtml(gameT("play.categoria.a.z"))}</option>
              <option value="rarity-desc" data-i18n="play.raridade.maior.para.menor">${escapeHtml(gameT("play.raridade.maior.para.menor"))}</option>
              <option value="rarity-asc" data-i18n="play.raridade.menor.para.maior">${escapeHtml(gameT("play.raridade.menor.para.maior"))}</option>
              <option value="level-desc" data-i18n="play.tier.do.equipamento.maior.para.menor">${escapeHtml(gameT("play.tier.do.equipamento.maior.para.menor"))}</option>
              <option value="refinement-desc" data-i18n="play.refinamento.maior.para.menor">${escapeHtml(gameT("play.refinamento.maior.para.menor"))}</option>
            </select>
          </label>
        </div>
        <p id="inv-filter-summary" class="text-xs text-slate-500 mt-3"></p>
      </div>

      <div class="inventory-mode-switch" id="inv-tabs" role="tablist" aria-label="${escapeAttr(gameT("play.tipo.de.inventario"))}" data-i18n-aria="play.tipo.de.inventario">
        <button class="inventory-mode-button active" data-tab="items" role="tab" aria-selected="true" onclick="invSwitchTab('items')"><span aria-hidden="true">▦</span> ${escapeHtml(gameT("play.itens"))}</button>
        <button class="inventory-mode-button" data-tab="equipment" role="tab" aria-selected="false" onclick="invSwitchTab('equipment')"><span aria-hidden="true">⚔</span> ${escapeHtml(gameT("play.equipamentos"))}</button>
      </div>

      <nav id="inv-category-tabs" class="inventory-category-nav mb-3" aria-label="${escapeAttr(gameT("play.categorias.do.inventario"))}" data-i18n-aria="play.categorias.do.inventario">
        <button class="inventory-category-button" data-category="ALL" onclick="invSwitchCategory('ALL')" data-i18n="play.todos">${escapeHtml(gameT("play.todos"))}</button>
        <button class="inventory-category-button" data-category="CONSUMABLE" onclick="invSwitchCategory('CONSUMABLE')" data-i18n="play.consumiveis">${escapeHtml(gameT("play.consumiveis"))}</button>
        <button class="inventory-category-button" data-category="MATERIAL" onclick="invSwitchCategory('MATERIAL')" data-i18n="play.materiais">${escapeHtml(gameT("play.materiais"))}</button>
        <button class="inventory-category-button" data-category="EVOLUTION_MATERIAL" onclick="invSwitchCategory('EVOLUTION_MATERIAL')" data-i18n="play.evolucao">${escapeHtml(gameT("play.evolucao"))}</button>
        <button class="inventory-category-button" data-category="FRAGMENT" onclick="invSwitchCategory('FRAGMENT')" data-i18n="play.fragmentos">${escapeHtml(gameT("play.fragmentos"))}</button>
        <button class="inventory-category-button" data-category="DIGITAMA" onclick="invSwitchCategory('DIGITAMA')">${escapeHtml("Digitamas")}</button>
        <button class="inventory-category-button" data-category="INCUBATOR" onclick="invSwitchCategory('INCUBATOR')" data-i18n="play.incubadoras">${escapeHtml(gameT("play.incubadoras"))}</button>
        <button class="inventory-category-button" data-category="CHEST" onclick="invSwitchCategory('CHEST')" data-i18n="play.baus">${escapeHtml(gameT("play.baus"))}</button>
        <button class="inventory-category-button" data-category="OTHER" onclick="invSwitchCategory('OTHER')" data-i18n="play.outros">${escapeHtml(gameT("play.outros"))}</button>
      </nav>

        </aside>

        <main class="inventory-content-column">
      <form id="inv-search-form" class="inventory-search-row mb-3">
        <span class="inventory-search-icon" aria-hidden="true">⌕</span>
        <input
          id="inv-search"
          class="input inventory-search-input flex-1"
          type="search"
          value="${escapeHtml(invFilterState.search)}"
          placeholder="${escapeAttr(gameT("play.pesquisar.item.ou.equipamento"))}" data-i18n-placeholder="${escapeAttr("play.pesquisar.item.ou.equipamento")}"
          aria-label="${escapeAttr(gameT("play.pesquisar.no.inventario"))}" data-i18n-aria="play.pesquisar.no.inventario"
        />
        <div class="flex gap-2">
          <button type="submit" class="inventory-search-button" data-i18n="play.buscar">${escapeHtml(gameT("play.buscar"))}</button>
          <button id="inv-clear-search" type="button" class="inventory-clear-button" data-i18n="play.limpar">${escapeHtml(gameT("play.limpar"))}</button>
        </div>
      </form>

      <div class="inventory-list-heading">
        <div>
          <p class="inventory-list-title" data-i18n="play.conteudo.da.mochila">${escapeHtml(gameT("play.conteudo.da.mochila"))}</p>
          <p id="inv-visible-summary" class="inventory-list-summary" data-i18n="play.carregando.inventario">${escapeHtml(gameT("play.carregando.inventario"))}</p>
        </div>
        <span class="inventory-list-state">${invFilterState.open ? gameT("play.filtros.visiveis") : gameT("play.filtros.rapidos")}</span>
      </div>

      <div id="inv-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>
        </main>
      </div>
    </div>
  `;

  invSetupFilterControls();
  await loadPlayerPaginationPreference();
  const paginationToggle = document.getElementById("inv-pagination-enabled");
  if (paginationToggle) {
    paginationToggle.checked = playerPaginationEnabled;
    paginationToggle.addEventListener("change", async () => {
      paginationToggle.disabled = true;
      try {
        await savePlayerPaginationPreference(paginationToggle.checked);
        invPagination.items = 0;
        invPagination.equipment = 0;
        await invRenderActiveTab();
      } finally {
        paginationToggle.disabled = false;
      }
    });
  }

  try {
    const [, dashboard] = await Promise.all([
      invLoadItemsPage(),
      apiGet("/players/me/dashboard")
    ]);

    invDigimonId = dashboard.activeDigimon ? dashboard.activeDigimon.id : null;
    invItems = invPageData.items.content;
    invEquipments = [];
    invTab = "items";
    invRenderItems();
  } catch (err) {
    document.getElementById("inv-content").innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

function invSwitchTab(tab) {
  invTab = tab;
  invPagination[tab] = 0;
  document.querySelectorAll("#inv-tabs [data-tab]").forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  invRenderActiveTab();
}

function invSwitchCategory(category) {
  invFilterState.category = category;
  invPagination.items = 0;
  invSyncFilterControls();
  invRenderActiveTab();
}

function invSyncCategoryTabs() {
  document.querySelectorAll("#inv-category-tabs [data-category]").forEach(btn => {
    const active = btn.dataset.category === invFilterState.category;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
}

function invSetupFilterControls() {
  invFilterState.open = false;
  document.getElementById("inv-config-btn")?.addEventListener("click", invToggleConfig);
  document.getElementById("inv-search-form")?.addEventListener("submit", invSubmitSearch);
  document.getElementById("inv-clear-search")?.addEventListener("click", invClearSearch);
  document.getElementById("inv-category-filter")?.addEventListener("change", (event) => {
    invFilterState.category = event.target.value;
    invPagination.items = 0;
    invRenderActiveTab();
  });
  document.getElementById("inv-fragment-stage-filter")?.addEventListener("change", (event) => {
    invFilterState.fragmentStage = event.target.value;
    invPagination.items = 0;
    invRenderActiveTab();
  });
  document.getElementById("inv-rarity-filter")?.addEventListener("change", (event) => {
    invFilterState.rarity = event.target.value;
    invPagination[invTab] = 0;
    invRenderActiveTab();
  });
  document.getElementById("inv-slot-filter")?.addEventListener("change", (event) => {
    invFilterState.slot = event.target.value;
    invPagination.equipment = 0;
    invRenderActiveTab();
  });
  document.getElementById("inv-sort")?.addEventListener("change", (event) => {
    invFilterState.sort = event.target.value;
    invPagination[invTab] = 0;
    invRenderActiveTab();
  });
  invSyncFilterControls();
  invUpdateFilterVisibility();
}

function invToggleConfig() {
  const panel = document.getElementById("inv-config-panel");
  const button = document.getElementById("inv-config-btn");
  if (!panel || !button) return;

  invFilterState.open = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !invFilterState.open);
  button.setAttribute("aria-expanded", String(invFilterState.open));
}

function invSubmitSearch(event) {
  event.preventDefault();
  invFilterState.search = document.getElementById("inv-search")?.value.trim() || "";
  invPagination[invTab] = 0;
  invRenderActiveTab();
}

function invClearSearch() {
  invFilterState.search = "";
  invPagination[invTab] = 0;
  const input = document.getElementById("inv-search");
  if (input) input.value = "";
  invRenderActiveTab();
}

function invSyncFilterControls() {
  const search = document.getElementById("inv-search");
  const category = document.getElementById("inv-category-filter");
  const fragmentStage = document.getElementById("inv-fragment-stage-filter");
  const rarity = document.getElementById("inv-rarity-filter");
  const slot = document.getElementById("inv-slot-filter");
  const sort = document.getElementById("inv-sort");
  if (search) search.value = invFilterState.search;
  if (category) category.value = invFilterState.category;
  if (fragmentStage) fragmentStage.value = invFilterState.fragmentStage;
  if (rarity) rarity.value = invFilterState.rarity;
  invSyncCategoryTabs();
  if (slot) slot.value = invFilterState.slot;
  if (sort) sort.value = invFilterState.sort;
}

function invPageParams(tab) {
  const params = {
    page: invPagination[tab],
    size: invPagination.pageSize,
    search: invFilterState.search,
    rarity: invFilterState.rarity,
    sort: invFilterState.sort
  };
  if (tab === "items") {
    params.category = invFilterState.category;
    params.fragmentStage = invFilterState.fragmentStage;
  } else {
    params.slot = invFilterState.slot;
  }
  return params;
}

async function invLoadItemsPage() {
  if (playerPaginationEnabled) {
    invPageData.items = await apiGet("/inventory/page", invPageParams("items"));
  } else {
    const items = await apiGet("/inventory") || [];
    invPageData.items = { content: items, totalElements: items.length, totalPages: 1 };
  }
  invItems = invPageData.items.content || [];
  return invPageData.items;
}

async function invLoadEquipmentPage() {
  if (!invDigimonId) {
    invPageData.equipment = { content: [], totalElements: 0, totalPages: 0 };
    invEquipments = [];
    return invPageData.equipment;
  }
  if (playerPaginationEnabled) {
    invPageData.equipment = await apiGet("/equipment/inventory/page", invPageParams("equipment"));
  } else {
    const equipment = await apiGet("/equipment/inventory") || [];
    invPageData.equipment = { content: equipment, totalElements: equipment.length, totalPages: 1 };
  }
  invEquipments = invPageData.equipment.content || [];
  return invPageData.equipment;
}

async function invRenderActiveTab() {
  invUpdateFilterVisibility();
  const content = document.getElementById("inv-content");
  if (!content) return;
  content.innerHTML = '<div class="card animate-pulse"><div class="h-32"></div></div>';
  try {
    if (invTab === "items") {
      await invLoadItemsPage();
      invRenderItems();
    } else {
      await invLoadEquipmentPage();
      invRenderEquipment();
    }
  } catch (err) {
    content.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
  }
}

function invUpdateFilterVisibility() {
  const category = document.getElementById("inv-category-filter");
  const categoryTabs = document.getElementById("inv-category-tabs");
  const slot = document.getElementById("inv-slot-filter");
  const fragmentStageWrapper = document.getElementById("inv-fragment-stage-filter-wrapper");
  const isFragmentCategory = invFilterState.category === "FRAGMENT";
  if (category) category.disabled = invTab !== "items";
  if (categoryTabs) categoryTabs.classList.toggle("hidden", invTab !== "items");
  if (fragmentStageWrapper) fragmentStageWrapper.classList.toggle("hidden", invTab !== "items" || !isFragmentCategory);
  if (slot) slot.disabled = invTab !== "equipment";
}

function invUpdateFilterSummary(visible, total, label) {
  const text = gameT("play.inventory.summary", {visible,total,label:gameT(label === "item" ? "play.inventory.items" : "play.inventory.equipment")});
  const summary = document.getElementById("inv-filter-summary");
  const visibleSummary = document.getElementById("inv-visible-summary");
  if (summary) summary.textContent = text;
  if (visibleSummary) visibleSummary.textContent = text;
}

function invNormalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function invResolvedCategory(item) {
  const type = String(item?.itemType || "").toUpperCase();
  const definitionCode = String(item?.itemDefinition?.code || "").toUpperCase();
  if (type.startsWith("FRAGMENT_") || definitionCode.startsWith("FRAGMENT_")) return "FRAGMENT";

  const definitionCategory = item?.itemDefinition?.category;
  if (definitionCategory) return String(definitionCategory).toUpperCase();

  if (type.startsWith("DIGITAMA_")) return "DIGITAMA";
  if (type.startsWith("INCUBATOR_")) return "INCUBATOR";
  if (type === "LOOT_CHEST") return "CHEST";
  if (type === "EVOLUTION_MATERIAL") return "EVOLUTION_MATERIAL";
  if (type.startsWith("FRAGMENT_")) return "FRAGMENT";
  if (type === "POTION_SMALL" || type.startsWith("XP_DISC_") || type.startsWith("STORAGE_SLOT_") || type === "INCUBATION_SLOT_UNLOCK" || type === "MISSION_SLOT_UNLOCK") return "CONSUMABLE";
  if (type === "TRAINING_STONE" || type === "DATA_CORE" || type === "REFINEMENT_STONE") return "MATERIAL";
  return "OTHER";
}

function invItemDisplayName(item) {
  return gameItemName(item?.itemDefinition?.code || item?.itemType, item?.itemDefinition?.name || invItemName(item?.itemType));
}

function invFragmentStage(item) {
  const type = String(item?.itemType || "").toUpperCase();
  const icon = String(item?.itemDefinition?.icon || "").toUpperCase();

  if (type === "FRAGMENT_BABY_II" || icon.includes("BABY2") || icon.includes("BABY_II")) return "BABY_II";
  if (type === "FRAGMENT_ROOKIE" || icon.includes("ROOKIE")) return "ROOKIE";
  if (type === "FRAGMENT_CHAMPION" || icon.includes("CHAMPION")) return "CHAMPION";
  if (type === "FRAGMENT_ULTIMATE" || icon.includes("ULTIMATE")) return "ULTIMATE";
  if (type === "FRAGMENT_MEGA" || icon.includes("MEGA")) return "MEGA";
  return null;
}

function invGetFilteredItems() {
  const search = invNormalize(invFilterState.search);
  return invAggregateItems(invItems)
    .filter(item => Number(item.quantity) > 0)
    .filter(item => {
      const matchesSearch = !search || [
        invItemDisplayName(item),
        item.itemType,
        item.itemDefinition?.code,
        item.itemDefinition?.category,
        item.itemDefinition?.rarity
      ].some(value => invNormalize(value).includes(search));
      const matchesCategory = invFilterState.category === "ALL" || invResolvedCategory(item) === invFilterState.category;
      const matchesFragmentStage = invFilterState.category !== "FRAGMENT"
        || invFilterState.fragmentStage === "ALL"
        || invFragmentStage(item) === invFilterState.fragmentStage;
      const itemRarity = String(item.itemDefinition?.rarity || "").toUpperCase();
      const matchesRarity = invFilterState.rarity === "ALL" || itemRarity === invFilterState.rarity;
      return matchesSearch && matchesCategory && matchesFragmentStage && matchesRarity;
    });
}

function invRarityRank(rarity) {
  return {
    COMMON: 1,
    RARE: 2,
    EPIC: 3,
    LEGENDARY: 4
  }[String(rarity || "").toUpperCase()] || 0;
}

function invCompareText(a, b) {
  return String(a || "").localeCompare(String(b || ""), getGameLocale(), { sensitivity: "base" });
}

// ==================== ITEMS TAB ====================

function invRenderItems() {
  const content = document.getElementById("inv-content");
  const page = invPageData.items;
  const filteredItems = playerPaginationEnabled ? null : invSortItems(invGetFilteredItems());
  const items = playerPaginationEnabled ? (page.content || []) : filteredItems;
  invUpdateFilterSummary(
    playerPaginationEnabled ? invGetPageSummary("items", page.totalElements) : items.length,
    playerPaginationEnabled ? page.totalElements : items.length,
    "item"
  );

  if (items.length === 0) {
    const emptyMessage = page.totalElements === 0 ? gameT("play.nenhum.item.no.inventario") : gameT("play.nenhum.item.encontrado.com.os.filtros.atuais");
    content.innerHTML = `<div class="inventory-empty-state"><span class="inventory-empty-icon" aria-hidden="true">⌁</span><p>${emptyMessage}</p><span data-i18n="play.tente.ajustar.a.categoria.a.busca.ou.os.filtros.avancados">${escapeHtml(gameT("play.tente.ajustar.a.categoria.a.busca.ou.os.filtros.avancados"))}</span></div>`;
    return;
  }

  content.innerHTML = items.map(item => {
    const def = item.itemDefinition;
    const isXpDiskItem = invIsXpDisk(item.itemType);
    const isBatchUsableItem = isXpDiskItem || item.itemType === "POTION_SMALL" || item.itemType === "TRAINING_STONE" || item.itemType === "DATA_CORE";
    const name = invItemDisplayName(item);
    const emoji = item.itemType === "SKILL_TRAINING_DISC" ? "💿" : isXpDiskItem ? invItemEmoji(item.itemType) : def ? invCategoryEmoji(def.category) : invItemEmoji(item.itemType);
    const catName = def ? invCategoryLabel(def.category) : invItemCategoryName(item.itemType);
    const category = invResolvedCategory(item);
    const catBadge = def ? invCategoryBadge(category) : invItemCategory(item.itemType);
    const chestCode = category === "CHEST" && def ? def.code : null;
    const isChest = item.itemType === "LOOT_CHEST" || !!chestCode;
    const chestQuantityInputId = chestCode ? `inv-chest-quantity-${String(chestCode).replace(/[^a-zA-Z0-9_-]/g, "-")}` : null;
    const batchQuantityInputId = isBatchUsableItem ? `inv-batch-quantity-${String(item.itemType).replace(/[^a-zA-Z0-9_-]/g, "-")}` : null;
    const maxUseQuantity = Math.min(999, Math.max(1, Number(item.quantity) || 1));
    const digitamaItem = category === "DIGITAMA" || item.itemType.startsWith("DIGITAMA_");
    const incubatorItem = category === "INCUBATOR" || item.itemType.startsWith("INCUBATOR_");
    const incubationOnly = digitamaItem || incubatorItem;
    const usable = !incubationOnly && (def ? def.usable : invIsUsable(item.itemType));
    const action = isChest && chestCode ? `
      <div class="inventory-chest-controls flex items-center gap-1">
        <input id="${chestQuantityInputId}" class="input inventory-quantity-input text-center" type="number" min="1" max="${maxUseQuantity}" value="1" aria-label="${escapeAttr(gameT("play.quantidade.de.baus"))}" data-i18n-aria="play.quantidade.de.baus" />
        <button class="btn-sm btn-primary inventory-chest-open-btn whitespace-nowrap" onclick="invOpenChest('${escapeHtml(chestCode)}', document.getElementById('${chestQuantityInputId}').value)" data-i18n="play.abrir">${escapeHtml(gameT("play.abrir"))}</button>
        <button type="button" class="btn-sm btn-secondary inventory-max-btn whitespace-nowrap" onclick="document.getElementById('${chestQuantityInputId}').value = ${maxUseQuantity}" data-i18n="play.max">${escapeHtml(gameT("play.max"))}</button>
      </div>
    ` : incubatorItem ? `
      <button class="btn-sm btn-primary whitespace-nowrap" onclick="navigateTo('incubation')" data-i18n="play.usar">${escapeHtml(gameT("play.usar"))}</button>
    ` : item.itemType === "SKILL_TRAINING_DISC" ? `<button type="button" class="btn-sm btn-primary" onclick="navigateTo('skills')">${escapeHtml(gameT("skills.discs.inventory"))}</button>` : isBatchUsableItem ? `
      <div class="inventory-batch-controls">
        <input id="${batchQuantityInputId}" class="input w-16 text-center" type="number" min="1" max="${maxUseQuantity}" value="1" aria-label="${escapeAttr(gameT("play.quantity.of",{name}))}" />
        <button class="btn-sm btn-primary whitespace-nowrap" onclick="invUseItem('${escapeHtml(item.itemType)}', document.getElementById('${batchQuantityInputId}').value)" data-i18n="play.usar">${escapeHtml(gameT("play.usar"))}</button>
        <button type="button" class="btn-sm btn-secondary inventory-max-btn whitespace-nowrap" onclick="document.getElementById('${batchQuantityInputId}').value = ${maxUseQuantity}" data-i18n="play.max">${escapeHtml(gameT("play.max"))}</button>
      </div>
    ` : usable ? `
      <button class="btn-sm btn-primary" onclick="invUseItem('${escapeHtml(item.itemType)}')" data-i18n="play.usar">${escapeHtml(gameT("play.usar"))}</button>
    ` : "";

    return `
      <article class="inventory-item-card">
        <div class="inventory-item-icon ${isChest ? "inventory-item-icon-chest" : ""}" aria-hidden="true">${isChest ? renderChestIcon("w-12 h-12") : emoji}</div>
        <div class="inventory-item-body">
          <div class="inventory-item-heading">
            <p class="inventory-item-name" title="${escapeAttr(name)}" aria-label="${escapeAttr(name)}">${escapeHtml(name)}</p>
            <span class="inventory-quantity-badge">${escapeHtml(gameT("rest.a5bd427b6b77", {v5:(item.quantity)}))}</span>
          </div>
          <div class="inventory-item-meta">
            <span class="badge badge-${catBadge}">${escapeHtml(catName)}</span>
          </div>
        </div>
        <div class="inventory-item-action">${action}</div>
      </article>
    `;
  }).join("") + invRenderPagination("items", page.totalElements, page.totalPages);
}

function invGetPagedEntries(tab, entries) {
  const totalPages = Math.max(1, Math.ceil(entries.length / invPagination.pageSize));
  invPagination[tab] = Math.min(Math.max(0, invPagination[tab]), totalPages - 1);
  const start = invPagination[tab] * invPagination.pageSize;
  return entries.slice(start, start + invPagination.pageSize);
}

function invGetPageSummary(tab, total) {
  if (total === 0) return 0;
  const start = invPagination[tab] * invPagination.pageSize + 1;
  return `${start}-${Math.min(start + invPagination.pageSize - 1, total)}`;
}

function invRenderPagination(tab, total, backendTotalPages = null) {
  if (!playerPaginationEnabled) return "";
  const totalPages = backendTotalPages == null ? Math.ceil(total / invPagination.pageSize) : backendTotalPages;
  if (totalPages <= 1) return "";
  const currentPage = invPagination[tab];
  return `<div class="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-800"><span class="text-xs text-slate-500">${escapeHtml(gameT("play.pagination", {page:currentPage+1,total:totalPages}))}</span><div class="flex gap-2"><button type="button" class="btn-sm btn-secondary" ${currentPage === 0 ? "disabled" : ""} onclick="invSetPage('${tab}', ${currentPage - 1})" data-i18n="play.anterior">${escapeHtml(gameT("play.anterior"))}</button><button type="button" class="btn-sm btn-secondary" ${currentPage >= totalPages - 1 ? "disabled" : ""} onclick="invSetPage('${tab}', ${currentPage + 1})">${escapeHtml(gameT("play.proxima"))}</button></div></div>`;
}

function invSetPage(tab, page) {
  invPagination[tab] = Math.max(0, Number(page) || 0);
  invRenderActiveTab();
}

function invAggregateItems(items) {
  const grouped = new Map();

  for (const item of items || []) {
    const definitionCode = item.itemDefinition && item.itemDefinition.code;
    const key = definitionCode || item.itemType;
    const existing = grouped.get(key);

    if (!existing) {
      grouped.set(key, { ...item });
      continue;
    }

    existing.quantity += item.quantity || 0;
    if (!existing.itemDefinition && item.itemDefinition) {
      existing.itemDefinition = item.itemDefinition;
    }
  }

  return Array.from(grouped.values());
}

function invItemCategoryOrder(item) {
  const category = item.itemDefinition
    ? String(item.itemDefinition.category || "").toUpperCase()
    : String(item.itemType || "").startsWith("DIGITAMA_")
      ? "DIGITAMA"
      : String(item.itemType || "").startsWith("INCUBATOR_")
        ? "INCUBATOR"
        : String(item.itemType || "") === "LOOT_CHEST"
          ? "CHEST"
          : String(item.itemType || "") === "EVOLUTION_MATERIAL"
            ? "EVOLUTION_MATERIAL"
            : String(item.itemType || "").startsWith("FRAGMENT_")
              ? "FRAGMENT"
              : (String(item.itemType || "") === "POTION_SMALL" || String(item.itemType || "").startsWith("XP_DISC_"))
                ? "CONSUMABLE"
                : String(item.itemType || "").startsWith("STORAGE_SLOT_")
                  ? "CONSUMABLE"
                  : String(item.itemType || "") === "TRAINING_STONE" || String(item.itemType || "") === "DATA_CORE"
                || String(item.itemType || "") === "REFINEMENT_STONE"
                ? "MATERIAL"
                : "OTHER";

  const order = {
    CONSUMABLE: 10,
    MATERIAL: 20,
    EVOLUTION_MATERIAL: 30,
    FRAGMENT: 40,
    DIGITAMA: 50,
    INCUBATOR: 60,
    CHEST: 70,
    OTHER: 99
  };
  return order[category] || order.OTHER;
}

function invSortItems(items) {
  return [...items].sort((a, b) => {
    const aName = invItemDisplayName(a);
    const bName = invItemDisplayName(b);
    const aCategory = invResolvedCategory(a);
    const bCategory = invResolvedCategory(b);
    const aRarity = a.itemDefinition?.rarity;
    const bRarity = b.itemDefinition?.rarity;
    let comparison = 0;

    switch (invFilterState.sort) {
      case "name-desc":
        comparison = -invCompareText(aName, bName);
        break;
      case "quantity-desc":
        comparison = (Number(b.quantity) || 0) - (Number(a.quantity) || 0);
        break;
      case "quantity-asc":
        comparison = (Number(a.quantity) || 0) - (Number(b.quantity) || 0);
        break;
      case "category-asc":
        comparison = invCompareText(invCategoryLabel(aCategory), invCategoryLabel(bCategory));
        break;
      case "rarity-desc":
        comparison = invRarityRank(bRarity) - invRarityRank(aRarity);
        break;
      case "rarity-asc":
        comparison = invRarityRank(aRarity) - invRarityRank(bRarity);
        break;
      case "name-asc":
      default:
        comparison = invCompareText(aName, bName);
        break;
    }

    if (comparison !== 0) return comparison;
    const aCode = a.itemDefinition?.code || a.itemType || "";
    const bCode = b.itemDefinition?.code || b.itemType || "";
    return invCompareText(aCode, bCode);
  });
}

function invCategoryEmoji(category) {
  const map = {
    CONSUMABLE: "🧪", MATERIAL: "🔮", FRAGMENT: "🧩",
    EVOLUTION_MATERIAL: "⭐", DIGITAMA: "🥚", INCUBATOR: "📦", CHEST: renderChestIcon("w-10 h-10")
  };
  return map[category] || "📦";
}

function invCategoryLabel(category) {
  const map = {
    CONSUMABLE: gameT("play.consumivel"), MATERIAL: "Material", FRAGMENT: gameT("rest.6d73a0a0f7b6"),
    EVOLUTION_MATERIAL: gameT("play.evolucao"), DIGITAMA: "Digitama", INCUBATOR: gameT("rest.6ee3551d1fda"), CHEST: gameT("play.bau")
  };
  return map[category] || gameT("rest.ecdda59aea5e");
}

function invCategoryBadge(category) {
  const map = {
    CONSUMABLE: "common", MATERIAL: "common", FRAGMENT: "champion",
    EVOLUTION_MATERIAL: "legendary", DIGITAMA: "rare", INCUBATOR: "epic", CHEST: "rare"
  };
  return map[category] || "common";
}

async function invReloadItems() {
  await invLoadItemsPage();
  if (invTab === "items" && document.getElementById("inv-content")) invRenderItems();
}

function invStackLimitDetails(err) {
  const message = gameMessageSource(err);
  const portugueseMatch = message.match(/limite máximo de (\d+) unidades para o item (.+?)\.\s*$/i);
  if (portugueseMatch) return { itemName: portugueseMatch[2], maxStack: portugueseMatch[1] };
  const englishMatch = message.match(/stack limit exceeded for item ['"](.+?)['"]\. Maximum stack: (\d+)/i);
  if (englishMatch) return { itemName: englishMatch[1], maxStack: englishMatch[2] };
  return { itemName: gameT("rest.dcbb38abf3d1"), maxStack: "999" };
}

function invIsStackLimitError(err) {
  return /stack limit exceeded|limite máximo de|limite de stack/i.test(gameMessageSource(err));
}

function invShowStackLimitModal(err, options = {}) {
  const { onIgnore } = options;
  const existing = document.getElementById("inventory-stack-limit-modal");
  if (existing) existing.remove();
  const details = invStackLimitDetails(err);
  const overlay = document.createElement("div");
  overlay.id = "inventory-stack-limit-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80";
  overlay.setAttribute("role", "alertdialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "inventory-stack-limit-title");
  const bodyText = onIgnore
    ? gameT("play.chest.ignore.limit")
    : gameT("play.item.limit.cancel");
  overlay.innerHTML = `
    <div class="card w-full max-w-md border border-amber-700 bg-slate-900" onclick="event.stopPropagation()">
      <div class="flex items-start gap-3">
        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-700 bg-amber-950/50 text-xl text-amber-300" aria-hidden="true">!</div>
        <div>
          <p class="text-xs uppercase tracking-wider text-amber-400 font-bold" data-i18n="play.limite.do.inventario">${escapeHtml(gameT("play.limite.do.inventario"))}</p>
          <h3 id="inventory-stack-limit-title" class="text-xl font-bold mt-1">${onIgnore ? gameT("play.item.no.limite.maximo") : gameT("play.nao.foi.possivel.concluir")}</h3>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-slate-200">${escapeHtml(gameT("play.item.limit", {name:gameContentField(details, "itemName"),limit:details.maxStack}))}</p>
      <p class="mt-3 text-sm leading-relaxed text-slate-400">${bodyText}</p>
      ${onIgnore ? `<button id="inventory-stack-limit-ignore" class="btn-primary mt-6 w-full" data-i18n="play.abrir.mesmo.assim.descartar.excedente">${escapeHtml(gameT("play.abrir.mesmo.assim.descartar.excedente"))}</button><button id="inventory-stack-limit-confirm" class="btn-secondary mt-2 w-full" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button>` : `<button id="inventory-stack-limit-confirm" class="btn-primary mt-6 w-full" data-i18n="play.entendi">${escapeHtml(gameT("play.entendi"))}</button>`}
    </div>
  `;
  document.body.appendChild(overlay);
  const confirmButton = overlay.querySelector("#inventory-stack-limit-confirm");
  const ignoreButton = overlay.querySelector("#inventory-stack-limit-ignore");
  (ignoreButton || confirmButton)?.focus();
  confirmButton?.addEventListener("click", () => overlay.remove());
  ignoreButton?.addEventListener("click", () => {
    overlay.remove();
    onIgnore();
  });
}

async function invUseItem(itemType, quantity = null) {
  if (itemType === "RARITY_REROLL") {
    await invStartRarityReroll();
    return;
  }
  const isXpDiskItem = invIsXpDisk(itemType);
  const isBatchUsableItem = isXpDiskItem || itemType === "POTION_SMALL" || itemType === "TRAINING_STONE" || itemType === "DATA_CORE";
  let requestedQuantity = 1;
  if (isBatchUsableItem) {
    requestedQuantity = quantity == null ? 1 : Number.parseInt(quantity, 10);
    if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1 || requestedQuantity > 999) {
      showToast(gameT("play.informe.uma.quantidade.valida.1.a.999"), "error");
      return;
    }
  }
  if (invItemUseInProgress) return;

  invItemUseInProgress = true;
  try {
    const payload = { itemType: itemType };
    if (isBatchUsableItem) payload.quantity = requestedQuantity;
    const result = await apiPost("/inventory/use", payload);
    const usedQuantity = Math.max(1, Number(result && result.quantity) || requestedQuantity);
    const levelMessage = result && result.levelUp ? " " + gameT("play.level.reached",{level:result.currentLevel}) : "";
    if (result && result.xpGranted > 0) {

      showToast(gameT("play.item.used.xp",{name:invItemName(itemType),count:usedQuantity,xp:result.xpGranted,level:levelMessage}));
    } else {
      showToast(result && result.message
        ? result.message
        : itemType === "INCUBATION_SLOT_UNLOCK"
          ? gameT("play.slot.de.incubacao.desbloqueado")
          : gameT("play.item.used",{name:invItemName(itemType)}));
    }
    await invReloadItems();
    if (result && typeof showNewlyUnlockedContent === "function") {
      showNewlyUnlockedContent(result.newlyUnlockedContent);
    }
  } catch (err) {
    if (invIsStackLimitError(err)) {
      invShowStackLimitModal(err);
    } else {
      showToast(err.message, "error");
    }
  } finally {
    invItemUseInProgress = false;
  }
}

function createChestRequestId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `chest-open-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function invOpenChest(chestCode, quantity = 1, ignoreMaxStackItems = false) {
  if (!chestCode) {
    showToast(gameT("play.definicao.do.bau.nao.encontrada"), "error");
    return null;
  }
  const requestedQuantity = Number.parseInt(quantity, 10);
  if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1) {
    showToast(gameT("play.informe.uma.quantidade.valida.de.baus"), "error");
    return null;
  }
  if (invChestOpeningInProgress) return null;

  invChestOpeningInProgress = true;
  try {
    const result = await apiPost("/inventory/chests/open", {
      chestCode,
      quantity: requestedQuantity,
      requestId: createChestRequestId(),
      ignoreMaxStackItems: !!ignoreMaxStackItems
    });
    invShowChestOpeningResult(result);
    await invReloadItems();
    return result;
  } catch (err) {
    if (invIsStackLimitError(err) && !ignoreMaxStackItems) {
      invShowStackLimitModal(err, {
        onIgnore: () => invOpenChest(chestCode, requestedQuantity, true)
      });
    } else {
      showToast(err.message, "error");
    }
    return null;
  } finally {
    invChestOpeningInProgress = false;
  }
}

function invShowChestOpeningResult(result) {
  const existing = document.getElementById("chest-opening-overlay");
  if (existing) existing.remove();

  const items = Array.isArray(result && result.items) ? result.items : [];
  const chestQuantity = Math.max(1, Number(result && result.quantity) || 1);
  const title = result && result.replayed ? gameT("play.abertura.ja.processada") : chestQuantity > 1 ? gameT("play.baus.abertos") : gameT("play.bau.aberto");
  const message = result && result.message ? result.message : gameT("play.recompensas.recebidas");
  const itemsAtStackLimit = Array.isArray(result && result.itemsAtStackLimit) ? result.itemsAtStackLimit : [];
  const stackLimitWarningHtml = itemsAtStackLimit.length > 0 ? `
    <div class="card-sm mb-4 border border-amber-700 bg-amber-950/20 shrink-0">
      <p class="text-xs text-amber-300 leading-relaxed"><strong data-i18n="play.atencao">${escapeHtml(gameT("play.atencao"))}</strong> ${escapeHtml(gameT("play.chest.discarded", {names:itemsAtStackLimit.join(", ")}))}</p>
    </div>
  ` : "";

  const overlay = document.createElement("div");
  overlay.id = "chest-opening-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,.82);z-index:60;display:flex;align-items:center;justify-content:center;padding:1rem;";
  overlay.onclick = (event) => {
    if (event.target === overlay) overlay.remove();
  };

  overlay.innerHTML = `
    <div class="card w-full max-w-md max-h-[88vh] border-cyan-800 shadow-2xl flex flex-col overflow-hidden">
      <div class="text-center mb-4 shrink-0">
        <div class="flex justify-center mb-2">${renderChestIcon("w-24 h-24")}</div>
        <h3 class="text-xl font-bold">${escapeHtml(title)}</h3>
        <p class="text-sm text-slate-400 mt-1">${escapeHtml(result && gameContentField(result, "chestName") || gameT("play.bau"))} · ${chestQuantity} ${gameT(chestQuantity===1 ? "play.chest.singular" : "play.chest.plural")}</p>
        <p class="text-xs text-slate-500 mt-2" data-i18n="play.own.rarity">${escapeHtml(gameT("play.own.rarity"))}</p>
      </div>
      <div class="card-sm mb-4 flex min-h-0 max-h-[52vh] flex-col overflow-hidden shrink-0">
        <p class="text-xs text-slate-400 mb-2 shrink-0" data-i18n="play.recompensas">${escapeHtml(gameT("play.recompensas"))}</p>
        <div class="min-h-0 overflow-y-auto overscroll-contain pr-3">
        ${items.length > 0 ? items.map(item => {
          const isEquipment = String(item.itemType || "") === "EQUIPMENT";
          const effectiveRarity = isEquipment ? item.equipmentRarity : item.rarity;
          const rarityLabel = effectiveRarity ? formatRarity(effectiveRarity) : gameT("rest.e3aa5e34589f");
          const itemName = gameServerText(item.itemName || item.equipmentTemplateName || item.materialCode || invItemName(item.itemType));
          return `
          <div class="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <p class="font-semibold text-sm truncate">${escapeHtml(itemName)}</p>
                ${effectiveRarity ? `<span class="badge badge-${String(effectiveRarity).toLowerCase()}">${escapeHtml(rarityLabel)}</span>` : ""}
              </div>
              ${isEquipment ? `<p class="text-xs font-semibold text-slate-300 mt-1">${escapeHtml(gameT("rest.a1f0ee246f0b", {v0:(rarityLabel)}))}</p><p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("rest.29e9406314c5", {v1:(item.equipmentTemplateName || item.itemCode || itemName)}))}</p>` : item.materialCode ? `<p class="text-xs text-slate-500" data-i18n="play.material.de.evolucao">${escapeHtml(gameT("play.material.de.evolucao"))}</p>` : ""}
            </div>
            <span class="font-bold text-cyan-300 ml-3">${escapeHtml(gameT("rest.9c45f727f583", {v3:(item.quantity)}))}</span>
          </div>
        `;
        }).join("") : `<p class="text-sm text-slate-400" data-i18n="play.nenhum.item.foi.informado">${escapeHtml(gameT("play.nenhum.item.foi.informado"))}</p>`}
        </div>
      </div>
      ${stackLimitWarningHtml}
      <p class="text-xs text-slate-400 text-center mb-4 shrink-0">${escapeHtml(message)}</p>
      <button class="btn-primary w-full shrink-0" onclick="document.getElementById('chest-opening-overlay').remove()" data-i18n="play.continuar">${escapeHtml(gameT("play.continuar"))}</button>
    </div>
  `;

  document.body.appendChild(overlay);
}


function invIsXpDisk(itemType) {
  return String(itemType || "").startsWith("XP_DISC_");
}

function invItemName(itemType) {
  const map = {
    POTION_SMALL: gameT("play.pocao.pequena"),
    ENERGY_CELL: gameT("play.celula.de.energia"),
    VIP_ENERGY_CHARGE: gameT("play.carga.de.energia.total"),
    VIP_DAY_PASS: gameT("play.passe.vip.de.1.dia"),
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
    INCUBATION_SLOT_UNLOCK: gameT("play.expansor.de.slot.de.incubacao"),
    MISSION_SLOT_UNLOCK: gameT("play.expansor.de.slot.de.missao"),
    STORAGE_SLOT_1: gameT("rest.dd9bc84b481c"),
    STORAGE_SLOT_5: gameT("rest.2a135a118f55"),
    STORAGE_SLOT_10: gameT("rest.cd6bff078710"),
    XP_DISC_1: gameT("play.xp.disc.1"),
    XP_DISC_3: gameT("play.xp.disc.3"),
    XP_DISC_5: gameT("play.xp.disc.5"),
    XP_DISC_10: gameT("play.xp.disc.10"),
    XP_DISC_15: gameT("play.xp.disc.15"),
    XP_DISC_20: gameT("play.xp.disc.20"),
    FRAGMENT_ROOKIE: gameT("play.fragmento.rookie"),
    FRAGMENT_CHAMPION: gameT("play.fragmento.champion"),
    FRAGMENT_ULTIMATE: gameT("play.fragmento.ultimate"),
    FRAGMENT_MEGA: gameT("play.fragmento.mega"),
    EVOLUTION_MATERIAL: gameT("play.material.de.evolucao.85bab8"),
    LOOT_CHEST: gameT("play.bau"),
    RARITY_REROLL: gameT("play.dado.de.raridade")
  };
  return gameItemName(itemType, map[itemType] || itemType);
}

function invItemEmoji(itemType) {
  const map = {
    VIP_DAY_PASS: "✦", VIP_ENERGY_CHARGE: "⚡", ENERGY_CELL: "🔋", POTION_SMALL: "🧪", TRAINING_STONE: "💎", DATA_CORE: "🔮",
    DIGITAMA_STARTER: "⭐", DIGITAMA_FIRE: "🔥", DIGITAMA_WATER: "💧", DIGITAMA_NATURE: "🌿",
    DIGITAMA_EARTH: "🌍", DIGITAMA_WIND: "🌪️", DIGITAMA_LIGHT: "✨", DIGITAMA_DARK: "🌑",
    DIGITAMA_THUNDER: "⚡", DIGITAMA_NEUTRAL: "⚪", DIGITAMA_ICE: "❄️", DIGITAMA_STEEL: "⚙️",
    INCUBATOR_COMMON: "📦", INCUBATOR_RARE: "📦", INCUBATOR_EPIC: "📦", INCUBATOR_LEGENDARY: "🌟",
    INCUBATION_SLOT_UNLOCK: "🔓", MISSION_SLOT_UNLOCK: "🚀",
    STORAGE_SLOT_1: "🗄️", STORAGE_SLOT_5: "🗄️", STORAGE_SLOT_10: "🗄️",
    XP_DISC_1: "💿", XP_DISC_3: "💿", XP_DISC_5: "💿",
    XP_DISC_10: "💿", XP_DISC_15: "💿", XP_DISC_20: "💿",
    FRAGMENT_ROOKIE: "🧩", FRAGMENT_CHAMPION: "🧩", FRAGMENT_ULTIMATE: "🧩", FRAGMENT_MEGA: "🧩",
    EVOLUTION_MATERIAL: "⭐",
    LOOT_CHEST: renderChestIcon("w-10 h-10"),
    RARITY_REROLL: "🎲"
  };
  return map[itemType] || "📦";
}

function invIsUsable(itemType) {
  const usable = ["VIP_DAY_PASS", "VIP_ENERGY_CHARGE", "ENERGY_CELL", "POTION_SMALL", "TRAINING_STONE", "DATA_CORE", "INCUBATION_SLOT_UNLOCK", "MISSION_SLOT_UNLOCK",
    "STORAGE_SLOT_1", "STORAGE_SLOT_5", "STORAGE_SLOT_10",
    "XP_DISC_1", "XP_DISC_3", "XP_DISC_5", "XP_DISC_10", "XP_DISC_15", "XP_DISC_20", "RARITY_REROLL"];
  return usable.includes(itemType);
}

function invItemCategory(itemType) {
  if (itemType === "POTION_SMALL" || itemType === "INCUBATION_SLOT_UNLOCK" || itemType === "MISSION_SLOT_UNLOCK"
      || itemType.startsWith("STORAGE_SLOT_")) return "common";
  if (itemType.startsWith("XP_DISC_")) return "rare";
  if (itemType.startsWith("DIGITAMA_")) return "rare";
  if (itemType.startsWith("INCUBATOR_")) return "epic";
  if (itemType.startsWith("FRAGMENT_")) return "champion";
  if (itemType === "EVOLUTION_MATERIAL") return "legendary";
  if (itemType === "VIP_DAY_PASS") return "legendary";
  if (itemType === "RARITY_REROLL") return "epic";
  if (itemType === "LOOT_CHEST") return "rare";
  return "common";
}

function invItemCategoryName(itemType) {
  if (itemType === "VIP_DAY_PASS") return "VIP";
  if (itemType === "POTION_SMALL") return gameT("play.pocao");
  if (itemType === "INCUBATION_SLOT_UNLOCK") return gameT("play.incubacao");
  if (itemType === "MISSION_SLOT_UNLOCK") return gameT("play.missoes");
  if (itemType.startsWith("STORAGE_SLOT_")) return gameT("rest.9e092dda4f0e");
  if (itemType.startsWith("XP_DISC_")) return gameT("play.experiencia");
  if (itemType === "TRAINING_STONE" || itemType === "DATA_CORE") return "Material";
  if (itemType.startsWith("DIGITAMA_")) return "Digitama";
  if (itemType.startsWith("INCUBATOR_")) return gameT("rest.6ee3551d1fda");
  if (itemType.startsWith("FRAGMENT_")) return gameT("rest.6d73a0a0f7b6");
  if (itemType === "EVOLUTION_MATERIAL") return gameT("play.evolucao");
  if (itemType === "LOOT_CHEST") return gameT("play.bau");
  if (itemType === "RARITY_REROLL") return gameT("play.raridade");
  return gameT("rest.ecdda59aea5e");
}

async function invStartRarityReroll() {
  if (invItemUseInProgress) return;
  invItemUseInProgress = true;
  try {
    const result = await apiPost("/inventory/rarity-reroll/start", {});
    invShowRarityRerollModal(result);
    await invReloadItems();
  } catch (err) {
    showToast(err.message || gameT("play.nao.foi.possivel.usar.o.dado.de.raridade"), "error");
  } finally {
    invItemUseInProgress = false;
  }
}

function invRarityBadgeClass(rarity) {
  const map = {
    COMMON: "badge-common",
    RARE: "badge-rare",
    EPIC: "badge-epic",
    LEGENDARY: "badge-legendary"
  };
  return map[String(rarity || "").toUpperCase()] || "badge-common";
}

function invRarityBoxClass(rarity) {
  const map = {
    COMMON: "rarity-box-common",
    RARE: "rarity-box-rare",
    EPIC: "rarity-box-epic",
    LEGENDARY: "rarity-box-legendary"
  };
  return map[String(rarity || "").toUpperCase()] || "rarity-box-common";
}

function invShowRarityRerollModal(result) {
  document.getElementById("rarity-reroll-overlay")?.remove();
  const currentRarityClass = invRarityBadgeClass(result.currentRarity);
  const newRarityClass = invRarityBadgeClass(result.newRarity);
  const newRarityLabel = result.newRarity ? formatRarity(result.newRarity) : gameT("play.sem.alteracao");
  const currentRarityBoxClass = invRarityBoxClass(result.currentRarity);
  const newRarityBoxClass = invRarityBoxClass(result.newRarity);
  const actionButtons = result.rerollId
    ? `<div class="grid grid-cols-1 gap-2"><button class="btn-primary" onclick="invResolveRarityReroll('${result.rerollId}','accept')" data-i18n="play.aceitar.nova">${escapeHtml(gameT("play.aceitar.nova"))}</button><button class="btn-secondary" onclick="invResolveRarityReroll('${result.rerollId}','keep',false)" data-i18n="play.manter.e.fechar">${escapeHtml(gameT("play.manter.e.fechar"))}</button><button class="btn-secondary" onclick="invResolveRarityReroll('${result.rerollId}','keep',true)" data-i18n="play.manter.e.usar.outro.dado">${escapeHtml(gameT("play.manter.e.usar.outro.dado"))}</button></div>`
    : `<div class="rounded-lg border border-slate-700 bg-slate-900/70 p-3 text-center text-sm text-slate-300 mb-4">${result.message || gameT("play.o.dado.de.raridade.nao.alterou.a.raridade.do.digimon")}</div><button class="btn-secondary w-full" onclick="document.getElementById('rarity-reroll-overlay')?.remove()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button>`;
  const overlay = document.createElement("div");
  overlay.id = "rarity-reroll-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,.82);z-index:70;display:flex;align-items:center;justify-content:center;padding:1rem;";
  overlay.innerHTML = `<div class="card w-full max-w-md" role="dialog" aria-modal="true"><div class="flex justify-between items-start gap-4 mb-5"><div><p class="text-xs uppercase tracking-wider text-fuchsia-400 font-bold" data-i18n="play.dado.de.raridade">${escapeHtml(gameT("play.dado.de.raridade"))}</p>
<h3 class="text-xl font-bold mt-1" data-i18n="play.escolha.o.destino">${escapeHtml(gameT("play.escolha.o.destino"))}</h3></div><button class="text-slate-400 hover:text-white text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="document.getElementById('rarity-reroll-overlay')?.remove()">${escapeHtml("×")}</button></div><div class="grid grid-cols-2 gap-3 mb-4"><div class="rarity-box ${currentRarityBoxClass} p-4 text-center"><p class="rarity-box-label text-xs" data-i18n="play.raridade.atual">${escapeHtml(gameT("play.raridade.atual"))}</p><p class="mt-2"><span class="badge ${currentRarityClass}">${formatRarity(result.currentRarity)}</span></p></div><div class="rarity-box ${newRarityBoxClass} p-4 text-center"><p class="rarity-box-label text-xs" data-i18n="play.nova.raridade">${escapeHtml(gameT("play.nova.raridade"))}</p><p class="mt-2"><span class="badge ${newRarityClass}">${newRarityLabel}</span></p></div></div><p class="text-sm text-slate-300 mb-5">${escapeHtml(gameT("play.rarity.keep.cost"))} <strong class="text-amber-300">${escapeHtml(gameT("rest.67cfc8a3c18d", {v12:(Number(result.keepCostBits).toLocaleString(getGameLocale()))}))}</strong>.</p>${actionButtons}</div>`;
  overlay.onclick = (event) => { if (event.target === overlay) overlay.remove(); };
  document.body.appendChild(overlay);
}

async function invResolveRarityReroll(id, action, retry = false) {
  const overlay = document.getElementById("rarity-reroll-overlay");
  try {
    const result = await apiPost(`/inventory/rarity-reroll/${id}/${action}`, {});
    overlay?.remove();
    showToast(result.message || gameT("play.dado.de.raridade.processado.com.sucesso"));
    await invReloadItems();
    if (action === "keep" && retry) await invStartRarityReroll();
  } catch (err) { showToast(err.message || gameT("play.nao.foi.possivel.processar.o.dado.de.raridade"), "error");
 }
}

// ==================== EQUIPMENT TAB ====================

function invSetLabel(setCode) {
  const map = {
    BERSERKER: "Berserker", GUARDIAN: gameT("play.guardian"),
    VITALITY: gameT("play.vitalidade"), BALANCED: gameT("rest.091f0ddfeb9d")
  };
  return map[setCode] || setCode;
}

function invSetBadge(setCode) {
  const map = {
    BERSERKER: "legendary", GUARDIAN: "rare",
    VITALITY: "epic", BALANCED: "champion"
  };
  return map[setCode] || "common";
}

function invGetFilteredEquipments() {
  const search = invNormalize(invFilterState.search);
  return invEquipments.filter(equipment => {
    const matchesSearch = !search || [
      equipment.name,
      equipment.setCode,
      equipment.slot,
      equipment.rarity,
      equipment.tier,
      equipment.refinementLevel
    ].some(value => invNormalize(value).includes(search));
    const matchesSlot = invFilterState.slot === "ALL" || String(equipment.slot || "").toUpperCase() === invFilterState.slot;
    const matchesRarity = invFilterState.rarity === "ALL" || String(equipment.rarity || "").toUpperCase() === invFilterState.rarity;
    return matchesSearch && matchesSlot && matchesRarity;
  });
}

function invSortEquipments(equipments) {
  return [...equipments].sort((a, b) => {
    if (a.equipped && !b.equipped) return -1;
    if (!a.equipped && b.equipped) return 1;

    const aName = a.name || "";
    const bName = b.name || "";
    let comparison = 0;
    switch (invFilterState.sort) {
      case "name-desc":
        comparison = -invCompareText(aName, bName);
        break;
      case "rarity-desc":
        comparison = invRarityRank(b.rarity) - invRarityRank(a.rarity);
        break;
      case "rarity-asc":
        comparison = invRarityRank(a.rarity) - invRarityRank(b.rarity);
        break;
      case "level-desc":
        comparison = (Number(b.tier) || 0) - (Number(a.tier) || 0);
        break;
      case "refinement-desc":
        comparison = (Number(b.refinementLevel) || 0) - (Number(a.refinementLevel) || 0);
        break;
      case "name-asc":
      default:
        comparison = invCompareText(aName, bName);
        break;
    }

    if (comparison !== 0) return comparison;
    return invCompareText(aName, bName);
  });
}

function invEnhancementCoreLabel(code) {
  const map = {
    BASIC_ENHANCEMENT_CORE: gameT("play.nucleo.de.aprimoramento"),
    ADVANCED_ENHANCEMENT_CORE: gameT("play.nucleo.avancado"),
    SUPREME_ENHANCEMENT_CORE: gameT("play.nucleo.supremo")
  };
  return map[code] || code;
}
function invEnhancementCoreInfo(targetTier) {
  if (targetTier <= 4) return { code: "BASIC_ENHANCEMENT_CORE", label: gameT("play.nucleo.de.aprimoramento") };
  if (targetTier <= 7) return { code: "ADVANCED_ENHANCEMENT_CORE", label: gameT("play.nucleo.avancado") };
  return { code: "SUPREME_ENHANCEMENT_CORE", label: gameT("play.nucleo.supremo") };
}
function invDismantleReward(tier) {
  if (tier <= 3) return { code: "BASIC_ENHANCEMENT_CORE", label: gameT("play.nucleo.de.aprimoramento"), quantity: tier === 3 ? 2 : 1 };
  if (tier <= 6) return { code: "ADVANCED_ENHANCEMENT_CORE", label: gameT("play.nucleo.avancado"), quantity: tier === 6 ? 2 : 1 };
  return { code: "SUPREME_ENHANCEMENT_CORE", label: gameT("play.nucleo.supremo"), quantity: tier === 9 ? 2 : 1 };
}
function invExactEquipmentKey(equipment) {
  return [equipment.name, equipment.setCode, equipment.slot, equipment.tier, equipment.rarity].map(value => String(value || "").toUpperCase()).join("|");
}
function invCoreQuantity(items, code) {
  return (items || []).filter(item => item.itemDefinition?.code === code || item.itemType === code).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
}
async function invOpenEnhancementModal(equipmentId) {
  const target = invEquipments.find(equipment => equipment.id === equipmentId);
  if (!target) { showToast(gameT("play.equipamento.nao.encontrado.no.inventario"), "error"); return; }
  let equipments;
  let items;
  try {
    [equipments, items] = await Promise.all([apiGet("/equipment/inventory"), apiGet("/inventory")]);
  } catch (err) { showToast(err.message, "error"); return; }
  const freshTarget = equipments.find(equipment => equipment.id === equipmentId) || target;
  const targetTier = Number(freshTarget.tier) || 1;
  if (targetTier >= 10) { showToast(gameT("play.este.equipamento.ja.esta.no.tier.maximo"), "error"); return; }
  if (freshTarget.locked) { showToast(gameT("play.destranque.o.equipamento.antes.de.aprimorar"), "error"); return; }
  const candidates = equipments.filter(equipment => equipment.id !== equipmentId && !equipment.equipped && !equipment.locked && invExactEquipmentKey(equipment) === invExactEquipmentKey(freshTarget));
  const nextTier = targetTier + 1;
  const requiredCopies = nextTier <= 5 ? 3 : nextTier <= 8 ? 4 : 5;
  const requiredMaterials = requiredCopies - 1;
  const core = invEnhancementCoreInfo(nextTier);
  const coreQuantity = invCoreQuantity(items, core.code);
  const overlay = document.createElement("div");
  overlay.id = "inventory-enhancement-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80";
  overlay.innerHTML = `<div class="card w-full max-w-lg max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()" role="dialog" aria-modal="true" aria-labelledby="inventory-enhancement-title"><div class="flex items-start justify-between gap-3 mb-4"><div><p class="text-xs uppercase tracking-wider text-cyan-300 font-bold" data-i18n="play.aprimoramento.de.equipamento">${escapeHtml(gameT("play.aprimoramento.de.equipamento"))}</p><h3 id="inventory-enhancement-title" class="font-bold text-xl mt-1">${escapeHtml(gameT("rest.a658eeb75abc", {v1:(gameContentField(freshTarget, "name")),v2:(nextTier)}))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("play.enhance.copies", {count:requiredMaterials}))}</p></div><button class="text-slate-400 text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="invCloseEnhancementModal()">${escapeHtml("×")}</button></div><div class="rounded-xl border border-cyan-900/60 bg-cyan-950/20 p-3 mb-4"><div class="flex justify-between text-sm"><span class="text-slate-400" data-i18n="play.equipamentos.necessarios">${escapeHtml(gameT("play.equipamentos.necessarios"))}</span><strong class="text-cyan-200">${escapeHtml(gameT("play.copies.total", {count:requiredCopies}))}</strong></div><div class="flex justify-between text-sm mt-2"><span class="text-slate-400" data-i18n="play.equipamento.principal">${escapeHtml(gameT("play.equipamento.principal"))}</span><strong class="text-cyan-200">${escapeHtml(gameT("rest.da33f0df231a", {v8:(targetTier),v9:(formatRarity(freshTarget.rarity))}))}</strong></div><div class="flex justify-between text-sm mt-2"><span class="text-slate-400" data-i18n="play.nucleo.necessario">${escapeHtml(gameT("play.nucleo.necessario"))}</span><strong class="${coreQuantity > 0 ? "text-emerald-300" : "text-red-300"}">${escapeHtml(core.label)} · ${coreQuantity}/1</strong></div></div><p class="text-xs uppercase tracking-wider text-slate-500 mb-2">${escapeHtml(gameT("play.copies.compatible", {count:candidates.length}))}</p><div id="inventory-enhancement-materials" class="flex flex-col gap-2 mb-4">${candidates.length ? candidates.map(candidate => `<label class="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-950/50 p-3 cursor-pointer hover:border-cyan-700"><input type="checkbox" class="inventory-enhancement-material h-4 w-4 accent-cyan-500" value="${candidate.id}"><span class="flex-1"><strong class="text-sm text-slate-200">${escapeHtml(gameContentField(candidate, "name"))}</strong><span class="block text-xs text-slate-500">${escapeHtml(gameT("rest.a8475f737cc9", {v2:(candidate.tier),v3:(formatRarity(candidate.rarity)),v4:(invSetLabel(candidate.setCode))}))}</span></span><span class="text-xs text-slate-500" data-i18n="play.material">${escapeHtml("Material")}</span></label>`).join("") : `<div class="rounded-lg border border-amber-900/60 bg-amber-950/20 p-3 text-sm text-amber-200" data-i18n="play.voce.nao.possui.copias.compativeis.disponiveis">${escapeHtml(gameT("play.voce.nao.possui.copias.compativeis.disponiveis"))}</div>`}</div><p id="inventory-enhancement-selection" class="text-xs text-slate-500 mb-4">${escapeHtml(gameT("play.copies.selected", {selected:0,total:requiredMaterials}))}</p><div class="flex gap-2"><button class="btn-sm flex-1" style="background:#334155;color:#cbd5e1;padding:.7rem" onclick="invCloseEnhancementModal()" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button><button id="inventory-enhancement-submit" class="btn-sm flex-1" style="background:#0e7490;color:#ecfeff;padding:.7rem" disabled data-i18n="play.aprimorar">${escapeHtml(gameT("play.aprimorar"))}</button></div></div>`;
  overlay.onclick = event => { if (event.target === overlay) invCloseEnhancementModal(); };
  document.body.appendChild(overlay);
  const updateSelection = () => {
    const selected = [...overlay.querySelectorAll(".inventory-enhancement-material:checked")];
    if (selected.length > requiredMaterials) { selected[selected.length - 1].checked = false; return updateSelection(); }
    overlay.querySelector("#inventory-enhancement-selection").textContent = gameT("play.copies.selected",{selected:selected.length,total:requiredMaterials});
    const submit = overlay.querySelector("#inventory-enhancement-submit");
    submit.disabled = selected.length !== requiredMaterials || coreQuantity < 1;
  };
  overlay.querySelectorAll(".inventory-enhancement-material").forEach(input => input.addEventListener("change", updateSelection));
  overlay.querySelector("#inventory-enhancement-submit")?.addEventListener("click", async event => {
    const button = event.currentTarget;
    const materialEquipmentIds = [...overlay.querySelectorAll(".inventory-enhancement-material:checked")].map(input => input.value);
    button.disabled = true; button.textContent = gameT("rest.f9645f7784f9");
    try {
      const result = await apiPost("/equipment/enhance", { equipmentId, materialEquipmentIds });
      invCloseEnhancementModal();
      showToast(result.message || gameT("rest.9aba228ab470", {v0:(result.currentTier || nextTier)}));
      await invReloadEquipment();
    } catch (err) { showToast(err.message, "error"); button.disabled = false; button.textContent = gameT("play.aprimorar"); }
  });
}
function invCloseEnhancementModal() { document.getElementById("inventory-enhancement-modal")?.remove(); }
function invOpenDismantleModal(equipmentId) {
  const equipment = invEquipments.find(item => item.id === equipmentId);
  if (!equipment) return;
  if (equipment.locked) { showToast(gameT("play.destranque.o.equipamento.antes.de.desmontar"), "error"); return; }
  const tier = Number(equipment.tier) || 1;
  if (tier >= 10) { showToast(gameT("play.equipamentos.t10.nao.podem.ser.desmontados"), "error"); return; }
  const reward = invDismantleReward(tier);
  document.getElementById("inventory-dismantle-modal")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "inventory-dismantle-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80";
  overlay.innerHTML = `<div class="card w-full max-w-md" onclick="event.stopPropagation()" role="dialog" aria-modal="true"><div class="flex items-start justify-between gap-3"><div><p class="text-xs uppercase tracking-wider text-amber-300 font-bold" data-i18n="play.desmontagem">${escapeHtml(gameT("play.desmontagem"))}</p><h3 class="font-bold text-xl mt-1" data-i18n="play.converter.equipamento.em.nucleos">${escapeHtml(gameT("play.converter.equipamento.em.nucleos"))}</h3></div><button class="text-slate-400 text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="invCloseDismantleModal()">${escapeHtml("×")}</button></div><div class="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 my-4"><p class="font-bold text-slate-100">${escapeHtml(gameContentField(equipment, "name"))}</p><p class="text-sm text-slate-400 mt-1">${escapeHtml(gameT("rest.69e71eafe557", {v4:(tier),v5:(formatRarity(equipment.rarity)),v6:(invSetLabel(equipment.setCode))}))}</p><p class="text-sm text-amber-200 mt-3">${escapeHtml(gameT("play.voce.recebera"))} <strong>${escapeHtml(gameT("rest.4bb65a21a23c", {v8:(reward.quantity),v9:(reward.label)}))}</strong>.</p></div><p class="text-xs leading-relaxed text-slate-500 mb-5" data-i18n="play.esta.acao.e.permanente.o.equipamento.sera.removido.e.a.raridade.nao.alte">${escapeHtml(gameT("play.esta.acao.e.permanente.o.equipamento.sera.removido.e.a.raridade.nao.alte"))}</p><div class="flex gap-2"><button class="btn-sm flex-1" style="background:#334155;color:#cbd5e1;padding:.7rem" onclick="invCloseDismantleModal()" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button><button id="inventory-dismantle-submit" class="btn-sm flex-1" style="background:#92400e;color:#fef3c7;padding:.7rem" data-i18n="play.desmontar">${escapeHtml(gameT("play.desmontar"))}</button></div></div>`;
  overlay.onclick = event => { if (event.target === overlay) invCloseDismantleModal(); };
  document.body.appendChild(overlay);
  overlay.querySelector("#inventory-dismantle-submit")?.addEventListener("click", async event => {
    const button = event.currentTarget; button.disabled = true; button.textContent = gameT("rest.3ad9356036bb");
    try {
      const result = await apiPost("/equipment/dismantle", { equipmentId });
      invCloseDismantleModal();
      showToast(gameT("play.dismantle.reward", {count:result.quantityGranted||reward.quantity,name:reward.label}));
      await Promise.all([invReloadEquipment(), invReloadItems()]);
    } catch (err) { showToast(err.message, "error"); button.disabled = false; button.textContent = gameT("play.desmontar"); }
  });
}
function invCloseDismantleModal() { document.getElementById("inventory-dismantle-modal")?.remove(); }
async function invToggleEquipmentLock(equipmentId, locked) {
  try {
    await apiPost("/equipment/lock", { equipmentId, locked });
    showToast(locked ? gameT("play.equipamento.trancado") : gameT("play.equipamento.destrancado"));
    await invReloadEquipment();
  } catch (err) { showToast(err.message, "error"); }
}
async function invSelectAllDismantlable() {
  try {
    const equipments = await apiGet("/equipment/inventory");
    const eligibleIds = equipments.filter(equipment => !equipment.equipped && !equipment.locked && Number(equipment.tier) < 10).map(equipment => equipment.id);
    const allSelected = eligibleIds.length > 0 && eligibleIds.every(id => invSelectedDismantleIds.has(id));
    if (allSelected) {
      eligibleIds.forEach(id => invSelectedDismantleIds.delete(id));
    } else {
      let remainingSlots = INVENTORY_DISMANTLE_BATCH_LIMIT - invSelectedDismantleIds.size;
      let skippedCount = 0;
      for (const id of eligibleIds) {
        if (invSelectedDismantleIds.has(id)) continue;
        if (remainingSlots <= 0) { skippedCount++; continue; }
        invSelectedDismantleIds.add(id);
        remainingSlots--;
      }
      if (skippedCount > 0) {
        showToast(gameT("play.dismantle.batch.full", {limit:INVENTORY_DISMANTLE_BATCH_LIMIT,remaining:skippedCount}), "error");
      }
    }
    invRenderEquipment();
  } catch (err) { showToast(err.message, "error"); }
}
function invToggleDismantleSelection(equipmentId, selected) {
  if (selected) {
    if (!invSelectedDismantleIds.has(equipmentId) && invSelectedDismantleIds.size >= INVENTORY_DISMANTLE_BATCH_LIMIT) {
      showToast(gameT("play.dismantle.max", {limit:INVENTORY_DISMANTLE_BATCH_LIMIT}), "error");
      invRenderEquipment();
      return;
    }
    invSelectedDismantleIds.add(equipmentId);
  } else {
    invSelectedDismantleIds.delete(equipmentId);
  }
  const count = document.getElementById("inventory-dismantle-selected-count");
  const button = document.getElementById("inventory-dismantle-batch-button");
  if (count) count.textContent = String(invSelectedDismantleIds.size);
  if (button) button.disabled = invSelectedDismantleIds.size === 0;
}
async function invDismantleSelected() {
  const equipmentIds = [...invSelectedDismantleIds];
  if (!equipmentIds.length) return;
  const confirmed = await showConfirm(
    gameT("play.dismantle.confirm", {count:equipmentIds.length}),
    { title: gameT("play.desmontagem.em.lote"), confirmText: gameT("play.desmontar"), danger: true }
  );
  if (!confirmed) return;
  const button = document.getElementById("inventory-dismantle-batch-button");
  if (button) { button.disabled = true; button.textContent = gameT("rest.3ad9356036bb"); }
  try {
    const result = await apiPost("/equipment/dismantle/batch", { equipmentIds });
    invSelectedDismantleIds.clear();
    const summary = Object.entries(result.coresGranted || {}).map(([code, quantity]) => gameT("rest.6e78cb32af63", {v0:(quantity),v1:(invEnhancementCoreLabel(code))})).join(", ");
    showToast(gameT("play.dismantle.done", {summary:summary||gameT("play.equipment.count",{count:result.dismantledCount})}));
    await Promise.all([invReloadEquipment(), invReloadItems()]);
  } catch (err) { showToast(err.message, "error"); if (button) { button.disabled = false; button.textContent = gameT("play.dismantle.selected"); } }
}
function invRenderEquipment() {
  const content = document.getElementById("inv-content");
  const page = invPageData.equipment;
  const filteredEquipments = playerPaginationEnabled ? null : invSortEquipments(invGetFilteredEquipments());
  const equipments = playerPaginationEnabled ? (page.content || []) : filteredEquipments;
  invUpdateFilterSummary(
    playerPaginationEnabled ? invGetPageSummary("equipment", page.totalElements) : equipments.length,
    playerPaginationEnabled ? page.totalElements : equipments.length,
    "equipamento"
  );

  if (equipments.length === 0) {
    const emptyMessage = page.totalElements === 0 ? gameT("play.nenhum.equipamento.no.inventario") : gameT("play.nenhum.equipamento.encontrado.com.os.filtros.atuais");
    content.innerHTML = `<div class="inventory-empty-state"><span class="inventory-empty-icon" aria-hidden="true">⚔</span><p>${emptyMessage}</p><span data-i18n="play.tente.ajustar.a.busca.raridade.slot.ou.ordenacao">${escapeHtml(gameT("play.tente.ajustar.a.busca.raridade.slot.ou.ordenacao"))}</span></div>`;
    return;
  }

  const eligibleOnPage = equipments.filter(eq => !eq.equipped && !eq.locked && Number(eq.tier) < 10);
  const allPageSelected = eligibleOnPage.length > 0 && eligibleOnPage.every(eq => invSelectedDismantleIds.has(eq.id));
  const dismantleToolbar = `<div class="inventory-bulk-toolbar"><div><p class="text-xs uppercase tracking-wider text-orange-300 font-bold" data-i18n="play.desmontagem.em.lote">${escapeHtml(gameT("play.desmontagem.em.lote"))}</p><p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("play.dismantle.help", {limit:INVENTORY_DISMANTLE_BATCH_LIMIT}))}</p></div><div class="flex gap-2"><button class="btn-sm inventory-action-enhance" onclick="invSelectAllDismantlable()">${allPageSelected ? gameT("play.limpar.selecao") : gameT("play.selecionar.todos")}</button><button id="inventory-dismantle-batch-button" class="btn-sm inventory-action-dismantle" onclick="invDismantleSelected()" ${invSelectedDismantleIds.size === 0 ? "disabled" : ""}>${escapeHtml(gameT("play.dismantle.selected"))} (<span id="inventory-dismantle-selected-count">${invSelectedDismantleIds.size}</span>/${INVENTORY_DISMANTLE_BATCH_LIMIT})</button></div></div>`;
  content.innerHTML = dismantleToolbar + equipments.map(eq => {
    const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
    const slotName = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") };
    const emoji = slotEmoji[eq.slot] || "⚔️";
    const refLabel = eq.refinementLevel > 0 ? ` +${eq.refinementLevel}` : "";
    const ascensionLevel = Number(eq.ascensionLevel) || 0;
    const ascensionLabel = ascensionLevel > 0 ? `<span class="badge badge-legendary">${escapeHtml(gameT("play.ascension.value", {level:ascensionLevel}))}</span>` : "";
    const lockLabel = eq.locked ? `<span class="badge badge-rare">${escapeHtml(gameT("play.trancado"))}</span>` : '';
    const canAscend = !eq.equipped && ascensionLevel < 3 && Number(eq.refinementLevel) >= 11;

    const stats = [];
    if (eq.effectiveBonusHp > 0) stats.push(`<span class="text-red-400">${escapeHtml(gameT("rest.cc2180cda1e4", {v0:(eq.effectiveBonusHp)}))}</span>`);
    if (eq.effectiveBonusAttack > 0) stats.push(`<span class="text-orange-400">${escapeHtml(gameT("rest.2a850713c9a8", {v0:(eq.effectiveBonusAttack)}))}</span>`);
    if (eq.effectiveBonusDefense > 0) stats.push(`<span class="text-blue-400">${escapeHtml(gameT("rest.48f2cce682eb", {v0:(eq.effectiveBonusDefense)}))}</span>`);

    return `
      <article class="inventory-equipment-card ${eq.equipped ? "inventory-equipment-card-equipped" : ""}">
        <div class="inventory-equipment-icon" aria-hidden="true">${emoji}</div>
        <div class="inventory-equipment-body">
          <div class="inventory-equipment-heading">
            <p class="inventory-item-name" title="${escapeAttr(`${gameContentField(eq, "name")}${refLabel}`)}" aria-label="${escapeAttr(`${gameContentField(eq, "name")}${refLabel}`)}">${escapeHtml(gameContentField(eq, "name"))}${refLabel}</p>
            ${eq.equipped ? `<span class="badge badge-success">${escapeHtml(gameT("play.equipado"))}</span>` : `<span class="inventory-equipment-state" data-i18n="play.disponivel">${escapeHtml(gameT("play.disponivel"))}</span>${lockLabel}`}
          </div>
          <div class="inventory-equipment-meta">
            ${eq.setCode ? `<span class="badge badge-${invSetBadge(eq.setCode)}">${escapeHtml(invSetLabel(eq.setCode))}</span>` : ''}
            <span class="badge badge-${eq.rarity ? eq.rarity.toLowerCase() : 'common'}">${escapeHtml(gameT("rest.1b94cb229678", {v9:(eq.tier || '?')}))}</span>
            ${ascensionLabel}
            <span class="inventory-equipment-slot">${slotName[eq.slot] || eq.slot}</span>
          </div>
          ${stats.length > 0 ? `<div class="inventory-equipment-stats">${stats.join(" ")}</div>` : ""}
        </div>
        <div class="inventory-item-action inventory-equipment-action">
          ${eq.equipped ? `
            <button class="btn-sm inventory-action-danger" onclick="invUnequip('${eq.id}')" data-i18n="play.desequipar">${escapeHtml(gameT("play.desequipar"))}</button>
          ` : `
            <button class="btn-sm btn-primary" onclick="invEquip('${eq.id}')" data-i18n="play.equipar">${escapeHtml(gameT("play.equipar"))}</button>
            ${canAscend ? `<button class="btn-sm inventory-action-ascend" onclick="invOpenAscensionPreview('${eq.id}')" data-i18n="play.ascender">${escapeHtml(gameT("play.ascender"))}</button>` : ''}
            ${!eq.locked && Number(eq.tier) < 10 ? `<button class="btn-sm inventory-action-enhance" onclick="invOpenEnhancementModal('${eq.id}')" data-i18n="play.aprimorar">${escapeHtml(gameT("play.aprimorar"))}</button><button class="btn-sm inventory-action-dismantle" onclick="invOpenDismantleModal('${eq.id}')" data-i18n="play.desmontar">${escapeHtml(gameT("play.desmontar"))}</button>` : ''}
            <button class="btn-sm inventory-action-lock" onclick="invToggleEquipmentLock('${eq.id}', ${!eq.locked})">${eq.locked ? gameT("rest.84e0dd8e9b66") : gameT("rest.7a6890755b81")}</button>
            ${!eq.locked && Number(eq.tier) < 10 ? `<label class="inventory-dismantle-check" title="${escapeAttr(gameT("play.selecionar.para.desmontagem"))}"><input type="checkbox" ${invSelectedDismantleIds.has(eq.id) ? "checked" : ""} onchange="invToggleDismantleSelection('${eq.id}', this.checked)"> ${escapeHtml(gameT("rest.7530a3cd736d"))}</label>` : ''}
          `}
        </div>
      </article>
    `;
  }).join("") + invRenderPagination("equipment", page.totalElements, page.totalPages);
}

async function invEquip(equipmentId) {
  try {
    await apiPost("/equipment/equip", { equipmentId: equipmentId });
    showToast(gameT("play.equipamento.equipado"));
    await invReloadEquipment();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function invUnequip(equipmentId) {
  try {
    await apiPost("/equipment/unequip", { equipmentId: equipmentId });
    showToast(gameT("play.equipamento.removido"));
    await invReloadEquipment();
    if (typeof renderDashboardPage === "function") renderDashboardPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function invOpenAscensionPreview(equipmentId) {
  try {
    const preview = await apiGet(`/equipment/${equipmentId}/ascend-preview`);
    invRenderAscensionPreview(preview);
  } catch (err) {
    showToast(err.message, "error");
  }
}

function invFormatNumber(value) {
  return Number(value || 0).toLocaleString(getGameLocale());
}

function invRenderAscensionPreview(preview) {
  document.getElementById("inventory-ascension-preview")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "inventory-ascension-preview";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70";
  const ascensionBonus = { 1: "+30%", 2: "+50%", 3: "+100%" }[preview.nextAscensionLevel] || "";
  const statRow = (label, before, after, color) => `<div class="flex items-center justify-between rounded-lg bg-slate-900/70 px-3 py-2"><span class="text-xs text-slate-400">${label}</span><span class="text-sm font-bold"><span class="${color}">${invFormatNumber(before)}</span><span class="text-slate-500 mx-2">→</span><span class="text-emerald-300">${invFormatNumber(after)}</span></span></div>`;
  const costRow = (label, current, required) => `<div class="flex items-center justify-between text-sm"><span class="text-slate-400">${label}</span><span class="font-bold ${current >= required ? "text-emerald-300" : "text-red-300"}">${invFormatNumber(current)} / ${invFormatNumber(required)}</span></div>`;
  const restriction = preview.restrictionMessage ? `<div class="rounded-lg border border-red-900/70 bg-red-950/30 px-3 py-2 text-xs text-red-300">${escapeHtml(preview.restrictionMessage)}</div>` : `<div class="rounded-lg border border-emerald-900/70 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-300" data-i18n="play.todos.os.requisitos.foram.atendidos">${escapeHtml(gameT("play.todos.os.requisitos.foram.atendidos"))}</div>`;
  overlay.innerHTML = `
    <div class="card w-full max-w-md max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
      <div class="flex items-start justify-between gap-3 mb-4">
        <div><p class="text-xs uppercase tracking-wider text-amber-400 font-bold" data-i18n="play.evolucao.de.equipamento">${escapeHtml(gameT("play.evolucao.de.equipamento"))}</p><h3 class="font-bold text-lg">${escapeHtml(gameT("play.ascension.preview", {level:preview.nextAscensionLevel}))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameContentField(preview.equipment, "name"))} +${preview.equipment.refinementLevel} <span class="text-amber-300">${escapeHtml(gameT("play.ascension.stats", {value:ascensionBonus}))}</span></p></div>
        <button class="text-slate-400 text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" onclick="invCloseAscensionPreview()">${escapeHtml("×")}</button>
      </div>
      <div class="rounded-xl border border-amber-900/60 bg-amber-950/20 p-3 mb-4"><p class="text-xs uppercase tracking-wider text-slate-500 mb-2" data-i18n="play.status.do.equipamento">${escapeHtml(gameT("play.status.do.equipamento"))}</p><div class="grid grid-cols-2 gap-2 text-center"><div class="rounded-lg bg-slate-900/70 p-2"><p class="text-[10px] text-slate-500" data-i18n="play.atual">${escapeHtml(gameT("play.atual"))}</p><p class="font-black text-lg">${escapeHtml(gameT("play.ascension.value",{level:preview.equipment.ascensionLevel||0}))}</p><p class="text-xs text-slate-400">${preview.equipment.refinementLevel >= preview.requiredRefinementLevel ? gameT("play.refinamento.maximo") : gameT("play.refinement.value", {level:preview.equipment.refinementLevel})}</p></div><div class="rounded-lg bg-amber-900/30 p-2"><p class="text-[10px] text-amber-300" data-i18n="play.depois">${escapeHtml(gameT("play.depois"))}</p><p class="font-black text-lg text-amber-200">${escapeHtml(gameT("play.ascension.value",{level:preview.nextAscensionLevel}))}</p><p class="text-xs text-slate-400" data-i18n="play.mesmo.cap.de.refinamento">${escapeHtml(gameT("play.mesmo.cap.de.refinamento"))}</p></div></div></div>
      <div class="mb-4"><p class="text-xs uppercase tracking-wider text-slate-500 mb-2" data-i18n="play.atributos.efetivos">${escapeHtml(gameT("play.atributos.efetivos"))}</p><div class="flex flex-col gap-2">${statRow("HP", preview.beforeHp, preview.afterHp, "text-red-300")}${statRow("ATK", preview.beforeAttack, preview.afterAttack, "text-orange-300")}${statRow("DEF", preview.beforeDefense, preview.afterDefense, "text-blue-300")}</div></div>
      <div class="mb-4"><p class="text-xs uppercase tracking-wider text-slate-500 mb-2" data-i18n="play.custos.e.requisitos">${escapeHtml(gameT("play.custos.e.requisitos"))}</p><div class="rounded-lg border border-slate-700 bg-slate-950/50 p-3 flex flex-col gap-2">${costRow(gameT("play.nucleos.de.ascensao"), preview.currentCores, preview.coreCost)}${costRow("Bits", preview.currentBits, preview.bitsCost)}<div class="text-[11px] text-slate-500 pt-1">${escapeHtml(gameT("play.refinement.required", {level:preview.requiredRefinementLevel}))}</div></div></div>
      ${restriction}
      <div class="flex gap-2 mt-4"><button class="btn-sm flex-1" style="background:#334155;color:#cbd5e1;padding:0.65rem" onclick="invCloseAscensionPreview()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button><button id="inventory-ascend-submit" class="btn-sm flex-1" style="background:${preview.canAscend ? "#854d0e" : "#334155"};color:${preview.canAscend ? "#fde68a" : "#64748b"};padding:0.65rem" ${preview.canAscend ? `onclick="invSubmitAscension('${preview.equipment.id}', ${preview.nextAscensionLevel})"` : "disabled"} data-i18n="play.realizar.ascensao">${escapeHtml(gameT("play.realizar.ascensao"))}</button></div>
    </div>`;
  overlay.onclick = event => { if (event.target === overlay) invCloseAscensionPreview(); };
  document.body.appendChild(overlay);
}

function invCloseAscensionPreview() {
  document.getElementById("inventory-ascension-preview")?.remove();
}

async function invSubmitAscension(equipmentId, targetLevel) {
  const button = document.getElementById("inventory-ascend-submit");
  if (button) { button.disabled = true; button.textContent = gameT("rest.3a2340f38962"); }
  try {
    const result = await apiPost("/equipment/ascend", { equipmentId });
    invCloseAscensionPreview();
    showToast(result.message || gameT("play.ascension.done", {level:targetLevel}));
    await invReloadEquipment();
  } catch (err) {
    showToast(err.message, "error");
    if (button) { button.disabled = false; button.textContent = gameT("play.realizar.ascensao"); }
  }
}

async function invReloadEquipment() {
  if (!invDigimonId) return;
  try {
    await invLoadEquipmentPage();
    if (invTab === "equipment") invRenderEquipment();
  } catch (err) {
    showToast(err.message, "error");
  }
}
