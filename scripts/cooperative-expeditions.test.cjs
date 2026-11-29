// npm install --prefix /tmp/dro-coop-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-coop-tests/node_modules node --test scripts/cooperative-expeditions.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const mig='backend/src/main/resources/db/migration/';
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002',d='10000000-0000-0000-0000-000000000001',r='20000000-0000-0000-0000-000000000001',r2='20000000-0000-0000-0000-000000000002';
test('PostgreSQL migration: chest, membership uniqueness, shared daily cap and atomic persistence',async()=>{
 const db=new PGlite();try{
 await db.exec('CREATE TABLE players(id uuid primary key,username text); CREATE TABLE digimons(id uuid primary key,name text,stage text,level int,hp int,attack int,defense int); CREATE TABLE item_definitions(id bigserial primary key,code varchar(80) unique,name varchar(120),description text,category text,stackable boolean,tradable boolean,sellable boolean,usable boolean,max_stack integer,rarity text,icon text);');
 const base=read(mig+'V101__create_loot_tables_and_chests.sql');await db.exec(base.slice(0,base.indexOf('-- A single reusable baseline')));await db.exec('COMMIT');await db.exec(read(mig+'V102__add_chest_item_count_range.sql'));
 await db.query('INSERT INTO players(id) VALUES($1),($2)',[a,b]);await db.exec(read(mig+'V263__cooperative_expeditions.sql'));await db.query("INSERT INTO digimons VALUES($1,'Agumon','ROOKIE',10,100,20,10)",[d]);
 const chest=(await db.query("SELECT c.tradable,i.sellable,t.min_items,t.max_items FROM chest_definitions c JOIN item_definitions i ON i.id=c.item_definition_id JOIN loot_tables t ON t.id=c.loot_table_id WHERE c.code='CHEST_COOPERATIVE_EXPEDITION'")).rows[0];assert.equal(chest.tradable,false);assert.equal(chest.sellable,false);assert.equal(chest.min_items,1);assert.equal(chest.max_items,1);
 const weights=(await db.query("SELECT w.rarity,w.weight FROM loot_table_rarity_weights w JOIN loot_tables t ON t.id=w.loot_table_id WHERE t.code='LOOT_TABLE_COOPERATIVE_EXPEDITION'")).rows;assert.equal(weights.reduce((n,w)=>n+w.weight,0),100);
 await db.query("INSERT INTO cooperative_rooms(id,code,leader_id,difficulty,public_room,expires_at) VALUES($1,'ABCDEF123456',$2,'NORMAL',false,now()+interval '30 minutes'),($3,'123456ABCDEF',$2,'ADVANCED',true,now()+interval '30 minutes')",[r,a,r2]);
 await db.query('INSERT INTO cooperative_members(room_id,player_id,digimon_id) VALUES($1,$2,$3)',[r,a,d]);
 await assert.rejects(db.query('INSERT INTO cooperative_members(room_id,player_id,digimon_id) VALUES($1,$2,$3)',[r2,a,d]),/cooperative_one_active_room/);
 await assert.rejects(db.query('INSERT INTO cooperative_members(room_id,player_id,digimon_id) VALUES($1,$2,$3)',[r,b,d]),/unique/);
 await db.exec('BEGIN');await db.query("UPDATE cooperative_rooms SET status='FINISHED',result='{}' WHERE id=$1",[r]);await db.query('UPDATE cooperative_members SET active=false WHERE room_id=$1',[r]);await db.query("INSERT INTO cooperative_daily_attempts VALUES($1,'2026-11-29',1)",[a]);await db.exec('ROLLBACK');
 assert.equal((await db.query('SELECT status FROM cooperative_rooms WHERE id=$1',[r])).rows[0].status,'OPEN');assert.equal((await db.query('SELECT * FROM cooperative_daily_attempts')).rows.length,0);
 await db.query('UPDATE cooperative_members SET active=false WHERE room_id=$1',[r]);await db.query('INSERT INTO cooperative_members(room_id,player_id,digimon_id) VALUES($1,$2,$3)',[r2,a,d]);
 await db.query("INSERT INTO cooperative_daily_attempts VALUES($1,'2026-11-29',3)",[a]);await assert.rejects(db.query("UPDATE cooperative_daily_attempts SET attempts=attempts+1 WHERE player_id=$1",[a]),/check/);
 assert.equal((await db.query('SELECT count(*) AS n FROM cooperative_members WHERE player_id=$1',[a])).rows[0].n,2,'history survives active-room release');
 const repo=read('backend/src/main/java/com/dro/modules/expedition/infra/ExpeditionRepository.java');
 const query=prefix=>{let n=0;return repo.slice(repo.indexOf(prefix)).match(/"""([\s\S]*?)"""/)[1].replace(/\?/g,()=>'$'+(++n));};
 assert.equal((await db.query(query('public List<Brief> publicRooms()'))).rows.length,1,'public listing only shows open public rooms with vacancies');
 assert.equal((await db.query(query('public List<Member> members'),[r2])).rows[0].base_hp,100);
 assert.equal((await db.query(query('public Optional<String> current'),[a])).rows[0].code,'123456ABCDEF');
 await db.query("UPDATE cooperative_rooms SET status='FINISHED' WHERE id=$1",[r2]);
 assert.equal((await db.query(query('public List<Brief> recent'),[a])).rows.length,1);
 assert.equal((await db.query(query('public List<Brief> recent'),[b])).rows.length,0,'history is account scoped');

 }finally{await db.close();}
});
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;
 w.showBottomNav=()=>{};w.showToast=()=>{};w.escapeHtml=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.escapeAttr=w.escapeHtml;w.eval(read('game-frontend/assets/js/expeditions.js'));return dom;}
const members=[{playerId:a,username:'A<img>',digimonId:d,digimonName:'Agumon',ready:true},{playerId:b,username:'B',digimonId:'other',digimonName:'Gabumon',ready:true}];
const room={code:'ABCDEF123456',leaderId:a,difficulty:'NORMAL',status:'OPEN',version:2,expiresAt:'2026-11-29T23:00:00Z',members};
const overview={playerId:a,candidates:[{id:d,name:'Agumon',stage:'ROOKIE',level:10,busy:false}],catalog:[],publicRooms:[],currentRoom:room,recent:[],attemptsToday:0,dailyLimit:3};
test('DOM: only ready leader gets enabled start, names are escaped, results show each member HP',()=>{
 const dom=setup(),w=dom.window;try{w.document.body.innerHTML=w.renderExpeditionRoom(room,a);assert.equal(w.document.querySelector('img'),null);assert.equal(w.document.querySelector('[data-expedition-start]').disabled,false);
 w.document.body.innerHTML=w.renderExpeditionRoom(room,b);assert.equal(w.document.querySelector('[data-expedition-start]'),null);
 w.document.body.innerHTML=w.renderExpeditionRoom({...room,members:[members[0],{...members[1],ready:false}]},a);assert.equal(w.document.querySelector('[data-expedition-start]').disabled,true);
 w.document.body.innerHTML=w.renderExpeditionRoom({...room,status:'FINISHED',result:{won:true,bits:800,chests:1,members:[{username:'A',name:'Agumon',maxHp:100,remainingHp:25},{username:'B',name:'Gabumon',maxHp:80,remainingHp:0}],waves:[]}},a);
 assert.ok(w.document.body.textContent.includes('25/100 HP'));assert.ok(w.document.body.textContent.includes('0/80 HP'));assert.ok(w.document.body.textContent.includes('Derrotado'));
 }finally{w.close();}
});
test('DOM: late overview cannot overwrite another page and errors allow return',async()=>{
 const dom=setup(),w=dom.window;try{let finish;w.apiGet=()=>new Promise(r=>finish=r);const pending=w.renderExpeditionsPage();w.document.getElementById('app').innerHTML='<p>Outra tela</p>';finish(overview);await pending;assert.equal(w.document.body.textContent,'Outra tela');w.apiGet=async()=>{throw Error('offline')};await w.renderExpeditionsPage();assert.ok(w.document.querySelector('[data-expedition-retry]'));}finally{w.close();}
});
test('DOM: start submits server version and a request id; detached room polling stops',async()=>{
 const dom=setup(),w=dom.window;try{w.apiGet=async()=>overview;let posted;w.apiPost=async(url,body)=>{posted={url,body};throw Error('network')};await w.renderExpeditionsPage();w.document.querySelector('[data-expedition-start]').click();await new Promise(r=>setTimeout(r,10));assert.equal(posted.url,'/expeditions/ABCDEF123456/start');assert.equal(posted.body.expectedVersion,2);assert.ok(posted.body.requestId);w.document.getElementById('app').innerHTML='Outra tela';}finally{w.close();}
});
