const adminSkillKinds={DAMAGE:'Dano',HEAL:'Cura',GUARD:'Proteção',BREAK:'Dano e redução de defesa'};
function adminSkillPreview(skill){
  const rows=[1,5,10].map(level=>{
    const potency=Math.max(1,Number(skill.power)+Number(skill.growth)*(level-1));
    const effect=skill.kind==='HEAL'?`${Math.min(60,potency)}% do HP máximo`:skill.kind==='GUARD'?`${Math.min(60,potency)}% de redução de dano`:skill.kind==='BREAK'?`${potency}% do ATK + ${Math.min(60,20+2*(level-1))}% de redução de DEF`:`${potency}% do ATK`;
    return `<tr><td class="py-2 pr-3">${level}</td><td class="py-2 pr-3">${escapeHtml(effect)}</td><td class="py-2 pr-3">${Number(skill.cooldown)}</td><td class="py-2 pr-3">${['GUARD','BREAK'].includes(skill.kind)?Number(skill.duration)+' ataques recebidos':'—'}</td></tr>`;
  }).join('');
  return `<div class="overflow-x-auto"><table class="w-full text-sm text-left"><thead><tr><th class="py-2 pr-3">Nível efetivo</th><th class="py-2 pr-3">Efeito</th><th class="py-2 pr-3">Recarga (ações próprias)</th><th class="py-2 pr-3">Duração</th></tr></thead><tbody>${rows}</tbody></table></div><p class="text-xs text-slate-400 mt-2">Prévia com nível efetivo 1, 5 e 10; o cap do parceiro continua valendo. Dano antes da defesa/proteção; cura e guarda limitadas a 60%. Cura só abaixo de 70% do HP. Não representa dano final ou cura garantida.</p>`;
}
function adminSkillHistory(rows){
  if(!rows.length)return '<p class="text-slate-400">Nenhuma alteração administrativa registrada.</p>';
  const fields={name:'Nome',power:'Potência base (%)',growth:'Crescimento (p.p.)',cooldown:'Recarga',duration:'Duração'};
  return rows.map(change=>`<article class="border border-slate-700 rounded p-3 mb-3 break-words"><h4>${escapeHtml(change.actorName||change.actorId)} · ${escapeHtml(new Date(change.createdAt).toLocaleString('pt-BR'))} · Versão ${Number(change.after.version)}</h4><ul>${Object.entries(fields).filter(([key])=>change.before[key]!==change.after[key]).map(([key,label])=>`<li>${label}: ${escapeHtml(change.before[key])} → ${escapeHtml(change.after[key])}</li>`).join('')}</ul></article>`).join('');
}
async function renderAdminSkillsPage(){
  setPageHeader('Técnicas de combate','Catálogo e balanceamento');
  const app=document.getElementById('app');app.innerHTML=`<section id="admin-skills"><p class="text-slate-400 mb-4">Alterações globais para os próximos combates e treinamentos. Níveis treinados e prioridades dos jogadores são mantidos; resultados antigos não são recalculados.</p><form data-skill-search class="card flex flex-wrap gap-3 items-end"><label>Nome da espécie ou técnica<input class="input" name="q" maxlength="100" placeholder="Buscar no catálogo"></label><label>Tipo<select class="input" name="kind"><option value="">Todos</option>${Object.entries(adminSkillKinds).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label><button class="btn-primary px-4 py-2" type="submit">Buscar</button><button class="btn-secondary px-4 py-2" type="button" data-skill-clear>Limpar</button></form><p data-skill-status role="status" class="text-slate-400 my-3"></p><label class="block">Técnica<select class="input" data-skill-select></select></label><div data-skill-editor class="mt-4"></div></section>`;
  const root=document.getElementById('admin-skills'),search=root.querySelector('[data-skill-search]'),select=root.querySelector('[data-skill-select]'),editor=root.querySelector('[data-skill-editor]'),status=root.querySelector('[data-skill-status]');
  let definitions=[],current=null,busy=false,historySerial=0;
  const live=()=>root.isConnected;
  const disable=value=>{busy=value;root.querySelectorAll('input,select,button').forEach(e=>e.disabled=value);if(!value&&!definitions.length)select.disabled=true;};
  const history=async()=>{
    const serial=++historySerial,code=current.code,container=editor.querySelector('[data-skill-history]');container.textContent='Carregando histórico…';
    try{const rows=await apiGet('/admin/skills/'+encodeURIComponent(code)+'/history');if(live()&&serial===historySerial&&container.isConnected)container.innerHTML=adminSkillHistory(rows);}
    catch(error){if(live()&&serial===historySerial&&container.isConnected)container.textContent=error.message||'Falha ao carregar histórico.';}
  };
  const paint=()=>{
    ++historySerial;current=definitions.find(d=>d.code===select.value);
    if(!current){editor.textContent='Nenhuma técnica encontrada.';return;}
    const field=(key,label,min,max)=>`<label>${label}<input class="input" type="number" name="${key}" value="${Number(current[key])}" min="${min}" max="${max}" step="1" required></label>`;
    editor.innerHTML=`<form data-skill-edit class="card"><h3 class="text-cyan-400 font-semibold">${escapeHtml(current.species)} · ${escapeHtml(current.stage)} · ${escapeHtml(adminSkillKinds[current.kind])}</h3><p class="text-xs text-slate-500 mb-3">${escapeHtml(current.code)} · Versão ${Number(current.version)}</p><label>Nome da técnica<input class="input" name="name" value="${escapeAttr(current.name)}" maxlength="120" required></label><div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">${field('power','Potência base (%)',1,300)}${field('growth','Crescimento por nível (p.p.)',0,30)}${field('cooldown','Recarga em ações próprias',0,20)}${['GUARD','BREAK'].includes(current.kind)?field('duration','Duração em ataques recebidos',1,5):`<input type="hidden" name="duration" value="${Number(current.duration)}">`}</div><h4 class="font-semibold mt-4">Prévia dos valores do formulário</h4><div data-skill-preview class="my-3"></div><button type="submit" class="btn-primary px-4 py-2 mt-3">Salvar alterações globais</button><button type="button" class="btn-secondary px-4 py-2 mt-3" data-skill-reload>Recarregar técnica</button></form><section class="card mt-4"><h3 class="font-semibold">Últimas 50 alterações</h3><button type="button" class="btn-secondary my-3" data-skill-history-refresh>Atualizar histórico</button><div data-skill-history></div></section>`;
    const form=editor.querySelector('form');
    const values=()=>({name:form.elements.namedItem('name').value.trim(),power:Number(form.elements.namedItem('power').value),growth:Number(form.elements.namedItem('growth').value),cooldown:Number(form.elements.namedItem('cooldown').value),duration:Number(form.elements.namedItem('duration').value),expectedVersion:current.version});
    const preview=()=>{const el=editor.querySelector('[data-skill-preview]');if(!form.checkValidity())el.textContent='Preencha valores válidos para visualizar.';else el.innerHTML=adminSkillPreview({...current,...values()});};
    form.oninput=preview;preview();
    editor.querySelector('[data-skill-reload]').onclick=()=>load();editor.querySelector('[data-skill-history-refresh]').onclick=history;
    form.onsubmit=async event=>{
      event.preventDefault();if(busy||!form.reportValidity())return;
      const code=current.code,request=values();disable(true);status.textContent='Salvando…';
      try{const saved=await apiPut('/admin/skills/'+encodeURIComponent(code),request);if(!live())return;definitions=definitions.map(d=>d.code===code?saved:d);select.selectedOptions[0].textContent=saved.species+' · '+saved.name;paint();status.textContent='Técnica salva. Os novos valores serão usados nos próximos combates.';}
      catch(error){if(live())status.textContent=(error.message||'Falha ao salvar.')+' Seus campos foram mantidos. Se houver conflito, use Recarregar técnica antes de tentar novamente.';}
      finally{if(live())disable(false);}
    };
    history();
  };
  const load=async()=>{
    if(busy)return;const previous=select.value;disable(true);status.textContent='Carregando catálogo…';
    try{const rows=await apiGet('/admin/skills',{q:search.elements.namedItem('q').value,kind:search.elements.namedItem('kind').value});if(!live())return;definitions=rows;select.innerHTML=rows.map(d=>`<option value="${escapeAttr(d.code)}">${escapeHtml(d.species)} · ${escapeHtml(d.name)}</option>`).join('');if(rows.some(d=>d.code===previous))select.value=previous;paint();status.textContent=rows.length+' técnica(s) encontrada(s).';}
    catch(error){if(live())status.textContent=error.message||'Falha ao carregar. Tente buscar novamente.';}
    finally{if(live())disable(false);}
  };
  select.onchange=()=>{if(!busy)paint();};search.onsubmit=event=>{event.preventDefault();load();};root.querySelector('[data-skill-clear]').onclick=()=>{if(!busy){search.reset();load();}};
  await load();
}
