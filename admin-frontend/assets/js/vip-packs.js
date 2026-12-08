async function renderAdminVipPacksPage() {
  setPageHeader('Packs VIP', 'Catálogo, pagamento manual e entrega de packs');
  const app=document.getElementById('app');
  app.innerHTML=`<div class="vip-admin"><div class="card"><strong>Loja com aprovação manual</strong><p>Visibilidade e aceitação de pedidos são independentes. Configure uma URL HTTPS do QR Code real e habilite pedidos após conferir o destinatário e o valor. A aprovação entrega os baús uma única vez.</p></div><p data-vp-status role="status"></p><div class="vip-admin-layout"><section><div class="card vip-admin-toolbar"><h3>Ofertas cadastradas</h3><button type="button" class="btn-secondary" data-vp-refresh>Atualizar</button></div><div data-vp-list></div></section><section class="card vip-admin-editor"><h3 data-vp-title>Novo pack</h3><form data-vp-form>
  <label>Código interno<input class="input" name="code" maxlength="60" pattern="[A-Z][A-Z0-9_]{2,59}" required placeholder="VIP_PACK_EXEMPLO"></label>
  <label>Baú<select class="input" name="chestCode" required></select></label>
  <label>Quantidade de baús<input class="input" name="quantity" type="number" min="1" max="999" value="100" required></label>
  <label>Preço em reais (vazio = a definir)<input class="input" name="price" inputmode="decimal" placeholder="Ex.: 19,90" autocomplete="off"></label>
  <label>Limite de pedidos por conta (vazio = sem limite)<input class="input" name="purchaseLimit" type="number" min="1" max="1000000"></label>
  <label>Ordem de exibição<input class="input" name="sortOrder" type="number" min="0" max="10000" value="10" required></label>
  <label><input name="active" type="checkbox" checked> Visível para jogadores</label>
  <label>Imagem do QR Code real (URL HTTPS)<input class="input" name="qrImageUrl" type="url" maxlength="1000" placeholder="https://seu-site/imagens/qr-pack.png"></label>
  <label><input name="ordersEnabled" type="checkbox"> Aceitar pedidos com pagamento manual</label>
  <p>Ao habilitar, confirmo que conferi o QR Code real, o destinatário e o preço. O limite por conta inclui pedidos abertos e entregues; cancelados liberam o limite.</p>
  <p data-vp-editor-status role="status" aria-live="polite"></p><div class="vip-admin-actions"><button type="submit" class="btn-primary">Salvar</button><button type="button" class="btn-secondary" data-vp-new>Limpar / novo</button></div></form></section></div></div>`;
  const root=app.querySelector('.vip-admin'),form=root.querySelector('form'),status=root.querySelector('[data-vp-status]'),editorStatus=root.querySelector('[data-vp-editor-status]');let rows=[],editing=null,busy=false;
  const live=()=>root.isConnected,field=n=>form.elements.namedItem(n),money=c=>c==null?'A definir':new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(c/100);
  const setStatus=(message,error=false)=>{status.textContent=message;editorStatus.textContent=message;editorStatus.setAttribute('role',error?'alert':'status');};
  const lock=value=>{busy=value;root.querySelectorAll('button,input,select').forEach(n=>n.disabled=value);};
  function paint(){root.querySelector('[data-vp-list]').innerHTML=rows.length?`<div class="table-wrapper"><table class="table"><thead><tr><th>Pack</th><th>Preço</th><th>Limite por conta</th><th>Status</th><th>Ações</th></tr></thead><tbody>${rows.map(row=>`<tr><td><strong>${Number(row.quantity)} × ${escapeHtml(row.chestName)}</strong><small>${escapeHtml(row.code)}</small></td><td>${money(row.priceInCents)}</td><td>${row.purchaseLimit==null?'Sem limite definido':Number(row.purchaseLimit)}</td><td>${row.active?(row.ordersEnabled?'Visível · Pedidos habilitados':'Visível · Demonstração'):'Oculto'}</td><td><div class="vip-admin-actions"><button class="btn-secondary btn-sm" type="button" data-vp-edit="${escapeHtml(row.code)}">Editar</button><button class="btn-secondary btn-sm" type="button" data-vp-toggle="${escapeHtml(row.code)}">${row.active?'Desativar':'Ativar'}</button></div></td></tr>`).join('')}</tbody></table></div>`:'<p class="card">Nenhum pack cadastrado.</p>';
    root.querySelectorAll('[data-vp-edit]').forEach(b=>b.onclick=()=>edit(rows.find(r=>r.code===b.dataset.vpEdit)));
    root.querySelectorAll('[data-vp-toggle]').forEach(b=>b.onclick=async()=>{if(busy)return;const row=rows.find(r=>r.code===b.dataset.vpToggle);await save({code:row.code,chestCode:row.chestCode,quantity:row.quantity,priceInCents:row.priceInCents,purchaseLimit:row.purchaseLimit,sortOrder:row.sortOrder,active:!row.active,ordersEnabled:!row.active&&row.ordersEnabled,qrImageUrl:row.qrImageUrl,version:row.version},true);});
  }
  function edit(row){setStatus('');editing=row;field('code').readOnly=!!row;field('code').value=row?.code||'';field('chestCode').value=row?.chestCode||field('chestCode').options[0]?.value||'';field('quantity').value=row?.quantity||100;field('price').value=row?.priceInCents==null?'':(row.priceInCents/100).toFixed(2).replace('.',',');field('purchaseLimit').value=row?.purchaseLimit??'';field('sortOrder').value=row?.sortOrder??10;field('active').checked=row?.active??true;field('ordersEnabled').checked=row?.ordersEnabled??false;field('qrImageUrl').value=row?.qrImageUrl||'';root.querySelector('[data-vp-title]').textContent=row?'Editar pack':'Novo pack';}
  async function reload(){rows=await apiGet('/admin/vip-packs');if(live())paint();}
  async function save(payload,isUpdate){
    lock(true);setStatus('Salvando…');
    try{
      validateVipPackCheckout(payload);
      const saved=isUpdate?await apiPut('/admin/vip-packs/'+encodeURIComponent(payload.code),payload):await apiPost('/admin/vip-packs',payload);
      if(!live())return;
      // Keep the new version for a retry if the confirmation read fails.
      if(saved?.code===payload.code&&Number.isInteger(saved.version))editing=saved;
      await reload();if(!live())return;
      const confirmed=rows.find(row=>row.code===payload.code);
      if(!confirmed||typeof confirmed.ordersEnabled!=='boolean'||confirmed.ordersEnabled!==payload.ordersEnabled||(confirmed.qrImageUrl||null)!==(payload.qrImageUrl||null))throw Error('O servidor não confirmou a configuração de pedidos salva. Atualize o backend e confira a resposta de /admin/vip-packs. A edição foi preservada.');
      edit(confirmed);
      setStatus(confirmed.ordersEnabled?'Catálogo atualizado. Pedidos habilitados para esta oferta.':'Catálogo atualizado. Demonstração: pedidos desabilitados para esta oferta.');
    }catch(error){if(live())setStatus(error.message,true);}finally{if(live())lock(false);}
  }
  form.onsubmit=async event=>{event.preventDefault();if(busy)return;try{const price=vipPackPriceInCents(field('price').value);await save({code:field('code').value.trim(),chestCode:field('chestCode').value,quantity:Number(field('quantity').value),priceInCents:price,purchaseLimit:field('purchaseLimit').value===''?null:Number(field('purchaseLimit').value),sortOrder:Number(field('sortOrder').value),active:field('active').checked,ordersEnabled:field('ordersEnabled').checked,qrImageUrl:field('qrImageUrl').value.trim()||null,version:editing?.version??null},!!editing);}catch(error){setStatus(error.message,true);}};
  field('ordersEnabled').onchange=()=>{if(field('ordersEnabled').checked&&!field('qrImageUrl').value.trim())setStatus('Para aceitar pedidos, informe a URL HTTPS do QR Code real antes de salvar.',true);};
  root.querySelector('[data-vp-new]').onclick=()=>edit(null);root.querySelector('[data-vp-refresh]').onclick=async()=>{if(busy)return;lock(true);try{const selectedCode=editing?.code;await reload();if(live()){edit(rows.find(row=>row.code===selectedCode)||null);setStatus('Catálogo atualizado.');}}catch(error){if(live())setStatus(error.message,true);}finally{if(live())lock(false);}};
  if(typeof renderAdminVipOrders==='function'){const panel=document.createElement('section');panel.className='card';app.appendChild(panel);renderAdminVipOrders(panel);}
  lock(true);try{const chests=await apiGet('/admin/vip-packs/chests');if(!live())return;field('chestCode').innerHTML=chests.map(c=>`<option value="${escapeHtml(c.code)}">${escapeHtml(c.name)} · ${escapeHtml(c.code)}</option>`).join('');await reload();}catch(error){if(live())status.textContent=error.message;}finally{if(live())lock(false);}
}
function vipPackPriceInCents(value){const text=value.trim();if(!text)return null;if(!/^\d{1,7}([,.]\d{1,2})?$/.test(text))throw Error('Informe um preço válido, como 19,90, sem separador de milhar.');const [whole,fraction='']=text.replace(',','.').split('.');const cents=Number(whole)*100+Number(fraction.padEnd(2,'0'));if(cents<1||cents>100000000)throw Error('O preço deve estar entre R$ 0,01 e R$ 1.000.000,00.');return cents;}

function validateVipPackCheckout(payload){
  const url=payload.qrImageUrl;
  if(payload.ordersEnabled&&(!payload.active||payload.priceInCents==null||!url))throw Error('Para aceitar pedidos, mantenha a oferta visível, defina o preço e informe a URL HTTPS do QR Code real.');
  if(url){let valid=false;try{const parsed=new URL(url);valid=url.length<=1000&&parsed.protocol==='https:'&&!!parsed.hostname&&!parsed.username&&!parsed.password&&!parsed.hash;}catch{}if(!valid)throw Error('Informe uma URL HTTPS válida para a imagem do QR Code real, sem credenciais ou fragmento.');}
}
