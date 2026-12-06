async function renderSkillSimulatorPage(){
  setPageHeader("Simulador de combate", "Técnicas · Comparação das duas iniciativas");
  const app=document.getElementById("app");
  app.innerHTML='<section id="skill-simulator"><p class="text-slate-400 mb-4"><a href="#tower-simulator" onclick="navigateTo(&quot;tower-simulator&quot;);return false" class="text-cyan-400">Abrir simulador da Torre em equipe</a><br>Laboratório sem custo, recompensas ou alterações nas contas. Informe os atributos finais de cada lado; equipamentos e bônus não são aplicados automaticamente.</p><div data-sim-body>Carregando catálogo…</div></section>';
  const root=document.getElementById("skill-simulator"),body=root.querySelector("[data-sim-body]");
  const live=()=>root.isConnected;
  try{
    const catalog=await apiGet("/admin/skill-simulator/catalog");if(!live())return;
    const options='<option value="">Vaga livre</option>'+catalog.map(s=>`<option value="${escapeAttr(s.code)}">${escapeHtml(s.species)} · ${escapeHtml(s.name)} · ${escapeHtml(s.kind)} · Recarga ${Number(s.cooldown)}</option>`).join("");
    const field=(side,key,label,value,min,max)=>`<label class="block text-sm text-slate-400">${label}<input class="input mt-1" name="${side}-${key}" type="number" value="${value}" min="${min}" max="${max}" step="1" required></label>`;
    const fighter=(side,label)=>`<fieldset class="card min-w-0"><legend class="text-cyan-400 font-semibold">${label}</legend><label class="block text-sm text-slate-400">Nome<input class="input mt-1" name="${side}-name" value="${label}" maxlength="60" required></label><div class="grid grid-cols-2 gap-3 mt-3">${field(side,'hp','HP máximo',1000,1,1000000)}${field(side,'attack','ATK',100,1,1000000)}${field(side,'defense','DEF',50,0,1000000)}${field(side,'level','Nível do Digimon',40,1,1000)}${field(side,'rebirths','Renascimentos',0,0,10000)}</div><p class="text-sm text-slate-400 my-3">Até quatro técnicas distintas, na ordem de prioridade. O nível em uso respeita o limite por nível e renascimentos. Repertório livre para comparar estratégias.</p>${[1,2,3,4].map(n=>`<div class="grid grid-cols-1 gap-2 mb-3"><label class="text-sm text-slate-400">${n}ª técnica<select class="input" name="${side}-skill-${n}">${options}</select></label>${field(side,'trained-'+n,'Nível treinado',1,1,10)}</div>`).join('')}</fieldset>`;
    body.innerHTML=`<form data-sim-form><div class="grid grid-cols-1 lg:grid-cols-2 gap-5">${fighter('a','Atacante')}${fighter('b','Defensor')}</div><button type="submit" class="btn-primary px-4 py-2 mt-4">Comparar as duas iniciativas</button></form><p data-sim-message role="status" class="text-slate-400 mt-4"></p><div data-sim-results></div>`;
    const form=body.querySelector("form"),message=body.querySelector('[data-sim-message]'),results=body.querySelector('[data-sim-results]');let busy=false;
    form.onsubmit=async event=>{
      event.preventDefault();if(busy||!form.reportValidity())return;
      const input=side=>{
        const value=key=>form.elements.namedItem(side+'-'+key).value;
        return {name:value('name'),hp:Number(value('hp')),attack:Number(value('attack')),defense:Number(value('defense')),level:Number(value('level')),rebirths:Number(value('rebirths')),skills:[1,2,3,4].filter(n=>value('skill-'+n)).map(n=>({code:value('skill-'+n),trainedLevel:Number(value('trained-'+n))}))};
      };
      const request={attacker:input('a'),defender:input('b')};
      if([request.attacker,request.defender].some(f=>new Set(f.skills.map(s=>s.code)).size!==f.skills.length)){message.textContent='Escolha técnicas distintas em cada lado.';return;}
      busy=true;message.textContent='Simulando…';results.innerHTML='';form.querySelectorAll('input,select,button').forEach(e=>e.disabled=true);
      try{const comparison=await apiPost('/admin/skill-simulator',request);if(!live())return;results.innerHTML=renderSkillSimulation(comparison);message.textContent='Comparação concluída. São dois cenários determinísticos, não uma estimativa estatística de vitória.';}
      catch(error){if(live())message.textContent=error.message||'Não foi possível simular.';}
      finally{busy=false;if(live())form.querySelectorAll('input,select,button').forEach(e=>e.disabled=false);}
    };
  }catch(error){if(live()){body.textContent=error.message||'Falha ao carregar catálogo.';const retry=document.createElement('button');retry.className='btn-primary';retry.textContent='Tentar novamente';retry.onclick=renderSkillSimulatorPage;body.appendChild(retry);}}
}
function renderSkillSimulation(comparison){
  const esc=escapeHtml;
  const side=(fighter,cap)=>`<p><strong>${esc(fighter.name)}</strong> · Limite ${Number(cap)} · ${fighter.skills.length?fighter.skills.map(t=>`${esc(t.name)} Nv. ${Number(t.level)}`).join(' → '):'Somente ataque básico'}</p>`;
  const stats=(label,s)=>`<section class="min-w-0"><h4 class="font-semibold">${esc(label)}</h4><p>Dano causado: ${Number(s.damage)} · Cura realizada: ${Number(s.healing)} · Ações: ${Number(s.actions)}</p><ul>${s.techniques.map(t=>`<li class="text-sm text-slate-400">${esc(t.technique)}${t.level?' Nv. '+Number(t.level):''}: ${Number(t.uses)} uso(s) · Dano ${Number(t.damage)} · Cura ${Number(t.healing)}</li>`).join('')}</ul></section>`;
  return `<div class="card mt-5 break-words">${side(comparison.attacker,comparison.attackerCap)}${side(comparison.defender,comparison.defenderCap)}</div>`+comparison.scenarios.map(s=>{
    const c=s.combat,winner=c.attackerWon?comparison.attacker.name:comparison.defender.name;
    const decision={KO:'Nocaute',HP_RATIO:'Limite de rodadas: maior proporção de HP',TIE_DEFENDER:'Limite de rodadas: empate favorece o defensor'}[c.decision]||c.decision;
    return `<article class="card mt-5 break-words"><h3 class="text-cyan-400 font-semibold">${s.attackerFirst?'Atacante':'Defensor'} começa · Vitória de ${esc(winner)}</h3><p>${Number(c.rounds)} rodada(s) · ${esc(decision)}</p><p>HP atacante: ${Number(c.attackerHp)}/${Number(c.attackerMaxHp)} · HP defensor: ${Number(c.defenderHp)}/${Number(c.defenderMaxHp)}</p><div class="grid grid-cols-1 lg:grid-cols-2 gap-4 my-4">${stats(comparison.attacker.name,s.attacker)}${stats(comparison.defender.name,s.defender)}</div><details><summary class="cursor-pointer text-cyan-400">Ver ações</summary><ol class="text-sm space-y-2 max-h-96 overflow-y-auto">${c.events.map(e=>`<li>Rodada ${Number(e.round)} · ${e.actor==='ATTACKER'?'Atacante':'Defensor'} · ${esc(e.technique)} · ${esc(e.effect)} · ${Number(e.amount)}${(e.details||[]).map(detail=>`<br>${esc(detail)}`).join("")}<br>HP ${Number(e.attackerHp)} × ${Number(e.defenderHp)}</li>`).join('')}</ol></details></article>`;
  }).join('');
}
