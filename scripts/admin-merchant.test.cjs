// npm install --prefix /tmp/dro-merchant-tests jsdom @electric-sql/pglite
// NODE_PATH=/tmp/dro-merchant-tests/node_modules node --test scripts/admin-merchant.test.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite'),{JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const source=read('backend/src/main/java/com/dro/modules/merchant/infra/AdminMerchantRepository.java');
const blocks=[...source.matchAll(/"""([\s\S]*?)"""/g)].map(m=>m[1]);
const sql=q=>{let n=0;return q.replace(/\?/g,()=>'$'+(++n));};
test('SQL: catalog edits preserve rotation snapshot, search is parameterized, duplicates include inactive',async()=>{
 const d=new PGlite();try{
 await d.exec("CREATE TABLE item_definitions(code varchar(80) primary key,name text,category text,rarity text);CREATE TABLE merchant_catalog(id serial primary key,item_code varchar(80) unique references item_definitions(code),offer_group text,price_bits int check(price_bits>0),purchase_limit int check(purchase_limit between 1 and 99),required_stage int,active boolean);CREATE TABLE merchant_offers(id int,name text,price_bits int,purchase_limit int);");
 await d.query("INSERT INTO item_definitions VALUES('CRYSTAL','Cristal de Preservação','MATERIAL','EPIC'),('XP','Disco de XP','CONSUMABLE','COMMON')");
 const created=(await d.query(sql(blocks[2]),['CRYSTAL','SPECIAL',100,1,3,true])).rows[0].id;
 await d.query('INSERT INTO merchant_offers VALUES($1,$2,$3,$4)',[created,'Cristal original',100,1]);
 await d.query(sql(blocks[3]),['CRYSTAL','SPECIAL',900,2,3,false,created]);
 const catalog=(await d.query(sql(blocks[0]))).rows;assert.equal(catalog[0].price_bits,900);assert.equal(catalog[0].active,false);
 assert.equal((await d.query('SELECT price_bits FROM merchant_offers')).rows[0].price_bits,100);
 await assert.rejects(d.query(sql(blocks[2]),['CRYSTAL','SPECIAL',100,1,3,true]),/unique/);
 assert.equal((await d.query(sql(blocks[1]),['%cristal%','%cristal%'])).rows.length,1);
 assert.equal((await d.query(sql(blocks[1]),['%!%%','%!%%'])).rows.length,0);
 await d.exec('BEGIN');await d.query(sql(blocks[3]),['XP','BASIC',1,1,0,true,created]);await d.exec('ROLLBACK');
 assert.equal((await d.query(sql(blocks[0]))).rows[0].item_code,'CRYSTAL');
 }finally{await d.close();}
});
const row={id:1,itemCode:'CRYSTAL',name:'Cristal <img>',rarity:'EPIC',group:'SPECIAL',priceBits:100,purchaseLimit:1,requiredStage:'CHAMPION',active:true};
function setup(){
 const dom=new JSDOM('<div id="app"></div>',{runScripts:'outside-only'}),w=dom.window;
 w.setPageHeader=()=>{};w.eval(read('admin-frontend/assets/js/escape.js'));
 w.eval(read('admin-frontend/assets/js/traveling-merchant.js'));return dom;
}
const flush=()=>new Promise(r=>setTimeout(r,5));
test('DOM: escapes catalog and supports edit without changing selected item',async()=>{
 const dom=setup(),w=dom.window;try{
 w.apiGet=async()=>[row];let sent;w.apiPut=async(url,body)=>{sent={url,body};return {...row,...body};};
 await w.renderAdminMerchantPage();assert.equal(w.document.querySelector('img'),null);
 w.document.querySelector('[data-am-edit]').click();const form=w.document.querySelector('form');
 form.elements.namedItem('priceBits').value='250';form.dispatchEvent(new w.Event('submit',{cancelable:true}));await flush();
 assert.equal(sent.url,'/admin/traveling-merchant/1');assert.equal(sent.body.itemCode,'CRYSTAL');assert.equal(sent.body.priceBits,250);
 assert.ok(w.document.body.textContent.includes('próxima rotação'));
 }finally{w.close();}
});
test('DOM: minimum rejection keeps catalog intact; activation sends explicit desired state',async()=>{
 const dom=setup(),w=dom.window;try{
 w.apiGet=async()=>[row];let sent;
 w.apiPut=async(url,body)=>{sent={url,body};throw Error('Mantenha pelo menos 1 especial ativo');};
 await w.renderAdminMerchantPage();w.document.querySelector('[data-am-toggle]').click();await flush();
 assert.equal(sent.url,'/admin/traveling-merchant/1/active');assert.equal(sent.body.active,false);
 assert.ok(w.document.body.textContent.includes('Mantenha pelo menos'));assert.equal(w.document.querySelector('[data-am-toggle]').textContent,'Desativar');
 }finally{w.close();}
});
test('DOM: selects item from search before creation and prevents duplicate submit',async()=>{
 const dom=setup(),w=dom.window;try{
 w.apiGet=async url=>url.endsWith('/items')?[{code:'XP',name:'Disco',category:'CONSUMABLE',rarity:'COMMON'}]:[row];
 let resolve,posts=0;w.apiPost=(url,body)=>{posts++;return new Promise(r=>resolve=()=>r({...row,...body,id:2,name:'Disco'}));};
 await w.renderAdminMerchantPage();w.document.querySelector('[data-am-search]').dispatchEvent(new w.Event('focus'));await flush();
 w.document.querySelector('[data-am-item]').click();const form=w.document.querySelector('form');form.elements.namedItem('priceBits').value='500';
 form.dispatchEvent(new w.Event('submit',{cancelable:true}));form.dispatchEvent(new w.Event('submit',{cancelable:true}));
 assert.equal(posts,1);resolve();await flush();assert.ok(w.document.body.textContent.includes('XP'));
 }finally{w.close();}
});
test('DOM: late response cannot overwrite another page',async()=>{
 const dom=setup(),w=dom.window;try{
 let resolve;w.apiGet=()=>new Promise(r=>resolve=r);const pending=w.renderAdminMerchantPage();
 w.document.getElementById('app').innerHTML='Outra página';resolve([row]);await pending;assert.equal(w.document.body.textContent,'Outra página');
 }finally{w.close();}
});
