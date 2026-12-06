async function renderStarterPage() {
  const app = document.getElementById("app");
  const nav = document.getElementById("bottom-nav");
  if (nav) nav.classList.add("hidden");

  try {
    const startup = await apiGet("/players/me/startup");
    if (startup && startup.redirectTo) {
      if (startup.redirectTo === "DIGITAMA_HATCHING") {
        const hatched = await apiPost("/digitama/hatch");
        renderHatchingAnimation(hatched, startup.selectedDigitama);
        return;
      }
      if (startup.redirectTo !== "DIGITAMA_SELECTION") {
        const route = startup.redirectTo === "DIGIMON_SELECTION" ? "digimon-select" : "dashboard";
        navigateTo(route);
        return;
      }
    }
  } catch (err) {
    console.error("renderStarterPage: erro ao verificar estado inicial", err);
  }

  app.innerHTML = `
    <div class="flex items-center justify-center min-h-screen p-4">
      <div class="w-full max-w-lg text-center">
        <h2 class="text-2xl font-bold text-cyan-400 mb-2" data-i18n="cycle.escolha.seu.digitama">${escapeHtml(gameT("cycle.escolha.seu.digitama"))}</h2>
        <p class="text-slate-400 text-sm mb-8" data-i18n="cycle.selecione.um.digitama.para.comecar.sua.jornada.no.mundo.digital">${escapeHtml(gameT("cycle.selecione.um.digitama.para.comecar.sua.jornada.no.mundo.digital"))}</p>
        <div id="starter-list" class="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div class="card animate-pulse"><div class="h-32"></div></div>
          <div class="card animate-pulse"><div class="h-32"></div></div>
          <div class="card animate-pulse"><div class="h-32"></div></div>
        </div>
        <div id="starter-error" class="hidden mt-4 p-3 rounded-lg bg-red-950/50 border border-red-900 text-red-300 text-sm"></div>
      </div>
    </div>
  `;

  try {
    const pools = await apiGet("/digitama-pools/available");
    renderStarterCards(pools || []);
  } catch (err) {
    document.getElementById("starter-error").textContent = err.message;
    document.getElementById("starter-error").classList.remove("hidden");
  }
}

function renderStarterCards(pools) {
  const types = [
    { type: "FIRE", color: "border-orange-500", bg: "bg-orange-950/30", label: gameT("play.fogo") },
    { type: "WATER", color: "border-blue-500", bg: "bg-blue-950/30", label: gameT("play.agua") },
    { type: "NATURE", color: "border-green-500", bg: "bg-green-950/30", label: gameT("cycle.planta") },
    { type: "EARTH", color: "border-amber-500", bg: "bg-amber-950/30", label: gameT("play.terra") },
    { type: "WIND", color: "border-sky-500", bg: "bg-sky-950/30", label: gameT("play.vento") },
    { type: "LIGHT", color: "border-yellow-300", bg: "bg-yellow-950/30", label: gameT("play.luz") },
    { type: "DARK", color: "border-violet-500", bg: "bg-violet-950/30", label: gameT("cycle.trevas") },
    { type: "THUNDER", color: "border-yellow-500", bg: "bg-yellow-950/20", label: gameT("play.trovao") },
    { type: "NEUTRAL", color: "border-slate-400", bg: "bg-slate-800/30", label: gameT("play.neutro") },
    { type: "ICE", color: "border-cyan-300", bg: "bg-cyan-950/30", label: gameT("play.gelo") },
    { type: "STEEL", color: "border-slate-300", bg: "bg-slate-700/30", label: gameT("play.metal") }
  ];
  const poolsByType = new Map((pools || []).map(pool => [String(pool.type || ""), pool]));
  const container = document.getElementById("starter-list");

  container.innerHTML = types.map(t => {
    const pool = poolsByType.get(t.type);
    const entries = pool && Array.isArray(pool.entries) ? pool.entries : [];
    const selectable = Boolean(pool && pool.selectable && entries.length > 0);
    const stateClasses = selectable
      ? "hover:scale-105 transition-transform cursor-pointer"
      : "opacity-50 cursor-not-allowed";
    const lockedMarkup = selectable ? "" : `
      <span class="inline-block badge badge-common mt-2" data-i18n="play.bloqueado">${escapeHtml(gameT("play.bloqueado"))}</span>
      <p class="text-xs text-slate-500 mt-1">${escapeHtml(pool && gameContentField(pool, "lockedReason") || gameT("cycle.sem.digimon.baby.elegivel"))}</p>
    `;

    return `
      <button type="button" class="card ${t.color} ${t.bg} ${stateClasses} text-center"
        ${selectable ? `onclick="starterSelect('${t.type}')"` : "disabled aria-disabled=\"true\""}>
        <span class="starter-egg starter-egg--${t.type.toLowerCase()}" aria-hidden="true"></span>
        <h3 class="font-bold text-sm mb-1">${t.label}</h3>
        <p class="text-xs text-slate-400">${escapeHtml(gameT("cycle.digitama.element", {element:t.label}))}</p>
        ${lockedMarkup}
      </button>
    `;
  }).join("");
}

async function starterSelect(type) {
  const errorDiv = document.getElementById("starter-error");
  errorDiv.classList.add("hidden");

  try {
    await apiPost("/digitama/select", { type });
    const hatched = await apiPost("/digitama/hatch");
    renderHatchingAnimation(hatched, type);
  } catch (err) {
    errorDiv.textContent = err.message;
    errorDiv.classList.remove("hidden");
  }
}

function renderHatchingAnimation(digimon, type) {
  const theme = /^(FIRE|WATER|NATURE|EARTH|WIND|LIGHT|DARK|THUNDER|NEUTRAL|ICE|STEEL)$/.test(type)
    ? type.toLowerCase()
    : "neutral";
  const eggVisual = `<div class="egg-body starter-egg starter-egg--${theme}" aria-hidden="true"></div>`;
  const app = document.getElementById("app");
  const nav = document.getElementById("bottom-nav");
  if (nav) nav.classList.add("hidden");

  app.innerHTML = `
    <div class="flex items-center justify-center min-h-screen p-4">
      <div class="w-full max-w-sm text-center">
        <div id="hatch-stage-egg" class="hatch-container">
          <div class="hatch-glow"></div>
          <div id="hatch-egg" class="hatch-egg">
            ${eggVisual}
          </div>
          <p class="text-slate-400 text-sm mt-6 animate-pulse" data-i18n="cycle.chocando">${escapeHtml(gameT("cycle.chocando"))}</p>
          <div class="hatch-particles" id="hatch-particles"></div>
        </div>

        <div id="hatch-stage-crack" class="hatch-container hidden">
          <div class="hatch-glow hatch-glow-intense"></div>
          <div class="hatch-egg hatch-egg-crack">
            ${eggVisual}
            <div class="crack-lines">✨</div>
          </div>
          <p class="text-cyan-400 text-sm mt-6 font-bold animate-pulse" data-i18n="cycle.esta.nascendo">${escapeHtml(gameT("cycle.esta.nascendo"))}</p>
        </div>

        <div id="hatch-stage-reveal" class="hatch-container hidden">
          <div class="hatch-burst"></div>
          <div class="hatch-reveal-digimon">
            ${renderDigimonVisual(digimon.imageUrl, digimon.stage, "w-28 h-28", "text-6xl")}
          </div>
          <h2 class="text-2xl font-bold text-cyan-400 mt-6">${escapeHtml(gameContentField(digimon, "name"))}</h2>
          <p class="text-slate-400 text-sm mt-1">${escapeHtml(digimon.type)}</p>
          <div class="flex justify-center gap-2 mt-3">
            <span class="badge badge-${digimon.stage ? digimon.stage.toLowerCase() : 'baby'}">${escapeHtml(digimon.stage)}</span>
            <span class="badge badge-${digimon.rarity ? digimon.rarity.toLowerCase() : 'common'}">${escapeHtml(formatRarity(digimon.rarity))}</span>
          </div>
          <div class="grid grid-cols-3 gap-3 mt-4">
            <div class="card-sm text-center">
              <p class="text-xs text-slate-400">${escapeHtml("HP")}</p>
              <p class="text-sm font-bold text-green-400">${digimon.hp}</p>
            </div>
            <div class="card-sm text-center">
              <p class="text-xs text-slate-400">${escapeHtml("ATK")}</p>
              <p class="text-sm font-bold text-red-400">${digimon.attack}</p>
            </div>
            <div class="card-sm text-center">
              <p class="text-xs text-slate-400">${escapeHtml("DEF")}</p>
              <p class="text-sm font-bold text-blue-400">${digimon.defense}</p>
            </div>
          </div>
          <button id="hatch-confirm-btn" type="button" class="btn-primary w-full mt-6" onclick="hatchConfirm('${digimon.id}')">
            ${escapeHtml(gameT("cycle.comecar.jornada"))}
          </button>
          <div id="hatch-error" class="hidden mt-3 p-3 rounded-lg bg-red-950/50 border border-red-900 text-red-300 text-sm" role="alert"></div>
        </div>
      </div>
    </div>
  `;

  runHatchSequence();
}

function runHatchSequence() {
  const egg = document.getElementById("hatch-egg");
  const stageEgg = document.getElementById("hatch-stage-egg");
  const stageCrack = document.getElementById("hatch-stage-crack");
  const stageReveal = document.getElementById("hatch-stage-reveal");

  egg.classList.add("hatch-wobble");

  setTimeout(() => {
    egg.classList.remove("hatch-wobble");
    egg.classList.add("hatch-wobble-intense");
  }, 2000);

  setTimeout(() => {
    stageEgg.classList.add("hidden");
    stageCrack.classList.remove("hidden");
  }, 3500);

  setTimeout(() => {
    stageCrack.classList.add("hidden");
    stageReveal.classList.remove("hidden");
    stageReveal.classList.add("hatch-reveal-animate");
  }, 5000);
}

async function hatchConfirm(digimonId) {
  const btn = document.getElementById("hatch-confirm-btn");
  const errorDiv = document.getElementById("hatch-error");

  if (errorDiv) {
    errorDiv.textContent = "";
    errorDiv.classList.add("hidden");
  }

  if (!digimonId || digimonId === "undefined" || digimonId === "null") {
    console.error("hatchConfirm: digimonId inválido", digimonId);
    showToast(gameT("cycle.nao.foi.possivel.identificar.o.digimon.chocado"), "error");
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = gameT("cycle.iniciando.jornada");
  }

  try {
    console.log("hatchConfirm: selecionando Digimon", digimonId);
    await apiPost("/digimon/select", { digimonId: digimonId });
    console.log("hatchConfirm: sucesso, navegando para dashboard");
    // Remove a tela de seleção do histórico para o botão "voltar" não voltar ao starter
    history.replaceState(null, "", window.location.pathname + window.location.search + "#dashboard");
    navigateTo("dashboard");
  } catch (err) {
    console.error("hatchConfirm: erro", err);
    const message = err && err.message ? err.message : gameT("cycle.nao.foi.possivel.iniciar.a.jornada");
    showToast(message, "error");
    if (errorDiv) {
      errorDiv.textContent = message;
      errorDiv.classList.remove("hidden");
    }

    if (btn) {
      btn.disabled = false;
      btn.textContent = gameT("cycle.comecar.jornada");
    }
  }
}

async function renderDigimonSelectPage() {
  const app = document.getElementById("app");
  showBottomNav("digimons");

  app.innerHTML = `
    <div class="page-container">
      <div class="w-full max-w-lg mx-auto">
        <h2 class="text-2xl font-bold text-cyan-400 mb-2 text-center" data-i18n="cycle.selecione.seu.digimon">${escapeHtml(gameT("cycle.selecione.seu.digimon"))}</h2>
        <div id="digimon-new-notice"></div>
        <div id="digimon-slot-info" class="mb-3"></div>
        <p class="text-slate-400 text-sm mb-4 text-center" data-i18n="cycle.escolha.qual.digimon.sera.seu.parceiro.ativo.voce.pode.manter.os.demais.no.sto">${escapeHtml(gameT("cycle.escolha.qual.digimon.sera.seu.parceiro.ativo.voce.pode.manter.os.demais.no.sto"))}</p>
        <div id="digimon-select-list" class="flex flex-col gap-3">
          <div class="card animate-pulse"><div class="h-20"></div></div>
        </div>
        <div class="mt-4 text-center">
          <button class="btn-sm" style="background:#1e3a5f;color:#7dd3fc" onclick="navigateTo('storage')" data-i18n="cycle.storage.ver.guardados">${escapeHtml(gameT("cycle.storage.ver.guardados"))}</button>
        </div>
        <div id="digimon-select-error" class="hidden mt-4 p-3 rounded-lg bg-red-950/50 border border-red-900 text-red-300 text-sm"></div>
      </div>
    </div>
  `;

  try {
    const [digimons, dashboard] = await Promise.all([
      apiGet("/digimon/me"),
      apiGet("/players/me/dashboard")
    ]);

    const slotInfo = dashboard.slotInfo;
    const newDigimonId = window._routeParams?.newDigimonId || null;
    const newDigimon = newDigimonId
      ? digimons.find(d => String(d.id) === String(newDigimonId))
      : null;

    if (newDigimonId) {
      const noticeEl = document.getElementById("digimon-new-notice");
      if (noticeEl) {
        noticeEl.innerHTML = newDigimon
          ? `<div class="card-sm mb-3 border-emerald-700 bg-emerald-950/30 text-center"><p class="text-emerald-300 font-bold text-sm">${escapeHtml(gameT("cycle.collection.added", {name:gameContentField(newDigimon, "name")}))}</p><p class="text-xs text-slate-400 mt-1" data-i18n="cycle.escolha.entre.tornar.ativo.ou.enviar.para.storage">${escapeHtml(gameT("cycle.escolha.entre.tornar.ativo.ou.enviar.para.storage"))}</p></div>`
          : `<div class="card-sm mb-3 border-amber-700 bg-amber-950/30 text-center"><p class="text-amber-300 font-bold text-sm" data-i18n="cycle.o.digimon.chocado.nao.foi.localizado.na.sua.colecao">${escapeHtml(gameT("cycle.o.digimon.chocado.nao.foi.localizado.na.sua.colecao"))}</p><p class="text-xs text-slate-400 mt-1" data-i18n="cycle.atualize.a.pagina.ou.verifique.o.storage">${escapeHtml(gameT("cycle.atualize.a.pagina.ou.verifique.o.storage"))}</p></div>`;
      }
    }

    if (slotInfo) {
      const infoEl = document.getElementById("digimon-slot-info");
      infoEl.innerHTML = `
        <div class="flex justify-center text-xs">
          <span class="text-slate-400">${escapeHtml(gameT("cycle.storage.capacity",{used:slotInfo.storedDigimons,max:slotInfo.maxStorageSlots}))}</span>
        </div>
      `;
    }

    renderDigimonSelectCards(digimons, dashboard, newDigimonId);
  } catch (err) {
    const errorDiv = document.getElementById("digimon-select-error");
    errorDiv.textContent = err.message;
    errorDiv.classList.remove("hidden");
  }
}

function renderDigimonSelectCards(digimons, dashboard, newDigimonId = null) {
  const container = document.getElementById("digimon-select-list");

  if (!digimons || digimons.length === 0) {
    container.innerHTML = `<p class="text-slate-400 text-sm" data-i18n="play.storage.nenhum.digimon.encontrado">${escapeHtml(gameT("play.storage.nenhum.digimon.encontrado"))}</p>`;
    return;
  }

  const activeDigimonId = dashboard && dashboard.activeDigimon ? dashboard.activeDigimon.id : null;

  container.innerHTML = digimons.map(d => {
    const isActive = d.id === activeDigimonId;
    const isHatched = d.status === "HATCHED";
    const isNew = newDigimonId && String(d.id) === String(newDigimonId);

    return `
    <div id="digimon-card-${escapeAttr(String(d.id))}" class="card flex items-center gap-4 text-left ${isActive ? 'border-cyan-700' : isHatched ? 'border-amber-700 ring-1 ring-amber-500/30' : isNew ? 'border-emerald-600 ring-1 ring-emerald-500/40' : ''}">
      ${renderDigimonVisual(d.imageUrl, d.stage, "w-14 h-14", "text-4xl")}
      <div class="flex-1 min-w-0">
        <h3 class="font-bold text-sm truncate">${escapeHtml(gameContentField(d, "name"))} ${isActive ? `<span class="text-cyan-400 text-xs" data-i18n="cycle.ativo">${escapeHtml(gameT("cycle.ativo"))}</span>` : isHatched ? `<span class="text-amber-400 text-xs" data-i18n="cycle.aguardando.escolha">${escapeHtml(gameT("cycle.aguardando.escolha"))}</span>` : isNew ? `<span class="text-emerald-400 text-xs" data-i18n="cycle.recem.chocado">${escapeHtml(gameT("cycle.recem.chocado"))}</span>` : ''}</h3>
        <div class="flex gap-2 mt-1">
          <span class="badge badge-${d.stage ? d.stage.toLowerCase() : 'baby'}">${escapeHtml(d.stage)}</span>
          <span class="badge badge-${d.rarity ? d.rarity.toLowerCase() : 'common'}">${escapeHtml(formatRarity(d.rarity))}</span>
          <span class="badge-xs">${escapeHtml(gameT("rest.c756764b2feb", {v9:(d.level)}))}</span>
        </div>
        <div class="flex gap-3 mt-2 text-xs text-slate-400">
          <span class="text-green-400">${escapeHtml(gameT("rest.173307abbe3f", {v10:(d.hp)}))}</span>
          <span class="text-red-400">${escapeHtml(gameT("rest.c0ee4cb0683f", {v11:(d.attack)}))}</span>
          <span class="text-blue-400">${escapeHtml(gameT("rest.689e218cacfa", {v12:(d.defense)}))}</span>
        </div>
      </div>
      <div class="flex flex-col gap-1">
        ${isActive ? `<span class="text-xs text-cyan-400 font-bold text-right" data-i18n="cycle.ativo.8263fd">${escapeHtml(gameT("cycle.ativo.8263fd"))}</span>` : isHatched ? `<button class="btn-primary btn-sm" onclick="selectDigimon('${d.id}')" data-i18n="play.tornar.ativo">${escapeHtml(gameT("play.tornar.ativo"))}</button><button class="btn-sm text-xs" style="background:#78350f;color:#fbbf24" onclick="storeDigimon('${d.id}')" data-i18n="cycle.enviar.para.storage">${escapeHtml(gameT("cycle.enviar.para.storage"))}</button>` : `<button class="btn-primary btn-sm" onclick="selectDigimon('${d.id}')" data-i18n="play.tornar.ativo">${escapeHtml(gameT("play.tornar.ativo"))}</button>`}
      </div>
    </div>
  `;
  }).join("");

  if (newDigimonId) {
    document.getElementById(`digimon-card-${newDigimonId}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

async function selectDigimon(digimonId) {
  try {
    await apiPost("/digimon/select", { digimonId: digimonId });
    navigateTo("dashboard");
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function storeDigimon(digimonId) {
  try {
    await apiPost(`/digimon/${digimonId}/store`, {});
    showToast(gameT("cycle.digimon.enviado.para.o.storage"));
    renderDigimonSelectPage();
  } catch (err) {
    showToast(err.message, "error");
  }
}