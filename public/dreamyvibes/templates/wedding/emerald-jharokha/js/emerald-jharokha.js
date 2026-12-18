/* =====================================================================
   Emerald Jharokha — rendering, the opening, motion and every interaction
   Reads window.INVITE (content.js). Uses GSAP + ScrollTrigger and Lenis
   from ../vendor, and the ornaments from ornaments.js.
   ===================================================================== */
(() => {
  'use strict';

  const D = window.INVITE;
  if (!D) { console.error('Emerald Jharokha: content.js did not load.'); return; }
  const O = window.Ornaments;
  O.mount();

  /* GSAP, ScrollTrigger and Lenis load after this script (so the envelope appears sooner);
     they are attached once every deferred script has run */
  let G = null, ST = null;
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  let reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* a phone or tablet: the opening and the hero take a lighter path where it is costly to draw */
  const touchPhone = matchMedia('(hover: none) and (pointer: coarse)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  /* genuinely low-end phones get a lighter page (html.lite): the test is shared, see assets/lib/dv.js */
  const lite = window.DV.lite;
  let flatTurns = lite;   /* also set if a bending page turn can't keep up on this phone */
  const get = path => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), D);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const svgEl = (html, cls, viewBox) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    if (viewBox) s.setAttribute('viewBox', viewBox);
    if (cls) s.setAttribute('class', cls);
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = html;
    return s;
  };
  let lenis = null;
  let libsDone;
  const libsReady = new Promise(r => { libsDone = r; });
  const attachLibs = () => {
    G = window.gsap || null;
    ST = window.ScrollTrigger || null;
    if (G && ST) {
      G.registerPlugin(ST);
      /* GSAP's frame loop goes to sleep once nothing of its own is moving, but by default it only checks every
         120 frames: after each small change it kept the page drawing (and restyling every animation) for 2 s */
      G.config({ autoSleep: 30 });
      /* phones: the address bar sliding in and out must not re-measure every scroll animation (a big source of jank) */
      ST.config({ ignoreMobileResize: true });
    }
    else reduce = true;   /* without the libraries everything simply fades */
    libsDone();
  };
  if (document.readyState === 'complete') attachLibs();
  else document.addEventListener('DOMContentLoaded', attachLibs, { once: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* =========================================================
     1. Colours, words and the guest's name
     ========================================================= */
  const VARS = { ivory: '--ivory', pearl: '--pearl', emeraldDeep: '--emerald-deep', emerald: '--emerald', sage: '--sage', mintWash: '--mint-wash', antiqueGold: '--antique-gold', ink: '--ink' };
  Object.entries(D.colors || {}).forEach(([k, v]) => {
    if (VARS[k] && /^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(String(v).trim())) root.style.setProperty(VARS[k], v);
  });

  const names = (Array.isArray(D.names) && D.names.length ? D.names : String(D.title || '').split(/\s*&\s*/)).filter(Boolean).slice(0, 2);
  const joiner = D.joiner || '&';
  const title = D.title || names.join(` ${joiner} `);
  const initials = (D.initials && D.initials.length ? D.initials : names.map(n => n.trim()[0])).slice(0, 2);
  const city = D.city || String(D.place || '').split(',').pop().trim();
  const params = new URLSearchParams(location.search);
  const guest = (params.get('to') || params.get('guest') || '').trim().slice(0, 60);
  document.title = (D.meta && D.meta.title) || title;

  $$('[data-text]').forEach(n => {
    const v = get(n.dataset.text);
    if (v == null || v === '') n.hidden = true;
    else n.textContent = v;
  });
  const deadline = (D.rsvp && D.rsvp.deadline) || '';
  $$('[data-h]').forEach(n => {
    const v = get('headings.' + n.dataset.h);
    if (!v) { n.hidden = true; return; }
    n.innerHTML = rich(String(v).replace('{deadline}', deadline));
  });
  $$('.js-guest').forEach(n => { n.textContent = guest || (D.intro && D.intro.guest) || 'our dearest guests'; });
  $$('.js-mono').forEach(n => {
    n.innerHTML = initials.map(c => `<i>${esc(c)}</i>`).join('<b></b>');
  });
  $('#names-label').textContent = names.join(` ${joiner === '&' ? 'and' : joiner} `);
  $('#intro-names').innerHTML = names.map(esc).join(`<em>${esc(joiner)}</em>`);
  $('#footer-names').textContent = names.join(` ${joiner} `);

  /* Devanagari / Gujarati: their fonts load only when the content uses them */
  (() => {
    /* only the letters this invitation uses are downloaded (a few KB instead of ~140 KB) */
    const used = [...new Set(JSON.stringify(D))].join('');
    const deva = used.match(/[ऀ-ॿ]/g);
    const guj = used.match(/[઀-૿]/g);
    const add = (family, chars) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap&text=${encodeURIComponent(chars.join('') + ' ')}`;
      document.head.appendChild(l);
    };
    if (deva) add('Tiro+Devanagari+Sanskrit', deva);
    if (guj) add('Noto+Serif+Gujarati', guj.concat(['।', '॥']));
  })();

  /* =========================================================
     2. Sections: switched off, empty, or on (and their backgrounds)
     ========================================================= */
  const has = {
    shlok: !!(D.shlok && (D.shlok.text || D.shlok.invocation)),
    hosts: !!(D.hosts && D.hosts.length),
    story: !!(D.story && D.story.length),
    events: !!(D.events && D.events.length),
    countdown: !!D.date,
    venue: !!(D.venue && D.venue.name),
    gallery: !!(D.gallery && D.gallery.length),
    family: !!(D.family && D.family.length),
    rsvp: !!D.rsvp
  };
  $$('main > [data-sec]').forEach(s => {
    const k = s.dataset.sec;
    if (k === 'hero') return;
    if ((D.sections || {})[k] === false || !has[k]) s.remove();
  });
  const sections = $$('main > .sec');
  let mint = true;
  sections.forEach(s => {
    if (s.dataset.sec === 'countdown') { s.classList.add('sec--emerald'); mint = false; return; }
    if (mint) s.classList.add('sec--mint');
    mint = !mint;
  });
  const on = k => !!$(`[data-sec="${k}"]`);

  /* each section's way in: veil, fold or slide, never the same twice running
     (decided here, played in setupMotion) */
  (() => {
    let prev = '', alt = 'fold';
    sections.forEach(s => {
      const dark = s.classList.contains('sec--mint') || s.classList.contains('sec--emerald');
      let k = dark ? 'veil' : alt;
      if (k === prev) k = ['veil', 'fold', 'slide'].find(x => x !== prev && x !== (dark ? 'veil' : alt)) || 'slide';
      if (!dark && k === alt) alt = alt === 'fold' ? 'slide' : 'fold';
      prev = k;
      s.dataset.tr = k;
    });
  })();

  /* a garland of white roses across the seam wherever a section slides in over the one before
     (only there, so the roses stay a signature rather than a pattern) */
  sections.forEach(s => {
    if (s.dataset.tr !== 'slide' || s.dataset.sec === 'countdown') return;
    const v = el('img', 'seam');
    v.src = 'images/flora/vine.webp';
    v.alt = '';
    v.width = 1400;
    v.height = 192;
    v.loading = 'lazy';
    v.decoding = 'async';
    v.setAttribute('aria-hidden', 'true');
    s.appendChild(v);
  });

  /* =========================================================
     3. Pictures: 'images/name' → AVIF/WebP at 480 and 1080; or one file
     ========================================================= */
  function picture(src, alt, sizes = '(min-width: 900px) 40vw, 90vw', eager = false) {
    const img = el('img');
    img.alt = alt || '';
    img.decoding = 'async';
    if (!eager) img.loading = 'lazy';
    if (/\.(jpe?g|png|webp|avif|gif)(\?.*)?$/i.test(src)) { img.src = src; return img; }
    const pic = el('picture');
    for (const [type, ext] of [['image/avif', 'avif'], ['image/webp', 'webp']]) {
      const s = el('source');
      s.type = type;
      s.srcset = `${src}-480.${ext} 480w, ${src}-1080.${ext} 1080w`;
      s.sizes = sizes;
      pic.appendChild(s);
    }
    img.src = `${src}-1080.webp`;
    pic.appendChild(img);
    return pic;
  }
  /* a photo set in the window of the emerald-and-gold floral frame (gold roses, emerald leaves and pearls) */
  function framedPhoto(photo, alt, mono, sizes, focus) {
    const wrap = el('div', 'mframe');
    const win = el('div', 'mframe__win');
    if (photo) {
      win.appendChild(picture(photo, alt, sizes));
      if (focus) $('img', win).style.objectPosition = focus;
    } else {
      const m = el('div', 'mframe__mono', mono || '');
      m.setAttribute('aria-hidden', 'true');
      win.appendChild(m);
    }
    const art = el('img', 'mframe__art');
    art.src = 'images/flora/frame-emerald-floral.webp';
    art.alt = '';
    art.loading = 'lazy';
    art.decoding = 'async';
    art.setAttribute('aria-hidden', 'true');
    wrap.append(win, art);
    return wrap;
  }
  /* a photo on an ivory mat with a fine gold double rule, set slightly askew like a print in an album */
  function matPhoto(photo, alt, sizes) {
    const wrap = el('div', 'mat-photo');
    const inner = el('div', 'mat-photo__img');
    inner.appendChild(picture(photo, alt, sizes));
    wrap.appendChild(inner);
    return wrap;
  }
  function archLine() {
    const a = O.arch(324, 424, { open: true });
    const s = svgEl(`<path d="${a.d}"/dreamyvibes/><g transform="translate(162 -3)" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">${O.lotus(.5)}</g>`, 'arch-photo__line', '0 0 324 424');
    s.setAttribute('preserveAspectRatio', 'none');
    return s;
  }
  const lotusSvg = s => `<g transform="translate(0 4)">${O.lotus(s)}</g>`;
  $$('#shlok-lotus, .js-lotus').forEach(g => { g.innerHTML = lotusSvg(1.2); });

  /* =========================================================
     5. Hero: the arch frame and the names (drawn in gold later)
     ========================================================= */
  const heroArch = $('#hero-arch');
  const drawHeroArch = () => {
    const box = heroArch.parentElement.getBoundingClientRect();
    const w = Math.round(box.width), h = Math.round(box.height);
    if (!w || !h) return;
    heroArch.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const lobes = w > 600 ? 6 : 4;
    const a = O.arch(w, h, { open: true, lobes, r: .6 });
    const b = O.arch(w, h, { open: true, lobes, r: .6, inset: 9 });
    heroArch.innerHTML = `<path d="${a.d}"/dreamyvibes/><path class="is-faint" d="${b.d}"/>
      <g transform="translate(${w / 2} -2)" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">${O.lotus(.8)}</g>
      <path d="M0 ${h}h22M${w} ${h}h-22" />`;
  };
  /* drawn by the ResizeObserver at the end of this script, once the page has been laid out */
  if (!('ResizeObserver' in window)) drawHeroArch();

  const namesSvg = $('#names-svg');
  let namesDrawn = false;
  let nameParts = [];
  function buildNames() {
    const row = innerWidth >= 700 && names.length === 2 && (names[0].length + names[1].length) <= 18;
    namesSvg.classList.toggle('is-row', row);
    const FS = 100;
    const pieces = names.length === 2 ? [[names[0], 'nm'], [joiner, 'nm nm--join'], [names[1], 'nm']] : [[names[0], 'nm']];
    namesSvg.innerHTML = '<defs></defs>';
    const defs = namesSvg.firstChild;
    nameParts = pieces.map(([txt, cls], i) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', cls);
      const size = cls.includes('join') ? FS * .56 : FS;
      g.innerHTML = `<text class="nm__fill" font-size="${size}" text-anchor="middle">${esc(txt)}</text><text class="nm__stroke" font-size="${size}" text-anchor="middle">${esc(txt)}</text>`;
      namesSvg.appendChild(g);
      return { g, size, i };
    });
    /* layout: one row on wide screens, otherwise stacked */
    if (row) {
      const widths = nameParts.map(p => p.g.getBBox().width);
      const gap = FS * .16;
      const total = widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1);
      let x = -total / 2;
      nameParts.forEach((p, i) => {
        const cx = x + widths[i] / 2;
        $$('text', p.g).forEach(t => { t.setAttribute('x', cx); t.setAttribute('y', p.size === FS ? 0 : -FS * .06); });
        x += widths[i] + gap;
      });
    } else {
      let y = 0;
      nameParts.forEach(p => {
        $$('text', p.g).forEach(t => { t.setAttribute('x', 0); t.setAttribute('y', y); });
        y += p.size === FS ? FS * .7 : FS * .82;
      });
    }
    const bb = namesSvg.getBBox();
    const pad = FS * .12;
    namesSvg.setAttribute('viewBox', `${bb.x - pad} ${bb.y - pad} ${bb.width + pad * 2} ${bb.height + pad * 2}`);
    /* a soft left-to-right sweep per part, so the gold writes itself */
    nameParts.forEach((p, i) => {
      const b = p.g.getBBox();
      const id = `nm-mask-${i}`;
      defs.insertAdjacentHTML('beforeend',
        `<linearGradient id="${id}-g"><stop offset="0" stop-color="#fff"/dreamyvibes/><stop offset=".72" stop-color="#fff"/dreamyvibes/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
         <mask id="${id}" maskUnits="userSpaceOnUse" x="${b.x - 40}" y="${b.y - 40}" width="${b.width + 80}" height="${b.height + 80}">
           <rect class="nm-sweep" x="${b.x - 40}" y="${b.y - 40}" width="${b.width * 1.5 + 80}" height="${b.height + 80}" fill="url(#${id}-g)"/></mask>`);
      p.stroke = $('.nm__stroke', p.g);
      p.fill = $('.nm__fill', p.g);
      p.stroke.setAttribute('mask', `url(#${id})`);
      p.sweep = $(`#${id} .nm-sweep`, defs);
      p.sweepW = b.width * 1.5 + 80;
    });
    setNamesState(namesDrawn ? 1 : 0);
  }
  function setNamesState(done) {
    nameParts.forEach(p => {
      p.stroke.style.strokeDasharray = '1800';
      p.stroke.style.strokeDashoffset = done ? '0' : '1800';
      p.stroke.style.opacity = done ? '.35' : '1';
      p.fill.style.opacity = done ? '1' : '0';
      p.sweep.setAttribute('transform', `translate(${done ? 0 : -p.sweepW} 0)`);
    });
  }
  const fontsReady = (document.fonts && document.fonts.load)
    ? Promise.race([document.fonts.load('100px "Great Vibes"'), new Promise(r => setTimeout(r, 2500))]).catch(() => {})
    : Promise.resolve();
  /* the names (hidden until the card opens) are built at the next quiet moment once their font is in, so the
     opening screen appears and settles first; the opening waits for them if the guest is very quick */
  const whenIdle = fn => new Promise(done => {
    const run = () => { fn(); done(); };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1200 }); else setTimeout(run, 200);
  });
  const namesReady = fontsReady.then(() => whenIdle(buildNames));
  let lastRow = innerWidth >= 700;
  addEventListener('resize', () => {
    const row = innerWidth >= 700;
    if (row !== lastRow) { lastRow = row; namesReady.then(buildNames); }
  });

  /* =========================================================
     6. Shlok, hosts, story
     ========================================================= */
  if (on('hosts')) {
    const list = $('#hosts');
    list.classList.toggle('is-single', D.hosts.length === 1);
    D.hosts.forEach((h, i) => {
      if (i > 0) { const amp = el('p', 'hosts__amp', joiner); amp.setAttribute('aria-hidden', 'true'); amp.dataset.reveal = ''; list.appendChild(amp); }
      const fig = el('article', 'host');
      fig.dataset.reveal = '';
      fig.appendChild(framedPhoto(h.photo, h.alt, (h.name || '?').trim()[0], '(min-width: 700px) 200px, 50vw', h.focus));
      if (h.role) fig.appendChild(el('p', 'eyebrow host__role', h.role));
      fig.appendChild(el('h3', 'host__name', h.name || ''));
      if (h.note) fig.appendChild(el('p', 'host__note', h.note));
      list.appendChild(fig);
    });
  }

  if (on('story')) {
    const list = $('#story-list');
    D.story.forEach(ch => {
      const li = el('li', 'chapter');
      li.dataset.reveal = '';
      const node = el('span', 'chapter__node');
      node.appendChild(svgEl(`<path d="${O.bud}" transform="translate(11.5 15) scale(1.3)" fill="var(--ivory)" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>`, null, '0 0 23 30'));
      li.appendChild(node);
      if (ch.photo) {
        const ph = el('div', 'chapter__photo');
        ph.appendChild(matPhoto(ch.photo, ch.alt, '(min-width: 900px) 300px, 76vw'));
        li.appendChild(ph);
      }
      const b = el('div', 'chapter__body');
      if (ch.when) b.appendChild(el('p', 'eyebrow chapter__when', ch.when));
      b.appendChild(el('h3', 'chapter__title', ch.title || ''));
      if (ch.text) b.appendChild(el('p', 'chapter__text', ch.text));
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  /* =========================================================
     7. Events: tarot cards
     ========================================================= */
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const EVENTS = D.events || [];
  if (on('events')) {
    const track = $('#events-track');
    EVENTS.forEach((ev, i) => {
      const card = el('article', 'tarot');
      card.id = `ev-${ev.key}`;
      card.setAttribute('aria-label', `${ev.name}, ${[ev.day, ev.date].filter(Boolean).join(' ')}`);
      const inner = el('div', 'tarot__inner');
      const back = el('div', 'tarot__face tarot__back');
      back.setAttribute('aria-hidden', 'true');
      const bs = svgEl('<use href="#o-tarot-back"/>', null, '0 0 200 320');
      bs.setAttribute('preserveAspectRatio', 'none');
      back.appendChild(bs);
      const front = el('div', 'tarot__face tarot__front');
      front.appendChild(el('span', 'tarot__num', ROMAN[i] || String(i + 1)));
      const art = el('div', 'tarot__arch arch-photo');
      const clip = el('div', 'arch-photo__clip');
      if (ev.photo) clip.appendChild(picture(ev.photo, ev.alt, '140px'));
      else {
        const icon = O.emblems.includes(ev.icon) ? ev.icon : (O.emblems.includes(ev.key) ? ev.key : 'puja');
        clip.appendChild(svgEl(`<use href="#e-${icon}"/>`, 'emblem', '0 0 64 64'));
      }
      art.appendChild(clip);
      art.appendChild(archLine());
      front.appendChild(art);
      front.appendChild(el('h3', 'tarot__name', ev.name));
      if (ev.tagline) front.appendChild(el('p', 'tarot__tag', ev.tagline));
      const dl = el('dl', 'tarot__rows');
      const row = (k, v, extra) => {
        if (!v) return;
        const d = el('div');
        d.append(el('dt', null, k));
        const dd = el('dd');
        if (Array.isArray(v)) v.filter(Boolean).forEach((t, j) => { if (j) dd.appendChild(el('br')); dd.appendChild(document.createTextNode(t)); });
        else dd.textContent = v;
        if (extra) dd.appendChild(extra);
        d.append(dd);
        dl.appendChild(d);
      };
      row('Date', [ev.day, ev.date]);
      row('Time', ev.time);
      row('Venue', ev.venue);
      let sw = null;
      if (ev.swatches && ev.swatches.length) {
        sw = el('span', 'swatches');
        sw.setAttribute('aria-hidden', 'true');
        ev.swatches.slice(0, 4).forEach(c => { const s = el('i'); s.style.background = c; sw.appendChild(s); });
      }
      row('Dress code', ev.dress, sw);
      front.appendChild(dl);
      if (ev.start) {
        const b = el('button', 'tarot__cal', 'Add to calendar');
        b.type = 'button';
        b.setAttribute('aria-label', `Add ${ev.name} to your calendar`);
        b.addEventListener('click', () => downloadIcs([ev], ev.key));
        front.appendChild(b);
      }
      inner.append(back, front);
      card.appendChild(inner);
      const shine = el('span', 'tarot__shine');
      shine.setAttribute('aria-hidden', 'true');
      shine.appendChild(el('i'));
      card.appendChild(shine);
      track.appendChild(card);
    });
  }

  /* calendar files (.ics) for one event or all of them (assets/lib/dv.js writes the file) */
  function downloadIcs(list, name) {
    const where = [D.venue && D.venue.name, D.venue && D.venue.address].filter(Boolean).join(', ') || D.place || '';
    DV.calendar(list.filter(e => e.start).map(e => ({
      uid: `${e.key}-${encodeURIComponent(title).slice(0, 40)}`,
      start: e.start,
      end: e.end,
      title: `${e.name} · ${title}`,
      location: [e.venue, where].filter(Boolean).join(', '),
      description: [e.tagline, e.dress && `Dress code: ${e.dress}`].filter(Boolean).join('\n')
    })), name || 'celebrations', 'Emerald Jharokha');
    toast('Calendar file ready: open it to add the date');
  }
  const calAll = $('#cal-all');
  if (calAll) {
    if (EVENTS.some(e => e.start)) calAll.addEventListener('click', () => downloadIcs(EVENTS, 'celebrations'));
    else calAll.parentElement.remove();
    calAll.querySelector('span').textContent = EVENTS.length === 1 ? 'Add to calendar' : 'Save all the dates';
  }

  /* =========================================================
     8. Countdown: gold digits that roll
     ========================================================= */
  if (on('countdown')) {
    const cd = $('#cd');
    /* the digits roll (a transition every second) only while the countdown is near the screen: elsewhere
       they change without the roll, which kept the whole page redrawing nearly all the time */
    if (cd) DV.onScreen([cd], 'is-near', '0px');
    const target = new Date(D.date).getTime();
    const DAY = 864e5;
    const firstDays = Math.max(0, Math.floor((target - Date.now()) / DAY));
    const units = [
      ['d', 'Days', Math.max(2, String(firstDays).length)],
      ['h', 'Hours', 2], ['m', 'Minutes', 2], ['s', 'Seconds', 2]
    ];
    const strips = {};
    units.forEach(([k, label, n], i) => {
      if (i) { const sep = el('span', 'cd__sep'); sep.setAttribute('aria-hidden', 'true'); cd.appendChild(sep); }
      const u = el('div', 'cd__unit');
      const digits = el('span', 'cd__digits');
      digits.setAttribute('aria-hidden', 'true');
      strips[k] = [];
      for (let j = 0; j < n; j++) {
        const odo = el('span', 'odo');
        const strip = el('span', 'odo__strip');
        /* a 9 above the 0 lets 0 → 9 roll on in the same direction */
        ['9', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach(c => strip.appendChild(el('span', null, c)));
        strip.dataset.v = '-1';
        odo.appendChild(strip);
        digits.appendChild(odo);
        strips[k].push(strip);
      }
      u.append(digits, el('span', 'cd__label', label));
      cd.appendChild(u);
    });
    const setDigit = (strip, d) => {
      const prev = Number(strip.dataset.v);
      if (prev === d) return;
      strip.dataset.v = d;
      if (prev === 0 && d === 9 && !reduce) {
        strip.style.transform = 'translateY(0em)';
        const snap = () => {
          strip.removeEventListener('transitionend', snap);
          if (strip.dataset.v !== '9') return;
          strip.classList.add('is-snap');
          strip.style.transform = 'translateY(-10em)';
          void strip.offsetHeight;
          strip.classList.remove('is-snap');
        };
        strip.addEventListener('transitionend', snap);
        return;
      }
      /* the first digits are placed without the roll: the snap is lifted on the next frame (forcing a reflow here,
         once for every digit, held up the page's start) */
      if (prev === -1) { strip.classList.add('is-snap'); strip.style.transform = `translateY(-${d + 1}em)`; requestAnimationFrame(() => requestAnimationFrame(() => strip.classList.remove('is-snap'))); return; }
      strip.style.transform = `translateY(-${d + 1}em)`;
    };
    const setUnit = (k, v) => {
      const s = String(v).padStart(strips[k].length, '0').slice(-strips[k].length);
      strips[k].forEach((strip, i) => setDigit(strip, Number(s[i])));
    };
    let lastLabel = '';
    const tick = () => {
      let diff = target - Date.now();
      if (diff <= 0) {
        cd.hidden = true;
        const after = $('#cd-after');
        after.textContent = (D.headings && D.headings.countdown && D.headings.countdown.after) || 'The celebrations have begun';
        after.hidden = false;
        clearInterval(timer);
        return;
      }
      const d = Math.floor(diff / DAY); diff -= d * DAY;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      setUnit('d', d); setUnit('h', h); setUnit('m', m); setUnit('s', s);
      const label = `${d} days, ${h} hours and ${m} minutes to go`;
      if (label !== lastLabel) { lastLabel = label; cd.setAttribute('aria-label', label); }
    };
    const timer = setInterval(tick, 1000);
    tick();
    const bg = el('div', 'countdown__bg');
    bg.setAttribute('aria-hidden', 'true');
    bg.appendChild(svgEl('<use href="#o-mandala"/>', null, '0 0 360 360'));
    $('#countdown').prepend(bg);
  }

  /* =========================================================
     9. Venue
     ========================================================= */
  if (on('venue')) {
    const V = D.venue;
    const q = V.mapsQuery || [V.name, V.address].filter(Boolean).join(', ');
    $('#directions').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);
    const ph = $('#venue-photo');
    if (V.photo) ph.appendChild(framedPhoto(V.photo, V.alt, null, '(min-width: 900px) 260px, 56vw', V.focus));
    else ph.remove();
    const notes = $('#venue-notes');
    (V.notes || []).forEach(n => {
      const d = el('div');
      d.append(el('dt', null, n.label), el('dd', null, n.text));
      notes.appendChild(d);
    });
    if (!(V.notes || []).length) notes.remove();
  }

  /* =========================================================
     10. Gallery: a photo book that turns its own pages
         Two pages open side by side from 700px, one page below.
         The pages turn on their own while the book is on screen;
         hovering, focusing, swiping or pressing a button gives
         the guest the reins for a while.
     ========================================================= */
  const GALLERY = D.gallery || [];
  let bookShow = null;   /* (photo index) → open the book at that photo at once (the lightbox uses it) */
  if (on('gallery')) {
    const book = $('#book'), stage = $('#book-stage'), body = $('#book-body'), pips = $('#book-pips');
    const prevBtn = $('#book-prev'), nextBtn = $('#book-next'), playBtn = $('#book-play');
    const wide = matchMedia('(min-width: 700px)');
    const TURN = 1250, STAGGER = 140, DWELL = 4000, DWELL_EDGE = 3000, IDLE_AFTER_USER = 9000, OPEN_DELAY = 350;
    const two = n => String(n).padStart(2, '0');
    let spread = false, faces = [], leaves = [], k = 0, max = 0, seq = 0, warmed = false;

    /* the run of pages: cover, (endpaper), the photos, a closing page, (endpaper), (back cover) */
    function facesFor(sp) {
      const f = [{ t: 'cover' }];
      if (sp) f.push({ t: 'endpaper' });
      GALLERY.forEach((g, i) => f.push({ t: 'photo', i }));
      f.push({ t: 'end' });
      if (sp) {
        if (f.length % 2 === 0) f.push({ t: 'endpaper' });
        f.push({ t: 'back' });
      }
      return f;
    }
    function face(fc, back) {
      const p = el('div', 'page' + (back ? ' page--back' : ''));
      if (fc.t === 'photo') {
        const g = GALLERY[fc.i];
        const inn = el('div', 'page__in');
        const b = el('button', 'page__photo' + (fc.i % 3 === 1 ? ' page__photo--arch' : ''));
        b.type = 'button';
        b.dataset.i = fc.i;
        b.setAttribute('aria-label', `Open photo ${fc.i + 1} of ${GALLERY.length}${g.caption ? `: ${g.caption}` : ''}`);
        b.appendChild(picture(g.photo, g.alt, spread ? '(min-width: 1100px) 380px, 42vw' : '90vw'));
        b.addEventListener('click', () => openLightbox(fc.i));
        inn.appendChild(b);
        if (g.caption) inn.appendChild(el('p', 'page__cap', g.caption));
        inn.appendChild(el('p', 'page__no', `— ${two(fc.i + 1)} —`));
        p.appendChild(inn);
      } else if (fc.t === 'cover' || fc.t === 'back') {
        p.classList.add('page--cover');
        p.appendChild(svgEl('<use href="#o-mandala"/>', 'cover__mandala', '0 0 360 360'));
        p.appendChild(el('div', 'cover__frame'));
        const inn = el('div', 'cover__in');
        if (fc.t === 'cover') {
          const eb = get('headings.gallery.eyebrow');
          if (eb) inn.appendChild(el('p', 'cover__eyebrow', eb));
          const nm = el('p', 'cover__names');
          nm.innerHTML = names.map(esc).join(`<em>${esc(joiner)}</em>`);
          inn.appendChild(nm);
          inn.appendChild(el('span', 'cover__rule'));
          if (D.dateShort) inn.appendChild(el('p', 'cover__date', D.dateShort));
        } else inn.appendChild(el('p', 'cover__mono', initials.join('')));
        p.appendChild(inn);
      } else if (fc.t === 'end') {
        p.classList.add('page--end');
        const inn = el('div', 'page__in');
        const img = el('img', 'page__end-flora');
        img.src = 'images/flora/bouquet.webp';
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        inn.appendChild(img);
        inn.appendChild(el('p', 'page__end-text', get('headings.gallery.end') || 'and many more to come'));
        if (D.hashtag) inn.appendChild(el('p', 'page__end-sub', D.hashtag));
        p.appendChild(inn);
      } else if (fc.t === 'endpaper') p.classList.add('page--endpaper');
      return p;
    }
    /* which faces are open at state s: the left and right page, or the one page */
    const shown = s => spread ? [2 * s - 1, 2 * s] : [s];
    const stateOf = i => {
      const f = faces.findIndex(x => x.t === 'photo' && x.i === i);
      return f < 0 ? 0 : spread ? Math.ceil(f / 2) : f;
    };
    function label(s) {
      const ph = shown(s).map(f => faces[f]).filter(x => x && x.t === 'photo').map(x => x.i + 1);
      if (ph.length) return ph.length > 1 ? `Photos ${ph[0]} and ${ph[1]}` : `Photo ${ph[0]}`;
      return s === 0 ? 'The cover' : 'The last page';
    }

    function build() {
      spread = wide.matches;
      book.classList.toggle('book--spread', spread);
      book.classList.toggle('book--single', !spread);
      faces = facesFor(spread);
      body.textContent = '';
      leaves = [];
      const n = spread ? faces.length / 2 : faces.length;
      for (let j = 0; j < n; j++) {
        const leaf = el('div', 'leaf');
        const fi = spread ? 2 * j : j;
        const front = face(faces[fi], false);
        const back = face(spread ? faces[fi + 1] : { t: 'verso' }, true);
        front.dataset.f = fi;
        back.dataset.f = spread ? fi + 1 : -1;
        leaf.append(front, back);
        leaf.style.zIndex = n - j;
        body.appendChild(leaf);
        leaves.push(leaf);
      }
      k = 0;
      max = spread ? n : n - 1;
      pips.textContent = '';
      for (let s = 0; s <= max; s++) {
        const li = el('li');
        const b = el('button');
        b.type = 'button';
        b.setAttribute('aria-label', label(s));
        b.addEventListener('click', () => user(() => go(s)));
        li.appendChild(b);
        pips.appendChild(li);
      }
      update();
      if (warmed) warm();   /* rebuilt (the screen crossed 700px): load the new pages' photos straight away too */
    }

    /* a leaf comes to rest: turned leaves stack up on the left, the rest on the right */
    function settle(j) {
      const leaf = leaves[j];
      leaf.style.zIndex = leaf.classList.contains('is-flipped') ? j + 1 : leaves.length - j;
    }
    /* the bending turn: the sheet becomes two hinged halves. The half at the spine swings over; the outer half
       leads as the page is lifted and trails a little as it falls, so the paper curves like a real page.
       Everything runs as Web Animations on transform and opacity, so the phone's GPU does the work. */
    const BEND = [0, -50, -20, 20, 0];                    /* the outer half's extra swing, through the turn (degrees) */
    const SHADE_IN = [0, .3, .34, .22, 0], SHADE_OUT = [0, .62, .42, .5, 0];
    const OFFS = [0, .26, .55, .82, 1];
    function foldTurn(leaf, flip, tok, j) {
      const w = leaf.offsetWidth, half = w / 2;
      const [front, back] = leaf.children;
      const shades = [];
      const face = (src, left, isBack, side, outer) => {
        const f = el('div', 'fold__face' + (isBack ? ' fold__face--back' : ''));
        const c = src.cloneNode(true);
        c.classList.add('fold__page');
        c.removeAttribute('data-f');
        c.style.left = left + 'px';
        c.style.width = w + 'px';
        const s = el('i', 'fold__shade fold__shade--' + side);
        shades.push([s, outer]);
        f.append(c, s);
        return f;
      };
      const outer = el('div', 'fold__seg fold__seg--outer');
      outer.append(face(front, 1 - half, false, 'l', true), face(back, 0, true, 'r', true));   /* the outer half starts a pixel early (see .fold__seg--outer) */
      const inner = el('div', 'fold__seg');
      inner.append(face(front, 0, false, 'r', false), face(back, -half, true, 'l', false), outer);
      inner.inert = true;
      leaf.classList.add('is-folding');
      leaf.classList.toggle('is-flipped', flip);   /* the end state; the animation below plays over it */
      leaf.appendChild(inner);

      const dir = flip ? 1 : -1;
      const ang = flip ? [0, -28, -95, -160, -180] : [-180, -152, -85, -20, 0];
      const opt = { duration: TURN, easing: 'cubic-bezier(.42,.06,.34,1)', fill: 'both' };
      const anims = [
        leaf.animate(ang.map((a, i) => ({ transform: `rotateY(${a}deg)`, offset: OFFS[i] })), opt),
        outer.animate(BEND.map((b, i) => ({ transform: `rotateY(${b * dir}deg)`, offset: OFFS[i] })), opt),
        ...shades.map(([s, isOuter]) => s.animate((isOuter ? SHADE_OUT : SHADE_IN).map((o, i) => ({ opacity: o, offset: OFFS[i] })), opt))
      ];
      /* watch this turn's frames: if the phone can't keep up with the bending page, later turns are flat */
      const ft = [];
      const count = t => { ft.push(t); if (inner.isConnected) requestAnimationFrame(count); };
      requestAnimationFrame(count);
      const done = () => {
        if (!inner.isConnected) return;
        if (ft.length > 8) {
          const d = ft.slice(1).map((t, i) => t - ft[i]).sort((a, b) => a - b);
          if (d[d.length >> 1] > 28) flatTurns = true;   /* only the book turns flat from now on */
        }
        anims.forEach(a => a.cancel());
        inner.remove();
        leaf.classList.remove('is-folding');
        leaf._fold = null;
        if (leaf._tok !== tok) return;
        leaf.classList.remove('is-turning');
        settle(j);
      };
      leaf._fold = done;
      anims[0].finished.then(done, done);
    }
    function turn(j, instant, solo) {
      const leaf = leaves[j];
      if (!leaf) return;
      const flip = j < k;
      if (leaf._fold) leaf._fold();   /* turned back mid-bend: finish the bend at once, then turn as asked */
      if (leaf.classList.contains('is-flipped') === flip) return;
      const tok = ++seq;
      leaf._tok = tok;
      if (instant) { leaf.classList.toggle('is-flipped', flip); settle(j); return; }
      leaf.style.zIndex = 1000 + tok;   /* the turning leaf rides over everything */
      leaf.classList.add('is-turning');
      /* one page at a time bends like paper; a riffle through many pages, and low-end phones, turn them flat */
      if (solo && !flatTurns && leaf.animate) { foldTurn(leaf, flip, tok, j); return; }
      leaf.classList.toggle('is-flipped', flip);
      setTimeout(() => {
        if (leaf._tok !== tok) return;
        leaf.classList.remove('is-turning');
        settle(j);
      }, TURN + 40);
    }
    function go(t, instant) {
      t = clamp(t, 0, max);
      if (t === k) return;
      const from = k;
      k = t;
      /* every leaf between here and there, in the order a hand would turn them */
      const list = [];
      if (t > from) for (let j = from; j < t; j++) list.push(j);
      else for (let j = from - 1; j >= t; j--) list.push(j);
      if (instant || reduce) {
        body.classList.add('is-instant');
        list.forEach(j => turn(j, true));
        void body.offsetWidth;
        body.classList.remove('is-instant');
      } else {
        const solo = list.length === 1;
        list.forEach((j, n) => (n ? setTimeout(() => turn(j), n * STAGGER) : turn(j, false, solo)));
      }
      update();
    }
    function update() {
      book.classList.toggle('is-front', k === 0);
      book.classList.toggle('is-back', spread && k === max);
      prevBtn.disabled = k === 0;
      nextBtn.disabled = k === max;
      const open = shown(k);
      $$('.page', body).forEach(p => { p.inert = !open.includes(+p.dataset.f); });
      $$('button', pips).forEach((b, s) => {
        b.classList.toggle('is-past', s < k);
        b.style.setProperty('--p', 0);
        if (s === k) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      elapsed = 0;
    }

    /* the pages turn themselves while the book is on screen */
    let auto = !reduce, inView = false, hover = false, focused = false, idleUntil = 0, elapsed = 0, last = 0, raf = 0;
    const dwell = () => (k === 0 || k === max ? DWELL_EDGE : DWELL);
    function tick(now) {
      raf = 0;
      if (!auto || !inView || document.hidden) { last = 0; return; }
      const dt = last ? Math.min(now - last, 100) : 0;
      last = now;
      if (!hover && !focused && !lbOpen && now >= idleUntil) {
        elapsed += dt;
        const d = dwell();
        if (elapsed >= d) go(k < max ? k + 1 : 0);   /* at the end, riffle back to the cover */
        else {
          const b = pips.children[k] && pips.children[k].firstChild;
          if (b) b.style.setProperty('--p', (elapsed / d).toFixed(3));
        }
      }
      raf = requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && auto && inView && !document.hidden) raf = requestAnimationFrame(tick); };
    /* the guest takes over: the book waits a while before turning on its own again */
    function user(fn) {
      idleUntil = performance.now() + IDLE_AFTER_USER;
      fn();
    }
    function setAuto(v) {
      auto = v;
      playBtn.setAttribute('aria-pressed', String(!v));
      playBtn.setAttribute('aria-label', v ? 'Pause the pages turning' : 'Let the pages turn on their own');
      if (!v) { const b = pips.children[k] && pips.children[k].firstChild; if (b) b.style.setProperty('--p', 0); }
      elapsed = 0;
      idleUntil = 0;
      wake();
    }

    prevBtn.addEventListener('click', () => user(() => go(k - 1)));
    nextBtn.addEventListener('click', () => user(() => go(k + 1)));
    playBtn.addEventListener('click', () => setAuto(!auto));
    book.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); user(() => go(k + 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); user(() => go(k - 1)); }
    });
    if (fine) {
      stage.addEventListener('mouseenter', () => { hover = true; });
      stage.addEventListener('mouseleave', () => { hover = false; });
    }
    stage.addEventListener('focusin', () => { focused = true; });
    stage.addEventListener('focusout', e => { if (!stage.contains(e.relatedTarget)) focused = false; });

    /* tap a page's margin (or a cover) to turn it; swipe on touch screens */
    let sx = 0, sy = 0, sid = null, swiped = false;
    stage.addEventListener('pointerdown', e => {
      swiped = false;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      sid = e.pointerId; sx = e.clientX; sy = e.clientY;
    });
    stage.addEventListener('dragstart', e => e.preventDefault());   /* a mouse drag slides the book, it doesn't drag the photo */
    /* the mouse can let go outside the book, so listen on the document */
    document.addEventListener('pointerup', e => {
      if (e.pointerId !== sid) return;
      sid = null;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        swiped = true;
        user(() => go(k + (dx < 0 ? 1 : -1)));
      }
    });
    document.addEventListener('pointercancel', () => { sid = null; });
    stage.addEventListener('click', e => {
      if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; }
    }, true);
    stage.addEventListener('click', e => {
      if (e.target.closest('.page__photo')) return;
      const pg = e.target.closest('.page');
      if (pg) user(() => go(k + (pg.classList.contains('page--back') ? -1 : 1)));
    });

    /* load and decode every photo in the book before it comes on screen, so no page is still decoding its
       picture while it turns (the cause of a stutter mid-turn) */
    const warm = () => { warmed = true; $$('img', body).forEach(img => { img.loading = 'eager'; if (img.decode) img.decode().catch(() => {}); }); };
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { warm(); near.disconnect(); } }, { rootMargin: '900px 0px' });
      near.observe(stage);
    } else warm();

    if ('IntersectionObserver' in window) {
      let openTimer = 0;
      new IntersectionObserver(es => {
        inView = es[es.length - 1].isIntersecting;
        clearTimeout(openTimer);
        if (inView) {
          /* the guest scrolls up to the book: its cover opens by itself onto the first pages */
          if (k === 0 && auto) openTimer = setTimeout(() => { if (inView && k === 0) go(1); }, OPEN_DELAY);
          wake();
        }
      }, { threshold: .35 }).observe(stage);
    } else { inView = true; }
    document.addEventListener('visibilitychange', wake);

    /* two pages or one: rebuild when the screen crosses 700px, keeping the same photo open */
    const onWide = () => {
      const ph = shown(k).map(f => faces[f]).find(x => x && x.t === 'photo');
      build();
      if (ph) go(stateOf(ph.i), true);
    };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else wide.addListener(onWide);

    bookShow = i => go(stateOf(i), true);
    build();
    setAuto(auto);
  }

  /* =========================================================
     11. Family
     ========================================================= */
  if (on('family')) {
    const list = $('#family-list');
    D.family.forEach(g => {
      const div = el('div', 'family__group');
      if (g.title) div.appendChild(el('p', 'eyebrow family__title', g.title));
      const ul = el('ul', 'family__names');
      (g.names || []).forEach(n => ul.appendChild(el('li', null, n)));
      div.appendChild(ul);
      list.appendChild(div);
    });
  }

  $('#sending-path').setAttribute('d', O.arch(80, 110, { open: true }).d);
  $('#sending-path').setAttribute('pathLength', '1');

  /* =========================================================
     12. Toast + hashtag
     ========================================================= */
  const toastEl = $('#toast');
  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2800);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) {
      const ta = el('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (__) { ok = false; }
      ta.remove();
      return ok;
    }
  }
  const tagBtn = $('#hashtag');
  if (D.hashtag) tagBtn.addEventListener('click', async () => {
    const ok = await copy(D.hashtag);
    toast(ok ? `${D.hashtag} copied. Use it when you share your photos` : `Our hashtag is ${D.hashtag}`);
  });
  else tagBtn.remove();

  /* =========================================================
     13. RSVP (same API and behaviour as the other templates)
     ========================================================= */
  const cleanUrl = location.origin + location.pathname;
  const shareText = String(D.share || `You are invited: ${title}. {url}`).replace('{url}', cleanUrl);
  $('#share-wa').href = 'https://wa.me/?text=' + encodeURIComponent(shareText);

  if (on('rsvp') && window.DreamyRSVP) {
    const R = D.rsvp;
    const form = $('#rsvp-form');
    const formWrap = $('#rsvp-form-wrap');
    const done = $('#rsvp-done');
    const sending = $('#rsvp-sending');
    const err = $('#rsvp-error');
    const yesBlock = $('#form-yes');
    const guestsIn = form.elements.guests;
    const guestsVal = $('#guests-val');
    const maxGuests = clamp(Number(R.maxGuests) || 6, 1, 99);
    const STORE = `emerald-jharokha:${title}${R.endpoint ? ':' + R.endpoint : ''}`;
    const api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('#rsvp-turnstile') });
    form.addEventListener('focusin', () => { api.prepare().catch(() => {}); }, { once: true });
    if (guest) form.elements.name.value = guest;

    /* event choices; with a single event it is simply chosen */
    const chips = $('#chips');
    EVENTS.forEach(ev => {
      const l = el('label', 'chip');
      const c = el('input');
      c.type = 'checkbox'; c.name = 'events'; c.value = ev.key; c.checked = true;
      l.append(c, el('span', null, ev.name));
      chips.appendChild(l);
    });
    if (EVENTS.length <= 1) $('#chips-wrap').hidden = true;

    const steppers = $$('.stepper__btn', form);
    const setGuests = v => {
      v = clamp(v, 1, maxGuests);
      guestsIn.value = v;
      guestsVal.textContent = v;
      steppers[0].disabled = v <= 1;
      steppers[1].disabled = v >= maxGuests;
    };
    setGuests(1);
    steppers.forEach(b => b.addEventListener('click', () => setGuests(Number(guestsIn.value) + Number(b.dataset.step))));
    const syncAttending = () => { yesBlock.hidden = form.elements.attending.value !== 'yes'; };
    $$('input[name="attending"]', form).forEach(r => r.addEventListener('change', syncAttending));
    syncAttending();
    form.elements.name.addEventListener('input', () => { form.elements.name.classList.remove('is-invalid'); err.textContent = ''; });

    const panes = [formWrap, sending, done];
    const swap = show => {
      panes.forEach(p => { p.hidden = p !== show; });
      if (!reduce && G) G.fromTo(show, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' });
      if (lenis) requestAnimationFrame(() => ST && ST.refresh());
    };
    const firstName = n => String(n || '').trim().split(/\s+/)[0];
    const waReply = data => {
      if (!R.whatsapp) return '';
      const yes = data.attending === 'yes';
      const picked = EVENTS.filter(ev => (data.events || []).includes(ev.key)).map(ev => ev.name).join(', ');
      const msg = yes
        ? `Hello! ${data.name} here: ${data.guests > 1 ? `${data.guests} of us` : 'I'} will be there${picked && EVENTS.length > 1 ? ` for ${picked}` : ''}. ${data.message || ''}`.trim()
        : `Hello! ${data.name} here: sadly we cannot make it, but our blessings are with you. ${data.message || ''}`.trim();
      return `https://wa.me/${String(R.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    };
    const showDone = (data, live) => {
      const yes = data.attending === 'yes';
      $('#rsvp-thanks').textContent = yes ? `Thank you, ${firstName(data.name)}` : `We will miss you, ${firstName(data.name)}`;
      const picked = EVENTS.filter(ev => (data.events || []).includes(ev.key)).map(ev => ev.name);
      const list = picked.length > 1 ? `${picked.slice(0, -1).join(', ')} and ${picked[picked.length - 1]}` : picked[0];
      $('#rsvp-note').textContent = yes
        ? `We have saved ${data.guests > 1 ? `${data.guests} seats` : 'a seat'} for you${list && EVENTS.length > 1 ? ` at the ${list}` : ''}. See you in ${city}.`
        : 'Thank you for letting us know. Your blessings will be with us on the day.';
      $('#rsvp-copy').hidden = !api.editLink();
      const wa = $('#rsvp-wa');
      const href = waReply(data);
      wa.hidden = !href;
      if (href) wa.href = href;
      swap(done);
      if (live) done.focus({ preventScroll: true });
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.textContent = '';
      const fd = new FormData(form);
      const data = {
        name: String(fd.get('name') || '').trim(),
        attending: fd.get('attending'),
        guests: Number(fd.get('guests')) || 1,
        events: EVENTS.length === 1 ? [EVENTS[0].key] : fd.getAll('events'),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) {
        const n = form.elements.name;
        n.classList.remove('is-invalid'); void n.offsetWidth; n.classList.add('is-invalid');
        err.textContent = 'Please tell us your name so we know who is coming.';
        n.focus();
        return;
      }
      if (data.attending === 'yes' && !data.events.length) { err.textContent = 'Choose at least one celebration you will join.'; return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      const btn = $('.form__submit', form);
      btn.disabled = true;
      const reply = api.send(data, { couple: title, submittedAt: new Date().toISOString() }).then(() => null, x => x);
      swap(sending);
      const [failed] = await Promise.all([reply, new Promise(r => setTimeout(r, reduce ? 0 : 1300))]);
      btn.disabled = false;
      if (failed) {
        swap(formWrap);
        err.textContent = failed.userMessage || 'We could not send your reply just now. Please try again in a moment.';
        return;
      }
      showDone(data, true);
    });
    $('#rsvp-edit').addEventListener('click', () => { swap(formWrap); form.elements.name.focus({ preventScroll: true }); });
    $('#rsvp-copy').addEventListener('click', async () => {
      const link = api.editLink();
      if (!link) return;
      if (await copy(link)) toast('Link copied. Open it on any phone to change your reply');
      else window.prompt('Copy this link to change your reply later:', link);
    });
    const restore = saved => {
      if (!saved || !saved.name) return;
      form.elements.name.value = saved.name;
      form.elements.attending.value = saved.attending;
      setGuests(saved.guests || 1);
      const evs = saved.events || [];
      $$('input[name="events"]', form).forEach(c => { c.checked = !evs.length || evs.includes(c.value); });
      form.elements.message.value = saved.message || '';
      syncAttending();
      showDone(saved, false);
    };
    restore((api.saved() || {}).data);
    api.fromLink().then(s => s && restore(s.data)).catch(() => {});
  }

  /* =========================================================
     14. Music: fades in through Web Audio (iPhones ignore volume)
     ========================================================= */
  const M = D.music && D.music.src ? D.music : null;
  const musicBtn = $('#music');
  let startSong = () => {};
  if (M) {
    const VOL = clamp(M.volume ?? .7);
    const song = new Audio();
    /* loaded early (as in Moonlit Vows) so it is ready when the medallion is tapped: as soon as the page
       itself has loaded, so the photos come first. With a start point the loop is done by hand, so it
       comes back to that point and not to 0:00 */
    song.src = M.src;
    song.preload = 'metadata';
    DV.preloadLater(song);
    const LOOP = M.loop !== false;
    song.loop = LOOP && !(M.start > 0);
    song.setAttribute('playsinline', '');
    let ctx = null, gain = null, graph = false, playing = false, userPaused = false, hiddenPause = false, fadeT = 0, raf = 0, started = false, noteT = 0;
    const ensureGraph = () => {
      if (graph) return;
      graph = true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || location.protocol === 'file:') return;
      try {
        ctx = new AC();
        gain = ctx.createGain();
        gain.gain.value = 0;
        ctx.createMediaElementSource(song).connect(gain).connect(ctx.destination);
      } catch (_) { ctx = null; gain = null; }
    };
    const fadeTo = (to, ms, cb) => {
      clearTimeout(fadeT); cancelAnimationFrame(raf);
      if (gain) {
        const t = ctx.currentTime, g = gain.gain;
        g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + ms / 1000);
        if (cb) fadeT = setTimeout(cb, ms + 30);
        return;
      }
      const from = song.volume, t0 = performance.now();
      const step = now => {
        const k = clamp((now - t0) / ms);
        song.volume = clamp(from + (to - from) * k * k * (3 - 2 * k));   /* an eased fade */
        if (k < 1) raf = requestAnimationFrame(step); else if (cb) cb();
      };
      raf = requestAnimationFrame(step);
    };

    /* little music notes drift up out of the button while the song plays (as the moon does in Moonlit Vows) */
    const GLYPHS = ['♪', '♫', '♩', '♬'], NOTE_COLORS = ['#E3CF9F', '#F4E6C3', '#ECD9AC', '#9FD8B8'];
    const spawnNote = () => {
      noteT = 0;
      if (!playing || document.hidden || reduce) return;
      if (musicBtn.classList.contains('is-on')) {
        const n = el('span', 'music__note', GLYPHS[(Math.random() * GLYPHS.length) | 0]);
        n.style.color = NOTE_COLORS[(Math.random() * NOTE_COLORS.length) | 0];
        n.style.fontSize = rand(13, 19).toFixed(0) + 'px';
        musicBtn.appendChild(n);
        const dx = rand(-38, 4), dy = -rand(48, 80), w = rand(8, 16), r = rand(-28, 22);
        /* centred by the stylesheet's own translate (-50%), so the moving part is plain pixels, which the
           graphics chip runs (a calc() mixing % and px kept it on the main thread) */
        n.animate([
          { transform: 'translate(0px, 0px) scale(.4)', opacity: 0 },
          { transform: `translate(${(dx * .35 - w).toFixed(1)}px, ${(dy * .4).toFixed(1)}px) scale(.9) rotate(${(r * .4).toFixed(1)}deg)`, opacity: 1, offset: .3 },
          { transform: `translate(${(dx * .7 + w).toFixed(1)}px, ${(dy * .75).toFixed(1)}px) scale(1) rotate(${(r * .8).toFixed(1)}deg)`, opacity: .85, offset: .7 },
          { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(.9) rotate(${r.toFixed(1)}deg)`, opacity: 0 }
        ], { duration: rand(2000, 2800), easing: 'cubic-bezier(.25,.6,.4,1)' }).onfinish = () => n.remove();
      }
      noteT = setTimeout(spawnNote, lite || touchPhone ? rand(1100, 1600) : rand(480, 860));
    };
    const sync = () => {
      musicBtn.classList.toggle('is-playing', playing);
      musicBtn.setAttribute('aria-pressed', String(playing));
      musicBtn.setAttribute('aria-label', playing ? 'Pause the music' : 'Play the music');
      if (playing && !noteT) spawnNote();
    };
    const toStart = () => { if (M.start) { try { song.currentTime = M.start; } catch (_) { /* seeks once it has loaded */ } } };
    const play = secs => {
      ensureGraph();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (song.paused) { if (gain) gain.gain.value = 0; else song.volume = 0; }
      if (!started) {
        started = true;
        toStart();
        if (song.readyState < 1) song.addEventListener('loadedmetadata', toStart, { once: true });
      }
      Promise.resolve(song.play()).then(() => { playing = true; sync(); fadeTo(VOL, secs * 1000); }, () => { playing = false; sync(); arm(); });
    };
    /* at the end of the track, come back to the start point with a fresh fade-in */
    if (LOOP && M.start > 0) {
      song.addEventListener('ended', () => {
        if (!playing) return;
        if (gain) gain.gain.value = 0; else song.volume = 0;
        toStart();
        Promise.resolve(song.play()).then(() => fadeTo(VOL, (M.fadeIn ?? 3) * 1000), () => {});
      });
    }
    const pause = () => { playing = false; sync(); fadeTo(0, 600, () => { if (!playing) song.pause(); }); };
    const GESTURES = ['pointerup', 'keydown'];
    const onGesture = e => {
      if (e.target.closest && e.target.closest('#music')) return;
      if (e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Escape')) return;
      disarm();
      if (!playing && !userPaused) play(M.fadeIn ?? 2);
    };
    const arm = () => GESTURES.forEach(t => addEventListener(t, onGesture, { capture: true, passive: true }));
    const disarm = () => GESTURES.forEach(t => removeEventListener(t, onGesture, { capture: true }));
    startSong = gesture => { if (gesture) { disarm(); if (!playing && !userPaused) play(M.fadeIn ?? 2); } else arm(); };
    musicBtn.addEventListener('click', () => {
      disarm();
      if (playing) { userPaused = true; pause(); } else { userPaused = false; play(1.2); }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { if (playing) { hiddenPause = true; playing = false; sync(); song.pause(); } }
      else if (hiddenPause) { hiddenPause = false; if (!userPaused) play(1.4); }
    });
    sync();
  }
  const showMusic = () => {
    if (!M) return;
    musicBtn.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => musicBtn.classList.add('is-on')));
  };

  /* the rose in the music button fills with gold, bottom to top, as the guest scrolls down the page
     (the same idea as the waxing moon in Moonlit Vows). It eases toward the scroll position so it fills slowly. */
  const fillRect = $('#music-fill');
  if (M && fillRect) {
    const BASE = 19.8, HEIGHT = 39.6;   /* the rose's lowest point and height, in its own drawing units */
    let target = 0, shown = 0, fillRaf = 0;
    const paint = () => {
      fillRect.setAttribute('y', (BASE - HEIGHT * shown).toFixed(2));
      fillRect.setAttribute('height', (HEIGHT * shown).toFixed(2));
      musicBtn.classList.toggle('is-full', shown > .985);
    };
    const ease = () => {
      shown += (target - shown) * .09;
      if (Math.abs(target - shown) < .0006) shown = target;
      paint();
      fillRaf = shown === target ? 0 : requestAnimationFrame(ease);
    };
    const onScrollFill = () => {
      target = clamp(scrollY / Math.max(1, root.scrollHeight - innerHeight));
      if (reduce) { shown = target; paint(); } else if (!fillRaf) fillRaf = requestAnimationFrame(ease);
    };
    addEventListener('scroll', onScrollFill, { passive: true });
    addEventListener('resize', onScrollFill);
    addEventListener('load', onScrollFill);
    onScrollFill();
  }

  /* =========================================================
     15. Smooth scroll, reveals and the section transitions
     ========================================================= */
  function startScroll() {
    /* Lenis only smooths a computer's mouse wheel (phones keep their own touch scrolling) */
    if (!reduce && fine && window.Lenis && !lenis) {
      lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: false });
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    }
    /* (re-measuring the page waits with the scroll animations: see settleLater) */
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const t = id.length > 1 && document.getElementById(id.slice(1));
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { duration: 1.6, easing: x => 1 - Math.pow(1 - x, 4) });
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  function setupMotion() {
    if (reduce) {
      /* fade-only: each block fades in as it arrives */
      const all = $$('[data-reveal]');
      if (!('IntersectionObserver' in window)) { all.forEach(n => { n.style.opacity = 1; }); return; }
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.style.transition = 'opacity .6s ease';
        e.target.style.opacity = 1;
      }), { rootMargin: '0px 0px -8% 0px' });
      all.forEach(n => io.observe(n));
      return;
    }

    /* reveals */
    G.set('[data-reveal]', { y: 28 });
    ST.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: batch => G.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: .12, overwrite: true })
    });

    /* Phones and tablets: everything tied to the scroll position avoids repainting, and the hero's parallax
       runs as a CSS scroll-driven animation, which the graphics chip moves in step with the finger. Driven
       from script, the layers trailed behind the scroll and stuttered whenever the phone was busy. */
    const touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
    const cssParallax = touch && window.CSS && CSS.supports('animation-timeline: scroll()');

    /* hero parallax: far layers drift down, near layers rise faster */
    if (cssParallax) root.classList.add('css-parallax');
    else {
      const hero = $('.hero');
      const ht = { trigger: hero, start: 'top top', end: 'bottom top', scrub: .4 };
      G.to('.hero__mandala', { y: 180, ease: 'none', scrollTrigger: ht });
      G.to('.hero__frame', { y: 90, ease: 'none', scrollTrigger: ht });
      G.to('.hero__toran', { y: -40, ease: 'none', scrollTrigger: ht });
      G.to('.hero__diyas', { y: -150, ease: 'none', scrollTrigger: ht });
      G.to('.hero__content', { y: 70, opacity: .15, ease: 'none', scrollTrigger: ht });
    }

    /* section transitions: veil, fold, slide (chosen in section 2) */
    sections.forEach((s, i) => {
      const k = s.dataset.tr;
      s.classList.add(`tr-${k}`);
      /* the rose garland on the seam grows outward from its centre rose */
      const seam = $(':scope > .seam', s);
      if (seam) {
        const sst = { trigger: s, start: 'top 98%', end: 'top 50%', scrub: .6 };
        /* on a phone the garland grows from its centre by transform alone: a clip-path changed on every
           frame repainted the picture and its shadow each time */
        if (touch) { seam.classList.add('is-moving'); G.fromTo(seam, { scaleX: .15, scaleY: .9, opacity: 0 }, { scaleX: 1, scaleY: 1, opacity: 1, ease: 'none', scrollTrigger: sst }); }
        else G.fromTo(seam, { clipPath: 'inset(-30% 50% -60% 50%)', scale: .9 }, { clipPath: 'inset(-30% -4% -60% -4%)', scale: 1, ease: 'none', scrollTrigger: sst });
      }
      const isEvents = s.dataset.sec === 'events';
      const content = isEvents ? $('.events__pin .sec__in', s) : $(':scope > .sec__in', s);
      if (k === 'veil') {
        /* the veil: the section's own background never moves or changes shape; its contents
           are uncovered top to bottom through a soft feathered edge, like ink rising through paper */
        const st = { trigger: s, start: 'top 94%', end: 'top 28%', scrub: .6 };
        if (content && touch) {
          /* on a phone the contents rise and fade in instead: the feathered mask, changed on every frame,
             repainted the whole section each time */
          G.fromTo(content, { opacity: .2, y: 46 }, { opacity: 1, y: 0, ease: 'none', scrollTrigger: st });
        } else if (content) {
          content.classList.add('is-veiled');
          G.fromTo(content, { '--veil': '0%', y: 46 }, { '--veil': '135%', y: 0, ease: 'none', scrollTrigger: st });
        }
      } else if (k === 'fold') {
        const crease = el('span', 'crease');
        crease.setAttribute('aria-hidden', 'true');
        s.appendChild(crease);
        const st = { trigger: s, start: 'top 98%', end: 'top 30%', scrub: .6 };
        if (content) G.fromTo(content, { rotateX: -58, y: 70, opacity: .25, transformOrigin: '50% 0%' }, { rotateX: 0, y: 0, opacity: 1, ease: 'power1.out', scrollTrigger: st });
        G.fromTo(crease, { opacity: .9 }, { opacity: 0, ease: 'none', scrollTrigger: st });
      } else {
        const before = sections[i - 1];
        const st = { trigger: s, start: 'top bottom', end: 'top 25%', scrub: .5 };
        if (before && before.dataset.sec !== 'events') {
          const bc = $(':scope > .sec__in', before);
          if (bc) G.to(bc, { y: 110, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top top', scrub: .5 } });
        } else if (!before && !cssParallax) {
          G.to('.hero__content', { y: 110, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top top', scrub: .5 } });
        }
        if (content) G.fromTo(content, { y: 90 }, { y: 0, ease: 'power1.out', scrollTrigger: st });
      }
    });

    /* events: pinned horizontal track on desktop, stacked flips on phones */
    if (on('events')) {
      const mm = G.matchMedia();
      const cards = $$('.tarot');
      const flipIn = (card, vars) => {
        const inner = $('.tarot__inner', card), shine = $('.tarot__shine i', card);
        return [
          G.fromTo(inner, { rotateY: -180 }, { rotateY: 0, ease: 'power2.inOut', ...vars }),
          G.fromTo(shine, { xPercent: -120 }, { xPercent: 260, ease: 'power1.inOut', ...vars, ...(vars.scrollTrigger ? {} : { delay: (vars.delay || 0) + .55 }) })
        ];
      };
      mm.add('(min-width: 900px)', () => {
        root.classList.add('has-hscroll');
        const track = $('#events-track');
        const pin = $('.events__pin');
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const move = G.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: pin, pin: true, start: 'top top', end: () => '+=' + dist(), scrub: .8, invalidateOnRefresh: true, anticipatePin: 1 }
        });
        G.to('.events__progress span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), scrub: .3, invalidateOnRefresh: true } });
        /* cards already in view flip as the section arrives; the rest flip as they slide in */
        const firstOut = cards.findIndex(c => c.offsetLeft + c.offsetWidth * .5 > innerWidth * .82);
        cards.forEach((c, i) => {
          if (firstOut === -1 || i < firstOut) {
            G.set($('.tarot__inner', c), { rotateY: -180 });
            ST.create({ trigger: pin, start: 'top 55%', once: true, onEnter: () => flipIn(c, { duration: 1.4, delay: i * .18 }) });
          } else {
            flipIn(c, { scrollTrigger: { trigger: c, containerAnimation: move, start: 'left 92%', end: 'left 52%', scrub: .5 } });
          }
        });
        return () => { root.classList.remove('has-hscroll'); G.set($$('.tarot__inner'), { clearProps: 'transform' }); };
      });
      /* Phones: each card turns over once as it comes up the screen, with a gold glint running round its edge.
         Both run as Web Animations of transform alone, which the phone's graphics chip plays by itself, smoothly
         even while the page is scrolling. (Driven from script frame by frame, as on computers, the turn stalled
         whenever the phone was busy with the scroll and the section sliding in around it.) Same timing and curves
         as before: power2.inOut for the turn, power1.inOut for the glint, which starts 0.55 s after the turn. */
      mm.add('(max-width: 899.98px)', () => {
        const runs = [];
        /* half a screen before a card arrives, it gets a layer of its own, so both its faces are painted ahead
           and the face that turns towards the guest never shows half-drawn mid-turn */
        const ready = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
          if (!e.isIntersecting) return;
          ready.unobserve(e.target);
          const n = $('.tarot__inner', e.target);
          if (!n.dataset.turned) n.style.willChange = 'transform';
        }), { rootMargin: '0px 0px 50% 0px' }) : null;
        cards.forEach(c => {
          const inner = $('.tarot__inner', c), shine = $('.tarot__shine i', c);
          inner.style.transform = 'rotateY(-180deg)';
          if (ready) ready.observe(c);
          ST.create({
            trigger: c, start: 'top 82%', once: true, onEnter: () => {
              inner.dataset.turned = '1';
              inner.style.willChange = 'transform';
              const turn = inner.animate([{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }],
                { duration: 1300, delay: 50, easing: 'cubic-bezier(.455, .03, .515, .955)', fill: 'backwards' });
              inner.style.transform = 'rotateY(0deg)';   /* where it rests once turned */
              const glint = shine.animate([{ transform: 'translateX(-120%) rotate(18deg)' }, { transform: 'translateX(260%) rotate(18deg)' }],
                { duration: 1300, delay: 600, easing: 'cubic-bezier(.445, .05, .55, .95)' });
              runs.push(turn, glint);
              turn.finished.then(() => { inner.style.willChange = ''; }, () => {});
            }
          });
        });
        /* (the screen widened past 900px: the computer version takes over) */
        return () => {
          if (ready) ready.disconnect();
          runs.forEach(a => a.cancel());
          $$('.tarot__inner').forEach(n => { n.style.transform = ''; n.style.willChange = ''; delete n.dataset.turned; });
        };
      });
    }
  }

  /* =========================================================
     16. Lightbox with a FLIP open and close
     ========================================================= */
  const lb = $('#lb');
  const lbFrame = $('#lb-frame');
  const lbImg = $('#lb-img');
  let lbIndex = 0, lbOpen = false, lbReturn = null;
  const thumbImg = i => $(`.page__photo[data-i="${i}"] img`);
  const largeOf = src => src.replace(/-480\.(avif|webp)$/, '-1080.$1');
  function fitBox(ar) {
    const maxW = innerWidth - (innerWidth < 700 ? 24 : 160);
    const maxH = innerHeight - (innerWidth < 700 ? 150 : 140);
    let w = maxW, h = w / ar;
    if (h > maxH) { h = maxH; w = h * ar; }
    return { w, h, x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 - 16 };
  }
  function placeFrame(box) {
    Object.assign(lbFrame.style, { left: box.x + 'px', top: box.y + 'px', width: box.w + 'px', height: box.h + 'px' });
  }
  /* the transform + clip that make the full-size frame look exactly like the thumbnail */
  function fromThumb(t, box) {
    const r = t.getBoundingClientRect();
    const nw = t.naturalWidth || r.width, nh = t.naturalHeight || r.height;
    const sT = Math.max(r.width / nw, r.height / nh), sF = box.w / nw;
    const cw = r.width / sT * sF, ch = r.height / sT * sF;
    return {
      x: r.left + r.width / 2 - (box.x + box.w / 2),
      y: r.top + r.height / 2 - (box.y + box.h / 2),
      scale: sT / sF,
      clipPath: `inset(${(box.h - ch) / 2}px ${(box.w - cw) / 2}px round 3px)`
    };
  }
  function setCaption(i) {
    const g = GALLERY[i];
    $('#lb-count').textContent = `${String(i + 1).padStart(2, '0')} / ${String(GALLERY.length).padStart(2, '0')}`;
    $('#lb-text').textContent = g.caption || '';
    lbImg.alt = g.alt || '';
  }
  function openLightbox(i) {
    const t = thumbImg(i);
    if (!t) return;
    lbIndex = i; lbOpen = true; lbReturn = document.activeElement;
    lb.hidden = false;
    if (lenis) lenis.stop();
    root.classList.add('is-locked');
    const ar = (t.naturalWidth || 4) / (t.naturalHeight || 3);
    const box = fitBox(ar);
    placeFrame(box);
    lbImg.src = t.currentSrc || t.src;
    const big = largeOf(lbImg.src);
    if (big !== lbImg.src) { const pre = new Image(); pre.onload = () => { if (lbOpen && lbIndex === i) lbImg.src = big; }; pre.src = big; }
    setCaption(i);
    const ui = $$('.lb__cap, .lb__btn', lb);
    if (reduce) {
      G ? G.fromTo([lb], { opacity: 0 }, { opacity: 1, duration: .4 }) : null;
      $('.lb__bg', lb).style.opacity = 1; ui.forEach(u => { u.style.opacity = 1; }); lbFrame.style.clipPath = 'none';
    } else {
      t.style.visibility = 'hidden';
      G.set(lb, { opacity: 1 });
      G.fromTo('.lb__bg', { opacity: 0 }, { opacity: 1, duration: .7, ease: 'power2.out' });
      G.fromTo(lbFrame, fromThumb(t, box), { x: 0, y: 0, scale: 1, clipPath: `inset(0px 0px round 3px)`, duration: .9, ease: 'expo.inOut', onComplete: () => { t.style.visibility = ''; } });
      G.fromTo(ui, { opacity: 0 }, { opacity: 1, duration: .6, delay: .55, stagger: .05 });
    }
    $('.lb__close', lb).focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!lbOpen) return;
    lbOpen = false;
    if (bookShow) bookShow(lbIndex);   /* the book opens at the photo the guest stopped on */
    const t = thumbImg(lbIndex);
    const end = () => {
      lb.hidden = true;
      if (t) t.style.visibility = '';
      root.classList.remove('is-locked');
      if (lenis) lenis.start();
      if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true });
    };
    if (reduce || !t) { end(); return; }
    const r = t.getBoundingClientRect();
    const visible = r.bottom > 0 && r.top < innerHeight;
    const box = { x: parseFloat(lbFrame.style.left), y: parseFloat(lbFrame.style.top), w: parseFloat(lbFrame.style.width), h: parseFloat(lbFrame.style.height) };
    G.to($$('.lb__cap, .lb__btn', lb), { opacity: 0, duration: .25 });
    G.to('.lb__bg', { opacity: 0, duration: .6, delay: .15, ease: 'power2.inOut' });
    if (visible) {
      t.style.visibility = 'hidden';
      G.to(lbFrame, { ...fromThumb(t, box), duration: .75, ease: 'expo.inOut', onComplete: end });
    } else G.to(lbFrame, { opacity: 0, scale: .94, duration: .4, onComplete: () => { G.set(lbFrame, { clearProps: 'opacity' }); end(); } });
  }
  function stepLightbox(dir) {
    const n = GALLERY.length;
    const next = (lbIndex + dir + n) % n;
    const t = thumbImg(next);
    if (!t) return;
    const go = () => {
      lbIndex = next;
      const box = fitBox((t.naturalWidth || 4) / (t.naturalHeight || 3));
      placeFrame(box);
      lbImg.src = t.currentSrc || t.src;
      const big = largeOf(lbImg.src);
      if (big !== lbImg.src) { const pre = new Image(); pre.onload = () => { if (lbOpen && lbIndex === next) lbImg.src = big; }; pre.src = big; }
      setCaption(next);
    };
    if (reduce) { go(); return; }
    G.to(lbFrame, { opacity: 0, x: -24 * dir, duration: .3, ease: 'power2.in', onComplete: () => {
      go();
      G.fromTo(lbFrame, { opacity: 0, x: 24 * dir, scale: 1, clipPath: 'inset(0px 0px round 3px)' }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out' });
    } });
  }
  $('.lb__close', lb).addEventListener('click', closeLightbox);
  $('.lb__bg', lb).addEventListener('click', closeLightbox);
  $('.lb__prev', lb).addEventListener('click', () => stepLightbox(-1));
  $('.lb__next', lb).addEventListener('click', () => stepLightbox(1));
  addEventListener('keydown', e => {
    if (!lbOpen) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
    else if (e.key === 'Tab') {
      const f = $$('.lb__btn', lb);
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let sx = null;
  lb.addEventListener('pointerdown', e => { sx = e.clientX; });
  lb.addEventListener('pointerup', e => {
    if (sx == null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
  });

  /* =========================================================
     17. Petals and the cursor glow
     ========================================================= */
  const PETAL_COLORS = [['#FFFDF8', '#E3D5BA'], ['#F4E1D8', '#DDB9AA'], ['#E7EFE2', '#A8BFA3'], ['#FBF0DA', '#D9BE86'], ['#F8EDE6', '#E2C4B6']];
  /* a shower of petals as the card opens. Each petal is one Web Animation (fall, sway, spin), so it runs on
     the graphics chip: driven frame by frame from script, 22 petals were 66 tweens on every frame */
  const sineInOut = u => -(Math.cos(Math.PI * u) - 1) / 2;
  /* the petals (their pictures and paths) are made at a quiet moment while the guest looks at the opening
     screen; made in the middle of the portal, they took ~40 ms of a mid-range phone's main thread */
  let petalSet = null;
  function buildPetals() {
    /* not on phones: for the seconds they fell they doubled the main thread's work, just as the lamps and
       the garland came in (the portal's sweep is the moment there) */
    if (reduce || petalSet || touchPhone) return;
    petalSet = [];
    const box = $('#petals');
    box.hidden = true;
    const n = lite ? 10 : innerWidth < 700 ? 16 : 34;
    const H = innerHeight;
    for (let i = 0; i < n; i++) {
      const [fill, line] = PETAL_COLORS[i % PETAL_COLORS.length];
      const p = el('span', 'petal');
      p.innerHTML = `<svg viewBox="-10 -12 20 24"><path d="M0-11C6.5-7 8 3 0 11C-8 3-6.5-7 0-11Z" fill="${fill}" stroke="${line}" stroke-width=".7"/dreamyvibes/><path d="M0-7.5Q.8 0 0 7.5" fill="none" stroke="${line}" stroke-width=".5" opacity=".7"/></svg>`;
      p.style.opacity = rand(.75, 1).toFixed(2);
      box.appendChild(p);
      const s = rand(.55, 1.15), dur = rand(5.2, 8.5), delay = rand(0, 1.8);
      const x0 = rand(-20, innerWidth + 20), y0 = rand(-120, -30), dx = rand(-90, 90);
      const r0 = rand(0, 360), spin = rand(160, 420) * (Math.random() < .5 ? -1 : 1), rx = rand(180, 540);
      const half = dur / 2.2;   /* the sway goes out and back, a little faster than the fall */
      const frames = [];
      for (let k = 0; k <= 24; k++) {
        const t = dur * k / 24;
        const c = t / half, leg = Math.floor(c), e = sineInOut(c - leg);
        const x = x0 + dx * (leg % 2 ? 1 - e : e);
        const y = y0 + (H + 60 - y0) * (t / dur);
        frames.push({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(r0 + spin * t / dur).toFixed(1)}deg) rotateX(${(rx * t / dur).toFixed(0)}deg) scale(${s.toFixed(3)})` });
      }
      petalSet.push({ p, frames, timing: { duration: dur * 1000, delay: delay * 1000, easing: 'linear', fill: 'both' } });
    }
  }
  function petals() {
    if (reduce || touchPhone) return;
    buildPetals();
    $('#petals').hidden = false;
    petalSet.forEach(({ p, frames, timing }) => {
      const a = p.animate(frames, timing);
      a.onfinish = () => { a.cancel(); p.remove(); };
    });
  }

  libsReady.then(() => {
  if (fine && !reduce && G) {
    root.classList.add('has-cursor');
    const glow = $('#cursor-glow');
    const qx = G.quickTo(glow, 'x', { duration: .9, ease: 'power3.out' });
    const qy = G.quickTo(glow, 'y', { duration: .9, ease: 'power3.out' });
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      glow.classList.add('is-on');
      qx(e.clientX); qy(e.clientY);
    }, { passive: true });
    document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
  }
  });

  /* =========================================================
     18. Golden shine on the envelope screen: tiny twinkling dots streaming down the lower left and up the upper right
     ========================================================= */
  /* Each dot is two Web Animations (drift and sway; twinkle), run by the graphics chip. Drawn on a canvas by
     script, they made the phone redraw and re-send the whole screen on every frame while the guest looked at
     the medallion. Same zones, speeds, sway, twinkle and glow as the canvas had. */
  let dustBox = null;
  function startDust() {
    const cv = $('#dust');
    if (!cv) return;
    dustBox = el('div', 'intro__dust');
    dustBox.setAttribute('aria-hidden', 'true');
    cv.replaceWith(dustBox);
    /* a slow swell with a sharp flash at its peak, so each dot shines: one cycle, sampled once for every dot */
    /* on phones a softer, slower glimmer: the sharp flashes read as flicker on a small bright screen */
    const SHINE = [0, .125, .25, .375, .5, .625, .75, .875, 1].map(f => {
      const sh = touchPhone ? (Math.sin(f * Math.PI * 2) + 1) / 2 : Math.pow((Math.sin(f * Math.PI * 2) + 1) / 2, 2);
      return touchPhone
        ? { transform: `scale(${(.92 + .12 * sh).toFixed(3)})`, opacity: +(.55 + .35 * sh).toFixed(3), easing: 'ease-in-out' }
        : { transform: `scale(${(.8 + .4 * sh).toFixed(3)})`, opacity: +(.3 + .7 * sh).toFixed(3), easing: 'ease-in-out' };
    });
    const build = () => {
      if (!dustBox) return;
      dustBox.textContent = '';
      const W = innerWidth, H = innerHeight;
      /* tiny golden dots in the two empty corners, the garlands' opposite numbers: on the left they stream
         down the lower half, on the right they rise up the upper half */
      const zone = dir => {
        const zw = Math.min(W * .17, 150), x0 = dir > 0 ? 12 : W - 12 - zw;
        return dir > 0 ? { x0, x1: x0 + zw, y0: H * .5, y1: H - 14 } : { x0, x1: x0 + zw, y0: 14, y1: H * .5 };
      };
      const N = lite ? 8 : touchPhone ? 10 : W < 700 ? 16 : 28;
      for (let i = 0; i < N * 2; i++) {
        const dir = i % 2 ? 1 : -1, z = zone(dir), star = Math.random() < .14;
        const r = star ? rand(2.6, 4.4) : rand(.7, 1.9);
        const vy = rand(.12, .38) * 60;          /* px a second (the canvas moved .12-.38 px a frame) */
        const tf = rand(.015, .05), tw = tf * 60; /* twinkle: radians a frame, a second */
        const amp = .2 * rand(.1, .4) / (.6 * tf);/* the sideways sway, in px */
        const x0 = rand(z.x0, z.x1), span = z.y1 - z.y0, life = span / vy;
        const dot = el('span', 'dust'), sway = el('span', 'dust__sway');
        const glint = el('i', star ? 'dust__glint is-star' : 'dust__glint');
        const size = 6 * r;
        glint.style.width = glint.style.height = size.toFixed(1) + 'px';
        glint.style.margin = `${(-size / 2).toFixed(1)}px 0 0 ${(-size / 2).toFixed(1)}px`;
        sway.appendChild(glint);
        dot.appendChild(sway);
        dustBox.appendChild(dot);
        const ya = dir > 0 ? z.y0 : z.y1, yb = dir > 0 ? z.y1 : z.y0;
        if (reduce) {   /* still dots, as the canvas drew them once */
          dot.style.transform = `translate(${x0.toFixed(1)}px, ${rand(z.y0, z.y1).toFixed(1)}px)`;
          glint.style.opacity = .65;
          continue;
        }
        /* down (or up) its stretch, fading in and out at both ends; then again from the start */
        dot.animate([
          { transform: `translate(${x0.toFixed(1)}px, ${ya.toFixed(1)}px)`, opacity: 0, offset: 0 },
          { opacity: 1, offset: .16 }, { opacity: 1, offset: .84 },
          { transform: `translate(${x0.toFixed(1)}px, ${yb.toFixed(1)}px)`, opacity: 0, offset: 1 }
        ], { duration: life * 1000, iterations: Infinity, delay: -rand(0, life * 1000), easing: 'linear' });
        /* the sway: side to side, easing at each end (not on phones: a third moving layer per dot) */
        const half = Math.PI / (.6 * tw) * 1000;
        if (!touchPhone) sway.animate([{ transform: `translateX(${amp.toFixed(1)}px)` }, { transform: `translateX(${(-amp).toFixed(1)}px)` }],
          { duration: half, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out', delay: -rand(0, 2 * half) });
        const period = Math.PI * 2 / tw * 1000 * (touchPhone ? 1.8 : 1);
        glint.animate(SHINE, { duration: period, iterations: Infinity, delay: -rand(0, period) });
      }
    };
    /* after the opening screen's first frame, so it appears at once */
    requestAnimationFrame(() => setTimeout(build, 0));
    addEventListener('resize', build);
  }
  const stopDust = () => {
    if (!dustBox) return;
    dustBox.getAnimations({ subtree: true }).forEach(a => a.cancel());
    dustBox = null;
  };

  /* =========================================================
     19. The opening
     ========================================================= */
  const intro = $('#intro');
  const main = $('#main');
  const footer = $('#footer');
  const skipBtn = $('#skip');
  let opened = false, openTl = null;   /* openTl.progress(1) skips the opening to its end */
  let namesWritten;                    /* called once the hero's names have finished writing themselves */
  const namesDone = new Promise(r => { namesWritten = r; });
  const openAnims = [];                /* every Web Animation of the opening screen, cancelled in finish() */

  /* GSAP's eases as CSS curves, for the Web Animations below */
  const EASE = {
    quadIn: 'cubic-bezier(.55, .085, .68, .53)', quadOut: 'cubic-bezier(.25, .46, .45, .94)', quadInOut: 'cubic-bezier(.455, .03, .515, .955)',
    cubicIn: 'cubic-bezier(.55, .055, .675, .19)', cubicOut: 'cubic-bezier(.215, .61, .355, 1)', cubicInOut: 'cubic-bezier(.645, .045, .355, 1)',
    quartOut: 'cubic-bezier(.165, .84, .44, 1)'
  };
  /* one Web Animation; when it ends, its last frame is written to the element (through GSAP, so the
     scroll animations later start from the right place) and the animation is released */
  const play = (node, frames, duration, delay, easing, final) => {
    const a = node.animate(frames, { duration, delay, easing, fill: 'both' });
    a.onfinish = () => { if (final) final(node); a.cancel(); };
    return a;
  };

  function heroIn(fast) {
    namesDrawn = true;
    const els = ['.hero__kicker', '.hero__tagline', '.hero__date', '.hero__place', '.hero__cue', '.hero__frame', '.hero__toran', '.diya'];
    if (reduce) {
      els.forEach(s => $$(s).forEach(n => { n.style.transition = 'opacity .6s ease'; n.style.opacity = 1; }));
      namesReady.then(() => {
        nameParts.forEach(p => { p.fill.style.transition = 'opacity .6s ease'; });
        setNamesState(1);
        namesWritten();
      });
      return;
    }
    /* the same choreography as before, as Web Animations: they run on the graphics chip, so the hero comes
       in smoothly even while the phone is busy (seconds: k = .45 when the opening was skipped) */
    const k = fast ? .45 : 1, ms = sec => sec * 1000 * k;
    const home = $('#home');
    home.classList.add('is-entering');   /* own layers while they come in (see the end of the stylesheet) */
    const t0 = performance.now();
    const shown = { opacity: 1 }, settled = { opacity: 1, y: 0 };
    const toran = $('.hero__toran');
    if (toran) play(toran, [{ transform: 'translateY(-100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], ms(1.4), 0, EASE.quartOut, n => G.set(n, { yPercent: 0, ...shown }));
    $$('.diya').forEach((n, i) => play(n, [{ transform: 'translateY(-70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], ms(1.6), ms(.1 + .1 * i), EASE.quartOut, x => G.set(x, settled)));
    const frame = $('.hero__frame');
    if (frame) play(frame, [{ opacity: 0 }, { opacity: 1 }], ms(1.6), 0, EASE.cubicOut, n => G.set(n, shown));
    const kicker = $('.hero__kicker');
    if (kicker) play(kicker, [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], ms(.9), ms(.15), EASE.quartOut, n => G.set(n, settled));
    ['.hero__tagline', '.hero__date', '.hero__place'].forEach((sel, i) => {
      const n = $(sel);
      if (n) play(n, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], ms(1), ms(1.25 + .14 * i), EASE.quartOut, x => G.set(x, settled));
    });
    const cue = $('.hero__cue');
    if (cue) play(cue, [{ opacity: 0 }, { opacity: 1 }], 800, ms(2), EASE.quadOut, n => { G.set(n, shown); home.classList.remove('is-entering'); });
    else setTimeout(() => home.classList.remove('is-entering'), ms(2) + 800);
    /* the names write themselves in gold, one part after another */
    namesReady.then(() => {
      const late = (performance.now() - t0) / 1000;
      const done = () => setNamesState(1);
      let end = 0;
      nameParts.forEach((p, i) => {
        /* on a phone the writing (drawn on the main thread) waits until the portal has swept past, so the two
           never share the phone's frames */
        const st = Math.max(0, .25 * k + (touchPhone && !fast ? .85 : 0) + i * .32 * k - late) * 1000;
        play(p.stroke, [{ strokeDashoffset: 1800, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], ms(1.7), st, EASE.cubicInOut, done);
        play(p.sweep, [{ transform: `translate(${-p.sweepW}px, 0)` }, { transform: 'translate(0, 0)' }], ms(1.25), st, EASE.quadInOut, done);
        play(p.fill, [{ opacity: 0 }, { opacity: 1 }], ms(1), st + ms(1.05), EASE.cubicOut, done);
        play(p.stroke, [{ opacity: 1 }, { opacity: .35 }], ms(1), st + ms(1.4), EASE.quadOut, done);
        end = Math.max(end, st + ms(2.05));   /* the last name is filled with ink */
      });
      setTimeout(namesWritten, end);
    });
  }

  let motionReady = false, motionIdle = 0;
  function motion() {
    if (motionReady) return;
    motionReady = true;
    if (motionIdle) { ('cancelIdleCallback' in window ? cancelIdleCallback : clearTimeout)(motionIdle); motionIdle = 0; }
    setupMotion();
  }

  /* Building every scroll animation and then re-measuring the page take ~50 ms each on a mid-range phone.
     Run while the names were still writing themselves (on the main thread: they are SVG strokes), those two
     stalls made the writing jump. So they wait until the last name is filled in, or until the guest starts
     scrolling, whichever comes first, and then for a quiet moment. */
  let settled = false;
  function settleLater() {
    const idle = (fn, timeout) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 150));
    const evs = ['touchstart', 'wheel', 'keydown', 'scroll'];
    const now = () => {
      if (settled) return;
      settled = true;
      evs.forEach(ev => removeEventListener(ev, now, true));
      motion();
      idle(() => ST && ST.refresh(), 400);
    };
    evs.forEach(ev => addEventListener(ev, now, { capture: true, passive: true }));
    Promise.race([namesDone, new Promise(r => setTimeout(r, 4500))]).then(() => idle(now, 600));
  }

  function finish() {
    if (!intro.isConnected) return;
    wakeLights();
    DV.adapt(1800);   /* with the hero's lights on: if this phone can't keep up, the lighter version takes over */
    if (!motionReady) settleLater();
    stopDust();
    /* the opening's own animations hold their last frame ('forwards'/dreamyvibes/'both') on an element that is about to
       go: left alive, they kept Chrome from handing any later animation to the graphics chip, so the whole
       page was restyled on every frame for the rest of the visit */
    openAnims.forEach(a => a.cancel());
    openAnims.length = 0;
    intro.remove();
    root.classList.remove('is-locked');
    main.inert = false;
    footer.inert = false;
    showMusic();
    startScroll();
    if (location.hash.length > 1) {
      const t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(() => (lenis ? lenis.scrollTo(t, { immediate: true }) : t.scrollIntoView()), 60);
    }
  }

  /* the opening screen's own slow motion: the halo breathing, the mandala turning, the hint pulsing. Run as
     Web Animations with the same timing as the stylesheet's: on this page the CSS versions were not handed to
     the graphics chip, so the phone redrew the screen on every frame while the guest looked at it */
  let breath = [];
  function introMotion() {
    if (reduce) return;
    const halo = $('.medal__halo'), hint = $('.intro__hint');
    const pulse = (from, to) => [{ opacity: from, easing: 'ease-in-out' }, { opacity: to, easing: 'ease-in-out' }, { opacity: from }];
    intro.classList.add('is-animated');
    if (halo) breath.push(halo.animate(pulse(.55, .45), { duration: 3600, iterations: Infinity }));
    /* on phones a gentler, slower breath: dimming to 45% read as blinking */
    if (hint) breath.push(hint.animate(pulse(1, touchPhone ? .72 : .45), { duration: touchPhone ? 4600 : 3200, iterations: Infinity }));
    /* the ring's mandala and its copy in the centre turn together (started in the same frame). Not on phones:
       hairlines turned a fraction of a degree each frame crawl and sparkle on a phone screen (flicker) */
    if (!touchPhone) $$('.medal__mandala').forEach(m => openAnims.push(m.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 90000, iterations: Infinity })));
  }

  function open(skipAnim) {
    if (opened) return;
    opened = true;
    breath.forEach(a => a.cancel());   /* the halo and hint stop pulsing as the card opens (the mandala turns on) */
    if (motionIdle) { ('cancelIdleCallback' in window ? cancelIdleCallback : clearTimeout)(motionIdle); motionIdle = 0; }
    $('#names').style.visibility = 'visible';
    $('#home').classList.add('is-open');
    startSong(true);
    skipBtn.hidden = false;
    intro.classList.add('is-opening');
    libsReady.then(() => runOpening(skipAnim));
  }

  function runOpening(skipAnim) {
    if (reduce || skipAnim) {
      const fade = () => { intro.style.transition = 'opacity .6s ease'; intro.style.opacity = 0; setTimeout(finish, 620); };
      fade();
      heroIn(!reduce);
      return;
    }
    /* The lotus portal: the medallion's centre melts away, its gold rim lights up, and the emerald
       medallion widens into a ring that sweeps off the screen, uncovering the invitation that is already
       waiting underneath. Everything moves by transform and opacity alone, as Web Animations, so the
       graphics chip runs all of it and the script does nothing frame by frame (see .intro__veil in the
       stylesheet for why there is no clip-path here any more). Times in seconds. */
    const medal = $('#medal');
    const box = intro.getBoundingClientRect(), vw = box.width, vh = box.height;
    const r0 = medal.getBoundingClientRect();
    const mx = r0.left + r0.width / 2, my = r0.top + r0.height / 2, R = r0.width / 2;
    const far = Math.hypot(Math.max(mx, vw - mx), Math.max(my, vh - my)) + 40;
    const HOLE = .62;                         /* the ring's hole is this share of the medallion's radius */
    const S0 = .92, S1 = far / (HOLE * R);    /* medallion scale: a small breath in, then past the corners */
    /* the veil: the opening screen's ivory light, centred on the medallion and big enough to cover the screen,
       with a round hole of 80% of the medallion's radius (always under the ring, which runs from 62% to 100%).
       It takes over from .intro__bg at once, pixel for pixel the same, so the phone draws it now, in the same
       frame, rather than in the middle of the portal (where a phone that had not drawn it yet flashed) */
    const veil = $('#veil'), L = Math.ceil(2 * far), vx = mx - L / 2, vy = my - L / 2;
    const holeR = .8 * R * S0;
    Object.assign(veil.style, {
      display: 'block', width: L + 'px', height: L + 'px', transform: `translate(${vx.toFixed(1)}px, ${vy.toFixed(1)}px)`, willChange: 'transform',
      background: `radial-gradient(${(1.2 * vw).toFixed(1)}px ${(.7 * vh).toFixed(1)}px at ${(vw / 2 - vx).toFixed(1)}px ${(.42 * vh - vy).toFixed(1)}px, #FFFEFA 0%, rgba(251, 248, 241, 0) 62%), #FBF8F1`
    });
    veil.style.webkitMask = veil.style.mask = `radial-gradient(circle at 50% 50%, transparent ${holeR.toFixed(1)}px, #000 ${(holeR + 1).toFixed(1)}px)`;
    intro.classList.add('has-veil');

    const anims = openAnims, timers = [];
    const at = (sec, fn) => timers.push({ sec, fn, t: setTimeout(() => { fn(); fn.done = true; }, sec * 1000) });
    const add = (node, frames, dur, delay, easing) => { if (node) anims.push(node.animate(frames, { duration: dur * 1000, delay: delay * 1000, easing, fill: 'both' })); };

    /* the words leave, the monogram fades, the halo brightens */
    add($('.intro__kicker'), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-18px)' }], .45, 0, EASE.cubicIn);
    ['.intro__names', '.intro__date', '.intro__place', '.intro__to', '.intro__hint'].forEach((sel, n) =>
      add($(sel), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(18px)' }], .45, .03 * n, EASE.cubicIn));
    add($('.medal__mono'), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.7)' }], .35, 0, EASE.cubicIn);
    add($('.medal__halo'), [{ opacity: .55, transform: 'none' }, { opacity: 1, transform: 'scale(1.3)' }], .5, 0, EASE.cubicOut);
    /* the portal's own curve (cubic ease-in, p = u^3), sampled finely so the medallion and the veil follow
       exactly the same curve (a CSS curve only approximates it) */
    const STEPS = 24, cubic = k => Math.pow(k / STEPS, 3);
    /* the medallion: a breath in (0-0.5 s), then it widens past the corners (0.5-1.75 s); the veil holds still
       for the breath, then widens with it, so its hole stays under the ring */
    const at0 = `translate(${vx.toFixed(1)}px, ${vy.toFixed(1)}px)`;
    const medalFrames = [{ transform: 'rotate(0deg) scale(1)', offset: 0, easing: EASE.cubicInOut }];
    const veilFrames = [{ transform: `${at0} scale(1)`, offset: 0 }];
    for (let k = 0; k <= STEPS; k++) {
      const p = cubic(k), s = S0 + (S1 - S0) * p, offset = (.5 + 1.25 * k / STEPS) / 1.75;
      medalFrames.push({ transform: `rotate(${(40 + 90 * p).toFixed(2)}deg) scale(${s.toFixed(4)})`, offset });
      veilFrames.push({ transform: `${at0} scale(${(s / S0).toFixed(4)})`, offset });
    }
    add(medal, medalFrames, 1.75, 0, 'linear');
    add(veil, veilFrames, 1.75, 0, 'linear');
    /* the gold line round the centre lights up, then the centre melts away into the portal */
    add($('.medal__rim'), [{ opacity: 0 }, { opacity: 1 }], .4, .3, EASE.quadInOut);
    add($('.medal__core'), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.8)' }], .55, .5, EASE.quadIn);
    /* the golden dust and the garlands are gone before the portal reaches them */
    add(dustBox, [{ opacity: 1 }, { opacity: 0 }], .3, .45, EASE.quadIn);
    add($('.sheet'), [{ opacity: 1 }, { opacity: 0 }], .5, .6, EASE.quadIn);
    add(intro, [{ opacity: 1 }, { opacity: 0 }], .15, 1.65, EASE.quartOut);

    at(.75, () => heroIn(false));
    at(1.05, petals);
    at(1.3, () => { intro.style.pointerEvents = 'none'; });
    at(1.8, finish);
    /* "Skip" during the opening: everything jumps to its end */
    openTl = {
      progress() {
        timers.forEach(x => { clearTimeout(x.t); if (!x.fn.done && x.fn !== finish) { x.fn.done = true; x.fn(); } });
        anims.forEach(a => a.finish());
        finish();
      }
    };
  }

  /* The hero's sparkles, diya flames and glows are drawn inside SVG pictures, which the phone has to repaint
     on every frame (an SVG shape's animation cannot be handed to the graphics chip). They hold still
     (html.hold-lights) during the opening, so the portal has the phone to itself, and whenever the hero is
     off-screen. Mid-range phones keep them still altogether (see the stylesheet). */
  DV.pauseOffscreen('main > section, footer');   /* every section's CSS animations pause while far off-screen */
  let heroSeen = true, lightsReady = false;
  const lights = () => root.classList.toggle('hold-lights', !(lightsReady && heroSeen));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { heroSeen = en.isIntersecting; lights(); }, { rootMargin: '10% 0px' }).observe($('#home'));
  }
  const wakeLights = () => setTimeout(() => { lightsReady = true; lights(); }, 600);
  lights();

  function initIntro() {
    const params = new URLSearchParams(location.search);
    const direct = params.has('reply') || /^#(rsvp|venue|celebrations|gallery|countdown)$/.test(location.hash) || params.has('nointro');
    main.inert = true;
    footer.inert = true;
    if (direct) {
      opened = true;
      startSong(false);
      namesDrawn = true;
      $('#names').style.visibility = 'visible';
    $('#home').classList.add('is-open');
      namesReady.then(() => setNamesState(1));
      namesWritten();
      ['.hero__kicker', '.hero__tagline', '.hero__date', '.hero__place', '.hero__cue', '.hero__frame', '.hero__toran', '.diya'].forEach(s => $$(s).forEach(n => { n.style.opacity = 1; }));
      libsReady.then(finish);
      return;
    }
    root.classList.add('is-locked');
    requestAnimationFrame(() => intro.classList.add('is-ready'));
    startDust();
    introMotion();
    whenIdle(buildPetals);
    $('#open').addEventListener('click', () => open(false));
    setTimeout(() => { skipBtn.hidden = false; requestAnimationFrame(() => skipBtn.classList.add('is-on')); }, 1000);
    skipBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (!opened) open(true);
      else if (openTl) openTl.progress(1);
    });
  }

  /* =========================================================
     20. Go
     ========================================================= */
  window.scrollTo(0, 0);
  initIntro();
  /* the scroll animations are not needed while the card is closed: they are built at a quiet moment once it
     has opened (see finish()), so nothing heavy runs while the guest looks at the opening screen */

  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { drawHeroArch(); }) : null;
  if (ro) ro.observe($('.hero__frame'));
  addEventListener('load', () => ST && ST.refresh());
})();
