const CACHE_NAME = "dro-cache-v125";
const STATIC_ASSETS = [
  "/assets/js/skills.js",
  "/assets/css/skills.css",
  "/assets/js/traveling-merchant.js",
  "/assets/css/traveling-merchant.css",
  "/",
  "/index.html",
  "/assets/css/game.css",
  "/assets/css/starter-eggs.css",
  "/assets/js/config.js",
  "/assets/js/i18n-messages.js",
  "/assets/js/i18n.js",
  "/assets/js/i18n-content-messages.js",
  "/assets/js/i18n-content.js",
  "/assets/css/i18n.css",
  "/assets/js/api.js",
  "/assets/js/router.js",
  "/assets/js/tutorial.js",
  "/assets/js/trainer-guide.js",
  "/assets/css/trainer-guide.css",
  "/assets/js/ranking.js",
  "/assets/js/trainer-ranking.js",
  "/assets/css/trainer-ranking.css",
  "/assets/js/ui.js",
  "/assets/js/auth.js",
  "/assets/js/account-email.js",
  "/assets/js/starter.js",
  "/assets/js/dashboard.js",
  "/assets/js/storage.js",
  "/assets/js/evolution.js",
  "/assets/js/more.js",
  "/assets/js/incubation.js",
  "/assets/js/missions.js",
  "/assets/js/mission-teams.js",
  "/assets/js/clan.js",
  "/assets/js/world-boss.js",
  "/assets/js/settings.js",
  "/assets/js/vip.js",
  "/assets/js/vip-packs.js",
  "/assets/js/vip-orders.js",
  "/assets/js/achievements.js",
  "/assets/js/tower.js",
  "/assets/js/expeditions.js",
  "/assets/js/activity-history.js",
  "/assets/css/activity-history.css",
  "/assets/css/expeditions.css",
  "/assets/css/tower.css",
  "/assets/css/achievements.css",
  "/assets/js/collection.js",
  "/assets/js/equipment-collection.js",
  "/assets/css/equipment-collection.css",
  "/assets/img/world-boss-apocalymon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // API calls and cross-origin: network only (don't cache)
  if (url.origin !== self.location.origin || url.pathname.startsWith("/assets") === false) {
    return;
  }

  // Static assets: network first, cache fallback (ensures fresh code)
  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      }
      return response;
    }).catch(() => caches.match(event.request))
  );
});
