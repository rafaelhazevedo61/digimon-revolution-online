function vipOrderMoney(cents){return cents==null?gameT('vipPacks.priceTbd'):new Intl.NumberFormat(getGameLocale(),{style:'currency',currency:'BRL'}).format(cents/100);}
function vipOrderSummary(order){return `${Number(order.quantity)} × ${gameItemName(order.chestCode,order.chestName)} · ${vipOrderMoney(order.priceInCents)}`;}
function vipOrderDialog(title){
 const previous=document.activeElement,dialog=document.createElement('dialog');dialog.className='vip-pack-dialog';
 dialog.setAttribute('aria-label',title);dialog.innerHTML=`<div class="vip-pack-preview-content"><header><h3>${escapeHtml(title)}</h3><button type="button" data-order-close aria-label="${escapeAttr(gameT('play.fechar'))}">×</button></header><div data-order-body></div><p data-order-message role="status"></p></div>`;
 dialog.querySelector('[data-order-close]').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{dialog.remove();if(previous?.isConnected)previous.focus();});document.body.appendChild(dialog);dialog.showModal();return dialog;
}
function vipOrderError(error){return typeof gameServerText==='function'?gameServerText(error.message):error.message;}
async function refreshVipOrders(){const panel=document.getElementById('vip-orders-panel');if(panel)await renderVipOrders(panel);}
function beginVipOrder(pack){
 if(document.querySelector('[data-create-vip-order]'))return;
 const dialog=vipOrderDialog(gameT('vipOrders.createTitle')),body=dialog.querySelector('[data-order-body]'),message=dialog.querySelector('[data-order-message]');
 const key='dro-vip-order-request:'+getPlayerId()+':'+pack.code;
 // Reuse the same key and agreed price after an interrupted response, even after navigation.
 let request;try{request=JSON.parse(sessionStorage.getItem(key));}catch{};
 if(!request||request.packCode!==pack.code||request.expectedPriceInCents!==pack.priceInCents||request.expectedVersion!==pack.version){request={requestId:crypto.randomUUID(),packCode:pack.code,expectedPriceInCents:pack.priceInCents,expectedVersion:pack.version};try{sessionStorage.setItem(key,JSON.stringify(request));}catch{}}
 body.innerHTML=`<p class="vip-order-summary">${escapeHtml(vipOrderSummary(pack))}</p><p>${escapeHtml(gameT('vipOrders.createNote'))}</p><button type="button" class="btn-primary" data-create-vip-order>${escapeHtml(gameT('vipOrders.create'))}</button>`;
 const button=body.querySelector('button');button.onclick=async()=>{button.disabled=true;message.textContent=gameT('vipOrders.loading');try{const order=await apiPost('/players/me/vip/orders',request);try{sessionStorage.removeItem(key);}catch{}if(!dialog.isConnected)return;dialog.close();showVipOrderPayment(order);await refreshVipOrders();}catch(error){if(dialog.isConnected){message.textContent=vipOrderError(error);button.disabled=false;}}};
}
function showVipOrderPayment(order){
 const dialog=vipOrderDialog(gameT('vipOrders.payment')),body=dialog.querySelector('[data-order-body]');
 if(order.status!=='WAITING_PAYMENT'){body.textContent=vipOrderSummary(order)+' · '+gameT('vipOrders.status.'+order.status);return;}
 body.innerHTML=`<p class="vip-order-summary">${escapeHtml(vipOrderSummary(order))}</p><p class="vip-order-id">${escapeHtml(gameT('vipOrders.orderId'))}: ${escapeHtml(order.id)}</p><p>${escapeHtml(gameT('vipOrders.paymentNote'))}</p><img class="vip-order-qr" alt="${escapeAttr(gameT('vipOrders.payment'))}" width="240" height="240"><p data-qr-error role="status"></p><button type="button" class="btn-primary" data-payment-done>${escapeHtml(gameT('vipOrders.paid'))}</button>`;
 const image=body.querySelector('img');
 image.onerror=()=>{image.hidden=true;body.querySelector('[data-qr-error]').textContent=gameT('vipOrders.qrError');};
 // Only accept the HTTPS URL captured in the server-side order snapshot.
 try{const url=new URL(order.qrImageUrl);if(url.protocol!=='https:'||url.username||url.password)throw Error();image.src=url.href;}catch{image.onerror();}
 const done=body.querySelector('[data-payment-done]');done.hidden=order.status!=='WAITING_PAYMENT';
 done.onclick=()=>confirmVipOrderAction(order,'payment-submitted',()=>{dialog.close();refreshVipOrders();});
}
function confirmVipOrderAction(order,action,after){
 const paid=action==='payment-submitted',dialog=vipOrderDialog(gameT(paid?'vipOrders.paid':'vipOrders.cancel')),body=dialog.querySelector('[data-order-body]'),message=dialog.querySelector('[data-order-message]');
 body.innerHTML=`<p>${escapeHtml(vipOrderSummary(order))}</p><p>${escapeHtml(gameT(paid?'vipOrders.paidConfirm':'vipOrders.cancelConfirm'))}</p><button type="button" class="btn-primary">${escapeHtml(gameT('vipOrders.confirm'))}</button>`;
 const button=body.querySelector('button');button.onclick=async()=>{button.disabled=true;try{await apiPost('/players/me/vip/orders/'+encodeURIComponent(order.id)+'/'+action);if(!dialog.isConnected)return;dialog.close();if(after)after();else await refreshVipOrders();}catch(error){if(dialog.isConnected){message.textContent=vipOrderError(error);button.disabled=false;}}};
}
async function renderVipOrders(panel,page=0){
 const generation=(panel.vipOrderGeneration||0)+1;panel.vipOrderGeneration=generation;
 panel.innerHTML=`<header class="vip-orders-header"><h3>${escapeHtml(gameT('vipOrders.title'))}</h3><button type="button" class="btn-secondary" data-orders-refresh>${escapeHtml(gameT('vipOrders.refresh'))}</button></header><div data-orders-list aria-live="polite">${escapeHtml(gameT('vipOrders.loading'))}</div>`;
 panel.querySelector('[data-orders-refresh]').onclick=()=>renderVipOrders(panel);
 const list=panel.querySelector('[data-orders-list]');
 try{
  const data=await apiGet('/players/me/vip/orders?page='+page);if(!panel.isConnected||panel.vipOrderGeneration!==generation)return;
  list.innerHTML=data.orders.length?data.orders.map(order=>`<article class="vip-order-card"><div class="vip-orders-header"><strong>${escapeHtml(vipOrderSummary(order))}</strong><span class="vip-order-status" data-status="${escapeAttr(order.status)}">${escapeHtml(gameT('vipOrders.status.'+order.status))}</span></div><p class="vip-order-id">${escapeHtml(gameT('vipOrders.orderId'))}: ${escapeHtml(order.id)}</p><p>${escapeHtml(new Date(order.createdAt).toLocaleString(getGameLocale()))}</p>${order.cancellationReason?`<p>${escapeHtml(gameServerText(order.cancellationReason))}</p>`:''}<div class="vip-order-actions">${order.status==='WAITING_PAYMENT'?`<button type="button" class="btn-primary" data-order-qr="${escapeAttr(order.id)}">${escapeHtml(gameT('vipPacks.showQr'))}</button><button type="button" class="btn-secondary" data-order-paid="${escapeAttr(order.id)}">${escapeHtml(gameT('vipOrders.paid'))}</button><button type="button" class="btn-secondary" data-order-cancel="${escapeAttr(order.id)}">${escapeHtml(gameT('vipOrders.cancel'))}</button>`:''}</div>${order.status==='UNDER_REVIEW'?`<p>${escapeHtml(gameT('vipOrders.reviewNote'))}</p>`:''}</article>`).join(''):`<p>${escapeHtml(gameT('vipOrders.empty'))}</p>`;
  for(const [selector,handler]of [['[data-order-qr]',showVipOrderPayment],['[data-order-paid]',o=>confirmVipOrderAction(o,'payment-submitted')],['[data-order-cancel]',o=>confirmVipOrderAction(o,'cancel')]])list.querySelectorAll(selector).forEach(button=>button.onclick=()=>handler(data.orders.find(order=>order.id===button.getAttribute(selector.slice(1,-1)))));
  const nav=document.createElement('nav');nav.className='vip-order-actions';nav.setAttribute('aria-label',gameT('vipOrders.pages'));
  for(const [label,enabled,next]of [['previous',page>0,page-1],['next',data.hasMore,page+1]]){const button=document.createElement('button');button.type='button';button.className='btn-secondary';button.textContent=gameT('vipOrders.'+label);button.disabled=!enabled;button.onclick=()=>renderVipOrders(panel,next);nav.appendChild(button);}list.appendChild(nav);
 }catch(error){if(panel.isConnected&&panel.vipOrderGeneration===generation)list.textContent=gameT('vipOrders.loadError');}
}
