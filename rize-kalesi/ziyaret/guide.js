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
 'dogu-sur':{planLabel:'Possible line of wall',images:[],text:'Bryer ve Winfield’ın planında İçkale’den kıyıya doğru uzanan muhtemel bir doğu sur hattı gösterilir (1985, şek. 118). Bugün bu güzergâhta ayakta kalan bir sur bölümü görülmez.'},
 'deniz-sur':{planLabel:'Possible line of sea wall',images:[],text:'Bryer ve Winfield’ın planında eski kıyı çizgisi boyunca muhtemel bir deniz suru gösterilir (1985, şek. 118). Bugün bu hat boyunca ayakta kalan bir sur bölümü görülmez.'},
duvar789:{name:'7–8–9 numaralı kuleler boyunca uzanan duvar',x:73,y:23,images:['duvar-7-8-9-dron.webp'],text:'Tarihsel planda 7, 8 ve 9 numaralı kulelerin sıralandığı hat boyunca uzanan sur duvarının bazı bölümleri bugün de ayaktadır. Dron fotoğrafında, Cumhuriyet Caddesi yakınındaki yuvarlak kule ile ona bağlanan duvar kesimi yukarıdan görülür.',caption:'Dron fotoğrafı: Samet Kürkçü.'},
yol:{name:"6 ve 8 numaralı kuleler arasında ne değişti?",x:67,y:25,images:[],text:"Bryer ve Winfield’a göre 1950’lerde açılan yol, planda 6 ve 8 numarayla gösterilen kuleler arasındaki suru ikiye bölmüştür. Yazarlar, yakın çevrede yaşayan bir kişinin anlatımına dayanarak, 7 numarayla gösterdikleri yuvarlak kulenin kalıntılarının da yol çalışması sırasında ortadan kalktığını aktarır (1985, s. 333).",caption:""},
ic:{name:'İçkale',x:25,y:46,images:['deniz.webp?v=20261208','ickale.webp?v=20261208'],text:'Bryer ve Winfield, İçkale’yi denizden yaklaşık 150 metre yüksekte, tepesi düz bir alanda tarif eder. Burada beş yuvarlak kule veya burç bulunduğunu belirtirler (1985, s. 332).',caption:'İçkale’nin iki yönden görünümü · Dron fotoğrafları: Samet Kürkçü.'},
bati:{name:'Aşağı Kale’nin batı suru',x:32,y:34,images:['bati.webp?v=20261208'],text:'Bryer ve Winfield, planda 1 ve 2 ile gösterilen noktalar arasında, surun iç yüzünde dokuz kemer kaydetmiştir (1985, s. 333). Bu ayrıntı, planda bir çizgi olarak izlediğimiz duvarın yapısını anlamamıza yardımcı olur.',caption:'Batı surunun yamaçtaki görünümü · Dron fotoğrafı: Samet Kürkçü.'},
burc:{name:'9 numaralı kule',x:78.5,y:20,images:['burc.webp?v=20261208'],text:'Bryer ve Winfield, 9 numaralı kuleyi incelemeleri sırasında ayakta olan en kuzeydeki kule olarak tanımlar (1985, s. 333). Cumhuriyet Caddesi’nde bugün de görülebilen bu yuvarlak kule, tarihsel plan ile günümüz Rize’sini eşleştirmemizi sağlayan en belirgin noktalardan biridir.',caption:'Cumhuriyet Caddesi’ndeki 9 numaralı kule · Proje saha fotoğrafı, 26 Kasım 2026.'}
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
const archives={
  "ic": {
    "src": "levha-270a.webp",
    "caption": "Aşağı Kale ve İçkale’nin surlarla çevrili yerleşimden güneye doğru görünümü. Kaynak: Bryer ve Winfield (1985), levha 270a.",
    "kind": "Arşiv fotoğrafı"
  },
  "nokta-1": {
    "src": "levha-271a.webp",
    "caption": "1 numaralı burç ile 2 numaralı kulenin dıştan görünümü. Kaynak: Bryer ve Winfield (1985), levha 271a.",
    "kind": "Arşiv fotoğrafı"
  },
  "bati": {
    "src": "levha-271b.webp",
    "caption": "Aşağı Kale’nin batı surunun iç yüzündeki kemerler. Kaynak: Bryer ve Winfield (1985), levha 271b.",
    "kind": "Arşiv fotoğrafı"
  },
  "nokta-2": {
    "src": "levha-271c.webp",
    "caption": "Batı surunun iç yüzündeki kemerler ve 2 numaralı kule. Kaynak: Bryer ve Winfield (1985), levha 271c.",
    "kind": "Arşiv fotoğrafı"
  },
  "nokta-5": {
    "src": "levha-272a.webp",
    "caption": "5 numaralı kulenin tuğla kemerleri ve tonozu. Kaynak: Bryer ve Winfield (1985), levha 272a.",
    "kind": "Arşiv fotoğrafı"
  },
  "nokta-8": {
    "src": "levha-272c.webp",
    "caption": "Surlarla çevrili yerleşimin kuzeybatı ucundaki 8 numaralı kule. Kaynak: Bryer ve Winfield (1985), levha 272c.",
    "kind": "Arşiv fotoğrafı"
  },
  "burc": {
    "src": "levha-272b.webp",
    "caption": "9 numaralı kulenin temelindeki erken dönem taş örgüsü. Kaynak: Bryer ve Winfield (1985), levha 272b.",
    "kind": "Arşiv fotoğrafı"
  }
};
const placeView=el('place-view'), imageView=el('image-view');
const groupButtons=[el('group-0'),el('group-1')];
groupButtons.forEach((tab,index)=>tab.onclick=()=>{
 groupButtons.forEach((other,i)=>{
  other.setAttribute('aria-pressed',String(index===i));
  el('panel-'+i).dataset.current=String(index===i);
 });
});
const placeButtons=[...document.querySelectorAll('.place-group [data-id]')];
let activeButton, media=[], mediaIndex=0;
function graphic(item){
 if(!item.crop){
  const image=new Image();image.src=item.src;image.alt=item.caption;return image;
 }
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const [x,y]=item.crop;
 svg.setAttribute('viewBox',[x-72,y-48,144,96].join(' '));
 svg.setAttribute('role','img');svg.setAttribute('aria-label',item.caption);
 svg.innerHTML='<image href="plan.webp" width="1056" height="704"/><circle cx="'+x+'" cy="'+y+'" r="10" fill="none" stroke="#a03c21" stroke-width="2"/>';
 return svg;
}
function showMedia(){
 const item=media[mediaIndex];el('media-item').replaceChildren(graphic(item));
 el('media-kind').textContent=item.kind;el('caption').textContent=item.caption;
 el('media-next').hidden=media.length<2;
 el('media-next').textContent='Diğer görsel ('+(mediaIndex+1)+'/'+media.length+') →';
}
function selectPlace(button){
 activeButton=button;
 const id=button.dataset.id,p=parts[id];
 el('place').textContent=button.textContent;el('place-state').textContent=button.dataset.state;el('desc').textContent=p.text;
 media=p.images.map(src=>({src,caption:p.caption,kind:'Güncel görünüm'}));
 const keys=id==='bati'?['bati','nokta-1','nokta-2']:[id==='duvar789'?'nokta-8':id];
 for(const key of keys){if(archives[key])media.push(archives[key]);}
 if(p.planLabel)media.push({src:"plan.webp",kind:"Tarihsel plan",caption:"Bryer ve Winfield (1985), şekil 118. Plandaki ifade: “"+p.planLabel+"”."});
 if(!media.length)media.push({crop:[Math.round(p.x*10.56),Math.round(p.y*7.04)],kind:'Tarihsel plan ayrıntısı',caption:'Bryer ve Winfield (1985), şekil 118. İşaretli nokta: '+button.textContent+'.'});
 mediaIndex=0;showMedia();placeView.querySelector('.view-body').scrollTop=0;
 const ring=el('ring');ring.hidden=Boolean(p.planLabel);
 if(!p.planLabel)Object.assign(ring.style,{left:p.x+'%',top:p.y+'%',width:id==='duvar789'?'15%':'',height:id==='duvar789'?'7%':''});
 if(!placeView.open)placeView.showModal();
}
placeButtons.forEach(button=>button.onclick=()=>selectPlace(button));
function stepPlace(step){
 const group=[...activeButton.closest('.place-group').querySelectorAll('[data-id]')];
 selectPlace(group[(group.indexOf(activeButton)+step+group.length)%group.length]);
}
el('place-prev').onclick=()=>stepPlace(-1);el('place-next').onclick=()=>stepPlace(1);
el('media-next').onclick=()=>{mediaIndex=(mediaIndex+1)%media.length;showMedia()};
function openImage(item){
 el('zoom-item').replaceChildren(graphic(item));el('zoom-scroll').classList.remove('magnified');el('zoom-toggle').textContent='Yakınlaştır';imageView.showModal();
}
el('zoom-toggle').onclick=()=>{const on=el('zoom-scroll').classList.toggle('magnified');el('zoom-toggle').textContent=on?'Sığdır':'Yakınlaştır'};
el('media-open').onclick=()=>openImage(media[mediaIndex]);
const planLink=document.querySelector('#plan .sheet + figcaption a');
planLink.onclick=e=>{e.preventDefault();openImage({src:'plan.webp',caption:'Rize Kalesi tarihsel planı'})};
document.querySelector('#plan .sheet img').onclick=()=>planLink.click();
const coastLink=el('genel-gorunum').querySelector('a');
coastLink.onclick=e=>{e.preventDefault();openImage({src:coastLink.href,caption:coastLink.querySelector('img').alt})};
for(const dialog of [placeView,imageView])dialog.querySelector('.dismiss').onclick=()=>dialog.close();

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
