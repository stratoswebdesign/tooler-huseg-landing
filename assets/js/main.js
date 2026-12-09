/* ==========================================================================
   TOOLER Hűségprogram – interakciók
   Függőség nélküli, ~4 KB. Minden funkció JS nélkül is használható
   tartalmat hagy maga után (progresszív javítás).
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- KONFIGURÁCIÓ – itt kell módosítani évente ---------- */
  const CONFIG = {
    // A tooler.com regisztrációs oldala. Az összes CTA ide mutat.
    joinUrl: 'https://tooler.com/landing/husegprogram-2027', // FELTÉTELEZÉS – egyeztetendő
    // UTM paraméterek: utm_content = a gomb helye (hero, mid, final, sticky)
    utm: { utm_source: 'huseg.tooler.com', utm_medium: 'landing', utm_campaign: 'husegprogram-2027' },
    // GA4 esemény neve és Meta Pixel egyéni esemény neve a CTA kattintásra
    ga4Event: 'join_click',
    metaEvent: 'Lead',
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. CTA linkek: URL + UTM + követés ---------- */
  document.querySelectorAll('[data-cta]').forEach((a) => {
    const url = new URL(CONFIG.joinUrl);
    // a landingre érkező UTM-eket továbbadjuk (pl. hirdetésből érkező látogató)
    const incoming = new URLSearchParams(location.search);
    Object.entries(CONFIG.utm).forEach(([k, v]) => url.searchParams.set(k, incoming.get(k) || v));
    url.searchParams.set('utm_content', a.dataset.cta);
    a.href = url.toString();

    a.addEventListener('click', () => {
      const payload = { cta_position: a.dataset.cta, link_url: a.href };
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: CONFIG.ga4Event, ...payload });
      if (typeof window.gtag === 'function') window.gtag('event', CONFIG.ga4Event, payload);
      if (typeof window.fbq === 'function') window.fbq('track', CONFIG.metaEvent, { content_name: 'husegprogram', cta: a.dataset.cta });
    });
  });

  /* ---------- 2. Megjelenési animáció ---------- */
  const reveals = document.querySelectorAll('.reveal, .reveal-x');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- 3. Animált számlálók ---------- */
  // magyar ezres tagolás nem törő szóközzel (1 000), 4 jegyűnél is
  const fmt = (n, mode) => (mode === 'thousands' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n));
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const mode = el.dataset.format;
    if (reduceMotion) { el.textContent = fmt(target, mode); return; }
    const dur = 1400; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * eased), mode);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---------- 4c. Záró „függöny”: GYIK ragad, a záró kártya fölé úszik ---------- */
  const fz = document.querySelector('.final-zone');
  const faq = document.getElementById('gyik');
  if (fz && faq && 'ResizeObserver' in window) {
    const root = document.documentElement;
    root.classList.add('js-curtain');
    const sync = () => {
      root.style.setProperty('--fz-h', fz.offsetHeight + 'px');
      root.style.setProperty('--faq-top', (window.innerHeight - faq.offsetHeight) + 'px');
    };
    new ResizeObserver(sync).observe(fz);
    new ResizeObserver(sync).observe(faq);
    window.addEventListener('resize', sync, { passive: true });
    sync();
  }

  /* ---------- 4b. Határidő-sáv: a zöld vonal a hátralévő időt mutatja ---------- */
  const dl = document.querySelector('[data-deadline]');
  if (dl) {
    const end = new Date(dl.dataset.deadline).getTime();
    const start = new Date(dl.dataset.deadlineStart).getTime();
    const bar = dl.querySelector('[role="progressbar"]');
    const leftEl = dl.querySelector('[data-deadline-left]');
    const now = Date.now();
    const pct = Math.round(Math.min(Math.max((end - now) / (end - start), 0), 1) * 100);
    dl.style.setProperty('--left', pct + '%');
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (leftEl) {
      const days = Math.ceil((end - now) / 86400000);
      leftEl.textContent = days > 1 ? `Már csak ${days} nap` : days === 1 ? 'Ma van az utolsó nap' : 'A jelentkezés lezárult';
    }
  }

  /* ---------- 4. Visszaszámláló a jelentkezési határidőig ---------- */
  const cd = document.querySelector('[data-countdown]');
  if (cd) {
    const end = new Date(cd.dataset.countdown).getTime();
    const units = { d: 86400000, h: 3600000, m: 60000, s: 1000 };
    const out = {}; Object.keys(units).forEach((u) => { out[u] = cd.querySelector(`[data-unit="${u}"]`); });
    const update = () => {
      let left = Math.max(end - Date.now(), 0);
      Object.entries(units).forEach(([u, ms]) => {
        const v = Math.floor(left / ms); left -= v * ms;
        if (out[u]) out[u].textContent = String(v).padStart(2, '0');
      });
      if (end - Date.now() <= 0) { cd.hidden = true; clearInterval(timer); }
    };
    const timer = setInterval(update, 1000); update();
  }

  /* ---------- 5. GYIK: egyszerre egy nyitott kérdés ---------- */
  document.querySelectorAll('[data-faq] details').forEach((d, _, all) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      all.forEach((o) => { if (o !== d) o.open = false; });
      if (typeof window.gtag === 'function') window.gtag('event', 'faq_open', { question: d.querySelector('summary').textContent.trim() });
    });
  });

  /* ---------- 6. Mobilon rögzített CTA: a hero után jelenik meg, a záró CTA-nál eltűnik ---------- */
  const sticky = document.querySelector('[data-sticky-cta]');
  const hero = document.querySelector('.hero');
  const final = document.querySelector('.final');
  if (sticky && hero && 'IntersectionObserver' in window) {
    let heroVisible = true; let finalVisible = false;
    const sync = () => {
      const show = !heroVisible && !finalVisible;
      sticky.classList.toggle('is-visible', show);
      sticky.setAttribute('aria-hidden', String(!show));
      sticky.querySelector('a').tabIndex = show ? 0 : -1;
    };
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }).observe(hero);
    if (final) new IntersectionObserver(([e]) => { finalVisible = e.isIntersecting; sync(); }).observe(final);
  }

  /* ---------- 7. Évszám a láblécben ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- 8. Átnézési mód: ?review=1 kiemeli a véglegesítendő tartalmat ---------- */
  if (new URLSearchParams(location.search).has('review')) document.documentElement.classList.add('review-mode');
})();
