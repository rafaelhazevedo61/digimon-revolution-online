let activityCalendarState = null;

async function renderActivityCalendarPage() {
  const app = document.getElementById("app");
  showBottomNav("activity-calendar");
  app.innerHTML = `<div class="page-container"><div class="card animate-pulse h-64"></div></div>`;
  try {
    activityCalendarState = await apiGet("/activity-calendar/current");
    renderActivityCalendar(activityCalendarState);
  } catch (err) {
    app.innerHTML = `<div class="page-container"><div class="card border-red-900"><p class="text-red-300">${escapeHtml(err.message)}</p></div></div>`;
  }
}

function renderActivityCalendar(data) {
  const app = document.getElementById("app");
  const dayEntries = Array.isArray(data.days) ? data.days : [];
  const completed = Number(data.claimedDays || 0);
  const total = Number(data.daysInMonth || dayEntries.length || 0);
  const percent = total ? Math.round(completed * 100 / total) : 0;
  const currentDay = dayEntries.find(day => day.date === data.currentDate);
  const statusLabels = {
    resgatado: gameT("rest.f4281c81a0a0"),
    disponivel: gameT("play.disponivel"),
    progresso: gameT("rest.5d0212663502"),
    bloqueado: gameT("rest.a00fa30a438d"),
    perdido: gameT("rest.1a6081c854f5")
  };
  const getStatus = (day) => {
    const isPast = Boolean(day.date && data.currentDate && day.date < data.currentDate);
    return day.rewardClaimed ? "resgatado" : isPast ? "perdido" : day.goalReached ? "disponivel" : day.points > 0 ? "progresso" : "bloqueado";
  };
  const currentStatus = currentDay ? getStatus(currentDay) : "bloqueado";
  const currentStatusLabel = currentDay ? statusLabels[currentStatus] : gameT("rest.0dc8cc3ae6f2");
  const monthlyMessage = data.monthlyRewardClaimed
    ? gameT("rest.a71f0801378f")
    : data.monthlyCompletionEligible
      ? gameT("rest.e8ec28a7aa0f")
      : gameT("rest.9a5f01cef0e4");
  const monthlyAction = data.monthlyCompletionEligible && !data.monthlyRewardClaimed
    ? `<button type="button" class="btn-primary activity-calendar-monthly-action" onclick="claimActivityMonthly('${data.yearMonth}')">${escapeHtml(gameT("rest.e15974cf96ff"))}</button>`
    : "";

  const days = dayEntries.map(day => {
    const status = getStatus(day);
    const isPast = Boolean(day.date && data.currentDate && day.date < data.currentDate);
    const action = day.goalReached && !day.rewardClaimed && !isPast
      ? `<button type="button" class="btn-sm btn-primary activity-day-action" onclick="claimActivityDay('${day.date}')">${escapeHtml(gameT("play.resgatar"))}</button>`
      : "";
    const isToday = day.date === data.currentDate;
    const todayLabel = isToday ? `<span class="activity-day-today-label">${escapeHtml(gameT("rest.ba0084278453"))}</span>` : "";
    return `<article class="activity-day activity-day-${status}${isToday ? " is-today" : ""}">
      <div class="activity-day-topline">${todayLabel}<span class="activity-day-number">${escapeHtml(gameT("rest.b43410980f7c", {v3:(day.dayOfMonth)}))}</span></div>
      <div class="activity-day-points"><strong>${Number(day.points || 0)}</strong><span>/${Number(data.dailyGoal || 0)}</span></div>
      <div class="activity-day-state"><span class="activity-day-dot" aria-hidden="true"></span>${statusLabels[status]}</div>
      ${day.rewardClaimed ? `<p class="activity-day-reward">${escapeHtml(day.claimedReward ? calendarRewardLabel(day.claimedReward) : gameT('calendar.legacyReward'))}</p>` : ''}
      ${action}
    </article>`;
  }).join("");

  app.innerHTML = `<div class="page-container activity-calendar-page-container">
    <header class="activity-calendar-header">
      <div class="activity-calendar-header-copy">
        <p class="activity-calendar-eyebrow">${escapeHtml(gameT("rest.56b0f3676f26"))}</p>
        <h1 class="activity-calendar-title">${escapeHtml(gameT("nav.activity-calendar"))}</h1>
        <p class="activity-calendar-subtitle">${escapeHtml(gameT("rest.5319f7d5fe58"))}</p>
      </div>
      <div class="activity-calendar-header-actions">
        <div class="activity-calendar-target"><span>${escapeHtml(gameT("rest.a5ef39c46af9"))}</span><strong>${escapeHtml(gameT("rest.f5749c3cfa1a", {v4:(Number(data.dailyGoal || 0))}))}</strong></div>
        <button type="button" class="activity-calendar-back" onclick="navigateTo('more')">${escapeHtml(gameT("common.back"))}</button>
      </div>
    </header>

    <div class="activity-calendar-layout">
      <main class="activity-calendar-main">
        <section class="activity-calendar-progress-card">
          <div class="activity-calendar-card-heading">
            <div><p class="activity-calendar-eyebrow activity-calendar-eyebrow-cyan">${escapeHtml(gameT("rest.0e7d7405fd3c"))}</p><h2 class="activity-calendar-section-title">${escapeHtml(gameT("rest.e8e5f37cdab5"))}</h2></div>
            <strong class="activity-calendar-progress-value">${completed}/${total}</strong>
          </div>
          <div class="activity-calendar-progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeAttr(gameT("rest.5b0a7bd7aa0f", {v11:(percent)}))}"><span style="width:${percent}%"></span></div>
          <div class="activity-calendar-progress-meta"><span>${escapeHtml(gameT("rest.f3c28a857024", {v13:(percent)}))}</span><span>${escapeHtml(gameT("rest.32239b61938a", {v14:(Math.max(total - completed, 0))}))}</span></div>
          <p class="activity-calendar-progress-copy">${monthlyMessage}</p>
          ${monthlyAction}
        </section>

        <section class="activity-calendar-surface">
          <div class="activity-calendar-section-heading">
            <div><p class="activity-calendar-eyebrow">${escapeHtml(gameT("rest.32df3050c927"))}</p><h2 class="activity-calendar-section-title">${escapeHtml(gameT("rest.f0ce66f688a2"))}</h2></div>
            <span class="activity-calendar-section-caption">${escapeHtml(gameT("rest.5548af5013fe", {v19:(dayEntries.length),v20:(Number(data.dailyGoal || 0))}))}</span>
          </div>
          <div class="activity-calendar-legend" aria-label="${escapeAttr(gameT("rest.e072a304cc6e"))}">
            <span><i class="activity-calendar-legend-dot is-resgatado"></i>${escapeHtml(gameT("rest.f4281c81a0a0"))}</span>
            <span><i class="activity-calendar-legend-dot is-disponivel"></i>${escapeHtml(gameT("play.disponivel"))}</span>
            <span><i class="activity-calendar-legend-dot is-progresso"></i>${escapeHtml(gameT("rest.5d0212663502"))}</span>
            <span><i class="activity-calendar-legend-dot is-bloqueado"></i>${escapeHtml(gameT("rest.a00fa30a438d"))}</span>
            <span><i class="activity-calendar-legend-dot is-perdido"></i>${escapeHtml(gameT("rest.1a6081c854f5"))}</span>
          </div>
          <div class="activity-calendar-grid">${days}</div>
        </section>
      </main>

      <aside class="activity-calendar-sidebar">
        <section class="activity-calendar-side-card activity-calendar-focus-card">
          <div class="activity-calendar-side-heading"><p class="activity-calendar-eyebrow activity-calendar-eyebrow-cyan">${escapeHtml(gameT("rest.ec4c1f8e8814"))}</p><span class="activity-calendar-side-mark">◎</span></div>
          <div class="activity-calendar-focus-day"><strong>${currentDay ? gameT("rest.3370e4ed3f2a", {v0:(currentDay.dayOfMonth)}) : "—"}</strong><span>${currentStatusLabel}</span></div>
          <div class="activity-calendar-focus-points"><strong>${Number(currentDay?.points || 0)}</strong><span>${escapeHtml(gameT("rest.bf223fb0565f", {v32:(Number(data.dailyGoal || 0))}))}</span></div>
          <p>${currentDay?.goalReached ? gameT("rest.f1b7d5a5d70d") : gameT("rest.1f16d3f012a6")}</p>
        </section>
        <section class="activity-calendar-side-card">
          <div class="activity-calendar-side-heading"><p class="activity-calendar-eyebrow">${escapeHtml(gameT("rest.3771df246816"))}</p><span class="activity-calendar-side-mark">✦</span></div>
          <div class="activity-calendar-mini-stats"><div><strong>${completed}</strong><span>${escapeHtml(gameT("rest.8f0717afd2d9"))}</span></div><div><strong>${Number(data.dailyGoal || 0)}</strong><span>${escapeHtml(gameT("rest.4a41c5dfe1b5"))}</span></div></div>
          <p class="activity-calendar-side-copy">${escapeHtml(gameT("rest.498d3b412a03"))}</p>
        </section>
        <section class="activity-calendar-side-card activity-calendar-reward-card">
          <p class="activity-calendar-eyebrow activity-calendar-eyebrow-amber">${escapeHtml(gameT("rest.9552fed0eecf"))}</p>
          <h3>${escapeHtml(gameT("rest.ea40e8beeba0"))}</h3>
          <p>${data.monthlyRewardClaimed ? gameT("rest.c0ed7749ea4e") : data.monthlyCompletionEligible ? gameT("rest.986e080cf5e3") : gameT("rest.baff5c45ab23")}</p>
          <span class="activity-calendar-reward-status ${data.monthlyRewardClaimed ? "is-claimed" : data.monthlyCompletionEligible ? "is-ready" : "is-progress"}">${data.monthlyRewardClaimed ? gameT("rest.f4281c81a0a0") : data.monthlyCompletionEligible ? gameT("play.disponivel") : gameT("play.em.andamento")}</span>
        </section>
      </aside>
    </div>
  </div>`;
}

function calendarRewardLabel(reward) {
  return `${Number(reward.quantity)} × ${gameItemName(reward.itemCode, reward.name)}`;
}
function claimActivityDay(date) {
  if(document.getElementById('calendar-choice-modal'))return;
  const day=activityCalendarState?.days?.find(entry=>entry.date===date);
  if(!day||day.rewardClaimed||!day.goalReached||date!==activityCalendarState.currentDate)return;
  const options=Array.isArray(day.rewardOptions)?day.rewardOptions:[];
  if(!options.length){showToast(gameT('calendar.unavailable'),'error');return;}
  const previousFocus=document.activeElement;
  const dialog=document.createElement('dialog');dialog.id='calendar-choice-modal';dialog.className='calendar-choice-dialog';
  dialog.setAttribute('aria-labelledby','calendar-choice-title');dialog.setAttribute('aria-describedby','calendar-choice-description');
  const icons={ENERGY:'⚡',EXPERIENCE:'◈',UPGRADE:'⚒',PRESERVATION:'♦',INCUBATION:'◉',VIP:'★'};
  dialog.innerHTML=`<form class="calendar-choice-content"><header><div><p class="activity-calendar-eyebrow activity-calendar-eyebrow-cyan">${escapeHtml(gameT('calendar.dailyReward'))}</p><h2 id="calendar-choice-title">${escapeHtml(gameT('calendar.chooseTitle'))}</h2></div><button type="button" data-choice-close aria-label="${escapeAttr(gameT('play.fechar'))}">×</button></header>
    <p id="calendar-choice-description">${escapeHtml(gameT('calendar.chooseDescription'))}</p>
    <fieldset class="calendar-choice-options"><legend class="sr-only">${escapeHtml(gameT('calendar.chooseTitle'))}</legend>${options.map(option=>`<label class="calendar-choice-option"><input type="radio" name="calendar-reward" value="${escapeAttr(option.code)}" required><span class="calendar-choice-icon" aria-hidden="true">${icons[option.code]||'✦'}</span><span class="calendar-choice-category">${escapeHtml(gameT('calendar.option.'+option.code))}</span><strong>${escapeHtml(calendarRewardLabel(option))}</strong><span class="calendar-choice-details">${escapeHtml(gameServerText(option.description||''))}</span></label>`).join('')}</fieldset>
    <p class="calendar-choice-note">${escapeHtml(gameT('calendar.finalChoice'))}</p><p class="calendar-choice-error" role="alert"></p>
    <footer><button type="button" class="btn-secondary" data-choice-cancel>${escapeHtml(gameT('calendar.cancel'))}</button><button type="submit" class="btn-primary" disabled>${escapeHtml(gameT('calendar.confirm'))}</button></footer></form>`;
  document.body.appendChild(dialog);
  const form=dialog.querySelector('form'),confirm=form.querySelector('[type=submit]'),error=form.querySelector('[role=alert]');let busy=false;
  const close=()=>{if(!busy)dialog.close();};
  dialog.querySelector('[data-choice-close]').onclick=close;dialog.querySelector('[data-choice-cancel]').onclick=close;
  dialog.addEventListener('cancel',event=>{if(busy)event.preventDefault();});
  dialog.addEventListener('close',()=>{dialog.remove();if(previousFocus?.isConnected)previousFocus.focus();});
  form.onchange=()=>{confirm.disabled=!form.querySelector('input:checked');};
  form.onsubmit=async event=>{
    event.preventDefault();if(busy)return;
    const selected=form.querySelector('input:checked');const choice=options.find(option=>option.code===selected?.value);if(!choice)return;
    busy=true;form.querySelectorAll('button,input').forEach(control=>control.disabled=true);error.textContent='';
    try {
      activityCalendarState=await apiPost(`/activity-calendar/days/${date}/claim`,{optionCode:choice.code});
      renderActivityCalendar(activityCalendarState);busy=false;dialog.close();
      showToast(gameT('calendar.received',{reward:calendarRewardLabel(choice)}),'success');
    } catch(err) {
      busy=false;form.querySelectorAll('button,input').forEach(control=>control.disabled=false);error.textContent=err.message;
      // A retry after a lost success response must refresh the persisted claim instead of offering a second reward.
      if(err.status===409){try{activityCalendarState=await apiGet('/activity-calendar/current');renderActivityCalendar(activityCalendarState);if(activityCalendarState.days?.find(entry=>entry.date===date)?.rewardClaimed)dialog.close();}catch{}}
    }
  };
  dialog.showModal();
}
async function claimActivityMonthly(yearMonth) {
  try {
    const chestCode = activityCalendarState && activityCalendarState.monthlyCompletionChestCode;
    activityCalendarState = await apiPost(`/activity-calendar/months/${yearMonth}/claim-completion`);
    renderActivityCalendar(activityCalendarState);
    showActivityCalendarRewardModal(chestCode, gameT("rest.ea0eb78b1c1a"), gameT("rest.63f99aec82fa"));
  } catch (err) { showToast(err.message, "error"); }
}

function showActivityCalendarRewardModal(chestCode, eyebrow, title) {
  const existing = document.getElementById("activity-calendar-reward-modal");
  if (existing) existing.remove();
  const code = String(chestCode || "").trim();
  const chestLabel = code === "CHEST_ACTIVITY_CALENDAR_MONTHLY" ? gameT("rest.7f221d19a98f") : gameT("rest.fdad2896c9cd");
  const openButton = code && typeof missionOpenRewardChest === "function"
    ? `<button type="button" class="btn-sm btn-secondary" onclick="document.getElementById('activity-calendar-reward-modal')?.remove(); missionOpenRewardChest('${escapeAttr(code)}', 1, this)">${escapeHtml(gameT("play.abrir.bau"))}</button>`
    : "";
  const overlay = document.createElement("div");
  overlay.id = "activity-calendar-reward-modal";
  overlay.className = "fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "activity-calendar-reward-title");
  overlay.innerHTML = `<div class="card w-full max-w-lg" onclick="event.stopPropagation()"><div class="flex items-start justify-between gap-4 mb-5"><div><p class="text-xs uppercase tracking-wider text-cyan-400 font-bold">${eyebrow}</p><h3 id="activity-calendar-reward-title" class="text-xl font-bold mt-1">${title}</h3></div><button class="text-slate-400 hover:text-white text-2xl leading-none" aria-label="${escapeAttr(gameT("play.fechar"))}" onclick="document.getElementById('activity-calendar-reward-modal')?.remove()">${escapeHtml("×")}</button></div><div class="flex items-center gap-3 rounded-lg border border-cyan-700 bg-cyan-950/40 px-3 py-4">${renderChestIcon("w-14 h-14")}<div class="min-w-0 flex-1"><p class="font-semibold text-cyan-200">${chestLabel}</p><p class="text-xs text-cyan-400 mt-1">${escapeHtml(gameT("rest.dd29a66cba8b"))}</p></div><div>${openButton}</div></div><button class="btn-primary w-full mt-5" onclick="document.getElementById('activity-calendar-reward-modal')?.remove()">${escapeHtml(gameT("play.continuar"))}</button></div>`;
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}
