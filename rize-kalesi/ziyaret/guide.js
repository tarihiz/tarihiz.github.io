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
duvar789:{name:'7–8–9 numaralı kuleler boyunca uzanan duvar',x:73,y:23,images:['duvar-7-8-9-uydu.webp'],text:'Tarihsel planda 7, 8 ve 9 numaralı kulelerin sıralandığı hat boyunca uzanan sur duvarının bazı bölümleri bugün de ayaktadır. Uydu görüntüsünde Cumhuriyet Caddesi yakınında korunan duvar kesimi görülür.',caption:'Uydu görüntüsü: Google Maps. Görüntü sağlayıcıları: Airbus ve Maxar Technologies.'},
yol:{name:"6 ve 8 numaralı kuleler arasında ne değişti?",x:67,y:25,images:[],text:"Bryer ve Winfield’a göre 1950’lerde açılan yol, planda 6 ve 8 numarayla gösterilen kuleler arasındaki suru ikiye bölmüştür. Yazarlar, yakın çevrede yaşayan bir kişinin anlatımına dayanarak, 7 numarayla gösterdikleri yuvarlak kulenin kalıntılarının da yol çalışması sırasında ortadan kalktığını aktarır (1985, s. 333).",caption:""},
ic:{name:'İçkale',x:25,y:46,images:['deniz.webp','ickale.webp'],text:'Bryer ve Winfield, İçkale’yi denizden yaklaşık 150 metre yüksekte, tepesi düz bir alanda tarif eder. Burada beş yuvarlak kule veya burç bulunduğunu belirtirler (1985, s. 332).',caption:'İçkale’nin iki yönden görünümü · Dron fotoğrafları: Samet Kürkçü.'},
bati:{name:'Aşağı Kale’nin batı suru',x:32,y:34,images:['bati.webp'],text:'Bryer ve Winfield, planda 1 ve 2 ile gösterilen noktalar arasında, surun iç yüzünde dokuz kemer kaydetmiştir (1985, s. 333). Bu ayrıntı, planda bir çizgi olarak izlediğimiz duvarın yapısını anlamamıza yardımcı olur.',caption:'Batı surunun yamaçtaki görünümü · Proje arşivi.'},
burc:{name:'9 numaralı kule',x:78.5,y:20,images:['burc.webp'],text:'Bryer ve Winfield, 9 numaralı kuleyi incelemeleri sırasında ayakta olan en kuzeydeki kule olarak tanımlar (1985, s. 333). Cumhuriyet Caddesi’nde bugün de görülebilen bu yuvarlak kule, tarihsel plan ile günümüz Rize’sini eşleştirmemizi sağlayan en belirgin noktalardan biridir.',caption:'Cumhuriyet Caddesi’ndeki 9 numaralı kule · Proje saha fotoğrafı, 26 Kasım 2026.'}
};
const structures=[
 [
  31.4,
  35.1,
  "Batı surundaki küçük burç yarım daire biçimindeydi."
 ],
 [
  35.2,
  32.9,
  "Bu iki katlı kulenin iç çapı yaklaşık 5 metreydi. Duvarları yer yer 2 metreye yakın kalınlıktaydı."
 ],
 [
  40.3,
  33.5,
  "Dikdörtgen biçimli bu burç, 1 numaralı yarım daire biçimli burçtan biraz daha büyüktü."
 ],
 [
  45.1,
  34.9,
  "Bryer ve Winfield, büyük ve dikdörtgen planlı bir kule tarif eder. İncelemeleri sırasında 5 numaralı kuleye uzanan ana sur duvarı artık görülemiyordu."
 ],
 [
  54.3,
  31.2,
  "Yaklaşık 12 metre uzunluğunda ve 7 metre genişliğindeki bu dikdörtgen kule iki bölmeden oluşuyordu."
 ],
 [
  61,
  26.7,
  "Dikdörtgen kulenin kuzeybatı yüzünde tuğla kemerli bir pencere vardı. Kulenin yaklaşık 2 metre yakınında yuvarlak kemerli bir kapı bulunuyordu."
 ],
 [
  67.6,
  24.6,
  "Bryer ve Winfield, burada yuvarlak bir kulenin bulunduğunu aktarır. Yakında yaşayan bir kişinin anlatımına göre kulenin kalıntıları 1950’lerde yol açılırken ortadan kalkmıştır."
 ],
 [
  72.6,
  22.7,
  "Bu dikdörtgen kuleyi ana sur duvarı iki bölmeye ayırıyordu. Planda kıyı yönünde izlenen bir sonraki yapı 9 numaralı kuledir."
 ],
 [
  78.3,
  20.5,
  "Bryer ve Winfield’ın incelemeleri sırasında ayakta olan en kuzeydeki kuleydi. Yuvarlak gövdesi bugün Cumhuriyet Caddesi’nde görülebilir."
 ]
];
structures.slice(0,8).forEach(([x,y,text],index)=>{
 const number=index+1;
 const id='nokta-'+number;
 const name=number+' numaralı '+([1,3].includes(number)?'burç':'kule');
 parts[id]={name,x,y,images:[],text,caption:'Bryer ve Winfield (1985, s. 333, şek. 118).'};
});
const archivePhotos={"ic":"<figure style=\"margin:1rem 0\"><a href=\"levha-270a.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-270a.webp\" alt=\"Aşağı Kale ve İçkale’nin surlarla çevrili yerleşimden güneye doğru görünümü.\"></a><figcaption>Aşağı Kale ve İçkale’nin surlarla çevrili yerleşimden güneye doğru görünümü. Kaynak: Bryer ve Winfield (1985), levha 270a.</figcaption></figure>","nokta-1":"<figure style=\"margin:1rem 0\"><a href=\"levha-271a.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-271a.webp\" alt=\"1 numaralı burç ile 2 numaralı kulenin dıştan görünümü.\"></a><figcaption>1 numaralı burç ile 2 numaralı kulenin dıştan görünümü. Kaynak: Bryer ve Winfield (1985), levha 271a.</figcaption></figure>","bati":"<figure style=\"margin:1rem 0\"><a href=\"levha-271b.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-271b.webp\" alt=\"Aşağı Kale’nin batı surunun iç yüzündeki kemerler.\"></a><figcaption>Aşağı Kale’nin batı surunun iç yüzündeki kemerler. Kaynak: Bryer ve Winfield (1985), levha 271b.</figcaption></figure>","nokta-2":"<figure style=\"margin:1rem 0\"><a href=\"levha-271c.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-271c.webp\" alt=\"Batı surunun iç yüzündeki kemerler ve 2 numaralı kule.\"></a><figcaption>Batı surunun iç yüzündeki kemerler ve 2 numaralı kule. Kaynak: Bryer ve Winfield (1985), levha 271c.</figcaption></figure>","nokta-5":"<figure style=\"margin:1rem 0\"><a href=\"levha-272a.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-272a.webp\" alt=\"5 numaralı kulenin tuğla kemerleri ve tonozu.\"></a><figcaption>5 numaralı kulenin tuğla kemerleri ve tonozu. Kaynak: Bryer ve Winfield (1985), levha 272a.</figcaption></figure>","nokta-8":"<figure style=\"margin:1rem 0\"><a href=\"levha-272c.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-272c.webp\" alt=\"Surlarla çevrili yerleşimin kuzeybatı ucundaki 8 numaralı kule.\"></a><figcaption>Surlarla çevrili yerleşimin kuzeybatı ucundaki 8 numaralı kule. Kaynak: Bryer ve Winfield (1985), levha 272c.</figcaption></figure>","burc":"<figure style=\"margin:1rem 0\"><a href=\"levha-272b.webp\" target=\"_blank\" rel=\"noopener\"><img loading=\"lazy\" style=\"display:block;max-width:100%;width:auto;max-height:28rem\" src=\"levha-272b.webp\" alt=\"9 numaralı kulenin temelindeki erken dönem taş örgüsü.\"></a><figcaption>9 numaralı kulenin temelindeki erken dönem taş örgüsü. Kaynak: Bryer ve Winfield (1985), levha 272b.</figcaption></figure>"};
el('archive-photo').onclick=e=>{if(e.target.closest('a[href="#genel-gorunum"]')) el('genel-gorunum').open=true};
const options=document.querySelectorAll('[data-id]');
for(const btn of options)btn.onclick=()=>{
 const selected=btn.getAttribute('aria-pressed')!=='true', p=parts[btn.dataset.id];
 for(const b of options)b.setAttribute('aria-pressed',String(selected&&b===btn));
 el('ring').hidden=el('detail').hidden=!selected;
 if(!selected)return;
 const archive=archivePhotos[btn.dataset.id==='duvar789'?'nokta-8':btn.dataset.id]||'';
 el('archive-photo').innerHTML=archive?'<b>Arşiv fotoğrafları</b>'+archive:'';
 if(btn.dataset.id==='bati')el('archive-photo').insertAdjacentHTML('beforeend',archivePhotos['nokta-1']+archivePhotos['nokta-2']);
 Object.assign(el('ring').style,{left:p.x+'%',top:p.y+'%',width:btn.dataset.id==='duvar789'?'15%':'',height:btn.dataset.id==='duvar789'?'7%':'',rotate:btn.dataset.id==='duvar789'?'-8deg':''});
 el('photos').hidden=!p.images.length;el('detail').classList.toggle('text-only',!p.images.length);
 el('photos').replaceChildren(...p.images.map((src,i)=>{const img=new Image();img.src=src;if(btn.dataset.id==='duvar789')img.style.objectFit='contain';img.alt=p.name+' · görünüm '+(i+1);return img}));
 el('photos').scrollLeft=0;el('place').textContent=btn.querySelector('strong').textContent+' · '+btn.querySelector('span').textContent;el('desc').textContent=p.text;el('caption').textContent=(p.images.length?'Güncel görünüm · ':'')+p.caption;el('other').hidden=p.images.length<2;
};
el('other').onclick=()=>{const g=el('photos');g.scrollTo({left:g.scrollLeft>g.clientWidth/2?0:g.clientWidth,behavior:reduced?'instant':'smooth'})};
const towerPositions=["-0.2778m 0.1601m -0.1341m", "-0.2091m 0.1266m -0.1275m", "-0.1015m 0.1146m -0.1293m", "-0.0194m 0.0596m -0.1357m", "0.0895m 0.0371m -0.1208m", "0.2229m -0.0232m -0.0802m", "0.3493m -0.0319m -0.0202m", "0.4841m -0.0692m 0.0301m", "0.7596m -0.1751m -0.0804m"];
function addTowerMarkers(viewer){
 towerPositions.forEach((position,index)=>{
  const number=index+1, marker=document.createElement('button');
  marker.type='button';marker.className='tower';marker.slot='hotspot-tower-'+number;
  marker.dataset.position=position;marker.dataset.normal='0 1 0';
  const label=number+' numaralı '+([1,3].includes(number)?'burç':'kule');
  marker.textContent=String(number);marker.setAttribute('aria-label',label);
  marker.onclick=()=>{
   viewer.cameraTarget=position;
   el('tower-note').textContent=label+' · '+structures[index][2]+' (Bryer ve Winfield, 1985, s. 333, şek. 118).';
  };
  viewer.append(marker);
 });
}
const assetBase='https://cdn.jsdelivr.net/gh/ercankocan/rize-kalesi@0125c30b722366312d65e43514ad517b223a5a59/';
el('load').onclick=async()=>{
 const load=el('load'),stage=el('stage'),status=el('modelstatus');load.disabled=true;status.textContent='3B model yükleniyor…';
 let viewer;
 const fail=()=>{viewer?.remove();stage.querySelector('img').hidden=false;load.disabled=false;load.hidden=false;status.textContent='Model yüklenemedi. Bağlantınızı kontrol edip yeniden deneyebilirsiniz.'};
 try{
 if(!customElements.get('model-viewer'))await import(assetBase+'viewer.js');
 viewer=document.createElement('model-viewer');viewer.alt='Rize Kalesi’nin tarihsel rekonstrüksiyonu';viewer.setAttribute('camera-controls','');viewer.setAttribute('loading','eager');viewer.setAttribute('touch-action','pan-y');
 addTowerMarkers(viewer);viewer.setAttribute('camera-orbit','0deg 47deg 2.8m');
 viewer.addEventListener('load',()=>{load.hidden=true;status.textContent='Modeli döndürmek için sürükleyin.'},{once:true});
 viewer.addEventListener('error',fail,{once:true});stage.querySelector('img').hidden=true;stage.append(viewer);viewer.src=assetBase+'kale.glb';
 }catch{fail()}
};
const api='https://wgobtkspzezvlhepscim.supabase.co/rest/v1/rpc/',publicKey='sb_publishable_oCSetSNQ3yNH-cEOG1JXrQ_KEJoLNKm';
async function rpc(name,body){const res=await fetch(api+name,{method:'POST',headers:{'Content-Type':'application/json',apikey:publicKey},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error(String(res.status));return res}
async function showVisitTotal(){
 try{
  const response=await rpc('rk_karekod_toplami',{});
  const count=await response.json();
  if(Number.isSafeInteger(count)&&count>=0){
   el('visit-total').textContent='Karekod bağlantısı üzerinden ziyaret sayısı: '+count.toLocaleString('tr-TR');
   el('visit-total').hidden=false;
  }
 }catch{/* Toplam okunamazsa görüş formu kullanılabilir. */}
}
let visit;
async function start(){
 if(location.hostname!=='tarihiz.github.io'){el('reply').textContent='Görüş gönderimi ziyaretçi rehberinin yayındaki sürümünde kullanılabilir.';return}
 try{
 visit=sessionStorage.getItem('rk-visit')||crypto.randomUUID();sessionStorage.setItem('rk-visit',visit);
 el('send').disabled=false;el('reply').textContent='';
 if(new URLSearchParams(location.search).get('kaynak')==='karekod'){
  try{await rpc('rk_karekod_kaydet',{oturum:visit})}
  catch{el('visit-total').textContent='Karekod ziyaret sayısı şu anda gösterilemiyor.';return}
 }
 await showVisitTotal();
 }catch{el('reply').textContent='Görüş gönderimi şu anda kullanılamıyor.'}
}
start();
el('feedback').onsubmit=async e=>{e.preventDefault();const value=el('msg').value.trim();if(!value||!visit)return;el('send').disabled=true;
 try{await rpc('rk_ziyaret',{oturum:visit,kaynak:'dogrudan'});await rpc('rk_gorus',{oturum:visit,metin:value});el('msg').value='';el('reply').textContent='Teşekkür ederiz. Görüşünüz proje ekibine ulaştı.'}catch{el('reply').textContent='Görüşünüz kaydedilemedi. Yeniden deneyebilirsiniz.'}finally{el('send').disabled=false}};
const mapViews={
 uydu:['https://cdn.jsdelivr.net/gh/ercankocan/rize-kalesi@0125c30b722366312d65e43514ad517b223a5a59/uydu-rize.jpg','Alan çizimleri eklenmeden önceki uydu görüntüsü.'],
 bindirme:['https://cdn.jsdelivr.net/gh/ercankocan/rize-kalesi@0125c30b722366312d65e43514ad517b223a5a59/plan-rize.jpg','Bryer ve Winfield’ın tarihsel planı güncel uydu görüntüsünün üzerinde.'],
 arazi:['alan-kule.svg','Tarihsel plana göre belirlenen kale alanı ve bu sınır içindeki alan ölçümleri.']
};
const mapButtons=document.querySelectorAll('[data-map]');
for(const button of mapButtons)button.onclick=()=>{
 const [src,caption]=mapViews[button.dataset.map];
 for(const option of mapButtons)option.setAttribute('aria-pressed',String(option===button));
 const labelled=button.dataset.map==='arazi';
 el('land-labelled').hidden=!labelled;el('land-map').hidden=labelled;
 if(!labelled)el('land-map').src=src;
 el('map-full').href=src;el('land-map').alt=caption;el('land-caption').textContent=caption;
};
