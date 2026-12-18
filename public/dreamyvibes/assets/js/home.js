/* DreamyVibes — motion and scroll choreography */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* (lighter devices get the .lite class from boot.js in <head>, before the first paint) */

  /* which scroll-linked parts are on screen: work is skipped for the ones that are not */
  const onScreen = new WeakMap();
  const seen = el => !el || onScreen.get(el) !== false;
  /* (when one comes on screen, one frame brings it up to date, even if the page has stopped scrolling;
     stepsDone and tick are set up further down, before this can first run) */
  const watch = 'IntersectionObserver' in window
    ? new IntersectionObserver(es => { es.forEach(e => onScreen.set(e.target, e.isIntersecting)); stepsDone = false; tick(); }, { rootMargin: '200px 0px' })
    : null;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const inOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const outCubic = t => 1 - Math.pow(1 - t, 3);

  /* the pointer's position, for the cursor ring */
  const pointer = { cx: -100, cy: -100 };
  addEventListener('pointermove', e => {
    pointer.cx = e.clientX;
    pointer.cy = e.clientY;
  }, { passive: true });

  /* no opening curtain and no sections rising in: the page is all there from the first paint */
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();

  /* ---------- smooth scrolling ----------
     On a computer the mouse wheel glides (Lenis) instead of jumping a step at a time, and links to a
     section of the page glide there too. Phones keep their own touch scrolling, which is already smooth. */
  let lenis = null;
  if (!reduce && finePointer && window.Lenis) {
    lenis = new window.Lenis({ lerp: .1, smoothWheel: true, syncTouch: false, autoRaf: true, anchors: { offset: -72 } });
  }

  /* endless shimmers repaint on every frame, so they only run while near the screen (see home.css) */
  const shimmers = $$('.art-gauri, .dash-mock, .card');   /* .card: the glints and ripples on its picture and its "Make it yours" button */
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-near', e.isIntersecting)), { rootMargin: '15% 0px' });
    shimmers.forEach(el => near.observe(el));
    /* whole sections far from the screen pause every animation in them: petals, branches, ribbon, stamp (home.css .is-far) */
    const far = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-far', !e.isIntersecting)), { rootMargin: '25% 0px' });
    $$('main > section, .footer').forEach(el => far.observe(el));
  } else shimmers.forEach(el => el.classList.add('is-near'));

  /* ---------- the sample RSVP dashboard: its bars fill and a new reply slides in once it is in view ----------
     (home.css draws the bars empty and the reply hidden until .in; nothing had set .in since the scroll reveals
     were removed, so the bars stayed empty) */
  const mock = $('.dash-mock');
  if (mock) {
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { mock.classList.add('in'); io.disconnect(); }
      }, { threshold: .3 });
      io.observe(mock);
    } else mock.classList.add('in');
  }

  /* ---------- card pictures: the sharp picture fades in over its blurred preview once it has arrived ----------
     (a picture already here, as on a return visit, simply shows; home.css .is-wait) */
  $$('.art-photo').forEach(img => {
    if (img.complete) return;
    img.classList.add('is-wait');
    const show = () => img.classList.remove('is-wait');
    img.addEventListener('load', () => {
      /* decoded first, so the fade does not hitch on a phone */
      (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(show);
    }, { once: true });
    img.addEventListener('error', show, { once: true });
  });

  /* ---------- marquees ----------
     The ribbon moves as a CSS animation (home.css). Here: enough copies of the words to fill the screen, and a
     duration for a steady 21 px a second. All copies start together (.is-ready), so they never drift apart. The
     copies are only rebuilt when more are needed: a phone fires "resize" whenever its address bar slides in or
     out, and rebuilding then made the ribbon jump. */
  const SPEED = 21;   /* px a second */
  const marquees = $$('.marquee').map(el => {
    const track = $('.marquee__track', el);
    const m = { el, track, w: 0 };
    m.build = () => {
      const w = track.getBoundingClientRect().width;
      if (!w) return;
      const need = Math.ceil(innerWidth / w) + 1;
      const have = el.querySelectorAll('.marquee__track[data-clone]').length;
      if (Math.abs(w - m.w) > .5) { m.w = w; el.style.setProperty('--marquee-dur', (w / SPEED).toFixed(2) + 's'); }
      if (need === have && el.classList.contains('is-ready')) return;
      el.classList.remove('is-ready');
      $$('.marquee__track[data-clone]', el).forEach(c => c.remove());
      for (let i = 0; i < need; i++) {
        const c = track.cloneNode(true);
        c.dataset.clone = '';
        c.setAttribute('aria-hidden', 'true');
        el.appendChild(c);
      }
      void el.offsetWidth;   /* the copies exist before the animation starts on all of them at once */
      el.classList.add('is-ready');
    };
    return m;
  });
  const buildMarquees = () => marquees.forEach(m => m.build());
  buildMarquees();
  fonts.then(buildMarquees);

  /* ---------- process rail ---------- */
  const stepsWrap = $('#steps');
  const steps = $$('.step');

  /* ---------- collection: tilt + filter ---------- */
  const cards = $$('.card');
  cards.forEach(card => {
    if (!finePointer || reduce) return;
    const art = $('.card__art', card);
    card.addEventListener('pointermove', e => {
      const r = art.getBoundingClientRect();
      const px = clamp((e.clientX - r.left) / r.width);
      const py = clamp((e.clientY - r.top) / r.height);
      art.style.setProperty('--ry', ((px - .5) * 16).toFixed(2) + 'deg');
      art.style.setProperty('--rx', ((.5 - py) * 13).toFixed(2) + 'deg');
      art.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      art.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      art.style.setProperty('--ry', '0deg');
      art.style.setProperty('--rx', '0deg');
    });
  });

  const filters = $$('.filter');
  const countEl = $('#count');
  /* live designs filter by occasion; the "coming soon" card stands in for occasions
     without a design yet, and the bespoke card is always on offer */
  const soonCard = $('[data-soon]');
  const soonList = $('[data-soon-list]');
  const soonNo = $('[data-soon-no]');
  const matches = (card, cat) => cat === 'all' || (card.dataset.cat || '').split(' ').includes(cat);
  /* which cards a category shows (the "coming soon" card fills in when no design matches yet) */
  const plan = cat => {
    const show = new Set(cards.filter(c => c.hasAttribute('data-always') || (c !== soonCard && matches(c, cat))));
    const designs = cards.filter(c => c !== soonCard && !c.hasAttribute('data-always') && show.has(c)).length;
    if (soonCard && (cat === 'all' || designs === 0)) show.add(soonCard);
    return show;
  };
  const applyFilter = cat => {
    let shown = 0;
    cards.forEach(card => {
      if (card.hasAttribute('data-always')) { card.hidden = false; card.classList.add('in'); return; }
      if (card === soonCard) return;
      const match = matches(card, cat);
      card.hidden = !match;
      if (match) { shown++; card.classList.add('in'); }
    });
    if (soonCard) {
      soonCard.hidden = !(cat === 'all' || shown === 0);
      soonCard.classList.add('in');
      const btn = $(`.filter[data-filter="${cat}"]`);
      const name = btn ? btn.firstChild.textContent.trim() : '';
      if (soonList) soonList.textContent = cat === 'all' ? 'Birthday · Business' : name + ' designs';
      if (soonNo) soonNo.textContent = cat === 'all' ? 'More occasions' : name + ' · Coming soon';
    }
    if (countEl) countEl.textContent = String(shown).padStart(2, '0');
  };
  /* switching occasion: cards that leave fade down, cards that stay glide to their new places, and new ones
     rise in one after another. Only opacity and transforms move, so a phone keeps up. (This used to be a page-wide
     view transition, which photographed the whole page and every card first, and froze the page on a phone.) */
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';
  let filterRun = 0;
  const runFilter = async cat => {
    const run = ++filterRun;
    cards.forEach(c => c.getAnimations().forEach(a => { if (a.id === 'filter') a.cancel(); }));
    if (reduce || !('animate' in Element.prototype)) return applyFilter(cat);
    const show = plan(cat);
    const before = cards.filter(c => !c.hidden);
    const leaving = before.filter(c => !show.has(c));
    const fade = (c, frames, opts) => { const a = c.animate(frames, { easing: EASE, ...opts }); a.id = 'filter'; return a; };
    if (leaving.length) {
      await Promise.all(leaving.map(c => fade(c, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(12px) scale(.97)' }],
        { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})));
      if (run !== filterRun) return;
    }
    const first = new Map(before.filter(c => show.has(c)).map(c => [c, c.getBoundingClientRect()]));
    applyFilter(cat);
    leaving.forEach(c => c.getAnimations().forEach(a => { if (a.id === 'filter') a.cancel(); }));
    let k = 0;
    cards.filter(c => !c.hidden).forEach(c => {
      const was = first.get(c);
      if (was) {
        const now = c.getBoundingClientRect();
        const dx = was.left - now.left, dy = was.top - now.top;
        if (Math.abs(dx) > .5 || Math.abs(dy) > .5) fade(c, [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 600 });
      } else {
        fade(c, [{ opacity: 0, transform: 'translateY(22px) scale(.97)' }, { opacity: 1, transform: 'none' }],
          { duration: 620, delay: 70 * k++, fill: 'backwards' });
      }
    });
  };
  filters.forEach(btn => btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    runFilter(btn.dataset.filter);
  }));

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(el => {
      const label = el.firstElementChild;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${(dx * .22).toFixed(1)}px, ${(dy * .34).toFixed(1)}px)`;
        if (label) label.style.transform = `translate(${(dx * .08).toFixed(1)}px, ${(dy * .12).toFixed(1)}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
        if (label) label.style.transform = '';
      });
    });
  }

  /* ---------- cursor ring ---------- */
  const cursor = $('.cursor');
  const cur = { x: -100, y: -100 };
  if (cursor && finePointer && !reduce) {
    addEventListener('pointermove', () => cursor.classList.add('is-on'), { once: true, passive: true });
    document.addEventListener('pointerover', e => {
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .card'));
    }, { passive: true });
    addEventListener('pointerdown', () => cursor.classList.add('is-down'), { passive: true });
    addEventListener('pointerup', () => cursor.classList.remove('is-down'), { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    document.addEventListener('pointerenter', () => cursor.classList.add('is-on'));
  }

  /* ---------- one frame for everything scroll-linked ----------
     It runs only when something changed (a scroll, a resize, the mouse moving), not on every frame for ever:
     a page standing still leaves the phone idle, and nothing competes with the scrolling itself. */
  const nav = $('.nav');
  const bar = $('.progress span');
  const ring = !!(cursor && finePointer && !reduce);
  let vh = innerHeight;
  let geo = {};
  let lastPaintY = -1, navStuck = null, stepsDone = false;
  if (watch && stepsWrap) watch.observe(stepsWrap);

  const measure = () => {
    vh = innerHeight;
    const y = scrollY;
    const top = el => el.getBoundingClientRect().top + y;
    geo = {
      doc: Math.max(1, root.scrollHeight - vh),
      stepsTop: stepsWrap ? top(stepsWrap) : 0,
      stepsH: stepsWrap ? stepsWrap.offsetHeight : 1,
      stepsVertical: steps.length > 1 && steps[1].offsetTop > steps[0].offsetTop + 10
    };
  };
  let leaving = false;   /* set when a template link is tapped (see "opening a template") */
  let queued = false;
  const tick = () => { if (!queued && !leaving) { queued = true; requestAnimationFrame(frame); } };
  const remeasure = () => { measure(); stepsDone = false; tick(); };
  measure();
  addEventListener('resize', () => { buildMarquees(); remeasure(); });
  addEventListener('load', remeasure);
  fonts.then(remeasure);
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body);
  addEventListener('scroll', tick, { passive: true });
  if (ring) addEventListener('pointermove', tick, { passive: true });

  const frame = () => {
    queued = false;
    /* leaving for a template: the veil covers the page, so stop moving it and leave the phone free to load the next one */
    if (leaving) return;
    const y = scrollY;

    const moved = y !== lastPaintY;
    lastPaintY = y;
    if (moved) {
      if (bar) bar.style.transform = `scaleX(${clamp(y / geo.doc).toFixed(4)})`;
      const stuck = y > 40;
      if (nav && stuck !== navStuck) { navStuck = stuck; nav.classList.toggle('is-stuck', stuck); }
    }

    /* process rail fills as it crosses the viewport */
    if (steps.length && (moved || !stepsDone) && seen(stepsWrap)) {
      stepsDone = true;
      const span = geo.stepsVertical ? geo.stepsH * .9 : vh * .42;
      const p = reduce ? 1 : clamp((y + vh * .78 - geo.stepsTop) / span);
      steps.forEach((el, i) => {
        const local = clamp(p * steps.length - i);
        const v = local.toFixed(3);
        if (el._p !== v) { el._p = v; el.style.setProperty('--p', v); }
        el.classList.toggle('is-on', local > (geo.stepsVertical ? .12 : .5));
      });
    }

    /* cursor ring: eases after the pointer, asking for another frame until it has caught up */
    if (ring) {
      cur.x = lerp(cur.x, pointer.cx, .2);
      cur.y = lerp(cur.y, pointer.cy, .2);
      cursor.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`;
      if (Math.abs(pointer.cx - cur.x) > .2 || Math.abs(pointer.cy - cur.y) > .2) tick();
    }
  };
  tick();


  /* ---------- opening a template: fade into its own colour, then go ----------
     The veil fades to the colour the template's opening screen first paints, so the fade carries straight on into
     it with no flash in between. Only the veil moves (one composited fade): the page under it stays still. */
  const veil = document.createElement('div');
  veil.className = 'page-veil';
  veil.setAttribute('aria-hidden', 'true');
  document.body.appendChild(veil);
  /* [the colour the template first paints, the spinner's colour, and (optional) the picture its opening screen
     shows, fetched as soon as the link is touched so it is ready by the time the page opens] */
  const VEILS = {
    'resham-safar': ['#133e32', 'rgba(255, 232, 174, .9)', '/dreamyvibes/templates/wedding/resham-safar/media/cover.webp'],
    'neel-kamal': ['#061735', 'rgba(255, 218, 145, .9)', '/dreamyvibes/templates/wedding/neel-kamal/media/film-first.webp'],
    'mogra-jhula': ['#EED1AF', 'rgba(134, 55, 51, .75)', '/dreamyvibes/templates/wedding/mogra-jhula/media/film-first.webp'],
    'cloud-cradle': ['#E3D0C4', 'rgba(162, 84, 92, .7)', '/dreamyvibes/templates/baby_shower/cloud-cradle/media/film-first.webp'],
    'blossom-palace': ['#E2A79D', 'rgba(107, 30, 58, .7)', '/dreamyvibes/templates/wedding/blossom-palace/media/film-first.webp'],
    'dwarkadhish': ['#06302F', 'rgba(244, 223, 166, .75)', '/dreamyvibes/templates/wedding/dwarkadhish/media/film-first.webp'],
    'srinivasa-kalyanam': ['#2A0407', 'rgba(240, 201, 100, .75)', '/dreamyvibes/templates/wedding/srinivasa-kalyanam/media/film-first.webp'],
    'ring-box': ['#F2E0CA', 'rgba(176, 138, 78, .75)', '/dreamyvibes/templates/engagement/ring-box/media/film-first.webp'],
    'vintage-garden': ['#EBD6C1', 'rgba(138, 74, 76, .7)', '/dreamyvibes/templates/engagement/vintage-garden/media/film-first.webp'],
    'gauri-shankar': ['#3D0711', 'rgba(222, 184, 120, .75)'],
    'padharo-sa': ['#241009', 'rgba(222, 184, 120, .75)'],
    'moonlit-vows': ['#0B1120', 'rgba(217, 196, 154, .75)'],
    'emerald-jharokha': ['#FBF8F1', 'rgba(47, 138, 99, .7)'],
    'ambari': ['#EFDEC5', 'rgba(184, 137, 47, .75)']
  };
  const templateLink = t => {
    const a = t && t.closest && t.closest('a[href*="templates/"]');
    return a && a.target !== '_blank' ? a : null;
  };
  const veilFor = href => VEILS[Object.keys(VEILS).find(k => href.includes(k))] || ['#FFF8F2', 'rgba(168, 72, 95, .7)'];
  /* the template's page starts downloading as soon as a finger or pointer is on the link, so it is (nearly)
     ready by the time the fade ends; so does the picture its opening screen shows, where one is listed (an
     image request works on every phone, unlike a prefetch, which iPhones ignore) */
  const fetched = new Set(), warm = [];
  const prefetch = a => {
    if (!a || fetched.has(a.href)) return;
    fetched.add(a.href);
    const l = document.createElement('link');
    l.rel = 'prefetch'; l.href = a.href; l.as = 'document';
    document.head.appendChild(l);
    const first = veilFor(a.href)[2];
    if (first) { const img = new Image(); img.decoding = 'async'; img.src = first; warm.push(img); }
  };
  ['pointerdown', 'pointerover', 'focusin'].forEach(type =>
    document.addEventListener(type, e => prefetch(templateLink(e.target)), { passive: true }));
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = templateLink(e.target);
    if (!a) return;
    e.preventDefault();
    if (leaving) return;
    prefetch(a);
    const href = a.href;
    const [bg, ink] = veilFor(href);
    veil.style.setProperty('--veil', bg);
    veil.style.setProperty('--veil-ink', ink);
    leaving = true;
    if (lenis) lenis.stop();
    root.classList.add('is-leaving');
    void veil.offsetWidth; /* flush styles so the fade starts on this very tap */
    veil.classList.add('is-on');
    setTimeout(() => { location.href = href; }, reduce ? 60 : 460);
  });
  /* coming back with the browser's back button: lift the veil */
  addEventListener('pageshow', ev => {
    if (!ev.persisted) return;
    leaving = false;
    if (lenis) lenis.start();
    veil.classList.remove('is-on');
    root.classList.remove('is-leaving');
    lastPaintY = -1;
    tick();
  });

})();

/* ---------- video invitations (index.html #videos): filter the films by occasion, and let only one
   play at a time ---------- */
(() => {
  const grid = document.getElementById('vgrid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.vcard')], soon = document.getElementById('vgrid-soon');
  const buttons = [...document.querySelectorAll('.vfilter')];
  buttons.forEach(b => b.addEventListener('click', () => {
    const cat = b.dataset.vfilter;
    buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    let shown = 0;
    cards.forEach(c => {
      const on = cat === 'all' || c.dataset.cat === cat;
      c.hidden = !on;
      if (on) shown++;
      else { const v = c.querySelector('video'); if (v && !v.paused) v.pause(); }
    });
    if (soon) soon.hidden = shown > 0;
  }));
  grid.addEventListener('play', e => {
    grid.querySelectorAll('video').forEach(v => { if (v !== e.target && !v.paused) v.pause(); });
  }, true);
  /* each card is only a picture (thumb.webp, loading="lazy": fetched once the Videos tab is open) and a play
     button, a link to the film. Nothing of a film is downloaded until it is tapped: then the picture makes
     way for a player that starts at once. Without JavaScript the link opens the film itself. */
  grid.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.vcard__play');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const v = document.createElement('video');
    v.className = 'vcard__video';
    v.controls = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.setAttribute('aria-label', a.dataset.label || 'Video invitation');
    const thumb = a.querySelector('img');
    if (thumb) v.poster = thumb.currentSrc || thumb.src;
    v.src = a.href;
    a.replaceWith(v);
    const p = v.play();
    if (p && p.catch) p.catch(() => { /* not allowed to start by itself: the player's own button is there */ });
    v.focus({ preventScroll: true });
  });
})();

/* ---------- the collection's two tabs: website invitations and video invitations. The "Videos" link
   and /#videos open the video tab; arrow keys move between the tabs ---------- */
(() => {
  const tabs = [...document.querySelectorAll('.kind[role="tab"]')];
  if (tabs.length < 2) return;
  const panelOf = t => document.getElementById(t.getAttribute('aria-controls'));
  function select(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panelOf(t);
      if (!p) return;
      p.hidden = !on;
      if (!on) p.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause(); });
    });
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });
  const videoTab = tabs.find(t => t.getAttribute('aria-controls') === 'videos');
  // a link to #videos (the menu, or a shared /#videos address) opens the tab, then scrolls so the
  // tabs sit just under the sticky menu (Lenis's own anchor scroll ignored the panel's scroll margin
  // and hid the tabs under the menu)
  const openVideos = smooth => {
    select(videoTab);
    requestAnimationFrame(() => {
      const y = document.querySelector('.kinds').getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
    });
  };
  // in the capture phase, so Lenis never sees this link
  document.addEventListener('click', e => {
    if (!(e.target.closest && e.target.closest('a[href="#videos"]'))) return;
    e.preventDefault();
    e.stopPropagation();
    history.replaceState(null, '', '#videos');
    openVideos(true);
  }, true);
  if (location.hash === '#videos') openVideos(false);
  window.addEventListener('hashchange', () => { if (location.hash === '#videos') openVideos(true); });
})();
