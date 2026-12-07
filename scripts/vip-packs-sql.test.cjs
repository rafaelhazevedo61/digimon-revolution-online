const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
test('catalog migration seeds six single-chest packs; real queries filter visibility and protect concurrent edits',async()=>{
 const db=new PGlite();try{
 const dir=path.join(root,'backend/src/main/resources/db/migration');for(const file of fs.readdirSync(dir).filter(f=>/^V\d+__.*\.sql$/.test(f)).sort((a,b)=>+a.match(/^V(\d+)/)[1]-+b.match(/^V(\d+)/)[1]))await db.exec(fs.readFileSync(path.join(dir,file),'utf8'));
 const source=fs.readFileSync(path.join(root,'backend/src/main/java/com/dro/modules/vippacks/VipPackRepository.java'),'utf8');const sql=source.match(/db.query\("""([\s\S]*?)"""/)[1].replace('?','$1');
 let rows=(await db.query(sql,[true])).rows;assert.equal(rows.length,6);assert.ok(rows.every(r=>r.quantity===100&&r.price_in_cents===990&&r.purchase_limit===null));assert.deepEqual(rows.map(r=>r.chest_code),['CHEST_DIGITAMA_RANDOM','CHEST_INCUBATOR','CHEST_FRAGMENT_ROOKIE','CHEST_FRAGMENT_CHAMPION','CHEST_FRAGMENT_ULTIMATE','CHEST_FRAGMENT_MEGA']);
 await db.exec("UPDATE vip_chest_packs SET active=false WHERE code='VIP_PACK_DIGITAMA'");assert.equal((await db.query(sql,[true])).rows.length,5);assert.equal((await db.query(sql,[false])).rows.length,6);
 await db.exec("UPDATE chest_definitions SET active=false WHERE code='CHEST_INCUBATOR'");assert.equal((await db.query(sql,[true])).rows.length,4);
 const raw=source.match(/db.update\("(UPDATE vip_chest_packs[^"\n]+)"/)[1];let n=0;const update=raw.replace(/\?/g,()=>'$'+(++n));const args=['CHEST_FRAGMENT_ROOKIE',100,2490,1,true,30,false,null,'VIP_PACK_ROOKIE',1];assert.equal((await db.query(update,args)).affectedRows,1);assert.equal((await db.query(update,args)).affectedRows,0);
 await assert.rejects(db.exec("UPDATE vip_chest_packs SET quantity=0 WHERE code='VIP_PACK_ROOKIE'"),/check/);await assert.rejects(db.exec("UPDATE vip_chest_packs SET price_in_cents=0 WHERE code='VIP_PACK_ROOKIE'"),/check/);await assert.rejects(db.exec("UPDATE vip_chest_packs SET chest_code='UNKNOWN_CHEST' WHERE code='VIP_PACK_ROOKIE'"),/foreign key/);
 }finally{await db.close();}
});
