let towerPageGeneration = 0;
let towerCooldownTimer = null;

function towerRewardText(reward) {
  if (!reward || !reward.bits) return gameT("rest.d8bb2491d566");
  return gameT("rest.b194a9ac7ab5", {v0:(Number(reward.bits).toLocaleString(getGameLocale())),v1:(reward.quantity),v2:(gameContentField(reward, "itemName"))});
}

// HP is a snapshot of this fight, independent of the current team or inventory.
function towerResultHealth(result) {
  const members = result.members || [];
  if (!members.length) return `<p class="tower-health-legacy">${escapeHtml(gameT("rest.78d463f469e8"))}</p>`;
  const number = value => Number(value).toLocaleString(getGameLocale(), { maximumFractionDigits: 0 });
  return `<details class="tower-health-details"><summary>${escapeHtml(gameT("rest.23586c2d1c7b"))}</summary>
    <div class="tower-health-grid">${members.map(member => {
      const max = Math.max(1, Number(member.maxHp) || 1);
      const remaining = Math.max(0, Math.min(max, Number(member.remainingHp) || 0));
      const percentage = remaining / max * 100;
      const status = remaining === 0 ? gameT("rest.78026d3589ea") : gameT("rest.6f723f32f23c");
      return `<article class="tower-health-member ${remaining === 0 ? "is-defeated" : ""}">
        <div class="tower-health-heading"><strong>${escapeHtml(gameContentField(member, "name") || "Digimon")}</strong><span>${status}</span></div>
        <div class="tower-health-values"><span>${escapeHtml(gameT("rest.60610fe73e7b"))}</span><strong>${number(remaining)} / ${number(max)}</strong></div>
        <progress class="tower-health-bar ${percentage <= 25 ? "is-low" : ""}" value="${remaining}" max="${max}"
          aria-label="${escapeAttr(gameT("rest.4d7fa4d5549d", {v9:(gameContentField(member, "name") || "Digimon")}))}"></progress>
      </article>`;
    }).join("")}</div>
    <p class="tower-health-note">${escapeHtml(gameT("rest.ace2229bb537"))}</p>
  </details>`;
}

async function renderTowerPage() {
  const generation = ++towerPageGeneration;
  clearInterval(towerCooldownTimer);
  showBottomNav("more");
  const app = document.getElementById("app");
  app.innerHTML = `<div class="page-container tower-page" aria-busy="true">${escapeHtml(gameT("rest.2f42f40dddb6"))}</div>`;
  const root = app.firstElementChild;
  const live = () => generation === towerPageGeneration && app.contains(root);
  let state, teams, members, selected = "", busy = false, pending = null, clockOffset = 0;
  const number = value => Number(value).toLocaleString(getGameLocale(), { maximumFractionDigits: 0 });
  try {
    [state, teams, members] = await Promise.all([apiGet("/players/me/tower"), apiGet("/mission-teams"), apiGet("/digimon/me")]);
    if (!live()) return;
    selected = teams[0]?.id || "";
    draw();
  } catch (error) {
    if (!live()) return;
    root.removeAttribute("aria-busy");
    root.innerHTML = `<h1>${escapeHtml(gameT("nav.tower"))}</h1><p role="alert"></p><button class="btn-primary" type="button">${escapeHtml(gameT("cycle.tentar.novamente"))}</button>`;
    root.querySelector("p").textContent = error.message;
    root.querySelector("button").onclick = renderTowerPage;
  }

  function draw() {
    clockOffset = Date.parse(state.serverTime) - Date.now();
    root.removeAttribute("aria-busy");
    const floor = state.nextFloor;
    const result = state.lastResult;
    root.innerHTML = `
      <header class="tower-header"><div><p class="tower-eyebrow">${escapeHtml(gameT("rest.fd271196a39d"))}</p><h1>${escapeHtml(gameT("nav.tower"))}</h1><p>${escapeHtml(gameT("rest.bda3906f1057"))}</p></div><a href="#more" class="btn-secondary">${escapeHtml(gameT("common.back"))}</a></header>
      <div class="tower-record"><div><span>${escapeHtml(gameT("rest.a5dd8c7f9848"))}</span><strong>${number(state.highestFloor)} <small>${escapeHtml(gameT("rest.f59b569035a3"))}</small></strong></div><div><span>${escapeHtml(gameT("rest.b717dbcf983b"))}</span><strong>${number(state.attempts)}</strong></div><div><span>${escapeHtml(gameT("rest.f16224ff13cb"))}</span><strong>${escapeHtml(gameT("rest.200826f30777", {v10:(number((Math.floor(floor.number / 10) + (floor.number % 10 ? 1 : 0)) * 10))}))}</strong></div></div>
      <div class="tower-layout"><section class="tower-encounter" aria-labelledby="tower-floor-title">
        <div class="tower-floor-line"><span>${floor.kind === "MARCO" ? gameT("rest.b9546aab4fc4") : floor.kind === "CHEFE" ? gameT("rest.5794515cdf84") : gameT("rest.6b527dd7b703")}</span><span>${escapeHtml(floor.profile)}</span></div>
        <div class="tower-emblem" aria-hidden="true">${floor.kind === "COMUM" ? "◈" : "♜"}</div>
        <p class="tower-eyebrow">${escapeHtml(gameT("rest.4d425e042f4a"))}</p><h2 id="tower-floor-title">${escapeHtml(gameT("rest.1232dd12a7f0", {v15:(number(floor.number))}))}</h2><h3>${escapeHtml(floor.enemyName)}</h3>
        <div class="tower-stats"><div><span>${escapeHtml("HP")}</span><strong>${number(floor.stats.hp)}</strong></div><div><span>${escapeHtml("ATK")}</span><strong>${number(floor.stats.attack)}</strong></div><div><span>${escapeHtml("DEF")}</span><strong>${number(floor.stats.defense)}</strong></div></div>
        <div class="tower-reward"><span>${escapeHtml(gameT("rest.5492ffaeb8a7"))}</span><strong>${escapeHtml(towerRewardText(floor.reward))}</strong></div>
      </section><section class="tower-team" aria-labelledby="tower-team-title"><p class="tower-eyebrow">${escapeHtml(gameT("rest.3e7f7d3febb4"))}</p><h2 id="tower-team-title">${escapeHtml(gameT("rest.6d6230f3639f"))}</h2>
        ${teams.length ? `<label for="tower-team-select">${escapeHtml(gameT("rest.c626b0e52166"))}</label><select id="tower-team-select">${teams.map(t => `<option value="${escapeAttr(t.id)}" ${String(t.id) === String(selected) ? "selected" : ""}>${escapeHtml(gameContentField(t, "name"))}</option>`).join("")}</select><div id="tower-members"></div><button id="tower-challenge" class="btn-primary" type="button">${escapeHtml(gameT("rest.0802c4bd1f3e"))}</button>` : `<p>${escapeHtml(gameT("rest.9010de060d69"))}</p>`}
        <p id="tower-status" role="status" aria-live="polite"></p><p id="tower-error" role="alert"></p><a class="btn-secondary tower-manage" href="#mission-teams">${teams.length ? gameT("rest.2af3a25a66b2") : gameT("rest.39c6d86bc865")}</a>
        <p class="tower-note">${escapeHtml(gameT("rest.64bdafb2fffb", {v26:(state.cooldownEnabled === false ? gameT("rest.d6a154507273") : gameT("rest.aa1b26f3d78a"))}))}</p></section></div>
      ${result ? `<section class="tower-result ${result.won ? "tower-victory" : "tower-defeat"}" aria-live="polite"><p class="tower-eyebrow">${escapeHtml(gameT("rest.4c4413aae4c4", {v1:(number(result.floor))}))}</p><h2>${result.won ? gameT("rest.314eda362ebe") : gameT("rest.366c0fa071d9")}</h2><p>${escapeHtml(gameT("rest.98867ad8d28b", {v3:(result.teamName),v4:(result.enemyName),v5:(result.rounds)}))}</p><p>${escapeHtml(towerRewardText(result.reward))}</p>${!result.won ? `<small>${escapeHtml(gameT("rest.94234216b080"))}</small>` : `<small>${escapeHtml(gameT("rest.19ac9ade04dd"))}</small>`}${towerResultHealth(result)}${towerCombatDetails(result.combat)}</section>` : ""}
      <footer class="tower-rules"><h2>${escapeHtml(gameT("rest.a3a7b250b243"))}</h2><p>${escapeHtml(gameT("rest.6ec7268c363e"))}</p><p>${escapeHtml(gameT("rest.f1e8a363e61c"))}</p></footer>`;
    const select = root.querySelector("select");
    if (select) {
      select.onchange = () => { selected = select.value; pending = null; drawMembers(); };
      root.querySelector("#tower-challenge").onclick = challenge;
      drawMembers();
    }
    clearInterval(towerCooldownTimer);
    tick();
    towerCooldownTimer = setInterval(tick, 250);
  }
  function drawMembers() {
    const team = teams.find(t => String(t.id) === String(selected));
    root.querySelector("#tower-members").innerHTML = (team?.digimonIds || []).map(id => {
      const d = members.find(m => String(m.id) === String(id));
      return `<div class="tower-member"><span aria-hidden="true">◈</span><div><strong>${escapeHtml(gameContentField(d, "name") || gameT("rest.63770f8dc2b5"))}</strong><small>${d ? gameT("rest.5f0500611955", {v0:(number(d.level)),v1:(formatStage(d.stage))}) : gameT("rest.3eea429c3415")}</small></div></div>`;
    }).join("");
  }
  function tick() {
    if (!live()) { clearInterval(towerCooldownTimer); return; }
    const remaining = Math.max(0, Math.ceil((Date.parse(state.availableAt || state.serverTime) - Date.now() - clockOffset) / 1000));
    const button = root.querySelector("#tower-challenge");
    if (button) {
      button.disabled = busy || remaining > 0;
      button.textContent = busy ? gameT("rest.f8f87e6aeda1") : remaining ? gameT("rest.f921bc700814", {v0:(remaining)}) : gameT("rest.0802c4bd1f3e");
    }
    root.querySelector("#tower-status").textContent = remaining ? gameT("rest.a02f7ae59d19", {v0:(remaining)}) : "";
  }
  async function challenge() {
    if (busy) return;
    busy = true;
    root.querySelector("select").disabled = true;
    root.querySelector("#tower-error").textContent = "";
    // Mantém o mesmo pedido em uma repetição após falha de conexão.
    pending ||= { teamId: selected, requestId: crypto.randomUUID(), expectedAttempts: state.attempts };
    tick();
    try {
      const updated = await apiPost("/players/me/tower/challenge", pending);
      if (!live()) return;
      state = updated; pending = null;
    } catch (error) {
      if (!live()) return;
      // Reconciliar com o servidor também cobre resposta perdida após uma vitória.
      try { state = await apiGet("/players/me/tower"); if (state.attempts !== pending.expectedAttempts) pending = null; } catch (_) { /* próxima tentativa reutiliza o requestId */ }
      if (!live()) return;
      busy = false;
      draw();
      root.querySelector("#tower-error").textContent = error.message;
      return;
    } finally { busy = false; }
    if (live()) draw();
  }
}

function towerCombatDetails(combat){
  if(!combat)return `<p class="tower-health-legacy">${escapeHtml(gameT("rest.d0306d96208c"))}</p>`;
  const fighters=new Map(combat.fighters.map(f=>[f.id,f]));
  const label=id=>{const f=fighters.get(id);return f?`${f.ally?gameT("rest.00a3e51ccf73"):gameT("rest.ec79d2d9d56e")} · ${f.name}`:gameT("rest.d48cf90b15e5");};
  const number=value=>{try{const text=String(value);return /^\d+$/.test(text)?BigInt(text).toLocaleString(getGameLocale()):Number(value).toLocaleString(getGameLocale());}catch{return String(value);}};
  return `<details class="tower-combat-details"><summary>${escapeHtml(gameT("rest.10bfcaafb131"))}</summary><h3>${escapeHtml(gameT("rest.352d2c09f557"))}</h3><ol>${combat.order.map(id=>`<li>${escapeHtml(label(id))}</li>`).join('')}</ol><h3>${escapeHtml(gameT("rest.fe4a4e35e706"))}</h3><ul>${combat.fighters.map(f=>`<li><strong>${escapeHtml(label(f.id))}</strong>: ${f.skills.length?f.skills.map(t=>gameT("rest.1f64a4c0d5ee", {v0:(gameServerText(gameContentField(t, "name"))),v1:(Number(t.level))})).join(' → '):gameT("rest.f6d140ae763f")}</li>`).join('')}</ul><h3>${escapeHtml(gameT("rest.1859d56da16e"))}</h3><ul>${combat.health.map(h=>`<li>${escapeHtml(gameT("rest.dc3139be64a9", {v0:(label(h.id)),v1:(number(h.remainingHp)),v2:(number(h.maxHp))}))}</li>`).join('')}</ul>${combat.decision==='ROUND_LIMIT'?`<p>${escapeHtml(gameT("rest.f2d383d667ec"))}</p>`:''}<h3>${escapeHtml(gameT("rest.66c341b3e963"))}</h3><ol class="tower-combat-events">${combat.events.map(e=>`<li><strong>${escapeHtml(gameT("rest.f3161b93d899", {v0:(Number(e.round)),v1:(label(e.actorId))}))}</strong> → ${escapeHtml(label(e.targetId))}<br>${escapeHtml(gameContentField(e, "technique"))}${e.level?' Nv. '+Number(e.level):''} · ${escapeHtml(gameContentField(e, "effect"))} · ${escapeHtml(number(e.amount))}${e.details.map(d=>`<small>${escapeHtml(gameContentDetail(d))}</small>`).join('')}<small>${escapeHtml(gameT("rest.a49cc873b659", {v8:(number(e.actorHp)),v9:(number(e.targetHp))}))}</small></li>`).join('')}</ol></details>`;
}
