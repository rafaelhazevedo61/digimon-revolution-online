let activityHistoryGeneration = 0;
const ACTIVITY_HISTORY_TYPES = {
  get VIP_SHOP(){return [gameT("vipOrders.historyType"), "🛍"];},
  get MISSION(){return [gameT("play.missoes"), "🧭"];}, get BOSS(){return [gameT("shortcut.bosses"), "⚔"];}, get CHEST(){return [gameT("play.baus"), "▣"];},
  get TOWER(){return [gameT("rest.1f0d54ab6586"), "♜"];}, get EQUIPMENT(){return [gameT("play.equipamentos"), "⚒"];}, get ACHIEVEMENT(){return [gameT("nav.achievements"), "🏆"];},
  get EXPEDITION(){return [gameT("rest.6144883f744c"), "◈"];}, get CLAN(){return [gameT("rest.7fcdfaa576bd"), "⚑"];},
  get MERCHANT(){return [gameT("nav.traveling-merchant"), "⚖"];}, get BIRTH(){return [gameT("rest.7e79b21bb8cb"), "🥚"];}, get EVOLUTION(){return [gameT("rest.cb86f54d412e"), "✦"];},
  get REBIRTH(){return [gameT("play.renascimentos"), "♻"];}, get FRAGMENT_EXCHANGE(){return [gameT("rest.8f0fd02e293f"), "⇄"];}
};

async function renderActivityHistoryPage() {
  showBottomNav("more");
  const generation = ++activityHistoryGeneration;
  document.getElementById("app").innerHTML = `<div class="page-container activity-history-container"><section id="activity-history" class="activity-history">
    <header class="activity-history-header"><div><p class="activity-history-kicker">${escapeHtml(gameT("rest.50e6b3bd3aac"))}</p><h2>${escapeHtml(gameT("nav.activity-history"))}</h2><p>${escapeHtml(gameT("rest.15f55abb5610"))}</p></div><button type="button" class="btn-secondary" data-history-refresh>${escapeHtml(gameT("rest.7ed81fa447b9"))}</button></header>
    <form class="activity-history-filters"><label class="activity-history-search">${escapeHtml(gameT("rest.257a6e58f5a2"))}<input type="search" data-history-search maxlength="100" placeholder="${escapeAttr(gameT("rest.582474badc3c"))}" autocomplete="off"></label><label>${escapeHtml(gameT("rest.c1076fe50624"))}<select data-history-type><option value="ALL">${escapeHtml(gameT("rest.8a3c3440366a"))}</option>${Object.entries(ACTIVITY_HISTORY_TYPES).map(([key,[name]])=>`<option value="${key}">${name}</option>`).join("")}</select></label><label>${escapeHtml(gameT("rest.6b98c9b52824"))}<input type="date" data-history-from></label><label>${escapeHtml(gameT("rest.fc4548003743"))}<input type="date" data-history-to></label><button type="submit" class="btn-primary">${escapeHtml(gameT("rest.ef722a671a09"))}</button></form>
    <p class="activity-history-note" data-history-retention>${escapeHtml(gameT("rest.5555c9257db7"))}</p>
    <div data-history-list aria-live="polite"></div><nav class="activity-history-pagination" aria-label="${escapeAttr(gameT("rest.f096405efeca"))}"><button type="button" class="btn-secondary" data-history-prev disabled>${escapeHtml(gameT("play.anterior"))}</button><span data-history-page>${escapeHtml(gameT("rest.fc830f2220c2"))}</span><button type="button" class="btn-secondary" data-history-next disabled>${escapeHtml(gameT("play.proxima"))}</button></nav>
  </section></div>`;
  const root = document.getElementById("activity-history");
  const live = () => root.isConnected && generation === activityHistoryGeneration;
  let serial = 0, cursors = [null], next = null, applied = null;
  const type = root.querySelector("[data-history-type]"), from = root.querySelector("[data-history-from]"), to = root.querySelector("[data-history-to]");
  const search = root.querySelector("[data-history-search]");
  const previous = root.querySelector("[data-history-prev]"), following = root.querySelector("[data-history-next]");
  const list = root.querySelector("[data-history-list]");
  const load = async () => {
    const request = ++serial;
    previous.disabled = true; following.disabled = true;
    list.setAttribute("aria-busy", "true"); list.innerHTML = `<div class="activity-history-empty" role="status">${escapeHtml(gameT("rest.ee52d8ee259e"))}</div>`;
    if (!applied) applied = { type: type.value, from: from.value, to: to.value, q: search.value.trim() };
    const query = new URLSearchParams({ type: applied.type, size: "20" });
    if (applied.q) query.set("q", applied.q);
    if (applied.from) query.set("from", applied.from); if (applied.to) query.set("to", applied.to);
    if (cursors[cursors.length - 1]) query.set("cursor", cursors[cursors.length - 1]);
    try {
      const data = await apiGet(`/players/me/activities?${query}`);
      if (!live() || request !== serial) return;
      next = data.nextCursor;
      if (!applied.from) { applied.from = data.from; if (!from.value) from.value = data.from; }
      if (!applied.to) { applied.to = data.to; if (!to.value) to.value = data.to; }
      root.querySelector("[data-history-retention]").textContent = gameT("rest.d414c7b0a6ae", {v0:(data.retentionDays)});
      list.innerHTML = data.entries.length ? '<div class="activity-history-timeline">' + data.entries.map(renderActivityHistoryEntry).join("") + '</div>' : `<div class="activity-history-empty"><strong>${escapeHtml(gameT("rest.1624fdbf3382"))}</strong><p>${escapeHtml(gameT("rest.5e7a638ecedf"))}</p></div>`;
      root.querySelector("[data-history-page]").textContent = gameT("rest.631d89f76495", {v0:(cursors.length),v1:(data.entries.length)});
      previous.disabled = cursors.length <= 1; following.disabled = !next;
    } catch (_) {
      if (!live() || request !== serial) return;
      next = null;
      list.innerHTML = `<div class="activity-history-empty"><p role="alert">${escapeHtml(gameT("rest.83b6834fd1a6"))}</p><button type="button" class="btn-secondary" data-history-retry>${escapeHtml(gameT("cycle.tentar.novamente"))}</button></div>`;
      list.querySelector("[data-history-retry]").onclick = load;
      previous.disabled = cursors.length <= 1;
    } finally { if (live() && request === serial) list.removeAttribute("aria-busy"); }
  };
  const reset = () => {
    if (from.value && to.value && from.value > to.value) { from.setCustomValidity(gameT("rest.ee9aa8ebbff0")); from.reportValidity(); return; }
    from.setCustomValidity("");
    applied = null; cursors = [null]; next = null; return load();
  };
  from.oninput = to.oninput = () => from.setCustomValidity("");
  root.querySelector("form").onsubmit = event => { event.preventDefault(); reset(); };
  root.querySelector("[data-history-refresh]").onclick = reset;
  previous.onclick = () => { if (cursors.length > 1) { cursors.pop(); load(); } };
  following.onclick = () => { if (next) { cursors.push(next); load(); } };
  await load();
}

function renderActivityHistoryEntry(entry) {
  const category = ACTIVITY_HISTORY_TYPES[entry.type] || [gameT("rest.c1076fe50624"), "◈"];
  const when = new Date(entry.occurredAt);
  const date = Number.isNaN(when.getTime()) ? gameT("rest.d457ef79d600") : when.toLocaleString(getGameLocale(), { timeZone: "America/Sao_Paulo" });
  return `<article class="activity-history-entry"><div class="activity-history-icon" aria-hidden="true">${category[1]}</div><div class="activity-history-copy"><div class="activity-history-topline"><span>${category[0]}</span><time datetime="${escapeAttr(entry.occurredAt)}">${escapeHtml(date)}</time></div><h3>${escapeHtml(gameContentField(entry, "title"))}</h3><p>${escapeHtml(gameContentField(entry,"summary"))}</p>${entry.details.length ? `<details><summary>${escapeHtml(gameT("rest.c8c7b2cb5f9a", {v0:(entry.details.length)}))}</summary><ul>${entry.details.map(detail=>`<li>${escapeHtml(gameContentDetail(detail))}</li>`).join("")}</ul></details>` : ''}</div></article>`;
}
