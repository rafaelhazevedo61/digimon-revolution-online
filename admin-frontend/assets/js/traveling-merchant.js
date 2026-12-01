async function renderAdminMerchantPage() {
  setPageHeader("Comerciante Itinerante", "Gerencie o catálogo das próximas rotações");
  document.getElementById("app").innerHTML = `<div id="admin-merchant" class="admin-merchant">
    <div class="card admin-merchant-toolbar"><div><strong>Catálogo de ofertas</strong><p>Alterações valem na próxima rotação. O estoque atual e as compras realizadas são preservados.</p></div><button type="button" class="btn-secondary" data-am-refresh>Atualizar</button></div>
    <div data-am-status role="status" aria-live="polite"></div><div data-am-counts class="admin-merchant-counts"></div>
    <div class="admin-merchant-layout"><section><div class="card admin-merchant-filters"><label>Buscar no catálogo<input class="input" type="search" maxlength="100" data-am-filter placeholder="Nome ou código"></label><label>Grupo<select class="input" data-am-group-filter><option value="">Todos</option><option value="BASIC">Essenciais</option><option value="PROGRESSION">Progressão</option><option value="SPECIAL">Especial</option></select></label><label><input type="checkbox" data-am-active-filter> Apenas ativos</label></div><div data-am-list></div></section>
    <section class="card admin-merchant-editor"><h3 data-am-heading>Adicionar item</h3><form data-am-form>
      <label>Buscar item existente<input type="search" class="input" maxlength="100" data-am-search placeholder="Digite nome ou código" autocomplete="off"></label><p data-am-search-status role="status"></p><div data-am-items class="admin-merchant-items"></div>
      <p data-am-selected class="admin-merchant-selected">Selecione um item do catálogo.</p>
      <label>Grupo<select class="input" name="group"><option value="BASIC">Essenciais</option><option value="PROGRESSION">Progressão</option><option value="SPECIAL">Especial</option></select></label>
      <label>Preço por unidade em Bits<input class="input" name="priceBits" type="number" min="1" max="2147483647" step="1" required></label>
      <label>Limite por conta/rotação<input class="input" name="purchaseLimit" type="number" min="1" max="99" step="1" value="1" required></label>
      <label>Estágio mínimo<select class="input" name="requiredStage"><option value="BABY">Baby</option><option value="BABY_II">Baby II</option><option value="ROOKIE">Rookie</option><option value="CHAMPION">Champion</option><option value="ULTIMATE">Ultimate</option><option value="MEGA">Mega</option></select></label>
      <label class="admin-merchant-check"><input name="active" type="checkbox" checked> Participa dos próximos sorteios</label>
      <p class="admin-merchant-help">Mantenha no mínimo 3 essenciais, 2 de progressão e 1 especial ativos. Cadastre uma substituição antes de desativar o último item necessário.</p>
      <div class="admin-merchant-form-actions"><button type="submit" class="btn-primary" data-am-save>Adicionar</button><button type="button" class="btn-secondary" data-am-new>Limpar / novo</button></div>
    </form></section></div></div>`;
  const root = document.getElementById("admin-merchant"), live = () => root.isConnected;
  const form = root.querySelector("[data-am-form]"), status = root.querySelector("[data-am-status]");
  const groups = {BASIC:"Essenciais",PROGRESSION:"Progressão",SPECIAL:"Especial"};
  const stages = {BABY:"Baby",BABY_II:"Baby II",ROOKIE:"Rookie",CHAMPION:"Champion",ULTIMATE:"Ultimate",MEGA:"Mega"};
  let rows = [], editing = null, selected = null, busy = false, loading = false, itemSerial = 0, searchTimer;
  const message = text => { if (live()) status.textContent = text; };
  const field = name => form.elements.namedItem(name);
  const disable = value => { root.querySelectorAll("button,input,select").forEach(e => e.disabled = value); };
  const paint = () => {
    const needle = root.querySelector("[data-am-filter]").value.trim().toLocaleLowerCase("pt-BR");
    const group = root.querySelector("[data-am-group-filter]").value;
    const active = root.querySelector("[data-am-active-filter]").checked;
    const filtered = rows.filter(r => (!group || r.group === group) && (!active || r.active) && (r.name + " " + r.itemCode).toLocaleLowerCase("pt-BR").includes(needle));
    root.querySelector("[data-am-counts]").innerHTML = Object.entries(groups).map(([key,label]) => `<div class="card"><strong>${label}</strong><p>${rows.filter(r=>r.group===key&&r.active).length} ativos · mínimo ${key==="BASIC"?3:key==="PROGRESSION"?2:1}</p></div>`).join("");
    root.querySelector("[data-am-list]").innerHTML = `<div class="table-wrapper"><table class="table"><thead><tr><th>Item</th><th>Grupo</th><th>Bits/unidade</th><th>Limite</th><th>Estágio</th><th>Status</th><th>Ações</th></tr></thead><tbody>${filtered.map(r=>`<tr><td><strong>${escapeHtml(r.name)}</strong><div class="admin-merchant-code">${escapeHtml(r.itemCode)}</div></td><td>${escapeHtml(groups[r.group]||r.group)}</td><td>${Number(r.priceBits).toLocaleString("pt-BR")}</td><td>${Number(r.purchaseLimit)}</td><td>${escapeHtml(stages[r.requiredStage]||r.requiredStage)}</td><td>${r.active?"Ativo":"Inativo"}</td><td><div class="admin-merchant-row-actions"><button type="button" class="btn-sm btn-secondary" data-am-edit="${Number(r.id)}">Editar</button><button type="button" class="btn-sm ${r.active?"btn-warning":"btn-success-outline"}" data-am-toggle="${Number(r.id)}">${r.active?"Desativar":"Ativar"}</button></div></td></tr>`).join("")}</tbody></table></div>${filtered.length?"":'<p class="card">Nenhuma oferta encontrada.</p>'}`;
    root.querySelectorAll("[data-am-edit]").forEach(b=>b.onclick=()=>edit(Number(b.dataset.amEdit)));
    root.querySelectorAll("[data-am-toggle]").forEach(b=>b.onclick=()=>toggle(Number(b.dataset.amToggle)));
  };
  const choose = item => {
    selected = item;
    root.querySelector("[data-am-selected]").textContent = item ? item.name + " · " + item.code : "Selecione um item do catálogo.";
  };
  const reset = () => {
    editing = null; form.reset(); choose(null); itemSerial++;
    root.querySelector("[data-am-items]").innerHTML = "";
    root.querySelector("[data-am-search-status]").textContent = "";
    root.querySelector("[data-am-heading]").textContent = "Adicionar item";
    root.querySelector("[data-am-save]").textContent = "Adicionar";
  };
  const edit = id => {
    if (busy || loading) return;
    const row = rows.find(r=>r.id===id); if (!row) return;
    reset(); editing = id; choose({code:row.itemCode,name:row.name});
    for (const key of ["group","priceBits","purchaseLimit","requiredStage"]) field(key).value = row[key];
    field("active").checked = row.active;
    root.querySelector("[data-am-heading]").textContent = "Editar oferta";
    root.querySelector("[data-am-save]").textContent = "Salvar alterações";
    root.querySelector(".admin-merchant-editor").scrollIntoView?.({block:"nearest",behavior:"smooth"});
  };
  const load = async () => {
    if (busy || loading) return;
    loading = true; disable(true); message("Carregando catálogo…");
    try { const next = await apiGet("/admin/traveling-merchant"); if (!live()) return; rows = next; paint(); message(""); }
    catch (error) { message(error.message || "Não foi possível carregar. Use Atualizar para tentar novamente."); }
    finally { loading = false; if (live()) disable(false); }
  };
  const searchItems = async () => {
    if (busy || loading) return;
    const serial = ++itemSerial, input = root.querySelector("[data-am-search]");
    root.querySelector("[data-am-search-status]").textContent = "Buscando itens…";
    try {
      const found = await apiGet("/admin/traveling-merchant/items", {q:input.value.trim()});
      if (!live() || serial !== itemSerial) return;
      const available = found.filter(i=>!rows.some(r=>r.itemCode===i.code&&r.id!==editing));
      root.querySelector("[data-am-items]").innerHTML = available.map((i,n)=>`<button type="button" class="btn-secondary" data-am-item="${n}"><strong>${escapeHtml(i.name)}</strong><span>${escapeHtml(i.code)} · ${escapeHtml(i.category)}</span></button>`).join("");
      root.querySelector("[data-am-search-status]").textContent = available.length ? "Selecione um item. Até 40 resultados; refine a busca se necessário." : "Nenhum item disponível. Itens já cadastrados devem ser editados na lista.";
      root.querySelectorAll("[data-am-item]").forEach(b=>b.onclick=()=>choose(available[Number(b.dataset.amItem)]));
    } catch(error) { if(live()&&serial===itemSerial)root.querySelector("[data-am-search-status]").textContent=error.message||"Falha na busca. Digite novamente para tentar."; }
  };
  root.querySelector("[data-am-search]").oninput = () => { itemSerial++; clearTimeout(searchTimer); searchTimer = setTimeout(()=>{if(live())searchItems();},250); };
  root.querySelector("[data-am-search]").onfocus = () => { if(!root.querySelector("[data-am-items]").children.length)searchItems(); };
  form.onsubmit = async event => {
    event.preventDefault(); if (busy || loading) return;
    if (!selected) { message("Selecione um item existente antes de salvar."); return; }
    const body = {itemCode:selected.code,group:field("group").value,priceBits:Number(field("priceBits").value),purchaseLimit:Number(field("purchaseLimit").value),requiredStage:field("requiredStage").value,active:field("active").checked};
    if(!Number.isInteger(body.priceBits)||body.priceBits<1||body.priceBits>2147483647||!Number.isInteger(body.purchaseLimit)||body.purchaseLimit<1||body.purchaseLimit>99){message("Confira preço e limite.");return;}
    busy = true; itemSerial++; disable(true); message("Salvando…");
    try {
      const saved = editing === null ? await apiPost("/admin/traveling-merchant",body) : await apiPut("/admin/traveling-merchant/"+editing,body);
      if(!live())return;
      rows = [...rows.filter(r=>r.id!==saved.id),saved].sort((a,b)=>a.id-b.id); reset(); paint(); message("Catálogo salvo. A alteração vale na próxima rotação.");
    } catch(error) { message(error.message || "Não foi possível salvar."); }
    finally { busy = false; if(live())disable(false); }
  };
  const toggle = async id => {
    if(busy||loading)return;
    const row=rows.find(r=>r.id===id);if(!row)return;
    busy=true;itemSerial++;disable(true);
    try {
      const saved=await apiPut("/admin/traveling-merchant/"+id+"/active",{active:!row.active});
      if(!live())return;
      rows=rows.map(r=>r.id===id?saved:r);if(editing===id)field("active").checked=saved.active;paint();message("Status salvo para a próxima rotação.");
    } catch(error){message(error.message||"Não foi possível alterar o status.");}
    finally{busy=false;if(live())disable(false);}
  };
  root.querySelector("[data-am-refresh]").onclick=load;
  root.querySelector("[data-am-new]").onclick=()=>{if(!busy&&!loading)reset();};
  for(const selector of ["[data-am-filter]","[data-am-group-filter]","[data-am-active-filter]"])root.querySelector(selector).oninput=paint;
  await load();
}
