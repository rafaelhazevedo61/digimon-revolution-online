// npm install --prefix /tmp/dro-history-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-history-tests/node_modules node --test scripts/activity-history.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const source=read('backend/src/main/java/com/dro/modules/activityhistory/infra/ActivityHistoryRepository.java');
const blocks=[...source.matchAll(/"""([\s\S]*?)"""/g)].map(m=>m[1]);const positional=q=>{let n=0;return q.replace(/\?/g,()=>'$'+(++n))};
const insert=positional(blocks[0]),feed=positional(blocks[1]),purge=positional(blocks[2]);
const queryFeed=(db,args)=>db.query(feed,[...args.slice(0,-1),'','%',args.at(-1)]);
const a='00000000-0000-0000-0000-000000000001',b='00000000-0000-0000-0000-000000000002';
test('SQL: identity isolation, type/date filters, stable cursor, idempotency, rollback and retention',async()=>{
 const d=new PGlite();try{
 await d.exec('CREATE TABLE players(id uuid primary key,bits int default 0);');await d.query('INSERT INTO players(id) VALUES($1),($2)',[a,b]);await d.exec(read('backend/src/main/resources/db/migration/V264__player_activity_history.sql'));await d.exec(read('backend/src/main/resources/db/migration/V265__activity_history_progression.sql'));
 const record=(owner,event,type)=>d.query(insert,[owner,event,type,'Título','Resumo',JSON.stringify(['+100 Bits'])]);
 await record(a,'one','MISSION');await record(a,'two','CHEST');await record(a,'three','CHEST');await record(b,'three','CHEST');await record(a,'three','CHEST');
 assert.equal((await d.query('SELECT count(*) AS n FROM player_activity_history')).rows[0].n,4,'same event only once per participant');
 await d.exec("UPDATE player_activity_history SET occurred_at='2026-11-29T12:00:00Z'");
 const all=await queryFeed(d,[a,'2026-11-29T03:00:00Z','2026-11-30T03:00:00Z','9223372036854775807',null,null,2]);
 assert.equal(all.rows.length,2);assert.ok(all.rows.every(x=>x.activity_type==='CHEST'));assert.ok(!('source_event_id' in all.rows[0]));assert.ok(!('player_id' in all.rows[0]));
 const cursor=all.rows.at(-1).id;const next=await queryFeed(d,[a,'2026-11-29T03:00:00Z','2026-11-30T03:00:00Z',cursor,null,null,2]);assert.equal(next.rows.length,1);assert.equal(next.rows[0].activity_type,'MISSION');
 const type=await queryFeed(d,[a,'2026-11-29T03:00:00Z','2026-11-30T03:00:00Z','9223372036854775807','MISSION','MISSION',20]);assert.equal(type.rows.length,1);
 await d.exec('BEGIN');await d.query('UPDATE players SET bits=bits+100 WHERE id=$1',[a]);await record(a,'rollback','TOWER');await d.exec('ROLLBACK');assert.equal((await d.query('SELECT bits FROM players WHERE id=$1',[a])).rows[0].bits,0);assert.equal((await d.query("SELECT * FROM player_activity_history WHERE source_event_id='rollback'")).rows.length,0);
 await d.query("UPDATE player_activity_history SET occurred_at='2026-11-29T02:59:59Z' WHERE source_event_id='one'",[]);
 assert.equal((await queryFeed(d,[a,'2026-11-29T03:00:00Z','2026-11-30T03:00:00Z','9223372036854775807','MISSION','MISSION',20])).rows.length,0,'date boundary uses Sao Paulo midnight');
 await d.query("UPDATE player_activity_history SET occurred_at='2020-01-01Z' WHERE source_event_id='one'");await d.query(purge,['2026-01-01T00:00:00Z']);assert.equal((await d.query('SELECT count(*) AS n FROM player_activity_history')).rows[0].n,3);
 await d.query("UPDATE player_activity_history SET title='Agumon',details=CAST($2 AS JSONB) WHERE player_id=$1",[a,JSON.stringify(['2 × Célula de Energia'])]);
 await d.query("UPDATE player_activity_history SET title='Somente outra conta' WHERE player_id=$1",[b]);
 const search=term=>d.query(feed,[a,'2026-11-29T03:00:00Z','2026-11-30T03:00:00Z','9223372036854775807',null,null,term,'%'+term.toLowerCase().replaceAll('!','!!').replaceAll('%','!%').replaceAll('_','!_')+'%',20]);
 assert.equal((await search('AGUMON')).rows.length,2);
 assert.equal((await search('Célula de Energia')).rows.length,2);
 assert.equal((await search('Somente outra conta')).rows.length,0);
 assert.equal((await search('%')).rows.length,0);
 assert.equal((await search('_')).rows.length,0);
 assert.equal((await search("' OR 1=1 --")).rows.length,0);
 for(const type of ['BIRTH','EVOLUTION','REBIRTH','FRAGMENT_EXCHANGE'])await record(a,'new-'+type,type);
 assert.equal((await d.query("SELECT count(*) AS n FROM player_activity_history WHERE activity_type IN ('BIRTH','EVOLUTION','REBIRTH','FRAGMENT_EXCHANGE')")).rows[0].n,4);
 await assert.rejects(record(a,'bad-type','ADMIN'),/check/);

 }finally{await d.close();}
});
function setup(){const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;w.showBottomNav=()=>{};w.escapeHtml=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');w.escapeAttr=w.escapeHtml;w.eval(read('game-frontend/assets/js/activity-history.js'));return dom;}
const entry={id:'PRIVATE_ROW_ID',type:'CHEST',title:'Baú <img src=x>',summary:'Prêmio<script>bad()</script>',details:['2 × Energia<img src=x>'],occurredAt:'2026-11-29T12:00:00Z'};
const page={entries:[entry],nextCursor:'99',retentionDays:90,from:'2026-11-01',to:'2026-11-29'};
const flush=()=>new Promise(r=>setTimeout(r,0));
test('DOM: safe descriptions and details, timezone and no internal row identifiers',()=>{
 const dom=setup(),w=dom.window;try{w.document.body.innerHTML=w.renderActivityHistoryEntry(entry);assert.equal(w.document.querySelector('img'),null);assert.equal(w.document.querySelector('script'),null);assert.ok(w.document.body.textContent.includes('09:00:00'));assert.ok(!w.document.body.textContent.includes('PRIVATE_ROW_ID'));assert.equal(w.document.querySelectorAll('li').length,1);}finally{w.close();}
});
test('DOM: next/previous cursor and filter changes reset pagination',async()=>{
 const dom=setup(),w=dom.window,queries=[];try{w.apiGet=async p=>{queries.push(p);return p.includes('cursor=99')?{...page,nextCursor:null}:page};await w.renderActivityHistoryPage();w.document.querySelector('[data-history-next]').click();await flush();assert.ok(queries.at(-1).includes('cursor=99'));w.document.querySelector('[data-history-type]').value='MISSION';w.document.querySelector('form').dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();assert.ok(queries.at(-1).includes('type=MISSION'));assert.ok(!queries.at(-1).includes('cursor='));assert.equal(w.document.querySelector('[data-history-prev]').disabled,true);}finally{w.close();}
});
test('DOM: late page response and superseded requests cannot overwrite another view',async()=>{
 const dom=setup(),w=dom.window;try{let finish;w.apiGet=()=>new Promise(r=>finish=r);const pending=w.renderActivityHistoryPage();w.document.getElementById('app').innerHTML='Outra página';finish(page);await pending;assert.equal(w.document.body.textContent,'Outra página');}finally{w.close();}
});
test('DOM: failure offers retry and empty state explains no events',async()=>{
 const dom=setup(),w=dom.window;try{w.apiGet=async()=>{throw Error('network')};await w.renderActivityHistoryPage();assert.ok(w.document.querySelector('[data-history-retry]'));w.apiGet=async()=>({...page,entries:[],nextCursor:null});w.document.querySelector('[data-history-retry]').click();await flush();assert.ok(w.document.body.textContent.includes('Nenhuma atividade'));assert.equal(w.document.querySelector('[data-history-next]').disabled,true);}finally{w.close();}
});

test('DOM: search resets cursor and pending edits preserve applied filters',async()=>{
 const dom=setup(),w=dom.window,queries=[];try{
 w.apiGet=async url=>{queries.push(url);return page};await w.renderActivityHistoryPage();
 w.document.querySelector('[data-history-next]').click();await flush();
 const input=w.document.querySelector('[data-history-search]');input.value='  Célula de Energia  ';
 w.document.querySelector('form').dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();
 let q=new URLSearchParams(queries.at(-1).split('?')[1]);assert.equal(q.get('q'),'Célula de Energia');assert.equal(q.has('cursor'),false);
 input.value='Rascunho';w.document.querySelector('[data-history-next]').click();await flush();
 q=new URLSearchParams(queries.at(-1).split('?')[1]);assert.equal(q.get('q'),'Célula de Energia');assert.equal(q.get('cursor'),'99');
 assert.equal(w.document.querySelectorAll('[data-history-type] option').length,13);
 }finally{w.close();}
});
