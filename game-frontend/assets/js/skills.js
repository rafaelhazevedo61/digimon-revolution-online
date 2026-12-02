let skillsGeneration=0;
async function renderSkillsPage(){
  showBottomNav("more");const generation=++skillsGeneration;
  document.getElementById("app").innerHTML=`<section class="page-container skills-page" id="skills-page"><header><p class="skills-kicker">Estratégia de combate · Piloto</p><h2>Técnicas do Digimon</h2><p>Escolha até quatro técnicas e sua prioridade para a Arena.</p></header><button type="button" class="btn-secondary" data-skills-refresh disabled>Atualizar técnicas</button><form class="skills-search" data-skills-search-form role="search"><label>Buscar Digimon<input type="search" data-skills-search placeholder="Digite o nome do Digimon" autocomplete="off" disabled></label><div class="skills-search-actions"><button type="submit" class="btn-primary" data-skills-search-submit disabled>Buscar</button><button type="button" class="btn-secondary" data-skills-search-clear disabled>Limpar</button></div></form><label>Parceiro<select data-skills-partner></select></label><div data-skills-content aria-live="polite">Carregando…</div></section>`;
  const root=document.getElementById("skills-page"),select=root.querySelector("select"),content=root.querySelector("[data-skills-content]");
  const live=()=>root.isConnected&&generation===skillsGeneration;
  let data,busy=false,serial=0,partners=[];const requests=new Map();
  const search=root.querySelector("[data-skills-search]");
  const searchForm=root.querySelector("[data-skills-search-form]");
  const setSearchDisabled=disabled=>{search.disabled=disabled;searchForm.querySelectorAll("button").forEach(button=>button.disabled=disabled);};
  const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").trim();
  const kinds={DAMAGE:"Dano",HEAL:"Cura",GUARD:"Proteção",BREAK:"Dano e redução de defesa"};
  const paint=()=>{
    const selected=data.skills.filter(s=>s.priority!=null).sort((a,b)=>a.priority-b.priority).map(s=>s.code);
    content.innerHTML=`<div class="skills-summary"><strong>${Number(data.bits).toLocaleString("pt-BR")} Bits</strong><span>Limite atual das técnicas: ${data.cap}/10 · ${data.rebirths} renascimento(s)</span></div><p class="skills-note">Uma técnica por espécie. As técnicas antigas permanecem aprendidas. Recargas em turnos; cura apenas abaixo de 70% do HP.</p>${renderEquippedSkills(data.skills)}<div class="skills-loadout"><h3>Prioridade de uso</h3>${[0,1,2,3].map(i=>`<label>${i+1}ª posição<select data-skills-slot="${i}"><option value="">Ataque básico / vaga livre</option>${data.skills.map(s=>`<option value="${escapeAttr(s.code)}" ${selected[i]===s.code?"selected":""}>${escapeHtml(s.name)} · Nv. ${s.effectiveLevel}</option>`).join("")}</select></label>`).join("")}<button type="button" class="btn-primary" data-skills-equip>Salvar prioridades</button></div><div class="skills-grid">${data.skills.map(s=>`<article class="skill-card"><span>${escapeHtml(s.species)} · ${escapeHtml(kinds[s.kind]||s.kind)}</span><h3>${escapeHtml(s.name)}</h3><p>Nível treinado: ${s.trainedLevel} · Em uso: ${s.effectiveLevel} · Limite atual: ${s.cap}</p><p class="skill-description">${escapeHtml(skillEffectDescription(s))}</p>${renderSkillTrainingPreview(s)}<p class="skill-preserved">${s.trainedLevel>s.effectiveLevel?'O treinamento foi preservado. O nível em uso está limitado pelo nível e pelos renascimentos atuais do parceiro.':''}</p><p class="skill-cooldown">Recarga: ${Number(s.cooldown)} turno(s) do próprio Digimon após o uso.</p>${renderSkillTrainButton(s, data.bits)}</article>`).join("")}</div>${data.skills.length?"":'<p class="skills-note">Nenhuma técnica aprendida por este parceiro. Na Arena, usará ataque básico.</p>'}<p class="skills-note" data-skills-message role="status"></p>`;
    content.querySelector("[data-skills-equip]").onclick=equip;
    content.querySelectorAll("[data-skills-train]").forEach(b=>b.onclick=()=>train(b.dataset.skillsTrain));
  };
  const load=async()=>{
    const request=++serial;busy=true;setSearchDisabled(true);select.disabled=true;root.querySelector("[data-skills-refresh]").disabled=true;content.textContent="Carregando técnicas…";
    try{const next=await apiGet("/digimon-skills/"+select.value);if(!live()||request!==serial)return;data=next;paint();}
    catch(error){if(live()&&request===serial){content.innerHTML='<p class="skills-note" data-skills-error></p><button class="btn-secondary" data-skills-retry>Tentar novamente</button>';content.querySelector("[data-skills-error]").textContent=error.message;content.querySelector("button").onclick=load;}}
    finally{if(live()&&request===serial){busy=false;setSearchDisabled(false);select.disabled=false;root.querySelector("[data-skills-refresh]").disabled=false;}}
  };
  const mutate=async(url,body,method)=>{
    if(busy)return;busy=true;setSearchDisabled(true);select.disabled=true;content.querySelectorAll("button").forEach(b=>b.disabled=true);
    try{const next=await (method==="PUT"?apiPut(url,body):apiPost(url,body));if(!live())return;data=next;paint();content.querySelector("[data-skills-message]").textContent="Estratégia atualizada.";}
    catch(error){if(live()){paint();content.querySelector("[data-skills-message]").textContent=error.message||"Não foi possível salvar.";}}
    finally{busy=false;if(live()){select.disabled=false;setSearchDisabled(false);}}
  };
  const equip=()=>{
    const codes=[...content.querySelectorAll("[data-skills-slot]")].map(s=>s.value).filter(Boolean);
    if(new Set(codes).size!==codes.length){content.querySelector("[data-skills-message]").textContent="Selecione técnicas distintas.";return;}
    mutate("/digimon-skills/"+data.digimonId+"/loadout",{skills:codes},"PUT");
  };
  const train=code=>{
    const skill=data.skills.find(s=>s.code===code),key=data.digimonId+":"+code+":"+skill.trainedLevel;
    if(!requests.has(key))requests.set(key,crypto.randomUUID());
    mutate("/digimon-skills/"+data.digimonId+"/train",{requestId:requests.get(key),code,expectedLevel:skill.trainedLevel},"POST");
  };
  const filterPartners=()=>{
    if(busy)return;
    const previous=select.value,query=normalize(search.value);
    const visible=partners.filter(d=>normalize(d.name).includes(query));
    select.innerHTML=visible.map(d=>`<option value="${escapeAttr(d.id)}">${d.active?'Ativo · ':''}${escapeHtml(d.name)} · ${escapeHtml(d.stage)} Nv. ${Number(d.level)}</option>`).join("");
    if(visible.some(d=>d.id===previous))select.value=previous;
    select.disabled=!visible.length;
    if(!visible.length){++serial;data=null;content.textContent="Nenhum Digimon encontrado para esse nome.";root.querySelector("[data-skills-refresh]").disabled=true;return;}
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
    select.innerHTML=partners.map(d=>`<option value="${escapeAttr(d.id)}">${d.active?'Ativo · ':''}${escapeHtml(d.name)} · ${escapeHtml(d.stage)} Nv. ${Number(d.level)}</option>`).join("");
    if(partners.length)await load();else{select.disabled=true;content.textContent="Nenhum Digimon disponível.";}
  }catch(error){if(live()){content.textContent=error.message;const b=document.createElement("button");b.className="btn-secondary";b.textContent="Tentar novamente";b.onclick=renderSkillsPage;content.appendChild(b);}}
}
function renderSkillCombat(combat){
  if(!combat)return "";
  return `<section class="skill-combat"><h3>Combate · ${Number(combat.rounds)} rodada(s)</h3><p>Atacante: ${Number(combat.attackerHp)}/${Number(combat.attackerMaxHp)} HP · Defensor: ${Number(combat.defenderHp)}/${Number(combat.defenderMaxHp)} HP</p>${combat.decision!=="KO"?'<p>Limite de rodadas: vence a maior proporção de HP; empate favorece o defensor.</p>':''}<details><summary>Ver ações do combate</summary><ol>${combat.events.map(e=>`<li><strong>Rodada ${Number(e.round)} · ${e.actor==="ATTACKER"?"Atacante":"Defensor"}</strong>: ${escapeHtml(e.technique)}${e.level?` Nv. ${Number(e.level)}`:""} · ${escapeHtml(e.effect)}${e.amount?`: ${Number(e.amount)}`:""}${(e.details||[]).map(detail=>`<small>${escapeHtml(detail)}</small>`).join("")}<small>HP: ${Number(e.attackerHp)} × ${Number(e.defenderHp)}</small></li>`).join("")}</ol></details></section>`;
}
async function showArenaSkillHistory(id){
  const target=document.querySelector(`[data-arena-skill-log="${CSS.escape(id)}"]`);if(!target)return;target.textContent="Carregando…";
  try{const result=await apiGet("/digimon-skills/arena-matches/"+encodeURIComponent(id));if(target.isConnected)target.innerHTML=renderSkillCombat(result);}
  catch(error){if(target.isConnected)target.textContent=error.message||"Detalhes indisponíveis para esta partida.";}
}

function skillEffectDescription(skill) {
  const level = Number(skill.effectiveLevel);
  const potency = Math.max(1, Number(skill.power) + Number(skill.growth) * (level - 1));
  const duration = Number(skill.duration);
  switch (skill.kind) {
    case "DAMAGE":
      return `Dano: ${potency}% do ATK, antes de descontar a defesa e a proteção do alvo.`;
    case "HEAL":
      return `Cura: ${Math.min(60, potency)}% do HP máximo. Usada quando o HP fica abaixo de 70%, sem ultrapassar o máximo.`;
    case "GUARD":
      return `Redução de dano: ${Math.min(60, potency)}% nos próximos ${duration} ataques recebidos. Não reaplica enquanto a proteção estiver ativa.`;
    case "BREAK":
      return `Dano: ${potency}% do ATK, antes da defesa. Depois, reduz a defesa do alvo em ${Math.min(60, 20 + 2 * (level - 1))}% para os próximos ${duration} ataques recebidos por ele. Não reaplica enquanto a redução estiver ativa.`;
    default:
      return "Descrição do efeito indisponível.";
  }
}

function renderSkillTrainButton(skill, bits) {
  const cost = Number(skill.nextCost);
  const atCap = !(cost > 0);
  const insufficient = !atCap && Number(bits) < cost;
  const state = atCap ? "capped" : insufficient ? "insufficient" : "available";
  const price = cost.toLocaleString("pt-BR");
  const label = atCap ? "Limite atual atingido" : insufficient ? `Bits insuficientes · ${price} Bits` : `Treinar · ${price} Bits`;
  return `<button type="button" class="${state === "available" ? "btn-primary" : "btn-secondary"} skill-train skill-train--${state}" data-skills-train="${escapeAttr(skill.code)}" ${state !== "available" ? "disabled" : ""}>${escapeHtml(label)}</button>`;
}

function renderEquippedSkills(skills) {
  const equipped=skills.filter(skill=>skill.priority!=null).sort((a,b)=>a.priority-b.priority);
  return `<section class="skills-equipped" aria-label="Técnicas equipadas"><h3>Técnicas equipadas · ${equipped.length}/4</h3><p class="skills-note">Seleção salva para o combate. Alterações abaixo só entram em uso ao salvar prioridades. A primeira técnica disponível e válida é usada; ataque básico quando nenhuma puder ser usada.</p><ol>${[1,2,3,4].map(priority=>{
    const skill=equipped.find(entry=>Number(entry.priority)===priority);
    return skill?`<li><strong>${priority}ª · ${escapeHtml(skill.name)} · Nv. ${Number(skill.effectiveLevel)}</strong><span>${escapeHtml(skill.species)}</span><p>${escapeHtml(skillEffectDescription(skill))}</p><small>Recarga: ${Number(skill.cooldown)} turno(s) do próprio Digimon.</small></li>`:`<li class="skills-equipped-empty"><strong>${priority}ª · Vaga livre</strong><p>Sem técnica nesta posição.</p></li>`;
  }).join("")}</ol></section>`;
}
function renderSkillTrainingPreview(skill) {
  if(!(Number(skill.nextCost)>0)||Number(skill.trainedLevel)>=Number(skill.cap)) {
    return '<p class="skill-preview">Próximo nível indisponível: limite atual atingido.</p>';
  }
  const nextLevel=Number(skill.trainedLevel)+1;
  const next={...skill,effectiveLevel:Math.min(nextLevel,Number(skill.cap))};
  return `<p class="skill-preview"><strong>Ao treinar: nível ${Number(skill.trainedLevel)} → ${nextLevel}</strong><br>${escapeHtml(skillEffectDescription(next))}<br>Custo: ${Number(skill.nextCost).toLocaleString("pt-BR")} Bits · Recarga permanece ${Number(skill.cooldown)} turno(s).</p>`;
}
