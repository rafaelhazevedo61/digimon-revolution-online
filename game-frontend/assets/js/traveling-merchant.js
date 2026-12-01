let merchantPageGeneration = 0;

async function renderTravelingMerchantPage() {
  showBottomNav("more");
  const generation = ++merchantPageGeneration;
  document.getElementById("app").innerHTML = `<section class="page-container merchant-page" id="merchant-page">
    <header class="merchant-header"><div><p class="merchant-eyebrow">Caravana digital</p><h2>Comerciante Itinerante</h2><p>Ofertas especiais por Bits. O estoque é individual por conta.</p></div><button type="button" class="btn-secondary" data-merchant-refresh>Atualizar</button></header>
    <div data-merchant-content aria-live="polite"></div></section>`;
  const root = document.getElementById("merchant-page"), content = root.querySelector("[data-merchant-content]");
  const live = () => root.isConnected && generation === merchantPageGeneration;
  let data, busy = false, timer, serverOffset = 0;
  const pending = new Map(); // Mesma identidade ao repetir após erro de rede ou resposta ambígua.
  const label = {BABY:"Baby",BABY_II:"Baby II",ROOKIE:"Rookie",CHAMPION:"Champion",ULTIMATE:"Ultimate",MEGA:"Mega"};
  const money = n => Number(n).toLocaleString("pt-BR");
  const groups = {BASIC:"Essenciais",PROGRESSION:"Progressão",SPECIAL:"Oferta especial"};
  const tick = () => {
    if (!live()) { clearInterval(timer); return; }
    const seconds = Math.max(0, Math.ceil((new Date(data.endsAt).getTime() - Date.now() - serverOffset) / 1000));
    const el = root.querySelector("[data-merchant-countdown]");
    if (el) el.textContent = seconds ? `${String(Math.floor(seconds/3600)).padStart(2,"0")}:${String(Math.floor(seconds/60)%60).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}` : "Estoque renovado — atualize as ofertas";
    if (!seconds) { root.querySelectorAll("[data-merchant-buy]").forEach(b=>b.disabled=true); clearInterval(timer); }
  };
  const paint = () => {
    content.innerHTML = `<div class="merchant-banner"><div><span>Seu saldo</span><strong>${money(data.bits)} Bits</strong></div><div><span>Próxima renovação · São Paulo</span><strong data-merchant-countdown></strong><small>${escapeHtml(new Date(data.endsAt).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}))} · a cada ${Number(data.rotationHours)}h</small></div></div>
      <p class="merchant-note">Todos veem as mesmas ofertas. Cada conta tem seu próprio limite, renovado junto com o estoque. Um mesmo item pode reaparecer na próxima visita.</p>
      <div class="merchant-grid">${data.offers.map(o=>`<article class="merchant-offer ${o.group==="SPECIAL"?"is-special":""}"><div class="merchant-offer-heading"><span>${escapeHtml(groups[o.group]||"Oferta")}</span><span>${escapeHtml(({COMMON:"Comum",RARE:"Raro",EPIC:"Épico",LEGENDARY:"Lendário"})[o.rarity]||o.rarity)}</span></div><div class="merchant-item-icon" aria-hidden="true">${o.itemCode.startsWith("CHEST_")?"▣":o.itemCode.includes("CORE")?"◆":o.itemCode.includes("INCUBATOR")?"◉":"✦"}</div><h3>${escapeHtml(o.name)}</h3><p class="merchant-description">${escapeHtml(o.description||"Item entregue diretamente ao seu inventário.")}</p><div class="merchant-offer-meta"><strong>${money(o.priceBits)} Bits <small>/ unidade</small></strong><span>${Number(o.remaining)}/${Number(o.limit)} disponíveis</span></div><p class="merchant-requirement">${o.unlocked?"✓ Requisito atendido":"Requer um Digimon "+escapeHtml(label[o.requiredStage]||o.requiredStage)+" ou superior"}</p><div class="merchant-actions"><label>Quantidade<input type="number" min="1" max="${Math.max(1,Math.min(o.remaining,Math.floor(data.bits/o.priceBits)))}" value="1" data-merchant-quantity="${Number(o.id)}" ${!o.unlocked||!o.remaining?"disabled":""}></label><button type="button" class="btn-primary" data-merchant-buy="${Number(o.id)}" ${!o.unlocked||!o.remaining||data.bits<o.priceBits?"disabled":""}>${!o.remaining?"Esgotado":!o.unlocked?"Bloqueado":data.bits<o.priceBits?"Sem Bits":"Comprar"}</button></div></article>`).join("")}</div>${renderMerchantPool(data.pool || [])}<p class="merchant-note" data-merchant-message role="status"></p>`;
    root.querySelectorAll("[data-merchant-buy]").forEach(button=>button.onclick=()=>buy(Number(button.dataset.merchantBuy)));
    clearInterval(timer);tick();timer=setInterval(tick,1000);
  };
  const load = async () => {
    if (busy) return;
    busy=true;root.querySelector("[data-merchant-refresh]").disabled=true;
    content.innerHTML='<p class="merchant-empty" role="status">O comerciante está preparando as ofertas…</p>';
    try { const next=await apiGet("/traveling-merchant");if(!live())return;data=next;serverOffset=new Date(data.serverTime).getTime()-Date.now();paint(); }
    catch (_) { if(live()){content.innerHTML='<div class="merchant-empty"><p>Não foi possível carregar o comerciante.</p><button type="button" class="btn-secondary" data-merchant-retry>Tentar novamente</button></div>';root.querySelector("[data-merchant-retry]").onclick=load;} }
    finally {busy=false;if(live())root.querySelector("[data-merchant-refresh]").disabled=false;}
  };
  const buy = async id => {
    if(busy||!live())return;
    const offer=data.offers.find(o=>o.id===id),quantity=Number(root.querySelector(`[data-merchant-quantity="${id}"]`).value);
    const message=root.querySelector("[data-merchant-message]");
    if(!offer||!Number.isInteger(quantity)||quantity<1||quantity>offer.remaining||quantity*offer.priceBits>data.bits){message.textContent="Confira a quantidade, o estoque e seu saldo.";return;}
    const key=`${data.rotationId}:${id}:${quantity}`;
    if(!pending.has(key))pending.set(key,crypto.randomUUID());
    const request={requestId:pending.get(key),rotationId:data.rotationId,offerId:id,quantity};
    busy=true;root.querySelectorAll("button").forEach(b=>b.disabled=true);
    try {
      const result=await apiPost("/traveling-merchant/buy",request);
      pending.delete(key);if(!live())return;
      busy=false;await load();
      if(live()&&root.querySelector("[data-merchant-message]"))root.querySelector("[data-merchant-message]").textContent=`Compra concluída: ${result.quantity} × ${result.itemName} por ${money(result.totalBits)} Bits.`;
    } catch (error) {
      if(live()){paint();const input=root.querySelector(`[data-merchant-quantity="${id}"]`);if(input)input.value=String(quantity);root.querySelector("[data-merchant-refresh]").disabled=false;root.querySelector("[data-merchant-message]").textContent=error.message||"Não foi possível concluir. Atualize ou tente novamente.";}
    } finally {busy=false;}
  };
  root.querySelector("[data-merchant-refresh]").onclick=load;
  await load();
}

function renderMerchantPool(items) {
  const groups = {BASIC:"Essenciais",PROGRESSION:"Progressão",SPECIAL:"Especial"};
  const stages = {BABY:"Baby",BABY_II:"Baby II",ROOKIE:"Rookie",CHAMPION:"Champion",ULTIMATE:"Ultimate",MEGA:"Mega"};
  const rarities = {COMMON:"Comum",RARE:"Raro",EPIC:"Épico",LEGENDARY:"Lendário"};
  return `<details class="merchant-pool"><summary>Possíveis ofertas <span>(${items.length} ${items.length === 1 ? "item" : "itens"})</span></summary>
    <p class="merchant-note">Catálogo ativo para os próximos sorteios. Apenas as seis ofertas acima estão à venda agora. Os itens podem reaparecer; mudanças no catálogo não alteram o estoque atual.</p>
    ${items.length ? Object.entries(groups).map(([group,label]) => {
      const entries = items.filter(item => item.group === group);
      return entries.length ? `<section class="merchant-pool-group"><h3>${label}</h3><ul class="merchant-pool-grid">${entries.map(item => `<li><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(rarities[item.rarity] || item.rarity)} · Requer ${escapeHtml(stages[item.requiredStage] || item.requiredStage)}</span><p>${escapeHtml(item.description || "Item do catálogo do comerciante.")}</p>${item.unlocked ? '' : '<small>Estágio ainda não atingido</small>'}</li>`).join("")}</ul></section>` : '';
    }).join("") : '<p class="merchant-note">Nenhum item ativo no catálogo no momento.</p>'}
  </details>`;
}
