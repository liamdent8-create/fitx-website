/* Hero loop: silent, plays only when reduced motion and data saver are off. The poster photo stays underneath. */
(() => {
  const loop = document.querySelector('[data-hero-loop]');
  if (!loop || navigator.connection?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  loop.preload = 'auto';
  loop.addEventListener('playing', () => loop.classList.add('is-playing'), { once: true });
  loop.play().catch(() => {});
})();

/* FIT X Signature: builds the recipe peek from config.js (runs before shared.js). */
(() => {
  const C = window.PAGE_CONFIG;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const box = document.getElementById('recipes');
  if (!box) return;
  box.innerHTML = C.recipes.map((r) => `
    <li class="recipe">
      ${r.src ? `<img src="${esc(r.src)}" alt="${esc(r.name)} from the FIT X macro recipe book" width="400" height="400" loading="lazy">`
              : '<div class="ph-box" aria-hidden="true">Photo</div>'}
      <p class="recipe__cap">${esc(r.name)}${r.cal ? `<small>${esc(r.cal)} cal · ${esc(r.protein)} protein</small>` : ''}</p>
    </li>`).join('');
})();
