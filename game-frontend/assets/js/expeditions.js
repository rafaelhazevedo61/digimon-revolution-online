let expeditionPageGeneration = 0;
function expeditionDifficultyLabel(code) { return { NORMAL: "Normal", ADVANCED: gameT("rest.2a9827683189") }[code] || code; }
function expeditionStatusLabel(status) { return { OPEN: gameT("rest.a532820e8fe6"), FINISHED: gameT("rest.c384beb215bf"), CANCELLED: gameT("rest.f000bec5ac4c"), EXPIRED: gameT("rest.a4b9ae7d5b69") }[status] || status; }

async function renderExpeditionsPage(params = {}) {
  showBottomNav("more");
  const generation = ++expeditionPageGeneration;
  const app = document.getElementById("app");
  app.innerHTML = `<div class="page-container expedition-page-container"><section id="expedition-page" class="expedition-page"><p role="status">${escapeHtml(gameT("rest.d9a369f2b907"))}</p></section></div>`;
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
      target.innerHTML = room ? renderExpeditionRoom(room, data.playerId) : `<div class="card expedition-room-empty"><span aria-hidden="true">◈</span><h3>${escapeHtml(gameT("rest.eb8bfd4a7825"))}</h3><p>${escapeHtml(gameT("rest.0ddfe347210a"))}</p></div>`;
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
      if (!/^[A-F0-9]{12}$/.test(code)) { showToast(gameT("rest.c727638cc4fe"), "error"); return; }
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
    root.innerHTML = `<h2>${escapeHtml(gameT("nav.expeditions"))}</h2><p role="alert">${escapeHtml(err.message)}</p><button type="button" class="btn-primary" data-expedition-retry>${escapeHtml(gameT("rest.f97397cc2b5a"))}</button>`;
    root.querySelector("[data-expedition-retry]").onclick = () => renderExpeditionsPage();
  }
}

function renderExpeditionOverview(data) {
  const listing = (rooms, empty) => rooms.length ? rooms.map(r => `<button type="button" class="expedition-list-room" data-expedition-view="${escapeAttr(r.code)}"><strong>${escapeHtml(r.code)}</strong><span>${escapeHtml(r.leader)} · ${escapeHtml(expeditionDifficultyLabel(r.difficulty))} · ${Number(r.members)}/3</span><span>${escapeHtml(gameT("rest.7d75492bd1a3"))}</span></button>`).join("") : `<p class="expedition-note">${empty}</p>`;
  return `<header class="expedition-header"><div><p class="expedition-kicker">${escapeHtml(gameT("rest.b53f68e255eb"))}</p><h2>${escapeHtml(gameT("nav.expeditions"))}</h2><p>${escapeHtml(gameT("rest.5d81f516be6e"))}</p></div><button type="button" class="btn-secondary" data-expedition-refresh>${escapeHtml(gameT("rest.7ed81fa447b9"))}</button></header>
    <div class="expedition-banner">${escapeHtml(gameT("rest.e212dfaabcd3", {v4:(Number(data.attemptsToday)),v5:(Number(data.dailyLimit))}))}</div>
    <div class="expedition-layout"><section class="expedition-sidebar"><div class="card expedition-setup"><h3>${escapeHtml(gameT("rest.cb091ba7c4ec"))}</h3><label>${escapeHtml(gameT("rest.da6fa4f07222"))}<select data-expedition-partner>${data.candidates.map(d => `<option value="${escapeAttr(d.id)}" ${d.busy ? "disabled" : ""}>${escapeHtml(gameT("rest.b8edf39cbfdd", {v2:(gameContentField(d, "name")),v3:(d.stage),v4:(Number(d.level)),v5:(d.busy ? gameT("rest.696534625066") : "")}))}</option>`).join("")}</select></label>${!data.candidates.length ? `<p>${escapeHtml(gameT("rest.239ad0d4034e"))}</p>` : ''}
    <label>${escapeHtml(gameT("rest.3ddc51136662"))}<select data-expedition-difficulty>${data.catalog.map(d => `<option value="${escapeAttr(d.code)}">${escapeHtml(gameT("rest.adbf6ad1be11", {v1:(expeditionDifficultyLabel(d.code)),v2:(d.stage),v3:(Number(d.level))}))}</option>`).join("")}</select></label><label class="expedition-checkbox"><input type="checkbox" data-expedition-public checked> ${escapeHtml(gameT("rest.d7e610b552e9"))}</label><button type="button" class="btn-primary" data-expedition-create>${escapeHtml(gameT("rest.a79be6ec9e15"))}</button>
    <label>${escapeHtml(gameT("rest.1efbeaeaa08e"))}<input data-expedition-code maxlength="12" placeholder="${escapeAttr(gameT("rest.09aa6943e5e2"))}" autocomplete="off"></label><button type="button" class="btn-secondary" data-expedition-code-join>${escapeHtml(gameT("rest.3a35a9551aef"))}</button><p class="expedition-note">${escapeHtml(gameT("rest.88230f42621a"))}</p></div>
</section><section class="expedition-room-column" data-expedition-room></section></div><div class="expedition-secondary-grid">    <details class="card expedition-challenges"><summary>${escapeHtml(gameT("rest.58df16e94df2"))}</summary>${data.catalog.map(d => `<h3>${escapeHtml(gameContentField(d, "name"))}</h3><p>${escapeHtml(gameT("rest.90f3efb187dd", {v1:(d.stage),v2:(Number(d.level)),v3:(Number(d.bits)),v4:(Number(d.chests))}))}</p>${d.encounters.map((e,i) => `<p>${i+1}. ${escapeHtml(gameContentField(e, "name"))}: ${e.enemies.map(n => gameT("rest.b38b439c2aad", {v0:(gameContentField(n, "name")),v1:(Number(n.stats.hp)),v2:(Number(n.stats.attack)),v3:(Number(n.stats.defense))})).join(" + ")}</p>`).join("")}`).join("")}<p class="expedition-note">${escapeHtml(gameT("rest.6122538c12df"))}</p></details>
    <div class="card"><h3>${escapeHtml(gameT("rest.add1eba36683"))}</h3>${listing(data.publicRooms,gameT("rest.19e484fb41c7"))}</div><div class="card"><h3>${escapeHtml(gameT("rest.46670a122321"))}</h3>${listing(data.recent,gameT("rest.b4c825dfb704"))}</div></div>`;
}

function renderExpeditionRoom(room, playerId) {
  const me = room.members.find(m => m.playerId === playerId);
  const leader = room.leaderId === playerId;
  const open = room.status === "OPEN";
  const canStart = open && leader && room.members.length >= 2 && room.members.every(m => m.ready);
  const result = room.result;
  return `<div class="card expedition-room"><p class="expedition-kicker">${escapeHtml(gameT("rest.f3f2d17005f9", {v0:(room.code)}))}</p><h3>${escapeHtml(expeditionDifficultyLabel(room.difficulty))} · ${escapeHtml(expeditionStatusLabel(room.status))}</h3><p class="expedition-note">${escapeHtml(gameT("rest.7b28e3480118", {v3:(new Date(room.expiresAt).toLocaleString(getGameLocale()))}))}</p>
    <div class="expedition-room-roster-heading"><h4>${escapeHtml(gameT("rest.c48ef2f29bd9"))}</h4><span>${escapeHtml(gameT("rest.240f7399926f", {v5:(room.members.length)}))}</span></div>
    <div class="expedition-members">${room.members.map(m => `<article class="expedition-member ${m.ready ? 'is-ready' : ''}"><div class="expedition-member-top"><span class="expedition-member-avatar" aria-hidden="true">◈</span><span class="expedition-member-role">${m.playerId === room.leaderId ? gameT("rest.0e67ba4b886b") : gameT("rest.4805a2c82bb8")}</span></div><strong class="expedition-member-username">${escapeHtml(m.username)}</strong><div class="expedition-member-partner"><strong>${escapeHtml(m.digimonName || gameT("rest.1e2dedfdd1ee"))}</strong><span>${escapeHtml(gameT("rest.3d9fb9f1fdf9", {v4:(m.stage || "—"),v5:(Number(m.level || 0))}))}</span></div><dl class="expedition-member-stats"><div><dt>${escapeHtml(gameT("rest.78591189400c"))}</dt><dd>${Number(m.baseHp || 0)}</dd></div><div><dt>${escapeHtml("ATK")}</dt><dd>${Number(m.baseAttack || 0)}</dd></div><div><dt>${escapeHtml("DEF")}</dt><dd>${Number(m.baseDefense || 0)}</dd></div></dl><span class="expedition-member-ready">${m.ready ? gameT("rest.7e42184724d4") : gameT("rest.00c24f1b952b")}</span></article>`).join("")}${Array.from({length:Math.max(0,3-room.members.length)},()=>`<article class="expedition-empty-slot"><span aria-hidden="true">+</span><strong>${escapeHtml(gameT("rest.ccc88effc602"))}</strong><p>${escapeHtml(gameT("rest.930425246d19"))}</p></article>`).join("")}</div>
    ${open ? `<div class="expedition-actions">${me ? `<button type="button" class="btn-primary" data-expedition-ready>${me.ready ? gameT("rest.60d05cbf157e") : gameT("rest.8a4116d5a3ad")}</button><button type="button" class="btn-secondary" data-expedition-leave>${leader ? gameT("rest.fb8c2ef53415") : gameT("rest.ec7c22bc3284")}</button>` : `<button type="button" class="btn-primary" data-expedition-join>${escapeHtml(gameT("rest.12f061379bc2"))}</button>`}${leader ? `<button type="button" class="btn-primary" data-expedition-start ${canStart ? '' : 'disabled'}>${escapeHtml(gameT("rest.d024bb9a8e82"))}</button>` : ''}</div><p class="expedition-note">${escapeHtml(gameT("rest.5e3a085fd411"))}</p>` : ''}
    ${result ? `<div class="expedition-result"><h3>${result.won ? gameT("rest.42e9e1ef5380") : gameT("rest.a55c2613e0ea")}</h3><p>${result.won ? gameT("rest.e5d9d1a458a2", {v0:(Number(result.bits)),v1:(Number(result.chests))}) : gameT("rest.42ae1c81bf56")}</p><h4>${escapeHtml(gameT("rest.b2ec158ef8dc"))}</h4>${result.members.map(m => `<p><strong>${escapeHtml(m.username)} · ${escapeHtml(gameContentField(m, "name"))}</strong><span>${escapeHtml(gameT("rest.bec761ecedb2", {v2:(Number(m.remainingHp)),v3:(Number(m.maxHp)),v4:(m.remainingHp <= 0 ? gameT("rest.ea7aae5f9711") : '')}))}</span></p>`).join("")}
    ${result.waves.map((w,i) => `<details><summary>${escapeHtml(gameT("rest.e66cef553fa3", {v0:(i+1),v1:(gameContentField(w, "name")),v2:(w.won ? gameT("rest.fdaa95bd59c0") : gameT("rest.c3ce59dcc3dc")),v3:(Number(w.rounds))}))}</summary>${result.members.map((m,j) => `<p>${escapeHtml(gameT("rest.af6fb3f1532a", {v0:(gameContentField(m, "name")),v1:(Number(w.remainingHp[j])),v2:(Number(m.maxHp))}))}</p>`).join("")}<p>HP dos inimigos: ${w.enemyRemainingHp.map((hp,j) => `${escapeHtml(gameContentField(w.enemies?.[j], "name") || gameT("rest.ec79d2d9d56e"))} ${Number(hp)}/${Number(w.enemies?.[j]?.stats.hp || 0)}`).join(" · ")}</p></details>`).join("")}</div>` : ''}</div>`;
}
