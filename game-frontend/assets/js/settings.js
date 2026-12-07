function renderSettingsPage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  app.innerHTML = `
    <div class="page-container settings-menu-page">
      <header class="settings-menu-header">
        <div class="settings-menu-title-wrap">
          <div class="settings-menu-icon">⚙</div>
          <div>
            <p class="settings-eyebrow" data-i18n="settings.eyebrow">${escapeHtml(gameT("nav.settings.desc"))}</p>
            <h2 class="settings-menu-title" data-i18n="nav.settings">${escapeHtml(gameT("nav.settings"))}</h2>
          </div>
        </div>
        <span class="settings-menu-caption" data-i18n="settings.caption">${escapeHtml(gameT("settings.caption"))}</span>
      </header>

      <section class="settings-menu-card">
        <div class="settings-menu-intro">
          <p class="settings-eyebrow" data-i18n="settings.manage">${escapeHtml(gameT("settings.manage"))}</p>
          <p class="settings-menu-description" data-i18n="settings.description">${escapeHtml(gameT("settings.description"))}</p>
        </div>
        <nav class="settings-menu-list" aria-label="${escapeAttr(gameT("settings.options"))}" data-i18n-aria="settings.options">
          ${settingsMenuItem("username", "👤", gameT("rest.59a1635e2a03"), gameT("settings.username.desc"), gameT("more.group.account.title"))}
          ${settingsMenuItem("emailConfirmation", "✉", gameT("settings.emailConfirmation.title"), gameT("settings.emailConfirmation.desc"), "Conta")}
          ${settingsMenuItem("email", "✉", gameT("settings.email.title"), gameT("settings.email.desc"), gameT("more.group.account.title"))}
          ${settingsMenuItem("password", "🔐", gameT("settings.password.title"), gameT("settings.password.desc"), gameT("settings.security"))}
          ${settingsMenuItem("sessions", "🚪", gameT("settings.sessions.title"), gameT("settings.sessions.desc"), gameT("settings.security"))}
          ${settingsMenuItem("language","🌐",gameT("settings.language.title"),gameT("settings.language.desc"),gameT("settings.customization"))}
          ${settingsMenuItem("shortcuts", "⌨", gameT("settings.shortcuts.title"), gameT("settings.shortcuts.desc"), gameT("settings.customization"))}
        </nav>
      </section>

      <p class="settings-menu-footer" data-i18n="settings.footer">${escapeHtml(gameT("settings.footer"))}</p>
    </div>
  `;
  applyGameTranslations(app);
}

function settingsMenuItem(type, icon, title, description, category, comingSoon = false) {
  const action = type === "emailConfirmation" ? "navigateTo('account-email',{mode:'status'})" : type === "language" ? "navigateTo('language')" : type === "shortcuts" ? "settingsShowShortcuts()" : `settingsOpenPanel('${type}')`;
  const categoryKey={Conta:"account","Segurança":"security","Personalização":"customization"}[category];
  return `
    <button type="button" class="settings-menu-item ${comingSoon ? "is-coming-soon" : ""}" onclick="${action}">
      <span class="settings-menu-item-icon" aria-hidden="true">${icon}</span>
      <span class="settings-menu-item-content">
        <span class="settings-menu-item-category" data-i18n="settings.${categoryKey}">${escapeHtml(gameT("settings."+categoryKey,{},category))}</span>
        <span class="settings-menu-item-title" data-i18n="settings.${type}.title">${escapeHtml(gameT("settings."+type+".title",{},title))}</span>
        <span class="settings-menu-item-description" data-i18n="settings.${type}.desc">${escapeHtml(gameT("settings."+type+".desc",{},description))}</span>
      </span>
      <span class="settings-menu-item-arrow" aria-hidden="true">›</span>
      ${comingSoon ? `<span class="settings-coming-soon">${escapeHtml(gameT("rest.0f6dfca7d303"))}</span>` : ""}
    </button>
  `;
}

function settingsOpenPanel(type) {
  const currentEmail = parseJwtPayload(getToken())?.email || gameT("rest.92e0e0a6d8c2");
  const content = {
    username: {
      icon: "👤",
      category: gameT("more.group.account.title"),
      title: gameT("rest.59a1635e2a03"),
      description: gameT("rest.19056359faa6")
    },
    email: {
      icon: "✉",
      category: gameT("more.group.account.title"),
      title: gameT("settings.email.title"),
      description: gameT("rest.cd7346d9a42e")
    },
    password: {
      icon: "🔐",
      category: gameT("settings.security"),
      title: gameT("settings.password.title"),
      description: gameT("rest.67b1421c5ad4")
    },
    sessions: {
      icon: "🚪",
      category: gameT("settings.security"),
      title: gameT("settings.sessions.title"),
      description: gameT("rest.f99bdbb717ba")
    }
  }[type];
  if (!content) return;

  document.getElementById("settings-panel-modal")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "settings-panel-modal";
  overlay.className = "settings-panel-overlay fixed inset-0 z-50 flex items-center justify-center p-4";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.onclick = event => { if (event.target === overlay) settingsClosePanel(); };
  overlay.innerHTML = `
    <div class="settings-panel-modal card" role="document">
      <button type="button" class="settings-panel-close" onclick="settingsClosePanel()" aria-label="${escapeAttr(gameT("play.fechar"))}">${escapeHtml("×")}</button>
      <div class="settings-panel-heading">
        <span class="settings-panel-icon">${content.icon}</span>
        <div>
          <p class="settings-eyebrow">${content.category}</p>
          <h3 class="settings-panel-title">${content.title}</h3>
          <p class="settings-panel-description">${content.description}</p>
        </div>
      </div>

      <div id="settings-error" class="hidden settings-feedback settings-feedback-error"></div>
      <div id="settings-success" class="hidden settings-feedback settings-feedback-success"></div>

      ${type === "username" ? `
        <div class="settings-current-value">
          <span>${escapeHtml(gameT("rest.f2b1fe0e0f1e"))}</span>
          <strong id="current-username-value">${escapeHtml(gameT("rest.9e0a4030b889"))}</strong>
          <small id="username-change-cost">${escapeHtml(gameT("rest.3157bf075587"))}</small>
          <small id="username-change-bits">${escapeHtml(gameT("rest.ebc27eb718d7"))}</small>
        </div>
        <form id="change-username-form" onsubmit="settingsChangeUsername(event)" class="settings-panel-form">
          <label class="label" for="new-username">${escapeHtml(gameT("rest.f54b5ebf39b3"))}</label>
          <input id="new-username" type="text" class="input" placeholder="${escapeAttr(gameT("rest.8510831f6e41"))}" autocomplete="nickname" minlength="3" maxlength="50" required />
          <p class="settings-form-help">${escapeHtml(gameT("rest.7718d236cc5b"))}</p>
          <button type="submit" class="btn-primary w-full" id="change-username-btn">${escapeHtml(gameT("rest.59a1635e2a03"))}</button>
        </form>
      ` : ""}

      ${type === "email" ? `
        <div class="settings-current-value">
          <span>${escapeHtml(gameT("rest.a67637b0a2f0"))}</span>
          <strong id="current-email-value">${escapeHtml(currentEmail)}</strong>
        </div>
        <form id="change-email-form" onsubmit="settingsChangeEmail(event)" class="settings-panel-form">
          <label class="label" for="new-email">${escapeHtml(gameT("rest.a21380bbb5d2"))}</label>
          <input id="new-email" type="email" class="input" placeholder="${escapeAttr(gameT("rest.7ed5ec5afde3"))}" autocomplete="email" required />
          <label class="label" for="email-current-password">${escapeHtml(gameT("rest.9fc16a99501e"))}</label>
          <input id="email-current-password" type="password" class="input" placeholder="••••••••" autocomplete="current-password" required />
          <p class="settings-form-help">${escapeHtml(gameT("rest.85bba5911613"))}</p>
          <button type="submit" class="btn-primary w-full" id="change-email-btn">${escapeHtml(gameT("settings.email.title"))}</button>
        </form>
      ` : ""}

      ${type === "password" ? `
        <form id="change-password-form" onsubmit="settingsChangePassword(event)" class="settings-panel-form">
          <label class="label" for="current-password">${escapeHtml(gameT("rest.9fc16a99501e"))}</label>
          <input id="current-password" type="password" class="input" placeholder="••••••••" autocomplete="current-password" required />
          <label class="label" for="new-password">${escapeHtml(gameT("rest.a0fe29bce7fd"))}</label>
          <input id="new-password" type="password" class="input" placeholder="••••••••" autocomplete="new-password" minlength="8" maxlength="60" required />
          <p class="settings-form-help">${escapeHtml(gameT("rest.da3cb17a6d07"))}</p>
          <label class="label" for="confirm-new-password">${escapeHtml(gameT("rest.e349588ebd67"))}</label>
          <input id="confirm-new-password" type="password" class="input" placeholder="••••••••" autocomplete="new-password" minlength="8" maxlength="60" required />
          <button type="submit" class="btn-primary w-full" id="change-password-btn">${escapeHtml(gameT("settings.password.title"))}</button>
        </form>
      ` : ""}

      ${type === "sessions" ? `
        <div class="settings-session-actions">
          <button type="button" class="btn-secondary w-full" onclick="authLogout()">${escapeHtml(gameT("play.sair.da.conta"))}</button>
          <button type="button" class="btn-secondary w-full" id="logout-all-btn" onclick="settingsLogoutAll()">${escapeHtml(gameT("rest.f6db08260e88"))}</button>
        </div>
        <p class="settings-form-help">${escapeHtml(gameT("rest.54bcf22f40f8"))}</p>
      ` : ""}
    </div>
  `;
  document.body.appendChild(overlay);
  if (type === "username") settingsLoadUsernameChangeInfo();
}

function settingsClosePanel() {
  document.getElementById("settings-panel-modal")?.remove();
}

let settingsShortcutDraft = [];
let settingsShortcutSaveInProgress = false;
let settingsShortcutDirty = false;

async function settingsShowShortcuts() {
  document.getElementById("settings-shortcuts-modal")?.remove();
  try {
    settingsShortcutDraft = [...await loadPlayerShortcutPreference()];
  } catch (_) {
    settingsShortcutDraft = [];
  }
  settingsShortcutDirty = false;
  settingsRenderShortcutsModal();
}

function settingsRenderShortcutsModal() {
  const catalog = getPlayerShortcutCatalog();
  const selected = new Set(settingsShortcutDraft);

  const renderShortcutOption = (item, isSelected, selectedIndex = -1) => {
    const icon = item.image
      ? `<img src="${escapeAttr(item.image)}" alt="" class="settings-shortcut-option-image" />`
      : `<span class="settings-shortcut-option-emoji">${item.icon || "•"}</span>`;
    return `
      <div class="settings-shortcut-option ${isSelected ? "is-selected" : ""}">
        <button type="button" class="settings-shortcut-toggle" onclick="settingsToggleShortcut('${escapeAttr(item.route)}')" aria-pressed="${isSelected}">
          <span class="settings-shortcut-option-icon">${icon}</span>
          <span class="settings-shortcut-option-label">${escapeHtml(item.label)}</span>
          <span class="settings-shortcut-option-check">${isSelected ? "✓" : ""}</span>
        </button>
        ${isSelected ? `<span class="settings-shortcut-order"><button type="button" onclick="settingsMoveShortcut('${escapeAttr(item.route)}', -1)" aria-label="${escapeAttr(gameT("rest.ddd93803c30a", {v1:(item.label)}))}" ${selectedIndex <= 0 ? "disabled" : ""}>↑</button><button type="button" onclick="settingsMoveShortcut('${escapeAttr(item.route)}', 1)" aria-label="${escapeAttr(gameT("rest.81cdcafd3895", {v4:(item.label)}))}" ${selectedIndex >= settingsShortcutDraft.length - 1 ? "disabled" : ""}>↓</button></span>` : ""}
      </div>
    `;
  };

  // Os selecionados são renderizados na mesma ordem usada pela barra.
  // Assim, as setas movimentam exatamente o item que o jogador está vendo.
  const selectedRows = settingsShortcutDraft
    .map(route => catalog.find(item => item.route === route))
    .filter(Boolean)
    .map((item, index) => renderShortcutOption(item, true, index));
  const unselectedRows = catalog
    .filter(item => !selected.has(item.route))
    .map(item => renderShortcutOption(item, false));
  const rows = [...selectedRows, ...unselectedRows].join("");
  const existingOverlay = document.getElementById("settings-shortcuts-modal");
  const existingList = existingOverlay?.querySelector(".settings-shortcuts-list");
  const listScrollTop = existingList?.scrollTop || 0;
  const overlay = existingOverlay || document.createElement("div");
  overlay.id = "settings-shortcuts-modal";
  overlay.className = "settings-panel-overlay fixed inset-0 z-50 flex items-center justify-center p-4";
  overlay.onclick = event => { if (event.target === overlay) overlay.remove(); };
  overlay.innerHTML = `
    <div class="settings-panel-modal settings-shortcuts-modal card">
      <button type="button" class="settings-panel-close" onclick="document.getElementById('settings-shortcuts-modal')?.remove()" aria-label="${escapeAttr(gameT("play.fechar"))}">${escapeHtml("×")}</button>
      <div class="settings-panel-heading">
        <span class="settings-panel-icon">⌨</span>
        <div>
          <p class="settings-eyebrow">${escapeHtml(gameT("settings.customization"))}</p>
          <h3 class="settings-panel-title">${escapeHtml(gameT("settings.shortcuts.title"))}</h3>
          <p class="settings-panel-description">${escapeHtml(gameT("rest.a5e365d61cac"))}</p>
        </div>
      </div>
      <div class="settings-shortcuts-limit"><span>${escapeHtml(gameT("rest.b1d702459399"))}</span><strong>${escapeHtml(gameT("rest.b69c70c87296"))}</strong><span>${escapeHtml(gameT("rest.532c67fe1b5a"))}</span><strong>${escapeHtml(gameT("rest.24f6f69b6ec6"))}</strong></div>
      <button type="button" class="btn-primary w-full mt-4" id="settings-shortcuts-save" onclick="settingsSaveShortcuts()" ${settingsShortcutDirty ? "" : "disabled"} aria-disabled="${!settingsShortcutDirty}">${escapeHtml(gameT("rest.674f28ae25f6"))}</button>
      <div id="settings-shortcuts-feedback" class="hidden settings-feedback"></div>
      <div class="settings-shortcuts-list">${rows}</div>
    </div>
  `;
  if (!existingOverlay) document.body.appendChild(overlay);
  const updatedList = overlay.querySelector(".settings-shortcuts-list");
  if (updatedList) updatedList.scrollTop = listScrollTop;
}

function settingsToggleShortcut(route) {
  const index = settingsShortcutDraft.indexOf(route);
  if (index >= 0) {
    settingsShortcutDraft.splice(index, 1);
  } else if (settingsShortcutDraft.length < 8) {
    settingsShortcutDraft.push(route);
  } else {
    showToast(gameT("rest.e9af8917322e"), "info");
    return;
  }
  settingsShortcutDirty = true;
  settingsRenderShortcutsModal();
}

function settingsMoveShortcut(route, direction) {
  const index = settingsShortcutDraft.indexOf(route);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= settingsShortcutDraft.length) return;
  [settingsShortcutDraft[index], settingsShortcutDraft[target]] = [settingsShortcutDraft[target], settingsShortcutDraft[index]];
  settingsShortcutDirty = true;
  settingsRenderShortcutsModal();
}

async function settingsSaveShortcuts() {
  if (settingsShortcutSaveInProgress || !settingsShortcutDirty) return;

  const button = document.getElementById("settings-shortcuts-save");
  const feedback = document.getElementById("settings-shortcuts-feedback");
  if (!button || !feedback) return;

  settingsShortcutSaveInProgress = true;
  const routesToSave = [...settingsShortcutDraft];
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.textContent = gameT("play.saving");
  feedback.className = "hidden settings-feedback";

  try {
    await savePlayerShortcutPreference(routesToSave);
    settingsShortcutDirty = false;
    document.getElementById("settings-shortcuts-modal")?.remove();
    showToast(gameT("rest.5777647ed729"));
  } catch (err) {
    feedback.textContent = err.message || gameT("rest.2b108f17176a");
    feedback.className = "settings-feedback settings-feedback-error";
  } finally {
    settingsShortcutSaveInProgress = false;
    const currentButton = document.getElementById("settings-shortcuts-save");
    if (currentButton) {
      currentButton.disabled = false;
      currentButton.removeAttribute("aria-busy");
      currentButton.textContent = gameT("rest.674f28ae25f6");
    }
  }
}

async function settingsLoadUsernameChangeInfo() {
  try {
    const info = await apiGet("/players/me/change-username");
    document.getElementById("current-username-value").textContent = info.username;
    document.getElementById("username-change-cost").textContent = gameT("rest.d1118bb57acd", {v0:(info.cost.toLocaleString(getGameLocale()))});
    document.getElementById("username-change-bits").textContent = gameT("rest.d40b74101ddf", {v0:(info.availableBits.toLocaleString(getGameLocale()))});
  } catch (err) {
    document.getElementById("current-username-value").textContent = gameT("rest.92e0e0a6d8c2");
    document.getElementById("username-change-cost").textContent = err.message || gameT("rest.ed617a4bbc9c");
  }
}

async function settingsChangeUsername(event) {
  event.preventDefault();
  const errorDiv = document.getElementById("settings-error");
  const successDiv = document.getElementById("settings-success");
  const btn = document.getElementById("change-username-btn");
  const newUsername = document.getElementById("new-username").value.trim();
  errorDiv.classList.add("hidden");
  successDiv.classList.add("hidden");
  if (newUsername.length < 3 || newUsername.length > 50) {
    errorDiv.textContent = gameT("rest.d658dee86cb5");
    errorDiv.classList.remove("hidden");
    return;
  }
  btn.disabled = true;
  btn.textContent = gameT("rest.020c88ba99e2");
  try {
    const result = await apiPost("/players/me/change-username", { newUsername });
    if (result?.token) setToken(result.token);
    document.getElementById("change-username-form").reset();
    successDiv.textContent = gameT("rest.1d87d1fbf611", {v0:(result.cost.toLocaleString(getGameLocale()))});
    successDiv.classList.remove("hidden");
    await settingsLoadUsernameChangeInfo();
  } catch (err) {
    errorDiv.textContent = err.message || gameT("rest.77c646d2cd60");
    errorDiv.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = gameT("rest.59a1635e2a03");
  }
}

async function settingsChangeEmail(event) {
  event.preventDefault();

  const errorDiv = document.getElementById("settings-error");
  const successDiv = document.getElementById("settings-success");
  const btn = document.getElementById("change-email-btn");
  const newEmail = document.getElementById("new-email").value.trim();
  const currentPassword = document.getElementById("email-current-password").value;

  errorDiv.classList.add("hidden");
  successDiv.classList.add("hidden");

  if (!newEmail) {
    errorDiv.textContent = gameT("rest.f99dac4118b5");
    errorDiv.classList.remove("hidden");
    return;
  }

  btn.disabled = true;
  btn.textContent = gameT("rest.020c88ba99e2");

  try {
    const result = await apiPost("/players/me/change-email", {
      currentPassword,
      newEmail
    });

    if (result?.token) {
      setToken(result.token);
    }

    const updatedEmail = result?.email || newEmail.toLowerCase();
    const currentEmailValue = document.getElementById("current-email-value");
    if (currentEmailValue) {
      currentEmailValue.textContent = updatedEmail;
    }

    document.getElementById("change-email-form").reset();
    successDiv.textContent = gameT("rest.c5c1a90d9edf");
    successDiv.classList.remove("hidden");
  } catch (err) {
    errorDiv.textContent = err.message || gameT("rest.a0961cc5cf6f");
    errorDiv.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = gameT("settings.email.title");
  }
}

async function settingsChangePassword(event) {
  event.preventDefault();

  const errorDiv = document.getElementById("settings-error");
  const successDiv = document.getElementById("settings-success");
  const btn = document.getElementById("change-password-btn");

  const currentPassword =
    document.getElementById("current-password").value;

  const newPassword =
    document.getElementById("new-password").value;

  const confirmPassword =
    document.getElementById("confirm-new-password").value;

  errorDiv.classList.add("hidden");
  successDiv.classList.add("hidden");

  if (newPassword !== confirmPassword) {
    errorDiv.textContent =
      gameT("rest.57e79112c388");

    errorDiv.classList.remove("hidden");
    return;
  }

  if (newPassword.length < 8 || newPassword.length > 60) {
    errorDiv.textContent =
      gameT("rest.da3cb17a6d07");

    errorDiv.classList.remove("hidden");
    return;
  }

  btn.disabled = true;
  btn.textContent = gameT("rest.020c88ba99e2");

  try {
    const result = await apiPost(
      "/players/me/change-password",
      {
        currentPassword,
        newPassword
      }
    );

    if (result?.token) {
      setToken(result.token);
    }

    document
      .getElementById("change-password-form")
      .reset();

    successDiv.textContent =
      gameT("rest.442c9e2ba949");

    successDiv.classList.remove("hidden");
  } catch (err) {
    errorDiv.textContent =
      err.message || gameT("rest.b946ba4d2d4a");

    errorDiv.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = gameT("settings.password.title");
  }
}

async function settingsLogoutAll() {
  const errorDiv =
    document.getElementById("settings-error");

  const btn =
    document.getElementById("logout-all-btn");

  errorDiv.classList.add("hidden");

  btn.disabled = true;
  btn.textContent = gameT("rest.5bb44e822485");

  try {
    await apiPost("/players/me/logout-all");

    clearAuth();
    navigateTo("login");
  } catch (err) {
    errorDiv.textContent =
      err.message || gameT("rest.a3a7959425ca");

    errorDiv.classList.remove("hidden");

    btn.disabled = false;
    btn.textContent =
      gameT("rest.f6db08260e88");
  }
}