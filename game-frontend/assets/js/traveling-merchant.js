let merchantPageGeneration = 0;

async function renderTravelingMerchantPage() {
  showBottomNav("more");
  const generation = ++merchantPageGeneration;
  document.getElementById("app").innerHTML = `<section class="page-container merchant-page" id="merchant-page">
    <header class="merchant-header"><div><p class="merchant-eyebrow">${escapeHtml(gameT("rest.2aa9d6c5e0ae"))}</p><h2>${escapeHtml(gameT("nav.traveling-merchant"))}</h2><p>${escapeHtml(gameT("rest.f02e35c8a726"))}</p></div><button type="button" class="btn-secondary" data-merchant-refresh>${escapeHtml(gameT("rest.7ed81fa447b9"))}</button></header>
    <div data-merchant-content aria-live="polite"></div></section>`;
  const root = document.getElementById("merchant-page"), content = root.querySelector("[data-merchant-content]");
  const live = () => root.isConnected && generation === merchantPageGeneration;
  let data, busy = false, timer, serverOffset = 0;
  const pending = new Map(); // Mesma identidade ao repetir após erro de rede ou resposta ambígua.
  const money = n => Number(n).toLocaleString(getGameLocale());
  const groups = {BASIC:gameT("rest.bacbf855464a"),PROGRESSION:gameT("play.progressao"),SPECIAL:gameT("rest.2d07c4766af3")};
  const tick = () => {
    if (!live()) { clearInterval(timer); return; }
    const seconds = Math.max(0, Math.ceil((new Date(data.endsAt).getTime() - Date.now() - serverOffset) / 1000));
    const el = root.querySelector("[data-merchant-countdown]");
    if (el) el.textContent = seconds ? `${String(Math.floor(seconds/3600)).padStart(2,"0")}:${String(Math.floor(seconds/60)%60).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}` : gameT("rest.613d4877d3d6");
    if (!seconds) { root.querySelectorAll("[data-merchant-buy]").forEach(b=>b.disabled=true); clearInterval(timer); }
  };
  const paint = () => {
    content.innerHTML = `<div class="merchant-banner"><div><span>${escapeHtml(gameT("rest.af39ed0dc19d"))}</span><strong>${escapeHtml(gameT("rest.e762a2113c9b", {v1:(money(data.bits))}))}</strong></div><div><span>${escapeHtml(gameT("rest.d4d601e92def"))}</span><strong data-merchant-countdown></strong><small>${escapeHtml(gameT("rest.bb32a99b7bb8", {v3:(new Date(data.endsAt).toLocaleString(getGameLocale(),{timeZone:"America/Sao_Paulo"})),v4:(Number(data.rotationHours))}))}</small></div></div>
      <p class="merchant-note">${escapeHtml(gameT("rest.e35f208f2ceb"))}</p>
      <div class="merchant-grid">${data.offers.map(o=>`<article class="merchant-offer ${o.group==="SPECIAL"?"is-special":""}"><div class="merchant-offer-heading"><span>${escapeHtml(groups[gameContentField(o, "group")]||gameT("rest.70285d8abad1"))}</span><span>${escapeHtml(({COMMON:gameT("play.comum"),RARE:gameT("rest.851816ac3d82"),EPIC:gameT("rest.7bc392ffc038"),LEGENDARY:gameT("rest.52178e827bb4")})[o.rarity]||o.rarity)}</span></div><div class="merchant-item-icon" aria-hidden="true">${o.itemCode.startsWith("CHEST_")?"▣":o.itemCode.includes("CORE")?"◆":o.itemCode.includes("INCUBATOR")?"◉":"✦"}</div><h3>${escapeHtml(gameContentField(o, "name"))}</h3><p class="merchant-description">${escapeHtml(gameContentField(o, "description")||gameT("rest.9c91798cfc2c"))}</p><div class="merchant-offer-meta"><strong>${escapeHtml(gameT("rest.efa6c77fe90a", {v6:(money(o.priceBits))}))} <small>${escapeHtml(gameT("rest.320236f36d0e"))}</small></strong><span>${escapeHtml(gameT("rest.590e03e2eb0a", {v7:(Number(o.remaining)),v8:(Number(o.limit))}))}</span></div><div class="merchant-actions"><label>${escapeHtml(gameT("play.quantidade"))}<input type="number" min="1" max="${Math.max(1,Math.min(o.remaining,Math.floor(data.bits/o.priceBits)))}" value="1" data-merchant-quantity="${Number(o.id)}" ${!o.remaining?"disabled":""}></label><button type="button" class="btn-primary" data-merchant-buy="${Number(o.id)}" ${!o.remaining||data.bits<o.priceBits?"disabled":""}>${!o.remaining?gameT("rest.083feca9ed34"):data.bits<o.priceBits?gameT("rest.e1af03e2a2d0"):gameT("play.comprar")}</button></div></article>`).join("")}</div>${renderMerchantPool(data.pool || [])}<p class="merchant-note" data-merchant-message role="status"></p>`;
    root.querySelectorAll("[data-merchant-buy]").forEach(button=>button.onclick=()=>buy(Number(button.dataset.merchantBuy)));
    clearInterval(timer);tick();timer=setInterval(tick,1000);
  };
  const load = async () => {
    if (busy) return;
    busy=true;root.querySelector("[data-merchant-refresh]").disabled=true;
    content.innerHTML=`<p class="merchant-empty" role="status">${escapeHtml(gameT("rest.19c1578f890b"))}</p>`;
    try { const next=await apiGet("/traveling-merchant");if(!live())return;data=next;serverOffset=new Date(data.serverTime).getTime()-Date.now();paint(); }
    catch (_) { if(live()){content.innerHTML=`<div class="merchant-empty"><p>${escapeHtml(gameT("rest.5c8206473219"))}</p><button type="button" class="btn-secondary" data-merchant-retry>${escapeHtml(gameT("cycle.tentar.novamente"))}</button></div>`;root.querySelector("[data-merchant-retry]").onclick=load;} }
    finally {busy=false;if(live())root.querySelector("[data-merchant-refresh]").disabled=false;}
  };
  const buy = async id => {
    if(busy||!live())return;
    const offer=data.offers.find(o=>o.id===id),quantity=Number(root.querySelector(`[data-merchant-quantity="${id}"]`).value);
    const message=root.querySelector("[data-merchant-message]");
    if(!offer||!Number.isInteger(quantity)||quantity<1||quantity>offer.remaining||quantity*offer.priceBits>data.bits){message.textContent=gameT("rest.a331b5d58d2a");return;}
    const key=`${data.rotationId}:${id}:${quantity}`;
    if(!pending.has(key))pending.set(key,crypto.randomUUID());
    const request={requestId:pending.get(key),rotationId:data.rotationId,offerId:id,quantity};
    busy=true;root.querySelectorAll("button").forEach(b=>b.disabled=true);
    try {
      const result=await apiPost("/traveling-merchant/buy",request);
      pending.delete(key);if(!live())return;
      busy=false;await load();
      if(live()&&root.querySelector("[data-merchant-message]"))root.querySelector("[data-merchant-message]").textContent=gameT("rest.0af948bd8e2e", {v0:(result.quantity),v1:(gameContentField(result, "itemName")),v2:(money(result.totalBits))});
    } catch (error) {
      if(live()){paint();const input=root.querySelector(`[data-merchant-quantity="${id}"]`);if(input)input.value=String(quantity);root.querySelector("[data-merchant-refresh]").disabled=false;root.querySelector("[data-merchant-message]").textContent=error.message||gameT("rest.2ab283941d69");}
    } finally {busy=false;}
  };
  root.querySelector("[data-merchant-refresh]").onclick=load;
  await load();
}

function renderMerchantPool(items) {
  const groups = {BASIC:gameT("rest.bacbf855464a"),PROGRESSION:gameT("play.progressao"),SPECIAL:gameT("rest.50603ecf324b")};
  const rarities = {COMMON:gameT("play.comum"),RARE:gameT("rest.851816ac3d82"),EPIC:gameT("rest.7bc392ffc038"),LEGENDARY:gameT("rest.52178e827bb4")};
  return `<details class="merchant-pool"><summary>${escapeHtml(gameT("rest.36baeaaecf6c"))} <span>(${items.length} ${gameT(items.length===1?"content.item":"content.items")})</span></summary>
    <p class="merchant-note">${escapeHtml(gameT("rest.be99e9163e86"))}</p>
    ${items.length ? Object.entries(groups).map(([group,label]) => {
      const entries = items.filter(item => item.group === group);
      return entries.length ? `<section class="merchant-pool-group"><h3>${label}</h3><ul class="merchant-pool-grid">${entries.map(item => `<li><strong>${escapeHtml(gameContentField(item, "name"))}</strong><span>${escapeHtml(rarities[item.rarity] || item.rarity)}</span><p>${escapeHtml(gameContentField(item, "description") || gameT("rest.fc5b03e01ee0"))}</p></li>`).join("")}</ul></section>` : '';
    }).join("") : `<p class="merchant-note">${escapeHtml(gameT("rest.51638e7fe696"))}</p>`}
  </details>`;
}
