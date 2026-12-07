const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
// Read Java string concatenations too, so formatting does not alter the exercised SQL.
function javaSql(source,prefix){const expressions=source.match(/"(?:\\.|[^"\\])*"(?:\s*\+\s*"(?:\\.|[^"\\])*")*/g)||[];return expressions.map(expression=>(expression.match(/"(?:\\.|[^"\\])*"/g)||[]).map(literal=>JSON.parse(literal)).join('')).find(sql=>sql.startsWith(prefix));}
test('email schema isolates legacy accounts, binds tokens to address/version and supports single use',async()=>{
 const db=new PGlite();try{
 await db.exec('CREATE TABLE players(id uuid primary key,email text,token_version int default 0)');
 await db.exec(fs.readFileSync(path.join(root,'backend/src/main/resources/db/migration/V274__account_email_links.sql'),'utf8'));
 const id='00000000-0000-0000-0000-000000000001';await db.query('INSERT INTO players(id,email) VALUES($1,$2)',[id,'old@example.com']);
 assert.equal((await db.query('SELECT * FROM account_email_state')).rows.length,0);
 await db.query('INSERT INTO account_email_state(player_id,email,verification_required) VALUES($1,$2,true)',[id,'old@example.com']);
 const source=fs.readFileSync(path.join(root,'backend/src/main/java/com/dro/modules/auth/email/AccountEmailService.java'),'utf8');
 const raw=javaSql(source,'SELECT email FROM account_email_tokens');let n=0;const sql=raw.replace(/\?/g,()=>'$'+(++n));
 const insert="INSERT INTO account_email_tokens VALUES($1,$2,$3,'RESET',0,CURRENT_TIMESTAMP+INTERVAL '30 minutes')";
 await db.query(insert,['hash',id,'old@example.com']);
 assert.equal((await db.query(sql,['hash','RESET',0,'old@example.com'])).rows.length,1);
 assert.equal((await db.query(sql,['hash','VERIFY',0,'old@example.com'])).rows.length,0);
 assert.equal((await db.query(sql,['hash','RESET',1,'old@example.com'])).rows.length,0);
 assert.equal((await db.query(sql,['hash','RESET',0,'changed@example.com'])).rows.length,0);
 await db.query("UPDATE account_email_tokens SET expires_at=CURRENT_TIMESTAMP-INTERVAL '1 second'");assert.equal((await db.query(sql,['hash','RESET',0,'old@example.com'])).rows.length,0);
 await db.query('DELETE FROM account_email_tokens WHERE token_hash=$1',['hash']);assert.equal((await db.query(sql,['hash','RESET',0,'old@example.com'])).rows.length,0);
 await db.query('DELETE FROM players WHERE id=$1',[id]);assert.equal((await db.query('SELECT * FROM account_email_state')).rows.length,0);
 }finally{await db.close();}
});
test('request rate buckets use production atomic UPSERT and reset after the window',async()=>{
 const db=new PGlite();try{
 await db.exec('CREATE TABLE players(id uuid primary key)');await db.exec(fs.readFileSync(path.join(root,'backend/src/main/resources/db/migration/V274__account_email_links.sql'),'utf8'));
 const source=fs.readFileSync(path.join(root,'backend/src/main/java/com/dro/modules/auth/email/AccountEmailService.java'),'utf8');const raw=javaSql(source,'INSERT INTO account_email_rate');const sql=raw.replace('?','$1');
 for(let i=1;i<=4;i++)assert.equal((await db.query(sql,['hash'])).rows[0].hits,i);
 await db.exec("UPDATE account_email_rate SET window_start=CURRENT_TIMESTAMP-INTERVAL '16 minutes'");assert.equal((await db.query(sql,['hash'])).rows[0].hits,1);
 }finally{await db.close();}
});
