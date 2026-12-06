let dashEquippedItems = [];

// Temporariamente, missões permanecem disponíveis apenas na tela dedicada.
const DASHBOARD_MISSIONS_ENABLED = false;

async function renderDashboardPage() {
  const app = document.getElementById("app");
  showBottomNav("dashboard");

  app.innerHTML = `
    <div class="page-container dashboard-page">
      <div id="dash-content">
        <div class="card animate-pulse mb-4"><div class="h-40"></div></div>
      </div>
    </div>
  `;

  try {
    const data = await apiGet("/players/me/dashboard");
    renderDashContent(data);
  } catch (err) {
    document.getElementById("dash-content").innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

function renderDashContent(data) {
  const container = document.getElementById("dash-content");
  const d = data.activeDigimon;
  dashEquippedItems = data.equippedItems || [];

  container.innerHTML = `
    <!-- Player header -->
    <header class="dashboard-header mb-4">
      <div>
        <p class="dashboard-eyebrow" data-i18n="play.painel.do.treinador">${escapeHtml(gameT("play.painel.do.treinador"))}</p>
        <h2 class="dashboard-title">${escapeHtml(data.username)}</h2>
        <p class="dashboard-subtitle" data-i18n="play.tamer.visao.geral.da.sua.jornada">${escapeHtml(gameT("play.tamer.visao.geral.da.sua.jornada"))}</p>
      </div>
      <button class="dashboard-logout" onclick="authLogout()" aria-label="${escapeAttr(gameT("play.sair.da.conta"))}" data-i18n-aria="play.sair.da.conta" title="${escapeAttr(gameT("play.sair"))}">
        <span aria-hidden="true">↗</span>
        <span data-i18n="play.sair">${escapeHtml(gameT("play.sair"))}</span>
      </button>
    </header>

    <div class="dashboard-notices">
      <div id="dash-mail-notice"></div>
      <div id="dash-weekend-double-reward"></div>
      <div id="tutorial-card"></div>
    </div>

    <div class="dashboard-content-grid">
      <main class="dashboard-primary-column">
        ${d ? renderDigimonCard(d) : `
          <div class="card text-center mb-4">
            <p class="text-slate-400" data-i18n="play.nenhum.digimon.ativo">${escapeHtml(gameT("play.nenhum.digimon.ativo"))}</p>
          </div>
        `}

        <!-- Resources -->
        <div class="dashboard-resource-grid ${d ? "" : "dashboard-resource-grid-single"} mb-4">
          ${d ? `
          <div class="dashboard-resource-card dashboard-resource-bits">
            <span class="dashboard-resource-icon" aria-hidden="true">◈</span>
            <div><p class="dashboard-resource-label">${escapeHtml("Bits")}</p><p class="dashboard-resource-value">${Number(d.bits || 0).toLocaleString(getGameLocale())}</p></div>
          </div>
          <div class="dashboard-resource-card dashboard-resource-energy">
            <span class="dashboard-resource-icon" aria-hidden="true">ϟ</span>
            <div><p class="dashboard-resource-label" data-i18n="play.energia">${escapeHtml(gameT("play.energia"))}</p><p class="dashboard-resource-value">${d.energy}/${d.maxEnergy}${d.clanBonusMaxEnergy ? `<span class="dashboard-resource-bonus">+${d.clanBonusMaxEnergy}</span>` : ""}</p></div>
          </div>
          ` : ""}
          <div class="dashboard-resource-card dashboard-resource-data">
            <span class="dashboard-resource-icon" aria-hidden="true">⌁</span>
            <div><p class="dashboard-resource-label" data-i18n="play.dados.digitais">${escapeHtml(gameT("play.dados.digitais"))}</p><p class="dashboard-resource-value">${Number(data.digitalData || 0).toLocaleString(getGameLocale())}</p></div>
          </div>
        </div>

        <!-- Equipped items -->
        ${d ? `
        <section class="dashboard-section mb-4">
          <div class="dashboard-section-heading">
            <div><p class="dashboard-eyebrow" data-i18n="play.loadout.ativo">${escapeHtml(gameT("play.loadout.ativo"))}</p><h3 class="dashboard-section-title" data-i18n="play.equipamentos">${escapeHtml(gameT("play.equipamentos"))}</h3></div>
            <span class="dashboard-section-count">${(data.equippedItems || []).length}/3</span>
          </div>
          <p class="dashboard-section-note" data-i18n="play.toque.em.um.item.para.ver.atributos.ascensao.e.alternativas">${escapeHtml(gameT("play.toque.em.um.item.para.ver.atributos.ascensao.e.alternativas"))}</p>
          <div class="dashboard-equipment-grid">
            ${renderEquipSlots(data.equippedItems || [])}
          </div>
          ${renderSetBonus(data.setBonus)}
        </section>
        ` : ""}
      </main>

      <aside class="dashboard-secondary-column">
        <!-- Actions -->
        ${d ? `
        <section class="dashboard-actions mb-4" aria-label="${escapeAttr(gameT("play.acoes.rapidas"))}" data-i18n-aria="play.acoes.rapidas">
          <div class="dashboard-sidebar-heading"><div><p class="dashboard-eyebrow dashboard-eyebrow-amber" data-i18n="play.atalhos.do.treinador">${escapeHtml(gameT("play.atalhos.do.treinador"))}</p><h3 class="dashboard-section-title" data-i18n="play.acesso.rapido">${escapeHtml(gameT("play.acesso.rapido"))}</h3></div><span class="dashboard-sidebar-mark">↗</span></div>
          <button class="dashboard-action dashboard-action-primary" onclick="navigateTo('evolution')"><span class="dashboard-action-icon">ϟ</span><span><strong data-i18n="play.evoluir">${escapeHtml(gameT("play.evoluir"))}</strong><small data-i18n="play.fortaleca.seu.digimon">${escapeHtml(gameT("play.fortaleca.seu.digimon"))}</small></span><span class="dashboard-action-arrow">›</span></button>
          <button class="dashboard-action dashboard-action-amber" onclick="navigateTo('rebirth')"><span class="dashboard-action-icon">↻</span><span><strong data-i18n="play.renascer">${escapeHtml(gameT("play.renascer"))}</strong><small data-i18n="play.recomece.mais.forte">${escapeHtml(gameT("play.recomece.mais.forte"))}</small></span><span class="dashboard-action-arrow">›</span></button>
          <button class="dashboard-action dashboard-action-cyan" onclick="navigateTo('storage')"><span class="dashboard-action-icon">▣</span><span><strong data-i18n="play.armazem">${escapeHtml(gameT("play.armazem"))}</strong><small data-i18n="play.gerencie.seus.digimons">${escapeHtml(gameT("play.gerencie.seus.digimons"))}</small></span><span class="dashboard-action-arrow">›</span></button>
        </section>
        ` : ""}

        <!-- Active missions -->
        ${DASHBOARD_MISSIONS_ENABLED && data.activeMissions && data.activeMissions.length > 0 ? `
        <section class="dashboard-missions-section mb-4">
          <div class="dashboard-section-heading">
            <div><p class="dashboard-eyebrow dashboard-eyebrow-blue" data-i18n="play.atividade.em.campo">${escapeHtml(gameT("play.atividade.em.campo"))}</p><h3 class="dashboard-section-title" data-i18n="play.missoes.ativas">${escapeHtml(gameT("play.missoes.ativas"))}</h3></div>
            <span class="dashboard-section-count dashboard-section-count-blue">${data.activeMissions.length}</span>
          </div>
          <p class="dashboard-section-note" data-i18n="play.acompanhe.seus.objetivos.e.resgate.suas.recompensas">${escapeHtml(gameT("play.acompanhe.seus.objetivos.e.resgate.suas.recompensas"))}</p>
          <div class="dashboard-missions-list">
            ${data.activeMissions.map(renderActiveMission).join("")}
          </div>
        </section>
        ` : ""}

        <!-- Incubation -->
        ${data.incubation ? renderIncubation(data.incubation) : ""}
      </aside>
    </div>
  `;

  container.querySelectorAll("[data-rename-digimon-id]").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      openRenameModal(button.dataset.renameDigimonId, button.dataset.renameDigimonName);
    });
  });
  startMissionTimers();
  startIncubationTimer(data.incubation);
  loadTutorialCard();
  loadDashboardMailNotice();
  loadDashboardWeekendDoubleReward();
}

async function loadDashboardWeekendDoubleReward() {
  const banner = document.getElementById("dash-weekend-double-reward");
  if (!banner) return;

  try {
    const result = await apiGet("/events/weekend-double-reward");
    if (!result || !result.active) {
      banner.innerHTML = "";
      return;
    }

    banner.innerHTML = `
      <div
        class="card-sm w-full mb-4 text-left border-amber-400/80 bg-gradient-to-r from-amber-950/90 via-yellow-950/70 to-amber-900/50 shadow-lg shadow-amber-950/40"
        role="status"
        aria-label="${escapeAttr(gameT("play.evento.de.double.xp.e.double.bits.ativo"))}" data-i18n-aria="play.evento.de.double.xp.e.double.bits.ativo"
      >
        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-[0.65rem] uppercase tracking-[0.18em] font-bold text-amber-300" data-i18n="play.evento.ativo">${escapeHtml(gameT("play.evento.ativo"))}</p>
            <p class="font-bold text-sm text-yellow-100 mt-1" data-i18n="play.dobro.de.xp.amp.bits">${escapeHtml(gameT("play.dobro.de.xp.amp.bits"))}</p>
            <p class="text-xs text-amber-200/80 mt-1" data-i18n="play.apenas.xp.e.bits.recebem.bonus.neste.fim.de.semana">${escapeHtml(gameT("play.apenas.xp.e.bits.recebem.bonus.neste.fim.de.semana"))}</p>
          </div>
          <span class="shrink-0 rounded-lg border border-yellow-300/60 bg-yellow-400/20 px-2 py-1 text-lg font-black text-yellow-200">${escapeHtml("2×")}</span>
        </div>
      </div>
    `;
  } catch (err) {
    banner.innerHTML = "";
  }
}

async function loadDashboardMailNotice() {
  const notice = document.getElementById("dash-mail-notice");
  if (!notice) return;

  try {
    const result = await apiGet("/mail/unread-count");
    const count = Number(result?.count || 0);
    if (count <= 0) {
      notice.innerHTML = "";
      return;
    }

    const label = count === 1 ? gameT("play.mensagem.nao.lida") : gameT("play.mensagens.nao.lidas");
    const badge = count > 99 ? "99+" : String(count);
    notice.innerHTML = `
      <button class="card-sm w-full mb-4 text-left border-cyan-700 bg-cyan-950/30 hover:bg-cyan-950/50" onclick="navigateTo('mail')" aria-label="${escapeAttr(gameT("rest.ea7e691f07e5", {v0:(count),v1:(label)}))}">
        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs uppercase tracking-wider text-cyan-300" data-i18n="play.correio">${escapeHtml(gameT("play.correio"))}</p>
            <p class="font-bold text-sm text-slate-100 mt-1">${escapeHtml(gameT("play.mail.count", {count,label}))}</p>
            <p class="text-xs text-slate-400 mt-1" data-i18n="play.toque.aqui.para.abrir.sua.entrada">${escapeHtml(gameT("play.toque.aqui.para.abrir.sua.entrada"))}</p>
          </div>
          <span class="badge text-cyan-200 shrink-0">${badge}</span>
        </div>
      </button>
    `;
  } catch (err) {
    notice.innerHTML = "";
  }
}

function renderDigimonCard(d) {
  const rarityColors = {
    COMMON: "border-slate-600",
    RARE: "border-blue-500",
    EPIC: "border-purple-500",
    LEGENDARY: "border-yellow-500"
  };
  const borderClass = rarityColors[d.rarity] || "border-slate-700";

  const xpNeeded = getXpForLevel(d.level);
  const xpPercent = d.level >= 100 ? 100 : Math.min(100, Math.round((d.experience / xpNeeded) * 100));

  return `
    <div class="card ${borderClass} dashboard-digimon-card mb-4">
      <div class="dashboard-digimon-grid">
        <div class="dashboard-digimon-main">
          <div class="dashboard-digimon-identity flex items-center gap-3">
            ${renderDigimonVisual(d.imageUrl, d.stage, "w-16 h-16", "text-5xl")}
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mt-1">
                <h3 class="font-bold text-lg truncate">${escapeHtml(gameContentField(d, "name"))}</h3>
                <button class="text-slate-500 hover:text-slate-300 text-xs" data-rename-digimon-id="${escapeAttr(d.id)}" data-rename-digimon-name="${escapeAttr(gameContentField(d, "name"))}" title=gameT("play.rename")>✏️</button>
                <span class="text-sm font-bold text-cyan-400">${escapeHtml(gameT("rest.c8a4e23824b7", {v5:(d.level)}))}</span>
              </div>
              <div class="flex gap-2 mt-1 flex-wrap">
                <span class="badge dashboard-stage-badge badge-${d.stage.toLowerCase()}">${escapeHtml(formatStage(d.stage))}</span>
                ${renderRarityDieIndicator(d)}
                ${d.attribute ? `<span class="badge dashboard-attribute-badge badge-common">${escapeHtml(formatAttribute(d.attribute))}</span>` : ""}
                ${d.element ? `<span class="badge dashboard-element-badge badge-common">${escapeHtml(formatElement(d.element))}</span>` : ""}
              </div>
            </div>
          </div>

          <!-- XP bar -->
          <div class="dashboard-digimon-progress mt-4 mb-1">
            <div class="flex justify-between text-xs text-slate-500 mb-1">
              <span data-i18n="play.xp.para.o.proximo.nivel">${escapeHtml(gameT("play.xp.para.o.proximo.nivel"))}</span>
              <span>${d.experience} / ${xpNeeded}</span>
            </div>
            <div class="xp-bar xp-bar-with-label" role="progressbar" aria-valuenow="${xpPercent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("play.xp.progress",{percent:xpPercent}))}">
              <div class="xp-bar-fill" style="width: ${xpPercent}%"></div>
              <span class="xp-bar-label">${xpPercent}%</span>
                        </div>
          </div>
          <div class="dashboard-digimon-desktop-info" aria-label="${escapeAttr(gameT("play.informacoes.gerais.do.digimon"))}" data-i18n-aria="play.informacoes.gerais.do.digimon">
            <div class="dashboard-digimon-profile-strip">
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.estagio">${escapeHtml(gameT("play.estagio"))}</span><strong>${escapeHtml(formatStage(d.stage))}</strong></div>
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.renascimentos">${escapeHtml(gameT("play.renascimentos"))}</span><strong>${Number(d.rebirthCount || 0)}</strong></div>
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.personalidade">${escapeHtml(gameT("play.personalidade"))}</span><strong>${escapeHtml(formatPersonality(d.personality))}</strong><small>${escapeHtml(formatPersonalityEffect(d.personality))}</small></div>
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.especialidade">${escapeHtml(gameT("play.especialidade"))}</span><strong>${escapeHtml(formatTraitName(d.trait))}</strong><small>${escapeHtml(formatTraitEffect(d.trait))}</small></div>
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.atributo">${escapeHtml(gameT("play.atributo"))}</span><strong>${d.attribute ? escapeHtml(formatAttribute(d.attribute)) : "—"}</strong></div>
              <div class="dashboard-digimon-profile-stat"><span data-i18n="play.elemento">${escapeHtml(gameT("play.elemento"))}</span><strong>${d.element ? escapeHtml(formatElement(d.element)) : "—"}</strong></div>
            </div>
            <div class="dashboard-digimon-potential-panel">
              <div class="dashboard-digimon-potential-heading">
                <span data-i18n="play.potencial.base">${escapeHtml(gameT("play.potencial.base"))}</span>
                <div class="dashboard-digimon-potential-meta">
                  <strong>${escapeHtml(gameT("play.iv.average", {value:dashboardAverageIv(d)}))}</strong>
                  <span class="dashboard-digimon-tier-indicator">${escapeHtml(gameT("rest.00aa403e9635", {v35:(d.grade || "—")}))}</span>
                </div>
              </div>
              <div class="dashboard-digimon-potential-grid">
                ${renderDashboardPotential("HP", d.ivHp, "dashboard-potential-hp")}
                ${renderDashboardPotential("ATK", d.ivAttack, "dashboard-potential-atk")}
                ${renderDashboardPotential("DEF", d.ivDefense, "dashboard-potential-def")}
              </div>
            </div>
          </div>
        </div>
        <!-- Effective stats -->
        <div class="dashboard-digimon-stats-panel">
          <div class="dashboard-digimon-stats-heading"><span class="dashboard-eyebrow dashboard-eyebrow-blue" data-i18n="play.leitura.de.combate">${escapeHtml(gameT("play.leitura.de.combate"))}</span><span class="dashboard-sidebar-mark">◎</span></div>
          <div class="dashboard-digimon-stat-grid grid grid-cols-3 gap-2 text-center text-sm">
            ${renderDashboardStat("HP", d.hp, d.equipBonusHp, d.clanBonusHp, "text-red-400")}
            ${renderDashboardStat("ATK", d.attack, d.equipBonusAttack, d.clanBonusAttack, "text-orange-400")}
            ${renderDashboardStat("DEF", d.defense, d.equipBonusDefense, d.clanBonusDefense, "text-blue-400")}
          </div>
          <details open class="dashboard-digimon-details mt-3 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2">
            <summary class="cursor-pointer select-none text-xs font-semibold text-slate-400 hover:text-slate-200" data-i18n="play.ver.detalhes.dos.atributos">${escapeHtml(gameT("play.ver.detalhes.dos.atributos"))}</summary>
            <div class="mt-3 grid grid-cols-1 gap-2">
              ${renderDashboardStatBreakdown("HP", d.hp, d.equipBonusHp, d.clanBonusHp, "text-red-400")}
              ${renderDashboardStatBreakdown("ATK", d.attack, d.equipBonusAttack, d.clanBonusAttack, "text-orange-400")}
              ${renderDashboardStatBreakdown("DEF", d.defense, d.equipBonusDefense, d.clanBonusDefense, "text-blue-400")}
            </div>
          </details>
        </div>
      </div>

      <!-- Traits -->
      <div class="dashboard-digimon-traits flex gap-2 mt-3 flex-wrap">
        <span class="badge-xs dashboard-digimon-tier-badge">${d.grade}</span>
        <span class="badge-xs dashboard-personality-badge">${formatPersonality(d.personality)}</span>
        ${d.trait ? `<span class="badge-xs dashboard-trait-badge badge-trait">${formatTrait(d.trait)}</span>` : ""}
        ${d.rebirthCount > 0 ? `<span class="badge-xs dashboard-rebirth-badge badge-rebirth">${escapeHtml(gameT("rest.4688b534019e", {v0:(d.rebirthCount)}))}</span>` : ""}
      </div>
    </div>
  `;
}

function dashboardStatNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function dashboardAverageIv(d) {
  const total = dashboardStatNumber(d.ivHp) + dashboardStatNumber(d.ivAttack) + dashboardStatNumber(d.ivDefense);
  return Math.round(total / 3);
}

function renderDashboardPotential(label, value, toneClass) {
  const percent = Math.min(100, Math.max(0, dashboardStatNumber(value)));
  return `
    <div class="dashboard-digimon-potential-card">
      <div class="dashboard-digimon-potential-label"><span>${label}</span><strong>${percent}%</strong></div>
      <div class="dashboard-digimon-potential-track" role="progressbar" aria-label="${escapeAttr(gameT("play.potential",{label}))}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span class="${toneClass}" style="width:${percent}%"></span></div>
    </div>
  `;
}

function dashboardFormatStat(value) {
  return dashboardStatNumber(value).toLocaleString(getGameLocale());
}

function renderDashboardStat(label, base, equipmentBonus, clanBonus, colorClass) {
  const total = dashboardStatNumber(base) + dashboardStatNumber(equipmentBonus) + dashboardStatNumber(clanBonus);
  return `<div><p class="text-xs text-slate-500">${label}</p><p class="font-bold ${colorClass}">${dashboardFormatStat(total)}</p></div>`;
}

function renderDashboardStatBreakdown(label, base, equipmentBonus, clanBonus, colorClass) {
  const baseValue = dashboardStatNumber(base);
  const equipmentValue = dashboardStatNumber(equipmentBonus);
  const clanValue = dashboardStatNumber(clanBonus);
  const total = baseValue + equipmentValue + clanValue;
  return `
    <div class="rounded-md border border-slate-800/80 px-2 py-2">
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="text-xs font-bold ${colorClass}">${label}</span>
        <span class="text-xs font-bold text-slate-200">${dashboardFormatStat(total)}</span>
      </div>
      <div class="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500">
        <span>${escapeHtml(gameT("rest.05dca2f5ff33", {v3:(dashboardFormatStat(baseValue))}))}</span>
        ${equipmentValue ? `<span class="text-green-400">${escapeHtml(gameT("play.equipamentos"))}: +${dashboardFormatStat(equipmentValue)}</span>` : ""}
        ${clanValue ? `<span class="text-cyan-400">${escapeHtml(gameT("play.clan.stat", {value:dashboardFormatStat(clanValue)}))}</span>` : ""}
      </div>
    </div>
  `;
}

function renderEquipSlots(items) {
  const slots = ["WEAPON", "ARMOR", "ACCESSORY"];
  const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
  const slotName = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") };
  const rarityClass = { COMMON: "dashboard-rarity-common", RARE: "dashboard-rarity-rare", EPIC: "dashboard-rarity-epic", LEGENDARY: "dashboard-rarity-legendary" };

  return slots.map(slot => {
    const item = items.find(i => i.slot === slot);
    if (item) {
      const rarity = String(item.rarity || "COMMON").toUpperCase();
      const refLabel = item.refinementLevel > 0 ? ` +${item.refinementLevel}` : "";
      const ascension = Number(item.ascensionLevel) || 0;
      const stats = [];
      if (Number(item.effectiveBonusHp) > 0) stats.push(`<span class="text-red-300">${escapeHtml(gameT("rest.a9108659326e", {v0:(item.effectiveBonusHp)}))}</span>`);
      if (Number(item.effectiveBonusAttack) > 0) stats.push(`<span class="text-orange-300">${escapeHtml(gameT("rest.922af11f437e", {v0:(item.effectiveBonusAttack)}))}</span>`);
      if (Number(item.effectiveBonusDefense) > 0) stats.push(`<span class="text-blue-300">${escapeHtml(gameT("rest.a19e80661717", {v0:(item.effectiveBonusDefense)}))}</span>`);
      return `
        <article class="dashboard-equipment-slot ${rarityClass[rarity] || rarityClass.COMMON}" role="button" tabindex="0" aria-label="${escapeAttr(gameT("play.item.details",{name:gameContentField(item, "name")}))}" onclick="showEquipDetailModal('${item.id}')" onkeydown="if (event.key === 'Enter' || event.key === ' ') showEquipDetailModal('${item.id}')">
          <div class="dashboard-slot-topline"><span class="dashboard-slot-label">${slotName[slot]}</span><span class="dashboard-slot-status" data-i18n="play.equipado">${escapeHtml(gameT("play.equipado"))}</span></div>
          <div class="dashboard-slot-icon" aria-hidden="true">${slotEmoji[slot]}</div>
          <p class="dashboard-slot-name" title="${escapeAttr(`${gameContentField(item, "name")}${refLabel}`)}">${escapeHtml(gameContentField(item, "name"))}${refLabel}</p>
          <div class="dashboard-slot-meta"><span class="badge badge-${rarity.toLowerCase()}">${escapeHtml(gameT("rest.64b82e160ddb", {v11:(item.tier || '?')}))}</span>${ascension > 0 ? `<span class="badge badge-legendary">${escapeHtml(gameT("rest.edb6b4b0646b", {v0:(ascension)}))}</span>` : ''}</div>
          ${stats.length ? `<div class="dashboard-slot-stats">${stats.join('')}</div>` : `<div class="dashboard-slot-stats dashboard-slot-stats-muted">${escapeHtml(gameT("play.toque.para.ver.detalhes"))}</div>`}
          <div class="dashboard-slot-action" onclick="event.stopPropagation()"><button class="btn-sm w-full" onclick="invUnequip('${item.id}')" data-i18n="play.desequipar">${escapeHtml(gameT("play.desequipar"))}</button></div>
        </article>
      `;
    }
    return `
      <article class="dashboard-equipment-slot dashboard-equipment-slot-empty" role="button" tabindex="0" aria-label="${escapeAttr(gameT("rest.5dac62f904a6", {v0:(slotName[slot])}))}" onclick="dashboardOpenEmptyEquipmentSlot('${slot}')" onkeydown="if (event.key === 'Enter' || event.key === ' ') dashboardOpenEmptyEquipmentSlot('${slot}')">
        <div class="dashboard-slot-topline"><span class="dashboard-slot-label">${slotName[slot]}</span><span class="dashboard-slot-status dashboard-slot-status-empty" data-i18n="play.livre">${escapeHtml(gameT("play.livre"))}</span></div>
        <div class="dashboard-slot-icon dashboard-slot-icon-empty" aria-hidden="true">${slotEmoji[slot]}</div>
        <p class="dashboard-slot-name dashboard-slot-name-empty" data-i18n="play.nenhum.item.equipado">${escapeHtml(gameT("play.nenhum.item.equipado"))}</p>
        <div class="dashboard-slot-stats dashboard-slot-stats-muted" data-i18n="play.escolher.equipamento">${escapeHtml(gameT("play.escolher.equipamento"))}</div>
        <div class="dashboard-slot-action"><span class="dashboard-slot-add">${escapeHtml(gameT("rest.699470b8e5b6"))}</span></div>
      </article>
    `;
  }).join("");
}

function renderSetBonus(sb) {
  if (!sb || !sb.setCode || sb.pieceCount < 2) return "";
  const setLabels = { BERSERKER: "Berserker", GUARDIAN: gameT("rest.6757da09b1d1"), VITALITY: gameT("play.vitalidade"), BALANCED: gameT("rest.091f0ddfeb9d") };
  const label = setLabels[sb.setCode] || sb.setCode;
  const bonuses = [];
  if (sb.bonusHpPercent > 0) bonuses.push(`<span class="text-red-400">${escapeHtml(gameT("rest.d3cbe8d69f21", {v0:(sb.bonusHpPercent)}))}</span>`);
  if (sb.bonusAtkPercent > 0) bonuses.push(`<span class="text-orange-400">${escapeHtml(gameT("rest.803f96f28d4e", {v0:(sb.bonusAtkPercent)}))}</span>`);
  if (sb.bonusDefPercent > 0) bonuses.push(`<span class="text-blue-400">${escapeHtml(gameT("rest.c569f2ec5943", {v0:(sb.bonusDefPercent)}))}</span>`);
  if (bonuses.length === 0) return "";
  return `
    <div class="mt-2 px-2 py-1.5 rounded-lg bg-slate-800 text-xs text-center">
      <span class="text-yellow-400 font-bold">${escapeHtml(gameT("rest.54ec5ad86a07", {v0:(label),v1:(sb.pieceCount)}))}</span>: ${bonuses.join(" ")}
    </div>
  `;
}

function renderActiveMission(m) {
  const now = Date.now();
  const autoModeIndicators = m.teamId
    ? `<div class="dashboard-mission-mode-indicators" aria-label="${escapeAttr(gameT("play.status.da.automacao"))}" data-i18n-aria="play.status.da.automacao">
        <span class="dashboard-mission-mode-badge ${m.autoRepeatEnabled ? "dashboard-mission-mode-badge-active" : "dashboard-mission-mode-badge-inactive"}">${m.autoRepeatEnabled ? gameT("play.repeticao.ativa") : gameT("play.repeticao.desligada")}</span>
        <span class="dashboard-mission-mode-badge ${m.autoClaimEnabled ? "dashboard-mission-mode-badge-active" : "dashboard-mission-mode-badge-inactive"}">${m.autoClaimEnabled ? gameT("play.automatico.ativo") : gameT("play.automatico.desligado")}</span>
      </div>`
    : "";
  const endsAt = new Date(m.endsAt).getTime();
  const remaining = Math.max(0, Math.floor((endsAt - now) / 1000));
  const done = remaining <= 0;

  return `
    <article class="dashboard-mission-card ${done ? "dashboard-mission-card-ready" : ""}" data-mission-instance="${m.instanceId}" data-ends-at="${m.endsAt}" data-auto-claim="${m.autoClaimEnabled ? "true" : "false"}" data-auto-repeat="${m.autoRepeatEnabled ? "true" : "false"}">
      <div class="dashboard-mission-icon" aria-hidden="true">✦</div>
      <div class="dashboard-mission-main">
        <p class="dashboard-mission-label" data-i18n="play.objetivo.em.campo">${escapeHtml(gameT("play.objetivo.em.campo"))}</p>
        <p class="dashboard-mission-name">${escapeHtml(gameContentField(m, "missionName"))}</p>
        <p class="dashboard-mission-team">${escapeHtml(m.teamName || (m.teamId ? gameT("play.time.de.missao") : gameT("play.missao.legada")))}${m.teamId ? "· 3 Digimons" : ""}</p>
        <div class="dashboard-mission-state"><span class="dashboard-mission-dot ${done ? "dashboard-mission-dot-ready" : ""}"></span><span class="mission-timer">${done ? gameT("play.concluida") : gameT("play.return.in",{time:formatTime(remaining)})}</span></div>
      </div>
      <div class="dashboard-mission-action">
        ${autoModeIndicators}
        ${m.teamId ? `<button type="button" class="btn-sm ${m.autoRepeatEnabled ? "btn-primary" : "btn-secondary"}" onclick="toggleMissionAutoRepeat('${m.instanceId}', ${!m.autoRepeatEnabled})">${m.autoRepeatEnabled ? gameT("play.repeat.off") : gameT("play.repeat.on")}</button>` : ""}
        ${done ? `<button class="btn-sm btn-primary" onclick="claimMission('${m.instanceId}')" data-i18n="play.resgatar">${escapeHtml(gameT("play.resgatar"))}</button>` : `<span class="dashboard-mission-badge" data-i18n="play.em.andamento">${escapeHtml(gameT("play.em.andamento"))}</span>`}
      </div>
    </article>
  `;
}

async function refreshDashboardMissionSection() {
  if (!DASHBOARD_MISSIONS_ENABLED) return;
  const section = document.querySelector(".dashboard-missions-section");
  if (!section) return renderDashboardPage();

  const data = await apiGet("/player/dashboard");
  const missions = Array.isArray(data && data.activeMissions) ? data.activeMissions : [];
  if (missions.length === 0) {
    section.remove();
    return;
  }

  const list = section.querySelector(".dashboard-missions-list");
  const count = section.querySelector(".dashboard-section-count");
  if (count) count.textContent = String(missions.length);
  if (list) list.innerHTML = missions.map(renderActiveMission).join("");
  startMissionTimers();
}

function renderIncubation(inc) {
  if (!inc || !Array.isArray(inc.slots)) return "";
  const activeSlots = inc.slots.filter(slot => slot.incubation);
  if (activeSlots.length === 0) return "";

  return `
    <section class="dashboard-incubation-section mb-4" id="dash-incubation">
      <div class="dashboard-section-heading">
        <div><p class="dashboard-eyebrow dashboard-eyebrow-amber" data-i18n="play.ciclo.ativo">${escapeHtml(gameT("play.ciclo.ativo"))}</p><h3 class="dashboard-section-title" data-i18n="play.incubacao">${escapeHtml(gameT("play.incubacao"))}</h3></div>
        <button class="dashboard-section-link" onclick="navigateTo('incubation')">${escapeHtml(gameT("play.ver.slots"))} <span aria-hidden="true">›</span></button>
      </div>
      <p class="dashboard-section-note" data-i18n="play.acompanhe.seus.digitamas.enquanto.eles.evoluem">${escapeHtml(gameT("play.acompanhe.seus.digitamas.enquanto.eles.evoluem"))}</p>
      <div class="dashboard-incubation-list">
        ${activeSlots.map(slot => renderDashboardIncubationSlot(slot)).join("")}
      </div>
    </section>
  `;
}

function renderDashboardIncubationSlot(slot) {
  const slotNumber = Number(slot.slotNumber);
  if (!slot.unlocked) {
    return `
      <div class="dashboard-incubation-card dashboard-incubation-card-locked" data-dash-incub-slot="${slotNumber}">
        <div class="dashboard-incubation-icon" aria-hidden="true">🔒</div>
        <div class="min-w-0"><p class="dashboard-incubation-label">${escapeHtml(gameT("rest.6b7e59af8275", {v1:(slotNumber)}))}</p><p class="dashboard-incubation-name" data-i18n="play.slot.bloqueado">${escapeHtml(gameT("play.slot.bloqueado"))}</p></div>
        <span class="badge" data-i18n="play.bloqueado">${escapeHtml(gameT("play.bloqueado"))}</span>
      </div>
    `;
  }

  if (!slot.incubation) {
    return `
      <div class="dashboard-incubation-card dashboard-incubation-card-free" data-dash-incub-slot="${slotNumber}" onclick="navigateTo('incubation')">
        <div class="dashboard-incubation-icon" aria-hidden="true">🥚</div>
        <div class="min-w-0"><p class="dashboard-incubation-label">${escapeHtml(gameT("rest.6b7e59af8275", {v1:(slotNumber)}))}</p><p class="dashboard-incubation-name" data-i18n="play.disponivel.para.uso">${escapeHtml(gameT("play.disponivel.para.uso"))}</p></div>
        <span class="dashboard-incubation-link">${escapeHtml(gameT("play.abrir"))} <span aria-hidden="true">›</span></span>
      </div>
    `;
  }

  const incubation = slot.incubation;
  const remaining = Math.max(0, Number(incubation.remainingSeconds) || 0);
  const done = incubation.status === "READY" || remaining <= 0;
  const progress = dashboardIncubationProgress(incubation);
  const digitamaEmoji = dashboardIncubationEmoji(incubation.digitamaType);
  return `
    <article class="dashboard-incubation-card ${done ? "dashboard-incubation-card-ready" : "dashboard-incubation-card-active"}" data-dash-incub-slot="${slotNumber}" data-finish-at="${escapeAttr(incubation.finishAt)}" data-started-at="${escapeAttr(incubation.startedAt)}" data-remaining-seconds="${remaining}" onclick="navigateTo('incubation')">
      <div class="dashboard-incubation-icon" aria-hidden="true">${digitamaEmoji}</div>
      <div class="dashboard-incubation-main">
        <div class="dashboard-incubation-topline"><span class="dashboard-incubation-label">${escapeHtml(gameT("rest.fc35a9875dac", {v6:(slotNumber)}))}</span><span class="dashboard-incubation-status">${done ? gameT("cycle.pronto.eb72a6") : gameT("play.em.andamento")}</span></div>
        <p class="dashboard-incubation-name">${escapeHtml(formatItemType(incubation.digitamaType))}</p>
        <p class="dashboard-incubation-meta">${escapeHtml(formatItemType(incubation.incubatorType))}</p>
        <div class="dashboard-incubation-progress" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("play.incubation.progress",{percent:progress}))}"><span id="incub-dash-bar-${slotNumber}" style="width:${progress}%"></span></div>
      </div>
      <div class="dashboard-incubation-timer-wrap"><p class="dashboard-incubation-timer ${done ? "dashboard-incubation-timer-ready" : ""}" id="incub-dash-timer-${slotNumber}">${done ? gameT("rest.dae45577d878") : formatTime(remaining)}</p>${done ? `<button class="btn-sm btn-primary" onclick="event.stopPropagation(); navigateTo('incubation')" data-i18n="play.chocar">${escapeHtml(gameT("play.chocar"))}</button>` : `<span class="dashboard-incubation-open" data-i18n="play.ver.detalhes">${escapeHtml(gameT("play.ver.detalhes"))}</span>`}</div>
    </article>
  `;
}

function dashboardIncubationProgress(incubation) {
  const total = (new Date(incubation.finishAt) - new Date(incubation.startedAt)) / 1000;
  if (!Number.isFinite(total) || total <= 0) return 0;
  const remaining = Math.max(0, Number(incubation.remainingSeconds) || 0);
  return Math.min(100, Math.round(((total - remaining) / total) * 100));
}

function dashboardIncubationEmoji(type) {
  const map = { DIGITAMA_FIRE: "🔥", DIGITAMA_WATER: "💧", DIGITAMA_NATURE: "🌿", DIGITAMA_EARTH: "🪨", DIGITAMA_WIND: "🌪️", DIGITAMA_LIGHT: "✨", DIGITAMA_DARK: "🌑", DIGITAMA_THUNDER: "⚡", DIGITAMA_ICE: "❄️", DIGITAMA_STEEL: "⚙️" };
  return map[type] || "🥚";
}

async function claimMission(instanceId) {
  try {
    const result = await apiPost(`/missions/${instanceId}/claim`);
    const fullAutomatic = Boolean(result && result.autoClaimEnabled);
    if (!fullAutomatic) showMissionClaimModal(result);
    if (typeof startMissionAutoRepeat === "function") await startMissionAutoRepeat(result, fullAutomatic);
    renderDashboardPage();
    } catch (err) {
    if (typeof isInventoryStackLimitError === "function" && isInventoryStackLimitError(err)) {
      await pauseMissionAutomation(instanceId);
      renderDashboardPage();
      showMissionStackLimitModal(getMissionStackLimitItemName(err));
      return;
    }
    showToast(err.message, "error");
  }
}
// Incubation timers
function startIncubationTimer(inc = null) {
  if (typeof incubStopTimer === "function") incubStopTimer();
  if (!inc || !Array.isArray(inc.slots)) return;

  inc.slots.forEach(slot => {
    const incubation = slot.incubation;
    if (!slot.unlocked || !incubation || incubation.status === "READY") return;

    const remaining = Math.max(0, Number(incubation.remainingSeconds) || 0);
    if (remaining <= 0) {
      dashboardMarkIncubationReady(Number(slot.slotNumber));
      return;
    }

    incubStartTimer({
      key: `dashboard-slot-${Number(slot.slotNumber)}`,
      finishAt: incubation.finishAt,
      startedAt: incubation.startedAt,
      remainingSeconds: remaining,
      timerId: `incub-dash-timer-${Number(slot.slotNumber)}`,
      barId: `incub-dash-bar-${Number(slot.slotNumber)}`,
      formatter: formatTime,
      onComplete: () => dashboardMarkIncubationReady(Number(slot.slotNumber))
    });
  });
}

function dashboardMarkIncubationReady(slotNumber) {
  const timerEl = document.getElementById(`incub-dash-timer-${slotNumber}`);
  if (!timerEl) return;

  timerEl.textContent = gameT("rest.dae45577d878");
  timerEl.className = "dashboard-incubation-timer dashboard-incubation-timer-ready";
  const barEl = document.getElementById(`incub-dash-bar-${slotNumber}`);
  if (barEl) barEl.style.width = "100%";
  const card = timerEl.closest(".dashboard-incubation-card");
  if (card) {
    card.classList.remove("dashboard-incubation-card-active");
    card.classList.add("dashboard-incubation-card-ready");
  }
  const parent = timerEl.parentElement;
  if (parent && !parent.querySelector("button")) {
    const details = parent.querySelector(".dashboard-incubation-open");
    if (details) details.remove();
    parent.insertAdjacentHTML("beforeend", `<button class="btn-sm btn-primary" onclick="event.stopPropagation(); navigateTo('incubation')" data-i18n="play.chocar">${escapeHtml(gameT("play.chocar"))}</button>`);
  }
}

// Mission timer logic
let missionTimerInterval = null;

function startMissionTimers() {
  if (!DASHBOARD_MISSIONS_ENABLED) return;
  if (missionTimerInterval) clearInterval(missionTimerInterval);
  missionTimerInterval = setInterval(() => {
    document.querySelectorAll("[data-mission-instance]").forEach(el => {
      const endsAt = new Date(el.dataset.endsAt).getTime();
      const remaining = Math.max(0, Math.floor((endsAt - Date.now()) / 1000));
      const timerEl = el.querySelector(".mission-timer");
      if (!timerEl) return;

      if (remaining <= 0) {
        if (el.dataset.autoClaim === "true" && el.dataset.autoClaiming !== "true" && typeof claimMissionAutomatically === "function") {
          el.dataset.autoClaiming = "true";
          timerEl.textContent = gameT("rest.e591f49e96f2");
          const refreshAfterAutomaticClaim = el.dataset.autoRepeat === "true"
            ? refreshDashboardMissionSection
            : renderDashboardPage;
          claimMissionAutomatically(el.dataset.missionInstance)
            .then(({ nextMission } = {}) => {
              if (el.dataset.autoRepeat === "true" && nextMission && nextMission.endsAt) {
                el.dataset.endsAt = nextMission.endsAt;
                el.dataset.autoClaim = nextMission.autoClaimEnabled ? "true" : "false";
                el.dataset.autoRepeat = nextMission.autoRepeatEnabled ? "true" : "false";
                el.classList.remove("dashboard-mission-card-ready");
                const dot = el.querySelector(".dashboard-mission-dot");
                if (dot) dot.classList.remove("dashboard-mission-dot-ready");
                const nextTimer = el.querySelector(".mission-timer");
                if (nextTimer) {
                  const nextRemaining = Math.max(0, Math.floor((new Date(nextMission.endsAt).getTime() - Date.now()) / 1000));
                  nextTimer.textContent = gameT("play.return.in",{time:formatTime(nextRemaining)});
                }
                return;
              }
              return refreshAfterAutomaticClaim();
            })
            .catch(async err => {
              el.dataset.autoClaiming = "false";
              if (isInventoryStackLimitError(err)) {
                await pauseMissionAutomation(el.dataset.missionInstance);
                renderDashboardPage();
                showMissionStackLimitModal(getMissionStackLimitItemName(err));
                return;
              }
              showToast(gameT("play.claim.paused.error",{error:err.message}), "error");
            });
          return;
        }

        timerEl.textContent = gameT("play.concluida");
        el.classList.add("dashboard-mission-card-ready");
        const dot = el.querySelector(".dashboard-mission-dot");
        if (dot) dot.classList.add("dashboard-mission-dot-ready");
        const btn = el.querySelector("button");
        if (!btn) {
          const badgeEl = el.querySelector(".dashboard-mission-badge");
          if (badgeEl) {
            badgeEl.outerHTML = `<button class="btn-sm btn-primary" onclick="claimMission('${el.dataset.missionInstance}')" data-i18n="play.resgatar">${escapeHtml(gameT("play.resgatar"))}</button>`;
          }
        }
      } else {
        timerEl.textContent = gameT("play.return.in",{time:formatTime(remaining)});
      }
    });
  }, 1000);
}

// Helpers
function formatStage(stage) {
  const map = { BABY: "Baby", BABY_II: "Baby II", ROOKIE: "Rookie", CHAMPION: "Champion", ULTIMATE: "Ultimate", MEGA: "Mega" };
  return map[stage] || stage;
}

function formatPersonality(p) {
  const map = { DURABLE: gameT("play.duravel"), LIVELY: gameT("play.vivaz"), FIGHTER: gameT("play.lutador"), DEFENDER: gameT("play.defensor"), BRAINY: gameT("play.esperto"), NIMBLE: gameT("play.agil") };
  return map[p] || p || "—";
}

function formatPersonalityEffect(p) {
  const map = {
    DURABLE: "HP +10%",
    LIVELY: "XP +10%",
    FIGHTER: "ATK +10%",
    DEFENDER: "DEF +10%",
    BRAINY: "ATK +5% · XP +5%",
    NIMBLE: "ATK +5% · DEF +5%"
  };
  return map[p] || gameT("play.sem.efeito.registrado");
}

function formatTraitName(t) {
  const map = { FAST_LEARNER: gameT("play.aprendiz.rapido"), ENERGETIC: gameT("play.energetico"), VITALITY: gameT("play.vitalidade"), BERSERKER: "Berserker", IRON_BODY: gameT("play.corpo.de.ferro") };
  return map[t] || t || "—";
}

function formatTraitEffect(t) {
  const map = { FAST_LEARNER: "XP +10%", ENERGETIC: gameT("play.energia.5"), VITALITY: "HP +10%", BERSERKER: "ATK +10%", IRON_BODY: "DEF +10%" };
  return map[t] || gameT("play.sem.efeito.registrado");
}

function formatTrait(t) {
  return formatTraitEffect(t);
}

function formatItemType(t) {
  if (!t) return "";
  const map = {
    DIGITAMA_STARTER: gameT("play.digitama.inicial"),
    DIGITAMA_FIRE: gameT("play.digitama.de.fogo"),
    DIGITAMA_WATER: gameT("play.digitama.de.agua"),
    DIGITAMA_NATURE: gameT("play.digitama.de.planta"),
    DIGITAMA_EARTH: gameT("play.digitama.de.terra"),
    DIGITAMA_WIND: gameT("play.digitama.de.vento"),
    DIGITAMA_LIGHT: gameT("play.digitama.de.luz"),
    DIGITAMA_DARK: gameT("play.digitama.de.trevas"),
    DIGITAMA_THUNDER: gameT("play.digitama.de.trovao"),
    DIGITAMA_NEUTRAL: gameT("play.digitama.neutro"),
    DIGITAMA_ICE: gameT("play.digitama.de.gelo"),
    DIGITAMA_STEEL: gameT("play.digitama.de.metal"),
    INCUBATOR_COMMON: gameT("play.incubadora.comum"),
    INCUBATOR_RARE: gameT("play.incubadora.rara"),
    INCUBATOR_EPIC: gameT("play.incubadora.epica"),
    INCUBATOR_LEGENDARY: gameT("play.incubadora.lendaria")
  };
  return map[t] || t.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function formatTime(seconds) {
  if (seconds <= 0) return "0s";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m > 0) return gameT("rest.aa7a7fd7bb6b", {v0:(m),v1:(s)});
  return `${s}s`;
}

function getXpForLevel(level) {
  if (level >= 100) return 0;
  return level * 100;
}

function openRenameModal(digimonId, currentName) {
  const overlay = document.createElement("div");
  overlay.id = "rename-overlay";
  overlay.className = "fixed inset-0 bg-black/70 z-50 flex items-center justify-center animate-fade-in";
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  overlay.innerHTML = `
    <div class="card" style="max-width:360px;width:90%;">
      <h3 class="font-bold text-lg mb-3 text-center" data-i18n="play.renomear.digimon">${escapeHtml(gameT("play.renomear.digimon"))}</h3>
      <input id="rename-input" type="text" maxlength="20" value="${escapeHtml(currentName)}"
        class="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white text-sm mb-1 outline-none focus:border-cyan-500"
        placeholder="${escapeAttr(gameT("play.novo.nome.max.20.caracteres"))}" data-i18n-placeholder="${escapeAttr("play.novo.nome.max.20.caracteres")}">
      <p class="text-xs text-slate-500 mb-3 text-right"><span id="rename-char-count">${currentName.length}</span>/20</p>
      <div class="flex gap-2">
        <button class="flex-1 py-2 rounded-lg font-bold text-sm bg-slate-700 text-slate-300" onclick="document.getElementById('rename-overlay').remove()" data-i18n="play.cancelar">${escapeHtml(gameT("play.cancelar"))}</button>
        <button id="rename-confirm-btn" class="flex-1 py-2 rounded-lg font-bold text-sm btn-primary" onclick="confirmRename('${digimonId}')" data-i18n="play.salvar">${escapeHtml(gameT("play.salvar"))}</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const input = document.getElementById("rename-input");
  input.focus();
  input.select();
  input.addEventListener("input", () => {
    document.getElementById("rename-char-count").textContent = input.value.length;
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") confirmRename(digimonId);
  });
}

async function confirmRename(digimonId) {
  const input = document.getElementById("rename-input");
  const newName = input.value.trim();
  if (!newName || newName.length > 20) {
    showToast(gameT("play.nome.deve.ter.entre.1.e.20.caracteres"), "error");
    return;
  }

  const btn = document.getElementById("rename-confirm-btn");
  btn.disabled = true;
  btn.textContent = gameT("play.saving");

  try {
    await apiPut("/digimon/rename", { digimonId, newName });
    document.getElementById("rename-overlay").remove();
    showToast(gameT("play.digimon.renomeado"));
    renderDashboardPage();
  } catch (err) {
    showToast(err.message, "error");
    btn.disabled = false;
    btn.textContent = gameT("play.salvar");
  }
}

function showEquipDetailModal(equipmentId) {
  const eq = dashEquippedItems.find(e => e.id === equipmentId);
  if (!eq) return;

  const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
  const slotName = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") };
  const emoji = slotEmoji[eq.slot] || "⚔️";
  const refLabel = eq.refinementLevel > 0 ? ` +${eq.refinementLevel}` : "";
  const setLabel = typeof invSetLabel === "function" ? invSetLabel(eq.setCode) : (eq.setCode || "");
  const rarityLabel = { COMMON: gameT("play.comum"), RARE: gameT("play.rara"), EPIC: gameT("play.epica"), LEGENDARY: gameT("play.lendaria") };
  const rarityPercent = { COMMON: 0, RARE: 15, EPIC: 30, LEGENDARY: 50 };
  const rarityMultiplier = { COMMON: 1, RARE: 1.15, EPIC: 1.30, LEGENDARY: 1.50 };
  const ascensionLevel = Number(eq.ascensionLevel) || 0;
  const ascensionBonus = { 0: gameT("rest.997c23481b65"), 1: "+30%", 2: "+50%", 3: "+100%" }[ascensionLevel];
  const requiredRebirths = [0, 1, 10, 20][ascensionLevel] || 0;
  const statImpact = (values) => Object.entries(values).filter(([, value]) => value > 0).map(([label, value]) => `+${label} ${value}`).join(" · ") || "nenhum";
  const rarityImpact = statImpact({ HP: Math.round((eq.bonusHp || 0) * ((rarityMultiplier[eq.rarity] || 1) - 1)), ATK: Math.round((eq.bonusAttack || 0) * ((rarityMultiplier[eq.rarity] || 1) - 1)), DEF: Math.round((eq.bonusDefense || 0) * ((rarityMultiplier[eq.rarity] || 1) - 1)) });
  const refinedStat = (base) => Math.round(base * (rarityMultiplier[eq.rarity] || 1)) + ((Number(eq.refinementLevel) || 0) * 2);
  const ascensionMultiplier = { 0: 1, 1: 1.30, 2: 1.50, 3: 2.00 }[ascensionLevel] || 1;
  const ascensionImpact = statImpact({ HP: Math.round(refinedStat(eq.bonusHp || 0) * (ascensionMultiplier - 1)), ATK: Math.round(refinedStat(eq.bonusAttack || 0) * (ascensionMultiplier - 1)), DEF: Math.round(refinedStat(eq.bonusDefense || 0) * (ascensionMultiplier - 1)) });
  const refinementImpact = statImpact({ HP: eq.bonusHp > 0 ? (Number(eq.refinementLevel) || 0) * 2 : 0, ATK: eq.bonusAttack > 0 ? (Number(eq.refinementLevel) || 0) * 2 : 0, DEF: eq.bonusDefense > 0 ? (Number(eq.refinementLevel) || 0) * 2 : 0 });
  const refinementImpactDisplay = refinementImpact.replaceAll(" · ", " - ");

  const overlay = document.createElement("div");
  overlay.id = "dashboard-equipment-detail-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:50;display:flex;align-items:center;justify-content:center;padding:1rem;";
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

  overlay.innerHTML = `
    <div class="card dashboard-equipment-detail-card" style="max-width:560px;width:100%;max-height:92vh;overflow:hidden;border-radius:1rem;margin:0 auto;">
      <div class="flex items-center gap-3 mb-4">
        <div class="text-3xl shrink-0">${emoji}</div>
        <div class="min-w-0"><h3 class="text-lg font-bold truncate">${escapeHtml(gameContentField(eq, "name"))}${refLabel}</h3><p class="text-xs text-slate-400 mt-1">${slotName[eq.slot] || eq.slot}</p></div>
      </div>

      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2" data-i18n="play.atributos.finais">${escapeHtml(gameT("play.atributos.finais"))}</p>
        <div class="grid grid-cols-3 gap-2 text-center text-xs">
          <div class="rounded-lg border border-red-900/50 bg-red-950/20 p-2"><span class="text-slate-400">${escapeHtml("HP")}</span><br><strong class="text-red-300 text-base">${eq.effectiveBonusHp || 0}</strong></div>
          <div class="rounded-lg border border-orange-900/50 bg-orange-950/20 p-2"><span class="text-slate-400">${escapeHtml("ATK")}</span><br><strong class="text-orange-300 text-base">${eq.effectiveBonusAttack || 0}</strong></div>
          <div class="rounded-lg border border-blue-900/50 bg-blue-950/20 p-2"><span class="text-slate-400">${escapeHtml("DEF")}</span><br><strong class="text-blue-300 text-base">${eq.effectiveBonusDefense || 0}</strong></div>
        </div>
      </div>

      <details class="card-sm mb-3 group">
        <summary class="cursor-pointer list-none flex items-center justify-between text-xs text-slate-400"><span data-i18n="play.detalhes.do.equipamento">${escapeHtml(gameT("play.detalhes.do.equipamento"))}</span><span class="text-slate-500 group-open:rotate-180 transition-transform">⌄</span></summary>
        <div class="mt-3 pt-3 border-t border-slate-700/70 grid grid-cols-2 gap-2 text-xs">
          <div><span class="text-slate-500">${escapeHtml(gameT("rest.5bd44ebe63cd"))}</span><p class="font-semibold">${escapeHtml(gameT("rest.9d7f8577d056", {v10:(eq.tier || '?')}))}</p></div>
          <div><span class="text-slate-500" data-i18n="play.raridade">${escapeHtml(gameT("play.raridade"))}</span><p class="font-semibold">${rarityLabel[eq.rarity] || eq.rarity} <span class="text-amber-300">(+${rarityPercent[eq.rarity] || 0}%)</span></p><p class="text-[10px] text-slate-500">${rarityImpact}</p></div>
          <div><span class="text-slate-500" data-i18n="play.conjunto">${escapeHtml(gameT("play.conjunto"))}</span><p class="font-semibold">${eq.setCode ? escapeHtml(setLabel) : gameT("play.sem.conjunto")}</p></div>
          <div><span class="text-slate-500" data-i18n="play.refinamento">${escapeHtml(gameT("play.refinamento"))}</span><p class="font-semibold text-yellow-400">${eq.refinementLevel}</p><p class="text-[10px] text-slate-500">${refinementImpactDisplay}</p></div>
          <div><span class="text-slate-500" data-i18n="play.ascensao">${escapeHtml(gameT("play.ascensao"))}</span><p class="font-semibold text-amber-300">${ascensionLevel} (${ascensionBonus})</p><p class="text-[10px] text-slate-500">${ascensionImpact}</p></div>
          <div><span class="text-slate-500" data-i18n="play.uso.minimo">${escapeHtml(gameT("play.uso.minimo"))}</span><p class="font-semibold">${requiredRebirths} ${requiredRebirths === 1 ? gameT("shortcut.rebirth") : gameT("play.renascimentos")}</p></div>
          <div class="col-span-2"><span class="text-slate-500" data-i18n="play.bonus.base">${escapeHtml(gameT("play.bonus.base"))}</span><p class="font-semibold text-slate-300">${escapeHtml(gameT("rest.71b0724cb7b6", {v28:(eq.bonusHp || 0),v29:(eq.bonusAttack || 0),v30:(eq.bonusDefense || 0)}))}</p></div>
        </div>
      </details>

      <div class="card-sm mb-3">
        <p class="text-xs text-slate-400 mb-2" data-i18n="play.outros.equipamentos.para.este.slot">${escapeHtml(gameT("play.outros.equipamentos.para.este.slot"))}</p>
        <div id="dashboard-equipment-alternatives" class="dashboard-equipment-alternatives space-y-2 max-h-56 overflow-y-auto pr-1">
          <p class="text-xs text-slate-500" data-i18n="play.carregando.equipamentos.disponiveis">${escapeHtml(gameT("play.carregando.equipamentos.disponiveis"))}</p>
        </div>
      </div>

      <button class="btn-primary w-full py-3 text-base" onclick="document.getElementById('dashboard-equipment-detail-overlay')?.remove()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button>
    </div>
  `;

  document.body.appendChild(overlay);
  dashboardLoadEquipmentAlternatives(eq.slot, eq.id);
}

async function dashboardLoadEquipmentAlternatives(slot, equippedId) {
  const container = document.getElementById("dashboard-equipment-alternatives");
  if (!container) return;
  try {
    const equipment = (await apiGet("/equipment/inventory") || [])
      .filter(item => item.slot === slot && item.id !== equippedId);
    if (!equipment.length) {
      container.innerHTML = `<p class="text-xs text-slate-500" data-i18n="play.nenhum.outro.equipamento.disponivel.para.este.slot">${escapeHtml(gameT("play.nenhum.outro.equipamento.disponivel.para.este.slot"))}</p>`;
      return;
    }
    container.innerHTML = equipment.map(dashboardEquipmentAlternativeCard).join("");
  } catch (err) {
    container.innerHTML = `<p class="text-xs text-red-300">${escapeHtml(err.message)}</p>`;
  }
}

function dashboardEquipmentAlternativeCard(item) {
  const slotEmoji = { WEAPON: "⚔️", ARMOR: "🛡️", ACCESSORY: "💍" };
  const slotName = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") };
  const rarity = String(item.rarity || "COMMON").toLowerCase();
  const refLabel = Number(item.refinementLevel) > 0 ? ` +${item.refinementLevel}` : "";
  const stats = [];
  if (Number(item.effectiveBonusHp) > 0) stats.push(`<span class="text-red-400">${escapeHtml(gameT("rest.cc2180cda1e4", {v0:(item.effectiveBonusHp)}))}</span>`);
  if (Number(item.effectiveBonusAttack) > 0) stats.push(`<span class="text-orange-400">${escapeHtml(gameT("rest.2a850713c9a8", {v0:(item.effectiveBonusAttack)}))}</span>`);
  if (Number(item.effectiveBonusDefense) > 0) stats.push(`<span class="text-blue-400">${escapeHtml(gameT("rest.48f2cce682eb", {v0:(item.effectiveBonusDefense)}))}</span>`);
  const setLabel = typeof invSetLabel === "function" ? invSetLabel(item.setCode) : item.setCode;
  const setBadge = typeof invSetBadge === "function" ? invSetBadge(item.setCode) : "common";
  return `
    <div class="rounded-lg border border-slate-700 bg-slate-900/60 p-2">
      <div class="flex items-center gap-2">
        <div class="text-xl shrink-0">${slotEmoji[item.slot] || "⚔️"}</div>
        <div class="min-w-0 flex-1">
          <p class="font-bold text-xs truncate">${escapeHtml(gameContentField(item, "name"))}${refLabel}</p>
          <div class="flex gap-1 mt-1 flex-wrap items-center">
            ${item.setCode ? `<span class="badge badge-${setBadge}">${escapeHtml(setLabel)}</span>` : ""}
            <span class="badge badge-${rarity}">${escapeHtml(gameT("rest.25172530f229", {v5:(item.tier || "?")}))}</span>
            <span class="text-[10px] text-slate-500">${slotName[item.slot] || item.slot}</span>
          </div>
          ${stats.length ? `<div class="flex gap-2 mt-1 text-[10px] font-bold">${stats.join(" ")}</div>` : ""}
        </div>
        <button class="btn-sm btn-primary shrink-0 text-xs" onclick="dashboardEquipAlternative('${item.id}')" data-i18n="play.equipar">${escapeHtml(gameT("play.equipar"))}</button>
      </div>
    </div>
  `;
}

function dashboardOpenEmptyEquipmentSlot(slot) {
  const slotName = { WEAPON: gameT("rest.c60602de050f"), ARMOR: gameT("rest.504cc3a1ede4"), ACCESSORY: gameT("play.acessorio") };
  const overlay = document.createElement("div");
  overlay.id = "dashboard-equipment-detail-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:50;display:flex;align-items:center;justify-content:center;padding:1rem;";
  overlay.onclick = (event) => { if (event.target === overlay) overlay.remove(); };
  overlay.innerHTML = `
    <div class="card dashboard-equipment-detail-card" style="max-width:560px;width:100%;max-height:92vh;overflow:hidden;border-radius:1rem;margin:0 auto;">
      <div class="flex items-center justify-between mb-3">
        <div>
          <h3 class="text-lg font-bold">${escapeHtml(gameT("rest.5dac62f904a6", {v0:(slotName[slot] || slot)}))}</h3>
          <p class="text-xs text-slate-400 mt-1" data-i18n="play.escolha.um.equipamento.disponivel.para.este.slot">${escapeHtml(gameT("play.escolha.um.equipamento.disponivel.para.este.slot"))}</p>
        </div>
        <button class="text-slate-400 text-xl" onclick="document.getElementById('dashboard-equipment-detail-overlay')?.remove()" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar">${escapeHtml("×")}</button>
      </div>
      <div class="card-sm mb-3">
        <div id="dashboard-equipment-alternatives" class="dashboard-equipment-alternatives space-y-2 max-h-56 overflow-y-auto pr-1">
          <p class="text-xs text-slate-500" data-i18n="play.carregando.equipamentos.disponiveis">${escapeHtml(gameT("play.carregando.equipamentos.disponiveis"))}</p>
        </div>
      </div>
      <button class="btn-primary w-full py-3 text-base" onclick="document.getElementById('dashboard-equipment-detail-overlay')?.remove()" data-i18n="play.fechar">${escapeHtml(gameT("play.fechar"))}</button>
    </div>
  `;
  document.body.appendChild(overlay);
  dashboardLoadEquipmentAlternatives(slot, null);
}

async function dashboardEquipAlternative(equipmentId) {
  try {
    await apiPost("/equipment/equip", { equipmentId });
    document.getElementById("dashboard-equipment-detail-overlay")?.remove();
    showToast(gameT("play.equipamento.equipado"));
    await renderDashboardPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}
