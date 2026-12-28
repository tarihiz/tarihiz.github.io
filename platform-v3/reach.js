(() => {
  const embedded = /Android.*\bwv\b/i.test(navigator.userAgent);
  document.querySelector('.apk-link').hidden = embedded;
  const qr = new URLSearchParams(location.search).get('ref') === 'qr';
  if (qr) document.querySelector('.brand').href = 'index.html?ref=qr';
  const form = document.querySelector('#discovery');
  const select = form.querySelector('select');
  const send = form.querySelector('button');
  const note = form.querySelector('p');
  async function post(body) {
    const url = new URL('tarihiz-visits', window.TARIHIZ_CONFIG.apiBase);
    const result = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
    if (!result.ok) throw Error('Bağlantı kurulamadı.');
    return result.json();
  }
  async function init() {
    const key = 'tarihiz:reach:v1';
    let visitor = localStorage.getItem(key);
    if (!visitor) {
      visitor = crypto.randomUUID();
      localStorage.setItem(key,visitor);
    }
    const counts = await post({visitor,channel:embedded ? null : qr ? 'qr' : 'web'});
    if (![counts.web,counts.qr].every(n=>Number.isSafeInteger(n)&&n>=0)) return;
    for (const k of ['web','qr']) document.getElementById(k+'Count').textContent=counts[k].toLocaleString('tr-TR');
    document.querySelector('#visits').hidden=false;
    form.hidden=false;
    form.onsubmit=async e=>{
      e.preventDefault();
      if(send.disabled || !select.value) return;
      send.disabled=true;
      select.disabled=true;
      try {
        const r=await post({visitor,source:select.value});
        if (!r.saved) throw Error();
        note.textContent='Teşekkürler, yanıtınız kaydedildi.';
      } catch {
        note.textContent='Yanıt kaydedilemedi. Lütfen yeniden deneyin.';
        send.disabled=false;
        select.disabled=false;
      }
    };
  }
  init().catch(()=>{}); // Never substitute fabricated totals or block the activity.
})();
