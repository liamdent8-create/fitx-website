/* FIT X landing pages: shared behaviour. Each page loads its config.js first
   (window.PAGE_CONFIG), then this file. No libraries.

   Preview switches for reviewing (they never change config.js):
     ?earlybird=closed (or open)   see the page with the early bird on or off
     ?now=2027-01-11T09:00         pretend it is that date (countdown, deadlines, bonuses) */
(() => {
  const C = window.PAGE_CONFIG;
  if (!C) return;
  const q = new URLSearchParams(location.search);
  const now = () => (q.get('now') ? new Date(q.get('now')) : new Date());
  const isPh = (v) => typeof v === 'string' && /\{\{[^}]+\}\}/.test(v);
  const money = (n) => '$' + Math.round(n).toLocaleString('en-AU');
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // Text with {{PLACEHOLDERS}} shown in yellow so they're easy to spot.
  const withMarks = (s) => esc(s).replace(/\{\{[^}]+\}\}/g, (m) => `<mark class="ph">${m}</mark>`);

  /* Prices: everything derived from the base prices in config, never hard-coded */
  const p = C.prices || {};
  const wk = p.prepayWeeks ?? 8;
  const keep = 1 - (p.prepayDiscount ?? 0.1);
  const d = {};
  if (p.signatureStudio) {
    d.wasStudio = p.signatureStudio * wk;
    d.prepayStudio = Math.round(d.wasStudio * keep);
    d.prepayStudioOff = d.wasStudio - d.prepayStudio;
    d.minStudioWeekly = p.signatureStudio * p.minTermWeeks;
    d.minStudioUpfront = d.prepayStudio + p.signatureStudio * (p.minTermWeeks - wk);
  }
  if (p.signatureOnline) {
    d.wasOnline = p.signatureOnline * wk;
    d.prepayOnline = Math.round(d.wasOnline * keep);
    d.prepayOnlineOff = d.wasOnline - d.prepayOnline;
    d.minOnlineWeekly = p.signatureOnline * p.minTermWeeks;
    d.minOnlineUpfront = d.prepayOnline + p.signatureOnline * (p.minTermWeeks - wk);
  }
  if (p.premium && p.lockInEntry) {
    d.ebSave = p.lockInEntry - p.earlyBirdEntry;
    d.planLockStudio = p.premium * wk + p.lockInEntry;
    d.planLockStudioEarly = p.premium * wk + p.earlyBirdEntry;
    d.studioMore = d.prepayStudio - d.planLockStudio;
    d.studioMoreEarly = d.prepayStudio - d.planLockStudioEarly;
    d.premiumWeeks = p.premium * wk;
  }
  if (p.strong && p.lockInEntry) {
    d.planLockOnline = p.strong * wk + p.lockInEntry;
    d.planLockOnlineEarly = p.strong * wk + p.earlyBirdEntry;
    d.onlineLess = d.planLockOnline - d.prepayOnline;
    d.onlineMoreEarly = d.prepayOnline - d.planLockOnlineEarly;
    d.strongWeeks = p.strong * wk;
  }
  if (p.premium && p.nutrition) { d.girlStudioSum = p.premium + p.nutrition; d.girlStudioSave = d.girlStudioSum - p.signatureStudio; }
  if (p.strong && p.fuel) { d.girlOnlineSum = p.strong + p.fuel; d.girlOnlineSave = d.girlOnlineSum - p.signatureOnline; }
  const value = (k) => (k in d ? d[k] : p[k]);

  document.querySelectorAll('[data-money]').forEach((el) => {
    const v = value(el.dataset.money);
    if (typeof v === 'number') el.textContent = money(v);
  });
  document.querySelectorAll('[data-num]').forEach((el) => {
    const v = value(el.dataset.num);
    if (typeof v === 'number') el.textContent = String(v);
  });
  document.querySelectorAll('[data-text]').forEach((el) => {
    const v = get(el.dataset.text);
    if (v != null) el.innerHTML = withMarks(v);
  });
  // Links: a {{PLACEHOLDER}} URL is outlined in yellow and goes nowhere yet.
  document.querySelectorAll('[data-href]').forEach((el) => {
    const v = get(el.dataset.href);
    if (!v) return;
    if (isPh(v)) {
      el.setAttribute('href', '#');
      el.classList.add('ph-link');
      el.title = `Link to add: ${v}`;
      el.addEventListener('click', (e) => e.preventDefault());
    } else el.setAttribute('href', v);
  });
  // Any leftover {{PLACEHOLDER}} written straight into the HTML gets the yellow mark too.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (/\{\{[^}]+\}\}/.test(n.nodeValue) && !n.parentElement.closest('mark, script, style') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((n) => {
    const span = document.createElement('span');
    span.innerHTML = withMarks(n.nodeValue);
    n.replaceWith(...span.childNodes);
  });

  /* Hero headline: lines from config so Loz can swap to an alternative */
  const hl = document.querySelector('[data-headline]');
  if (hl && Array.isArray(C.hero?.headline)) {
    hl.innerHTML = C.hero.headline.map((line, i) => `<span class="hl hl--${i + 1}">${esc(line)}</span>`).join('');
  }

  /* Switches: early bird on/off, challenge deadline, bonus deadline */
  const root = document.documentElement;
  const ebParam = q.get('earlybird');
  const ebOpen = ebParam ? ebParam === 'open' : C.earlyBirdOpen !== false;
  const deadline = C.deadline ? new Date(C.deadline) : null;
  const bonusDeadline = C.bonusDeadline ? new Date(C.bonusDeadline) : null;
  const applyDates = () => {
    const t = now();
    const closed = !!deadline && t >= deadline;
    // Once doors close the early bird is over too, whatever the switch says
    root.classList.toggle('eb-open', ebOpen && !closed);
    root.classList.toggle('eb-closed', !ebOpen || closed);
    root.classList.toggle('after-deadline', closed);
    root.classList.toggle('before-deadline', !deadline || t < deadline);
    root.classList.toggle('after-bonus', !!bonusDeadline && t >= bonusDeadline);
  };
  applyDates();

  /* Countdown to the deadline (Australia/Brisbane is UTC+10 all year) */
  const cd = document.querySelectorAll('[data-countdown]');
  const tick = () => {
    applyDates();
    if (!deadline) return;
    const ms = Math.max(0, deadline - now());
    const days = Math.floor(ms / 864e5), hrs = Math.floor((ms % 864e5) / 36e5), mins = Math.floor((ms % 36e5) / 6e4);
    cd.forEach((el) => {
      el.querySelector('[data-unit="d"]').textContent = days;
      el.querySelector('[data-unit="h"]').textContent = hrs;
      el.querySelector('[data-unit="m"]').textContent = mins;
      el.setAttribute('aria-label', `Doors close in ${days} days, ${hrs} hours and ${mins} minutes`);
    });
  };
  if (cd.length) { tick(); setInterval(tick, 30000); }

  /* Studio | Online toggles. Every toggle with the same data-scope stays in sync. */
  const setAudience = (scopeSel, val) => {
    const scope = scopeSel === 'body' ? document.body : document.querySelector(scopeSel);
    if (!scope) return;
    scope.dataset.audience = val;
    document.querySelectorAll(`[data-seg][data-scope="${scopeSel}"] button`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === val)));
  };
  document.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => setAudience(seg.dataset.scope, b.dataset.value)));
    const start = seg.querySelector('button[aria-pressed="true"]') || seg.querySelector('button');
    setAudience(seg.dataset.scope, start.dataset.value);
  });

  /* Router: one panel open in place, its name kept in the URL hash (#new, #member, #online-client) */
  const routes = [...document.querySelectorAll('[data-route]')];
  if (routes.length) {
    const open = (name, scroll) => {
      routes.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.route === name)));
      document.querySelectorAll('[data-panel]').forEach((pnl) => { pnl.hidden = pnl.dataset.panel !== name; });
      if (scroll) document.getElementById('router')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    routes.forEach((b) => b.addEventListener('click', () => {
      history.replaceState(null, '', '#' + b.dataset.route);
      open(b.dataset.route, false);
    }));
    const fromHash = () => {
      const h = location.hash.slice(1);
      if (routes.some((b) => b.dataset.route === h)) { open(h, true); return true; }
      return false;
    };
    if (!fromHash()) open(routes[0].dataset.route, false);
    addEventListener('hashchange', fromHash);
  }

  /* Carousel: arrows, dots, swipe (native scroll) and arrow keys. No autoplay. */
  document.querySelectorAll('[data-carousel]').forEach((car) => {
    const track = car.querySelector('.carousel__track');
    const slides = [...track.children];
    const prev = car.querySelector('[data-prev]'), next = car.querySelector('[data-next]');
    const dots = car.querySelector('.carousel__dots');
    let current = 0;
    const go = (i) => {
      current = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[current].offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Go to slide ${i + 1}`);
      b.addEventListener('click', () => go(i));
      dots.append(b);
    });
    const sync = () => {
      const x = track.scrollLeft;
      let best = 0;
      slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - track.offsetLeft - x) < Math.abs(slides[best].offsetLeft - track.offsetLeft - x)) best = i; });
      current = best;
      [...dots.children].forEach((b, i) => b.setAttribute('aria-current', String(i === best)));
      prev.disabled = x <= 2;
      next.disabled = x >= track.scrollWidth - track.clientWidth - 2;
    };
    prev.addEventListener('click', () => go(current - 1));
    next.addEventListener('click', () => go(current + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    });
    addEventListener('resize', sync);
    sync();
  });

  /* Sticky mobile CTA: appears once the hero buttons scroll out of view */
  const sticky = document.querySelector('.sticky-cta');
  const anchor = document.querySelector('[data-sticky-anchor]');
  if (sticky && anchor && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => sticky.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(anchor);
  }

  /* Analytics: Meta Pixel and GA4 load only once real IDs are in config */
  const a = C.analytics || {};
  if (a.metaPixelId && !isPh(a.metaPixelId)) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', a.metaPixelId);
    window.fbq('track', 'PageView');
  }
  if (a.ga4Id && !isPh(a.ga4Id)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(a.ga4Id)}`;
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', a.ga4Id);
  }
  // Every CTA has data-track="page_section_button". One click event per CTA in both tools.
  const track = (name) => {
    window.fbq?.('trackCustom', name);
    window.gtag?.('event', name, { page: C.page });
    if (q.has('debug')) console.log('track', name);
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el) track(el.dataset.track);
  });
  window.FITX = { config: C, derived: d, track };
})();
