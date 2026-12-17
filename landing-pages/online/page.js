/* FIT X Online: builds the results slides from config.js (runs before shared.js). */
(() => {
  const C = window.PAGE_CONFIG;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const track = document.querySelector('[data-carousel] .carousel__track');
  if (!track) return;
  track.innerHTML = C.slides.map((s) => {
    if (s.placeholder) return `<li class="carousel__slide result result--ph"><div class="ph-box">${esc(s.placeholder)}</div></li>`;
    if (s.screenshot) return `<li class="carousel__slide result"><img src="${esc(s.screenshot)}" alt="${esc(s.alt || '')}" loading="lazy"></li>`;
    return `<li class="carousel__slide result">
      ${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.alt || '')}" loading="lazy">` : ''}
      <div class="result__body">${s.result ? `<p class="result__res">${esc(s.result)}</p>` : ''}<blockquote>“${esc(s.quote)}”</blockquote><p class="result__name">${esc(s.name)}</p></div>
    </li>`;
  }).join('');
})();
