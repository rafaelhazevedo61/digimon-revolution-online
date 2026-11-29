// npm install --prefix /tmp/dro-equipment-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-equipment-tests/node_modules node --test scripts/equipment-achievements.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const mig='backend/src/main/resources/db/migration/';
const metricJava=read('backend/src/main/java/com/dro/modules/achievement/infra/EquipmentCollectionAchievementMetrics.java');
const metricsSql=metricJava.match(/"""([\s\S]*?)"""/)[1].replace('?', '$1');
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002';
const old='10000000-0000-0000-0000-000000000001',fresh='10000000-0000-0000-0000-000000000002';
test('equipment achievement migration, frozen goals, durable metrics and scheduled queue',async()=>{
 const d=new PGlite();try{
 await d.exec("CREATE TABLE players(id uuid primary key); CREATE TABLE item_definitions(code varchar(100) primary key); CREATE TABLE equipment_templates(id bigserial primary key,name text,slot text,rarity text,bonus_hp int,bonus_attack int,bonus_defense int,set_code varchar(30),tier int,active boolean); CREATE TABLE inventory_equipments(id uuid primary key,player_id uuid,set_code varchar(30),slot text,rarity text,tier int,refinement_level int default 0,ascension_level int default 0,equipped boolean default false);");
 await d.query('INSERT INTO players VALUES($1),($2)',[a,b]);
 for(const code of ['ENERGY_CELL','XP_DISC_3','VIP_ENERGY_CHARGE','RARITY_PRESERVATION','RARITY_REROLL','ASCENSION_CORE','VIP_DAY_PASS'])await d.query('INSERT INTO item_definitions VALUES($1)',[code]);
 await d.exec(read(mig+'V60__seed_equipment_sets.sql'));await d.exec(read(mig+'V219__seed_additional_equipment_sets.sql'));
 await d.query("INSERT INTO inventory_equipments(id,player_id,set_code,slot,rarity,tier) VALUES($1,$2,'BERSERKER','WEAPON','LEGENDARY',10)",[old,a]);
 const base=read(mig+'V250__achievement_prototype_and_vip_pass.sql');await d.exec(base.slice(0,base.indexOf('CREATE TABLE player_achievements')));
 await d.exec("ALTER TABLE achievement_definitions ADD COLUMN trainer_points integer not null default 25 CHECK(trainer_points IN(25,50,100));");
 const queue=read(mig+'V252__scheduled_achievement_processing.sql');await d.exec(queue.slice(0,queue.indexOf('CREATE TRIGGER achievement_queue_birth')));
 await d.exec(queue.slice(queue.indexOf('CREATE FUNCTION achievement_queue_catalog_change'),queue.indexOf('-- Carga inicial única')));
 await d.exec(read(mig+'V261__equipment_collection.sql'));await d.exec(read(mig+'V262__equipment_collection_achievements.sql'));
 assert.equal((await d.query('SELECT count(*) AS n FROM achievement_pending_players')).rows[0].n,2,'catalog migration schedules existing accounts once');
 const defs=(await d.query('SELECT * FROM achievement_definitions')).rows;assert.equal(defs.length,24);assert.equal(defs.find(x=>x.code==='EQ_ALBUM_ALL_MODELS').target,27);assert.equal(defs.find(x=>x.code==='EQ_ALBUM_ALL_SETS').target,9);assert.equal(defs.find(x=>x.code==='EQ_ALBUM_ALL_WEAPONS').target,9);
 const metrics=async id=>(await d.query(metricsSql,[id])).rows[0];assert.equal((await metrics(a)).equip_col_models,0,'no inventory backfill');
 await d.query('UPDATE inventory_equipments SET refinement_level=10,ascension_level=3 WHERE id=$1',[old]);assert.equal((await metrics(a)).equip_col_refinement,0,'old pieces never satisfy album goals');
 await d.exec('DELETE FROM achievement_pending_players');
 await d.query("INSERT INTO inventory_equipments(id,player_id,set_code,slot,rarity,tier) VALUES($1,$2,'BERSERKER','WEAPON','RARE',1)",[fresh,a]);
 assert.equal((await d.query('SELECT * FROM achievement_pending_players')).rows.length,1,'new discovery queues account');assert.equal((await metrics(a)).equip_col_models,1);assert.equal((await metrics(b)).equip_col_models,0);
 await d.query('UPDATE inventory_equipments SET tier=10,refinement_level=10,ascension_level=3 WHERE id=$1',[fresh]);
 for(const rarity of ['COMMON','EPIC','LEGENDARY'])await d.query("INSERT INTO player_equipment_collection(player_id,set_code,slot,rarity,max_tier,max_refinement,max_ascension) VALUES($1,'BERSERKER','WEAPON',$2,1,0,0)",[a,rarity]);
 for(const slot of ['ARMOR','ACCESSORY'])await d.query("INSERT INTO player_equipment_collection(player_id,set_code,slot,rarity,max_tier,max_refinement,max_ascension) VALUES($1,'BERSERKER',$2,'COMMON',1,0,0)",[a,slot]);
 let m=await metrics(a);assert.equal(m.equip_col_models,3);assert.equal(m.equip_col_mastered,1);assert.equal(m.equip_col_legendary,1);assert.equal(m.equip_col_sets,1);assert.equal(m.equip_col_tier,10);assert.equal(m.equip_col_refinement,10);assert.equal(m.equip_col_ascension,3);
 await d.query('DELETE FROM inventory_equipments WHERE id=$1',[fresh]);assert.deepEqual(await metrics(a),m,'consumption preserves all goals');
 await d.exec("INSERT INTO equipment_templates(name,set_code,slot,tier,active) VALUES('Novo T1','NEW_SET','WEAPON',1,true); UPDATE equipment_templates SET active=false WHERE set_code='BERSERKER';");
 assert.equal((await d.query('SELECT count(*) AS n FROM achievement_equipment_models')).rows[0].n,27);assert.equal((await d.query("SELECT target FROM achievement_definitions WHERE code='EQ_ALBUM_ALL_MODELS'")).rows[0].target,27);
 await d.query("INSERT INTO player_equipment_collection(player_id,set_code,slot,rarity,max_tier,max_refinement,max_ascension) VALUES($1,'NEW_SET','WEAPON','COMMON',1,0,0)",[a]);m=await metrics(a);assert.equal(m.equip_col_models,4);assert.equal(m.equip_col_catalog,3,'future models cannot replace frozen missing models');
 assert.equal((await d.query('SELECT count(*) AS n FROM achievement_pending_players WHERE player_id=$1',[b])).rows[0].n,0);
 }finally{await d.close();}
});
