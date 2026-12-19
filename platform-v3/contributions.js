'use strict';
(() => {
  const dialog = document.querySelector('#contributionDialog');
  const form = document.querySelector('#contributionForm');
  const status = document.querySelector('#contributionStatus');
  const send = document.querySelector('#sendContribution');
  const kind = document.querySelector('#contributionKind');
  let sending = false, submissionId = null;
  function sourceMode() {
    const source = kind.value === 'source';
    document.querySelector('#sourceContributionFields').hidden = !source;
    document.querySelector('#contributionRights').required = source;
    document.querySelector('#contributionProvenance').required = source;
  }
  function open() {
    document.querySelector('#aboutDialog').close();
    dialog.showModal();
  }
  document.querySelector('#contribute').onclick = open;
  document.querySelector('#contributeFromAbout').onclick = open;
  document.querySelector('#closeContribution').onclick = () => { if (!sending) dialog.close(); };
  dialog.addEventListener('cancel', e => { if (sending) e.preventDefault(); });
  kind.onchange = sourceMode;
  sourceMode();
  if (window.TARIHIZ_CONFIG.contributionEnabled !== true) {
    send.disabled = true;
    status.textContent = "Katkı gönderimi henüz açılmadı. Hazırlık tamamlandığında bu formdan paylaşım yapabilirsiniz.";
  }
  // Keep one identifier on transport retries; edits after a failure start a new submission.
  form.addEventListener('input', () => { if (!sending) submissionId = null; });
  form.onsubmit = async e => {
    e.preventDefault();
    if (sending || window.TARIHIZ_CONFIG.contributionEnabled !== true || !form.reportValidity()) return;
    status.dataset.error = 'false';
    const data = new FormData(form);
    const file = data.get('file');
    const isSource = data.get('kind') === 'source';
    if (isSource && !file?.size && !String(data.get('source_url') || '').trim()) {
      status.textContent = 'Bir dosya yükleyin veya kaynak bağlantısı ekleyin.';
      status.dataset.error = 'true'; return;
    }
    if (isSource && file?.size > 5 * 1024 * 1024) {
      status.textContent = 'Dosya 5 MB’tan küçük olmalı.'; status.dataset.error = 'true'; return;
    }
    if (!isSource) ['file','source_url','provenance','rights'].forEach(key => data.delete(key));
    submissionId ||= crypto.randomUUID();
    data.set('id', submissionId);
    const controls = [...form.querySelectorAll('input,textarea,select,button')];
    sending = true; controls.forEach(el => el.disabled = true);
    status.textContent = 'Katkınız gönderiliyor…';
    try {
      const base = window.TARIHIZ_CONFIG.apiBase;
      // Reuse the existing anonymous identity without navigating away from a student's work.
      if (!token) {
        let key = localStorage.getItem(storageKey());
        if (!key) {
          key = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2,'0')).join('');
          localStorage.setItem(storageKey(), key);
        }
        token = (await request('/anonymous-session', {resumeKey:key})).token;
      }
      const endpoint = window.TARIHIZ_CONFIG.contributionApiBase || base.replace(/\/[^/]+\/?$/, '/tarihiz-contributions');
      const response = await fetch(endpoint, {method:'POST',headers:{Authorization:'Bearer '+token},body:data,signal:AbortSignal.timeout(90000)});
      const result = await response.json();
      if (!response.ok || result.status !== 'received') throw Error(result.detail || 'Gönderim tamamlanamadı. Lütfen yeniden deneyin.');
      status.textContent = 'Katkınız alındı. Paylaştığınız içerik incelendikten sonra değerlendirilecektir.\nBaşvuru numarası: '+result.id;
      form.reset(); submissionId = null; sourceMode();
    } catch (error) {
      status.dataset.error = 'true';
      status.textContent = error.name === 'TimeoutError' ? 'Gönderim sonucu alınamadı. Bilgileriniz formda duruyor; yeniden deneyebilirsiniz.' : (error.message || 'Gönderim tamamlanamadı. Yeniden deneyin.');
    } finally { sending = false; controls.forEach(el => el.disabled = false); }
  };
})();
