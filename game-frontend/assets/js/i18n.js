const GAME_LOCALES={pt:'pt-BR',en:'en',es:'es'};
const GAME_LANGUAGE_GUEST_KEY='dro_language_guest_v1';
function normalizeGameLanguage(value){const code=String(value||'').toLowerCase().replace('_','-').split('-')[0];return Object.hasOwn(GAME_LOCALES,code)?code:null;}
function gameLanguageIdentity(){try{const token=getToken();return token&&!isTokenExpired(token)?{id:getPlayerId(),token}:{id:null,token:null};}catch{return {id:null,token:null};}}
function languageStorageRead(key){try{return normalizeGameLanguage(localStorage.getItem(key));}catch{return null;}}
function languageStorageWrite(key,value){try{localStorage.setItem(key,value);}catch{/* A preferência pode continuar em memória sem localStorage. */}}
function detectGameLanguage(){for(const locale of [...(navigator.languages||[]),navigator.language]){const code=normalizeGameLanguage(locale);if(code)return code;}return 'pt';}
function cachedGameLanguage(owner){return (owner&&languageStorageRead('dro_language_user_'+owner))||languageStorageRead(GAME_LANGUAGE_GUEST_KEY)||detectGameLanguage();}
let gameLanguageOwner=gameLanguageIdentity().id;
let gameLanguage=cachedGameLanguage(gameLanguageOwner);
let gameLanguageRevision=0;
let gameLanguageSync=null;
function getGameLanguage(){return gameLanguage;}
function getGameLocale(){return GAME_LOCALES[gameLanguage];}
function gameFormatNumber(value,options={}){return new Intl.NumberFormat(getGameLocale(),options).format(value);}
function gameFormatDate(value,options={}){return new Intl.DateTimeFormat(getGameLocale(),options).format(new Date(value));}
function gameT(key,params={},fallback=key){
  const current=GAME_MESSAGES[gameLanguage],base=GAME_MESSAGES.pt;
  const value=Object.hasOwn(current,key)?current[key]:Object.hasOwn(base,key)?base[key]:fallback;
  return String(value).replace(/\{(\w+)\}/g,(match,name)=>Object.hasOwn(params,name)?String(params[name]):match);
}
function applyGameTranslations(root=document){
  document.documentElement.lang=getGameLocale();
  for(const [data,attribute] of [['i18n',null],['i18nPlaceholder','placeholder'],['i18nAria','aria-label']]){
    const selector='[data-'+data.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+']';
    root.querySelectorAll(selector).forEach(el=>{const params=el.dataset.i18nNameKey?{name:gameT(el.dataset.i18nNameKey)}:{};const text=gameT(el.dataset[data],params,el.dataset.i18nFallback||el.textContent);if(attribute)el.setAttribute(attribute,text);else el.textContent=text;});
  }
  root.querySelectorAll('[data-language-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.languageChoice===gameLanguage)));
  root.querySelectorAll('[data-language-selector]').forEach(select=>{if(select.dataset.languageDirty!=='true')select.value=gameLanguage;});
}
function applyGameLanguage(language,remember=true){
  const normalized=normalizeGameLanguage(language);if(!normalized)throw Error('Unsupported language');
  gameLanguage=normalized;
  if(remember)languageStorageWrite(gameLanguageOwner?'dro_language_user_'+gameLanguageOwner:GAME_LANGUAGE_GUEST_KEY,normalized);
  applyGameTranslations();
}
function resetGameLanguageSession(){gameLanguageRevision++;gameLanguageOwner=null;gameLanguageSync=null;applyGameLanguage(cachedGameLanguage(null),false);}
function sameLanguageIdentity(context){const current=gameLanguageIdentity();return current.id===context.id&&current.token===context.token;}
async function saveGameLanguage(language){
  if(!Object.hasOwn(GAME_LOCALES,language))throw Error('Unsupported language');
  const context=gameLanguageIdentity();gameLanguageOwner=context.id;const revision=++gameLanguageRevision;
  applyGameLanguage(language);
  if(!context.id)return {guest:true};
  const result=await apiPut('/players/me/preferences/language',{language});
  if(!sameLanguageIdentity(context)||revision!==gameLanguageRevision)return {stale:true};
  applyGameLanguage(normalizeGameLanguage(result?.language)||language);
  return result;
}
function syncGameLanguagePreference(){
  const context=gameLanguageIdentity();if(!context.id)return Promise.resolve(false);
  const key=context.id+':'+context.token;
  if(gameLanguageSync?.key===key)return gameLanguageSync.promise;
  if(gameLanguageOwner!==context.id){gameLanguageOwner=context.id;applyGameLanguage(cachedGameLanguage(context.id),false);}
  const revision=gameLanguageRevision;
  const promise=(async()=>{
    try{
      let preference=await apiGet('/players/me/preferences/language');
      if(!sameLanguageIdentity(context)||revision!==gameLanguageRevision)return false;
      if(!normalizeGameLanguage(preference?.language)){
        preference=await apiPut('/players/me/preferences/language',{language:gameLanguage,initialize:true});
        if(!sameLanguageIdentity(context)||revision!==gameLanguageRevision)return false;
      }
      if(normalizeGameLanguage(preference?.language))applyGameLanguage(preference.language);
      return true;
    }catch{if(gameLanguageSync?.key===key)gameLanguageSync=null;return false;}
  })();
  gameLanguageSync={key,promise};return promise;
}
function gameLanguageFlag(code){
  const flags={
    pt:'<rect width="28" height="20" fill="#009739"/><path d="M14 2 26 10 14 18 2 10Z" fill="#ffdf00"/><circle cx="14" cy="10" r="5" fill="#002776"/><path d="M9.5 8.5Q14 7.5 18.5 11" fill="none" stroke="white" stroke-width="1"/>',
    en:'<rect width="28" height="20" fill="white"/><path d="M0 1.4H28M0 4.3H28M0 7.2H28M0 10.1H28M0 13H28M0 15.9H28M0 18.8H28" stroke="#b22234" stroke-width="1.5"/><rect width="12" height="11" fill="#3c3b6e"/><path d="M2 2H10M2 5H10M2 8H10" stroke="white" stroke-width="1" stroke-dasharray="1 2"/>',
    es:'<rect width="28" height="20" fill="#aa151b"/><rect y="5" width="28" height="10" fill="#f1bf00"/><path d="M8 8H11V12Q9.5 14 8 12Z" fill="#aa151b"/>'
  };
  return `<svg class="language-flag" viewBox="0 0 28 20" aria-hidden="true" focusable="false">${flags[code]}</svg>`;
}
function gameLanguagePicker(id,instant=false){
  if(instant)return `<div id="${escapeAttr(id)}" class="language-picker"><span id="${escapeAttr(id)}-label" data-i18n="language.label">${escapeHtml(gameT('language.label'))}</span><div class="language-toggle" role="group" aria-labelledby="${escapeAttr(id)}-label">${[['pt','Português'],['en','English'],['es','Español']].map(([code,name])=>`<button type="button" data-language-choice="${code}" aria-pressed="${code===gameLanguage}">${gameLanguageFlag(code)}<span lang="${GAME_LOCALES[code]}">${name}</span></button>`).join('')}</div></div>`;
  return `<label class="language-picker"><span data-i18n="language.label">${escapeHtml(gameT('language.label'))}</span><select id="${escapeAttr(id)}" data-language-selector ${instant?'data-language-instant':''}><option value="pt">Português (Brasil)</option><option value="en">English</option><option value="es">Español</option></select></label>`;
}
function bindGameLanguagePickers(root=document){
  root.querySelectorAll('[data-language-choice]').forEach(button=>{button.onclick=async()=>{const buttons=[...button.parentElement.querySelectorAll('button')];buttons.forEach(item=>item.disabled=true);try{await saveGameLanguage(button.dataset.languageChoice);}catch{/* A preferência local já foi aplicada. */}finally{buttons.forEach(item=>item.disabled=false);}};});
  root.querySelectorAll('[data-language-instant]').forEach(select=>{select.onchange=async()=>{select.disabled=true;try{await saveGameLanguage(select.value);}catch{/* A escolha local continua válida; persistência pode ser tentada na tela Idioma. */}finally{if(select.isConnected)select.disabled=false;}};});
  applyGameTranslations(root);
}
function renderLanguagePage(){
  showBottomNav('more');
  document.getElementById('app').innerHTML=`<section class="page-container language-page"><h2 data-i18n="language.title">${escapeHtml(gameT('language.title'))}</h2><p data-i18n="language.help">${escapeHtml(gameT('language.help'))}</p><form data-language-form>${gameLanguagePicker('account-language')}<p data-i18n="language.partial" class="language-notice">${escapeHtml(gameT('language.partial'))}</p><button type="submit" class="btn-primary" data-i18n="language.save">${escapeHtml(gameT('language.save'))}</button></form><p data-language-status role="status"></p><a href="#settings" class="btn-secondary" data-i18n="common.back">${escapeHtml(gameT('common.back'))}</a></section>`;
  const form=document.querySelector('[data-language-form]'),select=form.querySelector('select'),button=form.querySelector('button'),status=document.querySelector('[data-language-status]');let busy=false;
  select.onchange=()=>{select.dataset.languageDirty='true';};
  form.onsubmit=async event=>{event.preventDefault();if(busy)return;busy=true;select.disabled=true;button.disabled=true;button.dataset.i18n='language.saving';status.textContent='';
    try{const result=await saveGameLanguage(select.value);if(form.isConnected&&!result?.stale){const key=result?.guest?'language.browserSaved':'language.saved';status.dataset.i18n=key;status.textContent=gameT(key);}}
    catch{if(form.isConnected){status.dataset.i18n='language.localOnly';status.textContent=gameT('language.localOnly');}}
    finally{busy=false;if(form.isConnected){delete select.dataset.languageDirty;select.disabled=false;button.disabled=false;button.dataset.i18n='language.save';applyGameTranslations();}}
  };
  applyGameTranslations();
}
document.documentElement.lang=getGameLocale();
