let mailFolder = "inbox";
let mailPage = 0;
const mailPageSize = 10;

function renderMailPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container mail-page-container">
      <header class="mail-page-header">
        <div class="mail-header-copy">
          <button class="mail-back-link" onclick="navigateTo('more')"><span aria-hidden="true">←</span> ${escapeHtml(gameT("rest.509aa0e86030"))}</button>
          <p class="mail-eyebrow">${escapeHtml(gameT("rest.507eb9c1300e"))}</p>
          <h1 class="mail-page-title">${escapeHtml(gameT("play.correio"))}</h1>
          <p class="mail-page-subtitle">${escapeHtml(gameT("rest.2778ab85ddc7"))}</p>
        </div>
        <div class="mail-header-actions">
          <button class="mail-compose-button" type="button" onclick="mailOpenCompose()"><span aria-hidden="true">＋</span> ${escapeHtml(gameT("rest.0da972441712"))}</button>
        </div>
      </header>

      <div class="mail-layout">
        <aside class="mail-sidebar">
          <section class="mail-side-card">
            <div class="mail-side-heading"><p class="mail-section-eyebrow">${escapeHtml(gameT("rest.c7f81ce86305"))}</p><span class="mail-side-mark" aria-hidden="true">⌁</span></div>
            <button class="mail-side-link" type="button" onclick="mailOpenCompose()"><span>＋</span> ${escapeHtml(gameT("rest.1eeb65c7adb1"))} <b>→</b></button>
          </section>
          <section class="mail-side-card mail-side-highlight">
            <div class="mail-side-heading"><p class="mail-section-eyebrow mail-section-eyebrow-cyan">${escapeHtml(gameT("play.visao.geral"))}</p><span class="mail-side-mark" aria-hidden="true">✦</span></div>
            <div class="mail-side-stat"><strong id="mail-unread-side">--</strong><span>${escapeHtml(gameT("play.mensagens.nao.lidas"))}</span></div>
            <p>${escapeHtml(gameT("rest.b061b2f83037"))}</p>
          </section>
        </aside>

        <main class="mail-main-column">
          <section class="mail-inbox-surface">
            <div class="mail-toolbar">
              <div class="mail-folder-tabs" id="mail-folder-tabs" role="tablist" aria-label="${escapeAttr(gameT("rest.e71269a80f5e"))}">
                <button class="mail-folder-tab ${mailFolder === "inbox" ? "is-active" : ""}" data-folder="inbox" role="tab" aria-selected="${mailFolder === "inbox"}" onclick="mailSetFolder('inbox')"><span class="mail-folder-icon" aria-hidden="true">⌑</span><span>${escapeHtml(gameT("rest.73f83108cf33"))}</span></button>
                <button class="mail-folder-tab ${mailFolder === "sent" ? "is-active" : ""}" data-folder="sent" role="tab" aria-selected="${mailFolder === "sent"}" onclick="mailSetFolder('sent')"><span class="mail-folder-icon" aria-hidden="true">↗</span><span>${escapeHtml(gameT("rest.422b6c14f240"))}</span></button>
              </div>
              <div class="mail-bulk-actions" id="mail-bulk-actions">
                <button id="mail-mark-all-read" class="mail-action-button" type="button" onclick="mailMarkAllRead()"><span aria-hidden="true">✓</span> ${escapeHtml(gameT("rest.c785fbae83ba"))}</button>
                <button id="mail-delete-all" class="mail-action-button mail-action-danger" type="button" onclick="mailAskDeleteAll()"><span aria-hidden="true">⌫</span> ${escapeHtml(gameT("rest.4800ee04dcf0"))}</button>
              </div>
            </div>
            <div class="mail-list-heading">
              <div><p class="mail-section-eyebrow">${mailFolder === "inbox" ? gameT("rest.88adb0e2fc58") : gameT("rest.7c508dfe15a6")}</p><h2 id="mail-list-title">${mailFolder === "inbox" ? gameT("rest.6ed2ed94cfa8") : gameT("rest.8344e62a276c")}</h2></div>
              <span class="mail-list-count" id="mail-list-count">${escapeHtml(gameT("rest.9e0a4030b889"))}</span>
            </div>
            <div id="mail-list" class="mail-list">
              <div class="mail-loading-state"><span class="mail-loading-orb"></span><span>${escapeHtml(gameT("rest.b022ac3fb252"))}</span></div>
            </div>
          </section>
          <div id="mail-pagination" class="mail-pagination"></div>
        </main>
      </div>
      <div id="mail-modal-root"></div>
    </div>
  `;

  mailPage = 0;
  mailUpdateMarkAllReadButton();
  mailLoadFolder();
  mailRefreshUnreadCount();
}

function mailUpdateMarkAllReadButton() {
  const button = document.getElementById("mail-mark-all-read");
  const deleteButton = document.getElementById("mail-delete-all");
  if (button) button.classList.toggle("hidden", mailFolder !== "inbox");
  if (deleteButton) deleteButton.classList.remove("hidden");
}

async function mailMarkAllRead() {
  const button = document.getElementById("mail-mark-all-read");
  if (!button || mailFolder !== "inbox") return;
  button.disabled = true;
  button.textContent = gameT("rest.83a40a6b375a");
  try {
    const result = await apiPost("/mail/read-all", {});
    const markedCount = Number(result.markedCount || 0);
    showToast(
      markedCount > 0
        ? gameT("rest.b3bd574f9fe5", {v0:(markedCount)})
        : gameT("rest.8e2fda34aaca"),
      "success"
    );
    await mailLoadFolder();
    await mailRefreshUnreadCount();
  } catch (err) {
    showToast(err.message, "error");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = gameT("rest.5dacc5980c5c");
    }
  }
}

async function mailRefreshUnreadCount() {
  const countEl = document.getElementById("mail-unread-side");
  try {
    const result = await apiGet("/mail/unread-count");
    const count = Number(result.count || 0);
    if (countEl) countEl.textContent = count;
    const shortcutCount = document.getElementById("mail-more-unread");
    if (shortcutCount) {
      shortcutCount.textContent = count > 99 ? "99+" : String(count);
      shortcutCount.classList.toggle("hidden", count === 0);
    }
    return count;
  } catch (err) {
    if (countEl) countEl.textContent = "0";
    return 0;
  }
}

function mailSetFolder(folder) {
  mailFolder = folder === "sent" ? "sent" : "inbox";
  mailPage = 0;
  mailUpdateMarkAllReadButton();
  document.querySelectorAll("#mail-folder-tabs [data-folder]").forEach(button => {
    const active = button.dataset.folder === mailFolder;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  const heading = document.getElementById("mail-list-title");
  const eyebrow = heading?.previousElementSibling;
  if (heading) heading.textContent = mailFolder === "inbox" ? gameT("rest.6ed2ed94cfa8") : gameT("rest.8344e62a276c");
  if (eyebrow) eyebrow.textContent = mailFolder === "inbox" ? gameT("rest.88adb0e2fc58") : gameT("rest.7c508dfe15a6");
  mailLoadFolder();
}

async function mailLoadFolder() {
  const list = document.getElementById("mail-list");
  if (!list) return;
  list.innerHTML = `<div class="card animate-pulse"><div class="h-40"></div></div>`;

  try {
    const result = await apiGet(`/mail/${mailFolder}?page=${mailPage}&size=${mailPageSize}`);
    mailRenderList(result);
  } catch (err) {
    list.innerHTML = `<div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div>`;
    const pagination = document.getElementById("mail-pagination");
    if (pagination) pagination.innerHTML = "";
  }
}

function mailRenderList(result) {
  const list = document.getElementById("mail-list");
  if (!list) return;
  const messages = result.content || [];
  const totalMessages = Number(result.totalElements ?? messages.length);
  const countEl = document.getElementById("mail-list-count");
  if (countEl) countEl.textContent = `${totalMessages} ${totalMessages === 1 ? "mensagem" : "mensagens"}`;

  if (messages.length === 0) {
    list.innerHTML = `
      <div class="mail-empty-state">
        <span class="mail-empty-icon" aria-hidden="true">⌁</span>
        <strong>${mailFolder === "inbox" ? gameT("rest.9bf5f7832e9d") : gameT("rest.43c346249341")}</strong>
        <p>${mailFolder === "inbox" ? gameT("rest.7d236d3ee835") : gameT("rest.7d4042f7a491")}</p>
        ${mailFolder === "sent" ? `<button class="mail-empty-action" type="button" onclick="mailOpenCompose()">${escapeHtml(gameT("rest.c96eb43249a4"))}</button>` : ""}
      </div>
    `;
  } else {
    list.innerHTML = messages.map(mailRenderSummary).join("");
  }

  mailRenderPagination(result);
}

function mailRenderSummary(message) {
  const isUnread = mailFolder === "inbox" && !message.read;
  const otherPlayer = mailFolder === "inbox" ? message.senderUsername : message.recipientUsername;
  const messageTypeLabels = { PLAYER: gameT("rest.a87c0c205c1d"), SYSTEM: gameT("rest.c004160342cd"), AUCTION: gameT("shortcut.auction-house"), CLAN: gameT("rest.6bdd17e9215f"), EVENT: gameT("rest.9383be4ba104"), ADMIN: gameT("rest.855dc3dcbe0a") };
  const originLabel = messageTypeLabels[message.messageType] || gameT("rest.eaffb6306dc5");
  const isSystem = message.messageType === "SYSTEM";
  const systemClass = isSystem ? "is-system" : "";
  const actionLabel = message.actionType === "CLAN_INVITE" || message.actionType === "EVENT_REWARD_CLAIM"
    ? `<span class="mail-message-action">${escapeHtml(gameT("rest.e37bd0d78f55"))}</span>`
    : "";
  const icon = isUnread ? "✉" : message.actionType ? "!" : message.messageType === "PLAYER" ? "↗" : "✦";
  const subject = gameMailText(message,"subject") || gameT("rest.ea31011324e9");

  return `
    <button class="mail-message-card ${isUnread ? "is-unread" : ""} ${systemClass}" type="button" onclick="mailOpen('${message.id}')" aria-label="${escapeAttr(gameT("rest.1c7671f50304", {v3:(subject)}))}">
      <span class="mail-message-icon ${isUnread ? "is-unread" : ""} ${systemClass}" aria-hidden="true">${icon}</span>
      <span class="mail-message-content">
        <span class="mail-message-topline"><span class="mail-message-origin">${originLabel}</span><time>${mailFormatDate(message.createdAt)}</time></span>
        <span class="mail-message-title-row"><strong class="mail-message-subject">${escapeHtml(subject)}</strong>${isUnread ? `<span class="mail-message-unread">${escapeHtml(gameT("rest.419e4009477c"))}</span>` : ""}</span>
        <span class="mail-message-participant"><span>${mailFolder === "inbox" ? gameT("rest.6b98c9b52824") : gameT("rest.9dd38294a0c6")}</span> ${escapeHtml(otherPlayer || gameT("rest.c004160342cd"))}</span>
        <span class="mail-message-footer">${actionLabel}<span class="mail-message-open">${escapeHtml(gameT("rest.b4812b59a33b"))} <b aria-hidden="true">→</b></span></span>
      </span>
    </button>
  `;
}

function mailRenderPagination(result) {
  const pagination = document.getElementById("mail-pagination");
  if (!pagination) return;
  const totalPages = Number(result.totalPages || 0);
  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  pagination.innerHTML = `
    <button class="mail-pagination-button ${mailPage <= 0 ? "is-disabled" : ""}" type="button" onclick="mailChangePage(-1)" ${mailPage <= 0 ? "disabled" : ""}>${escapeHtml(gameT("rest.87b0f80933cd"))}</button>
    <span class="mail-pagination-label">${escapeHtml(gameT("rest.175addb90496", {v3:(mailPage + 1),v4:(totalPages)}))}</span>
    <button class="mail-pagination-button ${mailPage >= totalPages - 1 ? "is-disabled" : ""}" type="button" onclick="mailChangePage(1)" ${mailPage >= totalPages - 1 ? "disabled" : ""}>${escapeHtml(gameT("rest.55175a216b97"))}</button>
  `;
}

function mailChangePage(delta) {
  mailPage = Math.max(0, mailPage + delta);
  mailLoadFolder();
}

async function mailOpen(messageId) {
  try {
    let message = await apiGet(`/mail/${messageId}`);
    if (mailFolder === "inbox" && !message.read) {
      message = await apiPost(`/mail/${messageId}/read`, {});
      mailRefreshUnreadCount();
    }
    mailShowMessageModal(message);
    mailLoadFolder();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function mailAuctionBodyMarkup(message) {
  const isPurchase = message.actionType === "PURCHASE_COMPLETED_BUYER";
  const isSale = message.actionType === "PURCHASE_COMPLETED_SELLER";
  if (!isPurchase && !isSale) return escapeHtml(message.body).replace(/\n/g, "<br>");

  return String(message.body || "").split("\n").map(line => {
    const escaped = escapeHtml(message.messageType === "PLAYER" ? line : gameContentDetail(line));
    if (!line.trim()) return "<br>";
    if (line.startsWith("A compra")) return `<p class="font-bold text-cyan-300">${escaped}</p>`;
    if (line.startsWith("A venda")) return `<p class="font-bold text-emerald-300">${escaped}</p>`;
    if (line.startsWith("Item: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.ab12e73f5e9f"))}</span> <strong class="text-violet-200">${escapeHtml(line.slice(6))}</strong></p>`;
    if (line.startsWith("Quantidade: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.8afb81ca3099"))}</span> <strong class="text-slate-200">${escapeHtml(line.slice(12))}</strong></p>`;
    if (line.startsWith("Comprador: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.e88f8428a858"))}</span> <strong class="text-amber-200">${escapeHtml(line.slice(11))}</strong></p>`;
    if (line.startsWith("Valor total: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.c3d4d6a53ac7"))}</span> <strong class="text-red-300">${escapeHtml(line.slice(12))}</strong></p>`;
    if (line.startsWith("Valor bruto: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.4992adbc4f97"))}</span> <strong class="text-emerald-300">${escapeHtml(line.slice(12))}</strong></p>`;
    if (line.startsWith("Comissão: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.fd8cf17fcc20"))}</span> <strong class="text-red-300">${escapeHtml(line.slice(9))}</strong></p>`;
    if (line.startsWith("Valor líquido recebido: ")) return `<p><span class="text-slate-400">${escapeHtml(gameT("rest.8505d58b8561"))}</span> <strong class="text-emerald-300">${escapeHtml(line.slice(24))}</strong></p>`;
    if (line.startsWith("O item já foi")) return `<p class="text-cyan-200">${escaped}</p>`;
    return `<p>${escaped}</p>`;
  }).join("");
}

function mailSystemBodyMarkup(message) {
  const subject = String(message.subject || "").toLowerCase();
  const actionType = String(message.actionType || "").toUpperCase();
  const isMission = actionType === "MISSION_AUTOMATION_RESUME" || subject.includes("missão");
  const isIncubation = actionType === "INCUBATION_AUTOMATION_RESUME" || subject.includes("incubação");
  if (!isMission && !isIncubation) return escapeHtml(message.body || "").replace(/\n/g, "<br>");
  const title = isMission ? gameT("rest.3d65b5033ff4") : gameT("rest.e66fba9c40b3");
  const rawBody = String(message.body || "");
  const itemMatch = rawBody.match(/item [\"'](.+?)[\"'] atingiu/i);
  const itemName = itemMatch ? itemMatch[1] : null;
  const reason = isMission
    ? (itemName
      ? escapeHtml(gameT("errors.stack.item",{name:itemName}))
      : gameT("rest.4299476c6be8"))
    : gameT("rest.03a56cc78532");
  const impact = isMission
    ? gameT("rest.e6871de0861d")
    : gameT("rest.d2470502afae");
  const action = isMission
    ? gameT("rest.e66083ae1ae1")
    : gameT("rest.056cd9603082");
  return `
    <div class="mail-system-alert-heading"><span class="mail-system-alert-icon" aria-hidden="true">⚠</span><div><p class="mail-system-kicker">${escapeHtml(gameT("play.atencao.necessaria"))}</p><h4>${title}</h4></div></div>
    <div class="mail-system-message-section mail-system-message-reason"><span class="mail-system-section-label">${escapeHtml(gameT("rest.cbeec536b2f8"))}</span><p>${reason}</p></div>
    <div class="mail-system-message-section mail-system-message-impact"><span class="mail-system-section-label">${escapeHtml(gameT("rest.a74fa41b65ce"))}</span><p>${impact}</p></div>
    <div class="mail-system-message-section mail-system-message-action"><span class="mail-system-section-label">${escapeHtml(gameT("rest.3c4257198e67"))}</span><p>${action}</p></div>
  `;
}

function mailShowMessageModal(message) {
  const root = document.getElementById("mail-modal-root");
  if (!root) return;
  const isSystem = message.messageType === "SYSTEM";
  const modalClass = isSystem ? "mail-system-message-modal" : "";
  const actionMarkup = message.actionType === "CLAN_INVITE" ? `
    <div class="card-sm mt-4 border-cyan-800 bg-cyan-950/20">
      <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.7fc13262232e"))}</p>
      <div class="grid grid-cols-2 gap-2">
        <button class="btn-secondary w-full" onclick="mailProcessAction('${message.id}', 'DECLINE')">${escapeHtml(gameT("rest.34d9f2bda1ac"))}</button>
        <button class="btn-primary w-full" onclick="mailProcessAction('${message.id}', 'ACCEPT')">${escapeHtml(gameT("rest.bb569b964b47"))}</button>
      </div>
    </div>
  ` : message.actionType === "EVENT_REWARD_CLAIM" ? `
    <div class="card-sm mt-4 border-amber-800 bg-amber-950/20">
      <p class="text-xs text-slate-400 mb-2">${escapeHtml(gameT("rest.e54f0702f52c"))}</p>
      <button class="btn-primary w-full" onclick="mailProcessAction('${message.id}', 'CLAIM')">${escapeHtml(gameT("rest.7ba5bc4e1875"))}</button>
    </div>
  ` : "";
  root.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" id="mail-message-modal">
      <div class="card w-full max-w-lg max-h-[85vh] overflow-y-auto ${modalClass}" role="dialog" aria-modal="true" aria-labelledby="mail-message-title">
        <div class="flex items-start justify-between gap-3 mb-4">
          <div>
            <p class="text-xs uppercase tracking-wider ${isSystem ? "text-violet-300" : "text-cyan-300"}">${isSystem ? gameT("rest.f8d10d3f2a47") : gameT("play.correio")}</p>
            <h3 class="text-lg font-bold ${isSystem ? "text-violet-100" : ""}" id="mail-message-title">${escapeHtml(gameMailText(message,"subject"))}</h3>
          </div>
          <button class="text-slate-400 text-xl" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="mailCloseModal()">${escapeHtml("×")}</button>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-4">
          <p>${escapeHtml(gameT("rest.c17818b3180d"))} <strong class="text-slate-200">${escapeHtml(message.senderUsername || gameT("rest.c004160342cd"))}</strong></p>
          <p>${escapeHtml(gameT("rest.38a283d47d21"))} <strong class="text-slate-200">${escapeHtml(message.recipientUsername || gameT("rest.281007a88312"))}</strong></p>
          <p class="col-span-2">${mailFormatDate(message.createdAt)}</p>
        </div>
        <div class="rounded-lg ${isSystem ? "mail-system-message-body" : "bg-slate-900/70 border border-slate-700"} p-4 text-sm text-slate-200 break-words space-y-1">${isSystem ? mailSystemBodyMarkup(message) : mailAuctionBodyMarkup(message)}</div>
        <p class="text-xs text-slate-500 mt-3">${escapeHtml(gameT("rest.4da5007270cb"))}</p>
        ${actionMarkup}
        <div class="grid grid-cols-2 gap-2 mt-4">
          <button class="btn-sm w-full" onclick="mailCloseModal()">${escapeHtml(gameT("play.fechar"))}</button>
          <button class="btn-sm w-full text-red-300" onclick="mailAskDelete('${message.id}')">${escapeHtml(gameT("rest.8e7c1314fe0b"))}</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("mail-message-modal").addEventListener("click", event => {
    if (event.target.id === "mail-message-modal") mailCloseModal();
  });
}

function mailOpenCompose() {
  const root = document.getElementById("mail-modal-root");
  if (!root) return;
  root.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" id="mail-compose-modal">
      <div class="card w-full max-w-lg" role="dialog" aria-modal="true" aria-labelledby="mail-compose-title">
        <div class="flex items-start justify-between gap-3 mb-4">
          <div>
            <p class="text-xs uppercase tracking-wider text-cyan-300">${escapeHtml(gameT("play.correio"))}</p>
            <h3 class="text-lg font-bold" id="mail-compose-title">${escapeHtml(gameT("rest.0da972441712"))}</h3>
          </div>
          <button class="text-slate-400 text-xl" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="mailCloseModal()">${escapeHtml("×")}</button>
        </div>
        <form onsubmit="mailSubmitCompose(event)" class="space-y-3">
          <label class="block text-sm">
            <span class="text-slate-300">${escapeHtml(gameT("rest.1df205431903"))}</span>
            <input id="mail-recipient" class="w-full mt-1 px-3 py-2 rounded-lg text-sm text-white" style="background:#1e293b;border:1px solid #334155" maxlength="30" required placeholder="${escapeAttr(gameT("rest.b644477e0672"))}" oninput="mailClearRecipientError()">
            <p id="mail-recipient-error" class="hidden text-xs text-red-300 mt-1" role="alert"></p>
          </label>
          <label class="block text-sm">
            <span class="text-slate-300">${escapeHtml(gameT("rest.5e8204224348"))}</span>
            <input id="mail-subject" class="w-full mt-1 px-3 py-2 rounded-lg text-sm text-white" style="background:#1e293b;border:1px solid #334155" maxlength="80" required placeholder="${escapeAttr(gameT("rest.f1c52655b90a"))}">
          </label>
          <label class="block text-sm">
            <span class="text-slate-300">${escapeHtml(gameT("rest.eaffb6306dc5"))}</span>
            <textarea id="mail-body" class="w-full mt-1 px-3 py-2 rounded-lg text-sm text-white min-h-32" style="background:#1e293b;border:1px solid #334155" maxlength="1000" required placeholder="${escapeAttr(gameT("rest.a4f2a96c97e0"))}"></textarea>
          </label>
          <div class="grid grid-cols-2 gap-2 pt-2">
            <button type="button" class="btn-sm w-full" onclick="mailCloseModal()">${escapeHtml(gameT("play.cancelar"))}</button>
            <button type="submit" class="btn-primary w-full" id="mail-send-button">${escapeHtml(gameT("rest.a91a95517c03"))}</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.getElementById("mail-compose-modal").addEventListener("click", event => {
    if (event.target.id === "mail-compose-modal") mailCloseModal();
  });
}

async function mailSubmitCompose(event) {
  event.preventDefault();
  const button = document.getElementById("mail-send-button");
  const payload = {
    recipientUsername: document.getElementById("mail-recipient").value,
    subject: document.getElementById("mail-subject").value,
    body: document.getElementById("mail-body").value
  };
  if (button) {
    button.disabled = true;
    button.textContent = gameT("cycle.enviando");
  }

  try {
    await apiPost("/mail", payload);
    mailCloseModal();
    showToast(gameT("rest.8467e9971be4"));
    if (mailFolder === "sent") mailLoadFolder();
  } catch (err) {
    const message = mailTranslateError(err);
    const recipientInput = document.getElementById("mail-recipient");
    if (recipientInput && message.code === "recipient-not-found") {
      mailShowRecipientError(message.text);
      recipientInput.focus();
    }
    showToast(message.text, "error");
    if (button) {
      button.disabled = false;
      button.textContent = gameT("rest.a91a95517c03");
    }
  }
}

async function mailProcessAction(messageId, action) {
  try {
    const result = await apiPost(`/mail/${messageId}/action`, { action });
    mailCloseModal();
    showToast(result.message || gameT("rest.bc8acfd4780f"), result.completed ? "success" : "error");
    await mailLoadFolder();
    await mailRefreshUnreadCount();
    if (result.completed && action === "CLAIM") {
      await mailOpen(messageId);
    }
  } catch (err) {
    showToast(err.message, "error");
  }
}

function mailAskDelete(messageId) {
  const root = document.getElementById("mail-modal-root");
  if (!root) return;
  root.insertAdjacentHTML("beforeend", `
    <div class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70" id="mail-delete-modal">
      <div class="card w-full max-w-sm" role="dialog" aria-modal="true" aria-labelledby="mail-delete-title">
        <p class="text-xs uppercase tracking-wider text-amber-300">${escapeHtml(gameT("play.confirmation"))}</p>
        <h3 class="text-lg font-bold mt-1" id="mail-delete-title">${escapeHtml(gameT("rest.7d5a6254f8ab"))}</h3>
        <p class="text-sm text-slate-400 mt-2">${escapeHtml(gameT("rest.53bef018e733"))}</p>
        <div class="grid grid-cols-2 gap-2 mt-4">
          <button class="btn-sm w-full" onclick="mailCloseDeleteModal()">${escapeHtml(gameT("play.cancelar"))}</button>
          <button class="btn-sm w-full text-red-300" onclick="mailDelete('${messageId}')">${escapeHtml(gameT("rest.8e7c1314fe0b"))}</button>
        </div>
      </div>
    </div>
  `);
}

function mailCloseDeleteModal() {
  const modal = document.getElementById("mail-delete-modal");
  if (modal) modal.remove();
}

async function mailDelete(messageId) {
  try {
    await apiDelete(`/mail/${messageId}`);
    mailCloseModal();
    showToast(gameT("rest.328725c615c9"));
    mailLoadFolder();
    mailRefreshUnreadCount();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function mailAskDeleteAll() {
  const confirmed = await showConfirm(gameT("rest.4d16c90473eb"), { title: gameT("rest.ce647b91489b"), confirmText: gameT("rest.4800ee04dcf0"), danger: true });
  if (!confirmed) return;
  const button = document.getElementById("mail-delete-all");
  if (button) { button.disabled = true; button.textContent = gameT("rest.979251ace2b3"); }
  try {
    const result = await apiDelete("/mail/all");
    const preserved = Number(result.preservedCount || 0);
    showToast(preserved > 0 ? gameT("rest.3db91a74dc91", {v0:(result.deletedCount || 0),v1:(preserved)}) : gameT("rest.73a35efd20ca", {v0:(result.deletedCount || 0)}));
    await mailLoadFolder();
    await mailRefreshUnreadCount();
  } catch (err) {
    showToast(err.message, "error");
  } finally {
    if (button) { button.disabled = false; button.textContent = gameT("rest.4800ee04dcf0"); }
  }
}

function mailShowRecipientError(message) {
  const recipientInput = document.getElementById("mail-recipient");
  const errorEl = document.getElementById("mail-recipient-error");
  if (recipientInput) recipientInput.style.borderColor = "#ef4444";
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }
}

function mailClearRecipientError() {
  const recipientInput = document.getElementById("mail-recipient");
  const errorEl = document.getElementById("mail-recipient-error");
  if (recipientInput) recipientInput.style.borderColor = "#334155";
  if (errorEl) {
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
  }
}

function mailTranslateError(error) {
  const rawMessage = gameMessageSource(error);
  if (/recipient player not found|jogador destinatário não encontrado/i.test(rawMessage)) {
    return {
      code: "recipient-not-found",
      text: gameT("rest.bf01ed1bbe61")
    };
  }
  if (/you cannot send a message to yourself|você não pode enviar uma mensagem para si mesmo/i.test(rawMessage)) {
    return {
      code: "self-recipient",
      text: gameT("rest.8ee80477273a")
    };
  }
  return { code: "generic", text: error?.message || gameT("rest.68d4023eb835") };
}

function mailCloseModal() {
  const root = document.getElementById("mail-modal-root");
  if (root) root.innerHTML = "";
}

function mailFormatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(getGameLocale(), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
