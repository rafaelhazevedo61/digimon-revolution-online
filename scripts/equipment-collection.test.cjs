// npm install --prefix /tmp/dro-equipment-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-equipment-tests/node_modules node --test scripts/equipment-collection.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM}=require('jsdom'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002';
const old='10000000-0000-0000-0000-000000000001',fresh='10000000-0000-0000-0000-000000000002',untouched='10000000-0000-0000-0000-000000000003';
const sqlSource=read('backend/src/main/java/com/dro/modules/equipmentcollection/infra/EquipmentCollectionRepository.java');
const summary=sqlSource.match(/"""([\s\S]*?)"""/)[1].replace('?', '$1');
test('SQL: only new acquisitions and tier forges register; records survive consumption and owner changes',async()=>{
 const db=new PGlite();try{
 await db.exec("CREATE TABLE players(id uuid primary key); CREATE TABLE inventory_equipments(id uuid primary key,player_id uuid,set_code varchar(30),slot varchar(20),rarity varchar(20),tier int,refinement_level int default 0,ascension_level int default 0,equipped boolean default false,availability text default 'AVAILABLE'); CREATE TABLE equipment_templates(id bigserial primary key,name text,set_code varchar(30),slot varchar(20),tier int,active boolean default true);");
 await db.query('INSERT INTO players VALUES($1),($2)',[a,b]);
 await db.query("INSERT INTO inventory_equipments(id,player_id,set_code,slot,rarity,tier) VALUES($1,$2,'BERSERKER','WEAPON','COMMON',1),($3,$2,'BERSERKER','ARMOR','COMMON',1)",[old,a,untouched]);
 await db.exec("INSERT INTO equipment_templates(name,set_code,slot,tier) VALUES('Garra T1','BERSERKER','WEAPON',1),('Garra T2','BERSERKER','WEAPON',2),('Armadura T1','BERSERKER','ARMOR',1),('Núcleo T1','BERSERKER','ACCESSORY',1);");
 await db.exec(read('backend/src/main/resources/db/migration/V261__equipment_collection.sql'));
 assert.equal((await db.query('SELECT * FROM player_equipment_collection')).rows.length,0,'no backfill');
 await db.query('UPDATE inventory_equipments SET equipped=true,refinement_level=9,ascension_level=2 WHERE id=$1',[old]);
 await db.query("UPDATE inventory_equipments SET availability='AUCTION_ESCROW' WHERE id=$1",[untouched]);
 await db.query("UPDATE inventory_equipments SET availability='AVAILABLE' WHERE id=$1",[untouched]);
 assert.equal((await db.query('SELECT * FROM player_equipment_collection')).rows.length,0,'old refinement/equipping/escrow do not count');
 await db.query("INSERT INTO inventory_equipments(id,player_id,set_code,slot,rarity,tier) VALUES($1,$2,'BERSERKER','WEAPON','RARE',1)",[fresh,a]);
 await db.query('UPDATE inventory_equipments SET refinement_level=8,ascension_level=1 WHERE id=$1',[fresh]);
 await db.query('UPDATE inventory_equipments SET refinement_level=2 WHERE id=$1',[fresh]);
 let rare=(await db.query("SELECT * FROM player_equipment_collection WHERE rarity='RARE'")).rows[0];
 assert.equal(rare.max_refinement,8);assert.equal(rare.max_ascension,1);
 await db.query('UPDATE inventory_equipments SET tier=2,refinement_level=0,ascension_level=0 WHERE id=$1',[old]);
 const common=(await db.query("SELECT * FROM player_equipment_collection WHERE rarity='COMMON'")).rows[0];
 assert.equal(common.max_tier,2);assert.equal(common.max_refinement,0,'no historical +9 imported by forge');
 let album=(await db.query(summary,[a])).rows;
 assert.equal(album.length,3);assert.equal(album.filter(x=>x.first_seen_at).length,1,'tiers and rarities share a model');
 assert.equal(album.find(x=>x.slot==='WEAPON').name,'Garra');
 assert.equal(album.find(x=>x.slot==='WEAPON').rarities,'COMMON,RARE');
 await db.query('UPDATE inventory_equipments SET player_id=$1 WHERE id=$2',[b,old]);
 assert.equal((await db.query(summary,[b])).rows.filter(x=>x.first_seen_at).length,1,'buyer records acquisition');
 await db.query('DELETE FROM inventory_equipments WHERE id IN($1,$2)',[fresh,old]);
 assert.equal((await db.query("SELECT * FROM player_equipment_collection WHERE player_id=$1",[a])).rows.length,2,'seller records persist');
 await db.exec('BEGIN');
 await db.query("INSERT INTO inventory_equipments(id,player_id,set_code,slot,rarity,tier) VALUES($1,$2,'BERSERKER','ACCESSORY','EPIC',1)",[fresh,a]);
 await db.exec('ROLLBACK');
 assert.equal((await db.query("SELECT * FROM player_equipment_collection WHERE slot='ACCESSORY'")).rows.length,0,'transaction rollback includes discovery');
 await db.query("UPDATE inventory_equipments SET player_id=$1 WHERE id=$2",[b,untouched]);
 assert.equal((await db.query(summary,[b])).rows.filter(x=>x.first_seen_at).length,2,'old piece newly acquired after migration counts for new owner');
 await db.exec("UPDATE equipment_templates SET active=false WHERE slot='WEAPON'");
 assert.equal((await db.query(summary,[a])).rows.find(x=>x.slot==='WEAPON').rarities,'COMMON,RARE','inactive models remain recorded');
 }finally{await db.close();}
});
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;
 w.showBottomNav=()=>{};w.escapeHtml=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.escapeAttr=w.escapeHtml;
 w.eval(read('game-frontend/assets/js/equipment-collection.js'));return dom;}
const model={setCode:'BERSERKER',slot:'WEAPON',name:'Garra <img src=x>',discovered:true,rarities:['RARE'],maxTier:3,maxRefinement:8,maxAscension:1};
const data={discoveredModels:1,totalModels:2,rarityRecords:1,completedSets:0,sets:[{setCode:'BERSERKER',discovered:1,total:2,complete:false}],models:[model,{...model,slot:'ARMOR',discovered:false,rarities:[]}]};
test('DOM: filters combine, unknown models stay hidden and names are escaped',async()=>{
 const d=setup(),w=d.window;try{w.apiGet=async()=>data;await w.renderEquipmentCollectionPage();
 assert.equal(w.document.querySelectorAll('.equipment-album-card').length,2);assert.equal(w.document.querySelector('img'),null);
 assert.ok(w.document.body.textContent.includes('Armadura desconhecido(a)'));
 const rarity=w.document.querySelector('[data-album-rarity]');rarity.value='RARE';rarity.dispatchEvent(new w.Event('change'));
 assert.equal(w.document.querySelectorAll('.equipment-album-card').length,1);
 const state=w.document.querySelector('[data-album-state]');state.value='missing';state.dispatchEvent(new w.Event('change'));
 assert.equal(w.document.querySelectorAll('.equipment-album-card').length,0);
 assert.ok(w.document.body.textContent.includes('Nenhum equipamento corresponde'));
 }finally{w.close();}
});
test('DOM: failure offers retry and late responses do not replace another page',async()=>{
 const d=setup(),w=d.window;try{
 w.apiGet=async()=>{throw Error('offline')};await w.renderEquipmentCollectionPage();assert.ok(w.document.querySelector('[data-album-retry]'));
 let finish;w.apiGet=()=>new Promise(r=>finish=r);const pending=w.renderEquipmentCollectionPage();
 w.document.getElementById('app').innerHTML='<p>Outra tela</p>';finish(data);await pending;assert.equal(w.document.body.textContent,'Outra tela');
 }finally{w.close();}
});
test('DOM: newest request wins and empty catalog renders without failure',async()=>{
 const d=setup(),w=d.window;try{
 const resolves=[];w.apiGet=()=>new Promise(r=>resolves.push(r));const first=w.renderEquipmentCollectionPage(),second=w.renderEquipmentCollectionPage();
 resolves[1]({...data,models:[],sets:[],totalModels:0,discoveredModels:0,rarityRecords:0});await second;resolves[0](data);await first;
 assert.equal(w.document.querySelectorAll('.equipment-album-card').length,0);assert.ok(w.document.querySelector('[data-album-refresh]'));
 }finally{w.close();}
});
