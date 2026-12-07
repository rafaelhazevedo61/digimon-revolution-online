// Tokens stay in this page's closure, never in localStorage or API query strings.
async function renderAccountEmailPage(params={}) {
  const token=String(params.token||'');
  const mode=['reset','verify','status','resend'].includes(params.mode)?params.mode:'forgot';
  if(params.lang&&normalizeGameLanguage(params.lang)) applyGameLanguage(params.lang,false);
  if(token){history.replaceState(null,'',location.pathname+location.search+'#account-email');window._routeParams={};}
  const app=document.getElementById('app');
  document.getElementById('bottom-nav')?.classList.add('hidden');
  const t=key=>escapeHtml(gameT(key));
  const action=mode==='verify'?'emailFlow.verify':mode==='reset'?'emailFlow.reset':mode==='resend'?'emailFlow.resend':'emailFlow.forgot';
  app.innerHTML=`<div class="page-container"><section class="card max-w-lg mx-auto p-6 space-y-4">
    <h2 class="text-xl font-bold">${t(mode==='status'?'emailFlow.status':action)}</h2>
    <p id="email-flow-message" role="status" class="text-slate-300"></p>
    <form id="email-flow-form" class="space-y-4">
    ${mode==='reset'?`<label class="label" for="email-new-password">${t('emailFlow.reset')}</label><input id="email-new-password" class="input w-full" type="password" autocomplete="new-password" minlength="8" maxlength="60" required><label class="label" for="email-repeat-password">${t('emailFlow.confirmPassword')}</label><input id="email-repeat-password" class="input w-full" type="password" autocomplete="new-password" minlength="8" maxlength="60" required>`:['forgot','resend'].includes(mode)?`<label class="label" for="email-flow-address">${t('auth.email')}</label><input id="email-flow-address" class="input w-full" type="email" autocomplete="email" maxlength="320" required>`:''}
    <button id="email-flow-submit" class="btn-primary w-full" type="submit">${t(['verify','reset'].includes(mode)?action:'emailFlow.send')}</button>
    </form>
    <button class="btn-secondary w-full" id="email-flow-login">${t('auth.signIn')}</button>
    <button class="btn-secondary w-full" id="email-flow-resend">${t('emailFlow.resend')}</button>
    <button class="btn-secondary w-full" id="email-flow-forgot">${t('emailFlow.forgot')}</button>
    </section></div>`;
  const message=document.getElementById('email-flow-message'),form=document.getElementById('email-flow-form'),button=document.getElementById('email-flow-submit');
  document.getElementById('email-flow-login').onclick=()=>navigateTo('login');
  document.getElementById('email-flow-resend').onclick=()=>navigateTo('account-email',{mode:'resend'});
  document.getElementById('email-flow-forgot').onclick=()=>navigateTo('account-email',{mode:'forgot'});
  if(mode==='verify')message.textContent=gameT('emailFlow.explain');
  let enabled=false,status;
  button.disabled=true;
  try {
    const config=await apiGet('/auth/email/config');enabled=config.enabled;
    if(!app.contains(form))return;
    if(mode==='status'){
      status=await apiGet('/players/me/email-status');
      if(!app.contains(form))return;
      message.textContent=status.email+' · '+gameT(status.verified?'emailFlow.confirmed':'emailFlow.pending');
      button.textContent=gameT('emailFlow.resend');
      if(status.verified){form.hidden=true;return;}
    }
    if(!enabled)message.textContent=gameT('emailFlow.disabled');
    else if(['verify','reset'].includes(mode)&&!token)message.textContent=gameT('emailFlow.invalid');
    button.disabled=!enabled||(['verify','reset'].includes(mode)&&!token);
  }catch(error){if(app.contains(form))message.textContent=error.message;return;}
  form.onsubmit=async event=>{
    event.preventDefault();if(button.disabled)return;
    if(mode==='reset'&&document.getElementById('email-new-password').value!==document.getElementById('email-repeat-password').value){message.textContent=gameT('emailFlow.passwordMismatch');return;}
    button.disabled=true;
    try{
      const path=mode==='verify'?'/auth/email/verify':mode==='reset'?'/auth/password/reset':mode==='forgot'?'/auth/password/forgot':'/auth/email/resend';
      const body=mode==='verify'?{token}:mode==='reset'?{token,password:document.getElementById('email-new-password').value}:{email:status?.email||document.getElementById('email-flow-address').value.trim()};
      await apiPost(path,body);
      if(!app.contains(form))return;
      message.textContent=gameT(mode==='verify'?'emailFlow.verified':mode==='reset'?'emailFlow.resetDone':'emailFlow.generic');form.hidden=true;
      if(mode==='reset'){clearAuth();}
    }catch(error){if(!app.contains(form))return;message.textContent=error.message;button.disabled=false;}
  };
}
