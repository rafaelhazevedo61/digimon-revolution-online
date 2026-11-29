let expeditionPageGeneration = 0;
function expeditionDifficultyLabel(code) { return { NORMAL: "Normal", ADVANCED: "Avançada" }[code] || code; }
function expeditionStatusLabel(status) { return { OPEN: "Em preparação", FINISHED: "Concluída", CANCELLED: "Cancelada", EXPIRED: "Expirada" }[status] || status; }

async function renderExpeditionsPage(params = {}) {
  showBottomNav("more");
  const generation = ++expeditionPageGeneration;
  const app = document.getElementById("app");
  app.innerHTML = '<div class="page-container expedition-page-container"><section id="expedition-page" class="expedition-page"><p role="status">Preparando expedições…</p></section></div>';
  const root = document.getElementById("expedition-page");
  const live = () => root.isConnected && generation === expeditionPageGeneration;
  let timer;
  try {
    const data = await apiGet("/expeditions");
    let room = params.code ? await apiGet(`/expeditions/${encodeURIComponent(params.code)}`) : data.currentRoom;
    if (!live()) return;
    root.innerHTML = renderExpeditionOverview(data);
    const selected = root.querySelector("[data-expedition-partner]");
    const me = room?.members.find(m => m.playerId === data.playerId);
    if (me) selected.value = me.digimonId;
    let busy = false;
    const requestId = crypto.randomUUID();
    const act = async (url, body) => {
      if (busy) return;
      busy = true;
      root.querySelectorAll("button").forEach(b => b.disabled = true);
      try {
        const response = await apiPost(url, body);
        if (!live()) return;
        clearInterval(timer);
        await renderExpeditionsPage(response?.code ? { code: response.code } : {});
      } catch (err) {
        if (live()) { showToast(err.message, "error"); root.querySelectorAll("button").forEach(b => b.disabled = false); paint(); }
      } finally { busy = false; }
    };
    const partner = () => selected.value;
    const paint = () => {
      const target = root.querySelector("[data-expedition-room]");
      target.innerHTML = room ? renderExpeditionRoom(room, data.playerId) : '<div class="card expedition-room-empty"><span aria-hidden="true">◈</span><h3>Sua próxima aventura começa em equipe</h3><p>Crie uma sala ou entre pelo código de um amigo para reunir seus parceiros aqui.</p></div>';
      target.querySelector("[data-expedition-ready]")?.addEventListener("click", () => {
        const current = room.members.find(m => m.playerId === data.playerId);
        act(`/expeditions/${room.code}/ready`, { digimonId: partner(), ready: !current.ready || current.digimonId !== partner() });
      });
      target.querySelector("[data-expedition-leave]")?.addEventListener("click", () => act(`/expeditions/${room.code}/leave`));
      target.querySelector("[data-expedition-join]")?.addEventListener("click", () => act(`/expeditions/${room.code}/join`, { digimonId: partner() }));
      target.querySelector("[data-expedition-start]")?.addEventListener("click", () => act(`/expeditions/${room.code}/start`, { requestId, expectedVersion: room.version }));
    };
    paint();
    root.querySelector("[data-expedition-create]").onclick = () => act("/expeditions", { difficulty: root.querySelector("[data-expedition-difficulty]").value, publicRoom: root.querySelector("[data-expedition-public]").checked, digimonId: partner() });
    root.querySelector("[data-expedition-code-join]").onclick = () => {
      const code = root.querySelector("[data-expedition-code]").value.trim().toUpperCase();
      if (!/^[A-F0-9]{12}$/.test(code)) { showToast("Informe o código de 12 caracteres da sala.", "error"); return; }
      act(`/expeditions/${code}/join`, { digimonId: partner() });
    };
    root.querySelectorAll("[data-expedition-view]").forEach(b => b.onclick = () => { clearInterval(timer); renderExpeditionsPage({ code: b.dataset.expeditionView }); });
    root.querySelector("[data-expedition-refresh]").onclick = () => { clearInterval(timer); renderExpeditionsPage(room ? { code: room.code } : {}); };
    // Atualiza só a sala em preparação; para ao sair ou concluir. Sem polling no catálogo/histórico.
    if (room?.status === "OPEN") {
      timer = setInterval(async () => {
        if (!live()) { clearInterval(timer); return; }
        if (document.hidden || busy) return;
        busy = true;
        try {
          const fresh = await apiGet(`/expeditions/${room.code}`);
          if (!live()) return;
          room = fresh; paint();
          if (room.status !== "OPEN") { clearInterval(timer); if (room.status === "FINISHED") await renderExpeditionsPage({ code: room.code }); }
        } catch (_) { /* O botão Atualizar permite recuperar a sala sem descartar a seleção. */ }
        finally { busy = false; }
      }, 5000);
    }
  } catch (err) {
    if (!live()) return;
    root.innerHTML = `<h2>Expedição Cooperativa</h2><p role="alert">${escapeHtml(err.message)}</p><button type="button" class="btn-primary" data-expedition-retry>Voltar às expedições</button>`;
    root.querySelector("[data-expedition-retry]").onclick = () => renderExpeditionsPage();
  }
}

function renderExpeditionOverview(data) {
  const listing = (rooms, empty) => rooms.length ? rooms.map(r => `<button type="button" class="expedition-list-room" data-expedition-view="${escapeAttr(r.code)}"><strong>${escapeHtml(r.code)}</strong><span>${escapeHtml(r.leader)} · ${escapeHtml(expeditionDifficultyLabel(r.difficulty))} · ${Number(r.members)}/3</span><span>Abrir →</span></button>`).join("") : `<p class="expedition-note">${empty}</p>`;
  return `<header class="expedition-header"><div><p class="expedition-kicker">PvE em equipe · Protótipo</p><h2>Expedição Cooperativa</h2><p>2–3 treinadores · 1 parceiro por pessoa · combate imediato</p></div><button type="button" class="btn-secondary" data-expedition-refresh>Atualizar</button></header>
    <div class="expedition-banner">${Number(data.attemptsToday)}/${Number(data.dailyLimit)} tentativas usadas hoje · horário de São Paulo · sem custo de energia. Vitórias e derrotas contam.</div>
    <div class="expedition-layout"><section class="expedition-sidebar"><div class="card expedition-setup"><h3>Prepare seu parceiro</h3><label>Seu Digimon<select data-expedition-partner>${data.candidates.map(d => `<option value="${escapeAttr(d.id)}" ${d.busy ? "disabled" : ""}>${escapeHtml(d.name)} · ${escapeHtml(d.stage)} Nv. ${Number(d.level)}${d.busy ? " · Em missão" : ""}</option>`).join("")}</select></label>${!data.candidates.length ? '<p>Você precisa de um Digimon disponível para participar.</p>' : ''}
    <label>Dificuldade<select data-expedition-difficulty>${data.catalog.map(d => `<option value="${escapeAttr(d.code)}">${escapeHtml(expeditionDifficultyLabel(d.code))} · ${escapeHtml(d.stage)} Nv. ${Number(d.level)}</option>`).join("")}</select></label><label class="expedition-checkbox"><input type="checkbox" data-expedition-public checked> Listar como sala pública</label><button type="button" class="btn-primary" data-expedition-create>Criar sala</button>
    <label>Código de convite<input data-expedition-code maxlength="12" placeholder="12 caracteres" autocomplete="off"></label><button type="button" class="btn-secondary" data-expedition-code-join>Entrar por código</button><p class="expedition-note">A sala expira após 30 minutos. Entrar, sair ou trocar de parceiro exige nova confirmação da equipe. O Digimon só fica ocupado durante a resolução do combate.</p></div>
</section><section class="expedition-room-column" data-expedition-room></section></div><div class="expedition-secondary-grid">    <details class="card expedition-challenges"><summary>Desafios e recompensas</summary>${data.catalog.map(d => `<h3>${escapeHtml(d.name)}</h3><p>Requer ${escapeHtml(d.stage)} e nível ${Number(d.level)}. Vitória: ${Number(d.bits)} Bits + ${Number(d.chests)} Baú(s) de Expedição por pessoa.</p>${d.encounters.map((e,i) => `<p>${i+1}. ${escapeHtml(e.name)}: ${e.enemies.map(n => `${escapeHtml(n.name)} (HP ${Number(n.stats.hp)}, ATK ${Number(n.stats.attack)}, DEF ${Number(n.stats.defense)})`).join(" + ")}</p>`).join("")}`).join("")}<p class="expedition-note">Atributos mostrados para 2 jogadores; com 3, inimigos têm 50% mais HP. HP dos aliados permanece entre encontros. A dificuldade não se adapta ao poder da equipe.</p></details>
    <div class="card"><h3>Salas públicas</h3>${listing(data.publicRooms,"Nenhuma sala aberta com vagas.")}</div><div class="card"><h3>Suas últimas expedições</h3>${listing(data.recent,"Nenhuma expedição concluída ainda.")}</div></div>`;
}

function renderExpeditionRoom(room, playerId) {
  const me = room.members.find(m => m.playerId === playerId);
  const leader = room.leaderId === playerId;
  const open = room.status === "OPEN";
  const canStart = open && leader && room.members.length >= 2 && room.members.every(m => m.ready);
  const result = room.result;
  return `<div class="card expedition-room"><p class="expedition-kicker">Sala ${escapeHtml(room.code)}</p><h3>${escapeHtml(expeditionDifficultyLabel(room.difficulty))} · ${escapeHtml(expeditionStatusLabel(room.status))}</h3><p class="expedition-note">Convide pelo código acima. Expira em ${escapeHtml(new Date(room.expiresAt).toLocaleString("pt-BR"))}.</p>
    <div class="expedition-room-roster-heading"><h4>Formação da equipe</h4><span>${room.members.length}/3 treinadores</span></div>
    <div class="expedition-members">${room.members.map(m => `<article class="expedition-member ${m.ready ? 'is-ready' : ''}"><div class="expedition-member-top"><span class="expedition-member-avatar" aria-hidden="true">◈</span><span class="expedition-member-role">${m.playerId === room.leaderId ? 'Líder da sala' : 'Treinador'}</span></div><strong class="expedition-member-username">${escapeHtml(m.username)}</strong><div class="expedition-member-partner"><strong>${escapeHtml(m.digimonName || 'Parceiro indisponível')}</strong><span>${escapeHtml(m.stage || "—")} · Nv. ${Number(m.level || 0)}</span></div><dl class="expedition-member-stats"><div><dt>HP base</dt><dd>${Number(m.baseHp || 0)}</dd></div><div><dt>ATK</dt><dd>${Number(m.baseAttack || 0)}</dd></div><div><dt>DEF</dt><dd>${Number(m.baseDefense || 0)}</dd></div></dl><span class="expedition-member-ready">${m.ready ? '✓ Pronto' : 'Aguardando confirmação'}</span></article>`).join("")}${Array.from({length:Math.max(0,3-room.members.length)},()=>'<article class="expedition-empty-slot"><span aria-hidden="true">+</span><strong>Vaga disponível</strong><p>Convide mais um treinador para a equipe.</p></article>').join("")}</div>
    ${open ? `<div class="expedition-actions">${me ? `<button type="button" class="btn-primary" data-expedition-ready>${me.ready ? 'Alterar parceiro / Retirar pronto' : 'Confirmar parceiro e ficar pronto'}</button><button type="button" class="btn-secondary" data-expedition-leave>${leader ? 'Cancelar sala' : 'Sair da sala'}</button>` : '<button type="button" class="btn-primary" data-expedition-join>Entrar nesta sala</button>'}${leader ? `<button type="button" class="btn-primary" data-expedition-start ${canStart ? '' : 'disabled'}>Iniciar expedição</button>` : ''}</div><p class="expedition-note">Atributos base acima; bônus de equipamentos e clã são calculados ao iniciar. Todos devem confirmar. O líder resolve os três encontros em uma única tentativa; não é preciso continuar conectado.</p>` : ''}
    ${result ? `<div class="expedition-result"><h3>${result.won ? 'Vitória! Expedição concluída.' : 'Derrota na expedição.'}</h3><p>${result.won ? `${Number(result.bits)} Bits + ${Number(result.chests)} Baú(s) entregues a cada participante.` : 'Sem recompensa nesta tentativa.'}</p><h4>HP restante da equipe</h4>${result.members.map(m => `<p><strong>${escapeHtml(m.username)} · ${escapeHtml(m.name)}</strong><span>${Number(m.remainingHp)}/${Number(m.maxHp)} HP${m.remainingHp <= 0 ? ' · Derrotado' : ''}</span></p>`).join("")}
    ${result.waves.map((w,i) => `<details><summary>${i+1}. ${escapeHtml(w.name)} · ${w.won ? 'Vitória' : 'Derrota'} · ${Number(w.rounds)} rodada(s)</summary>${result.members.map((m,j) => `<p>${escapeHtml(m.name)}: ${Number(w.remainingHp[j])}/${Number(m.maxHp)} HP</p>`).join("")}<p>HP dos inimigos: ${w.enemyRemainingHp.map((hp,j) => `${escapeHtml(w.enemies?.[j]?.name || "Inimigo")} ${Number(hp)}/${Number(w.enemies?.[j]?.stats.hp || 0)}`).join(" · ")}</p></details>`).join("")}</div>` : ''}</div>`;
}
