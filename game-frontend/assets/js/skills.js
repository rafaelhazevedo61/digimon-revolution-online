let skillsGeneration=0;
async function renderSkillsPage(){
  showBottomNav("more");const generation=++skillsGeneration;
  document.getElementById("app").innerHTML=`<section class="page-container skills-page" id="skills-page"><header><p class="skills-kicker" data-i18n="cycle.estrategia.de.combate.piloto">${escapeHtml(gameT("cycle.estrategia.de.combate.piloto"))}</p><h2 data-i18n="nav.skills">${escapeHtml(gameT("nav.skills"))}</h2><p data-i18n="cycle.escolha.ate.quatro.tecnicas.e.sua.prioridade.para.a.arena">${escapeHtml(gameT("cycle.escolha.ate.quatro.tecnicas.e.sua.prioridade.para.a.arena"))}</p></header><button type="button" class="btn-secondary" data-skills-refresh disabled data-i18n="cycle.atualizar.tecnicas">${escapeHtml(gameT("cycle.atualizar.tecnicas"))}</button><form class="skills-search" data-skills-search-form role="search"><label>${escapeHtml(gameT("cycle.buscar.digimon"))}<input type="search" data-skills-search placeholder="${escapeAttr(gameT("cycle.digite.o.nome.do.digimon"))}" data-i18n-placeholder="${escapeAttr("cycle.digite.o.nome.do.digimon")}" autocomplete="off" disabled></label><div class="skills-search-actions"><button type="submit" class="btn-primary" data-skills-search-submit disabled data-i18n="play.buscar">${escapeHtml(gameT("play.buscar"))}</button><button type="button" class="btn-secondary" data-skills-search-clear disabled data-i18n="play.limpar">${escapeHtml(gameT("play.limpar"))}</button></div></form><label>${escapeHtml(gameT("cycle.parceiro"))}<select data-skills-partner></select></label><div data-skills-content aria-live="polite" data-i18n="cycle.carregando">${escapeHtml(gameT("cycle.carregando"))}</div></section>`;
  const root=document.getElementById("skills-page"),select=root.querySelector("select"),content=root.querySelector("[data-skills-content]");
  const live=()=>root.isConnected&&generation===skillsGeneration;
  let data,busy=false,serial=0,partners=[];const requests=new Map();
  const search=root.querySelector("[data-skills-search]");
  const searchForm=root.querySelector("[data-skills-search-form]");
  const setSearchDisabled=disabled=>{search.disabled=disabled;searchForm.querySelectorAll("button").forEach(button=>button.disabled=disabled);};
  const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase(getGameLocale()).trim();
  const kinds={DAMAGE:gameT("cycle.dano"),HEAL:gameT("cycle.cura"),GUARD:gameT("cycle.protecao"),BREAK:gameT("cycle.dano.e.reducao.de.defesa")};
  const paint=()=>{
    const selected=data.skills.filter(s=>s.priority!=null).sort((a,b)=>a.priority-b.priority).map(s=>s.code);
    content.innerHTML=`<div class="skills-summary"><strong>${escapeHtml(gameT("rest.030abd1ae229", {v0:(Number(data.bits).toLocaleString(getGameLocale()))}))}</strong><strong>${escapeHtml(gameT("skills.discs.balance",{count:Number(data.trainingDiscs)||0}))}</strong><span>${escapeHtml(gameT("cycle.skills.cap", {cap:data.cap,rebirths:data.rebirths}))}</span></div><p class="skills-note" data-i18n="cycle.uma.tecnica.por.especie.as.tecnicas.antigas.permanecem.aprendidas.recargas.em.">${escapeHtml(gameT("cycle.uma.tecnica.por.especie.as.tecnicas.antigas.permanecem.aprendidas.recargas.em."))}</p>${renderEquippedSkills(data.skills)}<div class="skills-loadout"><h3 data-i18n="cycle.prioridade.de.uso">${escapeHtml(gameT("cycle.prioridade.de.uso"))}</h3>${[0,1,2,3].map(i=>`<label>${escapeHtml(gameT("cycle.priority.position", {position:i+1}))}<select data-skills-slot="${i}"><option value="" data-i18n="cycle.ataque.basico.vaga.livre">${escapeHtml(gameT("cycle.ataque.basico.vaga.livre"))}</option>${data.skills.map(s=>`<option value="${escapeAttr(s.code)}" ${selected[i]===s.code?"selected":""}>${escapeHtml(gameContentField(s, "name"))} · ${escapeHtml(gameT("play.level.value",{level:s.effectiveLevel}))}</option>`).join("")}</select></label>`).join("")}<button type="button" class="btn-primary" data-skills-equip data-i18n="cycle.salvar.prioridades">${escapeHtml(gameT("cycle.salvar.prioridades"))}</button></div><div class="skills-grid">${data.skills.map(s=>`<article class="skill-card"><span>${escapeHtml(s.species)} · ${escapeHtml(kinds[s.kind]||s.kind)}</span><h3>${escapeHtml(gameContentField(s, "name"))}</h3><p>${escapeHtml(gameT("cycle.skill.levels", {trained:s.trainedLevel,effective:s.effectiveLevel,cap:s.cap}))}</p><p class="skill-description">${escapeHtml(skillEffectDescription(s))}</p>${renderSkillTrainingPreview(s)}<p class="skill-preserved">${s.trainedLevel>s.effectiveLevel?gameT("cycle.o.treinamento.foi.preservado.o.nivel.em.uso.esta.limitado.pelo.nivel.e.pelos.r"):''}</p><p class="skill-cooldown">${escapeHtml(gameT("cycle.cooldown.after", {turns:Number(s.cooldown)}))}</p>${renderSkillTrainButton(s, data.bits)}${renderSkillDiscButton(s,data.trainingDiscs)}</article>`).join("")}</div>${data.skills.length?"":`<p class="skills-note" data-i18n="cycle.nenhuma.tecnica.aprendida.por.este.parceiro.na.arena.usara.ataque.basico">${escapeHtml(gameT("cycle.nenhuma.tecnica.aprendida.por.este.parceiro.na.arena.usara.ataque.basico"))}</p>`}<p class="skills-note" data-skills-message role="status"></p>`;
    content.querySelector("[data-skills-equip]").onclick=equip;
    content.querySelectorAll("[data-skills-train]").forEach(b=>b.onclick=()=>train(b.dataset.skillsTrain));
    content.querySelectorAll("[data-skills-disc]").forEach(b=>b.onclick=()=>useDisc(b.dataset.skillsDisc));
  };
  const load=async()=>{
    const request=++serial;busy=true;setSearchDisabled(true);select.disabled=true;root.querySelector("[data-skills-refresh]").disabled=true;content.textContent=gameT("cycle.carregando.tecnicas");
    try{const next=await apiGet("/digimon-skills/"+select.value);if(!live()||request!==serial)return;data=next;paint();}
    catch(error){if(live()&&request===serial){content.innerHTML=`<p class="skills-note" data-skills-error></p><button class="btn-secondary" data-skills-retry data-i18n="cycle.tentar.novamente">${escapeHtml(gameT("cycle.tentar.novamente"))}</button>`;content.querySelector("[data-skills-error]").textContent=error.message;content.querySelector("button").onclick=load;}}
    finally{if(live()&&request===serial){busy=false;setSearchDisabled(false);select.disabled=false;root.querySelector("[data-skills-refresh]").disabled=false;}}
  };
  const mutate=async(url,body,method,messageKey="cycle.estrategia.atualizada")=>{
    if(busy)return;busy=true;setSearchDisabled(true);select.disabled=true;content.querySelectorAll("button").forEach(b=>b.disabled=true);
    try{const next=await (method==="PUT"?apiPut(url,body):apiPost(url,body));if(!live())return;data=next;paint();content.querySelector("[data-skills-message]").textContent=gameT(messageKey);}
    catch(error){if(live()){paint();content.querySelector("[data-skills-message]").textContent=(typeof gameServerText==='function'?gameServerText(error.message):error.message)||gameT("cycle.nao.foi.possivel.salvar");}}
    finally{busy=false;if(live()){select.disabled=false;setSearchDisabled(false);}}
  };
  const equip=()=>{
    const codes=[...content.querySelectorAll("[data-skills-slot]")].map(s=>s.value).filter(Boolean);
    if(new Set(codes).size!==codes.length){content.querySelector("[data-skills-message]").textContent=gameT("cycle.selecione.tecnicas.distintas");return;}
    mutate("/digimon-skills/"+data.digimonId+"/loadout",{skills:codes},"PUT");
  };
  const train=(code,method="BITS")=>{
    const skill=data.skills.find(s=>s.code===code),key=data.digimonId+":"+code+":"+skill.trainedLevel+":"+method;
    if(!requests.has(key))requests.set(key,crypto.randomUUID());
    mutate("/digimon-skills/"+data.digimonId+"/train"+(method==="DISC"?"/disc":""),{requestId:requests.get(key),code,expectedLevel:skill.trainedLevel},"POST",method==="DISC"?"skills.discs.success":"cycle.estrategia.atualizada");
  };
  const useDisc=code=>{
    if(busy)return;
    const skill=data.skills.find(s=>s.code===code);
    if(!skill||skill.trainedLevel>=skill.cap||!(Number(data.trainingDiscs)>0))return;
    const previous=document.activeElement,dialog=document.createElement('dialog');dialog.className='skill-disc-dialog';dialog.setAttribute('aria-label',gameT('skills.discs.confirmTitle'));
    dialog.innerHTML=`<h3>${escapeHtml(gameT('skills.discs.confirmTitle'))}</h3><p>${escapeHtml(data.name)} · ${escapeHtml(gameContentField(skill,'name'))}</p><p>${escapeHtml(gameT('skills.discs.confirm',{current:skill.trainedLevel,next:skill.trainedLevel+1}))}</p><p>${escapeHtml(skillEffectDescription({...skill,effectiveLevel:skill.trainedLevel+1}))}</p><div><button type="button" class="btn-secondary" data-disc-cancel>${escapeHtml(gameT('skills.discs.cancel'))}</button><button type="button" class="btn-primary" data-disc-confirm>${escapeHtml(gameT('skills.discs.consume'))}</button></div>`;
    dialog.querySelector('[data-disc-cancel]').onclick=()=>dialog.close();
    dialog.querySelector('[data-disc-confirm]').onclick=()=>{dialog.close();if(live()&&!busy)train(code,'DISC');};
    dialog.addEventListener('close',()=>{dialog.remove();if(previous?.isConnected)previous.focus();});document.body.appendChild(dialog);dialog.showModal();
  };
  const filterPartners=()=>{
    if(busy)return;
    const previous=select.value,query=normalize(search.value);
    const visible=partners.filter(d=>normalize(d.name).includes(query));
    select.innerHTML=visible.map(d=>`<option value="${escapeAttr(d.id)}">${d.active?gameT("cycle.ativo.997314"):''}${escapeHtml(gameContentField(d, "name"))} · ${escapeHtml(d.stage)} ${escapeHtml(gameT("play.level.value",{level:Number(d.level)}))}</option>`).join("");
    if(visible.some(d=>d.id===previous))select.value=previous;
    select.disabled=!visible.length;
    if(!visible.length){++serial;data=null;content.textContent=gameT("cycle.nenhum.digimon.encontrado.para.esse.nome");root.querySelector("[data-skills-refresh]").disabled=true;return;}
    if(!data||data.digimonId!==select.value)load();
  };
  searchForm.onsubmit=event=>{event.preventDefault();filterPartners();};
  root.querySelector("[data-skills-search-clear]").onclick=()=>{
    if(busy)return;
    search.value="";filterPartners();
    if(!search.disabled)search.focus();
  };
  select.onchange=load;
  root.querySelector("[data-skills-refresh]").onclick=()=>{if(!busy&&data)load();};
  try{partners=await apiGet("/digimon-skills");if(!live())return;
    select.innerHTML=partners.map(d=>`<option value="${escapeAttr(d.id)}">${d.active?gameT("cycle.ativo.997314"):''}${escapeHtml(gameContentField(d, "name"))} · ${escapeHtml(d.stage)} ${escapeHtml(gameT("play.level.value",{level:Number(d.level)}))}</option>`).join("");
    if(partners.length)await load();else{select.disabled=true;content.textContent=gameT("cycle.nenhum.digimon.disponivel");}
  }catch(error){if(live()){content.textContent=error.message;const b=document.createElement("button");b.className="btn-secondary";b.textContent=gameT("cycle.tentar.novamente");b.onclick=renderSkillsPage;content.appendChild(b);}}
}
function renderSkillCombat(combat){
  if(!combat)return "";
  return `<section class="skill-combat"><h3>${escapeHtml(gameT("cycle.combat.rounds",{rounds:Number(combat.rounds)}))}</h3><p>${escapeHtml(gameT("cycle.combat.health",{attacker:Number(combat.attackerHp),attackerMax:Number(combat.attackerMaxHp),defender:Number(combat.defenderHp),defenderMax:Number(combat.defenderMaxHp)}))}</p>${combat.decision!=="KO"?`<p data-i18n="cycle.limite.de.rodadas.vence.a.maior.proporcao.de.hp.empate.favorece.o.defensor">${escapeHtml(gameT("cycle.limite.de.rodadas.vence.a.maior.proporcao.de.hp.empate.favorece.o.defensor"))}</p>`:''}<details><summary data-i18n="cycle.ver.acoes.do.combate">${escapeHtml(gameT("cycle.ver.acoes.do.combate"))}</summary><ol>${combat.events.map(e=>`<li><strong>${escapeHtml(gameT("cycle.combat.round.actor",{round:Number(e.round),actor:e.actor==="ATTACKER"?gameT("cycle.atacante"):gameT("play.defensor")}))}</strong>: ${escapeHtml(gameContentField(e, "technique"))}${e.level?" "+gameT("play.level.value",{level:Number(e.level)}):""} · ${escapeHtml(gameContentField(e, "effect"))}${e.amount?`: ${Number(e.amount)}`:""}${(e.details||[]).map(detail=>`<small>${escapeHtml(gameContentDetail(detail))}</small>`).join("")}<small>${escapeHtml(gameT("rest.a2336acbed38", {v6:(Number(e.attackerHp)),v7:(Number(e.defenderHp))}))}</small></li>`).join("")}</ol></details></section>`;
}
async function showArenaSkillHistory(id){
  const target=document.querySelector(`[data-arena-skill-log="${CSS.escape(id)}"]`);if(!target)return;target.textContent=gameT("cycle.carregando");
  try{const result=await apiGet("/digimon-skills/arena-matches/"+encodeURIComponent(id));if(target.isConnected)target.innerHTML=renderSkillCombat(result);}
  catch(error){if(target.isConnected)target.textContent=error.message||gameT("cycle.detalhes.indisponiveis.para.esta.partida");}
}

function skillEffectDescription(skill) {
  const level = Number(skill.effectiveLevel);
  const potency = Math.max(1, Number(skill.power) + Number(skill.growth) * (level - 1));
  const duration = Number(skill.duration);
  switch (skill.kind) {
    case "DAMAGE":
      return gameT("cycle.effect.damage", {power:potency});
    case "HEAL":
      return gameT("cycle.effect.heal", {power:Math.min(60,potency)});
    case "GUARD":
      return gameT("cycle.effect.guard", {power:Math.min(60,potency),duration});
    case "BREAK":
      return gameT("cycle.effect.break", {power:potency,reduction:Math.min(60,20+2*(level-1)),duration});
    default:
      return gameT("cycle.descricao.do.efeito.indisponivel");
  }
}

function renderSkillTrainButton(skill, bits) {
  const cost = Number(skill.nextCost);
  const atCap = !(cost > 0);
  const insufficient = !atCap && Number(bits) < cost;
  const state = atCap ? "capped" : insufficient ? "insufficient" : "available";
  const price = cost.toLocaleString(getGameLocale());
  const label = atCap ? gameT("cycle.limite.atual.atingido") : insufficient ? gameT("cycle.train.insufficient", {price}) : gameT("cycle.train.cost", {price});
  return `<button type="button" class="${state === "available" ? "btn-primary" : "btn-secondary"} skill-train skill-train--${state}" data-skills-train="${escapeAttr(skill.code)}" ${state !== "available" ? "disabled" : ""}>${escapeHtml(label)}</button>`;
}

function renderEquippedSkills(skills) {
  const equipped=skills.filter(skill=>skill.priority!=null).sort((a,b)=>a.priority-b.priority);
  return `<section class="skills-equipped" aria-label="${escapeAttr(gameT("cycle.tecnicas.equipadas"))}" data-i18n-aria="cycle.tecnicas.equipadas"><h3>${escapeHtml(gameT("cycle.equipped.count", {count:equipped.length}))}</h3><p class="skills-note" data-i18n="cycle.selecao.salva.para.o.combate.alteracoes.abaixo.so.entram.em.uso.ao.salvar.prio">${escapeHtml(gameT("cycle.selecao.salva.para.o.combate.alteracoes.abaixo.so.entram.em.uso.ao.salvar.prio"))}</p><ol>${[1,2,3,4].map(priority=>{
    const skill=equipped.find(entry=>Number(entry.priority)===priority);
    return skill?`<li><strong>${priority} · ${escapeHtml(gameContentField(skill, "name"))} · ${escapeHtml(gameT("play.level.value",{level:Number(skill.effectiveLevel)}))}</strong><span>${escapeHtml(skill.species)}</span><p>${escapeHtml(skillEffectDescription(skill))}</p><small>${escapeHtml(gameT("cycle.cooldown", {turns:Number(skill.cooldown)}))}</small></li>`:`<li class="skills-equipped-empty"><strong>${escapeHtml(gameT("cycle.priority.empty", {position:priority}))}</strong><p data-i18n="cycle.sem.tecnica.nesta.posicao">${escapeHtml(gameT("cycle.sem.tecnica.nesta.posicao"))}</p></li>`;
  }).join("")}</ol></section>`;
}
function renderSkillTrainingPreview(skill) {
  if(!(Number(skill.nextCost)>0)||Number(skill.trainedLevel)>=Number(skill.cap)) {
    return `<p class="skill-preview" data-i18n="cycle.proximo.nivel.indisponivel.limite.atual.atingido">${escapeHtml(gameT("cycle.proximo.nivel.indisponivel.limite.atual.atingido"))}</p>`;
  }
  const nextLevel=Number(skill.trainedLevel)+1;
  const next={...skill,effectiveLevel:Math.min(nextLevel,Number(skill.cap))};
  return `<p class="skill-preview"><strong>${escapeHtml(gameT("cycle.train.preview.level", {current:Number(skill.trainedLevel),next:nextLevel}))}</strong><br>${escapeHtml(skillEffectDescription(next))}<br>${escapeHtml(gameT("cycle.train.preview.cost", {price:Number(skill.nextCost).toLocaleString(getGameLocale()),turns:Number(skill.cooldown)}))}</p>`;
}

function renderSkillDiscButton(skill,count){
  const capped=Number(skill.trainedLevel)>=Number(skill.cap),empty=!(Number(count)>0);
  const label=capped?'skills.discs.capped':empty?'skills.discs.empty':'skills.discs.use';
  return `<button type="button" class="btn-secondary skill-disc" data-skills-disc="${escapeAttr(skill.code)}" ${capped||empty?'disabled':''}>${escapeHtml(gameT(label))}</button>`;
}
