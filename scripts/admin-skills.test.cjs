// NODE_PATH=/tmp/dro-skills-tests/node_modules node --test scripts/admin-skills.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom'),root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const src=read('backend/src/main/java/com/dro/modules/skills/infra/AdminSkillRepository.java'),blocks=[...src.matchAll(/"""([\s\S]*?)"""/g)].map(m=>m[1]);
const sql=q=>{let i=0;return q.replace(/\?/g,()=>'$'+(++i));};
const def={code:'FIRE',species:'Agumon',stage:'ROOKIE',kind:'DAMAGE',name:'Fogo <img>',power:140,growth:10,cooldown:2,duration:1,version:0};
test('SQL: real migration, literal search, locking, versioned history and rollback preserve player data',async()=>{
 const d=new PGlite();try{
 await d.exec("CREATE TABLE players(id uuid primary key,username text);CREATE TABLE digimon_infos(id bigint primary key,name text,stage text);CREATE TABLE skill_definitions(code varchar(80) primary key,species_id bigint,name text,kind text,power int,growth int,cooldown int,duration int);CREATE TABLE digimon_learned_skills(skill_code text,trained_level int);CREATE TABLE digimon_skill_slots(skill_code text,priority int);CREATE TABLE arena_skill_results(result jsonb)");
 await d.exec("INSERT INTO digimon_infos VALUES(1,'Agumon','ROOKIE');INSERT INTO skill_definitions VALUES('FIRE',1,'Fogo','DAMAGE',140,10,2,1);INSERT INTO digimon_learned_skills VALUES('FIRE',7);INSERT INTO digimon_skill_slots VALUES('FIRE',3);INSERT INTO arena_skill_results VALUES('{\"name\":\"Fogo antigo\"}')");
 await d.exec(read('backend/src/main/resources/db/migration/V270__admin_skill_balancing.sql'));
 const actor='00000000-0000-0000-0000-000000000001';await d.query('INSERT INTO players VALUES($1,\'Admin\')',[actor]);
 assert.equal((await d.query(sql(blocks[0]),['agumon','agumon','',''])).rows.length,1);
 assert.equal((await d.query(sql(blocks[0]),['%','%','',''])).rows.length,0);
 assert.equal((await d.query(sql(blocks[0]),['','','HEAL','HEAL'])).rows.length,0);
 const update=src.match(/jdbc.update\("(UPDATE skill_definitions[^\"]+)"/)[1],history=src.match(/jdbc.update\("(INSERT INTO skill_definition_changes[^\"]+)"/)[1];
 const after={...def,name:'Novo fogo',power:150,version:1};
 await d.exec('BEGIN');assert.equal((await d.query(sql(blocks[1]),['FIRE'])).rows[0].version,0);
 await d.query(sql(update),[after.name,150,10,2,1,1,'FIRE']);await d.query(sql(history),['FIRE',actor,1,JSON.stringify(def),JSON.stringify(after)]);await d.exec('COMMIT');
 const rows=(await d.query(sql(blocks[2]),['FIRE'])).rows;assert.equal(rows[0].before_values.name,def.name);assert.equal(rows[0].after_values.power,150);assert.equal(rows[0].actor_name,'Admin');
 await assert.rejects(d.query(sql(history),['FIRE',actor,1,'{}','{}']),/unique/);
 await d.exec('BEGIN');await d.query(sql(update),['Rollback',200,10,2,1,2,'FIRE']);await d.query(sql(history),['FIRE',actor,2,'{}','{}']);await d.exec('ROLLBACK');
 assert.equal((await d.query('SELECT version,name FROM skill_definitions')).rows[0].version,1);assert.equal((await d.query('SELECT count(*) n FROM skill_definition_changes')).rows[0].n,1);
 assert.equal((await d.query('SELECT trained_level FROM digimon_learned_skills')).rows[0].trained_level,7);assert.equal((await d.query('SELECT priority FROM digimon_skill_slots')).rows[0].priority,3);assert.equal((await d.query('SELECT result FROM arena_skill_results')).rows[0].result.name,'Fogo antigo');
 await d.query('DELETE FROM players WHERE id=$1',[actor]);assert.equal((await d.query(sql(blocks[2]),['FIRE'])).rows[0].actor_id,actor);
 }finally{await d.close();}
});
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.setPageHeader=()=>{};w.eval(read('admin-frontend/assets/js/escape.js'));w.eval(read('admin-frontend/assets/js/skills.js'));return dom;}
const flush=()=>new Promise(r=>setTimeout(r,5));
test('DOM: explicit filters, unsaved previews, version payload and refreshed history after save',async()=>{
 const dom=setup(),w=dom.window;try{
 let gets=[],puts=[];w.apiGet=async(url,params)=>{gets.push({url,params});return url.endsWith('/history')?[]:[def]};
 w.apiPut=async(url,body)=>{puts.push({url,body});return {...def,...body,version:1}};
 await w.renderAdminSkillsPage();assert.equal(w.document.querySelector('img'),null);
 const search=w.document.querySelector('[data-skill-search]'),edit=w.document.querySelector('[data-skill-edit]');
 search.elements.namedItem('q').value='Greymon';search.dispatchEvent(new w.Event('input'));assert.equal(gets.filter(g=>g.url==='/admin/skills').length,1);
 const power=edit.elements.namedItem('power');power.value='150';edit.dispatchEvent(new w.Event('input'));assert.ok(w.document.querySelector('[data-skill-preview]').textContent.includes('240% do ATK'));assert.equal(puts.length,0);
 edit.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(puts.length,1);assert.equal(puts[0].body.expectedVersion,0);assert.equal(puts[0].body.power,150);assert.equal(w.document.querySelector('img'),null);assert.ok(w.document.body.textContent.includes('Versão 1'));
 search.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(gets.filter(g=>g.url==='/admin/skills').at(-1).params.q,'Greymon');
 }finally{w.close();}
});
test('DOM: cap-aware previews, audit diff escaping and save conflicts keep draft values',async()=>{
 const dom=setup(),w=dom.window;try{
 assert.ok(w.adminSkillPreview({...def,kind:'GUARD',power:50,growth:10}).includes('60% de redução'));assert.ok(w.adminSkillPreview({...def,kind:'HEAL',power:50,growth:10}).includes('60% do HP'));assert.ok(w.adminSkillPreview({...def,kind:'BREAK'}).includes('38% de redução de DEF'));
 w.apiGet=async url=>url.endsWith('/history')?[{actorName:'<img>',actorId:'id',createdAt:'2026-12-05T12:00:00Z',before:def,after:{...def,power:150,version:1}}]:[def];w.apiPut=async()=>{throw Error('Conflito de versão')};
 await w.renderAdminSkillsPage();await flush();assert.equal(w.document.querySelector('img'),null);assert.ok(w.document.body.textContent.includes('140 → 150'));
 const edit=w.document.querySelector('[data-skill-edit]');edit.elements.namedItem('power').value='170';edit.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.equal(edit.elements.namedItem('power').value,'170');assert.ok(w.document.body.textContent.includes('Conflito de versão'));
 }finally{w.close();}
});
test('late catalog response never overwrites another page',async()=>{
 const dom=setup(),w=dom.window;try{let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const pending=w.renderAdminSkillsPage();w.document.getElementById('app').textContent='Outra página';resolve([def]);await pending;assert.equal(w.document.body.textContent,'Outra página');}finally{w.close();}
});

test('SQL: naming migration preserves customized names, trained levels and recorded battle snapshots',async()=>{
 const d=new PGlite();try{
 await d.exec("CREATE TABLE skill_definitions(code varchar(80) primary key,name text,power int,growth int,cooldown int,duration int);INSERT INTO skill_definitions VALUES('SPECIES_SUNFLOWMON','Impacto de Seiva · Sunflowmon',150,10,2,1),('SPECIES_CANDMON','Minha chama favorita',120,8,1,1);CREATE TABLE digimon_learned_skills(skill_code text,trained_level int);INSERT INTO digimon_learned_skills VALUES('SPECIES_SUNFLOWMON',7);CREATE TABLE arena_skill_results(result jsonb);INSERT INTO arena_skill_results VALUES('{\"technique\":\"Impacto de Seiva · Sunflowmon\"}')");
 await d.exec(read('backend/src/main/resources/db/migration/V270__admin_skill_balancing.sql'));
 await d.exec("UPDATE skill_definitions SET version=7 WHERE code='SPECIES_CANDMON'");
 const migration=read('backend/src/main/resources/db/migration/V271__distinct_species_skill_names.sql');await d.exec(migration);
 const rows=(await d.query('SELECT * FROM skill_definitions ORDER BY code')).rows;
 assert.equal(rows[0].name,'Minha chama favorita');assert.equal(rows[0].version,7);
 assert.equal(rows[1].name,'Facho de Fotossíntese');assert.equal(rows[1].version,1);assert.equal(rows[1].power,150);assert.equal(rows[1].cooldown,2);
 assert.equal((await d.query('SELECT trained_level FROM digimon_learned_skills')).rows[0].trained_level,7);
 assert.equal((await d.query('SELECT result FROM arena_skill_results')).rows[0].result.technique,'Impacto de Seiva · Sunflowmon');
 await d.exec(migration);assert.deepEqual((await d.query('SELECT * FROM skill_definitions ORDER BY code')).rows,rows);
 assert.equal((await d.query('SELECT count(*) n FROM skill_definition_changes')).rows[0].n,0);
 }finally{await d.close();}
});
