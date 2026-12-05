// NODE_PATH=/tmp/dro-skills-tests/node_modules node --test scripts/admin-tower-simulator.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const catalog=[{code:'FIRE',species:'Agumon',name:'Chama <img>'}];
const floor={number:'9223372036854775806',kind:'COMUM',profile:'Equilibrado',enemyName:'Guardião <script>',hp:'9007199254740993',attack:'8',defense:'4',skills:[]};
const health=[{id:'ally-1',remainingHp:'100',maxHp:'100'},{id:'enemy-1',remainingHp:'0',maxHp:'9007199254740993'}];
const combat={won:true,rounds:1,decision:'KO',fighters:[{id:'ally-1',name:'Aliado <img>',ally:true,skills:[]},{id:'enemy-1',name:'Guardião',ally:false,skills:[]}],order:['ally-1','enemy-1'],events:[{round:1,actorId:'ally-1',targetId:'enemy-1',technique:'Golpe <script>',level:1,effect:'Dano',amount:'9007199254740993',actorHp:'100',targetHp:'0',details:['Proteção encerrada <img>']}],health};
const report={seed:'9223372036854775807',floor,caps:[{id:'ally-1',cap:5}],seededCombat:combat,outcomes:[{order:combat.order,won:true,rounds:1,decision:'KO',health}],summary:{orders:1,wins:1,losses:0,minRounds:1,maxRounds:1,meanRounds:'1.00',meanAllyHp:'100.00',meanEnemyHp:'0.00'},exhaustive:false};
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.setPageHeader=()=>{};w.eval(read('admin-frontend/assets/js/escape.js'));w.eval(read('admin-frontend/assets/js/tower-simulator.js'));w.apiGet=async url=>url.endsWith('/catalog')?catalog:floor;return dom;}
const flush=()=>new Promise(r=>setTimeout(r,5));
test('team count, explicit guardian preview and seed/floor keep exact integers',async()=>{
 const dom=setup(),w=dom.window;try{
 let gets=[],posts=[];w.apiGet=async(url,params)=>{gets.push({url,params});return url.endsWith('/catalog')?catalog:floor};w.apiPost=async(url,body)=>{posts.push({url,body});return report};
 await w.renderTowerSimulatorPage();const form=w.document.querySelector('form'),fieldsets=w.document.querySelectorAll('fieldset');assert.equal(fieldsets[1].disabled,true);assert.equal(fieldsets[2].hidden,true);
 form.elements.namedItem('floor').value=floor.number;form.elements.namedItem('seed').value=report.seed;
 form.dispatchEvent(new w.Event('input'));assert.equal(gets.length,1);
 w.document.querySelector('[data-tower-preview]').click();await flush();assert.equal(gets[1].params.floor,floor.number);assert.ok(w.document.body.textContent.includes('9.007.199.254.740.993'));assert.equal(w.document.querySelector('img,script'),null);
 form.elements.namedItem('count').value='3';form.elements.namedItem('count').dispatchEvent(new w.Event('change'));assert.equal(fieldsets[2].disabled,false);
 form.elements.namedItem('0-skill-1').value='FIRE';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(posts.length,1);assert.equal(posts[0].url,'/admin/tower-simulator');assert.equal(posts[0].body.allies.length,3);assert.equal(posts[0].body.seed,report.seed);assert.equal(posts[0].body.floor,floor.number);assert.equal(posts[0].body.allies[0].skills[0].code,'FIRE');assert.equal(posts[0].body.compareAllOrders,true);
 assert.ok(w.document.querySelector('[data-tower-sim-results]').textContent.includes(report.seed));assert.equal(w.document.querySelector('img,script'),null);
 }finally{w.close();}
});
test('duplicate skills rejected, single-scenario request and double submits remain bounded',async()=>{
 const dom=setup(),w=dom.window;try{
 let calls=0,resolve;w.apiPost=()=>{calls++;return new Promise(r=>resolve=r)};await w.renderTowerSimulatorPage();const form=w.document.querySelector('form');
 form.elements.namedItem('0-skill-1').value='FIRE';form.elements.namedItem('0-skill-2').value='FIRE';form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.equal(calls,0);
 form.elements.namedItem('0-skill-2').value='';form.elements.namedItem('compare').checked=false;form.dispatchEvent(new w.Event('submit',{cancelable:true}));form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.equal(calls,1);resolve(report);await flush();assert.equal(form.querySelector('button').disabled,false);assert.equal(w.document.querySelectorAll('fieldset')[1].disabled,true);
 }finally{w.close();}
});
test('failed request keeps settings and late catalog never replaces a different page',async()=>{
 const dom=setup(),w=dom.window;try{
 w.apiPost=async()=>{throw Error('Falha de rede')};await w.renderTowerSimulatorPage();const form=w.document.querySelector('form');form.elements.namedItem('seed').value='-42';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(form.elements.namedItem('seed').value,'-42');assert.ok(w.document.body.textContent.includes('Falha de rede'));
 let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const pending=w.renderTowerSimulatorPage();w.document.getElementById('app').textContent='Outra página';resolve(catalog);await pending;assert.equal(w.document.body.textContent,'Outra página');
 }finally{w.close();}
});
test('exhaustive report identifies each initiative and preserves large decimal averages',()=>{
 const dom=setup(),w=dom.window;try{
 const result={...report,exhaustive:true,outcomes:[report.outcomes[0],{...report.outcomes[0],order:['enemy-1','ally-1'],won:false,decision:'ROUND_LIMIT',rounds:60}],summary:{...report.summary,orders:2,wins:1,losses:1,meanEnemyHp:'9007199254740993.50'}};
 w.document.getElementById('app').innerHTML=w.renderAdminTowerSimulation(result);assert.ok(w.document.body.textContent.includes('Todas as permutações'));assert.ok(w.document.body.textContent.includes('9.007.199.254.740.993,50'));assert.ok(w.document.body.textContent.includes('(semente)'));assert.equal(w.document.querySelectorAll('tbody tr').length,2);assert.equal(w.document.querySelector('img,script'),null);
 }finally{w.close();}
});
