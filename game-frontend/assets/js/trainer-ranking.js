function trainerMovement(entry) {
  const delta = Number(entry.positionChange || 0);
  const labels = { UP: `↑ ${Math.abs(delta)}`, DOWN: `↓ ${Math.abs(delta)}`, SAME: "—", NEW: gameT("rest.e6e94d682224"), UNAVAILABLE: gameT("rest.887c0082223c") };
  const status = Object.hasOwn(labels, entry.movement) ? entry.movement : "UNAVAILABLE";
  return `<span class="trainer-movement is-${status.toLowerCase()}" title="${escapeAttr(gameT("rest.d44ac8aa015f"))}">${labels[status]}</span>`;
}

function trainerRankingContent(data) {
  if (!data) return `<p role="status">${escapeHtml(gameT("rest.7ae40ba99f53"))}</p>`;
  const number = value => Number(value || 0).toLocaleString(getGameLocale());
  const stamp = value => value ? new Date(value).toLocaleString(getGameLocale(), { timeZone: "America/Sao_Paulo" }) : gameT("rest.e06e4777b8fc");
  const date = value => value ? String(value).split("-").reverse().join("/") : "—";
  const weekly = data.mode === "weekly";
  const myId = String(getPlayerId() || "");
  const row = (entry, personal = false) => {
    const mine = String(entry.playerId) === myId;
    const position = weekly ? entry.weeklyPosition : entry.position;
    return `<article class="trainer-ranking-row ${mine ? "is-mine" : ""} ${personal ? "is-personal" : ""}">
      <div class="trainer-rank-position">${position == null ? "—" : "#" + number(position)}</div>
      <div class="trainer-rank-main"><div class="trainer-rank-heading"><button type="button" class="trainer-profile-link" data-trainer-id="${escapeAttr(entry.playerId)}">@${escapeHtml(entry.playerName)}</button>${mine ? `<span class="trainer-rank-you">${escapeHtml(gameT("rest.4e55c9bfde76"))}</span>` : ""}${weekly ? `<span class="trainer-rank-you">${escapeHtml(gameT("rest.8aef5819608e", {v0:(number(entry.position))}))}</span>` : trainerMovement(entry)}</div>
      ${weekly ? `<p class="trainer-rank-updated">${escapeHtml(gameT("rest.bfcbd71b532b"))}</p>` : ""}
      <div class="trainer-rank-breakdown"><span>${escapeHtml(gameT("shortcut.collection"))} <strong>${number(entry.collectionScore)}</strong></span><span>${escapeHtml(gameT("nav.achievements"))} <strong>${number(entry.achievementScore)}</strong></span><span>${escapeHtml(gameT("rest.1f0d54ab6586"))} <strong>${number(entry.towerScore)}</strong></span></div>
      <details class="trainer-rank-details"><summary>${escapeHtml(gameT("rest.5b00dd6d6a16"))}</summary><p>${escapeHtml(gameT("rest.16f210103dcf", {v15:(number(entry.collectionEntries)),v16:(number(entry.masteredSpecies)),v17:(number(entry.completedAchievements)),v18:(number(entry.highestFloor))}))}</p>
      ${weekly ? `<p>${escapeHtml(gameT("rest.58b6d87ba5d5", {v0:(stamp(entry.weeklyBaselineAt)),v1:(entry.weeklyBaselineKind === "NEW_ENTRY" ? gameT("rest.701c8346f93e") : gameT("rest.d257f50437ad")),v2:(number(entry.totalScore))}))}</p>` : ""}</details>
      </div><div class="trainer-rank-total">${number(weekly ? entry.weeklyGain : entry.totalScore)}<small>${weekly ? gameT("rest.7c3e3daa22fd") : gameT("rest.89ea7b6bf49f")}</small></div>
    </article>`;
  };
  const personal = data.myStatus === "EXCLUDED" ? `<p class="trainer-rank-notice">${escapeHtml(gameT("rest.e6d189fae2a6"))}</p>`
    : data.me ? row(data.me, true) : `<p class="trainer-rank-notice">${escapeHtml(gameT("rest.a08313e8dfd3"))}</p>`;
  const period = weekly
    ? `<p class="trainer-week-context">${escapeHtml(gameT("rest.9be5c6388e7e", {v0:(data.weekStart ? gameT("rest.ad482691296f", {v0:(date(data.weekStart)),v1:(stamp(data.weekBaselineAt))}) : gameT("rest.049b8d34d14d"))}))}</p>`
    : `<p class="trainer-week-context">${data.comparisonAvailable ? gameT("rest.7108c649d10a") + date(data.comparisonDate) + "." : gameT("rest.d07c4e34f123")}</p>`;
  return `<section class="trainer-ranking-intro"><h3>${weekly ? gameT("rest.293fb03dd64c") : gameT("rest.1237bf07a5c5")}</h3><p>${escapeHtml(gameT("rest.30bd5f548513"))}</p>${period}
    <p class="trainer-rank-updated">${escapeHtml(gameT("rest.a8e79f21b2dc", {v3:(data.updatedAt ? gameT("rest.509efeb5df43") + escapeHtml(stamp(data.updatedAt)) : gameT("rest.34f6d6fdc3ee")),v4:(number(data.totalPlayers)),v5:(data.matchingPlayers != null && data.matchingPlayers !== data.totalPlayers ? " · " + number(data.matchingPlayers) + " encontrados" : "")}))}</p>
    <details><summary>${escapeHtml(gameT("rest.077fbc4a8627"))}</summary><p>${escapeHtml(gameT("rest.d701020d71cb"))}</p></details>
    </section><section class="trainer-rank-personal" aria-label="${escapeAttr(gameT("rest.7037dbf8c518"))}"><h3>${escapeHtml(gameT("rest.45954badc526", {v8:(weekly ? " semanal" : "")}))}</h3>${personal}</section>
    <section aria-label="${escapeAttr(gameT("rest.36aa492684dd"))}">${data.entries.length ? data.entries.map(e => row(e)).join("") : `<p class="trainer-rank-notice">${escapeHtml(gameT("rest.13e67df939ea"))}</p>`}</section>`;
}

function bindTrainerProfileLinks(root) {
  root.querySelectorAll("[data-trainer-id]").forEach(button => {
    button.onclick = () => openTrainerProfile(button.dataset.trainerId);
  });
}

async function openTrainerProfile(playerId) {
  document.getElementById("trainer-profile-overlay")?.remove();
  const previousFocus = document.activeElement;
  const overlay = document.createElement("div");
  overlay.id = "trainer-profile-overlay";
  overlay.className = "trainer-profile-overlay";
  overlay.innerHTML = `<section class="trainer-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="trainer-profile-title">
    <header><h3 id="trainer-profile-title">${escapeHtml(gameT("rest.0dd10b9757c5"))}</h3><button type="button" aria-label="${escapeAttr(gameT("rest.73b306a9b399"))}">${escapeHtml("×")}</button></header>
    <div class="trainer-profile-body" aria-busy="true">${escapeHtml(gameT("rest.84c6ace2ef65"))}</div></section>`;
  const closeButton = overlay.querySelector("button");
  const close = () => { overlay.remove(); if (previousFocus?.isConnected) previousFocus.focus(); };
  closeButton.onclick = close;
  overlay.onclick = event => { if (event.target === overlay) close(); };
  overlay.onkeydown = event => {
    if (event.key === "Escape") { event.preventDefault(); close(); }
    if (event.key === "Tab") { event.preventDefault(); closeButton.focus(); }
  };
  document.body.appendChild(overlay);
  closeButton.focus();
  const body = overlay.querySelector(".trainer-profile-body");
  try {
    const profile = await apiGet(`/ranking/players/${encodeURIComponent(playerId)}`);
    if (!overlay.isConnected) return;
    body.innerHTML = trainerProfileContent(profile);
  } catch (error) {
    if (overlay.isConnected) body.innerHTML = `<p role="alert">${escapeHtml(error.message || gameT("rest.7865e80253cf"))}</p>`;
  } finally { if (overlay.isConnected) body.removeAttribute("aria-busy"); }
}

function trainerProfileContent(profile) {
  const entry = profile.ranking;
  const number = value => Number(value || 0).toLocaleString(getGameLocale());
  const clan = profile.clanName ? `${profile.clanName}${profile.clanTag ? " [" + profile.clanTag + "]" : ""}` : gameT("rest.f474a95b26e4");
  return `<div class="trainer-profile-identity"><strong>@${escapeHtml(entry.playerName)}</strong><span>${escapeHtml(gameT("rest.b17ed3eeaa9e", {v1:(number(entry.position))}))}</span>${trainerMovement(entry)}</div>
    <p class="trainer-profile-clan">${escapeHtml(gameT("rest.d19f324f3a31", {v3:(clan)}))}</p>
    <div class="trainer-profile-score">${number(entry.totalScore)}<small>${escapeHtml(gameT("rest.89ea7b6bf49f"))}</small></div>
    ${entry.weeklyPosition != null ? `<p class="trainer-week-context">${escapeHtml(gameT("rest.cd66ea742fae", {v0:(number(entry.weeklyGain)),v1:(number(entry.weeklyPosition))}))}</p>` : ""}
    <div class="trainer-profile-stats">
      <section><h4>${escapeHtml(gameT("shortcut.collection"))}</h4><strong>${escapeHtml(gameT("rest.2b8ecfa5ce54", {v8:(number(entry.collectionScore))}))}</strong><p>${escapeHtml(gameT("rest.13b085408da0", {v9:(number(entry.collectionEntries))}))}</p><p>${escapeHtml(gameT("rest.9b37015ddc74", {v10:(number(entry.masteredSpecies))}))}</p></section>
      <section><h4>${escapeHtml(gameT("nav.achievements"))}</h4><strong>${escapeHtml(gameT("rest.1b7e43f08f3e", {v12:(number(entry.achievementScore))}))}</strong><p>${escapeHtml(gameT("rest.3310e7a23ece", {v13:(number(entry.completedAchievements))}))}</p></section>
      <section><h4>${escapeHtml(gameT("nav.tower"))}</h4><strong>${escapeHtml(gameT("rest.f2f0ffabdf49", {v15:(number(entry.towerScore))}))}</strong><p>${escapeHtml(gameT("rest.b8ca619cebee", {v16:(number(entry.highestFloor))}))}</p></section>
    </div><p class="trainer-rank-updated">${escapeHtml(gameT("rest.7372d7532573", {v17:(new Date(profile.updatedAt).toLocaleString(getGameLocale()))}))}</p>`;
}
