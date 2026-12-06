// NODE_PATH=/tmp/dro-skills-tests/node_modules node --test scripts/i18n.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{JSDOM}=require('jsdom'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const flush=()=>new Promise(r=>setTimeout(r,5));
function setup({languages=['pt-BR'],stored={},blocked=false}={}){
 const dom=new JSDOM('<div id="app"></div><nav id="bottom-nav" class="hidden"></nav>',{url:'https://game.test/#login',runScripts:'outside-only'}),w=dom.window;
 Object.defineProperty(w.navigator,'languages',{value:languages});Object.defineProperty(w.navigator,'language',{value:languages[0]||'pt-BR'});
 for(const [key,value] of Object.entries(stored))w.localStorage.setItem(key,value);
 if(blocked)Object.defineProperty(w,'localStorage',{get(){throw Error('blocked')}});
 w.user=null;w.token=null;w.getToken=()=>w.token;w.getPlayerId=()=>w.user;w.isTokenExpired=()=>false;w.isLoggedIn=()=>Boolean(w.token);w.navigateTo=()=>{};w.CONFIG={API_BASE_URL:'https://api.test'};
 w.fetch=async()=>({ok:true,json:async()=>({registrationInviteRequired:true,appVersion:'test'})});w.apiGet=async()=>({count:0});w.apiPut=async(url,body)=>({language:body.language});w.apiPost=async()=>({});
 w.eval(read('game-frontend/assets/js/i18n-messages.js')+'\nwindow.testMessages=GAME_MESSAGES;\n'+read('game-frontend/assets/js/i18n.js')+'\n'+read('game-frontend/assets/js/ui.js')+'\n'+read('game-frontend/assets/js/auth.js')+'\n'+read('game-frontend/assets/js/more.js')+'\n'+read('game-frontend/assets/js/settings.js'));
 return dom;
}
test('locale detection, manual choice, fallback, interpolation and dictionary parity',async()=>{
 const dom=setup({languages:['fr-FR','en-US']});const w=dom.window;try{
 assert.equal(w.getGameLanguage(),'en');assert.equal(w.document.documentElement.lang,'en');
 const keys=Object.keys(w.testMessages.pt).sort();for(const code of ['en','es'])assert.deepEqual(Object.keys(w.testMessages[code]).sort(),keys);
 for(const key of keys)for(const lang of ['pt','en','es']){assert.equal(typeof w.testMessages[lang][key],'string');assert.ok(w.testMessages[lang][key].length);assert.deepEqual([...w.testMessages[lang][key].matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort(),[...w.testMessages.pt[key].matchAll(/\{(\w+)\}/g)].map(m=>m[1]).sort());}
 const original=w.testMessages.en['auth.signIn'];delete w.testMessages.en['auth.signIn'];assert.equal(w.gameT('auth.signIn'),'Entrar');w.testMessages.en['auth.signIn']=original;
 assert.equal(w.gameT('common.open',{name:'Agumon'}),'Open Agumon');assert.equal(w.gameT('__proto__'),'__proto__');
 await w.saveGameLanguage('es');assert.equal(w.document.documentElement.lang,'es');assert.equal(w.localStorage.getItem('dro_language_guest_v1'),'es');assert.equal(w.gameT('auth.signIn'),'Iniciar sesión');
 assert.equal(w.gameFormatNumber(1234.5),'1234,5');assert.equal(w.normalizeGameLanguage('pt-PT'),'pt');
 }finally{w.close();}
 const unsupported=setup({languages:['ja-JP']});try{assert.equal(unsupported.window.getGameLanguage(),'pt');}finally{unsupported.window.close();}
});
test('auth changes language in place without clearing credentials, registration tab or password state',async()=>{
 const dom=setup();const w=dom.window;try{
 w.renderLoginPage();await flush();w.authSwitchTab('register');w.document.getElementById('reg-username').value='MeuTamer';w.document.getElementById('reg-password').value='secret123';
 w.document.getElementById('login-identifier').value='rafael';const toggle=w.document.querySelector('[aria-controls="login-password"]');w.authTogglePassword(toggle);
 const selector=w.document.querySelector('[data-language-choice="es"]');selector.click();await flush();
 assert.equal(selector.getAttribute('aria-pressed'),'true');assert.equal(w.document.querySelector('[data-language-choice="pt"]').getAttribute('aria-pressed'),'false');assert.equal(w.document.querySelectorAll('#auth-language svg').length,3);assert.equal(selector.type,'button');
 assert.equal(w.document.getElementById('reg-username').value,'MeuTamer');assert.equal(w.document.getElementById('reg-password').value,'secret123');assert.equal(w.document.getElementById('register-form').classList.contains('hidden'),false);
 assert.equal(w.document.getElementById('login-identifier').value,'rafael');assert.equal(w.document.getElementById('login-password').type,'text');assert.equal(toggle.getAttribute('aria-label'),'Ocultar contraseña');assert.equal(w.document.getElementById('login-identifier').placeholder,'Tu correo electrónico o nombre de usuario');
 w.document.getElementById('reg-password').value='123';await w.authRegister({preventDefault(){}});assert.ok(w.document.getElementById('auth-error').textContent.includes('contraseña'));
 assert.equal(w.document.querySelector('img[src*="secret"]'),null);
 }finally{w.close();}
});
test('navigation, more and settings landing update translated text without losing unread badge',async()=>{
 const dom=setup();const w=dom.window;try{
 w.apiGet=async()=>({count:2});await w.renderMorePage();await flush();await w.saveGameLanguage('en');
 assert.ok(w.document.body.textContent.includes('Infinite Tower'));assert.ok(w.document.body.textContent.includes('Other screens'));assert.equal(w.document.getElementById('mail-more-unread').textContent,'2');
 assert.ok(w.document.querySelector('[onclick="navigateTo(\'tower\')"]').getAttribute('aria-label').includes('Infinite Tower'));
 assert.ok(w.document.querySelector('#bottom-nav').textContent.includes('Inventory'));w.renderSettingsPage();assert.ok(w.document.body.textContent.includes('Game language'));assert.ok(w.document.body.textContent.includes('Change password'));
 await w.saveGameLanguage('es');assert.ok(w.document.body.textContent.includes('Cambiar contraseña'));
 }finally{w.close();}
});
test('server preference wins over browser, is cached per account, and initialization is conditional',async()=>{
 const dom=setup({languages:['en-US']});const w=dom.window;try{
 w.user='A';w.token='token-A';let puts=[];w.apiGet=async()=>({language:'es'});w.apiPut=async(url,body)=>{puts.push(body);return {language:body.language}};
 await w.syncGameLanguagePreference();assert.equal(w.getGameLanguage(),'es');assert.equal(puts.length,0);assert.equal(w.localStorage.getItem('dro_language_user_A'),'es');
 w.resetGameLanguageSession();w.user='B';w.token='token-B';w.apiGet=async()=>({language:null});await w.syncGameLanguagePreference();assert.equal(puts[0].language,'en');assert.equal(puts[0].initialize,true);assert.equal(w.getGameLanguage(),'en');
 await w.saveGameLanguage('pt');assert.equal(puts.at(-1).language,'pt');assert.equal(w.localStorage.getItem('dro_language_user_B'),'pt');assert.equal(w.localStorage.getItem('dro_language_user_A'),'es');
 }finally{w.close();}
});
test('late language response from account A never changes account B or initializes it',async()=>{
 const dom=setup({languages:['en']});const w=dom.window;try{
 let resolve,puts=0;w.user='A';w.token='A';w.apiGet=()=>new Promise(r=>resolve=r);w.apiPut=async()=>{puts++;return {language:'pt'}};const old=w.syncGameLanguagePreference();
 w.resetGameLanguageSession();w.user='B';w.token='B';w.apiGet=async()=>({language:'es'});await w.syncGameLanguagePreference();resolve({language:null});await old;
 assert.equal(w.getGameLanguage(),'es');assert.equal(puts,0);assert.equal(w.localStorage.getItem('dro_language_user_A'),null);
 }finally{w.close();}
});
test('manual change during profile load is not overwritten and failed save stays local with honest feedback',async()=>{
 const dom=setup({languages:['en']});const w=dom.window;try{
 w.user='A';w.token='A';let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const sync=w.syncGameLanguagePreference();await w.saveGameLanguage('es');resolve({language:'pt'});await sync;assert.equal(w.getGameLanguage(),'es');
 w.apiPut=async()=>{throw Error('offline')};w.renderLanguagePage();const form=w.document.querySelector('[data-language-form]'),select=form.querySelector('select');select.value='en';select.dispatchEvent(new w.Event('change'));form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();
 assert.equal(w.getGameLanguage(),'en');assert.ok(w.document.querySelector('[data-language-status]').textContent.includes('Could not save'));assert.equal(select.disabled,false);
 }finally{w.close();}
});
test('localStorage failure still allows language detection and in-memory switching',async()=>{
 const dom=setup({languages:['es-MX'],blocked:true});const w=dom.window;try{w.renderLoginPage();assert.equal(w.getGameLanguage(),'es');await w.saveGameLanguage('en');assert.equal(w.getGameLanguage(),'en');assert.equal(w.document.getElementById('login-btn').textContent,'Sign in');}finally{w.close();}
});
test('API attaches locale and translates network/login errors without sending stale token on public auth',async()=>{
 const dom=new JSDOM('<div id="app"></div>',{url:'https://game.test',runScripts:'outside-only'}),w=dom.window;try{
 w.CONFIG={API_BASE_URL:'https://api.test'};w.eval(read('game-frontend/assets/js/api.js')+'\n'+read('game-frontend/assets/js/i18n-messages.js')+'\n'+read('game-frontend/assets/js/i18n.js'));await w.saveGameLanguage('es');w.setToken('old-invalid');let options;
 w.fetch=async(url,opts)=>{options=opts;return {ok:false,status:401}};await assert.rejects(w.apiPost('/auth/login',{identifier:'name',password:'pw'}),/incorrectos/);assert.equal(options.headers['Accept-Language'],'es');assert.equal(options.headers.Authorization,undefined);assert.equal(w.getToken(),'old-invalid');
 w.fetch=async()=>{throw Error('offline')};await assert.rejects(w.apiPost('/auth/login',{}),/No se pudo conectar/);
 }finally{w.close();}
});
test('SQL migration and exact service upsert isolate accounts, preserve manual choice on initialization and cascade deletion',async()=>{
 const d=new PGlite();try{
 const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002';await d.exec('CREATE TABLE players(id uuid primary key,bits int)');await d.query('INSERT INTO players VALUES($1,123),($2,456)',[a,b]);await d.exec(read('backend/src/main/resources/db/migration/V273__player_language_preferences.sql'));
 const source=read('backend/src/main/java/com/dro/modules/player/application/PlayerLanguageService.java');let n=0;const sql=source.match(/"""([\s\S]*?)"""/)[1].replace(/\?/g,()=>'$'+(++n));
 assert.equal((await d.query('SELECT * FROM player_language_preferences')).rows.length,0);await d.query(sql,[a,'en',true]);await d.query(sql,[a,'es',false]);await d.query(sql,[a,'pt',true]);await d.query(sql,[b,'pt',false]);
 assert.equal((await d.query('SELECT language FROM player_language_preferences WHERE player_id=$1',[a])).rows[0].language,'es');assert.equal((await d.query('SELECT language FROM player_language_preferences WHERE player_id=$1',[b])).rows[0].language,'pt');
 await assert.rejects(d.query(sql,[b,'de',false]),/check/);assert.equal((await d.query('SELECT bits FROM players WHERE id=$1',[a])).rows[0].bits,123);await d.query('DELETE FROM players WHERE id=$1',[a]);assert.equal((await d.query('SELECT count(*) n FROM player_language_preferences')).rows[0].n,1);
 }finally{await d.close();}
});
