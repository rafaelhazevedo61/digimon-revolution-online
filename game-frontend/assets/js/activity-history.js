let activityHistoryGeneration = 0;
const ACTIVITY_HISTORY_TYPES = {
  MISSION: ["Missões", "🧭"], BOSS: ["Chefes", "⚔"], CHEST: ["Baús", "▣"],
  TOWER: ["Torre", "♜"], EQUIPMENT: ["Equipamentos", "⚒"], ACHIEVEMENT: ["Conquistas", "🏆"],
  EXPEDITION: ["Expedições cooperativas", "◈"], CLAN: ["Missões de clã", "⚑"]
};

async function renderActivityHistoryPage() {
  showBottomNav("more");
  const generation = ++activityHistoryGeneration;
  document.getElementById("app").innerHTML = `<div class="page-container activity-history-container"><section id="activity-history" class="activity-history">
    <header class="activity-history-header"><div><p class="activity-history-kicker">Sua jornada em registros</p><h2>Histórico de atividades</h2><p>Recompensas, desafios e aprimoramentos da sua conta.</p></div><button type="button" class="btn-secondary" data-history-refresh>Atualizar</button></header>
    <form class="activity-history-filters"><label>Atividade<select data-history-type><option value="ALL">Todas</option>${Object.entries(ACTIVITY_HISTORY_TYPES).map(([key,[name]])=>`<option value="${key}">${name}</option>`).join("")}</select></label><label>De<input type="date" data-history-from></label><label>Até<input type="date" data-history-to></label><button type="submit" class="btn-primary">Aplicar filtros</button></form>
    <p class="activity-history-note" data-history-retention>Horários e períodos em São Paulo. Registros a partir da implantação deste histórico.</p>
    <div data-history-list aria-live="polite"></div><nav class="activity-history-pagination" aria-label="Paginação do histórico"><button type="button" class="btn-secondary" data-history-prev disabled>Anterior</button><span data-history-page>Página 1</span><button type="button" class="btn-secondary" data-history-next disabled>Próxima</button></nav>
  </section></div>`;
  const root = document.getElementById("activity-history");
  const live = () => root.isConnected && generation === activityHistoryGeneration;
  let serial = 0, cursors = [null], next = null;
  const type = root.querySelector("[data-history-type]"), from = root.querySelector("[data-history-from]"), to = root.querySelector("[data-history-to]");
  const previous = root.querySelector("[data-history-prev]"), following = root.querySelector("[data-history-next]");
  const list = root.querySelector("[data-history-list]");
  const load = async () => {
    const request = ++serial;
    previous.disabled = true; following.disabled = true;
    list.setAttribute("aria-busy", "true"); list.innerHTML = '<div class="activity-history-empty" role="status">Carregando suas atividades…</div>';
    const query = new URLSearchParams({ type: type.value, size: "20" });
    if (from.value) query.set("from", from.value); if (to.value) query.set("to", to.value);
    if (cursors[cursors.length - 1]) query.set("cursor", cursors[cursors.length - 1]);
    try {
      const data = await apiGet(`/players/me/activities?${query}`);
      if (!live() || request !== serial) return;
      next = data.nextCursor;
      if (!from.value) from.value = data.from; if (!to.value) to.value = data.to;
      root.querySelector("[data-history-retention]").textContent = `Disponível por até ${data.retentionDays} dias. Horários e períodos em São Paulo. Eventos anteriores à implantação não são importados.`;
      list.innerHTML = data.entries.length ? '<div class="activity-history-timeline">' + data.entries.map(renderActivityHistoryEntry).join("") + '</div>' : '<div class="activity-history-empty"><strong>Nenhuma atividade neste período.</strong><p>As próximas atividades compatíveis aparecerão aqui. Experimente outro período ou tipo.</p></div>';
      root.querySelector("[data-history-page]").textContent = `Página ${cursors.length} · ${data.entries.length} registro(s)`;
      previous.disabled = cursors.length <= 1; following.disabled = !next;
    } catch (_) {
      if (!live() || request !== serial) return;
      next = null;
      list.innerHTML = '<div class="activity-history-empty"><p role="alert">Não foi possível carregar o histórico.</p><button type="button" class="btn-secondary" data-history-retry>Tentar novamente</button></div>';
      list.querySelector("[data-history-retry]").onclick = load;
      previous.disabled = cursors.length <= 1;
    } finally { if (live() && request === serial) list.removeAttribute("aria-busy"); }
  };
  const reset = () => { cursors = [null]; next = null; return load(); };
  root.querySelector("form").onsubmit = event => { event.preventDefault(); reset(); };
  root.querySelector("[data-history-refresh]").onclick = reset;
  previous.onclick = () => { if (cursors.length > 1) { cursors.pop(); load(); } };
  following.onclick = () => { if (next) { cursors.push(next); load(); } };
  await load();
}

function renderActivityHistoryEntry(entry) {
  const category = ACTIVITY_HISTORY_TYPES[entry.type] || ["Atividade", "◈"];
  const when = new Date(entry.occurredAt);
  const date = Number.isNaN(when.getTime()) ? "Data indisponível" : when.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  return `<article class="activity-history-entry"><div class="activity-history-icon" aria-hidden="true">${category[1]}</div><div class="activity-history-copy"><div class="activity-history-topline"><span>${category[0]}</span><time datetime="${escapeAttr(entry.occurredAt)}">${escapeHtml(date)}</time></div><h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.summary)}</p>${entry.details.length ? `<details><summary>Ver detalhes (${entry.details.length})</summary><ul>${entry.details.map(detail=>`<li>${escapeHtml(detail)}</li>`).join("")}</ul></details>` : ''}</div></article>`;
}
