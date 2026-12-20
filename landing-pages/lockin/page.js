/* The Lock In: builds the prize cards from config.js (runs before shared.js). */
(() => {
  const C = window.PAGE_CONFIG;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const val = (v) => (typeof v === 'number' ? '$' + v.toLocaleString('en-AU') : esc(v));
  const box = document.getElementById('prize-cards');
  if (!box) return;
  box.innerHTML = C.prizes.map((p) => `
    <article class="prize">
      <h3>${esc(p.name)}</h3>
      <p class="prize__who">${esc(p.who)}</p>
      <p class="prize__cash">${esc(p.cash)} cash</p>
      <p class="prize__pv">Pack valued at ${val(p.items.reduce((t, [, v]) => t + (typeof v === 'number' ? v : 0), 0))}</p>
      <dl>${p.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${val(v)}</dd></div>`).join('')}</dl>
    </article>`).join('');
})();

/* Enquiry form: load the Jotform URL from config.js and let Jotform resize the frame to fit. */
(() => {
  const f = document.getElementById('ask-frame');
  const url = window.PAGE_CONFIG.links && window.PAGE_CONFIG.links.enquiryForm;
  if (!f || !url) return;
  f.src = url;
  window.addEventListener('message', (e) => {
    if (!/jotform\.com$/.test(new URL(e.origin).hostname) || typeof e.data !== 'string') return;
    const [cmd, h] = e.data.split(':');
    if (cmd === 'setHeight' && +h > 200) f.style.height = (+h + 20) + 'px';
  });
})();
