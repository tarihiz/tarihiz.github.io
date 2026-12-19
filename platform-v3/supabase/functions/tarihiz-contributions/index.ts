// Private contribution intake. Existing research API and records remain unchanged.
class InputError extends Error { constructor(public status: number, message: string) { super(message); } }
const check = (ok: unknown, message: string, status = 422) => { if (!ok) throw new InputError(status, message); };
const env = (name: string) => { const value = Deno.env.get(name); check(value,'Sunucu ayarı eksik.',503); return value!; };
async function hash(text: string) {
 const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(env('CODE_PEPPER')),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(text))),n=>n.toString(16).padStart(2,'0')).join('');
}
async function db(method: string, table: string, query: Record<string,string> = {}, body?: unknown) {
 const url = new URL(env('SUPABASE_URL')+'/rest/v1/'+table);
 Object.entries(query).forEach(([k,v])=>url.searchParams.set(k,v));
 const key=env('SUPABASE_SERVICE_ROLE_KEY');
 const response=await fetch(url,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
 check(response.ok,'Katkı kaydedilemedi. Lütfen yeniden deneyin.',503); return response.json();
}
function field(form: FormData, name: string, max: number, required=false) {
 const value=form.get(name); check(value===null || typeof value==='string','Geçersiz alan.');
 const text=String(value || '').trim(); check(text.length<=max && (!required || text.length>0),'Lütfen '+name+' alanını kontrol edin.'); return text;
}
function fileFormat(bytes: Uint8Array): {mime:string,ext:string}|null {
 if(bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return {mime:'image/jpeg',ext:'jpg'};
 if([137,80,78,71,13,10,26,10].every((b,i)=>bytes[i]===b)) return {mime:'image/png',ext:'png'};
 const text=new TextDecoder().decode(bytes.slice(0,12));
 if(text.startsWith('RIFF') && text.slice(8,12)==='WEBP') return {mime:'image/webp',ext:'webp'};
 if(text.startsWith('%PDF-')) return {mime:'application/pdf',ext:'pdf'};
 return null;
}
async function intake(request: Request) {
 const authorization=request.headers.get('Authorization') || '';
 check(/^Bearer [A-Za-z0-9_-]{32,100}$/.test(authorization),'Oturum doğrulanamadı. Sayfayı yenileyip tekrar deneyin.',401);
 const [session]=await db('GET','tarihiz_sessions',{token_hash:'eq.'+await hash(authorization.slice(7)),expires_at:'gt.'+new Date().toISOString(),select:'participant_id',limit:'1'});
 check(session,'Oturum süresi doldu. Sayfayı yenileyip tekrar deneyin.',401);
 const [owner]=await db('GET','tarihiz_participants',{id:'eq.'+session.participant_id,active:'eq.true',select:'id',limit:'1'});
 check(owner,'Oturum etkin değil.',403);
 const max=6*1024*1024;
 check(Number(request.headers.get('content-length')||0)<=max,'Dosya çok büyük.',413);
 // Enforce an actual streamed size bound even when Content-Length is absent.
 const reader=request.body?.getReader(); check(reader,'Form boş.');
 const chunks:Uint8Array[]=[];let length=0;
 while(true){ const {done,value}=await reader!.read();if(done)break;length+=value.length;if(length>max){await reader!.cancel();throw new InputError(413,'Dosya çok büyük.');}chunks.push(value); }
 const raw=new Uint8Array(length);let offset=0;for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.length;}
 const form=await new Response(raw,{headers:{'Content-Type':request.headers.get('Content-Type')||''}}).formData();
 const id=field(form,'id',36,true);check(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id),'Geçersiz gönderim numarası.');
 const existing=await db('GET','tarihiz_contributions',{id:'eq.'+id,select:'participant_id',limit:'1'});
 if(existing.length){check(existing[0].participant_id===owner.id,'Gönderim numarası kullanılıyor.',409);return {status:'received',id};}
 const kind=field(form,'kind',10,true);check(['topic','source'].includes(kind),'Gönderim türünü seçin.');
 const data:Record<string,unknown>={id,participant_id:owner.id,kind,title:field(form,'title',160,true),description:field(form,'description',4000,true),place:field(form,'place',160),period:field(form,'period',160),contributor_name:field(form,'name',120),contact_email:field(form,'contact',254),status:'pending',source_url:'',provenance:'',rights_confirmed:false};
 check(!data.contact_email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.contact_email)),'E-posta adresini kontrol edin.');
 let upload: {bytes:Uint8Array,mime:string,path:string}|null=null;
 if(kind==='source'){
  data.source_url=field(form,'source_url',2000);data.provenance=field(form,'provenance',600,true);
  if(data.source_url){let url;try{url=new URL(String(data.source_url));}catch{}check(url && ['http:','https:'].includes(url.protocol) && !url.username && !url.password,'Geçerli bir kaynak bağlantısı yazın.');}
  data.rights_confirmed=field(form,'rights',10)==='on';check(data.rights_confirmed,'Paylaşım hakkı veya izni onayı gerekli.');
  const file=form.get('file');check(file instanceof File && file.size>0 || data.source_url,'Dosya veya kaynak bağlantısı ekleyin.');
  if(file instanceof File && file.size){
   check(file.size<=5*1024*1024,'Dosya en fazla 5 MB olabilir.',413);
   const bytes=new Uint8Array(await file.arrayBuffer());const format=fileFormat(bytes);check(format,'Yalnızca JPG, PNG, WebP veya PDF yükleyin.');
   const path=owner.id+'/'+id+'.'+format!.ext;upload={bytes,mime:format!.mime,path};
   Object.assign(data,{file_path:path,file_name:file.name.slice(0,255),file_type:format!.mime});
  }
 }
 // No public read policy. Only project administrators can review pending entries/files.
 if(upload){
  const key=env('SUPABASE_SERVICE_ROLE_KEY');
  const response=await fetch(env('SUPABASE_URL')+'/storage/v1/object/tarihiz-contributions/'+upload.path,{method:'POST',headers:{Authorization:'Bearer '+key,apikey:key,'Content-Type':upload.mime,'x-upsert':'true'},body:upload.bytes});
  check(response.ok,'Dosya yüklenemedi. Bilgilerinizi koruyup yeniden deneyin.',503);
 }
 await db('POST','tarihiz_contributions',{},data);
 return {status:'received',id};
}
Deno.serve(async request=>{
 const origin=request.headers.get('Origin');
 const allowed=['https://tarihiz.github.io',...(Deno.env.get('ALLOWED_ORIGINS')||'').split(',').map(x=>x.trim()).filter(Boolean)];
 const headers:Record<string,string>={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin','Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'authorization,content-type'};
 if(origin && allowed.includes(origin))headers['Access-Control-Allow-Origin']=origin;
 if(origin && !allowed.includes(origin))return new Response(JSON.stringify({detail:'Site adresi izinli değil.'}),{status:403,headers});
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(request.method!=='POST')return new Response(JSON.stringify({detail:'Yöntem desteklenmiyor.'}),{status:405,headers});
 try{return new Response(JSON.stringify(await intake(request)),{status:201,headers});}
 catch(error){return new Response(JSON.stringify({detail:error instanceof InputError?error.message:'Gönderim tamamlanamadı. Lütfen yeniden deneyin.'}),{status:error instanceof InputError?error.status:503,headers});}
});
