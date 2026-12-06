let shopData = null;
const SHOP_MAX_BUY_QUANTITY = 999;

let shopPlayerBits = 0;
let shopModalStartingBits = 0;
let shopModalUnitPrice = 0;
let shopMode = "buy"; // "buy" or "sell"
let shopInventoryItems = [];
let shopInventoryEquipments = [];
let shopSearchQuery = "";
let shopBuyCategory = "ALL";
let shopSellCategory = "ALL";

const SHOP_CATEGORY_LABELS = {
  get ALL(){return gameT("play.todos");},
  get CONSUMABLE(){return gameT("play.consumiveis");},
  get MATERIAL(){return gameT("play.materiais");},
  get EVOLUTION_MATERIAL(){return gameT("play.evolucao");},
  get FRAGMENT(){return gameT("play.fragmentos");},
  get DIGITAMA(){return "Digitamas";},
  get INCUBATOR(){return gameT("play.incubadoras");},
  get CHEST(){return gameT("play.baus");},
  get OTHER(){return gameT("play.outros");},
  get EQUIPMENT(){return gameT("play.equipamentos");}
};

const SHOP_RARITY_LABELS = {
  get COMMON(){return gameT("play.comum");},
  get RARE(){return gameT("play.rara");},
  get EPIC(){return gameT("play.epica");},
  get LEGENDARY(){return gameT("play.lendaria");}
};

async function renderShopPage() {
  const app = document.getElementById("app");
  showBottomNav("shop");

  app.innerHTML = `
    <div class="page-container shop-page">
      <header class="progression-page-header shop-page-header">
        <div>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.economia.do.servidor">${escapeHtml(gameT("play.economia.do.servidor"))}</p>
          <h2 class="progression-page-title" data-i18n="play.loja">${escapeHtml(gameT("play.loja"))}</h2>
          <p class="progression-page-subtitle" data-i18n="play.compre.recursos.venda.equipamentos.e.mantenha.seu.digimon.pronto.para.a.">${escapeHtml(gameT("play.compre.recursos.venda.equipamentos.e.mantenha.seu.digimon.pronto.para.a."))}</p>
        </div>
        <div class="shop-balance-card" aria-label="${escapeAttr(gameT("play.saldo.atual.de.bits"))}" data-i18n-aria="play.saldo.atual.de.bits">
          <span class="shop-balance-label" data-i18n="play.saldo.atual">${escapeHtml(gameT("play.saldo.atual"))}</span>
          <strong class="shop-balance-value" id="shop-bits">--</strong>
          <span class="shop-balance-currency">${escapeHtml("Bits")}</span>
        </div>
      </header>

      <section class="progression-hero progression-hero-cyan shop-hero mb-4">
        <div class="progression-hero-topline">
          <span class="progression-hero-kicker" data-i18n="play.central.de.comercio">${escapeHtml(gameT("play.central.de.comercio"))}</span>
          <span class="progression-hero-status" data-i18n="play.mercado.ativo">${escapeHtml(gameT("play.mercado.ativo"))}</span>
        </div>
        <div class="flex items-center gap-3">
          <div class="progression-hero-visual shop-hero-visual" aria-hidden="true">🛒</div>
          <div class="min-w-0">
            <h3 class="progression-panel-title" data-i18n="play.recursos.para.sua.jornada">${escapeHtml(gameT("play.recursos.para.sua.jornada"))}</h3>
            <p class="shop-hero-copy" data-i18n="play.use.seus.bits.com.estrategia.ou.transforme.equipamentos.parados.em.novas">${escapeHtml(gameT("play.use.seus.bits.com.estrategia.ou.transforme.equipamentos.parados.em.novas"))}</p>
          </div>
        </div>
      </section>

      <div class="shop-workspace">
        <aside class="shop-context-column">
          <div class="shop-context-card">
            <span class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.operacoes">${escapeHtml(gameT("play.operacoes"))}</span>
            <strong data-i18n="play.central.de.comercio">${escapeHtml(gameT("play.central.de.comercio"))}</strong>
            <p data-i18n="play.escolha.um.modo.para.administrar.seus.recursos">${escapeHtml(gameT("play.escolha.um.modo.para.administrar.seus.recursos"))}</p>
          </div>

      <div class="shop-mode-switch" id="shop-mode-tabs" role="tablist" aria-label="${escapeAttr(gameT("play.modo.da.loja"))}" data-i18n-aria="play.modo.da.loja">
        <button class="shop-mode-button active" data-mode="buy" role="tab" aria-selected="true" onclick="shopSetMode('buy')"><span aria-hidden="true">＋</span> ${escapeHtml(gameT("play.comprar"))}</button>
        <button class="shop-mode-button" data-mode="sell" role="tab" aria-selected="false" onclick="shopSetMode('sell')"><span aria-hidden="true">↗</span> ${escapeHtml(gameT("play.vender"))}</button>
      </div>

        </aside>

        <main class="shop-content-column">
      <div id="shop-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>
        </main>
      </div>
    </div>
  `;

  try {
    const [catalog, dashboard, inventory] = await Promise.all([
      apiGet("/shop"),
      apiGet("/players/me/dashboard"),
      apiGet("/inventory")
    ]);
    shopData = catalog;
    shopInventoryItems = inventory || [];
    shopPlayerBits = dashboard.activeDigimon ? dashboard.activeDigimon.bits : 0;
    document.getElementById("shop-bits").textContent = shopFormatNumber(shopPlayerBits);
    shopMode = "buy";
    shopRenderBuyMode();
  } catch (err) {
    document.getElementById("shop-content").innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

function shopSetMode(mode) {
  shopMode = mode;
  document.querySelectorAll("#shop-mode-tabs [data-mode]").forEach(btn => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  if (mode === "buy") {
    shopRenderBuyMode();
  } else {
    shopRenderSellMode();
  }
}

// ==================== BUY MODE ====================

function shopRenderBuyMode() {
  const content = document.getElementById("shop-content");
  content.innerHTML = `
    <section class="shop-section">
      <div class="shop-section-heading">
        <div>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="play.catalogo">${escapeHtml(gameT("play.catalogo"))}</p>
          <h3 class="shop-section-title" data-i18n="play.comprar.recursos">${escapeHtml(gameT("play.comprar.recursos"))}</h3>
        </div>
        <span class="shop-section-note" data-i18n="play.escolha.uma.categoria">${escapeHtml(gameT("play.escolha.uma.categoria"))}</span>
      </div>
      <div class="shop-search-row">
        <span class="shop-search-icon" aria-hidden="true">⌕</span>
        <input id="shop-search" class="input shop-search-input" type="search" placeholder="${escapeAttr(gameT("play.buscar.no.catalogo"))}" data-i18n-placeholder="${escapeAttr("play.buscar.no.catalogo")}" value="${escapeHtml(shopSearchQuery)}" oninput="shopSearchUpdate(this.value)" aria-label="${escapeAttr(gameT("play.buscar.produtos"))}" data-i18n-aria="play.buscar.produtos">
      </div>
      <nav class="shop-category-nav" id="shop-tabs" aria-label="${escapeAttr(gameT("play.categorias.da.loja"))}" data-i18n-aria="play.categorias.da.loja">
        ${shopCategoryButtons()}
      </nav>
      <div class="shop-list-heading">
        <p class="shop-list-title" id="shop-list-title" data-i18n="play.todos.os.produtos">${escapeHtml(gameT("play.todos.os.produtos"))}</p>
        <span class="shop-list-count" id="shop-list-count"></span>
      </div>
      <div id="shop-list"></div>
    </section>
  `;
  shopSwitchTab("ALL");
}
function shopProductInventoryQuantity(product) {
  const targetCode = product.itemDefinitionCode || product.itemType || product.code;
  return shopInventoryItems
    .filter(item => {
      const definitionCode = item.itemDefinition && item.itemDefinition.code;
      if (product.itemDefinitionCode) return definitionCode === product.itemDefinitionCode;
      return definitionCode === targetCode || (!definitionCode && item.itemType === targetCode);
    })
    .reduce((total, item) => total + Math.max(0, Number(item.quantity) || 0), 0);
}

function shopAllProducts() {
  const products = [
    ...(shopData.potions || []),
    ...(shopData.materials || []),
    ...(shopData.fragments || []),
    ...(shopData.consumables || []),
    ...(shopData.equipments || []),
    ...(shopData.chests || [])
  ];
  return [...new Map(products.map(product => [product.code, product])).values()];
}
function shopProductsForCategory(category) {
  const products = shopAllProducts();
  if (category === "ALL") return products;
  return products.filter(product => {
    const itemType = String(product.itemType || "").toUpperCase();
    const productCategory = String(product.category || "").toUpperCase();
    if (category === "CONSUMABLE") return productCategory === "POTION" || productCategory === "CONSUMABLE";
    if (category === "MATERIAL") return productCategory === "MATERIAL" && itemType !== "EVOLUTION_MATERIAL";
    if (category === "EVOLUTION_MATERIAL") return itemType === "EVOLUTION_MATERIAL";
    if (category === "FRAGMENT") return productCategory === "FRAGMENT" || itemType.startsWith("FRAGMENT_");
    if (category === "DIGITAMA") return itemType.startsWith("DIGITAMA_");
    if (category === "INCUBATOR") return itemType.startsWith("INCUBATOR_");
    if (category === "CHEST") return productCategory === "CHEST" || itemType === "LOOT_CHEST";
    if (category === "EQUIPMENT") return productCategory === "EQUIPMENT" || product.productType === "EQUIPMENT";
    if (category === "OTHER") return !["CONSUMABLE", "MATERIAL", "EVOLUTION_MATERIAL", "FRAGMENT", "DIGITAMA", "INCUBATOR", "CHEST", "EQUIPMENT"].some(group => shopProductsForCategory(group).some(item => item.code === product.code));
    return false;
  });
}
function shopCategoryButtons() {
  return Object.entries(SHOP_CATEGORY_LABELS).map(([category, label]) => `
    <button class="shop-category-button" data-cat="${category}" onclick="shopCategorySelect('${category}')">${label}</button>
  `).join("");
}

function shopCategorySelect(category) {
  if (shopMode === "sell") {
    shopSwitchSellTab(category);
  } else {
    shopSwitchTab(category);
  }
}

function shopMatchesSearch(values, query = shopSearchQuery) {
  const normalizedQuery = String(query || "").trim().toLowerCase();
  if (!normalizedQuery) return true;
  return values.some(value => String(value || "").toLowerCase().includes(normalizedQuery));
}

function shopSearchUpdate(value) {
  shopSearchQuery = String(value || "").trimStart();
  if (shopMode === "buy") {
    shopSwitchTab(shopBuyCategory);
  } else {
    shopSwitchSellTab(shopSellCategory);
  }
}

function shopSwitchTab(cat) {
  shopBuyCategory = cat;
  document.querySelectorAll("#shop-tabs [data-cat]").forEach(btn => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
  const query = shopSearchQuery.toLowerCase();
  const items = shopProductsForCategory(cat).filter(product => shopMatchesSearch([
    product.code, gameItemName(product.itemDefinitionCode || product.code,product.name), product.name, product.description, product.itemType, product.category, product.equipmentTemplateName
  ], query));
  const container = document.getElementById("shop-list");
  const listTitle = document.getElementById("shop-list-title");
  const listCount = document.getElementById("shop-list-count");
  const categoryName = SHOP_CATEGORY_LABELS[cat] || gameT("play.produtos");
  if (listTitle) listTitle.textContent = categoryName;
  if (listCount) listCount.textContent = `${items.length} ${items.length === 1 ? gameT("play.produto") : gameT("play.produtos.27abfd")}`;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="shop-empty-state">
        <span class="shop-empty-icon" aria-hidden="true">⌁</span>
        <p data-i18n="play.nenhum.produto.nesta.categoria">${escapeHtml(gameT("play.nenhum.produto.nesta.categoria"))}</p>
        <span data-i18n="play.volte.ao.catalogo.para.explorar.outras.opcoes">${escapeHtml(gameT("play.volte.ao.catalogo.para.explorar.outras.opcoes"))}</span>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="shop-product-list">${items.map(p => `
    <article class="shop-product-card">
      <div class="shop-product-icon" aria-hidden="true">${shopItemEmoji(p)}</div>
      <div class="shop-product-body">
        <div class="shop-product-heading">
          <p class="shop-product-name">${escapeHtml(gameItemName(p.itemDefinitionCode || p.code, gameContentField(p, "name")))}</p>
          ${p.productType === "EQUIPMENT" ? `<span class="shop-product-type" data-i18n="play.equipamento">${escapeHtml(gameT("play.equipamento"))}</span>` : ""}
        </div>
        <p class="shop-product-description">${escapeHtml(gameContentField(p, "description") || "")}</p>
        <div class="shop-product-meta">
          <span class="shop-product-price">${shopFormatBits(p.price)}</span>
          ${p.sellPrice > 0 ? `<span class="shop-product-resale">${escapeHtml(gameT("play.resale", {value:shopFormatBits(p.sellPrice)}))}</span>` : ""}
        </div>
      </div>
      <button class="shop-action-button shop-action-buy" onclick="shopOpenBuy('${escapeHtml(p.code)}')" data-i18n="play.comprar">${escapeHtml(gameT("play.comprar"))}</button>
    </article>
  `).join("")}</div>`;
}

function shopItemEmoji(p) {
  if (p.productType === "EQUIPMENT") return "⚔️";
  const map = {
    ENERGY_CELL: "🔋", POTION_SMALL: "🧪", TRAINING_STONE: "💎", DATA_CORE: "🔮",
    DIGITAMA_STARTER: "⭐", DIGITAMA_FIRE: "🔥", DIGITAMA_WATER: "💧", DIGITAMA_NATURE: "🌿",
    DIGITAMA_EARTH: "🌍", DIGITAMA_WIND: "🌪️", DIGITAMA_LIGHT: "✨", DIGITAMA_DARK: "🌑",
    DIGITAMA_THUNDER: "⚡", DIGITAMA_NEUTRAL: "⚪", DIGITAMA_ICE: "❄️", DIGITAMA_STEEL: "⚙️",
    INCUBATOR_COMMON: "📦", INCUBATOR_RARE: "📦", INCUBATOR_EPIC: "📦", INCUBATOR_LEGENDARY: "🌟",
    FRAGMENT_ROOKIE: "🧩", FRAGMENT_CHAMPION: "🧩", FRAGMENT_ULTIMATE: "🧩", FRAGMENT_MEGA: "🧩",
    EVOLUTION_MATERIAL: "⭐", LOOT_CHEST: renderChestIcon("w-10 h-10")
  };
  return map[p.itemType] || "📦";
}

function shopOpenBuy(code) {
  const product = shopAllProducts().find(p => p.code === code);
  if (!product) return;

  const isEquip = product.productType === "EQUIPMENT";
  const inventoryQuantity = isEquip ? 0 : shopProductInventoryQuantity(product);
  const remainingStackQuantity = Math.max(0, SHOP_MAX_BUY_QUANTITY - inventoryQuantity);
  const affordableQuantity = product.price > 0 ? Math.floor(shopPlayerBits / product.price) : SHOP_MAX_BUY_QUANTITY;
  const purchaseLimit = product.itemType === "ENERGY_CELL" ? 1 : SHOP_MAX_BUY_QUANTITY;
  const maxQty = isEquip ? 1 : Math.min(purchaseLimit, remainingStackQuantity, affordableQuantity);
  const purchaseUnavailable = maxQty < 1 || shopPlayerBits < product.price;
  const purchaseUnavailableMessage = remainingStackQuantity < 1
    ? gameT("play.limite.de.stack.atingido.para.este.item")
    : gameT("play.bits.insuficientes.para.comprar.este.recurso");
  const initialQuantity = purchaseUnavailable ? 0 : 1;
  const initialTotal = initialQuantity * product.price;
  shopModalStartingBits = shopPlayerBits;
  shopModalUnitPrice = product.price;

  const overlay = document.createElement("div");
  overlay.className = "shop-modal-overlay";
  overlay.id = "shop-modal";
  overlay.innerHTML = `
    <div class="shop-modal">
      <div class="shop-modal-heading">
        <div>
          <p class="shop-modal-kicker shop-modal-kicker-buy" data-i18n="play.comprar.recurso">${escapeHtml(gameT("play.comprar.recurso"))}</p>
          <h3 class="shop-modal-title">${escapeHtml(gameItemName(product.itemDefinitionCode || product.code, gameContentField(product, "name")))}</h3>
        </div>
        <span class="shop-modal-mark shop-modal-mark-buy" aria-hidden="true">＋</span>
      </div>
      <p class="shop-modal-description">${escapeHtml(gameContentField(product, "description") || "")}</p>
      <div class="shop-modal-summary">
        <div class="shop-modal-row">
          <span data-i18n="play.preco.unitario">${escapeHtml(gameT("play.preco.unitario"))}</span>
          <strong class="shop-modal-value-buy">${shopFormatBits(product.price)}</strong>
        </div>
        <div class="shop-modal-row">
          <span data-i18n="play.bits.atuais">${escapeHtml(gameT("play.bits.atuais"))}</span>
          <strong id="shop-bits-current" class="shop-modal-value-buy">${shopFormatBits(shopModalStartingBits)}</strong>
        </div>
        ${!isEquip ? `
        <div class="shop-modal-quantity">
          <label class="label" for="shop-qty" data-i18n="play.quantidade">${escapeHtml(gameT("play.quantidade"))}</label>
          <div class="shop-buy-quantity-controls">
            <button class="btn-sm btn-primary" onclick="shopQtyChange(-1)" aria-label="${escapeAttr(gameT("play.diminuir.quantidade"))}" data-i18n-aria="play.diminuir.quantidade">−</button>
            <input type="number" id="shop-qty" class="input text-center" value="${initialQuantity}" min="1" max="${maxQty}" oninput="shopQtyUpdate()" ${purchaseUnavailable ? "disabled" : ""}>
            <button class="btn-sm btn-primary" onclick="shopQtyChange(1)" aria-label="${escapeAttr(gameT("play.aumentar.quantidade"))}" data-i18n-aria="play.aumentar.quantidade" ${purchaseUnavailable ? "disabled" : ""}>+</button>
            <button class="btn-sm btn-primary" onclick="shopBuyMax()" aria-label="${escapeAttr(gameT("play.comprar.quantidade.maxima"))}" data-i18n-aria="play.comprar.quantidade.maxima" title="${escapeAttr(gameT("play.comprar.maximo"))}" ${purchaseUnavailable ? "disabled" : ""}>${escapeHtml("MAX")}</button>
          </div>
          <p class="text-xs text-slate-500 mt-2">${escapeHtml(gameT("play.stock.summary", {owned:shopFormatNumber(inventoryQuantity),limit:SHOP_MAX_BUY_QUANTITY,remaining:shopFormatNumber(remainingStackQuantity)}))}</p>
          ${purchaseUnavailable ? `<p class="text-xs text-red-400 mt-2">${purchaseUnavailableMessage}</p>` : ""}
        </div>
        ` : ""}
        <div class="shop-modal-row">
          <span data-i18n="play.bits.a.debitar">${escapeHtml(gameT("play.bits.a.debitar"))}</span>
          <strong id="shop-bits-debit" class="shop-modal-value-buy">${shopFormatBits(initialTotal)}</strong>
        </div>
        <div class="shop-modal-row">
          <span data-i18n="play.saldo.apos.a.transacao">${escapeHtml(gameT("play.saldo.apos.a.transacao"))}</span>
          <strong id="shop-bits-remaining" class="shop-modal-value-buy">${shopFormatBits(Math.max(0, shopModalStartingBits - initialTotal))}</strong>
        </div>
        <div class="shop-modal-total shop-modal-total-buy">
          <span>${escapeHtml("Total")}</span>
          <strong id="shop-total">${shopFormatBits(initialTotal)}</strong>
        </div>
      </div>
      <div class="shop-modal-actions">
        <button class="btn-primary flex-1" onclick="shopConfirmBuy('${escapeHtml(code)}', ${product.price})" id="shop-buy-btn" ${purchaseUnavailable ? "disabled" : ""} data-i18n="play.confirmar">${escapeHtml(gameT("play.confirmar"))}</button>
        <button class="btn-sm flex-1" style="background:#334155;color:#94a3b8" onclick="shopCloseModal()" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e => { if (e.target === overlay) shopCloseModal(); });
}

function shopQtyChange(delta) {
  const input = document.getElementById("shop-qty");
  if (!input) return;
  const max = parseInt(input.max) || 1;
  let val = parseInt(input.value) || 1;
  val = Math.max(1, Math.min(max, val + delta));
  input.value = val;
  if (shopMode === "sell") {
    shopSellQtyUpdate(shopModalUnitPrice);
  } else {
    shopQtyUpdate();
  }
}

function shopBuyMax() {
  const input = document.getElementById("shop-qty");
  if (!input || input.disabled) return;

  const max = Math.min(SHOP_MAX_BUY_QUANTITY, parseInt(input.max, 10) || 1);
  if (max < 1) return;

  input.value = max;
  shopQtyUpdate();
}

function shopQtyUpdate() {
  const input = document.getElementById("shop-qty");
  const totalEl = document.getElementById("shop-total");
  if (!input || !totalEl) return;

  const min = parseInt(input.min, 10) || 1;
  const max = Math.min(SHOP_MAX_BUY_QUANTITY, parseInt(input.max, 10) || SHOP_MAX_BUY_QUANTITY);
  const qty = Math.max(min, Math.min(max, parseInt(input.value, 10) || min));
  const total = qty * shopModalUnitPrice;
  input.value = qty;
  totalEl.textContent = shopFormatBits(total);

  const debitEl = document.getElementById("shop-bits-debit");
  const remainingEl = document.getElementById("shop-bits-remaining");
  if (debitEl) debitEl.textContent = shopFormatBits(total);
  if (remainingEl) remainingEl.textContent = shopFormatBits(Math.max(0, shopModalStartingBits - total));
}

async function shopConfirmBuy(code, unitPrice) {
  const qtyInput = document.getElementById("shop-qty");
  const max = qtyInput ? Math.min(SHOP_MAX_BUY_QUANTITY, parseInt(qtyInput.max, 10) || SHOP_MAX_BUY_QUANTITY) : 1;
  const qty = qtyInput ? Math.max(1, Math.min(max, parseInt(qtyInput.value, 10) || 1)) : 1;
  const btn = document.getElementById("shop-buy-btn");
  if (btn) { btn.disabled = true; btn.textContent = gameT("play.comprando"); }

  try {
    const result = await apiPost("/shop/buy", { productCode: code, quantity: qty });
    shopPlayerBits = result.remainingBits;
    document.getElementById("shop-bits").textContent = shopFormatNumber(shopPlayerBits);
    shopCloseModal();
    showToast(gameT("play.purchase.done", {name:gameItemName(result.itemDefinitionCode || result.itemType || code,gameContentField(result, "name")),count:result.quantity,total:shopFormatBits(result.totalPrice)}));
    try {
      shopInventoryItems = (await apiGet("/inventory")) || [];
    } catch (_) {
      // mantém o inventário em cache se a atualização falhar
    }
    shopSwitchTab(shopBuyCategory);
  } catch (err) {
    showToast(err.message, "error");
    if (btn) { btn.disabled = false; btn.textContent = gameT("play.confirmar"); }
  }
}

function shopCloseModal() {
  const modal = document.getElementById("shop-modal");
  if (modal) modal.remove();
}

// ==================== SELL MODE ====================

async function shopRenderSellMode() {
  const content = document.getElementById("shop-content");
  content.innerHTML = `<div class="card animate-pulse"><div class="h-32"></div></div>`;

  try {
    const [inventory, dashboard] = await Promise.all([
      apiGet("/inventory"),
      apiGet("/players/me/dashboard")
    ]);

    shopInventoryItems = inventory || [];
    shopInventoryEquipments = await apiGet(`/equipment/inventory`) || [];

    shopRenderSellLayout();
  } catch (err) {
    content.innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

function shopSellItemEmoji(category) {
  const map = {
    CONSUMABLE: "🧪", MATERIAL: "🔮", FRAGMENT: "🧩",
    EVOLUTION_MATERIAL: "⭐", DIGITAMA: "🥚", INCUBATOR: "📦", CHEST: renderChestIcon("w-10 h-10")
  };
  return map[category] || "📦";
}

function shopRenderSellLayout() {
  const content = document.getElementById("shop-content");
  content.innerHTML = `
    <section class="shop-section shop-sell-section">
      <div class="shop-section-heading">
        <div>
          <p class="progression-eyebrow progression-eyebrow-amber" data-i18n="play.inventario">${escapeHtml(gameT("play.inventario"))}</p>
          <h3 class="shop-section-title" data-i18n="play.vender.itens">${escapeHtml(gameT("play.vender.itens"))}</h3>
        </div>
        <span class="shop-section-note" data-i18n="play.filtre.e.encontre.rapidamente">${escapeHtml(gameT("play.filtre.e.encontre.rapidamente"))}</span>
      </div>
      <div class="shop-search-row">
        <span class="shop-search-icon" aria-hidden="true">⌕</span>
        <input id="shop-search" class="input shop-search-input" type="search" placeholder="${escapeAttr(gameT("play.buscar.no.inventario"))}" data-i18n-placeholder="${escapeAttr("play.buscar.no.inventario")}" value="${escapeHtml(shopSearchQuery)}" oninput="shopSearchUpdate(this.value)" aria-label="${escapeAttr(gameT("play.buscar.itens.para.vender"))}" data-i18n-aria="play.buscar.itens.para.vender">
      </div>
      <nav class="shop-category-nav" id="shop-tabs" aria-label="${escapeAttr(gameT("play.categorias.do.inventario"))}" data-i18n-aria="play.categorias.do.inventario">
        ${shopCategoryButtons()}
      </nav>
      <div class="shop-list-heading">
        <p class="shop-list-title" id="shop-list-title" data-i18n="play.todos">${escapeHtml(gameT("play.todos"))}</p>
        <span class="shop-list-count" id="shop-list-count"></span>
      </div>
      <div id="shop-sell-list"></div>
    </section>
  `;
  shopSwitchSellTab(shopSellCategory);
}

function shopSellCategoryMatches(item, category) {
  const def = item.itemDefinition || {};
  const itemType = String(def.code || item.itemType || "").toUpperCase();
  const itemCategory = String(def.category || "").toUpperCase();
  if (category === "ALL") return true;
  if (category === "CONSUMABLE") return itemCategory === "POTION" || itemCategory === "CONSUMABLE";
  if (category === "MATERIAL") return itemCategory === "MATERIAL" && itemType !== "EVOLUTION_MATERIAL";
  if (category === "EVOLUTION_MATERIAL") return itemType === "EVOLUTION_MATERIAL";
  if (category === "FRAGMENT") return itemCategory === "FRAGMENT" || itemType.startsWith("FRAGMENT_");
  if (category === "DIGITAMA") return itemType.startsWith("DIGITAMA_");
  if (category === "INCUBATOR") return itemType.startsWith("INCUBATOR_");
  if (category === "CHEST") return itemCategory === "CHEST" || itemType === "LOOT_CHEST";
  if (category === "EQUIPMENT") return false;
  if (category === "OTHER") return !["CONSUMABLE", "MATERIAL", "EVOLUTION_MATERIAL", "FRAGMENT", "DIGITAMA", "INCUBATOR", "CHEST"].some(group => shopSellCategoryMatches(item, group));
  return false;
}

function shopSwitchSellTab(category) {
  shopSellCategory = category;
  document.querySelectorAll("#shop-tabs [data-cat]").forEach(btn => {
    const active = btn.dataset.cat === category;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
  const list = document.getElementById("shop-sell-list");
  if (!list) return;

  const query = shopSearchQuery.toLowerCase();
  const sellableItems = shopInventoryItems
    .filter(item => item.quantity > 0 && item.itemDefinition && item.itemDefinition.sellable && item.itemDefinition.sellPrice > 0)
    .filter(item => shopSellCategoryMatches(item, category))
    .filter(item => shopMatchesSearch([
      item.itemDefinition.code, gameItemName(item.itemDefinition.code,item.itemDefinition.name), item.itemDefinition.name, item.itemDefinition.description, item.itemDefinition.category
    ], query));

  const allShopProducts = [
    ...(shopData.potions || []),
    ...(shopData.materials || []),
    ...(shopData.equipments || []),
    ...(shopData.consumables || []),
    ...(shopData.chests || [])
  ];
  const sellableEquipments = shopInventoryEquipments
    .filter(eq => !eq.equipped)
    .map(eq => {
      const shopProduct = allShopProducts.find(p => p.equipmentTemplateName && p.equipmentTemplateName.toLowerCase() === eq.name.toLowerCase());
      return { ...eq, shopProduct };
    })
    .filter(eq => eq.shopProduct && eq.shopProduct.sellPrice > 0)
    .filter(eq => category === "ALL" || category === "EQUIPMENT")
    .filter(eq => shopMatchesSearch([eq.name, eq.rarity, eq.shopProduct.name, eq.shopProduct.description], query));

  const totalItems = sellableItems.length + sellableEquipments.length;
  const listTitle = document.getElementById("shop-list-title");
  const listCount = document.getElementById("shop-list-count");
  if (listTitle) listTitle.textContent = SHOP_CATEGORY_LABELS[category] || gameT("play.todos");
  if (listCount) listCount.textContent = gameT("play.item.count",{count:totalItems});

  if (totalItems === 0) {
    list.innerHTML = `
      <div class="shop-empty-state">
        <span class="shop-empty-icon" aria-hidden="true">⌕</span>
        <p data-i18n="play.nenhum.item.encontrado">${escapeHtml(gameT("play.nenhum.item.encontrado"))}</p>
        <span data-i18n="play.tente.outra.categoria.ou.ajuste.o.termo.da.busca">${escapeHtml(gameT("play.tente.outra.categoria.ou.ajuste.o.termo.da.busca"))}</span>
      </div>
    `;
    return;
  }

  let html = "";
  if (sellableItems.length > 0) {
    html += `<div class="shop-subsection-heading"><span data-i18n="play.itens.do.inventario">${escapeHtml(gameT("play.itens.do.inventario"))}</span><strong>${sellableItems.length}</strong></div>`;
    html += `<div class="shop-product-list">${sellableItems.map(item => {
      const def = item.itemDefinition;
      return `
      <article class="shop-product-card shop-product-card-sell">
        <div class="shop-product-icon" aria-hidden="true">${shopSellItemEmoji(def.category)}</div>
        <div class="shop-product-body">
          <div class="shop-product-heading">
            <p class="shop-product-name">${escapeHtml(gameItemName(def.itemDefinitionCode || def.code, gameContentField(def, "name")))}</p>
            <span class="shop-product-type">${escapeHtml(gameT("play.available.count", {count:item.quantity}))}</span>
          </div>
          <div class="shop-product-meta">
            <span class="shop-product-resale">${escapeHtml(gameT("rest.c2650f4d0c04", {v3:(shopFormatBits(def.sellPrice))}))}</span>
          </div>
        </div>
        <button class="shop-action-button shop-action-sell" onclick="shopOpenSell('${escapeHtml(def.code)}', ${item.quantity}, ${def.sellPrice})" data-i18n="play.vender">${escapeHtml(gameT("play.vender"))}</button>
      </article>
    `;}).join("")}</div>`;
  }
  if (sellableEquipments.length > 0) {
    html += `<div class="shop-subsection-heading ${sellableItems.length > 0 ? "shop-subsection-heading-spaced" : ""}"><span data-i18n="play.equipamentos.disponiveis">${escapeHtml(gameT("play.equipamentos.disponiveis"))}</span><strong>${sellableEquipments.length}</strong></div>`;
    html += `<div class="shop-product-list">${sellableEquipments.map(eq => `
      <article class="shop-product-card shop-product-card-sell">
        <div class="shop-product-icon shop-equipment-icon" aria-hidden="true">⚔️</div>
        <div class="shop-product-body">
          <div class="shop-product-heading">
            <p class="shop-product-name">${escapeHtml(gameContentField(eq, "name"))}</p>
            <span class="shop-product-type">${escapeHtml(shopRarityLabel(eq.rarity))}</span>
          </div>
          <div class="shop-product-meta">
            <span class="shop-product-resale">+${shopFormatBits(eq.shopProduct.sellPrice)}</span>
          </div>
        </div>
        <button class="shop-action-button shop-action-sell" onclick="shopConfirmSellEquipment('${eq.id}')" data-i18n="play.vender">${escapeHtml(gameT("play.vender"))}</button>
      </article>
    `).join("")}</div>`;
  }
  list.innerHTML = html;
}

function shopRenderSellList() {
  const content = document.getElementById("shop-content");

  const sellableItems = shopInventoryItems
    .filter(item => item.quantity > 0 && item.itemDefinition && item.itemDefinition.sellable && item.itemDefinition.sellPrice > 0);

  // For equipment sell, still use shop catalog to find sell price
  const allShopProducts = [
    ...(shopData.potions || []),
    ...(shopData.materials || []),
    ...(shopData.equipments || []),
    ...(shopData.consumables || []),
    ...(shopData.chests || [])
  ];

  const sellableEquipments = shopInventoryEquipments
    .filter(eq => !eq.equipped)
    .map(eq => {
      const shopProduct = allShopProducts.find(p => p.equipmentTemplateName && p.equipmentTemplateName.toLowerCase() === eq.name.toLowerCase());
      return { ...eq, shopProduct };
    })
    .filter(eq => eq.shopProduct && eq.shopProduct.sellPrice > 0);

  if (sellableItems.length === 0 && sellableEquipments.length === 0) {
    content.innerHTML = `
      <section class="shop-section shop-sell-section">
        <div class="shop-empty-state">
          <span class="shop-empty-icon" aria-hidden="true">↗</span>
          <p data-i18n="play.nenhum.item.vendivel.no.inventario">${escapeHtml(gameT("play.nenhum.item.vendivel.no.inventario"))}</p>
          <span data-i18n="play.equipamentos.equipados.nao.podem.ser.vendidos">${escapeHtml(gameT("play.equipamentos.equipados.nao.podem.ser.vendidos"))}</span>
        </div>
      </section>
    `;
    return;
  }

  let html = `
    <section class="shop-section shop-sell-section">
      <div class="shop-section-heading">
        <div>
          <p class="progression-eyebrow progression-eyebrow-amber" data-i18n="play.inventario">${escapeHtml(gameT("play.inventario"))}</p>
          <h3 class="shop-section-title" data-i18n="play.vender.itens">${escapeHtml(gameT("play.vender.itens"))}</h3>
        </div>
        <span class="shop-section-note" data-i18n="play.converta.excessos.em.bits">${escapeHtml(gameT("play.converta.excessos.em.bits"))}</span>
      </div>
  `;

  if (sellableItems.length > 0) {
    html += `<div class="shop-subsection-heading"><span data-i18n="play.itens.do.inventario">${escapeHtml(gameT("play.itens.do.inventario"))}</span><strong>${sellableItems.length}</strong></div>`;
    html += `<div class="shop-product-list">${sellableItems.map(item => {
      const def = item.itemDefinition;
      return `
      <article class="shop-product-card shop-product-card-sell">
        <div class="shop-product-icon" aria-hidden="true">${shopSellItemEmoji(def.category)}</div>
        <div class="shop-product-body">
          <div class="shop-product-heading">
            <p class="shop-product-name">${escapeHtml(gameItemName(def.itemDefinitionCode || def.code, gameContentField(def, "name")))}</p>
            <span class="shop-product-type">${escapeHtml(gameT("play.available.count", {count:item.quantity}))}</span>
          </div>
          <div class="shop-product-meta">
            <span class="shop-product-resale">${escapeHtml(gameT("rest.c2650f4d0c04", {v3:(shopFormatBits(def.sellPrice))}))}</span>
          </div>
        </div>
        <button class="shop-action-button shop-action-sell" onclick="shopOpenSell('${escapeHtml(def.code)}', ${item.quantity}, ${def.sellPrice})" data-i18n="play.vender">${escapeHtml(gameT("play.vender"))}</button>
      </article>
    `;}).join("")}</div>`;
  }

  if (sellableEquipments.length > 0) {
    html += `<div class="shop-subsection-heading ${sellableItems.length > 0 ? "shop-subsection-heading-spaced" : ""}"><span data-i18n="play.equipamentos.disponiveis">${escapeHtml(gameT("play.equipamentos.disponiveis"))}</span><strong>${sellableEquipments.length}</strong></div>`;
    html += `<div class="shop-product-list">${sellableEquipments.map(eq => `
      <article class="shop-product-card shop-product-card-sell">
        <div class="shop-product-icon shop-equipment-icon" aria-hidden="true">⚔️</div>
        <div class="shop-product-body">
          <div class="shop-product-heading">
            <p class="shop-product-name">${escapeHtml(gameContentField(eq, "name"))}</p>
            <span class="shop-product-type">${escapeHtml(shopRarityLabel(eq.rarity))}</span>
          </div>
          <div class="shop-product-meta">
            <span class="shop-product-resale">+${shopFormatBits(eq.shopProduct.sellPrice)}</span>
          </div>
        </div>
        <button class="shop-action-button shop-action-sell" onclick="shopConfirmSellEquipment('${eq.id}')" data-i18n="play.vender">${escapeHtml(gameT("play.vender"))}</button>
      </article>
    `).join("")}</div>`;
  }

  html += `</section>`;
  content.innerHTML = html;
}

function shopOpenSell(itemDefCode, maxQty, sellPrice) {
  shopModalUnitPrice = sellPrice;
  const maxSellQuantity = Math.min(999, Math.max(1, Number(maxQty) || 1));

  const overlay = document.createElement("div");
  overlay.className = "shop-modal-overlay";
  overlay.id = "shop-modal";
  overlay.innerHTML = `
    <div class="shop-modal">
      <div class="shop-modal-heading">
        <div>
          <p class="shop-modal-kicker shop-modal-kicker-sell" data-i18n="play.vender.recurso">${escapeHtml(gameT("play.vender.recurso"))}</p>
          <h3 class="shop-modal-title" data-i18n="play.vender.item">${escapeHtml(gameT("play.vender.item"))}</h3>
        </div>
        <span class="shop-modal-mark shop-modal-mark-sell" aria-hidden="true">↗</span>
      </div>
      <div class="shop-modal-summary shop-modal-summary-sell">
        <div class="shop-modal-row">
          <span data-i18n="play.preco.unitario">${escapeHtml(gameT("play.preco.unitario"))}</span>
          <strong class="shop-modal-value-sell">+${shopFormatBits(sellPrice)}</strong>
        </div>
        <div class="shop-modal-quantity">
          <label class="label" for="shop-qty">${escapeHtml(gameT("play.quantity.max", {count:maxSellQuantity}))}</label>
          <div class="shop-sell-quantity-controls">
            <button type="button" class="btn-sm btn-primary" onclick="shopQtyChange(-1)" aria-label="${escapeAttr(gameT("play.diminuir.quantidade"))}" data-i18n-aria="play.diminuir.quantidade">−</button>
            <input type="number" id="shop-qty" class="input text-center" value="1" min="1" max="${maxSellQuantity}" oninput="shopSellQtyUpdate(${sellPrice})">
            <button type="button" class="btn-sm btn-primary" onclick="shopQtyChange(1)" aria-label="${escapeAttr(gameT("play.aumentar.quantidade"))}" data-i18n-aria="play.aumentar.quantidade">+</button>
            <button type="button" class="btn-sm btn-secondary shop-sell-max-button" onclick="shopSetMaxSellQuantity(${maxSellQuantity}, ${sellPrice})" aria-label="${escapeAttr(gameT("play.selecionar.quantidade.maxima"))}" data-i18n-aria="play.selecionar.quantidade.maxima" data-i18n="play.max">${escapeHtml(gameT("play.max"))}</button>
          </div>
        </div>
        <div class="shop-modal-total shop-modal-total-sell">
          <span>${escapeHtml("Total")}</span>
          <strong id="shop-total">+${shopFormatBits(sellPrice)}</strong>
        </div>
      </div>
      <div class="shop-modal-actions">
        <button class="flex-1 btn-sm" style="background:#166534;color:#86efac;padding:0.6rem" onclick="shopConfirmSellItem('${escapeHtml(itemDefCode)}')" id="shop-sell-btn" data-i18n="play.confirmar.venda">${escapeHtml(gameT("play.confirmar.venda"))}</button>
        <button class="btn-sm flex-1" style="background:#334155;color:#94a3b8;padding:0.6rem" onclick="shopCloseModal()" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e => { if (e.target === overlay) shopCloseModal(); });
}

function shopSetMaxSellQuantity(maxQty, sellPrice) {
  const input = document.getElementById("shop-qty");
  if (!input) return;
  input.value = Math.min(999, Math.max(1, Number(maxQty) || 1));
  shopSellQtyUpdate(sellPrice);
}

function shopSellQtyUpdate(sellPrice) {
  const input = document.getElementById("shop-qty");
  const totalEl = document.getElementById("shop-total");
  if (!input || !totalEl) return;
  let qty = parseInt(input.value) || 0;
  qty = Math.max(1, qty);
  input.value = qty;
  totalEl.textContent = `+${shopFormatBits(qty * sellPrice)}`;
}

async function shopConfirmSellItem(itemDefCode) {
  const qtyInput = document.getElementById("shop-qty");
  const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
  const btn = document.getElementById("shop-sell-btn");
  if (btn) { btn.disabled = true; btn.textContent = gameT("play.vendendo"); }

  try {
    const result = await apiPost("/shop/sell", { itemType: itemDefCode, quantity: qty });
    shopPlayerBits = result.remainingBits;
    document.getElementById("shop-bits").textContent = shopFormatNumber(shopPlayerBits);
    shopCloseModal();
    showToast(gameT("play.sale.done", {name:gameItemName(itemDefCode,gameContentField(result, "name")),count:result.quantity,total:shopFormatBits(result.totalSellPrice)}));
    shopRenderSellMode();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) { btn.disabled = false; btn.textContent = gameT("play.confirmar.venda"); }
  }
}

function shopRarityLabel(value) {
  const normalized = String(value || "COMMON").toUpperCase();
  return SHOP_RARITY_LABELS[normalized] || value || gameT("play.comum");
}

function shopFormatNumber(value) {
  return Number(value || 0).toLocaleString(getGameLocale());
}

function shopFormatBits(value) {
  return gameT("rest.030abd1ae229", {v0:(shopFormatNumber(value))});
}

async function shopConfirmSellEquipment(equipmentId) {
  try {
    const result = await apiPost("/shop/sell", { equipmentId: equipmentId, quantity: 1 });
    shopPlayerBits = result.remainingBits;
    document.getElementById("shop-bits").textContent = shopFormatNumber(shopPlayerBits);
    showToast(gameT("play.equipment.sale.done", {name:gameContentField(result, "name"),total:shopFormatBits(result.totalSellPrice)}));
    shopRenderSellMode();
  } catch (err) {
    showToast(err.message, "error");
  }
}
