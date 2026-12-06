function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

const PLAYER_SHORTCUT_STORAGE_KEY = "dro_player_shortcut_routes_v1";
const PLAYER_SHORTCUT_DEFAULTS = ["dashboard", "missions", "inventory", "shop"];
const PLAYER_SHORTCUT_MOBILE_LIMIT = 4;
const PLAYER_SHORTCUT_DESKTOP_LIMIT = 8;
let playerShortcutRoutes = null;
let playerShortcutPreferenceLoading = false;
let playerShortcutResizeBound = false;

const PLAYER_SHORTCUT_CATALOG = [
  { route: "dashboard", get label(){return gameT("rest.70f8bb9a8a53");}, icon: "🏠" },
  { route: "activity-calendar", get label(){return gameT("shortcut.activity-calendar");}, image: "assets/img/calendario-atividades.webp" },
  { route: "missions", get label(){return gameT("play.missoes");}, image: "assets/img/missoes.webp" },
  { route: "mission-teams", get label(){return gameT("shortcut.mission-teams");}, icon: "◈" },
  { route: "shop", get label(){return gameT("play.loja");}, image: "assets/img/loja.webp" },
  { route: "forge", get label(){return gameT("shortcut.forge");}, icon: "🔨" },
  { route: "auction-house", get label(){return gameT("shortcut.auction-house");}, icon: "🔨" },
  { route: "mail", get label(){return gameT("play.correio");}, icon: "✉️" },
  { route: "inventory", get label(){return gameT("play.mochila");}, image: "assets/img/mochila.webp", imageClass: "nav-backpack" },
  { route: "evolution", get label(){return "Digimon";}, icon: "🧬" },
  { route: "rebirth", get label(){return gameT("shortcut.rebirth");}, icon: "↻" },
  { route: "incubation", get label(){return gameT("play.incubacao");}, image: "assets/img/incubacao.webp" },
  { route: "pokedex", get label(){return gameT("shortcut.pokedex");}, image: "assets/img/bibliotecadigimon.webp" },
  { route: "bosses", get label(){return gameT("shortcut.bosses");}, image: "assets/img/batalhadochefe.webp" },
  { route: "arena", get label(){return "Arena";}, image: "assets/img/arena.webp" },
  { route: "ranking", get label(){return gameT("rest.3937bb62377e");}, image: "assets/img/ranking.webp" },
  { route: "storage", get label(){return gameT("play.armazem");}, image: "assets/img/armazemdigimon.webp" },
  { route: "collection", get label(){return gameT("shortcut.collection");}, icon: "📚" },
  { route: "clans", get label(){return gameT("shortcut.clans");}, image: "assets/img/cla.webp" },
  { route: "world-boss", get label(){return gameT("shortcut.world-boss");}, image: "assets/img/chefe-mundial.webp" }
];

function getPlayerShortcutCatalog() {
  return PLAYER_SHORTCUT_CATALOG.map(item => ({ ...item, label:typeof gameT==="function"?gameT("shortcut."+item.route,{},item.label):item.label }));
}

function normalizePlayerShortcutRoutes(routes) {
  const allowed = new Set(PLAYER_SHORTCUT_CATALOG.map(item => item.route));
  return [...new Set((Array.isArray(routes) ? routes : []).filter(route => allowed.has(route)))].slice(0, PLAYER_SHORTCUT_DESKTOP_LIMIT);
}

function isShortcutMobileViewport() {
  return window.matchMedia ? window.matchMedia("(max-width: 640px)").matches : window.innerWidth <= 640;
}

function renderShortcutBar(activeRoute) {
  const nav = document.getElementById("bottom-nav");
  if (!nav) return;
  const routes = normalizePlayerShortcutRoutes(playerShortcutRoutes || PLAYER_SHORTCUT_DEFAULTS);
  const visibleRoutes = routes.slice(0, isShortcutMobileViewport() ? PLAYER_SHORTCUT_MOBILE_LIMIT : PLAYER_SHORTCUT_DESKTOP_LIMIT);
  const items = visibleRoutes.map(route => PLAYER_SHORTCUT_CATALOG.find(item => item.route === route)).filter(Boolean);
  items.push({ route: "more", label: gameT("shortcut.more"), icon: "⋯", required: true });
  nav.innerHTML = `<div class="bottom-nav-inner">${items.map(shortcutNavItem).join("")}</div>`;
  nav.classList.remove("hidden");
  nav.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.route === activeRoute));
  if (!playerShortcutResizeBound) {
    window.addEventListener("resize", () => renderShortcutBar(window.location.hash.replace("#", "").split("?")[0] || "dashboard"));
    playerShortcutResizeBound = true;
  }
}

function shortcutNavItem(item) {
  const icon = item.image
    ? `<img class="nav-icon nav-image ${item.imageClass || ""}" src="${escapeAttr(item.image)}" alt="" />`
    : `<span class="nav-icon">${item.icon || "•"}</span>`;
  return `<button class="nav-btn" data-route="${escapeAttr(item.route)}" onclick="navigateTo('${escapeAttr(item.route)}')">${icon}<span data-i18n="shortcut.${escapeAttr(item.route)}" data-i18n-fallback="${escapeAttr(item.label)}">${escapeHtml(typeof gameT==="function"?gameT("shortcut."+item.route,{},item.label):item.label)}</span></button>`;
}

async function loadPlayerShortcutPreference() {
  if (playerShortcutRoutes !== null) return playerShortcutRoutes;
  if (playerShortcutPreferenceLoading) return PLAYER_SHORTCUT_DEFAULTS;
  playerShortcutPreferenceLoading = true;
  try {
    const stored = localStorage.getItem(PLAYER_SHORTCUT_STORAGE_KEY);
    if (stored === null) {
      playerShortcutRoutes = [...PLAYER_SHORTCUT_DEFAULTS];
    } else {
      const parsed = JSON.parse(stored);
      playerShortcutRoutes = Array.isArray(parsed)
        ? normalizePlayerShortcutRoutes(parsed)
        : [...PLAYER_SHORTCUT_DEFAULTS];
    }
  } catch (_) {
    // O localStorage pode estar indisponível ou conter dados inválidos.
    playerShortcutRoutes = [...PLAYER_SHORTCUT_DEFAULTS];
  } finally {
    playerShortcutPreferenceLoading = false;
  }
  renderShortcutBar(window.location.hash.replace("#", "").split("?")[0] || "dashboard");
  return playerShortcutRoutes;
}

async function savePlayerShortcutPreference(routes) {
  const normalized = normalizePlayerShortcutRoutes(routes);
  try {
    localStorage.setItem(PLAYER_SHORTCUT_STORAGE_KEY, JSON.stringify(normalized));
  } catch (_) {
    throw new Error(gameT("rest.4b16124617ef"));
  }
  playerShortcutRoutes = normalized;
  try {
    renderShortcutBar(window.location.hash.replace("#", "").split("?")[0] || "dashboard");
  } catch (error) {
    // A preferência já foi persistida. Um erro visual da barra não deve
    // fazer o editor informar que o salvamento falhou.
    console.warn("Preferência de atalhos salva, mas a barra não foi atualizada visualmente.", error);
  }
  return playerShortcutRoutes;
}

function showBottomNav(activeRoute) {
  const nav = document.getElementById("bottom-nav");
  if (!nav) return;
  renderShortcutBar(activeRoute);
  if (playerShortcutRoutes === null && !playerShortcutPreferenceLoading) loadPlayerShortcutPreference();
}

function localizeGameMessage(message) {
  const translations = {
    "The world boss has already been defeated today": gameT("rest.9ce7b7cc11ea")
  };
  return translations[String(message || "")] || message;
}

function renderChestIcon(sizeClass = "w-10 h-10") {
  return `<img src="assets/img/baus.webp" alt="${escapeAttr(gameT("play.bau"))}" class="${sizeClass} object-contain shrink-0" />`;
}

let playerPaginationEnabled = true;

async function loadPlayerPaginationPreference() {
  try {
    const preference = await apiGet("/players/me/preferences/pagination");
    playerPaginationEnabled = preference?.paginationEnabled !== false;
  } catch (_) {
    playerPaginationEnabled = true;
  }
  return playerPaginationEnabled;
}

async function savePlayerPaginationPreference(enabled) {
  const preference = await apiPut("/players/me/preferences/pagination", { paginationEnabled: Boolean(enabled) });
  playerPaginationEnabled = preference?.paginationEnabled !== false;
  return playerPaginationEnabled;
}

function showToast(message, type = "success") {
  message = gameServerText(localizeGameMessage(message));
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const colors = {
    success: "bg-green-900 border-green-700 text-green-200",
    error: "bg-red-900 border-red-700 text-red-200",
    info: "bg-cyan-900 border-cyan-700 text-cyan-200"
  };

  const toast = document.createElement("div");
  toast.className = `toast fixed top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg border text-sm z-50 ${colors[type] || colors.info} animate-fade-in`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("animate-fade-out");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Visual replacement for window.confirm().
 * Usage: if (!(await showConfirm("Tem certeza?"))) return;
 * Optional second argument overrides title/button labels/danger style:
 * showConfirm("Dissolver o clã?", { title: "Dissolver Clã", confirmText: "Dissolver", danger: true })
 */
function showNewlyUnlockedContent(content) {
  const missions = Array.isArray(content && content.missions) ? content.missions : [];
  const areas = Array.isArray(content && content.areas) ? content.areas : [];
  if (missions.length === 0 && areas.length === 0) return;

  const existing = document.getElementById("newly-unlocked-content-modal");
  if (existing) existing.remove();
  const areaNames = { NATIVE_FOREST: gameT("play.floresta.nativa"), GEAR_SAVANNA: gameT("play.savana.gear"), FACTORIAL_TOWN: gameT("play.cidade.fatorial"), FREEZELAND: gameT("play.terra.congelada"), SERVER_DESERT: gameT("play.deserto.server"), INFINITY_MOUNTAIN: gameT("play.montanha.infinita") };
  const areaLabel = area => areaNames[String(area || "")] || String(area || gameT("rest.b47e92e6f093"));
  const stageLabel = stage => typeof formatStage === "function" ? formatStage(stage) : String(stage || gameT("rest.94d1bf086ef4"));
  const missionRows = missions.map(m => `<div class="rounded-lg border border-cyan-800 bg-cyan-950/40 px-3 py-2"><p class="font-semibold text-cyan-100">${escapeHtml(gameContentField(m, "name") || m.id)}</p><p class="text-xs text-cyan-300 mt-1">${escapeHtml(gameT("rest.0d2517ffc124", {v1:(areaLabel(m.area)),v2:(Number(m.requiredLevel) || 0)}))}</p></div>`).join("");
  const areaRows = areas.map(a => `<div class="rounded-lg border border-purple-800 bg-purple-950/40 px-3 py-2"><p class="font-semibold text-purple-100">${escapeHtml(areaLabel(a.area))}</p><p class="text-xs text-purple-300 mt-1">${escapeHtml(gameT("rest.dfc9d388f183", {v1:(stageLabel(a.requiredStage))}))}</p></div>`).join("");
  const overlay = document.createElement("div");
  overlay.id = "newly-unlocked-content-modal";
  overlay.className = "fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `<div class="card w-full max-w-lg max-h-[88vh] overflow-y-auto" onclick="event.stopPropagation()"><div class="flex items-start justify-between gap-4 mb-5"><div><p class="text-xs uppercase tracking-wider text-emerald-400 font-bold">${escapeHtml(gameT("rest.64595a1e4e45"))}</p><h3 class="text-xl font-bold mt-1">${escapeHtml(gameT("rest.f8a02782e86f"))}</h3><p class="text-sm text-slate-400 mt-1">${escapeHtml(gameT("rest.eea10cc3e28e"))}</p></div><button class="text-slate-400 hover:text-white text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('newly-unlocked-content-modal')?.remove()">${escapeHtml("×")}</button></div>${areas.length ? `<h4 class="text-sm font-bold text-purple-300 mb-2">${escapeHtml(gameT("rest.3d0b05e42c6d"))}</h4><div class="space-y-2 mb-5">${areaRows}</div>` : ""}${missions.length ? `<h4 class="text-sm font-bold text-cyan-300 mb-2">${escapeHtml(gameT("rest.185a01672ece"))}</h4><div class="space-y-2">${missionRows}</div>` : ""}<button class="btn-primary w-full mt-5" onclick="document.getElementById('newly-unlocked-content-modal')?.remove()">${escapeHtml(gameT("play.continuar"))}</button></div>`;
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function showConfirm(message, options = {}) {
  const {
    title = gameT("play.confirmation"),
    confirmText = gameT("play.confirmar"),
    cancelText = gameT("play.cancelar"),
    danger = false
  } = options;

  return new Promise(resolve => {
    const existing = document.getElementById("confirm-modal-overlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "confirm-modal-overlay";
    overlay.className = "shop-modal-overlay";
    overlay.style.zIndex = "60";

    const close = result => {
      overlay.remove();
      resolve(result);
    };

    overlay.addEventListener("click", event => {
      if (event.target === overlay) close(false);
    });

    overlay.innerHTML = `
      <div class="shop-modal">
        <p class="font-bold text-base mb-2">${escapeHtml(title)}</p>
        <p class="text-sm text-slate-300 mb-5">${escapeHtml(message)}</p>
        <div class="flex gap-2">
          <button class="btn-secondary flex-1" data-action="cancel">${escapeHtml(cancelText)}</button>
          <button class="${danger ? "btn-red" : "btn-primary"} flex-1" data-action="confirm">${escapeHtml(confirmText)}</button>
        </div>
      </div>
    `;

    overlay.querySelector('[data-action="cancel"]').addEventListener("click", () => close(false));
    overlay.querySelector('[data-action="confirm"]').addEventListener("click", () => close(true));

    document.body.appendChild(overlay);
  });
}

function formatRarity(rarity) {
  const normalized = String(rarity || "COMMON").toUpperCase();
  return {
    COMMON: gameT("play.comum"),
    RARE: gameT("play.rara"),
    EPIC: gameT("play.epica"),
    LEGENDARY: gameT("play.lendaria")
  }[normalized] || rarity || gameT("play.comum");
}

function formatDigimonType(type) {
  const normalized = String(type || "UNKNOWN").toUpperCase();
  return {
    STARTER: gameT("rest.438226dccf6d"),
    BASIC: gameT("rest.aa2c96dacf00"),
    WATER: gameT("rest.de9b1be49dae"),
    FIRE: gameT("rest.78baebfcb4b5"),
    EARTH: gameT("rest.a074430f352b"),
    WIND: gameT("rest.142b5758f344"),
    UNKNOWN: gameT("rest.bc7819b34ff8")
  }[normalized] || type || gameT("play.desconhecido");
}

function formatAttribute(attribute) {
  const normalized = String(attribute || "UNKNOWN").toUpperCase();
  return {
    DATA: "Data",
    NONE: gameT("rest.6eef6648406c"),
    VACCINE: "Vaccine",
    VIRUS: "Virus",
    UNKNOWN: gameT("rest.bc7819b34ff8")
  }[normalized] || attribute || gameT("play.desconhecido");
}

function formatElement(element) {
  const normalized = String(element || "NEUTRAL").toUpperCase();
  return {
    EARTH: gameT("play.terra"),
    FIRE: gameT("play.fogo"),
    ICE: gameT("play.gelo"),
    LIGHT: gameT("play.luz"),
    NEUTRAL: gameT("play.neutro"),
    PITCH_BLACK: gameT("play.negro"),
    STEEL: gameT("play.metal"),
    THUNDER: gameT("play.trovao"),
    WATER: gameT("play.agua"),
    WIND: gameT("play.vento"),
    WOOD: gameT("play.madeira"),
    DARK: gameT("play.sombrio")
  }[normalized] || element || gameT("play.neutro");
}


function digimonStageEmoji(stage) {
  const map = { BABY: "🥒", BABY_II: "🐣", ROOKIE: "🐉", CHAMPION: "⚔️", ULTIMATE: "🔥", MEGA: "👑" };
  return map[String(stage || "").toUpperCase()] || "🐉";
}

function renderDigimonVisual(imageUrl, stage, sizeClass = "w-14 h-14", emojiClass = "text-4xl") {
  const emoji = digimonStageEmoji(stage);
  if (!imageUrl) {
    return `<div class="${sizeClass} flex items-center justify-center ${emojiClass}">${emoji}</div>`;
  }
  return `
    <div class="${sizeClass} shrink-0 rounded-xl overflow-hidden bg-slate-900/60 flex items-center justify-center">
      <img src="${escapeAttr(imageUrl)}" alt="${escapeAttr("Digimon")}" class="w-full h-full object-contain" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
      <span class="w-full h-full items-center justify-center ${emojiClass}" style="display:none">${emoji}</span>
    </div>
  `;
}

function renderRarityDieIndicator(digimon) {
  if (!digimon?.rarityChangedByDie) return "";
  const original = digimon.originalRarityBeforeDie ? formatRarity(digimon.originalRarityBeforeDie) : gameT("rest.7b2b259d0549");
  const date = digimon.rarityChangedByDieAt ? new Date(digimon.rarityChangedByDieAt).toLocaleDateString(getGameLocale()) : gameT("rest.c6267472375e");
  return `<span class="rarity-die-indicator" title="${escapeAttr(gameT("rest.bbeef1772a05", {v0:(original),v1:(date)}))}" aria-label="${escapeAttr(gameT("rest.077d65ae969e"))}">🎲</span>`;
}

function renderRarityDieDetails(digimon) {
  if (!digimon?.rarityChangedByDie) return "";
  const original = digimon.originalRarityBeforeDie ? formatRarity(digimon.originalRarityBeforeDie) : gameT("rest.fbfd1f7bfa9f");
  const date = digimon.rarityChangedByDieAt ? new Date(digimon.rarityChangedByDieAt).toLocaleString(getGameLocale()) : gameT("rest.fbfd1f7bfa9f");
  return `<div class="rarity-die-details mt-3" role="note"><p class="font-semibold text-amber-200">${escapeHtml(gameT("rest.7a214cee0e07"))}</p><p class="mt-1">${escapeHtml(gameT("rest.4447613c5d7d"))} <strong>${escapeHtml(original)}</strong></p><p>${escapeHtml(gameT("rest.753108372c3e"))} <strong>${escapeHtml(date)}</strong></p><p class="mt-1 text-slate-400">${escapeHtml(gameT("rest.d64d80e2e662"))}</p></div>`;
}

function rarityDieIndicator(digimon) {
  return renderRarityDieIndicator(digimon);
}
