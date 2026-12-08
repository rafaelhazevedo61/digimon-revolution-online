// Initial catalog prices also cover responses from an instance not yet migrated to V277.
function vipPackDisplayPrice(pack) {
  const initialCodes = ['VIP_PACK_DIGITAMA','VIP_PACK_INCUBATOR','VIP_PACK_ROOKIE','VIP_PACK_CHAMPION','VIP_PACK_ULTIMATE','VIP_PACK_MEGA'];
  return pack.priceInCents ?? (initialCodes.includes(pack.code) ? 990 : null);
}
async function loadVipPackCatalog(container) {
  if(typeof renderVipOrders==='function'){const panel=document.getElementById('vip-orders-panel');if(panel)renderVipOrders(panel);}
  container.innerHTML=`<p class="text-slate-400">${escapeHtml(gameT('vipPacks.loading'))}</p>`;
  try{
    const catalog=await apiGet('/players/me/vip/packs');if(!container.isConnected)return;
    const rows=Array.isArray(catalog.packs)?catalog.packs:[];
    container.innerHTML=rows.length?`<div class="vip-packs-grid">${rows.map(pack=>`<article class="vip-pack-card"><div class="vip-pack-top"><span class="vip-pack-icon" aria-hidden="true">${renderChestIcon('w-16 h-16')}</span></div><p class="vip-pack-quantity">${escapeHtml(gameT('vipPacks.quantity',{count:Number(pack.quantity)}))}</p><h4>${escapeHtml(gameItemName(pack.chestCode,pack.chestName))}</h4><p class="vip-pack-description">${escapeHtml(gameServerText(pack.chestDescription||''))}</p><div class="vip-pack-price">${escapeHtml(vipPackDisplayPrice(pack)==null?gameT('vipPacks.priceTbd'):new Intl.NumberFormat(getGameLocale(),{style:'currency',currency:'BRL'}).format(vipPackDisplayPrice(pack)/100))}</div>${pack.purchaseLimit==null?'':`<p class="vip-pack-limit">${escapeHtml(gameT('vipPacks.limit',{count:Number(pack.purchaseLimit)}))}</p>`}<button class="btn-secondary" type="button" data-vip-pack-preview="${escapeAttr(pack.code)}">${escapeHtml(gameT('vipPacks.preview'))}</button><button class="btn-primary" type="button" data-vip-pack-qr="${escapeAttr(pack.code)}">${escapeHtml(gameT('vipPacks.showQr'))}</button></article>`).join('')}</div>`:`<p class="text-slate-400">${escapeHtml(gameT('vipPacks.empty'))}</p>`;
    container.querySelectorAll('[data-vip-pack-qr]').forEach(button=>button.onclick=()=>{const pack=rows.find(row=>row.code===button.dataset.vipPackQr);if(pack){if(pack.ordersEnabled)beginVipOrder(pack);else showVipPaymentQr(gameItemName(pack.chestCode,pack.chestName),undefined,gameT('vipPacks.quantity',{count:Number(pack.quantity)})+' · '+vipOrderMoney(vipPackDisplayPrice(pack)));}});
    container.querySelectorAll('[data-vip-pack-preview]').forEach(button=>button.onclick=()=>showVipPackPreview(rows.find(row=>row.code===button.dataset.vipPackPreview)));
  }catch(error){if(!container.isConnected)return;container.textContent=gameT('vipPacks.loadError');const retry=document.createElement('button');retry.type='button';retry.className='btn-secondary mt-3';retry.textContent=gameT('vipPacks.retry');retry.onclick=()=>loadVipPackCatalog(container);container.appendChild(retry);}
}
function vipPackDropProbabilities(preview){
  const items=(preview.items||[]).filter(item=>Number(item.weight)>0);
  const weights=(preview.rarityWeights||[]).filter(row=>Number(row.weight)>0&&items.some(item=>item.rarity===row.rarity));
  const total=weights.reduce((sum,row)=>sum+Number(row.weight),0);
  return items.map(item=>{const rarity=weights.find(row=>row.rarity===item.rarity);const subtotal=items.filter(row=>row.rarity===item.rarity).reduce((sum,row)=>sum+Number(row.weight),0);return {...item,chance:total&&rarity&&subtotal?100*Number(rarity.weight)/total*Number(item.weight)/subtotal:0};});
}
async function showVipPackPreview(pack){
  if(!pack||document.getElementById('vip-pack-preview'))return;
  const previous=document.activeElement,dialog=document.createElement('dialog');dialog.id='vip-pack-preview';dialog.className='vip-pack-dialog';dialog.setAttribute('aria-labelledby','vip-pack-preview-title');
  dialog.innerHTML=`<div class="vip-pack-preview-content"><header><h3 id="vip-pack-preview-title">${escapeHtml(gameItemName(pack.chestCode,pack.chestName))}</h3><button type="button" aria-label="${escapeAttr(gameT('play.fechar'))}">×</button></header><p>${escapeHtml(gameT('vipPacks.openingNote',{count:Number(pack.quantity)}))}</p><div data-vip-pack-drops>${escapeHtml(gameT('vipPacks.loading'))}</div></div>`;
  dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{dialog.remove();if(previous?.isConnected)previous.focus();});document.body.appendChild(dialog);dialog.showModal();
  const body=dialog.querySelector('[data-vip-pack-drops]');
  try{
    const preview=await apiGet(`/loot/chests/${encodeURIComponent(pack.chestCode)}/preview`);if(!dialog.isConnected)return;
    const items=vipPackDropProbabilities(preview);if(!items.length||!items.some(item=>item.chance>0))throw Error('empty');
    const pct=new Intl.NumberFormat(getGameLocale(),{maximumFractionDigits:4});
    body.innerHTML=`<p class="vip-pack-draw-note">${escapeHtml(gameT('vipPacks.draws',{min:Number(preview.minItems),max:Number(preview.maxItems)}))}</p><p class="vip-pack-draw-note">${escapeHtml(gameT('vipPacks.chanceNote'))}</p><div class="vip-pack-loot-list">${items.map(item=>`<div class="vip-pack-loot-row"><div><strong>${escapeHtml(gameItemName(item.itemCode,item.itemName))}</strong><small>${escapeHtml(typeof formatRarity==='function'?formatRarity(item.rarity):item.rarity)} · ${Number(item.minQuantity)}–${Number(item.maxQuantity)}</small></div><span>${pct.format(item.chance)}%</span></div>`).join('')}</div>${typeof renderChestBonusDrops==='function'?renderChestBonusDrops(preview.bonusItems):''}`;
  }catch(error){if(dialog.isConnected)body.textContent=gameT('vipPacks.previewError');}
}

function showVipPaymentQr(title, image = 'assets/img/vip/qr-vip-1.svg', summary = '') {
  if(document.getElementById('vip-payment-qr'))return;
  const previous=document.activeElement,dialog=document.createElement('dialog');
  dialog.id='vip-payment-qr';dialog.className='vip-pack-dialog';dialog.setAttribute('aria-labelledby','vip-payment-qr-title');
  const allowed=['assets/img/vip/qr-vip-1.svg','assets/img/vip/qr-vip-7.svg','assets/img/vip/qr-vip-30.svg'];
  dialog.innerHTML=`<div class="vip-pack-preview-content"><header><h3 id="vip-payment-qr-title">${escapeHtml(title)}</h3><button type="button" aria-label="${escapeAttr(gameT('play.fechar'))}">×</button></header><p>${escapeHtml(summary)}</p><figure style="text-align:center"><img src="${allowed.includes(image)?image:allowed[0]}" alt="${escapeAttr(gameT('vipPacks.qrDemo'))}" width="220" height="220" style="max-width:100%;height:auto;background:white;border-radius:12px;margin:16px auto;display:block"><figcaption>${escapeHtml(gameT('vipPacks.qrDemo'))}</figcaption></figure></div>`;
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{dialog.remove();if(previous?.isConnected)previous.focus();});
  document.body.appendChild(dialog);dialog.showModal();
}
