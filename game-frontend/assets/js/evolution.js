let evoData = null;
let evoDigimonId = null;

async function renderEvolutionPage() {
  const app = document.getElementById("app");
  showBottomNav("digimons");

  app.innerHTML = `
    <div class="page-container">
      <header class="progression-page-header mb-4">
        <div>
          <p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="cycle.sistema.de.progressao">${escapeHtml(gameT("cycle.sistema.de.progressao"))}</p>
          <h2 class="progression-page-title" data-i18n="play.evolucao">${escapeHtml(gameT("play.evolucao"))}</h2>
          <p class="progression-page-subtitle" data-i18n="cycle.escolha.o.proximo.estagio.e.prepare.seu.digimon.para.o.salto">${escapeHtml(gameT("cycle.escolha.o.proximo.estagio.e.prepare.seu.digimon.para.o.salto"))}</p>
        </div>
        <button class="progression-back-button" onclick="navigateTo('dashboard')"><span aria-hidden="true">←</span> ${escapeHtml(gameT("common.back"))}</button>
      </header>
      <div id="evo-content">
        <div class="card animate-pulse"><div class="h-32"></div></div>
      </div>
    </div>
  `;

  try {
    const dashboard = await apiGet("/players/me/dashboard");
    const d = dashboard.activeDigimon;
    if (!d) {
      document.getElementById("evo-content").innerHTML = `
        <div class="card"><p class="text-slate-400 text-center" data-i18n="cycle.nenhum.digimon.ativo">${escapeHtml(gameT("cycle.nenhum.digimon.ativo"))}</p></div>
      `;
      return;
    }

    evoDigimonId = d.id;
    evoData = await apiGet(`/digimon/${d.id}/evolution-options`);
    evoRender(d);
  } catch (err) {
    document.getElementById("evo-content").innerHTML = `
      <div class="card border-red-900">
        <p class="text-red-300">${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

function evoRender(digimon) {
  const content = document.getElementById("evo-content");
  const options = evoData.options || [];

  // Current digimon summary
  let html = `
    <section class="progression-hero progression-hero-cyan mb-4">
      <div class="progression-hero-topline"><span class="progression-hero-kicker" data-i18n="cycle.digimon.selecionado">${escapeHtml(gameT("cycle.digimon.selecionado"))}</span><span class="progression-hero-status" data-i18n="cycle.estagio.atual">${escapeHtml(gameT("cycle.estagio.atual"))}</span></div>
      <div class="flex items-center gap-3">
        <div class="progression-hero-visual">${renderDigimonVisual(digimon.imageUrl, digimon.stage, "w-14 h-14", "text-4xl")}</div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-lg truncate">${escapeHtml(gameContentField(digimon, "name"))}</h3>
            <span class="text-sm font-bold text-cyan-400">${escapeHtml(gameT("rest.2e903a88845f", {v4:(digimon.level)}))}</span>
          </div>
          <div class="flex gap-2 mt-1 flex-wrap">
            <span class="badge badge-${digimon.stage.toLowerCase()}">${evoFormatStage(digimon.stage)}</span>
            <span class="badge badge-${digimon.rarity.toLowerCase()}">${escapeHtml(formatRarity(digimon.rarity))}</span>${renderRarityDieIndicator(digimon)}
            ${evoData.currentAttribute ? `<span class="badge badge-common">${escapeHtml(formatAttribute(evoData.currentAttribute))}</span>` : ""}
            ${evoData.currentElement ? `<span class="badge badge-common">${escapeHtml(formatElement(evoData.currentElement))}</span>` : ""}
          </div>
          ${renderRarityDieDetails(digimon)}
        </div>
      </div>
    </section>
  `;

  if (options.length === 0) {
    html += `
      <section class="evolution-empty-state">
        <div class="evolution-empty-icon" aria-hidden="true">🏆</div>
        <p class="evolution-empty-title" data-i18n="cycle.estagio.maximo.alcancado">${escapeHtml(gameT("cycle.estagio.maximo.alcancado"))}</p>
        <p class="evolution-empty-copy" data-i18n="cycle.seu.digimon.ja.chegou.ao.fim.desta.linha.evolutiva.use.rebirth.para.abrir.um.n">${escapeHtml(gameT("cycle.seu.digimon.ja.chegou.ao.fim.desta.linha.evolutiva.use.rebirth.para.abrir.um.n"))}</p>
        <button type="button" class="progression-button progression-button-amber evolution-rebirth-button" onclick="navigateTo('rebirth')"><span class="evolution-rebirth-icon" aria-hidden="true">↻</span><span data-i18n="cycle.ir.para.rebirth">${escapeHtml(gameT("cycle.ir.para.rebirth"))}</span></button>
      </section>
    `;
  } else {
    html += `<section class="evolution-options-section"><div class="dashboard-section-heading"><div><p class="progression-eyebrow progression-eyebrow-cyan" data-i18n="cycle.proximo.passo">${escapeHtml(gameT("cycle.proximo.passo"))}</p><h3 class="progression-panel-title" data-i18n="cycle.opcoes.de.evolucao">${escapeHtml(gameT("cycle.opcoes.de.evolucao"))}</h3></div><span class="evolution-option-count">${escapeHtml(gameT("cycle.routes", {count:options.length}))}</span></div><p class="dashboard-section-note" data-i18n="cycle.compare.atributos.e.requisitos.antes.de.confirmar">${escapeHtml(gameT("cycle.compare.atributos.e.requisitos.antes.de.confirmar"))}</p><div class="evolution-options-list">${options.map(opt => evoRenderOption(opt, digimon)).join("")}</div></section>`;
  }

  content.innerHTML = html;
}

function evoRenderOption(opt, digimon) {
  const next = opt.nextStep;
  const req = opt.requirements;
  const canEvolve = opt.canEvolve;

  const stageBadge = next.stage ? `badge-${next.stage.toLowerCase()}` : "badge-common";

  // Requirements check
  const levelMet = digimon.level >= req.level;
  const materials = req.materials || [];
  const allMaterialsMet = materials.every(m => m.playerHas >= m.quantity);

  // Stats comparison
  const statsHtml = `
    <div class="evolution-stat-grid">
      <div class="evolution-stat evolution-stat-hp"><span>${escapeHtml("HP")}</span><strong>${next.baseHp}</strong></div>
      <div class="evolution-stat evolution-stat-atk"><span>${escapeHtml("ATK")}</span><strong>${next.baseAtk}</strong></div>
      <div class="evolution-stat evolution-stat-def"><span>${escapeHtml("DEF")}</span><strong>${next.baseDef}</strong></div>
    </div>
  `;

  // Requirements list
  let reqHtml = `
    <div class="evolution-requirements">
      <div class="evolution-requirements-heading"><p data-i18n="cycle.requisitos.para.evoluir">${escapeHtml(gameT("cycle.requisitos.para.evoluir"))}</p><span class="${canEvolve ? "evolution-requirements-ready" : ""}">${canEvolve ? gameT("cycle.pronto.eb72a6") : gameT("cycle.verifique")}</span></div>
      <div class="evolution-requirements-list">
        <div class="evolution-requirement-row"><span>${escapeHtml(gameT("play.level.value",{level:req.level}))}</span><span class="${levelMet ? 'evolution-check' : 'evolution-missing'}">${levelMet ? '✓' : `Lv.${digimon.level}/${req.level}`}</span></div>
  `;

  materials.forEach(m => {
    const met = m.playerHas >= m.quantity;
    reqHtml += `
      <div class="evolution-requirement-row"><span>${escapeHtml(gameItemName(m.materialCode,gameContentField(m, "description") || m.materialCode))}</span><span class="${met ? 'evolution-check' : 'evolution-missing'}">${m.playerHas}/${m.quantity}</span></div>
    `;
  });

  reqHtml += `</div></div>`;

  // Reason text if can't evolve
  const reasonHtml = !canEvolve && opt.reason ? `
    <p class="text-xs text-red-400 mt-2">${escapeHtml(gameContentField(opt, "reason"))}</p>
  ` : "";

  return `
    <article class="evolution-option-card ${canEvolve ? 'evolution-option-card-ready' : ''}">
      <div class="evolution-option-heading"><div><p class="progression-eyebrow progression-eyebrow-cyan">${canEvolve ? gameT("cycle.rota.disponivel") : gameT("cycle.rota.bloqueada")}</p><p class="evolution-option-title" data-i18n="cycle.proximo.estagio">${escapeHtml(gameT("cycle.proximo.estagio"))}</p></div><span class="evolution-option-arrow" aria-hidden="true">→</span></div>
      <div class="flex items-center gap-3">
        ${renderDigimonVisual(next.imageUrl, next.stage, "w-12 h-12", "text-3xl")}
        <div class="flex-1 min-w-0">
          <p class="font-bold truncate">${escapeHtml(gameContentField(next, "name"))}</p>
          <div class="flex gap-2 mt-1 flex-wrap">
            <span class="badge ${stageBadge}">${evoFormatStage(next.stage)}</span>
            ${next.attribute ? `<span class="badge badge-common">${escapeHtml(formatAttribute(next.attribute))}</span>` : ""}
            ${next.element ? `<span class="badge badge-common">${escapeHtml(formatElement(next.element))}</span>` : ""}
          </div>
          ${statsHtml}
        </div>
      </div>
      ${reqHtml}
      ${reasonHtml}
      <div class="mt-3 space-y-2">
        ${["BABY_II", "ROOKIE", "CHAMPION", "ULTIMATE", "MEGA"].includes(next.stage) && materials.some(material => material.playerHas < material.quantity)
          ? `<button type="button" class="btn-secondary w-full" onclick="evoOpenFragmentExchange(${opt.evolutionLineId})" data-i18n="cycle.trocar.fragmentos">${escapeHtml(gameT("cycle.trocar.fragmentos"))}</button>`
          : ""}
        <button class="progression-button progression-button-cyan w-full ${!canEvolve ? 'opacity-50 cursor-not-allowed' : ''}"
          ${canEvolve ? `onclick="evoEvolve(${opt.evolutionLineId})"` : 'disabled'}
          id="evo-btn-${opt.evolutionLineId}">
          ${canEvolve ? gameT("cycle.evoluir") : gameT("cycle.requisitos.nao.atendidos")}
        </button>
      </div>
    </article>
  `;
}

async function evoOpenFragmentExchange(lineId) {
  const content = document.getElementById("evo-content");
  const endpoint = `/digimon/${evoDigimonId}/fragment-exchange/${lineId}`;
  if (document.getElementById("evo-fragment-exchange")) return;

  const dialog = document.createElement("dialog");
  dialog.id = "evo-fragment-exchange";
  dialog.className = "card w-[calc(100%-2rem)] max-w-md max-h-[85vh] overflow-auto text-slate-100";
  dialog.setAttribute("aria-labelledby", "evo-fragment-title");
  dialog.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <h3 id="evo-fragment-title" class="font-bold" data-i18n="cycle.trocar.fragmentos">${escapeHtml(gameT("cycle.trocar.fragmentos"))}</h3>
      <button type="button" aria-label="${escapeAttr(gameT("play.fechar"))}" data-i18n-aria="play.fechar" class="btn-sm" data-close>${escapeHtml("×")}</button>
    </div>
    <div data-offer class="mt-3" data-i18n="cycle.carregando.fragmentos">${escapeHtml(gameT("cycle.carregando.fragmentos"))}</div>`;
  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  dialog.addEventListener("close", () => dialog.remove());
  document.body.appendChild(dialog);
  dialog.showModal();

  const offer = dialog.querySelector("[data-offer]");
  try {
    const { targetName, rate, inputs, targetStage, dailyLimit, remainingToday } = await apiGet(endpoint);
    if (!dialog.isConnected || !content.isConnected) {
      dialog.remove();
      return;
    }
    const available = inputs.reduce((total, item) => total + item.quantity, 0);
    offer.innerHTML = `
      <p class="text-sm text-slate-300">${escapeHtml(gameT("cycle.exchange.offer", {rate,stage:evoFormatStage(targetStage),name:targetName}))}</p>
      <p class="mt-2 text-sm text-slate-400">${dailyLimit == null ? gameT("cycle.administrador.sem.limite.diario") : gameT("cycle.exchange.daily", {limit:dailyLimit,remaining:remainingToday})}</p>
      ${remainingToday === 0 ? `<p class="mt-3 text-sm text-amber-300" data-i18n="cycle.limite.diario.deste.estagio.atingido">${escapeHtml(gameT("cycle.limite.diario.deste.estagio.atingido"))}</p>` : available < rate ? `<p class="mt-3 text-sm text-amber-300" data-i18n="cycle.voce.ainda.nao.tem.fragmentos.suficientes.para.uma.troca">${escapeHtml(gameT("cycle.voce.ainda.nao.tem.fragmentos.suficientes.para.uma.troca"))}</p>` : `
        <form class="mt-3 space-y-3">
          <div class="max-h-60 space-y-2 overflow-auto">
            ${inputs.map(item => `<label class="flex items-center justify-between gap-3 text-sm">
              <span>${escapeHtml(gameContentField(item, "name"))} <small class="text-slate-400">(${escapeHtml(gameT("play.available.count",{count:item.quantity}))})</small></span>
              <input class="input w-20 shrink-0" name="${escapeAttr(item.code)}" type="number" min="0" max="${item.quantity}" step="1" value="0" />
            </label>`).join("")}
          </div>
          <p data-total class="text-sm text-slate-300" aria-live="polite"></p>
          <p data-error class="text-sm text-red-300" role="alert"></p>
          <button type="submit" class="btn-primary w-full" disabled data-i18n="cycle.confirmar.troca">${escapeHtml(gameT("cycle.confirmar.troca"))}</button>
        </form>`}`;
    const form = offer.querySelector("form");
    if (!form) return;
    const submit = form.querySelector("[type=submit]");
    const fields = [...form.querySelectorAll("input")];
    const close = dialog.querySelector("[data-close]");
    const error = form.querySelector("[data-error]");
    let submitting = false;
    dialog.addEventListener("cancel", event => {
      if (submitting) event.preventDefault();
    });

    function updateTotal() {
      const total = fields.reduce((sum, field) => sum + Number(field.value), 0);
      const valid = fields.every(field => field.validity.valid) && total >= rate && total % rate === 0 && total <= 2997 && (remainingToday == null || total / rate <= remainingToday);
      submit.disabled = submitting || !valid;
      form.querySelector("[data-total]").textContent = valid
        ? gameT("cycle.exchange.total", {total,received:total/rate})
        : gameT("cycle.exchange.invalid", {total,rate,max:remainingToday==null?2997:Math.min(2997,remainingToday*rate)});
      return valid;
    }

    form.addEventListener("input", updateTotal);
    updateTotal();
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (submitting || !updateTotal()) return;
      const selection = Object.fromEntries(fields.filter(field => Number(field.value) > 0)
        .map(field => [field.name, Number(field.value)]));
      submitting = true;
      submit.disabled = true;
      close.disabled = true;
      fields.forEach(field => { field.disabled = true; });
      error.textContent = "";
      try {
        const result = await apiPost(endpoint, { inputs: selection });
        dialog.close();
        showToast(gameT("cycle.exchange.done", {count:result.quantity,name:result.targetName}));
        if (content.isConnected) await renderEvolutionPage();
      } catch (err) {
        error.textContent = err.message;
        submitting = false;
        close.disabled = false;
        fields.forEach(field => { field.disabled = false; });
        updateTotal();
      }
    });
  } catch (err) {
    offer.textContent = err.message;
  }
}

async function evoEvolve(evolutionLineId) {
  const btn = document.getElementById(`evo-btn-${evolutionLineId}`);
  if (btn) { btn.disabled = true; btn.textContent = gameT("cycle.evoluindo"); }

  try {
    await apiPost("/digimon/evolve", { evolutionLineId: evolutionLineId });
    showToast(gameT("cycle.digimon.evoluiu.com.sucesso"));
    // Reload to show new state
    renderEvolutionPage();
  } catch (err) {
    showToast(err.message, "error");
    if (btn) { btn.disabled = false; btn.textContent = gameT("cycle.evoluir"); }
  }
}

function evoFormatStage(stage) {
  const map = { BABY: "Baby", BABY_II: "Baby II", ROOKIE: "Rookie", CHAMPION: "Champion", ULTIMATE: "Ultimate", MEGA: "Mega" };
  return map[stage] || stage;
}
