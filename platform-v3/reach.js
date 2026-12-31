(() => {
  const embedded = /Android.*\bwv\b/i.test(navigator.userAgent);
  document.querySelector('.apk-link').hidden = embedded;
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
  function visitorId() {
    const key = 'tarihiz:reach:v1';
    let visitor = localStorage.getItem(key);
    if (!visitor) {
      visitor = crypto.randomUUID();
      localStorage.setItem(key,visitor);
    }
    return visitor;
  }
  form.hidden=false;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(send.disabled || !select.value) return;
    send.disabled=true;
    select.disabled=true;
    try {
      const r=await post({visitor:visitorId(),source:select.value});
      if (!r.saved) throw Error();
      note.textContent='Teşekkürler, yanıtınız kaydedildi.';
    } catch {
      note.textContent='Yanıt kaydedilemedi. Lütfen yeniden deneyin.';
      send.disabled=false;
      select.disabled=false;
    }
  };
})();
