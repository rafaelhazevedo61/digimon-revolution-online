let equipmentCollectionGeneration = 0;
const EQUIPMENT_ALBUM_RARITIES = ["COMMON", "RARE", "EPIC", "LEGENDARY"];
const EQUIPMENT_ALBUM_RARITY_NAMES = { COMMON: "Comum", RARE: "Rara", EPIC: "Épica", LEGENDARY: "Lendária" };
const EQUIPMENT_ALBUM_SLOTS = { WEAPON: "Arma", ARMOR: "Armadura", ACCESSORY: "Acessório" };

async function renderEquipmentCollectionPage() {
  showBottomNav("more");
  const generation = ++equipmentCollectionGeneration;
  const app = document.getElementById("app");
  app.innerHTML = '<div class="page-container"><section id="equipment-album" class="equipment-album"><p role="status">Carregando coleção de equipamentos…</p></section></div>';
  const root = document.getElementById("equipment-album");
  const live = () => root.isConnected && generation === equipmentCollectionGeneration;
  try {
    const data = await apiGet("/equipment-collection");
    if (!live()) return;
    root.innerHTML = renderEquipmentAlbum(data);
    const update = () => {
      const filters = {
        search: root.querySelector("[data-album-search]").value,
        set: root.querySelector("[data-album-set]").value,
        slot: root.querySelector("[data-album-slot]").value,
        state: root.querySelector("[data-album-state]").value,
        rarity: root.querySelector("[data-album-rarity]").value
      };
      const models = filterEquipmentAlbum(data.models, filters);
      root.querySelector("[data-album-grid]").innerHTML = models.length
        ? models.map(renderEquipmentAlbumModel).join("")
        : '<p class="equipment-album-empty">Nenhum equipamento corresponde aos filtros.</p>';
      root.querySelector("[data-album-count]").textContent = models.length + " modelo(s) exibido(s)";
    };
    root.querySelector("[data-album-refresh]").onclick = renderEquipmentCollectionPage;
    root.querySelectorAll("input,select").forEach(field => {
      field.oninput = update;
      field.onchange = update;
    });
    update();
  } catch (err) {
    if (!live()) return;
    root.innerHTML = '<h2>Coleção de Equipamentos</h2><p role="alert">Não foi possível carregar sua coleção.</p><button type="button" class="btn-primary" data-album-retry>Tentar novamente</button>';
    root.querySelector("[data-album-retry]").onclick = renderEquipmentCollectionPage;
  }
}

function filterEquipmentAlbum(models, filters) {
  const search = String(filters.search || "").trim().toLocaleLowerCase("pt-BR");
  return models.filter(m => (!filters.set || m.setCode === filters.set)
    && (!filters.slot || m.slot === filters.slot)
    && (!filters.rarity || m.rarities.includes(filters.rarity))
    && (!filters.state || (filters.state === "discovered" ? m.discovered : !m.discovered))
    && (!search || [m.discovered ? m.name : "",m.setCode,EQUIPMENT_ALBUM_SLOTS[m.slot]].join(" ").toLocaleLowerCase("pt-BR").includes(search)));
}

function renderEquipmentAlbum(data) {
  const option = (value, label) => '<option value="' + escapeAttr(value) + '">' + escapeHtml(label) + '</option>';
  const stats = [
    [data.discoveredModels + " / " + data.totalModels, "Modelos descobertos"],
    [data.rarityRecords, "Raridades registradas"],
    [data.completedSets, "Sets completos"]
  ];
  return '<header class="equipment-album-header"><div><p class="equipment-album-kicker">Seu arsenal, sua história</p><h2>Coleção de Equipamentos</h2></div><button type="button" class="btn-secondary" data-album-refresh>Atualizar</button></header>'
    + '<p class="equipment-album-note">Registro automático de novas aquisições e forjas de tier, sem consumir peças. O estoque anterior à implantação não conta. Refinar ou ascender uma peça antiga não inicia seu registro.</p>'
    + '<div class="equipment-album-stats">' + stats.map(([value,label]) => '<div><strong>' + escapeHtml(value) + '</strong><span>' + label + '</span></div>').join("") + '</div>'
    + '<details class="equipment-album-sets"><summary>Progresso dos sets</summary><div>' + data.sets.map(s => '<p><span>' + escapeHtml(s.setCode) + '</span><strong>' + s.discovered + '/' + s.total + (s.complete ? ' · Completo' : '') + '</strong></p>').join("") + '</div></details>'
    + '<div class="equipment-album-filters"><label>Buscar<input type="search" data-album-search placeholder="Nome, set ou slot"></label>'
    + '<label>Set<select data-album-set>' + option("","Todos") + data.sets.map(s => option(s.setCode,s.setCode)).join("") + '</select></label>'
    + '<label>Slot<select data-album-slot>' + option("","Todos") + Object.entries(EQUIPMENT_ALBUM_SLOTS).map(([v,l]) => option(v,l)).join("") + '</select></label>'
    + '<label>Registro<select data-album-state>' + option("","Todos") + option("discovered","Descobertos") + option("missing","Não descobertos") + '</select></label>'
    + '<label>Raridade obtida<select data-album-rarity>' + option("","Todas") + EQUIPMENT_ALBUM_RARITIES.map(r => option(r,EQUIPMENT_ALBUM_RARITY_NAMES[r])).join("") + '</select></label></div>'
    + '<p class="equipment-album-count" data-album-count role="status"></p><div class="equipment-album-grid" data-album-grid></div>'
    + '<p class="equipment-album-note">Os recordes de tier, refinamento e ascensão são independentes. Vender, desmontar ou consumir peças não apaga a descoberta. Este álbum não concede bônus de atributos.</p>';
}

function renderEquipmentAlbumModel(m) {
  const slot = EQUIPMENT_ALBUM_SLOTS[m.slot] || m.slot;
  const icon = m.discovered ? ({WEAPON:"⚔",ARMOR:"🛡",ACCESSORY:"◈"}[m.slot] || "◈") : "?";
  const badges = EQUIPMENT_ALBUM_RARITIES.map(r => {
    const obtained = m.rarities.includes(r);
    return '<span class="equipment-album-rarity ' + (obtained ? 'is-' + r.toLowerCase() : 'is-missing') + '">' + (obtained ? '✓ ' : '○ ') + EQUIPMENT_ALBUM_RARITY_NAMES[r] + '</span>';
  }).join("");
  return '<article class="equipment-album-card ' + (m.discovered ? 'is-discovered' : 'is-undiscovered') + '"><div class="equipment-album-icon" aria-hidden="true">' + icon + '</div>'
    + '<p class="equipment-album-kicker">' + escapeHtml(m.setCode) + ' · ' + escapeHtml(slot) + '</p>'
    + '<h3>' + escapeHtml(m.discovered ? m.name : slot + ' desconhecido(a)') + '</h3>'
    + '<p class="equipment-album-status">' + (m.discovered ? 'Descoberto' : 'Ainda não descoberto') + '</p>'
    + '<div class="equipment-album-rarities">' + badges + '</div>'
    + (m.discovered ? '<dl><div><dt>Maior tier</dt><dd>T' + Number(m.maxTier) + '</dd></div><div><dt>Refinamento</dt><dd>+' + Number(m.maxRefinement) + '</dd></div><div><dt>Ascensão</dt><dd>' + Number(m.maxAscension) + '</dd></div></dl>' : '<p class="equipment-album-note">Obtenha uma nova peça ou produza o próximo tier no ferreiro.</p>')
    + '</article>';
}
