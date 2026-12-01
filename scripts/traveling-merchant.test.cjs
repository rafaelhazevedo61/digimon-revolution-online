// npm install --prefix /tmp/dro-merchant-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-merchant-tests/node_modules node --test scripts/traveling-merchant.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const source=read('backend/src/main/java/com/dro/modules/merchant/infra/MerchantRepository.java');
const blocks=[...source.matchAll(/"""([\s\S]*?)"""/g)].map(m=>m[1]);
const sql=q=>{let n=0;return q.replace(/\?/g,()=>'$'+(++n));};
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002',req='10000000-0000-0000-0000-000000000001';
test('SQL: migration, catalog, snapshots, account stock, stable request identity and atomic rollback',async()=>{
 const d=new PGlite();try{
 await d.exec('CREATE TABLE players(id uuid primary key,bits int);CREATE TABLE item_definitions(code varchar(80) primary key,name varchar(120),description text,rarity varchar(20));CREATE TABLE digimons(player_id uuid,stage text,status text);');
 await d.query('INSERT INTO players VALUES($1,100000),($2,100000)',[a,b]);
 const migration=read('backend/src/main/resources/db/migration/V266__traveling_merchant.sql');
 const codes=[...migration.matchAll(/^\('([^']+)'/gm)].map(m=>m[1]);assert.equal(codes.length,17);
 for(const code of codes)await d.query('INSERT INTO item_definitions VALUES($1,$1,\'Descrição\',\'RARE\')',[code]);
 for(const file of ['V264__player_activity_history.sql','V265__activity_history_progression.sql','V266__traveling_merchant.sql'])await d.exec(read('backend/src/main/resources/db/migration/'+file));
 const catalog=(await d.query(sql(blocks[0]))).rows;assert.equal(catalog.length,17);
 assert.equal(catalog.filter(x=>x.offer_group==='BASIC').length,8);assert.equal(catalog.filter(x=>x.offer_group==='PROGRESSION').length,5);assert.equal(catalog.filter(x=>x.offer_group==='SPECIAL').length,4);
 await d.query('INSERT INTO merchant_rotations VALUES($1,$2,$3)',['r1','2026-11-30T03:00:00Z','2026-11-30T09:00:00Z']);
 const chosen=catalog[0];await d.query(sql(blocks[1]),['r1',chosen.id,chosen.item_code,chosen.name,chosen.description,chosen.rarity,chosen.offer_group,chosen.price_bits,chosen.purchase_limit,chosen.required_stage]);
 await d.query('UPDATE merchant_catalog SET price_bits=1 WHERE id=$1',[chosen.id]);assert.equal((await d.query('SELECT price_bits FROM merchant_offers')).rows[0].price_bits,chosen.price_bits);
 await d.query('INSERT INTO digimons VALUES($1,\'MEGA\',\'REBORN\'),($1,\'ROOKIE\',\'ACTIVE\'),($2,\'MEGA\',\'ACTIVE\')',[a,b]);
 assert.equal((await d.query(sql(blocks[2]),[a])).rows[0].coalesce,2,'other accounts and inactive Digimons do not unlock offers');
 const save=owner=>d.query(sql(blocks[3]),[owner,req,'r1',chosen.id,chosen.name,1,chosen.price_bits,100000-chosen.price_bits,'2026-11-30T04:00:00Z']);
 await d.exec('BEGIN');await d.query('UPDATE players SET bits=bits-$2 WHERE id=$1',[a,chosen.price_bits]);await save(a);await d.exec('ROLLBACK');
 assert.equal((await d.query('SELECT bits FROM players WHERE id=$1',[a])).rows[0].bits,100000);assert.equal((await d.query('SELECT * FROM merchant_purchases')).rows.length,0);
 await save(a);await assert.rejects(save(a),/unique/);await save(b);
 const pool=sql(blocks[4]);assert.equal((await d.query(pool)).rows.length,17);
 await d.query('UPDATE merchant_catalog SET active=false WHERE id=$1',[chosen.id]);
 const visible=(await d.query(pool)).rows;assert.equal(visible.length,16);assert.ok(!visible.some(i=>i.item_code===chosen.item_code));
 assert.equal((await d.query('SELECT count(*) AS n FROM merchant_offers')).rows[0].n,1,'disabling pool entry preserves live snapshot');
 const used=(await d.query('SELECT sum(quantity) AS n FROM merchant_purchases WHERE player_id=$1 AND rotation_id=$2 AND offer_id=$3',[a,'r1',chosen.id])).rows[0].n;assert.equal(Number(used),1,'stock belongs to each account');
 await d.query("INSERT INTO player_activity_history(player_id,source_event_id,activity_type,title,summary,details) VALUES($1,'merchant','MERCHANT','Compra','Item','[]')",[a]);
 }finally{await d.close();}
});
const sample={rotationId:'r1',serverTime:new Date().toISOString(),startsAt:new Date().toISOString(),endsAt:new Date(Date.now()+3600000).toISOString(),rotationHours:6,bits:100000,offers:[{id:1,itemCode:'CHEST_FRAGMENT_ROOKIE',name:'Baú <img>',description:'Fragmentos <script>',rarity:'RARE',group:'BASIC',priceBits:25000,limit:2,remaining:2,requiredStage:'BABY_II',unlocked:true}]};
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.showBottomNav=()=>{};w.escapeHtml=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.escapeAttr=w.escapeHtml;w.eval(read('game-frontend/assets/js/traveling-merchant.js'));return dom;}
const flush=()=>new Promise(r=>setTimeout(r,5));
test('DOM: names escaped and personal stock and affordability disable buys',async()=>{
 const dom=setup(),w=dom.window;try{w.apiGet=async()=>sample;await w.renderTravelingMerchantPage();assert.equal(w.document.querySelector('img'),null);assert.equal(w.document.querySelector('script'),null);assert.equal(w.document.querySelector('[data-merchant-buy]').disabled,false);
 for(const offer of [{remaining:0},{priceBits:200000}]){w.apiGet=async()=>({...sample,offers:[{...sample.offers[0],...offer}]});await w.renderTravelingMerchantPage();assert.equal(w.document.querySelector('[data-merchant-buy]').disabled,true);}
 }finally{w.close();}
});
test('DOM: retry after ambiguous response reuses identity and submits server rotation, offer and quantity',async()=>{
 const dom=setup(),w=dom.window,posts=[];try{w.apiGet=async()=>sample;w.apiPost=async(url,body)=>{posts.push({url,body});throw Error('offline')};await w.renderTravelingMerchantPage();
 w.document.querySelector('[data-merchant-quantity]').value='2';w.document.querySelector('[data-merchant-buy]').click();await flush();
 assert.equal(w.document.querySelector('[data-merchant-quantity]').value,'2');w.document.querySelector('[data-merchant-buy]').click();await flush();
 assert.equal(posts.length,2);assert.equal(posts[0].body.requestId,posts[1].body.requestId);assert.equal(posts[0].body.rotationId,'r1');assert.equal(posts[0].body.quantity,2);assert.equal(posts[0].url,'/traveling-merchant/buy');
 }finally{w.close();}
});
test('DOM: successful purchase reloads balance and stock; stale page response is ignored',async()=>{
 const dom=setup(),w=dom.window;try{let count=0;w.apiGet=async()=>({...sample,bits:++count===1?100000:75000});w.apiPost=async()=>({quantity:1,itemName:'Baú',totalBits:25000});await w.renderTravelingMerchantPage();w.document.querySelector('[data-merchant-buy]').click();await flush();assert.equal(count,2);assert.ok(w.document.body.textContent.includes('Compra concluída'));assert.ok(w.document.body.textContent.includes('75.000'));
 let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const loading=w.renderTravelingMerchantPage();w.document.getElementById('app').innerHTML='Outra página';resolve(sample);await loading;assert.equal(w.document.body.textContent,'Outra página');
 }finally{w.close();}
});
test('DOM: expired rotation disables purchases; fetch failure allows retry',async()=>{
 const dom=setup(),w=dom.window;try{w.apiGet=async()=>({...sample,serverTime:new Date().toISOString(),endsAt:new Date(Date.now()-1000).toISOString()});await w.renderTravelingMerchantPage();assert.equal(w.document.querySelector('[data-merchant-buy]').disabled,true);assert.ok(w.document.body.textContent.includes('Estoque renovado'));
 w.apiGet=async()=>{throw Error('offline')};await w.renderTravelingMerchantPage();assert.ok(w.document.querySelector('[data-merchant-retry]'));
 }finally{w.close();}
});

test('DOM: pool disclosure groups active catalog separately from purchasable stock and escapes names',async()=>{
 const dom=setup(),w=dom.window;try{
 w.apiGet=async()=>({...sample,pool:[{itemCode:'CORE',name:'Núcleo <img>',description:'Descrição <script>',rarity:'RARE',group:'PROGRESSION',requiredStage:'CHAMPION',unlocked:false}]});
 await w.renderTravelingMerchantPage();assert.ok(w.document.querySelector('.merchant-pool'));
 assert.ok(w.document.querySelector('.merchant-pool summary').textContent.includes('1 item'));
 assert.ok(!w.document.querySelector('.merchant-pool').textContent.includes('Estágio ainda não atingido'));
 assert.ok(!w.document.querySelector('.merchant-pool').textContent.includes('Requer'));
 assert.equal(w.document.querySelectorAll('.merchant-pool [data-merchant-buy]').length,0);
 assert.equal(w.document.querySelectorAll('.merchant-pool img,.merchant-pool script').length,0);
 }finally{w.close();}
});

test('DOM: legacy stage flag does not block buying offers',async()=>{
 const dom=setup(),w=dom.window;try{w.apiGet=async()=>({...sample,offers:[{...sample.offers[0],unlocked:false,requiredStage:'MEGA'}]});await w.renderTravelingMerchantPage();assert.equal(w.document.querySelector('[data-merchant-buy]').disabled,false);assert.ok(!w.document.body.textContent.includes('Requer um Digimon'));}finally{w.close();}
});
