const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
test('V275 preserves old claims, enforces complete snapshots and rolls failed claims back',async()=>{
 const db=new PGlite();try{
 await db.exec(fs.readFileSync(path.join(root,'backend/src/main/resources/db/migration/V158__add_activity_calendar.sql'),'utf8'));
 const player='00000000-0000-0000-0000-000000000001',old='00000000-0000-0000-0000-000000000002',fresh='00000000-0000-0000-0000-000000000003';
 await db.query("INSERT INTO activity_calendar_daily(id,player_id,activity_date,year_month,points,goal_reached_at,reward_claimed_at,created_at,updated_at) VALUES($1,$2,'2026-12-06','2026-12',10,NOW(),NOW(),NOW(),NOW()),($3,$2,'2026-12-07','2026-12',10,NOW(),NULL,NOW(),NOW())",[old,player,fresh]);
 await db.exec(fs.readFileSync(path.join(root,'backend/src/main/resources/db/migration/V275__daily_calendar_reward_choice.sql'),'utf8'));
 const legacy=(await db.query('SELECT * FROM activity_calendar_daily WHERE id=$1',[old])).rows[0];assert.ok(legacy.reward_claimed_at);assert.equal(legacy.reward_option_code,null);
 await assert.rejects(db.query("UPDATE activity_calendar_daily SET reward_option_code='ENERGY' WHERE id=$1",[fresh]),/check/);
 await assert.rejects(db.query("UPDATE activity_calendar_daily SET reward_option_code='ENERGY',reward_item_code='ENERGY_CELL',reward_item_name='Cell',reward_quantity=3 WHERE id=$1",[fresh]),/check/);
 await db.exec('CREATE TABLE test_inventory(quantity int CHECK(quantity<=2));INSERT INTO test_inventory VALUES(0)');
 await db.exec('BEGIN');await db.query("UPDATE activity_calendar_daily SET reward_option_code='ENERGY',reward_item_code='ENERGY_CELL',reward_item_name='Cell',reward_quantity=3,reward_claimed_at=NOW() WHERE id=$1",[fresh]);
 await assert.rejects(db.exec('UPDATE test_inventory SET quantity=3'),/check/);await db.exec('ROLLBACK');assert.equal((await db.query('SELECT reward_claimed_at FROM activity_calendar_daily WHERE id=$1',[fresh])).rows[0].reward_claimed_at,null);
 }finally{await db.close();}
});
