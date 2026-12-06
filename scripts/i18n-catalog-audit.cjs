// NODE_PATH=<dev dependencies>/node_modules node scripts/i18n-catalog-audit.cjs
// Uses an isolated in-memory PostgreSQL engine. Never connects to the player's database.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{PGlite}=require('@electric-sql/pglite');
const root=path.resolve(__dirname,'..');
(async()=>{const db=new PGlite();try{
 const directory=path.join(root,'backend/src/main/resources/db/migration');
 const files=fs.readdirSync(directory).filter(n=>/^V\d+__.*\.sql$/.test(n)).sort((a,b)=>Number(a.match(/^V(\d+)/)[1])-Number(b.match(/^V(\d+)/)[1]));
 for(const file of files)await db.exec(fs.readFileSync(path.join(directory,file),'utf8'));
 const context={};vm.runInNewContext(fs.readFileSync(path.join(root,'game-frontend/assets/js/i18n-content-messages.js'),'utf8')+';this.rows=GAME_CONTENT_ROWS',context);
 const entries=new Map(context.rows.map(r=>[r[0],r]));
 const tables=['achievement_definitions','arena_shop_products','boss_definitions','chest_definitions','clan_missions','clan_upgrade_types','digitama_pools','equipment_templates','evolution_lines','evolution_step_materials','item_definitions','mission_definitions','shop_products','skill_definitions'];
 let checked=0;for(const table of tables){const {rows}=await db.query('SELECT * FROM '+table);for(const row of rows)for(const field of ['name','title','description'])if(typeof row[field]==='string'&&row[field]){const entry=entries.get(row[field]);assert.ok(entry,table+'.'+field+': '+row[field]);assert.ok(entry[1]&&entry[2]&&entry[3]);checked++;}}
 console.log(`Validated ${files.length} migrations and ${checked} canonical content fields in pt/en/es.`);
 }finally{await db.close();}})().catch(error=>{console.error(error);process.exitCode=1;});
