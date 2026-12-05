// npm install --prefix /tmp/dro-skills-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-skills-tests/node_modules node --test scripts/species-skills.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const owner='00000000-0000-0000-0000-000000000001',other='00000000-0000-0000-0000-000000000002',old='10000000-0000-0000-0000-000000000001',baby='10000000-0000-0000-0000-000000000002';
const source=read('backend/src/main/java/com/dro/modules/skills/infra/SkillRepository.java'),blocks=[...source.matchAll(/"""([\s\S]*?)"""/g)].map(m=>m[1]);
const sql=q=>{let n=0;return q.replace(/\?/g,()=>'$'+(++n));};
test('SQL: pilot migration, ancestral unlocks, four slots, level inheritance, ownership and rollback',async()=>{
 const d=new PGlite();try{
 await d.exec('CREATE TABLE players(id uuid primary key,bits int);CREATE TABLE digimon_infos(id bigint primary key,name text,stage text);CREATE TABLE digimons(id uuid primary key,player_id uuid,digimon_info_id bigint,status text);CREATE TABLE arena_matches(id uuid primary key,attacker_player_id uuid,defender_player_id uuid);');
 await d.query('INSERT INTO players VALUES($1,10000),($2,10000)',[owner,other]);
 for(const [i,name] of ['Botamon','Koromon','Agumon','Greymon','MetalGreymon','WarGreymon'].entries())await d.query('INSERT INTO digimon_infos VALUES($1,$2,$3)',[i+1,name,['BABY','BABY_II','ROOKIE','CHAMPION','ULTIMATE','MEGA'][i]]);
 await d.query("INSERT INTO digimons VALUES($1,$2,6,'ACTIVE'),($3,$2,1,'ACTIVE')",[old,owner,baby]);
 await d.exec(read('backend/src/main/resources/db/migration/V267__species_skills_and_arena_combat.sql'));
 assert.equal((await d.query('SELECT count(*) AS n FROM skill_definitions')).rows[0].n,6);
 assert.equal((await d.query('SELECT count(*) AS n FROM digimon_learned_skills WHERE digimon_id=$1',[old])).rows[0].n,6);
 const slots=(await d.query('SELECT skill_code FROM digimon_skill_slots WHERE digimon_id=$1 ORDER BY priority',[old])).rows.map(x=>x.skill_code);
 assert.deepEqual(slots,['BOTAMON_BUBBLES','KOROMON_RECOVERY','AGUMON_PEPPER_BREATH','GREYMON_GUARD']);
 await assert.rejects(d.query("INSERT INTO digimon_skill_slots VALUES($1,5,'WARGREYMON_TERRA_FORCE')",[old]),/check/);
 await d.query("UPDATE digimon_learned_skills SET trained_level=7 WHERE digimon_id=$1 AND skill_code='AGUMON_PEPPER_BREATH'",[old]);
 await d.query('DELETE FROM digimon_skill_slots WHERE digimon_id=$1',[baby]);await d.query('DELETE FROM digimon_learned_skills WHERE digimon_id=$1',[baby]);
 const inheritance=source.match(/jdbc.update\("(INSERT INTO digimon_learned_skills[^"]+)"/)[1];await d.query(sql(inheritance),[baby,old]);
 assert.equal((await d.query("SELECT trained_level FROM digimon_learned_skills WHERE digimon_id=$1 AND skill_code='AGUMON_PEPPER_BREATH'",[baby])).rows[0].trained_level,7);
 await d.exec('BEGIN');await d.query('UPDATE players SET bits=bits-1000 WHERE id=$1',[owner]);await d.query("UPDATE digimon_learned_skills SET trained_level=8 WHERE digimon_id=$1 AND skill_code='AGUMON_PEPPER_BREATH'",[baby]);await d.exec('ROLLBACK');
 assert.equal((await d.query('SELECT bits FROM players WHERE id=$1',[owner])).rows[0].bits,10000);
 const match='20000000-0000-0000-0000-000000000001';await d.query('INSERT INTO arena_matches VALUES($1,$2,$3)',[match,owner,owner]);await d.query("INSERT INTO arena_skill_results VALUES($1,'{}')",[match]);
 const query=source.match(/jdbc.query\("(SELECT r.result[^"]+)"/)[1];assert.equal((await d.query(sql(query),[match,other,other])).rows.length,0);assert.equal((await d.query(sql(query),[match,owner,owner])).rows.length,1);
 }finally{await d.close();}
});
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.showBottomNav=()=>{};w.escapeHtml=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.escapeAttr=w.escapeHtml;w.eval(read('game-frontend/assets/js/skills.js'));return dom;}
const skill={code:'FIRE',name:'Fogo <img>',species:'Agumon',kind:'DAMAGE',trainedLevel:1,effectiveLevel:1,cap:3,nextCost:1000,cooldown:2,power:100,growth:10,duration:1,priority:1};
const view={digimonId:old,name:'Agumon',level:20,rebirths:0,cap:3,bits:10000,skills:[skill]};const partner={id:old,name:'Agumon',level:20,stage:'ROOKIE'};
const flush=()=>new Promise(r=>setTimeout(r,5));
test('DOM: skills escaped and duplicate equipped choices rejected',async()=>{const dom=setup(),w=dom.window;try{w.apiGet=async url=>url==='/digimon-skills'?[partner]:view;let posted=false;w.apiPut=async()=>{posted=true;return view};await w.renderSkillsPage();assert.equal(w.document.querySelector('img'),null);w.document.querySelector('[data-skills-slot="1"]').value='FIRE';w.document.querySelector('[data-skills-equip]').click();assert.equal(posted,false);assert.ok(w.document.body.textContent.includes('distintas'));}finally{w.close();}});
test('DOM: training retries use stable request identity and current expected level',async()=>{const dom=setup(),w=dom.window,posts=[];try{w.apiGet=async url=>url==='/digimon-skills'?[partner]:view;w.apiPost=async(url,body)=>{posts.push(body);throw Error('offline')};await w.renderSkillsPage();w.document.querySelector('[data-skills-train]').click();await flush();w.document.querySelector('[data-skills-train]').click();await flush();assert.equal(posts.length,2);assert.equal(posts[0].requestId,posts[1].requestId);assert.equal(posts[0].expectedLevel,1);}finally{w.close();}});
test('DOM: combat actions escape text and show HP without persisting damage',()=>{const dom=setup(),w=dom.window;try{const html=w.renderSkillCombat({rounds:1,attackerHp:80,attackerMaxHp:100,defenderHp:0,defenderMaxHp:50,decision:'KO',events:[{round:1,actor:'ATTACKER',technique:'Fogo <script>',effect:'Dano',level:2,amount:50,details:['Proteção do defensor (20%): efeito encerrado <img>'],attackerHp:80,defenderHp:0}]});w.document.getElementById('app').innerHTML=html;assert.equal(w.document.querySelector('script'),null);assert.ok(w.document.body.textContent.includes('80/100'));assert.ok(w.document.body.textContent.includes('Rodada 1'));assert.ok(w.document.body.textContent.includes('Proteção do defensor (20%): efeito encerrado'));assert.equal(w.document.querySelector('img'),null);}finally{w.close();}});
test('DOM: late partner list never overwrites another page',async()=>{const dom=setup(),w=dom.window;try{let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const pending=w.renderSkillsPage();w.document.getElementById('app').innerHTML='Outra página';resolve([partner]);await pending;assert.equal(w.document.body.textContent,'Outra página');}finally{w.close();}});
test('SQL: full catalog and deterministic ancestral compensation preserve training/loadouts',async()=>{
 const d=new PGlite();try{
 const dir='backend/src/main/resources/db/migration/';
 await d.exec(read(dir+'V22__create_digimon_infos_table.sql'));
 await d.exec('ALTER TABLE digimon_infos ADD COLUMN image_url text');
 for(const filename of ['V25__seed_baby_digimon_infos.sql','V30__seed_more_digimons_in_digimoninfo_table.sql','V35__seed_ultimates_megas_digimoninfo.sql','V142__seed_evolution_expansion_digimon_infos.sql','V150__seed_evolution_expansion_2_digimon_infos.sql','V163__add_metal_digitama_lines.sql']){
  if(filename.startsWith('V30'))await d.exec('ALTER SEQUENCE digimon_infos_id_seq RESTART WITH 54');
  const insert=read(dir+filename).match(/INSERT INTO digimon_infos[\s\S]*?;/)[0];await d.exec(insert);
 }
 // Apply the catalog deletions of V164 and canonical spelling merges of V234.
 await d.exec("DELETE FROM digimon_infos WHERE name IN ('Mekamon','Thunderballmon','Megadramon','Machinedramon','Grappu Leomon','Tunomon','Mochimon','Pichimon','Pabumon','Pukamon')");
 await d.exec('CREATE TABLE players(id uuid primary key);CREATE TABLE digimons(id uuid primary key,player_id uuid,digimon_info_id bigint,status text);CREATE TABLE arena_matches(id uuid primary key)');
 await d.query('INSERT INTO players VALUES($1)',[owner]);
 await d.query("INSERT INTO digimons SELECT $1,$2,id,'ACTIVE' FROM digimon_infos WHERE name='WarGreymon'",[old,owner]);
 await d.exec(read(dir+'V267__species_skills_and_arena_combat.sql'));
 await d.query("UPDATE digimon_learned_skills SET trained_level=7 WHERE digimon_id=$1 AND skill_code='AGUMON_PEPPER_BREATH'",[old]);
 const prior=(await d.query('SELECT * FROM digimon_skill_slots WHERE digimon_id=$1 ORDER BY priority',[old])).rows;
 await d.query("INSERT INTO digimons SELECT $1,$2,id,'STORED' FROM digimon_infos WHERE name='Gabumon'",[baby,owner]);
 const inactive='10000000-0000-0000-0000-000000000003';
 await d.query("INSERT INTO digimons SELECT $1,$2,id,'SACRIFICED' FROM digimon_infos WHERE name='Gabumon'",[inactive,owner]);
 const migration=read(dir+'V268__complete_species_skills_catalog.sql');await d.exec(migration);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_infos')).rows[0].n,310);
 assert.equal((await d.query('SELECT count(*) n FROM skill_definitions')).rows[0].n,310);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_infos i LEFT JOIN skill_definitions s ON s.species_id=i.id WHERE s.code IS NULL')).rows[0].n,0);
 for(const stage of ['BABY','BABY_II','ROOKIE','CHAMPION','ULTIMATE','MEGA'])assert.ok((await d.query('SELECT count(*) n FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id WHERE i.stage=$1',[stage])).rows[0].n>0);
 assert.deepEqual((await d.query('SELECT * FROM digimon_skill_slots WHERE digimon_id=$1 ORDER BY priority',[old])).rows,prior);
 assert.equal((await d.query("SELECT trained_level FROM digimon_learned_skills WHERE digimon_id=$1 AND skill_code='AGUMON_PEPPER_BREATH'",[old])).rows[0].trained_level,7);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_learned_skills WHERE digimon_id=$1',[baby])).rows[0].n,1);
 assert.equal((await d.query('SELECT skill_code FROM digimon_skill_slots WHERE digimon_id=$1',[baby])).rows[0].skill_code,'SPECIES_GABUMON');
 assert.equal((await d.query('SELECT count(*) n FROM digimon_learned_skills WHERE digimon_id=$1',[inactive])).rows[0].n,0);
 await d.query('DELETE FROM digimon_skill_slots WHERE digimon_id=$1',[baby]);await d.exec(migration);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_skill_slots WHERE digimon_id=$1',[baby])).rows[0].n,0);
 // V269: deterministic compensation, including a Dukemon and a shared-species fixture.
 await d.exec('CREATE TABLE evolution_lines(id bigint primary key,code text unique,active boolean);CREATE TABLE evolution_line_steps(evolution_line_id bigint,digimon_info_id bigint,step_order int)');
 await d.exec("INSERT INTO evolution_lines VALUES(1,'GUILMON_LINE_1',true),(2,'Z_SHARED',true),(3,'A_SHARED',true),(4,'0_INACTIVE',false),(5,'METAL_INACTIVE',false)");
 for(const [line,names] of [[1,['Jyarimon','Gigimon','Guilmon','Growmon','Megalo Growmon','Dukemon']],[2,['Botamon','Koromon','Gabumon']],[3,['Punimon','Tsunomon','Gabumon']],[4,['Yuramon','Gabumon']],[5,['MetalKoromon','Hagurumon']]]){
  for(const [index,name] of names.entries())await d.query('INSERT INTO evolution_line_steps SELECT $1,id,$2 FROM digimon_infos WHERE name=$3',[line,index+1,name]);
 }
 const duke='10000000-0000-0000-0000-000000000004',grow='10000000-0000-0000-0000-000000000005',metal='10000000-0000-0000-0000-000000000006';
 for(const [id,name,status] of [[duke,'Dukemon','ACTIVE'],[grow,'Growmon','HATCHED'],[metal,'Hagurumon','STORED']])await d.query('INSERT INTO digimons SELECT $1,$2,id,$3 FROM digimon_infos WHERE name=$4',[id,owner,status,name]);
 await d.query("INSERT INTO digimon_learned_skills SELECT $1,code,8 FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id WHERE i.name='Dukemon'",[duke]);
 await d.query("INSERT INTO digimon_skill_slots SELECT $1,2,code FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id WHERE i.name='Dukemon'",[duke]);
 const compensation=read(dir+'V269__backfill_existing_digimon_line_skills.sql');await d.exec(compensation);
 const learned=async id=>(await d.query('SELECT i.name FROM digimon_learned_skills l JOIN skill_definitions s ON s.code=l.skill_code JOIN digimon_infos i ON i.id=s.species_id WHERE l.digimon_id=$1 ORDER BY i.name',[id])).rows.map(x=>x.name);
 assert.deepEqual(await learned(duke),['Dukemon','Gigimon','Growmon','Guilmon','Jyarimon','Megalo Growmon']);
 assert.deepEqual(await learned(grow),['Gigimon','Growmon','Guilmon','Jyarimon']);
 assert.deepEqual(await learned(baby),['Gabumon','Punimon','Tsunomon']);
 assert.deepEqual(await learned(metal),['Hagurumon','MetalKoromon']);
 assert.deepEqual(await learned(inactive),[]);
 assert.equal((await learned(old)).length,6); // No registered line: existing repertoire is untouched.
 assert.deepEqual((await d.query('SELECT * FROM digimon_skill_slots WHERE digimon_id=$1 ORDER BY priority',[old])).rows,prior);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_skill_slots WHERE digimon_id=$1',[baby])).rows[0].n,0);
 assert.equal((await d.query('SELECT trained_level FROM digimon_learned_skills WHERE digimon_id=$1 AND skill_code=\'SPECIES_DUKEMON\'',[duke])).rows[0].trained_level,8);
 assert.deepEqual((await d.query('SELECT priority,skill_code FROM digimon_skill_slots WHERE digimon_id=$1',[duke])).rows,[{priority:2,skill_code:'SPECIES_DUKEMON'}]);
 const count=(await d.query('SELECT count(*) n FROM digimon_learned_skills')).rows[0].n;await d.exec(compensation);
 assert.equal((await d.query('SELECT count(*) n FROM digimon_learned_skills')).rows[0].n,count);
 const beforeRename=(await d.query('SELECT * FROM skill_definitions ORDER BY code')).rows;
 const learnedBefore=(await d.query('SELECT * FROM digimon_learned_skills ORDER BY digimon_id,skill_code')).rows;
 const slotsBefore=(await d.query('SELECT * FROM digimon_skill_slots ORDER BY digimon_id,priority')).rows;
 await d.exec(read(dir+'V270__admin_skill_balancing.sql'));
 await d.exec(read(dir+'V271__distinct_species_skill_names.sql'));
 const afterRename=(await d.query('SELECT * FROM skill_definitions ORDER BY code')).rows;
 assert.equal(new Set(afterRename.map(s=>s.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim())).size,310);
 for(const [index,s] of afterRename.entries()){
  const {name:oldName,...old}=beforeRename[index],{name:newName,version,...rest}=s;
  assert.deepEqual(rest,old);assert.equal(version,oldName===newName?0:1);
 }
 assert.deepEqual((await d.query('SELECT * FROM digimon_learned_skills ORDER BY digimon_id,skill_code')).rows,learnedBefore);
 assert.deepEqual((await d.query('SELECT * FROM digimon_skill_slots ORDER BY digimon_id,priority')).rows,slotsBefore);
 const docs=read('backend/src/main/resources/docs/CATALOGO-TECNICAS.md');
 for(const s of (await d.query('SELECT i.name species,s.name,s.kind,s.power,s.growth,s.cooldown FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id')).rows)assert.ok(docs.includes(`| ${s.species} | ${s.name} | ${s.kind} | ${s.power} | ${s.growth} | ${s.cooldown} |`));
 }finally{await d.close();}
});

test('DOM: explicit search waits for submit, ignores accents and clearing restores partners',async()=>{
 const dom=setup(),w=dom.window,calls=[];try{
 const second={id:baby,name:'Árvoremon',stage:'ROOKIE',level:10};
 w.apiGet=async url=>{calls.push(url);if(url==='/digimon-skills')return [{...partner,active:true},second];return {...view,digimonId:url.split('/').pop()};};
 await w.renderSkillsPage();const search=w.document.querySelector('[data-skills-search]'),select=w.document.querySelector('[data-skills-partner]');
 assert.ok(select.options[0].textContent.startsWith('Ativo · '));assert.equal(select.value,old);
 const form=w.document.querySelector('[data-skills-search-form]');
 const initialCalls=calls.length;search.value='ARV';search.dispatchEvent(new w.Event('input'));await flush();assert.equal(calls.length,initialCalls);assert.equal(select.value,old);assert.equal(select.options.length,2);
 form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(select.value,baby);assert.equal(select.options.length,1);
 assert.ok(calls.includes('/digimon-skills/'+baby));
 search.value='inexistente';w.document.querySelector('[data-skills-search-submit]').click();assert.equal(select.disabled,true);assert.ok(w.document.body.textContent.includes('Nenhum Digimon encontrado'));
 w.document.querySelector('[data-skills-search-clear]').click();assert.equal(search.value,'');await flush();assert.equal(select.value,old);assert.equal(select.disabled,false);assert.equal(select.options.length,2);
 const before=calls.length;search.value='Agumon';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(calls.length,before);
 }finally{w.close();}
});
test('DOM: next-level preview covers all effects and never promises training above cap',()=>{
 const dom=setup(),w=dom.window;try{
 const preview=(kind,extra={})=>w.renderSkillTrainingPreview({...skill,name:'<script>',kind,...extra});
 assert.ok(preview('DAMAGE').includes('110% do ATK'));
 assert.ok(preview('HEAL',{power:12,growth:2}).includes('14% do HP máximo'));
 assert.ok(preview('GUARD',{power:20,growth:3}).includes('23% nos próximos 1 ataques'));
 assert.ok(preview('BREAK',{power:115,growth:8}).includes('123% do ATK'));
 assert.ok(preview('BREAK',{power:115,growth:8}).includes('22% para os próximos'));
 assert.ok(preview('HEAL',{power:60,growth:10}).includes('60% do HP máximo'));
 assert.ok(preview('GUARD',{power:60,growth:10}).includes('60% nos próximos'));
 assert.ok(preview('DAMAGE',{trainedLevel:3,cap:3,nextCost:0}).includes('limite atual atingido'));
 assert.ok(preview('DAMAGE').includes('1.000 Bits'));assert.ok(preview('DAMAGE').includes('permanece 2 turno'));
 }finally{w.close();}
});
test('DOM: equipped summary shows saved priorities, empty positions and updates after saving',async()=>{
 const dom=setup(),w=dom.window;try{
 const guard={...skill,code:'GUARD',name:'Guarda <img>',kind:'GUARD',priority:null,power:20,growth:3};
 w.apiGet=async url=>url==='/digimon-skills'?[partner]:{...view,skills:[skill,guard]};
 w.apiPut=async(url,body)=>({...view,skills:[{...skill,priority:null},{...guard,priority:1}]});
 await w.renderSkillsPage();let summary=w.document.querySelector('.skills-equipped');
 assert.equal(summary.querySelectorAll('li').length,4);assert.equal(summary.querySelectorAll('.skills-equipped-empty').length,3);
 assert.ok(summary.textContent.includes('1ª · Fogo'));assert.ok(summary.textContent.includes('100% do ATK'));
 w.document.querySelector('[data-skills-slot="0"]').value='GUARD';
 assert.ok(summary.textContent.includes('1ª · Fogo'));
 w.document.querySelector('[data-skills-equip]').click();await flush();summary=w.document.querySelector('.skills-equipped');
 assert.ok(summary.textContent.includes('1ª · Guarda'));assert.ok(summary.textContent.includes('20% nos próximos'));
 assert.equal(summary.querySelector('img'),null);
 assert.ok(w.renderEquippedSkills([]).includes('Técnicas equipadas · 0/4'));
 }finally{w.close();}
});
