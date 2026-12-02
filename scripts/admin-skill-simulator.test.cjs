// NODE_PATH=/tmp/dro-skills-tests/node_modules node --test scripts/admin-skill-simulator.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM}=require('jsdom'),root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const catalog=[{code:'FIRE',name:'Fogo <img>',species:'Agumon',kind:'DAMAGE',cooldown:2}];
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.setPageHeader=()=>{};w.eval(read('admin-frontend/assets/js/escape.js'));w.eval(read('admin-frontend/assets/js/skill-simulator.js'));w.apiGet=async()=>catalog;return dom;}
const flush=()=>new Promise(r=>setTimeout(r,5));
const stats={damage:100,healing:0,actions:1,techniques:[{technique:'Fogo <script>',level:1,uses:1,damage:100,healing:0}]};
const combat={attackerWon:true,rounds:1,decision:'KO',attackerHp:100,attackerMaxHp:100,defenderHp:0,defenderMaxHp:100,events:[{round:1,actor:'ATTACKER',technique:'Fogo <script>',effect:'Dano',amount:100,details:['Redução de defesa do defensor (20%): efeito encerrado <img>'],attackerHp:100,defenderHp:0}]};
const result={attackerCap:5,defenderCap:5,attacker:{name:'A <img>',skills:[]},defender:{name:'B',skills:[]},scenarios:[{attackerFirst:true,combat,attacker:stats,defender:stats},{attackerFirst:false,combat:{...combat,attackerWon:false},attacker:stats,defender:stats}]};
test('admin form submits configured stats and ordered skills only once; renders two scenarios safely',async()=>{
 const dom=setup(),w=dom.window;try{
 let posts=[],resolve;w.apiPost=(url,body)=>{posts.push({url,body});return new Promise(r=>resolve=r)};
 await w.renderSkillSimulatorPage();assert.equal(w.document.querySelector('img'),null);
 const form=w.document.querySelector('form');form.elements.namedItem('a-skill-1').value='FIRE';form.elements.namedItem('a-trained-1').value='7';form.elements.namedItem('a-level').value='20';
 form.dispatchEvent(new w.Event('submit',{cancelable:true}));form.dispatchEvent(new w.Event('submit',{cancelable:true}));
 assert.equal(posts.length,1);assert.equal(posts[0].url,'/admin/skill-simulator');assert.deepEqual(JSON.parse(JSON.stringify(posts[0].body.attacker.skills)),[{code:'FIRE',trainedLevel:7}]);assert.equal(posts[0].body.attacker.level,20);
 resolve(result);await flush();assert.equal(w.document.querySelectorAll('[data-sim-results] article').length,2);assert.equal(w.document.querySelector('img,script'),null);assert.ok(w.document.body.textContent.includes('Cura realizada'));assert.ok(w.document.body.textContent.includes('Redução de defesa do defensor (20%): efeito encerrado'));assert.equal(form.querySelector('button').disabled,false);
 }finally{w.close();}
});
test('admin form rejects duplicate skills and reports API errors without losing configuration',async()=>{
 const dom=setup(),w=dom.window;try{
 let calls=0;w.apiPost=async()=>{calls++;throw Error('Falha de rede')};await w.renderSkillSimulatorPage();const form=w.document.querySelector('form');
 for(const n of [1,2])form.elements.namedItem('a-skill-'+n).value='FIRE';form.dispatchEvent(new w.Event('submit',{cancelable:true}));assert.equal(calls,0);assert.ok(w.document.body.textContent.includes('distintas'));
 form.elements.namedItem('a-skill-2').value='';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(calls,1);assert.ok(w.document.body.textContent.includes('Falha de rede'));assert.equal(form.elements.namedItem('a-skill-1').value,'FIRE');
 }finally{w.close();}
});
test('late catalog response cannot overwrite another page',async()=>{
 const dom=setup(),w=dom.window;try{let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const pending=w.renderSkillSimulatorPage();w.document.getElementById('app').textContent='Outra página';resolve(catalog);await pending;assert.equal(w.document.body.textContent,'Outra página');}finally{w.close();}
});
