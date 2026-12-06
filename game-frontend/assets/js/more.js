async function renderMorePage() {
  const app = document.getElementById("app");
  showBottomNav("more");

  const groups = [
    {
      label: gameT("more.group.combat.title"),
      items: [
        {route:"skills",icon:"✦",title:gameT("nav.skills"),desc:gameT("nav.skills.desc")},
        { route: "expeditions", icon: "◈", title: gameT("nav.expeditions"), desc: gameT("nav.expeditions.desc") },
        { route: "tower", icon: "♜", title: gameT("nav.tower"), desc: gameT("nav.tower.desc") },
        {
          route: "bosses",
          iconImage: "assets/img/batalhadochefe.webp",
          title: gameT("shortcut.bosses"),
          desc: gameT("nav.bosses.desc"),
        },
        {
          route: "arena",
          icon: "⚔️",
          iconImage: "assets/img/arena.webp",
          title: "Arena",
          desc: gameT("nav.arena.desc"),
        },
        {
          route: "world-boss",
          icon: "🌍",
          iconImage: "assets/img/chefe-mundial.webp",
          title: gameT("nav.world-boss"),
          desc: gameT("rest.a5f8119150e9"),
        },
      ],
    },
    {
      label: gameT("shortcut.activity-calendar"),
      items: [
        { route: "equipment-collection", icon: "🛡", title: gameT("nav.equipment-collection"), desc: gameT("nav.equipment-collection.desc") },
        {
          route: "achievements",
          icon: "🏆",
          title: gameT("nav.achievements"),
          desc: gameT("nav.achievements.desc"),
        },
        {
          route: "mission-teams",
          icon: "◈",
          title: gameT("nav.mission-teams"),
          desc: gameT("nav.mission-teams.desc"),
        },
        {
          route: "activity-calendar",
          icon: "📅",
          iconImage: "assets/img/calendario-atividades.webp",
          title: gameT("nav.activity-calendar"),
          desc: gameT("nav.activity-calendar.desc"),
        },
        {
          route: "rebirth",
          iconImage: "assets/img/rebirth.webp",
          title: gameT("shortcut.rebirth"),
          desc: gameT("nav.rebirth.desc"),
        },
        {
          route: "forge",
          icon: "🔨",
          title: gameT("shortcut.forge"),
          desc: gameT("nav.forge.desc"),
        },
      ],
    },
    {
      label: gameT("more.group.community.title"),
      items: [
        {
          route: "mail",
          icon: "✉️",
          iconImage: "assets/img/correio.webp",
          title: gameT("play.correio"),
          badgeId: "mail-more-unread",
          desc: gameT("nav.mail.desc"),
        },
        {
          route: "clans",
          iconImage: "assets/img/cla.webp",
          title: gameT("shortcut.clans"),
          desc: gameT("nav.clans.desc"),
        },
        {
          route: "ranking",
          iconImage: "assets/img/ranking.webp",
          title: gameT("shortcut.ranking"),
          desc: gameT("nav.ranking.desc"),
        },
      ],
    },
    {
      label: gameT("more.group.trade.title"),
      items: [
        { route: "traveling-merchant", icon: "⚖", title: gameT("nav.traveling-merchant"), desc: gameT("nav.traveling-merchant.desc") },
        {
          route: "auction-house",
          iconImage: "assets/img/casaleilao.webp",
          title: gameT("nav.auction-house"),
          desc: gameT("nav.auction-house.desc"),
        },
      ],
    },
    {
      label: "Digimon",
      items: [
        {
          route: "evolution",
          icon: "ϟ",
          title: gameT("play.evoluir"),
          desc: gameT("nav.evolution.desc"),
        },
        {
          route: "incubation",
          iconImage: "assets/img/incubacao.webp",
          title: gameT("play.incubacao"),
          desc: gameT("nav.incubation.desc"),
        },
        {
          route: "storage",
          iconImage: "assets/img/armazemdigimon.webp",
          title: gameT("play.armazem.digimon"),
          desc: gameT("nav.storage.desc"),
        },
        {
          route: "pokedex",
          iconImage: "assets/img/bibliotecadigimon.webp",
          title: gameT("nav.pokedex"),
          desc: gameT("nav.pokedex.desc"),
        },
        {
          route: "collection",
          icon: "📚",
          title: gameT("shortcut.collection"),
          desc: gameT("nav.collection.desc"),
        },
      ],
    },
    {
      label: gameT("more.group.account.title"),
      items: [
        { route: "activity-history", icon: "◷", title: gameT("nav.activity-history"), desc: gameT("nav.activity-history.desc") },
        { route: "trainer-guide", icon: "🎓", title: gameT("nav.trainer-guide"), desc: gameT("nav.trainer-guide.desc") },
        {
          route: "vip",
          icon: "✦",
          title: "VIP",
          desc: gameT("nav.vip.desc"),
        },
        {
          route: "settings",
          iconClass: "more-icon-settings",
          iconImage: "assets/img/configuracoes.webp",
          title: gameT("nav.settings"),
          desc: gameT("nav.settings.desc"),
        },
      ],
    },
  ];

  const groupDescriptions = {
    Combate: gameT("more.group.combat.desc"),
    Atividades: gameT("more.group.activities.desc"),
    Comunidade: gameT("more.group.community.desc"),
    Comércio: gameT("more.group.trade.desc"),
    Digimon: gameT("more.group.digimon.desc"),
    Conta: gameT("more.group.account.desc"),
  };

  const groupIds={Combate:"combat",Atividades:"activities",Comunidade:"community","Comércio":"trade",Digimon:"digimon",Conta:"account"};
  const renderItem = (item) => `
        <button class="more-menu-item" onclick="navigateTo('${item.route}')" aria-label="${escapeAttr(gameT('common.open',{name:gameT('nav.'+item.route,{},gameContentField(item, "title"))}))}" data-i18n-aria="common.open" data-i18n-name-key="nav.${item.route}">
          <span class="more-menu-icon">
            ${item.iconImage ? `<img src="${item.iconImage}" alt="" class="more-menu-image ${item.iconClass || ""}" />` : `<span class="more-menu-emoji">${item.icon}</span>`}
          </span>
          <span class="more-menu-copy">
            <span class="more-menu-title"><span data-i18n="nav.${item.route}">${escapeHtml(gameT("nav."+item.route,{},gameContentField(item, "title")))}</span>${item.badgeId ? ` <span id="${item.badgeId}" class="badge hidden align-middle"></span>` : ""}</span>
            <span class="more-menu-description" data-i18n="nav.${item.route}.desc">${escapeHtml(gameT("nav."+item.route+".desc",{},item.desc))}</span>
          </span>
          <span class="more-menu-arrow" aria-hidden="true">→</span>
        </button>`;

  const renderGroup = (group, index) => `
      <section class="more-section">
        <div class="more-section-heading">
          <span class="more-section-number">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3 class="more-section-title" data-i18n="more.group.${groupIds[group.label]}.title">${escapeHtml(gameT("more.group."+groupIds[group.label]+".title",{},group.label))}</h3>
            <p class="more-section-description" data-i18n="more.group.${groupIds[group.label]}.desc">${escapeHtml(gameT("more.group."+groupIds[group.label]+".desc",{},groupDescriptions[group.label]))}</p>
          </div>
        </div>
        <div class="more-menu-list">
${group.items.map(renderItem).join("\n")}
        </div>
      </section>`;

  app.innerHTML = `
    <div class="page-container more-page-container">
      <header class="more-page-header">
        <div class="more-page-kicker"><span class="more-page-kicker-dot"></span><span data-i18n="more.kicker">${escapeHtml(gameT("more.kicker"))}</span></div>
        <div class="more-page-heading-row">
          <div>
            <h2 class="more-page-title" data-i18n="nav.more">${escapeHtml(gameT("nav.more"))}</h2>
            <p class="more-page-subtitle" data-i18n="more.subtitle">${escapeHtml(gameT("more.subtitle"))}</p>
          </div>
          <span class="more-page-count">${groups.reduce((total, group) => total + group.items.length, 0)}<small data-i18n="more.options">${escapeHtml(gameT("more.options"))}</small></span>
        </div>
      </header>
      <p class="more-page-language-notice" data-i18n="language.partial">${escapeHtml(gameT("language.partial"))}</p>
      <div class="more-sections-grid">
${groups.map(renderGroup).join("\n")}
      </div>
    </div>
  `;
  applyGameTranslations(app);
  moreLoadMailUnread();
}

async function moreLoadMailUnread() {
  const badge = document.getElementById("mail-more-unread");
  if (!badge) return;
  try {
    const result = await apiGet("/mail/unread-count");
    const count = Number(result.count || 0);
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.classList.toggle("hidden", count === 0);
  } catch (err) {
    badge.classList.add("hidden");
  }
}
