'use strict';
const el=id=>document.getElementById(id);
const frame=el('current'),toggle=el('switch');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function showToday(on){
  frame.hidden=!on;
  frame.src=on?'https://sketchfab.com/models/4e051f88b27348e4836e8dedce16d471/embed?autostart=1&autospin='+(reduced?'0':'0.12'):'about:blank';
  toggle.textContent=on?'Drone fotoğrafına dön':'3B görünümü aç';
}
toggle.onclick=()=>showToday(frame.hidden);
if(!reduced && location.protocol!=='file:')setTimeout(()=>{if(frame.hidden&&!frame.hasAttribute('src'))showToday(true)},1800);
const parts={
ic:{name:'İçkale',x:25,y:46,images:['deniz.webp','ickale.webp'],text:'Bryer ve Winfield, İçkale’yi denizden yaklaşık 150 metre yüksekte, tepesi düz bir alanda tarif eder. Burada beş yuvarlak kule veya burç bulunduğunu belirtirler (1985, s. 332).',caption:'İçkale’nin iki yönden görünümü · Proje drone fotoğrafları.'},
bati:{name:'Aşağı Kale’nin batı suru',x:32,y:34,images:['bati.webp'],text:'Bryer ve Winfield, planda 1 ve 2 ile gösterilen noktalar arasında, surun iç yüzünde dokuz kemer kaydetmiştir (1985, s. 333). Bu ayrıntı, planda bir çizgi olarak izlediğimiz duvarın yapısını anlamamıza yardımcı olur.',caption:'Batı surunun yamaçtaki görünümü · Proje arşivi.'},
burc:{name:'9 numaralı burç',x:78.5,y:20,images:['burc.webp'],text:'Bryer ve Winfield, 9 numaralı burcu incelemeleri sırasında ayakta olan en kuzeydeki kule olarak tanımlar (1985, s. 333). Cumhuriyet Caddesi’nde bugün de görülebilen bu yuvarlak burç, tarihsel plan ile günümüz Rize’sini eşleştirmemizi sağlayan en belirgin noktalardan biridir.',caption:'Cumhuriyet Caddesi’ndeki 9 numaralı burç · Proje saha fotoğrafı, 26 Kasım 2026.'}
};
const options=document.querySelectorAll('[data-id]');
for(const btn of options)btn.onclick=()=>{
 const selected=btn.getAttribute('aria-pressed')!=='true', p=parts[btn.dataset.id];
 for(const b of options)b.setAttribute('aria-pressed',String(selected&&b===btn));
 el('ring').hidden=el('detail').hidden=!selected;
 if(!selected)return;
 Object.assign(el('ring').style,{left:p.x+'%',top:p.y+'%'});
 el('photos').replaceChildren(...p.images.map((src,i)=>{const img=new Image();img.src=src;img.alt=p.name+' · görünüm '+(i+1);return img}));
 el('photos').scrollLeft=0;el('place').textContent=p.name;el('desc').textContent=p.text;el('caption').textContent=p.caption;el('other').hidden=p.images.length<2;
};
el('other').onclick=()=>{const g=el('photos');g.scrollTo({left:g.scrollLeft>g.clientWidth/2?0:g.clientWidth,behavior:reduced?'instant':'smooth'})};
const assetBase='https://cdn.jsdelivr.net/gh/ercankocan/rize-kalesi@0125c30b722366312d65e43514ad517b223a5a59/';
el('load').onclick=async()=>{
 const load=el('load'),stage=el('stage'),status=el('modelstatus');load.disabled=true;status.textContent='3B model yükleniyor…';
 let viewer;
 const fail=()=>{viewer?.remove();stage.querySelector('img').hidden=false;load.disabled=false;load.hidden=false;status.textContent='Model yüklenemedi. Bağlantınızı kontrol edip yeniden deneyebilirsiniz.'};
 try{
 if(!customElements.get('model-viewer'))await import(assetBase+'viewer.js');
 viewer=document.createElement('model-viewer');viewer.alt='Rize Kalesi’nin tarihsel rekonstrüksiyonu';viewer.setAttribute('camera-controls','');viewer.setAttribute('loading','eager');viewer.setAttribute('touch-action','pan-y');
 viewer.addEventListener('load',()=>{load.hidden=true;status.textContent='Modeli döndürmek için sürükleyin.'},{once:true});
 viewer.addEventListener('error',fail,{once:true});stage.querySelector('img').hidden=true;stage.append(viewer);viewer.src=assetBase+'kale.glb';
 }catch{fail()}
};
const api='https://wgobtkspzezvlhepscim.supabase.co/rest/v1/rpc/',publicKey='sb_publishable_oCSetSNQ3yNH-cEOG1JXrQ_KEJoLNKm';
async function rpc(name,body){const res=await fetch(api+name,{method:'POST',headers:{'Content-Type':'application/json',apikey:publicKey},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error(String(res.status))}
let visit;
async function start(){
 if(location.hostname!=='tarihiz.github.io'){el('reply').textContent='Görüş gönderimi ziyaretçi rehberinin yayındaki sürümünde kullanılabilir.';return}
 try{
 visit=sessionStorage.getItem('rk-visit')||crypto.randomUUID();sessionStorage.setItem('rk-visit',visit);
 const src=new URLSearchParams(location.search).get('kaynak');
 await rpc('rk_ziyaret',{oturum:visit,kaynak:['giris','masa'].includes(src)?src:'dogrudan'});
 el('send').disabled=false;el('reply').textContent='';
 }catch{el('reply').textContent='Görüş gönderimi şu anda kullanılamıyor.'}
}
start();
el('feedback').onsubmit=async e=>{e.preventDefault();const value=el('msg').value.trim();if(!value||!visit)return;el('send').disabled=true;
 try{await rpc('rk_gorus',{oturum:visit,metin:value});el('msg').value='';el('reply').textContent='Teşekkür ederiz. Görüşünüz proje ekibine ulaştı.'}catch{el('reply').textContent='Görüşünüz kaydedilemedi. Yeniden deneyebilirsiniz.'}finally{el('send').disabled=false}};
