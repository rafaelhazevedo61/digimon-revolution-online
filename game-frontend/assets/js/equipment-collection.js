let equipmentCollectionGeneration = 0;
const EQUIPMENT_ALBUM_RARITIES = ["COMMON", "RARE", "EPIC", "LEGENDARY"];
const EQUIPMENT_ALBUM_RARITY_NAMES = { get COMMON(){return gameT("play.comum");}, get RARE(){return gameT("play.rara");}, get EPIC(){return gameT("play.epica");}, get LEGENDARY(){return gameT("play.lendaria");} };
const EQUIPMENT_ALBUM_SLOTS = { get WEAPON(){return gameT("rest.c60602de050f");}, get ARMOR(){return gameT("rest.504cc3a1ede4");}, get ACCESSORY(){return gameT("play.acessorio");} };

async function renderEquipmentCollectionPage() {
  showBottomNav("more");
  const generation = ++equipmentCollectionGeneration;
  const app = document.getElementById("app");
  app.innerHTML = `<div class="page-container"><section id="equipment-album" class="equipment-album"><p role="status">${escapeHtml(gameT("rest.85583d38e903"))}</p></section></div>`;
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
        : `<p class="equipment-album-empty">${escapeHtml(gameT("rest.1f4f3b038ad4"))}</p>`;
      root.querySelector("[data-album-count]").textContent = models.length + gameT("rest.2fbee7b85d4d");
    };
    root.querySelector("[data-album-refresh]").onclick = renderEquipmentCollectionPage;
    root.querySelectorAll("input,select").forEach(field => {
      field.oninput = update;
      field.onchange = update;
    });
    update();
  } catch (err) {
    if (!live()) return;
    root.innerHTML = `<h2>${escapeHtml(gameT("nav.equipment-collection"))}</h2><p role="alert">${escapeHtml(gameT("rest.674c2269db8b"))}</p><button type="button" class="btn-primary" data-album-retry>${escapeHtml(gameT("cycle.tentar.novamente"))}</button>`;
    root.querySelector("[data-album-retry]").onclick = renderEquipmentCollectionPage;
  }
}

function filterEquipmentAlbum(models, filters) {
  const search = String(filters.search || "").trim().toLocaleLowerCase(getGameLocale());
  return models.filter(m => (!filters.set || m.setCode === filters.set)
    && (!filters.slot || m.slot === filters.slot)
    && (!filters.rarity || m.rarities.includes(filters.rarity))
    && (!filters.state || (filters.state === "discovered" ? m.discovered : !m.discovered))
    && (!search || [m.discovered ? m.name : "",m.setCode,EQUIPMENT_ALBUM_SLOTS[m.slot]].join(" ").toLocaleLowerCase(getGameLocale()).includes(search)));
}

function renderEquipmentAlbum(data) {
  const option = (value, label) => '<option value="' + escapeAttr(value) + '">' + escapeHtml(label) + '</option>';
  const stats = [
    [data.discoveredModels + " / " + data.totalModels, gameT("rest.76cf599804d8")],
    [data.rarityRecords, gameT("rest.5fda17304d2d")],
    [data.completedSets, gameT("rest.a3406931a0cc")]
  ];
  return `<header class="equipment-album-header"><div><p class="equipment-album-kicker">${escapeHtml(gameT("rest.65f1695e7aaf"))}</p><h2>${escapeHtml(gameT("nav.equipment-collection"))}</h2></div><button type="button" class="btn-secondary" data-album-refresh>${escapeHtml(gameT("rest.7ed81fa447b9"))}</button></header>`
    + `<p class="equipment-album-note">${escapeHtml(gameT("rest.7f4a68761d32"))}</p>`
    + '<div class="equipment-album-stats">' + stats.map(([value,label]) => '<div><strong>' + escapeHtml(value) + '</strong><span>' + label + '</span></div>').join("") + '</div>'
    + `<details class="equipment-album-sets"><summary>${escapeHtml(gameT("rest.d155a5a640ef"))}</summary><div>` + data.sets.map(s => '<p><span>' + escapeHtml(s.setCode) + '</span><strong>' + s.discovered + '/' + s.total + (s.complete ? gameT("rest.336c7d8d1cac") : '') + '</strong></p>').join("") + '</div></details>'
    + `<div class="equipment-album-filters"><label>${escapeHtml(gameT("play.buscar"))}<input type="search" data-album-search placeholder="${escapeAttr(gameT("rest.2651fc5c2d30"))}"></label>`
    + `<label>${escapeHtml(gameT("rest.448ab73ba1c2"))}<select data-album-set>` + option("",gameT("play.todos")) + data.sets.map(s => option(s.setCode,s.setCode)).join("") + '</select></label>'
    + `<label>${escapeHtml(gameT("cycle.slot.label"))}<select data-album-slot>` + option("",gameT("play.todos")) + Object.entries(EQUIPMENT_ALBUM_SLOTS).map(([v,l]) => option(v,l)).join("") + '</select></label>'
    + `<label>${escapeHtml(gameT("rest.b6965e985137"))}<select data-album-state>` + option("",gameT("play.todos")) + option("discovered",gameT("rest.d039e4485088")) + option("missing",gameT("rest.de9daafe2739")) + '</select></label>'
    + `<label>${escapeHtml(gameT("rest.1b9cd635384e"))}<select data-album-rarity>` + option("",gameT("rest.8a3c3440366a")) + EQUIPMENT_ALBUM_RARITIES.map(r => option(r,EQUIPMENT_ALBUM_RARITY_NAMES[r])).join("") + '</select></label></div>'
    + '<p class="equipment-album-count" data-album-count role="status"></p><div class="equipment-album-grid" data-album-grid></div>'
    + `<p class="equipment-album-note">${escapeHtml(gameT("rest.6f8d669728b8"))}</p>`;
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
    + '<h3>' + escapeHtml(m.discovered ? gameContentField(m, "name") : gameT("content.unknownSlot",{slot})) + '</h3>'
    + '<p class="equipment-album-status">' + (m.discovered ? gameT("rest.95cd85225f6b") : gameT("rest.fd28640c1c17")) + '</p>'
    + '<div class="equipment-album-rarities">' + badges + '</div>'
    + (m.discovered ? `<dl><div><dt>${escapeHtml(gameT("rest.febf743af98e"))}</dt><dd>T` + Number(m.maxTier) + `</dd></div><div><dt>${escapeHtml(gameT("play.refinamento"))}</dt><dd>+` + Number(m.maxRefinement) + `</dd></div><div><dt>${escapeHtml(gameT("play.ascensao"))}</dt><dd>` + Number(m.maxAscension) + '</dd></div></dl>' : `<p class="equipment-album-note">${escapeHtml(gameT("rest.fb6cb90e157a"))}</p>`)
    + '</article>';
}
