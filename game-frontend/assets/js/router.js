const routes = {
  "account-email": renderAccountEmailPage,
  language: renderLanguagePage,
  skills: renderSkillsPage,
  "traveling-merchant": renderTravelingMerchantPage,
  login: renderLoginPage,
  starter: renderStarterPage,
  dashboard: renderDashboardPage,
  "activity-calendar": renderActivityCalendarPage,
  missions: renderMissionsPage,
  "mission-area": renderMissionAreaPage,
  "mission-teams": renderMissionTeamsPage,
  "digimon-select": renderDigimonSelectPage,
  shop: renderShopPage,
  forge: renderForgePage,
  "auction-house": renderAuctionHousePage,
  mail: renderMailPage,
  inventory: renderInventoryPage,
  evolution: renderEvolutionPage,
  rebirth: renderRebirthPage,
  ranking: renderRankingPage,
  incubation: renderIncubationPage,
  pokedex: renderPokedexPage,
  bosses: renderBossesPage,
  "boss-history": renderBossHistoryPage,
  arena: renderArenaPage,
  "arena-ranking": (p) => renderRankingPage({ ...p, tab: "arena" }),
  "arena-history": renderArenaHistoryPage,
  "arena-shop": renderArenaShopPage,
  storage: renderStoragePage,
  collection: renderCollectionPage,
  "equipment-collection": renderEquipmentCollectionPage,
  clans: renderClansPage,
  "clan-ranking": (p) => renderRankingPage({ ...p, tab: "clans" }),
  "world-boss": renderWorldBossPage,
  more: renderMorePage,
  "trainer-guide": renderTrainerGuidePage,
  vip: renderVipPage,
  achievements: renderAchievementsPage,
  tower: renderTowerPage,
  expeditions: renderExpeditionsPage,
  "activity-history": renderActivityHistoryPage,
  settings: renderSettingsPage
};

function invalidateRouteCache(route) {
  if (route === "mission-teams" && typeof missionTeamContextPromise !== "undefined") {
    missionTeamContextPromise = null;
  }
}

function navigateTo(route, params = {}) {
  if (!["login","account-email"].includes(route) && !isLoggedIn()) {
    route = "login";
    params = {};
  }

  const query = new URLSearchParams(params).toString();
  const targetHash = query ? `${route}?${query}` : route;
  const currentHash = window.location.hash.replace("#", "");

  window._routeParams = params;

  if (currentHash !== targetHash) {
    window.location.hash = targetHash;
    return;
  }

  invalidateRouteCache(route);
  const renderer = routes[route] || routes.dashboard;
  renderer(params);
}

async function refreshCurrentPage() {
  const rawHash = window.location.hash.replace("#", "");
  const [route, queryString] = rawHash.split("?");
  const params = Object.fromEntries(new URLSearchParams(queryString || ""));
  invalidateRouteCache(route);
  const renderer = routes[route] || routes.dashboard;
  window._routeParams = params;
  await renderer(params);
}

function setupRouter() {
  if(isLoggedIn())syncGameLanguagePreference();
  const rawHash = window.location.hash.replace("#", "");

  if (!rawHash) {
    navigateTo(isLoggedIn() ? "dashboard" : "login");
    return;
  }

  const [route, queryString] = rawHash.split("?");

  const params = Object.fromEntries(
    new URLSearchParams(queryString || "")
  );

  window._routeParams = params;

  if (!["login","account-email"].includes(route) && !isLoggedIn()) {
    navigateTo("login");
    return;
  }

  invalidateRouteCache(route);
  const renderer = routes[route] || routes.dashboard;
  renderer(params);
}

function updateNavActive(route) {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");

    if (btn.dataset.route === route) {
      btn.classList.add("active");
    }
  });
}
