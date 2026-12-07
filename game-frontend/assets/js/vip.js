async function renderVipPage() {
  const app = document.getElementById("app");
  showBottomNav("more");
  app.innerHTML = `
    <div class="page-container vip-page-container max-w-3xl mx-auto">
      <header class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 class="progression-page-title">${escapeHtml("VIP")}</h2>
        <button type="button" class="btn-secondary" onclick="navigateTo('more')">${escapeHtml(gameT("common.back"))}</button>
      </header>

      <div class="vip-tabs" role="tablist" aria-label="${escapeAttr(gameT('vipTabs.navigation'))}" data-i18n-aria="vipTabs.navigation">
        <button type="button" id="vip-tab-details" role="tab" aria-selected="true" aria-controls="vip-panel-details" tabindex="0" data-vip-tab="details" data-i18n="vipTabs.details">${escapeHtml(gameT('vipTabs.details'))}</button>
        <button type="button" id="vip-tab-subscription" role="tab" aria-selected="false" aria-controls="vip-panel-subscription" tabindex="-1" data-vip-tab="subscription" data-i18n="vipTabs.subscription">${escapeHtml(gameT('vipTabs.subscription'))}</button>
        <button type="button" id="vip-tab-store" role="tab" aria-selected="false" aria-controls="vip-panel-store" tabindex="-1" data-vip-tab="store" data-i18n="vipTabs.store">${escapeHtml(gameT('vipTabs.store'))}</button>
      </div>
      <div id="vip-panel-details" class="vip-tab-panel" role="tabpanel" aria-labelledby="vip-tab-details">
      <section class="card border-amber-500/30 bg-amber-950/20 mb-4">
        <h3 class="font-semibold text-amber-200">${escapeHtml(gameT("rest.d1805a12cc87"))}</h3>
        <p id="vip-status" class="text-sm text-slate-300 mt-2" aria-live="polite">${escapeHtml(gameT("rest.0307625c3d8c"))}</p>
      </section>

      <section class="card mb-4">
        <h3 class="font-semibold">${escapeHtml(gameT("play.carga.de.energia.total"))}</h3>
        <p class="text-sm text-slate-300 mt-2">${escapeHtml(gameT("rest.bfe6da224a9d"))}</p>
        <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("rest.21cf8a9f24a3"))}</p>
        <button id="vip-energy-claim" type="button" class="mt-3 rounded-xl px-5 py-2.5 text-sm font-semibold bg-amber-400 text-slate-950 enabled:hover:bg-amber-300 disabled:bg-slate-700 disabled:text-slate-300 disabled:cursor-not-allowed" disabled>${escapeHtml(gameT("rest.d9f958d854a5"))}</button>
        <p id="vip-energy-status" class="text-sm text-slate-300 mt-2" aria-live="polite"></p>
      </section>

      <h3 class="font-semibold mb-2">${escapeHtml(gameT("rest.1c0a74011468"))}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <section class="card">
          <h4 class="font-semibold">${escapeHtml(gameT("play.missoes"))}</h4>
          <p class="text-sm text-amber-200 mt-2">${escapeHtml(gameT("rest.72970e665109"))}</p>
          <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("rest.a21bdae76132"))}</p>
        </section>
        <section class="card">
          <h4 class="font-semibold">${escapeHtml(gameT("play.incubacao"))}</h4>
          <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("rest.d9d1ad706c3c"))}</p>
        </section>
        <section class="card">
          <h4 class="font-semibold">${escapeHtml(gameT("rest.a2d331c8f1cd"))}</h4>
          <p class="text-sm text-amber-200 mt-2">${escapeHtml(gameT("rest.473c57eacff2"))}</p>
        </section>
        <section class="card">
          <h4 class="font-semibold">${escapeHtml(gameT("rest.e1f9f01e3fb8"))}</h4>
          <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("rest.6b3d247a4a65"))}</p>
        </section>
      </div>

      </div>
      <div id="vip-panel-subscription" class="vip-tab-panel" role="tabpanel" aria-labelledby="vip-tab-subscription" hidden>
      <section class="card vip-store-plans">
        <h3 class="font-semibold">${escapeHtml(gameT("rest.ccf2fd0aaf90"))}</h3>
        <div id="vip-plans" class="vip-store-plan-grid grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3" aria-live="polite">${escapeHtml(gameT("rest.a6aa4b061cb1"))}</div>
        <p class="text-sm text-slate-400 mt-3">${escapeHtml(gameT("rest.8af48c5cfc86"))}</p>
      </section>
      </div>
      <div id="vip-panel-store" class="vip-tab-panel" role="tabpanel" aria-labelledby="vip-tab-store" hidden>
      <section class="vip-packs-section" aria-labelledby="vip-packs-title"><header class="vip-packs-header"><p class="vip-packs-eyebrow">VIP · DRO</p><h3 id="vip-packs-title">${escapeHtml(gameT('vipPacks.title'))}</h3><p class="vip-packs-subtitle">${escapeHtml(gameT('vipPacks.subtitle'))}</p></header><p class="vip-packs-notice">${escapeHtml(gameT('vipPacks.prototype'))}</p><div id="vip-pack-catalog" aria-live="polite"></div></section>
      </div>
    </div>`;

  const tabs=Array.from(app.querySelectorAll('[data-vip-tab]'));
  let packCatalogLoaded=false;
  function selectTab(selected,focus=false){
    tabs.forEach(tab=>{const active=tab===selected;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;});
    if(selected.dataset.vipTab==='store'&&!packCatalogLoaded){packCatalogLoaded=true;loadVipPackCatalog(document.getElementById("vip-pack-catalog"));}
    if(focus)selected.focus();
  }
  tabs.forEach((tab,index)=>{
    tab.onclick=()=>selectTab(tab);
    tab.onkeydown=event=>{let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();selectTab(tabs[next],true);};
  });
  const status = document.getElementById("vip-status");
  const claimButton = document.getElementById("vip-energy-claim");
  const claimStatus = document.getElementById("vip-energy-status");
  const endpoint = "/players/me/vip/energy-charge";

  function showStatus(data) {
    const expires = new Date(data.vipExpiresAt).toLocaleString(getGameLocale());
    status.textContent = data.vipActive ? gameT("rest.faaa373f7dbc", {v0:(expires)})
      : data.vipExpiresAt ? gameT("rest.a2eb1932db01", {v0:(expires)}) : gameT("rest.0a7158e4bc68");
    status.classList.toggle("text-emerald-300", data.vipActive);
    status.classList.toggle("font-semibold", data.vipActive);
    claimButton.disabled = !data.vipActive || data.claimedToday;
    claimButton.textContent = data.claimedToday ? gameT("rest.38b1fb27adc7")
      : gameT("rest.d9f958d854a5");
    claimStatus.textContent = data.vipActive || data.claimedToday ? "" : gameT("rest.21ddb6ffe4da");
  }

  claimButton.addEventListener("click", async () => {
    claimButton.disabled = true;
    try {
      const result = await apiPost(endpoint);
      if (!claimButton.isConnected) return;
      showStatus(result);
      claimStatus.textContent = gameT("rest.f40bf57f45b9");
    } catch (error) {
      if (!claimButton.isConnected) return;
      try {
        const current = await apiGet(endpoint);
        if (claimButton.isConnected) showStatus(current);
      } catch {
        if (claimButton.isConnected) claimButton.disabled = false;
      }
      if (claimButton.isConnected) claimStatus.textContent = error.message;
    }
  });

  const plansContainer = document.getElementById("vip-plans");
  apiGet("/players/me/vip/plans").then(plans => {
    if (!plansContainer.isConnected) return;
    const brl = new Intl.NumberFormat(getGameLocale(), { style: "currency", currency: "BRL" });
    // Substitua cada SVG pelo QR de pagamento real do respectivo plano.
    const paymentQrImages = {
      1: "assets/img/vip/qr-vip-1.svg",
      7: "assets/img/vip/qr-vip-7.svg",
      30: "assets/img/vip/qr-vip-30.svg",
    };
    plansContainer.innerHTML = plans.map(({ days, priceInCents }) => `
      <div class="rounded-xl border border-slate-700 p-3">
        <h4 class="text-sm font-semibold">${Number(days)} ${days === 1 ? gameT("rest.de1f0cfa183b") : "dias"}</h4>
        <p class="text-lg font-semibold text-amber-200 mt-1">${brl.format(priceInCents / 100)}</p>
        <figure class="mt-3 text-center">
          <img src="${paymentQrImages[days] || paymentQrImages[1]}"
            alt="${escapeAttr(gameT("rest.f65054300eb9", {v4:(Number(days))}))}"
            width="160" height="160" class="mx-auto rounded-lg bg-white"
            style="max-width:100%;height:auto" />
          <figcaption class="text-xs text-slate-400 mt-2">${escapeHtml(gameT("rest.64e2f269e67a"))}<br>${escapeHtml(gameT("rest.25274eb3b329"))}</figcaption>
        </figure>
      </div>`).join("");
  }).catch(() => {
    if (plansContainer.isConnected) plansContainer.textContent = gameT("rest.d33b0d6a87f3");
  });

  try {
    const data = await apiGet(endpoint);
    if (status.isConnected) showStatus(data);
  } catch {
    if (status.isConnected) status.textContent = gameT("rest.7fe93e9f5967");
  }
}
