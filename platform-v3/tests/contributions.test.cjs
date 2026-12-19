const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const {stripTypeScriptTypes}=require('node:module');
const source=stripTypeScriptTypes(fs.readFileSync(__dirname+'/../supabase/functions/tarihiz-contributions/index.ts','utf8'),{mode:'transform'});
function setup(){
 const rows=[],files=[];let handler;
 const context={Response,Request,FormData,File,URL,TextEncoder,TextDecoder,Uint8Array,crypto:require('node:crypto').webcrypto,
 Deno:{env:{get:n=>({CODE_PEPPER:'test-pepper',SUPABASE_URL:'https://db.invalid',SUPABASE_SERVICE_ROLE_KEY:'test-key'})[n]},serve:fn=>handler=fn},
 fetch:async(url,opts)=>{const u=new URL(url);
 if(u.pathname.includes('/storage/')){files.push({url,opts});return Response.json({ok:true});}
 if(u.pathname.endsWith('tarihiz_sessions'))return Response.json([{participant_id:'owner'}]);
 if(u.pathname.endsWith('tarihiz_participants'))return Response.json([{id:'owner'}]);
 if(opts.method==='GET')return Response.json(rows.filter(x=>'eq.'+x.id===u.searchParams.get('id')).map(x=>({participant_id:x.participant_id})));
 rows.push(JSON.parse(opts.body));return Response.json([rows.at(-1)]);
 }};vm.runInNewContext(source,context);return {rows,files,handler};
}
function form(kind='topic'){const f=new FormData();f.set('id',crypto.randomUUID());f.set('kind',kind);f.set('title','Test konusu');f.set('description','Test açıklaması');return f;}
const req=f=>new Request('https://edge.invalid',{method:'POST',headers:{Authorization:'Bearer '+'a'.repeat(64),Origin:'https://tarihiz.github.io'},body:f});
test('Konu önerisi ayrı, özel inceleme tablosuna kaydolur; tekrar istek çoğalmaz',async()=>{const s=setup(),f=form();let r=await s.handler(req(f));assert.equal(r.status,201);assert.equal((await r.json()).status,'received');assert.equal(s.rows[0].status,'pending');r=await s.handler(req(f));assert.equal(r.status,201);assert.equal(s.rows.length,1);assert.equal(s.files.length,0);});
test('Kaynak izin ve künye gerektirir, dosya veya bağlantı bulunmalıdır',async()=>{const s=setup(),f=form('source');assert.equal((await s.handler(req(f))).status,422);f.set('provenance','Aile arşivi');f.set('rights','on');assert.equal((await s.handler(req(f))).status,422);f.set('source_url','javascript:alert(1)');assert.equal((await s.handler(req(f))).status,422);f.set('source_url','https://example.org/source');assert.equal((await s.handler(req(f))).status,201);assert.equal(s.rows.length,1);});
test('Görsel dosyası gerçek biçimiyle yüklenir, sahte JPG reddedilir',async()=>{const s=setup(),f=form('source');f.set('provenance','Test kaynağı');f.set('rights','on');f.set('file',new File(['<script>bad</script>'],'fake.jpg',{type:'image/jpeg'}));assert.equal((await s.handler(req(f))).status,422);assert.equal(s.files.length,0);f.set('file',new File([new Uint8Array([137,80,78,71,13,10,26,10,0])],'test.png',{type:'image/png'}));assert.equal((await s.handler(req(f))).status,201);assert.equal(s.files[0].opts.headers['Content-Type'],'image/png');assert.equal(s.rows[0].file_type,'image/png');});
test('İzinsiz origin ve oturumsuz gönderi kaydolmaz',async()=>{const s=setup();assert.equal((await s.handler(new Request('https://edge.invalid',{method:'POST',headers:{Origin:'https://evil.invalid'}}))).status,403);assert.equal((await s.handler(new Request('https://edge.invalid',{method:'POST',body:form()}))).status,401);assert.equal(s.rows.length,0);});
