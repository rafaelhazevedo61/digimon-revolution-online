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
 w.eval(read('game-frontend/assets/js/i18n-messages.js')+'\nwindow.testMessages=GAME_MESSAGES;\n'+read('game-frontend/assets/js/i18n.js')+'\n'+read('game-frontend/assets/js/i18n-content-messages.js')+'\n'+read('game-frontend/assets/js/i18n-content.js')+'\n'+read('game-frontend/assets/js/ui.js')+'\n'+read('game-frontend/assets/js/auth.js')+'\n'+read('game-frontend/assets/js/more.js')+'\n'+read('game-frontend/assets/js/settings.js'));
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
 assert.ok(w.document.body.textContent.includes('Infinite Tower'));assert.ok(w.document.body.textContent.includes('Proper names and custom text are preserved'));assert.equal(w.document.getElementById('mail-more-unread').textContent,'2');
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
function loadGameplay(w){w.eval(['ui','dashboard','inventory','missions','shop','storage'].map(name=>read('game-frontend/assets/js/'+name+'.js')).join('\n'));}
test('gameplay labels follow locale without changing codes, custom names or inventory payloads',async()=>{
 const dom=setup();const w=dom.window;try{loadGameplay(w);
 for(const [lang,expected] of [['en','Energy Cell'],['es','Célula de energía'],['pt','Célula de Energia']]){
 await w.saveGameLanguage(lang);assert.equal(w.gameItemName('ENERGY_CELL','server name'),expected);
 assert.equal(w.invItemDisplayName({itemType:'ENERGY_CELL',itemDefinition:{code:'ENERGY_CELL',name:'Célula de Energia'}}),expected);
 assert.equal(w.gameItemName('CUSTOM_CHEST','Baú especial do Rafael'),'Baú especial do Rafael');assert.equal(w.gameItemName('__proto__','Custom'),'Custom');
 }
 await w.saveGameLanguage('es');assert.equal(w.formatMissionName({id:'MISSION_2'}),'Cacería en la Sabana Gear');assert.equal(w.formatMissionName({id:'CUSTOM',name:'Missão do Rafael'}),'Missão do Rafael');assert.equal(w.formatRarity('COMMON'),'Común');assert.equal(w.formatElement('WATER'),'Agua');
 let request;w.apiPost=async(url,body)=>{request={url,body};return {remainingBits:90,name:'Célula de Energia',quantity:1,totalPrice:10}};
 w.apiGet=async url=>url==='/shop'?{potions:[{code:'ENERGY_CELL',itemDefinitionCode:'ENERGY_CELL',itemType:'ENERGY_CELL',name:'Célula de Energia',price:10,category:'CONSUMABLE'}]}:url==='/players/me/dashboard'?{activeDigimon:{bits:100}}:[];
 await w.renderShopPage();assert.ok(w.document.body.textContent.includes('Tienda'));assert.ok(w.document.body.textContent.includes('Célula de energía'));
 w.shopOpenBuy('ENERGY_CELL');assert.ok(w.document.body.textContent.includes('Precio unitario'));assert.equal(w.document.getElementById('shop-qty').max,'1');await w.shopConfirmBuy('ENERGY_CELL',10);
 assert.equal(request.url,'/shop/buy');assert.deepEqual(JSON.parse(JSON.stringify(request.body)),{productCode:'ENERGY_CELL',quantity:1});assert.ok(w.document.querySelector('.toast').textContent.includes('Compraste'));
 }finally{w.close();}
});
test('inventory filters, item actions, pagination and text escaping are localized',async()=>{
 const dom=setup();const w=dom.window;try{loadGameplay(w);await w.saveGameLanguage('en');
 w.apiGet=async url=>url==='/players/me/preferences/pagination'?{paginationEnabled:true}:url.includes('/players/me/dashboard')?{activeDigimon:{id:'active'}}:url.includes('/page')?{content:[],totalElements:0,totalPages:0}:[];
 await w.renderInventoryPage();assert.ok(w.document.body.textContent.includes('Backpack'));assert.ok(w.document.body.textContent.includes('All categories'));assert.equal(w.document.getElementById('inv-search').placeholder,'Search items or equipment...');
 w.document.getElementById('inv-content').innerHTML=w.invRenderPagination('items',15,3);assert.ok(w.document.getElementById('inv-content').textContent.includes('Page 1 of 3'));
 w.invShowStackLimitModal({message:'stack limit exceeded',details:{itemName:'<img src=x onerror=alert(1)>',maxStack:999}});assert.equal(w.document.querySelector('[onerror]'),null);
 }finally{w.close();}
});
test('partner card and storage details preserve Digimon names and translated stat labels',async()=>{
 const dom=setup();const w=dom.window;try{loadGameplay(w);await w.saveGameLanguage('es');
 const d={id:'d',name:'Meu Agumon',level:8,experience:20,stage:'BABY_II',rarity:'COMMON',personality:'DURABLE',hp:100,attack:30,defense:20,energy:90,maxEnergy:100,rebirthCount:0};
 w.document.getElementById('app').innerHTML=w.renderDigimonCard(d);assert.ok(w.document.body.textContent.includes('Meu Agumon'));assert.ok(w.document.body.textContent.includes('Personalidad'));assert.ok(w.document.body.textContent.includes('Resistente'));
 w.apiGet=async url=>url==='/players/me/preferences/pagination'?{paginationEnabled:true}:url==='/collection'?{entries:[]}:url==='/digimon/storage'?[d]:url==='/players/me/dashboard'?{slotInfo:{storedDigimons:1,maxStorageSlots:10},digitalData:50}:[];
 await w.renderStoragePage();assert.ok(w.document.body.textContent.includes('Almacén Digimon'));assert.ok(w.document.body.textContent.includes('Selección masiva'),w.document.getElementById('app').textContent);
 }finally{w.close();}
});
test('mission area requirements and loot labels translate without changing mission identities',async()=>{
 const dom=setup();const w=dom.window;try{loadGameplay(w);await w.saveGameLanguage('en');
 const markup=w.renderMissionAreaCard({area:'GEAR_SAVANNA',unlocked:true,requiredStage:'BABY_II',requiredLevel:8},1);w.document.getElementById('app').innerHTML=markup;
 assert.ok(w.document.body.textContent.includes('Gear Savanna'));assert.ok(w.document.body.textContent.includes('Minimum stage'));assert.ok(w.document.body.textContent.includes('Level 8'));assert.ok(markup.includes("area: 'GEAR_SAVANNA'"));
 assert.equal(w.missionIdentity({id:'MISSION_2'}),'MISSION_2');assert.ok(w.missionLootRarityLabel('COMMON').includes('Common'));
 }finally{w.close();}
});
test('all literal translation keys used in gameplay exist in every dictionary',()=>{
 const dom=setup();try{for(const name of fs.readdirSync(path.join(root,'game-frontend/assets/js')).filter(n=>n.endsWith('.js')&&!['i18n-messages.js','i18n-content-messages.js'].includes(n)).map(n=>n.slice(0,-3))){
 for(const match of read('game-frontend/assets/js/'+name+'.js').matchAll(/gameT\(["']([^"']+)["']\s*[,)]/g))for(const language of ['pt','en','es'])assert.ok(Object.hasOwn(dom.window.testMessages[language],match[1]),name+': '+language+': '+match[1]);
 }}finally{dom.window.close();}
});
function loadCycle(w){w.eval(['ui','dashboard','inventory','missions','shop','storage','starter','incubation','evolution','rebirth','skills'].map(name=>read('game-frontend/assets/js/'+name+'.js')).join('\n'));}
test('starter translates all three languages while selecting original Digitama type and retaining Digimon name',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);w.runHatchSequence=()=>{};const requests=[];
 const digimon={id:'baby',name:'Meu Botamon',stage:'BABY',rarity:'COMMON',hp:10,attack:5,defense:3};
 w.apiGet=async url=>url==='/players/me/startup'?{redirectTo:'DIGITAMA_SELECTION'}:url==='/digitama-pools/available'?[{type:'FIRE',selectable:true,entries:[{}]}]:{};
 w.apiPost=async(url,body)=>{requests.push({url,body});return url==='/digitama/hatch'?digimon:{}};
 for(const [lang,title]of [['pt','Escolha seu Digitama!'],['en','Choose your Digitama!'],['es','¡Elige tu Digitama!']]){await w.saveGameLanguage(lang);await w.renderStarterPage();assert.ok(w.document.body.textContent.includes(title));assert.equal(w.document.querySelector('[onclick="starterSelect(\'FIRE\')"]').disabled,false);assert.equal(w.document.querySelectorAll('#starter-list button:disabled').length,10);}
 await w.starterSelect('FIRE');assert.equal(requests[0].url,'/digitama/select');assert.deepEqual(JSON.parse(JSON.stringify(requests[0].body)),{type:'FIRE'});assert.equal(requests[1].url,'/digitama/hatch');assert.ok(w.document.body.textContent.includes('Meu Botamon'));assert.ok(w.document.body.textContent.includes('Común'));assert.ok(w.document.body.textContent.includes('¡Empezar aventura!'));
 }finally{w.close();}
});
test('incubation translates slot states and item definitions while preserving start payload',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);await w.saveGameLanguage('en');
 w.document.getElementById('app').innerHTML='<div id="incub-content"></div>';
 const inventory=[{itemType:'INCUBATOR_COMMON',quantity:2,itemDefinition:{code:'INCUBATOR_COMMON',name:'Incubadora Comum',category:'INCUBATOR'}},{itemType:'DIGITAMA_FIRE',quantity:1,itemDefinition:{code:'DIGITAMA_FIRE',name:'Digitama de Fogo',category:'DIGITAMA'}}];
 w.incubRenderSlots({totalSlots:3,unlockedSlots:1,slots:[{slotNumber:1,unlocked:true,incubation:null}]},inventory,{storedDigimons:0,maxStorageSlots:10});assert.ok(w.document.body.textContent.includes('Common Incubator'));assert.ok(w.document.body.textContent.includes('Empty slot'));
 w.incubChooseIncubator('INCUBATOR_COMMON');assert.ok(w.document.getElementById('incub-digitama-picker-modal').textContent.includes('Fire Digitama'));
 let request;w.apiPost=async(url,body)=>{request={url,body};return {}};w.renderIncubationPage=async()=>{};
 await w.incubStartFromPicker('INCUBATOR_COMMON','DIGITAMA_FIRE',1);assert.equal(request.url,'/incubation/start');assert.deepEqual(JSON.parse(JSON.stringify(request.body)),{slotNumber:1,digitamaType:'DIGITAMA_FIRE',incubatorType:'INCUBATOR_COMMON'});assert.ok(w.document.getElementById('incub-start-result-modal').textContent.includes('Fire Digitama is incubating in Common Incubator'));
 w.document.getElementById('app').innerHTML=w.incubClaimButton('id',true,10,10);assert.equal(w.document.querySelector('button').disabled,true);assert.ok(w.document.body.textContent.includes('Digimon storage is full'));
 }finally{w.close();}
});
test('fragment exchange retains daily cap, admin bypass and original selection codes',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);await w.saveGameLanguage('es');w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.dispatchEvent(new w.Event('close'))};
 let admin=false,request;
 w.apiGet=async url=>url==='/players/me/dashboard'?{activeDigimon:{id:'d',name:'Koromon',stage:'BABY_II',rarity:'COMMON',level:8}}:url.endsWith('evolution-options')?{options:[]}: {targetName:'Fragmento Agumon',rate:3,inputs:[{code:'FRAGMENT_OTHER',name:'Otro',quantity:9}],targetStage:'ROOKIE',dailyLimit:admin?null:10,remainingToday:admin?null:1};
 await w.renderEvolutionPage();await w.evoOpenFragmentExchange(7);let dialog=w.document.getElementById('evo-fragment-exchange'),input=dialog.querySelector('input'),submit=dialog.querySelector('[type=submit]');assert.ok(dialog.textContent.includes('Límite diario: 10'));input.value='6';input.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(submit.disabled,true);input.value='3';input.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(submit.disabled,false);dialog.close();
 admin=true;await w.evoOpenFragmentExchange(7);dialog=w.document.getElementById('evo-fragment-exchange');assert.ok(dialog.textContent.includes('sin límite diario'));input=dialog.querySelector('input');input.value='6';input.dispatchEvent(new w.Event('input',{bubbles:true}));assert.equal(dialog.querySelector('[type=submit]').disabled,false);
 w.apiPost=async(url,body)=>{request={url,body};return {quantity:2,targetName:'Fragmento Agumon'}};w.renderEvolutionPage=async()=>{};dialog.querySelector('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await flush();assert.equal(request.url,'/digimon/d/fragment-exchange/7');assert.deepEqual(JSON.parse(JSON.stringify(request.body)),{inputs:{FRAGMENT_OTHER:6}});
 }finally{w.close();}
});
test('rebirth preview and code allocation remain capped and persist original fields',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);await w.saveGameLanguage('en');
 const d={id:'d',name:'Meu Dukemon',stage:'MEGA',rarity:'RARE',level:100,ivHp:10,ivAttack:20,ivDefense:30};const p={currentCodeInfinite:120,rarityPreservationItemQuantity:1,pendingCompletedMissionCount:0,currentRarity:'RARE',currentRebirthCount:0,newRebirthCount:1,statMultiplier:1.1,currentBits:100000,costBits:100,currentDataCore:10,costDataCore:1,currentDigitalData:100,costDigitalData:10,hpIvRange:{min:10,max:100},attackIvRange:{min:20,max:100},defenseIvRange:{min:30,max:100},eligible:true,remainingBitsAfterRebirth:99900};
 w.apiGet=async url=>url==='/players/me/dashboard'?{activeDigimon:d}:p;
 await w.renderRebirthPage();assert.ok(w.document.body.textContent.includes('Rebirth ritual'));assert.ok(w.document.body.textContent.includes('Meu Dukemon'));w.rebirthDistributeCodes('hp');assert.equal(w.document.getElementById('code-alloc-hp').textContent,'100');assert.equal(w.document.getElementById('rebirth-hp-min').textContent,'20');assert.ok(w.document.getElementById('code-allocation-summary').textContent.includes('100'));
 await w.rebirthTogglePreserveRarity(true);let request;w.apiPost=async(url,body)=>{request={url,body};return {}};await w.rebirthExecute();assert.equal(request.url,'/digimon/rebirth');assert.deepEqual(JSON.parse(JSON.stringify(request.body)),{digimonId:'d',codeInfiniteHp:100,codeInfiniteAttack:0,codeInfiniteDefense:0,preserveRarity:true});
 }finally{w.close();}
});
test('technique descriptions, training states and loadout keep formulas and skill codes',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);await w.saveGameLanguage('en');const skill={code:'SPECIES_TEST',species:'Agumon',name:'Técnica personalizada',kind:'GUARD',power:20,growth:3,duration:2,cooldown:4,trainedLevel:2,effectiveLevel:2,cap:5,nextCost:4000,priority:1};
 assert.ok(w.skillEffectDescription(skill).includes('23%'));assert.ok(w.skillEffectDescription({...skill,kind:'HEAL',power:100}).includes('60%'));assert.ok(w.skillEffectDescription({...skill,kind:'BREAK'}).includes('22%'));
 w.document.getElementById('app').innerHTML=w.renderSkillTrainButton(skill,5000);assert.equal(w.document.querySelector('button').disabled,false);assert.ok(w.document.body.textContent.includes('Train'));w.document.getElementById('app').innerHTML=w.renderSkillTrainButton(skill,0);assert.equal(w.document.querySelector('button').disabled,true);assert.ok(w.document.body.textContent.includes('Insufficient Bits'));w.document.getElementById('app').innerHTML=w.renderSkillTrainButton({...skill,nextCost:0},5000);assert.ok(w.document.body.textContent.includes('Current cap reached'));
 const data={digimonId:'d',bits:5000,cap:5,rebirths:0,skills:[skill]};w.apiGet=async url=>url==='/digimon-skills'?[{id:'d',name:'Meu Agumon',stage:'ROOKIE',level:10,active:true}]:data;let request;w.apiPut=async(url,body)=>{request={url,body};return data};await w.renderSkillsPage();assert.ok(w.document.body.textContent.includes('Técnica personalizada'));w.document.querySelector('[data-skills-equip]').click();await flush();assert.equal(request.url,'/digimon-skills/d/loadout');assert.deepEqual(JSON.parse(JSON.stringify(request.body)),{skills:['SPECIES_TEST']});
 }finally{w.close();}
});
function loadAllPlayerScreens(w){const files=[...read('game-frontend/index.html').matchAll(/<script src="assets\/js\/([^"/]+)\.js"/g)].map(m=>m[1]).filter(n=>!n.startsWith('i18n')&&!['config','api','auth'].includes(n));w.eval(files.map(n=>read('game-frontend/assets/js/'+n+'.js')).join('\n'));}
test('canonical catalog projections translate without mutating API data or custom names',async()=>{
 const dom=setup();const w=dom.window;try{
 const snapshot={code:'SPECIES_BOTAMON',name:'Bolhas Ácidas',kind:'DAMAGE',species:'Botamon',description:'Fragmento para evoluir para Agumon.'};const copy=JSON.stringify(snapshot);w.gameRememberContentContext(snapshot,'/digimon-skills/d');
 await w.saveGameLanguage('en');assert.equal(w.gameContentField(snapshot,'name'),'Acid Bubbles');assert.equal(w.gameContentField(snapshot,'description'),'Fragment used to evolve into Agumon.');assert.equal(JSON.stringify(snapshot),copy);
 const user={id:'uuid',name:'Bolhas Ácidas',digimonInfoId:1,status:'ACTIVE'};w.gameRememberContentContext(user,'/expeditions');assert.equal(w.gameContentField(user,'name'),'Bolhas Ácidas');
 const clan={id:'clan-id',tag:'DRO',name:'Primeiro companheiro',description:'Choque seu primeiro Digitama.'};w.gameRememberContentContext(clan,'/clans/me');assert.equal(w.gameContentField(clan,'description'),clan.description);assert.equal(w.gameContentField(clan,'name'),clan.name);
 await w.saveGameLanguage('es');assert.equal(w.gameContentField(snapshot,'name'),'Burbujas ácidas');assert.equal(w.gameServerText('Linha evolutiva inicial focada em fogo e dragão.'),'Línea inicial centrada en fuego y dragones.');assert.equal(w.gameServerText('conteúdo personalizado não catalogado'),'conteúdo personalizado não catalogado');
 }finally{w.close();}
});
test('all remaining player scripts boot together and guide acknowledgement preserves topic code',async()=>{
 const dom=setup();const w=dom.window;try{loadAllPlayerScreens(w);await w.saveGameLanguage('en');const response={initial:{finished:true},readTopics:0,totalTopics:12,topics:[{code:'COLLECTION',group:'Seu progresso',title:'Conheça a coleção',description:'Choque seu primeiro Digitama.',available:true,read:false,route:'collection'}]};let request;
 w.apiGet=async path=>w.gameRememberContentContext(response,path);w.apiPost=async(url,body)=>{request={url,body};return w.gameRememberContentContext({...response,readTopics:1,topics:[{...response.topics[0],read:true}]},url)};
 await w.renderTrainerGuidePage();assert.ok(w.document.body.textContent.includes('Explore the collection'));assert.ok(w.document.body.textContent.includes('Hatch your first Digitama.'));assert.ok(w.document.body.textContent.includes('Got it'));w.document.querySelector('[data-guide-read]').click();await flush();assert.equal(request.url,'/tutorial/guide/COLLECTION/acknowledge');assert.equal(request.body,undefined);assert.ok(w.document.body.textContent.includes('✓ Read'));
 }finally{w.close();}
});
test('tower combat details translate effects while preserving fighter names and HP',async()=>{
 const dom=setup();const w=dom.window;try{loadAllPlayerScreens(w);await w.saveGameLanguage('es');const fight={order:['a','b'],fighters:[{id:'a',name:'Bolhas Ácidas',ally:true,skills:[{name:'Bolhas Ácidas',level:1}]},{id:'b',name:'Koromon',ally:false,skills:[]}],health:[{id:'a',remainingHp:'50',maxHp:'100'}],decision:'KO',events:[{round:1,actorId:'a',targetId:'b',technique:'Bolhas Ácidas',effect:'Proteção de 20% por 2 ataques recebidos',level:1,amount:'0',details:['restam 2 ataques recebidos'],actorHp:'50',targetHp:'30'}]};w.gameRememberContentContext(fight,'/players/me/tower');w.document.getElementById('app').innerHTML=w.towerCombatDetails(fight);assert.ok(w.document.body.textContent.includes('Bolhas Ácidas'));assert.ok(w.document.body.textContent.includes('Burbujas ácidas'));assert.ok(w.document.body.textContent.includes('Protección del 20%'));assert.ok(w.document.body.textContent.includes('quedan 2 ataques recibidos'));assert.ok(w.document.body.textContent.includes('50'));
 }finally{w.close();}
});
test('localized API errors preserve canonical messages for retry and validation logic',async()=>{
 const dom=setup();const w=dom.window;try{loadCycle(w);await w.saveGameLanguage('es');w.eval(read('game-frontend/assets/js/api.js'));w.fetch=async()=>({ok:false,status:400,json:async()=>({message:'Missão já foi resgatada'})});let error;try{await w.apiGet('/missions/x/claim')}catch(e){error=e}assert.equal(error.rawMessage,'Missão já foi resgatada');assert.ok(error.message.includes('recogida'));assert.equal(w.isMissionAlreadyClaimedError(error),true);assert.ok(w.gameTranslateError('Digimon must be level 100 to perform Rebirth').includes('nivel 100'));assert.ok(w.gameTranslateError('new unknown error',500).includes('servidor'));assert.ok(w.gameTranslateError('__proto__').length);
 }finally{w.close();}
});
test('player mail remains verbatim while automatic notices are localized',async()=>{
 const dom=setup();const w=dom.window;try{loadAllPlayerScreens(w);await w.saveGameLanguage('en');const mail={messageType:'PLAYER',sourceType:'PLAYER',subject:'Compra realizada na Casa de Leilões',body:'Bolhas Ácidas'};assert.equal(w.gameMailText(mail,'subject'),mail.subject);assert.equal(w.gameMailText(mail,'body'),mail.body);assert.equal(w.gameMailText({...mail,messageType:'AUCTION',sourceType:'AUCTION'},'subject'),'Auction House Purchase');assert.equal(w.gameServerText('Parceiro: Bolhas Ácidas'),'Partner: Bolhas Ácidas');
 }finally{w.close();}
});
test('shipping catalog covers every fixture source and PWA precaches content assets',()=>{
 const context={};require('node:vm').runInNewContext(read('game-frontend/assets/js/i18n-content-messages.js')+';this.rows=GAME_CONTENT_ROWS',context);const entries=new Map(context.rows.map(r=>[r[0],r]));for(const source of JSON.parse(read('scripts/fixtures/localization-content.json')).sources){const row=entries.get(source);assert.ok(row,source);assert.ok(row[1]&&row[2]&&row[3]);}
 for(const asset of ['i18n-content-messages.js','i18n-content.js']){assert.ok(read('game-frontend/index.html').includes('assets/js/'+asset));assert.ok(read('game-frontend/service-worker.js').includes('/assets/js/'+asset));}
});

test('expedition encounters and prerequisite hints use catalog translations',async()=>{
 const dom=setup();const w=dom.window;try{await w.saveGameLanguage('en');const data={name:'Patrulha da entrada'};w.gameRememberContentContext(data,'/expeditions/rooms/x');assert.equal(w.gameContentField(data,'name'),'Entrance patrol');assert.equal(w.gameServerText('Disponível após: Coleção'),'Available after Collection');}finally{w.close();}
});
test('email links remove URL secret, require explicit confirmation and send token only in body',async()=>{
 const dom=setup();const w=dom.window;try{
 w.eval(read('game-frontend/assets/js/account-email.js'));await w.saveGameLanguage('en');let request;
 w.apiGet=async()=>({enabled:true});w.apiPost=async(url,body)=>{request={url,body};return {completed:true}};
 w.location.hash='account-email?mode=verify&token=secret';await w.renderAccountEmailPage({mode:'verify',token:'secret'});
 assert.equal(w.location.hash,'#account-email');assert.equal(request,undefined);
 w.document.getElementById('email-flow-form').dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();
 assert.equal(request.url,'/auth/email/verify');assert.equal(request.body.token,'secret');assert.ok(w.document.body.textContent.includes('Email confirmed.'));assert.equal(w.localStorage.getItem('secret'),null);
 }finally{w.close();}
});
test('password recovery refuses mismatched passwords then clears old authentication after success',async()=>{
 const dom=setup();const w=dom.window;try{
 w.eval(read('game-frontend/assets/js/account-email.js'));await w.saveGameLanguage('es');let requests=0,cleared=0;
 w.clearAuth=()=>{cleared++};w.apiGet=async()=>({enabled:true});w.apiPost=async(url,body)=>{requests++;assert.equal(url,'/auth/password/reset');assert.equal(body.password,'newpass123');return {completed:true}};
 await w.renderAccountEmailPage({mode:'reset',token:'secret'});const form=w.document.getElementById('email-flow-form');
 w.document.getElementById('email-new-password').value='newpass123';w.document.getElementById('email-repeat-password').value='different';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(requests,0);
 w.document.getElementById('email-repeat-password').value='newpass123';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(requests,1);assert.equal(cleared,1);assert.ok(w.document.body.textContent.includes('Contraseña restablecida.'));
 }finally{w.close();}
});
test('email request gives generic feedback and disabled delivery cannot submit',async()=>{
 const dom=setup();const w=dom.window;try{
 w.eval(read('game-frontend/assets/js/account-email.js'));await w.saveGameLanguage('en');let enabled=false,requests=0;
 w.apiGet=async()=>({enabled});w.apiPost=async()=>{requests++;return {accepted:true}};
 await w.renderAccountEmailPage({mode:'forgot'});assert.equal(w.document.getElementById('email-flow-submit').disabled,true);assert.ok(w.document.body.textContent.includes('not available yet'));
 enabled=true;await w.renderAccountEmailPage({mode:'forgot'});w.document.getElementById('email-flow-address').value='missing@example.com';w.document.getElementById('email-flow-form').dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(requests,1);assert.ok(w.document.body.textContent.includes('If the address is registered'));
 }finally{w.close();}
});
test('registration requiring email confirmation never automatically logs in',async()=>{
 const dom=setup();const w=dom.window;try{
 w.eval(read('game-frontend/assets/js/account-email.js'));w.renderLoginPage();await flush();w.authSwitchTab('register');
 w.document.getElementById('reg-invite-code').value='TEST-INVITE';w.document.getElementById('reg-username').value='newtamer';w.document.getElementById('reg-email').value='new@example.com';w.document.getElementById('reg-password').value='newpass123';
 const confirm=w.document.getElementById('reg-password-confirm');if(confirm)confirm.value='newpass123';
 w.apiGet=async()=>({enabled:true});let paths=[];w.apiPost=async url=>{paths.push(url);return {verificationRequired:true}};
 await w.authRegister({preventDefault(){}});assert.deepEqual(paths,['/auth/register']);assert.ok(w.document.body.textContent.includes('Conta criada.'));
 }finally{w.close();}
});
