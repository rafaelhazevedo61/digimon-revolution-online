const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),source=read('backend/src/main/java/com/dro/modules/vippacks/VipOrderRepository.java');
const sql=raw=>{let i=0;return raw.replace(/\?/g,()=>'$'+(++i));};
function method(name){return source.slice(source.indexOf(' '+name+'(')).split(/\n public /)[0];}
function query(name){const body=method(name),m=body.match(/db\.(?:query|queryForObject|update)\((?:"""([\s\S]*?)"""|"([^"\n]+)")/);assert.ok(m,name);return sql(m[1]||m[2]);}
test('real schema and order queries preserve snapshots, ownership, uniqueness, states and atomic rollback',async()=>{
 const db=new PGlite();try{
 const dir=path.join(root,'backend/src/main/resources/db/migration');for(const file of fs.readdirSync(dir).filter(f=>/^V\d+__.*\.sql$/.test(f)).sort((a,b)=>+a.match(/^V(\d+)/)[1]-+b.match(/^V(\d+)/)[1]))await db.exec(fs.readFileSync(path.join(dir,file),'utf8'));
 const player='00000000-0000-0000-0000-000000000001',other='00000000-0000-0000-0000-000000000002',id='10000000-0000-0000-0000-000000000001',id2='10000000-0000-0000-0000-000000000002',request='20000000-0000-0000-0000-000000000001',request2='20000000-0000-0000-0000-000000000002';
 for(const [uuid,name]of [[player,'Trainer'],[other,'Other']])await db.query("INSERT INTO players(id,username,email,password,created_at) VALUES($1,$2,$3,'hash',CURRENT_TIMESTAMP)",[uuid,name,name+'@example.test']);
 assert.equal((await db.query("SELECT COUNT(*)::int AS n FROM vip_chest_packs WHERE orders_enabled")).rows[0].n,0);
 await assert.rejects(db.exec("UPDATE vip_chest_packs SET orders_enabled=true WHERE code='VIP_PACK_MEGA'"),/check/);
 await db.exec("UPDATE vip_chest_packs SET orders_enabled=true,qr_image_url='https://game.test/real.png',purchase_limit=2 WHERE code='VIP_PACK_MEGA'");
 const offer=(await db.query(query('offer'),['VIP_PACK_MEGA'])).rows[0];assert.equal(offer.price_in_cents,990);assert.equal(offer.quantity,100);assert.ok(offer.item_code);
 const args=[id,player,request,offer.code,offer.chest_code,offer.item_code,offer.chest_name,offer.quantity,offer.price_in_cents,offer.qr_image_url];await db.query(query('insert'),args);
 assert.equal((await db.query(query('lock'),[id,other])).rows.length,0);
 assert.equal((await db.query(query('previous'),[other,request])).rows.length,0);
 assert.equal((await db.query(query('previous'),[player,request])).rows[0].id,id);
 await assert.rejects(db.query(query('insert'),[id2,player,request2,...args.slice(3)]),/unique/);
 await db.exec("UPDATE vip_chest_packs SET quantity=50,price_in_cents=1990,qr_image_url='https://game.test/changed.png' WHERE code='VIP_PACK_MEGA'");
 let saved=(await db.query(query('lockAdmin'),[id])).rows[0];assert.equal(saved.quantity,100);assert.equal(saved.price_in_cents,990);assert.equal(saved.qr_image_url,'https://game.test/real.png');
 assert.equal((await db.query(query('reserved'),[player,offer.code])).rows[0].count,1);
 assert.equal((await db.query(query('submit'),[id])).affectedRows,1);assert.equal((await db.query(query('submit'),[id])).affectedRows,0);
 saved=(await db.query(query('lockAdmin'),[id])).rows[0];assert.equal(saved.status,'UNDER_REVIEW');assert.ok(saved.submitted_at);
 const item=(await db.query('SELECT id FROM item_definitions WHERE code=$1',[offer.item_code])).rows[0];
 await db.exec('BEGIN');await db.query("INSERT INTO inventory_items(id,player_id,item_type,item_definition_id,quantity) VALUES($1,$2,'LOOT_CHEST',$3,100)",[request2,player,item.id]);await db.query(query('delivered'),[other,'TXID-1',id]);await db.exec('ROLLBACK');
 assert.equal((await db.query(query('lockAdmin'),[id])).rows[0].status,'UNDER_REVIEW');assert.equal((await db.query('SELECT * FROM inventory_items WHERE player_id=$1',[player])).rows.length,0);
 await db.exec('BEGIN');await db.query("INSERT INTO inventory_items(id,player_id,item_type,item_definition_id,quantity) VALUES($1,$2,'LOOT_CHEST',$3,100)",[request2,player,item.id]);assert.equal((await db.query(query('delivered'),[other,'TXID-1',id])).affectedRows,1);await db.exec('COMMIT');
 assert.equal((await db.query(query('delivered'),[other,'TXID-1',id])).affectedRows,0);assert.equal((await db.query(query('cancel'),['Should not cancel',other,id])).affectedRows,0);
 assert.equal((await db.query('SELECT quantity FROM inventory_items WHERE player_id=$1',[player])).rows[0].quantity,100);
 assert.equal((await db.query(query('reserved'),[player,offer.code])).rows[0].count,1);
 await db.query(query('insert'),[id2,player,request2,...args.slice(3)]);assert.equal((await db.query(query('open'),[player])).rows[0].count,1);assert.equal((await db.query(query('reserved'),[player,offer.code])).rows[0].count,2);
 await db.query(query('submit'),[id2]);await assert.rejects(db.query(query('delivered'),[other,'TXID-1',id2]),/unique/);assert.equal((await db.query(query('lockAdmin'),[id2])).rows[0].status,'UNDER_REVIEW');await db.query(query('cancel'),['Pagamento não localizado',other,id2]);assert.equal((await db.query(query('reserved'),[player,offer.code])).rows[0].count,1);
 assert.equal((await db.query(query('list'),[player,0])).rows.length,2);assert.equal((await db.query(query('list'),[other,0])).rows.length,0);
 const adminRows=(await db.query(query('adminList'),['DELIVERED','DELIVERED',0])).rows;assert.equal(adminRows.length,1);assert.equal(adminRows[0].username,'Trainer');
 await assert.rejects(db.exec("UPDATE vip_pack_orders SET delivered_at=NULL WHERE status='DELIVERED'"),/check/);
 await db.query("INSERT INTO player_activity_history(player_id,source_event_id,activity_type,title,summary,details) VALUES($1,'vip-order-delivered:test','VIP_SHOP','Pack recebido','100 baús','[]')",[player]);
 }finally{await db.close();}
});
