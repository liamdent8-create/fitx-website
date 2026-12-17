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
