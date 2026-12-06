let auctionState = {
  mode: "market",
  page: 0,
  pageSize: 20,
  search: "",
  category: "",
  rarity: "",
  dashboard: null,
  inventory: [],
  createEligible: [],
  createType: "ITEM",
  createSearch: "",
  createPage: 0,
  createPageSize: 10,
  createSelectedItemId: null
};

async function renderAuctionHousePage() {
  showBottomNav("more");
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="page-container pb-24">
      <div class="flex items-center justify-between mb-4 px-1">
        <div>
          <button class="text-xs text-cyan-400 mb-2" onclick="navigateTo('more')">${escapeHtml(gameT("rest.d9001543d9bc"))}</button>
          <h2 class="text-xl font-bold">${escapeHtml(gameT("rest.d0eb6ba93228"))}</h2>
          <p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.db538eacbe5a"))}</p>
        </div>
        <div id="auction-bits" class="card-sm text-right text-xs text-amber-300">${escapeHtml(gameT("rest.650dd7690b9d"))}</div>
      </div>

      <div class="flex gap-2 mb-4 w-full">
        <button id="auction-tab-market" class="btn-primary flex-1 min-w-0 text-sm text-center whitespace-nowrap" onclick="auctionSetMode('market')">${escapeHtml(gameT("rest.9e1c498be862"))}</button>
        <button id="auction-tab-mine" class="btn-secondary flex-1 min-w-0 text-sm text-center whitespace-nowrap" onclick="auctionSetMode('mine')">${escapeHtml(gameT("rest.eefab93f8077"))}</button>
        <button id="auction-tab-history" class="btn-secondary flex-1 min-w-0 text-sm text-center whitespace-nowrap" onclick="auctionSetMode('history')">${escapeHtml(gameT("rest.bea29e92ac2b"))}</button>
      </div>

      <div id="auction-content" class="space-y-3">
        <div class="card text-center text-slate-400">${escapeHtml(gameT("rest.94feb28c19ca"))}</div>
      </div>
    </div>
  `;

  try {
    auctionState.dashboard = await apiGet("/players/me/dashboard");
    auctionRenderBits();
    await auctionSetMode("market");
  } catch (error) {
    document.getElementById("auction-content").innerHTML =
      `<div class="card border-red-900 text-red-300">${escapeHtml(error.message)}</div>`;
  }
}

function auctionRenderBits() {
  const bits = auctionState.dashboard?.activeDigimon?.bits;
  const element = document.getElementById("auction-bits");
  if (element) element.innerHTML = gameT("rest.df85e66285b5", {v0:(Number(bits || 0).toLocaleString(getGameLocale()))});
}

async function auctionSetMode(mode) {
  auctionState.mode = mode;
  auctionState.page = 0;
  document.querySelectorAll("[id^='auction-tab-']").forEach(button => {
    button.className = button.id === `auction-tab-${mode}`
      ? "btn-primary flex-1 min-w-0 text-sm text-center whitespace-nowrap"
      : "btn-secondary flex-1 min-w-0 text-sm text-center whitespace-nowrap";
  });

  const content = document.getElementById("auction-content");
  if (!content) return;
  content.innerHTML = `<div class="card text-center text-slate-400">${escapeHtml(gameT("rest.9e0a4030b889"))}</div>`;

  try {
    if (mode === "market") await auctionRenderMarket();
    if (mode === "mine") await auctionRenderMine();
    if (mode === "history") await auctionRenderHistory();
  } catch (error) {
    content.innerHTML = `<div class="card border-red-900 text-red-300">${escapeHtml(error.message)}</div>`;
  }
}

async function auctionRenderMarket() {
  const content = document.getElementById("auction-content");
  const listings = await apiGet("/auction/listings", {
    search: auctionState.search,
    category: auctionState.category,
    rarity: auctionState.rarity,
    page: auctionState.page,
    size: auctionState.pageSize
  });

  const cards = (listings.content || []).map(auctionListingCard).join("");
  content.innerHTML = `
    <div class="card space-y-3">
      <div class="grid grid-cols-2 gap-2">
        <label class="min-w-0 col-span-2">
          <span class="sr-only">${escapeHtml(gameT("rest.9b35b73cd3bb"))}</span>
          <input id="auction-search" class="input min-w-0" placeholder="${escapeAttr(gameT("rest.e9c91392c606"))}" value="${escapeHtml(auctionState.search)}" />
        </label>
        <select id="auction-category" class="input" aria-label="${escapeAttr(gameT("rest.86b711b49b61"))}">
          ${auctionFilterOption("", gameT("play.todas.as.categorias"), auctionState.category)}
          ${auctionFilterOption("EQUIPMENT", gameT("play.equipamentos"), auctionState.category)}
          ${auctionFilterOption("CONSUMABLE", gameT("play.consumiveis"), auctionState.category)}
          ${auctionFilterOption("MATERIAL", gameT("play.materiais"), auctionState.category)}
          ${auctionFilterOption("FRAGMENT", gameT("play.fragmentos"), auctionState.category)}
          ${auctionFilterOption("EVOLUTION_MATERIAL", gameT("play.evolucao"), auctionState.category)}
          ${auctionFilterOption("DIGITAMA", "Digitamas", auctionState.category)}
          ${auctionFilterOption("INCUBATOR", gameT("play.incubadoras"), auctionState.category)}
        </select>
        <select id="auction-rarity" class="input" aria-label="${escapeAttr(gameT("play.filtrar.por.raridade"))}">
          ${auctionFilterOption("", gameT("play.todas.as.raridades"), auctionState.rarity)}
          ${auctionFilterOption("COMMON", gameT("play.comum"), auctionState.rarity)}
          ${auctionFilterOption("RARE", gameT("play.rara"), auctionState.rarity)}
          ${auctionFilterOption("EPIC", gameT("play.epica"), auctionState.rarity)}
          ${auctionFilterOption("LEGENDARY", gameT("play.lendaria"), auctionState.rarity)}
        </select>
      </div>
      <div class="grid grid-cols-2 gap-2 mt-3">
        <button class="btn-primary w-full" onclick="auctionApplyFilters()">${escapeHtml(gameT("play.buscar"))}</button>
        <button class="btn-secondary w-full" onclick="auctionShowCreateForm()">${escapeHtml(gameT("rest.154cafba5aa9"))}</button>
      </div>
      <p class="text-center text-xs text-slate-400 mt-2">${escapeHtml(gameT("rest.4059f683da0b", {v20:(Number(listings.totalElements || 0).toLocaleString(getGameLocale()))}))}</p>
    </div>
    ${cards || `<div class="card text-center text-slate-400">${escapeHtml(gameT("rest.815e3ac94539"))}</div>`}
    ${auctionPagination(listings, "auctionRenderMarket")}
  `;
}

function auctionFilterOption(value, label, selectedValue) {
  const selected = value === selectedValue ? " selected" : "";
  return `<option value="${escapeHtml(value)}"${selected}>${escapeHtml(label)}</option>`;
}

function auctionFeeRateLabel(durationHours) {
  return {
    24: "5%",
    48: "7,5%",
    72: "10%"
  }[Number(durationHours)] || "5%";
}

function auctionFeeRateLabelFromBps(feeRateBps) {
  return {
    500: "5%",
    750: "7,5%",
    1000: "10%"
  }[Number(feeRateBps)] || "5%";
}

function auctionUpdateCreateFee() {
  const duration = document.getElementById("auction-create-duration")?.value;
  const element = document.getElementById("auction-create-fee");
  if (element) element.textContent = gameT("rest.d0cfd57adf40", {v0:(auctionFeeRateLabel(duration))});
}

function auctionStatusLabel(status) {
  return {
    ACTIVE: gameT("cycle.ativo.8263fd"),
    SOLD: gameT("rest.43bcb1aa6a7c"),
    CANCELLED: gameT("rest.5196849bbb42"),
    EXPIRED: gameT("rest.dac357d3f7cd")
  }[status] || gameT("rest.3599af6178cf");
}

function auctionRarityLabel(rarity) {
  const normalized = String(rarity || "COMMON").toUpperCase();
  return {
    COMMON: gameT("play.comum"),
    RARE: gameT("play.rara"),
    EPIC: gameT("play.epica"),
    LEGENDARY: gameT("play.lendaria")
  }[normalized] || rarity || gameT("play.comum");
}

function auctionListingCard(listing) {
  const isMine = listing.sellerPlayerId === auctionState.dashboard?.id;
  const icon = auctionIconMarkup(listing);
  const buyPayload = auctionEncodedPayload({
    id: listing.id,
    itemName: listing.itemName,
    itemCode: listing.itemCode,
    rarity: listing.rarity || gameT("play.comum"),
    category: listing.category || "",
    icon: listing.icon || "",
    sellerUsername: listing.sellerUsername,
    remainingQuantity: listing.remainingQuantity,
    quantity: listing.quantity,
    unitPrice: listing.unitPrice,
    listingType: listing.listingType,
    equipment: listing.equipment
  });
  return `
    <div class="card min-h-[8.5rem] p-4">
      <div class="grid grid-cols-[3.5rem_minmax(0,1fr)] sm:grid-cols-[3.5rem_minmax(0,1fr)_9.5rem] gap-x-3 gap-y-3 items-center h-full">
        <div class="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">${icon}</div>
        <div class="min-w-0 self-stretch flex flex-col justify-center">
          <p class="font-bold text-sm leading-tight break-words">${escapeHtml(gameContentField(listing, "itemName"))}</p>
          ${auctionEquipmentDetails(listing.equipment)}
          <p class="text-[11px] text-slate-400 truncate mt-1">${escapeHtml(auctionRarityLabel(listing.rarity))}</p>
          <div class="flex flex-wrap gap-x-2 gap-y-0.5 mt-1 text-[11px] leading-tight">
            <span class="text-slate-500">${escapeHtml(gameT("rest.985dacb94a1e", {v4:(listing.sellerUsername)}))}</span>
            <span class="text-slate-400">${escapeHtml(gameT("rest.dfdfc2a18546", {v5:(listing.remainingQuantity),v6:(listing.quantity)}))}</span>
          </div>
        </div>
        <div class="col-span-2 sm:col-span-1 flex items-center justify-between sm:flex-col sm:items-end sm:justify-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4 self-stretch">
          <div class="text-left sm:text-right shrink-0">
            <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("play.preco.unitario"))}</p>
            <p class="font-bold text-lg leading-tight text-amber-300">${escapeHtml(gameT("rest.591fb2d2d543", {v8:(Number(listing.unitPrice).toLocaleString(getGameLocale()))}))}</p>
          </div>
          ${isMine
            ? `<span class="inline-flex items-center min-h-9 px-3 rounded-lg bg-cyan-950/60 text-xs font-semibold text-cyan-300">${escapeHtml(gameT("rest.025f72f379ec"))}</span>`
            : `<button class="btn-primary text-sm min-h-9 px-4" onclick="auctionOpenBuyModalFromPayload('${buyPayload}')">${escapeHtml(gameT("play.comprar"))}</button>`}
        </div>
      </div>
    </div>
  `;
}

function auctionEquipmentDetails(equipment) {
  if (!equipment) return "";
  const slot = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") }[equipment.slot] || equipment.slot;
  return `<div class="text-xs text-cyan-200 mt-1 space-y-1">
    <p>${escapeHtml(slot || "")} · ${escapeHtml(auctionRarityLabel(equipment.rarity))} · ${escapeHtml(equipment.setCode || "")}</p>
    <p>${escapeHtml(gameT("rest.d2bb3d276c0b", {v3:(Number(equipment.tier)),v4:(Number(equipment.refinementLevel)),v5:(Number(equipment.ascensionLevel))}))}</p>
    <p>${escapeHtml(gameT("rest.2e457d038a41", {v6:(Number(equipment.effectiveBonusHp)),v7:(Number(equipment.effectiveBonusAttack)),v8:(Number(equipment.effectiveBonusDefense))}))}</p>
    <p class="text-slate-500">${escapeHtml(gameT("rest.a3e4e5d6a0b2", {v9:(Number(equipment.bonusHp)),v10:(Number(equipment.bonusAttack)),v11:(Number(equipment.bonusDefense))}))}</p>
  </div>`;
}

function auctionIconMarkup(listing) {
  if (listing.equipment) {
    const icon = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" }[listing.equipment.slot] || "⚔️";
    return `<span class="text-3xl" aria-hidden="true">${icon}</span>`;
  }
  const icon = String(listing.icon || "").trim();
  const isImageUrl = icon.startsWith("http://")
    || icon.startsWith("https://")
    || icon.startsWith("/")
    || icon.startsWith("./")
    || icon.startsWith("../")
    || icon.startsWith("assets/")
    || /\\.(png|jpe?g|gif|webp|svg)(\\?.*)?$/i.test(icon);

  if (isImageUrl) {
    return `<img src="${escapeHtml(icon)}" alt="" class="w-10 h-10 object-contain" onerror="this.replaceWith(auctionIconFallbackElement('${escapeHtml(listing.category || "")}'))" />`;
  }

  const emojiByIcon = {
    potion_small: "🧪",
    training_stone: "💎",
    data_core: "🔮",
    fragment_baby2: "⭐",
    fragment_rookie: "🧩",
    fragment_rookie_specific: "🧩",
    fragment_champion: "🧩",
    fragment_champion_specific: "🧩",
    fragment_ultimate: "🧩",
    fragment_ultimate_specific: "🧩",
    fragment_mega: "🧩",
    fragment_mega_specific: "🧩",
    digitama_starter: "🥚",
    digitama_fire: "🔥",
    digitama_water: "💧",
    digitama_nature: "🌿",
    incubator_common: "📦",
    incubator_rare: "📦",
    incubator_epic: "📦"
  };
  return `<span class="text-3xl" aria-hidden="true">${emojiByIcon[icon] || auctionCategoryEmoji(listing.category)}</span>`;
}

function auctionIconFallbackElement(category) {
  const element = document.createElement("span");
  element.className = "text-3xl";
  element.setAttribute("aria-hidden", "true");
  element.textContent = auctionCategoryEmoji(category);
  return element;
}

function auctionCategoryEmoji(category) {
  return {
    EQUIPMENT: "⚔️",
    CONSUMABLE: "🧪",
    MATERIAL: "🔮",
    FRAGMENT: "🧩",
    EVOLUTION_MATERIAL: "⭐",
    DIGITAMA: "🥚",
    INCUBATOR: "📦"
  }[category] || "📦";
}

async function auctionShowCreateForm(type = "ITEM") {
  auctionState.createType = type === "EQUIPMENT" ? "EQUIPMENT" : "ITEM";
  const content = document.getElementById("auction-content");
  content.innerHTML = `<div class="card text-center text-slate-400">${escapeHtml(gameT("play.carregando.inventario"))}</div>`;
  try {
    const isEquipment = auctionState.createType === "EQUIPMENT";
    auctionState.inventory = await apiGet(isEquipment ? "/equipment/inventory" : "/inventory") || [];
    const eligible = isEquipment
      ? auctionState.inventory.filter(e => !e.equipped && !e.locked).map(e => ({
          quantity: 1, equipment: e, itemDefinition: { id: e.id, name: e.name, code: e.setCode, itemType: e.slot }
        }))
      : auctionState.inventory.filter(item =>
          item.quantity > 0 && item.itemDefinition && item.itemDefinition.tradable && item.itemDefinition.stackable
        );
    auctionState.createEligible = eligible;
    auctionState.createSearch = "";
    auctionState.createPage = 0;
    auctionState.createSelectedItemId = eligible[0]?.itemDefinition?.id || null;
    content.innerHTML = `
      <div class="card space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold">${escapeHtml(gameT("rest.b18841029573"))}</h3>
            <p class="text-xs text-slate-400">${escapeHtml(gameT("rest.f502d8cff566"))}</p>
          </div>
          <button class="text-xs text-slate-400" onclick="auctionSetMode('market')">${escapeHtml(gameT("play.fechar"))}</button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" class="${isEquipment ? "btn-secondary" : "btn-primary"}" onclick="auctionShowCreateForm('ITEM')">${escapeHtml(gameT("play.itens"))}</button>
          <button type="button" class="${isEquipment ? "btn-primary" : "btn-secondary"}" onclick="auctionShowCreateForm('EQUIPMENT')">${escapeHtml(gameT("play.equipamentos"))}</button>
        </div>
        ${eligible.length ? `
          <form onsubmit="auctionCreate(event)" class="space-y-3">
            <div class="block text-xs text-slate-400">
              <span>${escapeHtml(gameT("rest.ecdda59aea5e"))}</span>
              <input id="auction-create-item" type="hidden" required />
              <div id="auction-create-selected-item" class="mt-1"></div>
              <button type="button" class="btn-secondary w-full mt-2" onclick="auctionOpenCreateItemModal()">${escapeHtml(gameT("rest.1eca154841c6"))}</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label class="block text-xs text-slate-400">${escapeHtml(gameT("play.quantidade"))}<input id="auction-create-quantity" class="input w-full mt-1" type="number" min="1" value="1" required /></label>
              <label class="block text-xs text-slate-400">${escapeHtml(gameT("rest.654a619984df"))}<input id="auction-create-price" class="input w-full mt-1" type="number" min="1" required /></label>
              <label class="block text-xs text-slate-400">${escapeHtml(gameT("rest.92fabe45d0c3"))}<select id="auction-create-duration" class="input w-full mt-1" onchange="auctionUpdateCreateFee()"><option value="24">${escapeHtml(gameT("rest.1293de481e56"))}</option><option value="48" selected>${escapeHtml(gameT("rest.53129caa49d2"))}</option><option value="72">${escapeHtml(gameT("rest.2b91b4eb8c6a"))}</option></select></label>
            </div>
            <p id="auction-create-fee" class="text-xs text-amber-300">${escapeHtml(gameT("rest.4d38b02224d3"))}</p>
            <button class="btn-primary w-full" type="submit">${escapeHtml(gameT("rest.b18841029573"))}</button>
          </form>
        ` : `<p class="text-sm text-slate-400">${escapeHtml(gameT("rest.6a3f8a13f6d8"))}</p>`}
      </div>
    `;
    auctionRenderCreateSelectedItem();
  } catch (error) {
    content.innerHTML = `<div class="card border-red-900 text-red-300">${escapeHtml(error.message)}</div>`;
  }
}

function auctionSelectCreateItem(itemDefinitionId) {
  auctionState.createSelectedItemId = String(itemDefinitionId);
  const item = auctionState.createEligible.find(entry => String(entry.itemDefinition.id) === auctionState.createSelectedItemId);
  const hiddenInput = document.getElementById("auction-create-item");
  const selectedContainer = document.getElementById("auction-create-selected-item");
  const quantityInput = document.getElementById("auction-create-quantity");
  if (!item) return;

  if (hiddenInput) hiddenInput.value = item.itemDefinition.id;
  if (quantityInput) {
    quantityInput.max = item.quantity;
    quantityInput.closest("label").hidden = Boolean(item.equipment);
    if (item.equipment) quantityInput.value = 1;
    if (Number(quantityInput.value) > item.quantity) quantityInput.value = item.quantity;
  }
  if (selectedContainer) {
    selectedContainer.innerHTML = `<div class="card-sm flex items-center justify-between gap-3 border-cyan-800 bg-cyan-950/30"><div class="min-w-0"><p class="font-semibold text-cyan-200 truncate">${escapeHtml(gameContentField(item.itemDefinition, "name"))}</p>${auctionEquipmentDetails(item.equipment)}<p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.d2b7332d0403", {v2:(Number(item.quantity).toLocaleString(getGameLocale()))}))}</p></div><span class="text-xs text-cyan-300 shrink-0">${escapeHtml(gameT("rest.995a3d979245"))}</span></div>`;
  }
}

function auctionFilteredCreateItems() {
  const search = auctionState.createSearch;
  if (!search) return auctionState.createEligible;
  return auctionState.createEligible.filter(item => {
    const definition = item.itemDefinition || {};
    return [definition.name, definition.code, definition.itemType, item.equipment?.rarity, item.equipment?.tier]
      .filter(Boolean)
      .some(value => String(value).toLowerCase().includes(search));
  });
}

function auctionOpenCreateItemModal() {
  if (document.getElementById("auction-create-item-modal")) return;
  auctionState.createSearch = "";
  auctionState.createPage = 0;
  const overlay = document.createElement("div");
  overlay.id = "auction-create-item-modal";
  overlay.className = "shop-modal-overlay";
  overlay.innerHTML = `<div class="shop-modal auction-item-modal" role="dialog" aria-modal="true" aria-labelledby="auction-create-item-modal-title"><div class="flex items-start justify-between gap-4 mb-5"><div><h3 id="auction-create-item-modal-title" class="text-xl font-bold">${escapeHtml(gameT("rest.1eca154841c6"))}</h3><p class="text-sm text-slate-400 mt-1">${escapeHtml(gameT("rest.8d9e8e68d5bf"))}</p></div><button type="button" class="text-slate-400 hover:text-white text-2xl" aria-label="${escapeAttr(gameT("play.fechar"))}" data-auction-create-item-close>${escapeHtml("×")}</button></div><div class="flex flex-col sm:flex-row gap-2 mb-4"><input id="auction-create-item-search" class="input flex-1" placeholder="${escapeAttr(gameT("rest.7a448bf40ce3"))}" autocomplete="off"><button type="button" class="btn-primary" data-auction-create-item-search>${escapeHtml(gameT("rest.119b32e0ef93"))}</button></div><div id="auction-create-item-modal-results" class="space-y-2 min-h-48"></div></div>`;
  document.body.appendChild(overlay);
  overlay.querySelector("[data-auction-create-item-close]").addEventListener("click", auctionCloseCreateItemModal);
  overlay.querySelector("[data-auction-create-item-search]").addEventListener("click", () => {
    auctionState.createSearch = document.getElementById("auction-create-item-search")?.value.trim().toLowerCase() || "";
    auctionState.createPage = 0;
    auctionRenderCreateItemModalResults();
  });
  overlay.querySelector("#auction-create-item-search").addEventListener("keydown", event => {
    if (event.key === "Enter") overlay.querySelector("[data-auction-create-item-search]").click();
  });
  overlay.addEventListener("click", event => { if (event.target === overlay) auctionCloseCreateItemModal(); });
  document.addEventListener("keydown", auctionHandleCreateItemModalKeydown);
  auctionRenderCreateItemModalResults();
  overlay.querySelector("#auction-create-item-search").focus();
}

function auctionHandleCreateItemModalKeydown(event) {
  if (event.key === "Escape") auctionCloseCreateItemModal();
}

function auctionCloseCreateItemModal() {
  document.getElementById("auction-create-item-modal")?.remove();
  document.removeEventListener("keydown", auctionHandleCreateItemModalKeydown);
}

function auctionChangeCreateItemPage(delta) {
  const filtered = auctionFilteredCreateItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / auctionState.createPageSize));
  auctionState.createPage = Math.max(0, Math.min(totalPages - 1, auctionState.createPage + delta));
  auctionRenderCreateItemModalResults();
}

function auctionRenderCreateItemModalResults() {
  const container = document.getElementById("auction-create-item-modal-results");
  if (!container) return;
  const filtered = auctionFilteredCreateItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / auctionState.createPageSize));
  auctionState.createPage = Math.min(auctionState.createPage, totalPages - 1);
  const start = auctionState.createPage * auctionState.createPageSize;
  const pageItems = filtered.slice(start, start + auctionState.createPageSize);
  const results = pageItems.length
    ? pageItems.map(item => `<button type="button" class="card-sm w-full text-left hover:border-cyan-600 ${String(item.itemDefinition.id) === String(auctionState.createSelectedItemId) ? "border-cyan-500 bg-cyan-950/30" : ""}" data-auction-create-item-id="${item.itemDefinition.id}"><div class="flex items-center justify-between gap-3"><span class="min-w-0"><span class="block text-cyan-300 font-medium truncate">${escapeHtml(gameContentField(item.itemDefinition, "name"))}</span>${auctionEquipmentDetails(item.equipment)}<span class="block text-xs text-slate-500">${escapeHtml(gameT("rest.75be0c7aff86", {v4:(item.itemDefinition.code || item.itemDefinition.itemType || gameT("rest.ecdda59aea5e")),v5:(Number(item.quantity).toLocaleString(getGameLocale()))}))}</span></span><span class="text-xs text-slate-400 shrink-0">${escapeHtml(gameT("play.selecionar"))}</span></div></button>`).join("")
    : `<p class="text-slate-500">${escapeHtml(gameT("rest.648f48454e61"))}</p>`;
  container.innerHTML = `<div class="flex items-center justify-between gap-3 mb-2"><p class="text-xs text-slate-500">${escapeHtml(gameT("rest.a5d9a16ccf3d", {v0:(filtered.length)}))}</p><div class="flex items-center gap-2"><button type="button" class="btn-secondary text-xs" ${auctionState.createPage === 0 ? "disabled" : ""} onclick="auctionChangeCreateItemPage(-1)">${escapeHtml(gameT("play.anterior"))}</button><span class="text-xs text-slate-400 whitespace-nowrap">${escapeHtml(gameT("rest.175addb90496", {v3:(auctionState.createPage + 1),v4:(totalPages)}))}</span><button type="button" class="btn-secondary text-xs" ${auctionState.createPage >= totalPages - 1 ? "disabled" : ""} onclick="auctionChangeCreateItemPage(1)">${escapeHtml(gameT("play.proxima"))}</button></div></div><div class="space-y-2">${results}</div>`;
  container.querySelectorAll("[data-auction-create-item-id]").forEach(button => button.addEventListener("click", () => {
    auctionSelectCreateItem(button.dataset.auctionCreateItemId);
    auctionCloseCreateItemModal();
  }));
}

function auctionRenderCreateSelectedItem() {
  auctionSelectCreateItem(auctionState.createSelectedItemId);
}

async function auctionCreate(event) {
  event.preventDefault();
  const selectedId = document.getElementById("auction-create-item").value;
  const selected = auctionState.createEligible.find(e => String(e.itemDefinition.id) === selectedId);
  if (!selected) {
    showToast(gameT("rest.20eca36e141c"), "error");
    return;
  }
  const quantity = Number(document.getElementById("auction-create-quantity").value);
  const unitPrice = Number(document.getElementById("auction-create-price").value);
  const durationHours = Number(document.getElementById("auction-create-duration").value);
  try {
    const asset = selected.equipment
      ? { listingType: "EQUIPMENT", equipmentId: selected.equipment.id, quantity: 1 }
      : { listingType: "ITEM", itemDefinitionId: Number(selected.itemDefinition.id), quantity };
    await apiPost("/auction/listings", { ...asset, unitPrice, durationHours });
    showToast(gameT("rest.8a611f60cad8"));
    auctionState.dashboard = await apiGet("/players/me/dashboard");
    auctionRenderBits();
    await auctionSetMode("mine");
  } catch (error) {
    showToast(error.message, "error");
  }
}

function auctionEncodedPayload(payload) {
  return encodeURIComponent(JSON.stringify(payload)).replace(/'/g, "%27");
}

function auctionOpenBuyModalFromPayload(encodedPayload) {
  try {
    auctionOpenBuyModal(JSON.parse(decodeURIComponent(encodedPayload)));
  } catch (error) {
    showToast(gameT("rest.c0b1d8422cf9"), "error");
  }
}

function auctionOpenBuyModal(listing) {
  const existing = document.getElementById("auction-buy-modal");
  if (existing) existing.remove();

  const balance = Number(auctionState.dashboard?.activeDigimon?.bits || 0);
  const overlay = document.createElement("div");
  overlay.id = "auction-buy-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70";
  overlay.dataset.listingId = listing.id;
  overlay.dataset.listingType = listing.listingType || "ITEM";
  overlay.dataset.maxQuantity = listing.remainingQuantity;
  overlay.dataset.unitPrice = listing.unitPrice;
  overlay.dataset.balance = balance;
  overlay.addEventListener("click", event => {
    if (event.target === overlay) auctionCloseBuyModal();
  });
  overlay.innerHTML = `
    <div class="bg-slate-900 border border-cyan-900 rounded-xl max-w-md w-full p-5 shadow-2xl">
      <div class="flex items-start justify-between gap-3 mb-4">
        <div>
          <p class="text-xs uppercase tracking-wide text-cyan-400">${escapeHtml(gameT("rest.d0eb6ba93228"))}</p>
          <h3 class="font-bold text-lg text-white">${escapeHtml(gameT("rest.3dcfe02ab2b7"))}</h3>
        </div>
        <button class="text-slate-400 text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="auctionCloseBuyModal()">${escapeHtml("×")}</button>
      </div>

      <div class="flex items-center gap-3 rounded-xl bg-slate-800/80 p-3 mb-4">
        <div class="w-14 h-14 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">${auctionIconMarkup(listing)}</div>
        <div class="min-w-0">
          <p class="font-bold text-white break-words">${escapeHtml(gameContentField(listing, "itemName"))}</p>
          <p class="text-xs text-slate-400 truncate">${escapeHtml(auctionRarityLabel(listing.rarity))}</p>
          ${auctionEquipmentDetails(listing.equipment)}
          <p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("rest.dbd8878ff5d3", {v7:(listing.sellerUsername)}))}</p>
        </div>
      </div>

      <form onsubmit="auctionConfirmBuy(event)" class="space-y-4">
        <label class="block text-sm text-slate-300" ${listing.listingType === "EQUIPMENT" ? "hidden" : ""}>
          ${escapeHtml(gameT("play.quantidade"))}
          <span class="text-xs text-slate-500">${escapeHtml(gameT("rest.917f051d0665", {v10:(Number(listing.remainingQuantity).toLocaleString(getGameLocale()))}))}</span>
          <input id="auction-buy-quantity" class="input w-full mt-1" type="number" min="1" max="${listing.remainingQuantity}" value="1" inputmode="numeric" required />
        </label>

        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-lg bg-slate-800 p-3">
            <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.bc8b44bf82c7"))}</p>
            <p id="auction-buy-total" class="font-bold text-lg text-amber-300 mt-1"></p>
          </div>
          <div class="rounded-lg bg-slate-800 p-3">
            <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.73977acb55da"))}</p>
            <p id="auction-buy-balance" class="font-bold text-lg mt-1"></p>
          </div>
        </div>

        <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.f8b907262a8e", {v14:(Number(listing.unitPrice).toLocaleString(getGameLocale()))}))}</p>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" class="btn-secondary w-full" onclick="auctionCloseBuyModal()">${escapeHtml(gameT("play.cancelar"))}</button>
          <button id="auction-buy-submit" type="submit" class="btn-primary w-full">${escapeHtml(gameT("rest.3dcfe02ab2b7"))}</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  const quantityInput = document.getElementById("auction-buy-quantity");
  quantityInput.addEventListener("input", auctionUpdateBuyModalSummary);
  auctionUpdateBuyModalSummary();
  quantityInput.focus();
}

function auctionUpdateBuyModalSummary() {
  const modal = document.getElementById("auction-buy-modal");
  const quantityInput = document.getElementById("auction-buy-quantity");
  if (!modal || !quantityInput) return;

  const quantity = Number(quantityInput.value);
  const maxQuantity = Number(modal.dataset.maxQuantity);
  const unitPrice = Number(modal.dataset.unitPrice);
  const balance = Number(modal.dataset.balance);
  const isValid = Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity
    && (modal.dataset.listingType !== "EQUIPMENT" || quantity === 1);
  const total = isValid ? quantity * unitPrice : 0;
  const remainingBalance = balance - total;
  const totalElement = document.getElementById("auction-buy-total");
  const balanceElement = document.getElementById("auction-buy-balance");
  const submitButton = document.getElementById("auction-buy-submit");

  totalElement.textContent = gameT("rest.030abd1ae229", {v0:(total.toLocaleString(getGameLocale()))});
  balanceElement.textContent = gameT("rest.030abd1ae229", {v0:(remainingBalance.toLocaleString(getGameLocale()))});
  balanceElement.className = `font-bold text-lg mt-1 ${remainingBalance < 0 ? "text-red-300" : "text-emerald-300"}`;
  submitButton.disabled = !isValid || remainingBalance < 0;
}

function auctionCloseBuyModal() {
  document.getElementById("auction-buy-modal")?.remove();
}

async function auctionConfirmBuy(event) {
  event.preventDefault();
  const modal = document.getElementById("auction-buy-modal");
  const quantityInput = document.getElementById("auction-buy-quantity");
  const submitButton = document.getElementById("auction-buy-submit");
  if (!modal || !quantityInput || !submitButton) return;

  const quantity = Number(quantityInput.value);
  const maxQuantity = Number(modal.dataset.maxQuantity);
  const unitPrice = Number(modal.dataset.unitPrice);
  const balance = Number(modal.dataset.balance);
  const total = quantity * unitPrice;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > maxQuantity || total > balance
      || (modal.dataset.listingType === "EQUIPMENT" && quantity !== 1)) {
    showToast(gameT("rest.ab0d33916e58"), "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = gameT("play.comprando");
  try {
    const result = await apiPost(`/auction/listings/${modal.dataset.listingId}/buy`, { quantity });
    auctionCloseBuyModal();
    showToast(result.message || gameT("rest.60492617f7e0"));
    auctionState.dashboard = await apiGet("/players/me/dashboard");
    auctionRenderBits();
    await auctionRenderMarket();
  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = gameT("rest.3dcfe02ab2b7");
    showToast(error.message, "error");
  }
}

async function auctionRenderMine() {
  const data = await apiGet("/auction/my-listings", { page: auctionState.page, size: auctionState.pageSize });
  const cards = (data.content || []).map(listing => `
    <div class="card flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
      <div>
        <p class="font-bold">${escapeHtml(gameContentField(listing, "itemName"))}</p>
        ${auctionEquipmentDetails(listing.equipment)}
        <p class="text-xs text-slate-400">${escapeHtml(gameT("rest.194bab6d7601", {v2:(listing.remainingQuantity),v3:(listing.quantity),v4:(Number(listing.unitPrice).toLocaleString(getGameLocale()))}))}</p>
        <p class="text-xs text-slate-400">${escapeHtml(gameT("rest.18e413aa375b", {v5:(listing.durationHours || "—"),v6:(auctionFeeRateLabelFromBps(listing.sellerFeeRateBps))}))}</p>
        <p class="text-xs text-slate-500">${escapeHtml(gameT("rest.dcb5b0f41c55", {v7:(auctionStatusLabel(listing.status)),v8:(new Date(listing.expiresAt).toLocaleString(getGameLocale()))}))}</p>
      </div>
      ${listing.status === "ACTIVE" && listing.remainingQuantity > 0
        ? `<button class="btn-secondary text-sm" onclick="auctionOpenCancelModalFromPayload('${auctionEncodedPayload({
            id: listing.id,
            itemName: listing.itemName,
            itemCode: listing.itemCode,
            rarity: listing.rarity || gameT("play.comum"),
            category: listing.category || "",
            icon: listing.icon || "",
            remainingQuantity: listing.remainingQuantity,
            quantity: listing.quantity,
            unitPrice: listing.unitPrice,
            durationHours: listing.durationHours,
            expiresAt: listing.expiresAt,
            listingType: listing.listingType,
            equipment: listing.equipment
          })}')">${escapeHtml(gameT("rest.223d3254f324"))}</button>`
        : `<span class="text-xs text-slate-500">${escapeHtml(gameT("rest.a533aac8db72"))}</span>`}
    </div>
  `).join("");
  document.getElementById("auction-content").innerHTML = `
    <div class="card"><h3 class="font-bold">${escapeHtml(gameT("rest.eefab93f8077"))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.51deb9d99744"))}</p></div>
    ${cards || `<div class="card text-center text-slate-400">${escapeHtml(gameT("rest.a6a7da4d175e"))}</div>`}
    ${auctionPagination(data, "auctionRenderMine")}
  `;
}

function auctionOpenCancelModalFromPayload(encodedPayload) {
  try {
    auctionOpenCancelModal(JSON.parse(decodeURIComponent(encodedPayload)));
  } catch (error) {
    showToast(gameT("rest.091866ed7337"), "error");
  }
}

function auctionOpenCancelModal(listing) {
  const existing = document.getElementById("auction-cancel-modal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "auction-cancel-modal";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70";
  overlay.dataset.listingId = listing.id;
  overlay.addEventListener("click", event => {
    if (event.target === overlay) auctionCloseCancelModal();
  });
  overlay.innerHTML = `
    <div class="bg-slate-900 border border-amber-900 rounded-xl max-w-md w-full p-5 shadow-2xl">
      <div class="flex items-start justify-between gap-3 mb-4">
        <div>
          <p class="text-xs uppercase tracking-wide text-amber-400">${escapeHtml(gameT("rest.eefab93f8077"))}</p>
          <h3 class="font-bold text-lg text-white">${escapeHtml(gameT("rest.6a75068e1c0e"))}</h3>
        </div>
        <button class="text-slate-400 text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="auctionCloseCancelModal()">${escapeHtml("×")}</button>
      </div>

      <div class="flex items-center gap-3 rounded-xl bg-slate-800/80 p-3 mb-4">
        <div class="w-14 h-14 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">${auctionIconMarkup(listing)}</div>
        <div class="min-w-0">
          <p class="font-bold text-white break-words">${escapeHtml(gameContentField(listing, "itemName"))}</p>
          <p class="text-xs text-slate-400 truncate">${escapeHtml(auctionRarityLabel(listing.rarity))}</p>
          <p class="text-xs text-slate-500 mt-1">${escapeHtml(gameT("rest.d0878f232bd6", {v6:(Number(listing.unitPrice).toLocaleString(getGameLocale()))}))}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 mb-4">
        <div class="rounded-lg bg-slate-800 p-3">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.8176324f151f"))}</p>
          <p class="font-bold text-lg text-emerald-300 mt-1">${Number(listing.remainingQuantity).toLocaleString(getGameLocale())}</p>
        </div>
        <div class="rounded-lg bg-slate-800 p-3">
          <p class="text-[10px] uppercase tracking-wide text-slate-500">${escapeHtml(gameT("rest.aca88dda8728"))}</p>
          <p class="font-bold text-lg text-amber-300 mt-1">${escapeHtml("100 Bits")}</p>
        </div>
      </div>

      <p class="text-xs text-slate-400 mb-4">${escapeHtml(gameT("rest.ad5d7c0884cf"))}</p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" class="btn-secondary w-full" onclick="auctionCloseCancelModal()">${escapeHtml(gameT("common.back"))}</button>
        <button id="auction-cancel-submit" type="button" class="btn-primary w-full" onclick="auctionConfirmCancel()">${escapeHtml(gameT("rest.644a16f4f07c"))}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function auctionCloseCancelModal() {
  document.getElementById("auction-cancel-modal")?.remove();
}

async function auctionConfirmCancel() {
  const modal = document.getElementById("auction-cancel-modal");
  const submitButton = document.getElementById("auction-cancel-submit");
  if (!modal || !submitButton) return;

  submitButton.disabled = true;
  submitButton.textContent = gameT("rest.7769b2e6e9a9");
  try {
    await apiPost(`/auction/listings/${modal.dataset.listingId}/cancel`, {});
    auctionCloseCancelModal();
    showToast(gameT("rest.903f3c71676b"));
    await auctionRenderMine();
  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = gameT("rest.644a16f4f07c");
    showToast(error.message, "error");
  }
}

async function auctionRenderHistory() {
  const transactions = await apiGet("/auction/history", { page: auctionState.page, size: auctionState.pageSize });
  const rows = (transactions || []).map(transaction => `
    <div class="card flex items-center justify-between gap-3">
      <div>
        <p class="font-bold">${escapeHtml(gameContentField(transaction, "itemName"))}</p>
        ${auctionEquipmentDetails(transaction.equipment)}
        <p class="text-xs text-slate-400">${escapeHtml(gameT("rest.9e1e503e012b", {v2:(transaction.direction === "BUY" ? gameT("rest.e1fa565895ef") : gameT("rest.928ceab09c23")),v3:(transaction.quantity),v4:(new Date(transaction.createdAt).toLocaleString(getGameLocale()))}))}</p>
        <p class="text-xs text-slate-500 mt-1">${transaction.direction === "BUY" ? gameT("rest.bdaecb2c58d4") : gameT("rest.958239c13d09")}: ${escapeHtml(transaction.direction === "BUY" ? transaction.sellerUsername : transaction.buyerUsername)}</p>
      </div>
      <div class="text-right text-xs">
        <p class="${transaction.direction === "BUY" ? "text-red-300" : "text-emerald-300"}">${escapeHtml(gameT("rest.1873743c8c84", {v8:(transaction.direction === "BUY" ? "-" : "+"),v9:(Number(transaction.direction === "BUY" ? transaction.grossAmount : transaction.sellerNetAmount).toLocaleString(getGameLocale()))}))}</p>
        <p class="text-slate-500">${escapeHtml(gameT("rest.e21f32d25c7a", {v10:(Number(transaction.fee).toLocaleString(getGameLocale()))}))}</p>
      </div>
    </div>
  `).join("");
  document.getElementById("auction-content").innerHTML = `
    <div class="card"><h3 class="font-bold">${escapeHtml(gameT("rest.bea29e92ac2b"))}</h3><p class="text-xs text-slate-400 mt-1">${escapeHtml(gameT("rest.53b5fe74c10d"))}</p></div>
    ${rows || `<div class="card text-center text-slate-400">${escapeHtml(gameT("rest.6fede5b511d8"))}</div>`}
  `;
}

function auctionApplyFilters() {
  auctionState.search = document.getElementById("auction-search")?.value || "";
  auctionState.category = document.getElementById("auction-category")?.value || "";
  auctionState.rarity = document.getElementById("auction-rarity")?.value || "";
  auctionState.page = 0;
  auctionRenderMarket().catch(error => showToast(error.message, "error"));
}

function auctionPagination(data, renderer) {
  if (!data || (data.totalPages || 0) <= 1) return "";
  const previous = data.page > 0 ? `<button class="btn-secondary text-xs" onclick="auctionState.page--; ${renderer}()">${escapeHtml(gameT("play.anterior"))}</button>` : "";
  const next = data.page + 1 < data.totalPages ? `<button class="btn-secondary text-xs" onclick="auctionState.page++; ${renderer}()">${escapeHtml(gameT("play.proxima"))}</button>` : "";
  return `<div class="flex justify-between items-center text-xs text-slate-400">${previous}<span>${escapeHtml(gameT("rest.918fe7547ecf", {v1:((data.page || 0) + 1),v2:(data.totalPages)}))}</span>${next}</div>`;
}
