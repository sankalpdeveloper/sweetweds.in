/* Moonlit Vows — rendering, motion and every click interaction */
(() => {
  'use strict';

  const D = window.INVITE;
  if (!D) { console.error('Moonlit Vows: content.js did not load.'); return; }

  const root = document.documentElement;
  const body = document.body;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const { lite, reduce } = window.DV;   /* device tier and reduced motion: assets/lib/dv.js */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const get = path => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), D);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svgUse = (id, cls, viewBox = '0 0 24 24') => {
    const s = document.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', viewBox);
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('fill', 'none');
    if (cls) s.setAttribute('class', cls);
    const u = document.createElementNS(SVG_NS, 'use');
    u.setAttribute('href', id);
    s.appendChild(u);
    return s;
  };
  const mapsUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* =========================================================
     1. Fill the page from content.js
     ========================================================= */
  $$('[data-text]').forEach(n => {
    const v = get(n.dataset.text);
    if (v != null) n.textContent = v;
  });
  $$('[data-src]').forEach(n => { const v = get(n.dataset.src); if (v) n.src = v; });
  $$('[data-alt]').forEach(n => { const v = get(n.dataset.alt); if (v) n.alt = v; });

  const { bride, groom } = D.couple;
  document.title = `${bride} & ${groom} · ${D.dateLong.replace(/^[^,]+,\s*/, '')}`;
  $('#maps').href = mapsUrl(D.venue.mapsQuery || D.venue.address);
  const ringText = $('#ring-text');
  if (ringText) ringText.textContent = `${bride} · ${groom} · ${D.dateRoman} · ${D.place.split(',').pop().trim()} · `.toUpperCase();

  /* personal greeting: index.html?to=The%20Sharma%20Family */
  const params = new URLSearchParams(location.search);
  const guest = (params.get('to') || params.get('guest') || '').trim().slice(0, 60);
  if (guest) $('#guest').textContent = guest;

  /* names, letter by letter */
  const names = $('#names');
  names.setAttribute('aria-label', `${bride} and ${groom}`);
  let li = 0;
  $$('.names__one, .names__two', names).forEach(part => {
    const word = part.textContent;
    part.textContent = '';
    part.setAttribute('aria-hidden', 'true');
    [...word].forEach(c => {
      const s = el('span', 'ch', c);
      s.style.setProperty('--i', li++);
      part.appendChild(s);
    });
  });
  $('.names__and', names).setAttribute('aria-hidden', 'true');

  /* moon phase path: p = 0 new moon … 1 full moon (waxing) */
  const phasePath = (p, cx = 20, cy = 20, r = 15) => {
    p = clamp(p, 0, 1);
    if (p < .005) return '';
    if (p > .995) return `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}A${r} ${r} 0 1 1 ${cx} ${cy - r}Z`;
    const rx = Math.abs(1 - 2 * p) * r;
    return `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}A${rx} ${r} 0 0 ${p < .5 ? 0 : 1} ${cx} ${cy - r}Z`;
  };

  /*
    The storybook frame, drawn on a 440 x 630 grid that matches the figure.
    Photo: x 20–420, y 50–610, a semicircle on top (centre 220,250, radius 200).
    Each outline is two halves that start at the crown, so the gold draws
    itself down both sides at once.
  */
  const archHalves = d => {
    const L = 20 - d, R = 420 + d, B = 610 + d, r = 200 + d, c = 14 + d, top = 250 - r;
    return [
      `M220 ${top}A${r} ${r} 0 0 0 ${L} 250V${B - c}Q${L} ${B} ${L + c} ${B}H220`,
      `M220 ${top}A${r} ${r} 0 0 1 ${R} 250V${B - c}Q${R} ${B} ${R - c} ${B}H220`
    ];
  };
  const leaf = (x, y, a) => `<path class="leaf" transform="translate(${x} ${y}) rotate(${a})" d="M0 0c3-5 9-6 13-4-2 5-8 7-13 4z"/>`;
  const FRAME_ART = `<svg class="frame-art" viewBox="0 0 440 630" aria-hidden="true" focusable="false">
    <g class="fa-inner">${archHalves(7).map(d => `<path d="${d}"/>`).join('')}</g>
    <g class="fa-glow">${archHalves(14).map(d => `<path d="${d}" pathLength="1"/>`).join('')}</g>
    <g class="fa-outer">${archHalves(14).map(d => `<path d="${d}" pathLength="1"/>`).join('')}</g>
    <g class="fa-vine">
      <path pathLength="1" d="M6 262c-8 20 7 34-1 56s7 36-1 58s6 30 0 48"/>
      <path pathLength="1" d="M434 410c8 20-7 34 1 56s-7 36 1 58s-6 22 0 38"/>
      ${leaf(5, 290, 200)}${leaf(4, 318, 150)}${leaf(5, 352, 205)}${leaf(4, 386, 145)}${leaf(5, 418, 210)}
      ${leaf(435, 440, -20)}${leaf(436, 472, 30)}${leaf(435, 506, -25)}${leaf(436, 540, 35)}
    </g>
    <g class="fa-orn">
      <path d="M220 6l2.6 8.4 8.4 2.6-8.4 2.6-2.6 8.4-2.6-8.4-8.4-2.6 8.4-2.6z"/>
      <circle cx="204" cy="20" r="1.6"/dreamyvibes/><circle cx="236" cy="20" r="1.6"/>
      <path d="M220 619l4 5-4 5-4-5z"/>
      <circle cx="6" cy="250" r="2"/dreamyvibes/><circle cx="434" cy="250" r="2"/>
    </g>
  </svg>`;
  /* gold particles: [left %, top %, cycle seconds, offset seconds, small dot?] */
  const GLINTS = [[3, 34, 9, 1], [97, 18, 11, 5], [50, 1.5, 10, 8], [98, 74, 8.5, 3, 1], [1, 60, 12, 7, 1], [72, 98, 9.5, 2]];

  /* story chapters, drawn as waxing moons */
  const chapters = $('#chapters');
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  D.story.forEach((ch, i) => {
    const art = el('article', 'chapter');
    const fig = el('figure', 'chapter__fig');
    fig.dataset.reveal = '';
    /* arch (rounded window) > wipe (slides up from below) > inner (slides down by the same amount, so the photo
       stands still while it is uncovered from the bottom up) > photo. Two moving layers instead of an animated
       clip-path, which a phone has to repaint on every frame of the reveal. */
    const arch = el('div', 'arch');
    const wipe = el('div', 'arch__wipe');
    const inner = el('div', 'arch__inner');
    const img = el('img');
    img.src = ch.photo; img.alt = ch.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
    if (ch.focus) img.style.objectPosition = ch.focus;   /* e.g. focus: '50% 30%' keeps faces in frame */
    inner.appendChild(img);
    wipe.appendChild(inner);
    arch.appendChild(wipe);
    /* the wrapper floats; the picture inside keeps its shadow, so the shadow is painted once, not every frame */
    const roses = ['tr', 'bl'].map(c => {
      const r = el('span', `chapter__rose chapter__rose--${c}`);
      r.setAttribute('aria-hidden', 'true');
      const img = el('img');
      img.src = 'images/rose-corner.webp'; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      r.appendChild(img);
      return r;
    });
    const glints = GLINTS.map(([x, y, d, dl, dot]) => {
      const g = el('i', dot ? 'glint glint--dot' : 'glint');
      g.style.left = x + '%'; g.style.top = y + '%';
      g.style.setProperty('--d', d + 's'); g.style.setProperty('--dl', -dl + 's');
      return g;
    });
    const glow = el('span', 'chapter__glow');
    fig.append(glow, arch);
    fig.insertAdjacentHTML('beforeend', FRAME_ART);
    fig.append(...roses, ...glints);

    const txt = el('div', 'chapter__txt');
    const meta = el('div', 'chapter__meta');
    meta.dataset.reveal = '';
    const ph = document.createElementNS(SVG_NS, 'svg');
    ph.setAttribute('viewBox', '0 0 40 40');
    ph.setAttribute('class', 'chapter__phase');
    ph.setAttribute('aria-hidden', 'true');
    const p = D.story.length > 1 ? .22 + (i / (D.story.length - 1)) * .78 : 1;
    ph.innerHTML = `<circle cx="20" cy="20" r="15"/dreamyvibes/><path d="${phasePath(p)}"/>`;
    /* the sweep of light is a bright copy of the label seen through a moving window: two composited slides,
       nothing redrawn per frame */
    const label = `Chapter ${numerals[i] || i + 1}`;
    const num = el('span', 'chapter__num', label);
    const shine = el('span', 'chapter__shine');
    shine.setAttribute('aria-hidden', 'true');
    shine.appendChild(el('span', null, label));
    num.appendChild(shine);
    meta.append(ph, num);
    const when = el('p', 'chapter__when', ch.when); when.dataset.reveal = '';
    const h = el('h3', null, ch.title); h.dataset.reveal = '';
    const t = el('p', 'chapter__text', ch.text); t.dataset.reveal = '';
    txt.append(meta, when, h, t);
    art.append(fig, txt);
    chapters.appendChild(art);
  });

  /* celebration cards (front: photo, back: details) */
  const track = $('#events');
  D.events.forEach((ev, i) => {
    const card = el('article', 'ev');
    card.style.setProperty('--n', i);
    const inner = el('div', 'ev__inner');

    const front = el('div', 'ev__face ev__front');
    const img = el('img');
    img.src = ev.photo; img.alt = ev.alt || ''; img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
    const num = el('span', 'ev__num', String(i + 1).padStart(2, '0'));
    const flip = el('button', 'ev__flip');
    flip.type = 'button';
    flip.setAttribute('aria-label', `Show the details for the ${ev.name}`);
    flip.append(el('span', null, 'Details'));
    const fsvg = document.createElementNS(SVG_NS, 'svg');
    fsvg.setAttribute('viewBox', '0 0 24 24'); fsvg.setAttribute('fill', 'none'); fsvg.setAttribute('stroke-width', '1.6');
    fsvg.innerHTML = '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/>';
    flip.appendChild(fsvg);
    const ft = el('div', 'ev__front-txt');
    ft.append(el('span', 'ev__when', `${ev.day.slice(0, 3)} · ${ev.date}`), el('h3', null, ev.name), el('p', 'ev__tag', ev.tagline));
    front.append(img, el('div', 'ev__shade'), num, flip, ft);

    const back = el('div', 'ev__face ev__back');
    back.inert = true;
    const bi = el('div', 'ev__back-in');
    const dl = el('dl');
    const row = (k, v) => { const d = el('div'); d.append(el('dt', null, k), el('dd', null, v)); dl.appendChild(d); return d; };
    row('When', `${ev.day}, ${ev.date} · ${ev.time}`);
    row('Where', ev.venue);
    const dress = row('Dress code', ev.dress);
    if (ev.swatches && ev.swatches.length) {
      const sw = el('div', 'ev__swatches');
      ev.swatches.forEach(c => { const dot = el('i'); dot.style.background = c; sw.appendChild(dot); });
      dress.querySelector('dd').appendChild(sw);
    }
    const links = el('div', 'ev__links');
    const dir = el('a', null, 'Directions');
    dir.href = mapsUrl(`${ev.venue}, ${D.venue.mapsQuery || D.venue.address}`);
    dir.target = '_blank'; dir.rel = 'noopener';
    const backBtn = el('button', 'ev__back-btn', 'Turn back');
    backBtn.type = 'button';
    links.append(dir, backBtn);
    bi.append(el('h3', null, ev.name), dl, links);
    back.appendChild(bi);

    inner.append(front, back);
    card.appendChild(inner);
    track.appendChild(card);

    card.setFlip = on => {
      card.classList.toggle('is-flipped', on);
      front.inert = on;
      back.inert = !on;
    };
    const toggle = () => {
      const on = !card.classList.contains('is-flipped');
      card.setFlip(on);
      (on ? backBtn : flip).focus({ preventScroll: true });
    };
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      toggle();
    });
  });

  /* gallery: polaroids orbiting the moon, and the album they open into */
  const orbitRing = $('#orbit-ring');
  const albumTrack = $('#album-track');
  const albumThumbs = $('#album-thumbs');
  $('#orbit-cover').src = (D.gallery[0] || {}).photo || '';
  $('#orbit-count').textContent = String(D.gallery.length).padStart(2, '0');
  const lazyImg = (src, alt) => {
    const img = el('img');
    img.src = src; img.alt = alt; img.loading = 'lazy'; img.decoding = 'async';
    return img;
  };
  D.gallery.forEach((g, i) => {
    const label = g.caption || g.alt || `Photo ${i + 1}`;

    const p = el('button', 'polaroid');
    p.type = 'button';
    p.dataset.i = i;
    p.setAttribute('aria-label', `Open photo: ${label}`);
    p.appendChild(lazyImg(g.photo, ''));
    orbitRing.appendChild(p);

    const slide = el('figure', 'album__slide');
    const b = el('button', 'album__photo');
    b.type = 'button';
    b.dataset.i = i;
    b.setAttribute('aria-label', `View full size: ${label}`);
    b.appendChild(lazyImg(g.photo, g.alt || ''));
    slide.append(b, el('figcaption', 'album__cap', g.caption || ''));
    albumTrack.appendChild(slide);

    const t = el('button', 'album__thumb');
    t.type = 'button';
    t.dataset.i = i;
    t.setAttribute('aria-label', `Photo ${i + 1}: ${label}`);
    t.appendChild(lazyImg(g.photo, ''));
    albumThumbs.appendChild(t);
  });

  /* venue notes */
  const notes = $('#venue-notes');
  D.venue.notes.forEach(n => {
    const d = el('div', 'venue__note');
    d.dataset.reveal = '';
    d.append(el('dt', null, n.label), el('dd', null, n.text));
    notes.appendChild(d);
  });

  /* rsvp event chips */
  const chips = $('#chips');
  D.events.forEach(ev => {
    const l = el('label', 'chip');
    const inp = el('input');
    inp.type = 'checkbox'; inp.name = 'events'; inp.value = ev.key; inp.checked = true;
    l.append(inp, el('span', null, ev.name));
    chips.appendChild(l);
  });

  /* =========================================================
     2. Sparkles — every click leaves a little stardust
     ========================================================= */
  const sparks = $('.sparks');
  const PALETTE = ['#D9C49A', '#F4E6C3', '#FFF6DD', '#C9A86A'];
  /* the four-point star as a tiny picture in each colour (cheaper to move than a clip-path) */
  const STAR = PALETTE.map(c => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 0L61 39L100 50L61 61L50 100L39 61L0 50L39 39Z' fill='${encodeURIComponent(c)}'/%3E%3C/svg%3E")`);
  const burst = (x, y, n = 8, spread = 46, big = false) => {
    if (reduce) return;
    if (lite) n = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      const dot = Math.random() < (big ? .35 : .2);
      const s = el('span', dot ? 'spark spark--dot' : 'spark');
      const size = big ? rand(6, 15) : rand(5, 10);
      s.style.width = s.style.height = size + 'px';
      if (dot) s.style.backgroundColor = PALETTE[i % PALETTE.length];
      else s.style.backgroundImage = STAR[i % STAR.length];
      sparks.appendChild(s);
      const a = (i / n) * Math.PI * 2 + rand(-.3, .3);
      const d = spread * rand(.6, 1.25);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d + (big ? 30 : 10);
      const rot = rand(-180, 180);
      s.animate([
        { transform: `translate(${x - size / 2}px, ${y - size / 2}px) scale(0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x - size / 2 + dx * .75}px, ${y - size / 2 + dy * .6}px) scale(1) rotate(${rot * .6}deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${x - size / 2 + dx}px, ${y - size / 2 + dy}px) scale(0) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: rand(700, 1100) * (big ? 1.4 : 1), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = () => s.remove();
    }
  };
  /* on a tap (click), not on every touch: a finger starting a scroll no longer throws stardust */
  addEventListener('click', e => {
    if (e.button !== 0 || e.target.closest('input, textarea, .lb, .events__track')) return;
    burst(e.clientX, e.clientY, 7, 40);
  }, { passive: true });

  /* a shower of navy and gold rose petals, the way guests are welcomed at the door */
  const PETALS = [['#2B3C82', '#121C45'], ['#F4E6C3', '#B8975A'], ['#22306A', '#0F1838'], ['#ECD9AC', '#9C7B3F']];
  const petalShower = (n = 34) => {
    if (reduce) return;
    if (lite) n = Math.min(n, 12);
    const H = innerHeight + 60;
    for (let i = 0; i < n; i++) {
      const p = el('span', 'petal');
      const [a, b] = PETALS[i % PETALS.length];
      const w = rand(10, 19);
      p.style.width = w + 'px';
      p.style.height = (w * 1.3) + 'px';
      p.style.background = `radial-gradient(120% 90% at 30% 20%, ${a}, ${b})`;
      sparks.appendChild(p);
      const x = rand(-.05, 1.05) * innerWidth, drift = rand(-130, 130), sway = rand(20, 46);
      const r0 = rand(0, 360), spin = rand(-540, 540);
      const at = (k, dx) => `translate(${(x + drift * k + dx).toFixed(1)}px, ${(-40 + H * k).toFixed(1)}px) rotate(${(r0 + spin * k).toFixed(1)}deg) rotateX(${(k * 540).toFixed(0)}deg)`;
      p.animate([
        { transform: at(0, 0), opacity: 0 },
        { transform: at(.3, sway), opacity: 1, offset: .3 },
        { transform: at(.65, -sway), opacity: 1, offset: .65 },
        { transform: at(1, 0), opacity: 0 }
      ], { duration: rand(4200, 7400), delay: rand(0, 1800), easing: 'linear', fill: 'both' }).onfinish = () => p.remove();
    }
  };

  /* =========================================================
     3. The gate: break the seal, the doors swing open
     ========================================================= */
  const gate = $('#gate');
  const seal = $('#seal');
  const goLive = () => {
    body.classList.remove('is-sealed');
    body.classList.add('is-live');
    dispatchEvent(new Event('scroll'));   /* let the scroll-linked pieces (the moon button) catch up */
  };
  /* the crack of the wax seal: decoded up front so it plays the instant it is tapped.
     Opened straight from a folder (file://) the download fails and the plain <audio> fallback plays it. */
  const SOUND_SRC = 'audio/seal-break.mp3';
  const AC = window.AudioContext || window.webkitAudioContext;
  let actx = null, sealBuffer = null;
  if (AC) {
    try {
      actx = new AC();
      fetch(SOUND_SRC).then(r => r.arrayBuffer())
        .then(ab => new Promise((ok, no) => actx.decodeAudioData(ab, ok, no)))
        .then(b => { sealBuffer = b; })
        .catch(() => { sealBuffer = null; });
    } catch (_) { actx = null; }
  }
  const sealFallback = new Audio(SOUND_SRC);
  sealFallback.preload = 'auto';
  sealFallback.volume = 1;
  const unlockAudio = () => { if (actx && actx.state === 'suspended') actx.resume().catch(() => {}); };
  const playSeal = () => {
    unlockAudio();
    if (actx && sealBuffer) {
      const src = actx.createBufferSource();
      const gain = actx.createGain();
      gain.gain.value = 1.15;
      src.buffer = sealBuffer;
      src.connect(gain).connect(actx.destination);
      src.start(0);
      return;
    }
    sealFallback.currentTime = 0;
    sealFallback.play().catch(() => { /* sound blocked: the animation still runs */ });
  };
  /* touching the seal counts as permission to play sound, so unlock audio as early as possible */
  seal.addEventListener('pointerdown', unlockAudio);
  seal.addEventListener('touchstart', unlockAudio, { passive: true });
  let opened = false;
  /* set up with the song further down; the seal tap is the gesture that lets it play */
  let startSong = () => {};
  const openGate = () => {
    if (opened) return;
    opened = true;
    playSeal();
    startSong();
    const r = seal.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 26, 120, true);
    seal.classList.add('is-broken');
    seal.disabled = true;
    if (reduce) {
      gate.classList.add('is-gone');
      goLive();
      settle();
    } else {
      /* no flash of light: the doors swing open onto the invitation itself,
         which steps forward out of the shadow as they part */
      /* the work is spread over a few frames, so the doors start their swing without a stutter.
         While they swing the sky holds still and the photo waits: the phone only has to move
         pictures it has already painted. The stars start to twinkle once the doors are open. */
      setTimeout(() => {
        gate.classList.add('is-open');
        requestAnimationFrame(() => {
          goLive();
          requestAnimationFrame(() => startSky(true));
        });
        setTimeout(() => petalShower(innerWidth < 700 ? (lite ? 12 : 20) : 30), 320);
      }, 380);
      setTimeout(() => gate.classList.add('is-gone'), 1900);
      setTimeout(settle, 3200);
    }
    setTimeout(() => { gate.hidden = true; }, reduce ? 1100 : 3200);
    setTimeout(() => $('.moon').focus({ preventScroll: true }), reduce ? 50 : 2300);
  };
  /* after the opening: the photo begins its slow settle and the sky starts to twinkle */
  function settle() {
    body.classList.add('is-settled');
    startSky();
    DV.adapt(1500);   /* with the sky twinkling: if this phone can't keep up, the lighter version takes over */
  }
  scrollTo(0, 0);
  body.classList.add('is-sealed');
  seal.addEventListener('click', openGate);
  addEventListener('keydown', e => {
    if (!opened && (e.key === 'Enter' || e.key === ' ') && document.activeElement === body) { e.preventDefault(); openGate(); }
  });
  /* skip the gate when sharing a direct link to a section, e.g. #rsvp */
  if (location.hash && location.hash.length > 1 && $(location.hash)) {
    opened = true;
    gate.hidden = true;
    goLive();
    body.classList.add('is-settled');
    requestAnimationFrame(() => $(location.hash).scrollIntoView());
  } else {
    seal.focus({ preventScroll: true });
  }

  /* =========================================================
     4. Night sky — twinkling stars, shooting stars on tap
     ========================================================= */
  const hero = $('.hero');
  const canvas = $('.sky');
  const ctx = canvas.getContext('2d');
  /* skyOn: sized and drawn; skyRun: twinkling. tOff keeps the twinkle continuous after a still start */
  let W = 0, H = 0, stars = [], shooters = [], skyOn = false, skyRun = false, skyVisible = true, nextAuto = 0, raf = 0, stillAt = 0, tOff = 0;
  const sizeSky = () => {
    const dpr = lite ? 1 : Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = lite ? Math.round(clamp((W * H) / 9000, 50, 130)) : Math.round(clamp((W * H) / 4200, 90, 420));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.pow(Math.random(), 1.4) * H * .9,
      r: .3 + Math.pow(Math.random(), 3) * 1.5, p: Math.random() * 6.28, s: .4 + Math.random() * 1.6
    }));
  };
  const shoot = (x, y) => {
    const ang = rand(.32, .6);
    const sp = rand(9, 14);
    shooters.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, max: rand(48, 70) });
  };
  const drawSky = t => {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const a = .25 + .75 * (.5 + .5 * Math.sin(t * .001 * s.s + s.p));
      ctx.globalAlpha = a;
      ctx.fillStyle = '#FFF4DC';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      if (s.r > 1.35) {
        ctx.globalAlpha = a * .5;
        ctx.fillRect(s.x - s.r * 3, s.y - .25, s.r * 6, .5);
        ctx.fillRect(s.x - .25, s.y - s.r * 3, .5, s.r * 6);
      }
    }
    ctx.globalAlpha = 1;
    for (let i = shooters.length - 1; i >= 0; i--) {
      const m = shooters[i];
      m.x += m.vx; m.y += m.vy; m.life++;
      const k = m.life / m.max;
      const fade = k < .15 ? k / .15 : 1 - (k - .15) / .85;
      const tx = m.x - m.vx * 9, ty = m.y - m.vy * 9;
      const g = ctx.createLinearGradient(tx, ty, m.x, m.y);
      g.addColorStop(0, 'rgba(255,244,220,0)');
      g.addColorStop(1, `rgba(255,244,220,${.95 * fade})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(m.x, m.y); ctx.stroke();
      ctx.fillStyle = `rgba(255,248,230,${fade})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, 1.8, 0, 6.283); ctx.fill();
      if (m.life >= m.max) shooters.splice(i, 1);
    }
    if (t > nextAuto) { shoot(rand(0, W * .6), rand(0, H * .35)); nextAuto = t + rand(4500, 9000); }
  };
  let skyFrame = 0;
  const loop = t => {
    if (!lite || (skyFrame++ & 1) === 0) drawSky(t - tOff);   /* low-end phones: the sky twinkles at 30 frames a second */
    raf = skyRun && skyVisible && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => { if (!raf && skyRun && skyVisible && !document.hidden && !reduce) raf = requestAnimationFrame(loop); };
  /* startSky(true) paints one still sky; startSky() sets it twinkling */
  function startSky(still) {
    if (!skyOn) {
      skyOn = true;
      sizeSky();
      stillAt = performance.now();
      drawSky(stillAt);
    }
    if (still || reduce || skyRun) return;
    skyRun = true;
    tOff = performance.now() - stillAt;
    nextAuto = stillAt + 1500;
    wake();
  }
  new IntersectionObserver(([en]) => { skyVisible = en.isIntersecting; wake(); }).observe(hero);
  document.addEventListener('visibilitychange', wake);
  addEventListener('resize', () => { if (skyOn) { sizeSky(); if (!skyRun) drawSky(stillAt); } });
  hero.addEventListener('click', e => {
    if (e.target.closest('a, button')) return;
    const r = hero.getBoundingClientRect();
    shoot(e.clientX - r.left, e.clientY - r.top);
    startSky();
  });
  if (gate.hidden) startSky();

  /* make a wish on the moon */
  const moonBtn = $('.moon');
  moonBtn.addEventListener('click', () => {
    moonBtn.classList.remove('is-wish'); void moonBtn.offsetWidth; moonBtn.classList.add('is-wish');
    const r = moonBtn.getBoundingClientRect(), h = hero.getBoundingClientRect();
    for (let i = 0; i < 4; i++) setTimeout(() => shoot(r.left - h.left + rand(-60, 20), r.top - h.top + rand(-40, 10)), i * 160);
    burst(r.left + r.width / 2, r.top + r.height / 2, 16, 80, true);
    toast('Your wish is on its way');
  });

  /* =========================================================
     5. Countdown
     ========================================================= */
  const target = new Date(D.weddingStart).getTime();
  const cdEls = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const setNum = (node, v) => {
    if (node.textContent === v) return;
    node.textContent = v;
    if (reduce) return;
    node.classList.remove('tick'); void node.offsetWidth; node.classList.add('tick');
  };
  const pad = n => String(n).padStart(2, '0');
  const tickCd = () => {
    let r = Math.max(0, Math.floor((target - Date.now()) / 1000));
    setNum(cdEls.d, pad(Math.floor(r / 86400))); r %= 86400;
    setNum(cdEls.h, pad(Math.floor(r / 3600))); r %= 3600;
    setNum(cdEls.m, pad(Math.floor(r / 60)));
    setNum(cdEls.s, pad(r % 60));
  };
  tickCd();
  setInterval(tickCd, 1000);
  if (target < Date.now()) $('.countdown__title').innerHTML = 'We said <em>forever</em>';

  /* calendar file with every celebration */
  $('#add-cal').addEventListener('click', e => {
    DV.calendar(D.events.map(ev => ({
      uid: `${ev.key}-${new Date(ev.start).getTime()}`,
      start: ev.start,
      end: ev.end,
      title: `${ev.name} · ${bride} & ${groom}`,
      location: `${ev.venue}, ${D.venue.address}`,
      description: `${ev.tagline}. Dress code: ${ev.dress}.`
    })), `${bride}-${groom}-wedding`, 'Moonlit Vows');
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 14, 70, true);
    const n = D.events.length;
    toast(`Calendar file downloaded: open it to add ${n === 1 ? 'the event' : `all ${n} events`}`);
  });

  /* the chapter numbers' slow shimmer is redrawn on every frame, so it only runs near the screen */
  DV.onScreen($$('.chapter'), 'is-near');
  /* each story chapter (its glints, floating roses, slow zoom) and every other part of the page pause their
     CSS animations while far off-screen: dozens of them running at once made the story stutter */
  DV.pauseOffscreen([...$$('main > section:not(.story), footer'), ...$$('.chapter')], '15% 0px');

  /* =========================================================
     6. Scroll reveals
     ========================================================= */
  const revealables = $$('[data-reveal], .ev, .shot');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach(n => io.observe(n));
  } else {
    revealables.forEach(n => n.classList.add('in'));
  }

  /* =========================================================
     7. Celebrations track: arrows, drag and progress
     ========================================================= */
  const bar = $('.events__bar span');
  const arrows = $$('.arrow');
  const syncTrack = () => {
    const max = track.scrollWidth - track.clientWidth;
    const k = max > 0 ? track.scrollLeft / max : 0;
    const w = max > 0 ? clamp(track.clientWidth / track.scrollWidth, .15, 1) : 1;
    bar.style.width = (w * 100) + '%';
    bar.style.transform = `translateX(${(k * (1 - w) / w) * 100}%)`;
    arrows[0].disabled = track.scrollLeft < 4;
    arrows[1].disabled = track.scrollLeft > max - 4;
  };
  track.addEventListener('scroll', syncTrack, { passive: true });
  addEventListener('resize', syncTrack);
  syncTrack();
  arrows.forEach(a => a.addEventListener('click', () => {
    const step = (track.querySelector('.ev')?.offsetWidth || 280) + 24;
    track.scrollBy({ left: step * Number(a.dataset.dir), behavior: reduce ? 'auto' : 'smooth' });
  }));
  /* the first time the celebrations come into view, the cards on screen turn over one after another to show
     their details, then turn back: a hint that every card has a back. A guest who touches the cards first
     has found that out already, so it doesn't run; touching them mid-way stops it where it is. */
  if (!reduce && 'IntersectionObserver' in window) {
    let timers = [], done = false;
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const peek = () => {
      done = true;
      const tr = track.getBoundingClientRect();
      const cards = $$('.ev', track);
      const onScreen = cards.filter(c => {
        const r = c.getBoundingClientRect();
        return r.left >= tr.left - 2 && r.right <= tr.right + 2;
      });
      (onScreen.length ? onScreen : cards.slice(0, 1)).forEach((c, k) => {
        timers.push(setTimeout(() => c.setFlip(true), k * 280));
        timers.push(setTimeout(() => c.setFlip(false), 2800 + k * 280));
      });
    };
    const peekIo = new IntersectionObserver(([en]) => {
      if (done) return;
      stop();
      /* wait for the cards to finish rising into place; scrolling away before then waits for the next visit */
      if (en.isIntersecting) timers.push(setTimeout(() => { peekIo.disconnect(); peek(); }, 1300));
    }, { threshold: .6 });
    peekIo.observe(track);
    track.addEventListener('pointerdown', () => { done = true; peekIo.disconnect(); stop(); }, { once: true });
  }

  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; track.classList.add('is-dragging'); }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  addEventListener('pointerup', () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    track.classList.remove('is-dragging');
    if (moved) {
      /* swallow the click that ends a drag so the card does not flip */
      track.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true });
      setTimeout(() => track.scrollBy({ left: 1, behavior: 'smooth' }), 0);
    }
  });

  /* =========================================================
     8. Lightbox, zooming out of the photo you tapped
     ========================================================= */
  const lb = $('#lb');
  const lbImg = $('.lb__img', lb);
  const lbText = $('.lb__text', lb);
  const lbCount = $('.lb__count', lb);
  const shots = $$('.album__photo');
  let lbIndex = 0, lbOpener = null, lbBusy = false;
  const thumbRect = i => shots[i].querySelector('img').getBoundingClientRect();
  const flipFrom = (from, to) => [
    { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` },
    { transform: 'none' }
  ];
  const setLb = i => {
    const g = D.gallery[i];
    lbImg.src = g.photo;
    lbImg.alt = g.alt || '';
    lbText.textContent = g.caption || '';
    lbCount.textContent = `${pad(i + 1)} / ${pad(D.gallery.length)}`;
  };
  const openLb = async i => {
    if (lbBusy) return;
    lbBusy = true;
    lbIndex = i; lbOpener = shots[i];
    setLb(i);
    lb.hidden = false;
    body.style.overflow = 'hidden';
    try { await lbImg.decode(); } catch (_) { /* show it anyway */ }
    if (!reduce) {
      const to = lbImg.getBoundingClientRect();
      lbImg.animate(flipFrom(thumbRect(i), to), { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
      $('.lb__bg', lb).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      $$('.lb__btn, .lb__cap', lb).forEach((b, k) => b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 250 + k * 40, fill: 'backwards' }));
    }
    $('.lb__close', lb).focus({ preventScroll: true });
    lbBusy = false;
  };
  const closeLb = async () => {
    if (lbBusy || lb.hidden) return;
    lbBusy = true;
    albumGo(lbIndex, true); /* land the album on the photo the viewer ended on */
    if (!reduce) {
      lb.classList.add('is-closing');
      const from = lbImg.getBoundingClientRect();
      const to = thumbRect(lbIndex);
      const anim = lbImg.animate([
        { transform: 'none' },
        { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})` }
      ], { duration: 520, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
      $('.lb__bg', lb).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, fill: 'forwards' });
      await anim.finished;
      anim.cancel();
      lb.getAnimations({ subtree: true }).forEach(a => a.cancel());
      lb.classList.remove('is-closing');
    }
    lb.hidden = true;
    body.style.overflow = album.hidden ? '' : 'hidden';
    (shots[lbIndex] || lbOpener)?.focus({ preventScroll: true });
    lbBusy = false;
  };
  const stepLb = async dir => {
    if (lbBusy) return;
    lbBusy = true;
    const n = D.gallery.length;
    const next = (lbIndex + dir + n) % n;
    if (!reduce) await lbImg.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 40}px) scale(.97)` }], { duration: 220, easing: 'ease-in' }).finished;
    lbIndex = next;
    setLb(next);
    try { await lbImg.decode(); } catch (_) { /* fine */ }
    if (!reduce) lbImg.animate([{ opacity: 0, transform: `translateX(${dir * 40}px) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    lbBusy = false;
  };
  $('.lb__close', lb).addEventListener('click', closeLb);
  $('.lb__bg', lb).addEventListener('click', closeLb);
  $('.lb__prev', lb).addEventListener('click', () => stepLb(-1));
  $('.lb__next', lb).addEventListener('click', () => stepLb(1));
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') stepLb(1);
    else if (e.key === 'ArrowLeft') stepLb(-1);
    else if (e.key === 'Tab') {
      const f = $$('.lb__btn', lb);
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let swipeX = null;
  $('.lb__stage', lb).addEventListener('pointerdown', e => { swipeX = e.clientX; });
  $('.lb__stage', lb).addEventListener('pointerup', e => {
    if (swipeX == null) return;
    const dx = e.clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
  });

  /* =========================================================
     8b. The moon album: polaroids orbit the moon; tapping opens
         a full-screen album that unfolds out of it
     ========================================================= */
  const album = $('#album');
  const orbit = $('#orbit');
  const albumMoon = $('#album-open');
  const polaroids = $$('.polaroid', orbitRing);
  const slides = $$('.album__slide', albumTrack);
  const thumbs = $$('.album__thumb', albumThumbs);
  const albumCount = $('#album-count');
  const N = D.gallery.length;
  let albumIndex = -1, albumBusy = false, albumOpener = null;

  const setAlbumIndex = i => {
    if (i === albumIndex) return;
    albumIndex = i;
    albumCount.textContent = `${pad(i + 1)} / ${pad(N)}`;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    thumbs.forEach((t, k) => {
      t.classList.toggle('is-on', k === i);
      t.setAttribute('aria-pressed', String(k === i));
    });
    const t = thumbs[i];
    if (t) albumThumbs.scrollTo({ left: t.offsetLeft - (albumThumbs.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  /* each slide grows and brightens as it nears the centre */
  let trackRaf = 0;
  const paintTrack = () => {
    trackRaf = 0;
    const mid = albumTrack.scrollLeft + albumTrack.clientWidth / 2;
    let best = 0, bestD = Infinity;
    slides.forEach((sl, i) => {
      const d = Math.abs(sl.offsetLeft + sl.offsetWidth / 2 - mid) / sl.offsetWidth;
      sl.style.setProperty('--k', clamp(d).toFixed(3));
      if (d < bestD) { bestD = d; best = i; }
    });
    setAlbumIndex(best);
  };
  albumTrack.addEventListener('scroll', () => { if (!trackRaf) trackRaf = requestAnimationFrame(paintTrack); }, { passive: true });
  addEventListener('resize', () => { if (!album.hidden) albumGo(albumIndex, true); });

  function albumGo(i, instant) {
    i = (i + N) % N;
    const sl = slides[i];
    if (!sl) return;
    albumTrack.scrollTo({ left: sl.offsetLeft - (albumTrack.clientWidth - sl.offsetWidth) / 2, behavior: instant || reduce ? 'auto' : 'smooth' });
    if (instant) paintTrack();
  }

  const circleAt = node => {
    const r = node.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    return {
      x, y,
      from: Math.min(r.width, r.height) / 2,
      to: Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
      visible: r.bottom > 0 && r.top < innerHeight
    };
  };

  const openAlbum = async (i, from) => {
    if (albumBusy || !album.hidden) return;
    albumBusy = true;
    albumOpener = from;
    album.hidden = false;
    body.style.overflow = 'hidden';
    albumIndex = -1;
    albumGo(i, true);
    if (!reduce) {
      const c = circleAt(from);
      const reveal = album.animate([
        { clipPath: `circle(${c.from}px at ${c.x}px ${c.y}px)` },
        { clipPath: `circle(${c.to}px at ${c.x}px ${c.y}px)` }
      ], { duration: 950, easing: 'cubic-bezier(.65,0,.35,1)' });
      slides.forEach((s, k) => s.animate(
        [{ opacity: 0, transform: `translateX(${(k - i) * 60}px) translateY(30px)` }, { opacity: 1, transform: 'none' }],
        { duration: 900, delay: 260 + Math.abs(k - i) * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
      ));
      $$('.album__top, .album__tip, .album__thumbs, .album__prev, .album__next', album).forEach((n, k) => n.animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 650, delay: 480 + k * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
      ));
      await reveal.finished.catch(() => {});
    }
    $('.album__close', album).focus({ preventScroll: true });
    albumBusy = false;
  };

  const closeAlbum = async () => {
    if (albumBusy || album.hidden || !lb.hidden) return;
    albumBusy = true;
    if (!reduce) {
      const c = circleAt(albumMoon);
      const anim = c.visible
        ? album.animate([
            { clipPath: `circle(${c.to}px at ${c.x}px ${c.y}px)` },
            { clipPath: `circle(${c.from}px at ${c.x}px ${c.y}px)` }
          ], { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' })
        : album.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
      await anim.finished.catch(() => {});
      album.getAnimations({ subtree: true }).forEach(a => a.cancel());
    }
    album.hidden = true;
    body.style.overflow = '';
    albumOpener?.focus({ preventScroll: true });
    albumBusy = false;
  };

  albumMoon.addEventListener('click', () => openAlbum(0, albumMoon));
  polaroids.forEach((p, i) => p.addEventListener('click', () => openAlbum(i, p)));
  shots.forEach((s, i) => s.addEventListener('click', () => (i === albumIndex ? openLb(i) : albumGo(i))));
  thumbs.forEach((t, i) => t.addEventListener('click', () => albumGo(i)));
  $('.album__prev', album).addEventListener('click', () => albumGo(albumIndex - 1));
  $('.album__next', album).addEventListener('click', () => albumGo(albumIndex + 1));
  $('.album__close', album).addEventListener('click', closeAlbum);
  addEventListener('keydown', e => {
    if (album.hidden || !lb.hidden) return;
    if (e.key === 'Escape') closeAlbum();
    else if (e.key === 'ArrowRight') albumGo(albumIndex + 1);
    else if (e.key === 'ArrowLeft') albumGo(albumIndex - 1);
  });

  /* the orbit: photos spread out of the moon when the section arrives, then circle slowly.
     Each photo's lap is worked out once as keyframes (position, tilt, size, fade) and handed to the browser, which
     plays it on the graphics side like a video: nothing is recalculated per frame, so scrolling past never makes
     the photos stutter. (It used to be redrawn by script on every frame.) */
  const TAU = Math.PI * 2;
  const LAP = TAU / .00009;   /* one lap, in ms (about 70 s) */
  const STEPS = 72;           /* keyframes per lap: 5° apart, the path stays a smooth ellipse */
  const orbitS = { rate: 1, target: 1, raf: 0, spun: reduce, zTimer: 0, w: 0, h: 0 };
  const lapFrames = i => {
    const W = orbitS.w = orbit.clientWidth, H = orbitS.h = orbit.clientHeight;
    const narrow = W < 640;
    const rx = W * (narrow ? .38 : .36), ry = H * (narrow ? .34 : .3);
    const frames = [];
    for (let k = 0; k <= STEPS; k++) {
      const ang = -Math.PI / 2 + (i / N) * TAU + (k / STEPS) * TAU;
      const depth = (Math.sin(ang) + 1) / 2; /* 0 at the back, 1 at the front */
      const x = Math.cos(ang) * rx, y = Math.sin(ang) * ry;
      const s = .62 + .38 * depth;
      const tilt = Math.cos(ang) * -9 + (i % 2 ? 4 : -4);
      frames.push({
        transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${s.toFixed(3)})`,
        opacity: +(.5 + .5 * depth).toFixed(3)
      });
    }
    return frames;
  };
  const laps = 'animate' in orbitRing ? polaroids.map((p, i) => {
    const a = p.animate(lapFrames(i), { duration: LAP, iterations: Infinity });
    a.pause();
    return a;
  }) : [];
  if (!laps.length) polaroids.forEach((p, i) => Object.assign(p.style, lapFrames(i)[0]));   /* very old browsers: hold still */
  /* photos in the front half pass over the moon, the rest behind it. They cross over at the far left and right,
     clear of the moon, so a check four times a second is plenty (stacking order can't be animated off-thread) */
  const sortDepth = () => {
    const t = laps.length ? ((laps[0].currentTime || 0) % LAP) / LAP * TAU : 0;
    polaroids.forEach((p, i) => {
      const z = Math.sin(-Math.PI / 2 + (i / N) * TAU + t) > 0 ? '7' : '3';
      if (p.style.zIndex !== z) p.style.zIndex = z;
    });
  };
  sortDepth();
  /* the first time the section shows, the whole ring grows out from behind the moon */
  if (!reduce && laps.length) orbitRing.style.opacity = '0';
  const spreadOut = () => {
    orbitS.spun = true;
    orbitRing.style.opacity = '';
    orbitRing.animate([{ transform: 'scale(.35)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 1800, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  };
  const setOrbitVisible = on => {
    if (reduce || !laps.length) return;
    if (on && !orbitS.spun) spreadOut();
    laps.forEach(a => (on ? a.play() : a.pause()));
    clearInterval(orbitS.zTimer);
    if (on) orbitS.zTimer = setInterval(sortDepth, 250);
  };
  /* pointing at a photo slows the orbit right down, easing in and out */
  const easeRate = () => {
    orbitS.raf = 0;
    orbitS.rate += (orbitS.target - orbitS.rate) * .08;
    if (Math.abs(orbitS.target - orbitS.rate) < .01) orbitS.rate = orbitS.target;
    laps.forEach(a => a.updatePlaybackRate(orbitS.rate));
    if (orbitS.rate !== orbitS.target) orbitS.raf = requestAnimationFrame(easeRate);
  };
  const setOrbitHover = on => {
    orbitS.target = on ? .12 : 1;
    if (!orbitS.raf && !reduce && laps.length) orbitS.raf = requestAnimationFrame(easeRate);
  };
  orbitRing.addEventListener('pointerover', e => setOrbitHover(!!e.target.closest('.polaroid')));
  orbitRing.addEventListener('pointerleave', () => setOrbitHover(false));
  orbitRing.addEventListener('focusin', () => setOrbitHover(true));
  orbitRing.addEventListener('focusout', () => setOrbitHover(false));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => setOrbitVisible(en.isIntersecting), { threshold: .2 }).observe(orbit);
  } else {
    setOrbitVisible(true);
  }
  /* a new width (turning the phone) redraws the ellipse; the photos carry on from where they were */
  addEventListener('resize', () => {
    if (orbit.clientWidth === orbitS.w && orbit.clientHeight === orbitS.h) return;
    laps.forEach((a, i) => a.effect.setKeyframes(lapFrames(i)));
  });

  /* =========================================================
     9. Venue photo drifts as you scroll
     ========================================================= */
  /* the story photos float a few percent against the scroll inside their arches, and the venue photo inside its
     oval. Where the browser can tie an animation to the scroll (the stylesheet's archDrift and venueDrift) it moves
     them off the main thread; otherwise this script does it, but only with a mouse: on a phone, moving them from
     here lagged behind the finger */
  const scriptDrift = !(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && matchMedia('(hover: hover)').matches;
  const storyImgs = scriptDrift ? $$('.chapter .arch img') : [];
  const venueImg = scriptDrift ? $('.venue__oval img') : null;
  /* the venue's round reveal is a clip; once it has opened all the way it is taken off, so the browser no longer
     has to cut the drifting photo to it on every frame */
  const venueOval = $('.venue__oval');
  if (venueOval) venueOval.addEventListener('transitionend', e => {
    if (e.target === venueOval && e.propertyName === 'clip-path') venueOval.classList.add('is-open');
  });
  const drift = () => {
    if (reduce) return;
    storyImgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.translate = `0 ${clamp(k * -6, -5, 5).toFixed(2)}%`;
    });
    if (!venueImg) return;
    const r = venueImg.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    venueImg.style.transform = `translateY(${(-7 + k * 10).toFixed(2)}%)`;
  };

  /* =========================================================
     10. RSVP
     ========================================================= */
  const form = $('#rsvp-form');
  const formWrap = $('#rsvp-form-wrap');
  const done = $('#rsvp-done');
  const err = $('#rsvp-error');
  const yesBlock = $('#form-yes');
  const guestsIn = form.elements.guests;
  const guestsVal = $('#guests-val');
  const maxGuests = D.rsvp.maxGuests || 6;
  const STORE = `moonlit-vows:${bride}-${groom}${D.rsvp.endpoint ? ':' + D.rsvp.endpoint : ''}`; // one memory per invitation, so copies never share a saved reply
  const rsvpApi = window.DreamyRSVP.create({ endpoint: D.rsvp.endpoint, siteKey: D.rsvp.turnstileSiteKey, storeKey: STORE, mount: $('#rsvp-turnstile') });
  form.addEventListener('focusin', () => { rsvpApi.prepare().catch(() => {}); }, { once: true });
  if (guest) form.elements.name.value = guest;

  const setGuests = v => {
    v = clamp(v, 1, maxGuests);
    guestsIn.value = v;
    guestsVal.textContent = v;
    $$('.stepper__btn', form)[0].disabled = v <= 1;
    $$('.stepper__btn', form)[1].disabled = v >= maxGuests;
    if (!reduce) { guestsVal.classList.remove('bump'); void guestsVal.offsetWidth; guestsVal.classList.add('bump'); }
  };
  setGuests(1);
  $$('.stepper__btn', form).forEach(b => b.addEventListener('click', () => setGuests(Number(guestsIn.value) + Number(b.dataset.step))));

  const syncAttending = () => {
    const yes = form.elements.attending.value === 'yes';
    yesBlock.hidden = !yes;
  };
  $$('input[name="attending"]', form).forEach(r => r.addEventListener('change', e => {
    syncAttending();
    const card = e.target.nextElementSibling.getBoundingClientRect();
    burst(card.left + card.width / 2, card.top + 30, e.target.value === 'yes' ? 14 : 6, 60);
  }));
  syncAttending();
  form.elements.name.addEventListener('input', () => { form.elements.name.classList.remove('is-invalid'); err.textContent = ''; });

  /* the card shows one thing at a time: the form, the sending animation, or the thank-you.
     With follow, its height eases to the new content and it stays on screen (the form is taller than a phone). */
  const rsvpCard = formWrap.parentElement;
  const sending = $('#rsvp-sending');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let morph = 0;
  const swap = (show, follow) => {
    const id = ++morph;
    const from = rsvpCard.offsetHeight;
    const root = document.documentElement;
    const y0 = scrollY; // read first: a shorter page can pull the scroll up
    const top = rsvpCard.getBoundingClientRect().top;
    rsvpCard.style.height = root.style.overflowAnchor = ''; // in case an earlier move was cut short
    [formWrap, sending, done].forEach(p => { p.hidden = p !== show; });
    rsvpCard.classList.toggle('is-sending', show === sending);
    if (!follow) return;
    const to = rsvpCard.offsetHeight;
    const y1 = top < 0 || top + to > innerHeight ? y0 + top - Math.max(16, (innerHeight - to) / 2) : y0;
    if (reduce) { scrollTo({ top: y1, behavior: 'instant' }); return; }
    /* height and scroll move in step, so the card never slips out of view on the way */
    const t0 = performance.now();
    root.style.overflowAnchor = 'none';
    const step = now => {
      if (id !== morph) return;
      const p = clamp((now - t0) / 600);
      const e = 1 - (1 - p) ** 3;
      rsvpCard.style.height = p < 1 ? `${from + (to - from) * e}px` : '';
      scrollTo({ top: y0 + (y1 - y0) * e, behavior: 'instant' });
      if (p < 1) requestAnimationFrame(step); else root.style.overflowAnchor = '';
    };
    step(t0);
  };

  const firstName = n => n.trim().split(/\s+/)[0];
  /* live: the guest has just sent it (not a saved reply shown again on a later visit) */
  const showDone = (data, live) => {
    const yes = data.attending === 'yes';
    $('#rsvp-thanks').textContent = yes ? `Thank you, ${firstName(data.name)}` : `We'll miss you, ${firstName(data.name)}`;
    const picked = D.events.filter(ev => (data.events || []).includes(ev.key)).map(ev => ev.name);
    const list = picked.length > 1 ? `${picked.slice(0, -1).join(', ')} and ${picked[picked.length - 1]}` : picked[0];
    $('#rsvp-note').textContent = yes
      ? `We have saved ${data.guests > 1 ? `${data.guests} seats` : 'a seat'} for you at the ${list}. See you under the moon in ${D.place.split(',').pop().trim()}.`
      : 'Thank you for letting us know. Your blessings will be with us on the day.';
    $('#rsvp-copy').hidden = !rsvpApi.editLink();
    swap(done, live);
    if (live) {
      const stamp = $('.stamp', done);
      setTimeout(() => {
        const r = stamp.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 34, 170, true);
      }, 600);
      done.focus({ preventScroll: true });
    }
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    const fd = new FormData(form);
    const data = {
      name: String(fd.get('name') || '').trim(),
      attending: fd.get('attending'),
      guests: Number(fd.get('guests')) || 1,
      events: fd.getAll('events'),
      message: String(fd.get('message') || '').trim()
    };
    if (!data.name) {
      const n = form.elements.name;
      n.classList.remove('is-invalid'); void n.offsetWidth; n.classList.add('is-invalid');
      err.textContent = 'Please tell us your name so we know who is coming.';
      n.focus();
      return;
    }
    if (data.attending === 'yes' && !data.events.length) {
      err.textContent = 'Choose at least one celebration you will join.';
      return;
    }
    if (data.attending === 'no') { data.guests = 0; data.events = []; }
    const btn = $('.form__submit', form);
    btn.disabled = true;
    const reply = rsvpApi.send(data, { couple: `${bride} & ${groom}`, submittedAt: new Date().toISOString() }).then(() => null, e => e);
    /* the form steps aside for the sending animation, which stays until the reply has landed */
    if (!reduce) {
      formWrap.classList.add('is-leaving');
      await wait(420);
      formWrap.classList.remove('is-leaving');
    }
    swap(sending, true);
    const [failed] = await Promise.all([reply, wait(reduce ? 0 : 1200)]); // long enough to read, even on a fast connection
    btn.disabled = false;
    if (failed) {
      swap(formWrap);
      err.textContent = failed.userMessage || 'We could not send your reply just now. Please try again in a moment.';
      err.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    showDone(data, true);
  });

  $('#rsvp-edit').addEventListener('click', () => {
    swap(formWrap);
    form.elements.name.focus({ preventScroll: true });
  });

  /* a link that lets the guest change this reply from any phone */
  $('#rsvp-copy').addEventListener('click', async () => {
    const link = rsvpApi.editLink();
    if (!link) return;
    let ok = false;
    try { await navigator.clipboard.writeText(link); ok = true; } catch (_) { ok = false; }
    if (ok) toast('Link copied. Open it on any phone to change your reply');
    else window.prompt('Copy this link to change your reply later:', link);
  });

  /* a guest who already replied sees their reply */
  const restore = saved => {
    if (!saved || !saved.name) return;
    form.elements.name.value = saved.name;
    form.elements.attending.value = saved.attending;
    setGuests(saved.guests || 1);
    const events = saved.events || [];
    $$('input[name="events"]', form).forEach(c => { c.checked = !events.length || events.includes(c.value); });
    form.elements.message.value = saved.message || '';
    syncAttending();
    showDone(saved, false);
  };
  restore((rsvpApi.saved() || {}).data);
  rsvpApi.fromLink().then(s => s && restore(s.data)).catch(() => {});

  /* =========================================================
     11. Moon-phase progress (the page has no header bar)
     ========================================================= */
  const phaseBtn = $('#phase');
  const phaseLit = $('.phase__lit', phaseBtn);

  /*
    The song (same behaviour as terracotta-sun). It starts as the guest breaks
    the seal and the doors open, and fades in. When the gate is skipped (a link
    straight to #rsvp, say) it starts on the first tap instead, because phones
    only allow sound after one. The moon button then pauses and resumes it;
    its waxing moon still shows how far down the page the guest is.
  */
  const M = D.music && D.music.src ? D.music : null;
  if (M) {
    phaseBtn.classList.add('has-song');
    const VOL = clamp(M.volume ?? .7);
    const song = new Audio();
    song.src = M.src;
    song.loop = M.loop !== false;
    song.preload = 'metadata';
    /* the song downloads once the page itself has loaded (photos and film first);
       it is still ready long before most guests tap */
    DV.preloadLater(song);
    song.setAttribute('playsinline', '');
    let mctx = null, gain = null, graph = false, playing = false, userPaused = false, hiddenPause = false, fadeRaf = 0, fadeT = 0, noteT = 0, started = false;

    /* the fade runs through Web Audio where it can (iPhones ignore a media element's volume) */
    const ensureGraph = () => {
      if (graph) return;
      graph = true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || location.protocol === 'file:') return;
      try {
        mctx = new AC();
        gain = mctx.createGain();
        gain.gain.value = 0;
        mctx.createMediaElementSource(song).connect(gain).connect(mctx.destination);
      } catch (_) { mctx = null; gain = null; }
    };
    const fadeTo = (to, ms, done) => {
      cancelAnimationFrame(fadeRaf); clearTimeout(fadeT);
      if (gain) {
        const t = mctx.currentTime, g = gain.gain;
        g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + ms / 1000);
        if (done) fadeT = setTimeout(done, ms + 30);
        return;
      }
      const from = song.volume, t0 = performance.now();
      const step = now => {
        const k = clamp((now - t0) / ms);
        song.volume = clamp(from + (to - from) * k * k * (3 - 2 * k));
        if (k < 1) fadeRaf = requestAnimationFrame(step); else if (done) done();
      };
      fadeRaf = requestAnimationFrame(step);
    };
    const setSilent = () => { if (gain) { gain.gain.cancelScheduledValues(mctx.currentTime); gain.gain.value = 0; } else song.volume = 0; };

    /* little music notes drift up out of the moon while the song plays */
    const GLYPHS = ['♪', '♫', '♩', '♬'], NOTE_COLORS = ['#D9C49A', '#F4E6C3', '#ECD9AC', '#8FA2E0'];
    const spawnNote = () => {
      noteT = 0;
      if (!playing || document.hidden || reduce) return;
      if (phaseBtn.classList.contains('is-on')) {
        const n = el('span', 'phase__note', GLYPHS[(Math.random() * GLYPHS.length) | 0]);
        n.style.color = NOTE_COLORS[(Math.random() * NOTE_COLORS.length) | 0];
        n.style.fontSize = rand(13, 19).toFixed(0) + 'px';
        phaseBtn.appendChild(n);
        const dx = rand(-38, 4), dy = -rand(48, 80), w = rand(8, 16), r = rand(-28, 22);
        n.animate([
          { transform: 'translate(-50%, -50%) scale(.4)', opacity: 0 },
          { transform: `translate(calc(-50% + ${(dx * .35 - w).toFixed(1)}px), calc(-50% + ${(dy * .4).toFixed(1)}px)) scale(.9) rotate(${(r * .4).toFixed(1)}deg)`, opacity: 1, offset: .3 },
          { transform: `translate(calc(-50% + ${(dx * .7 + w).toFixed(1)}px), calc(-50% + ${(dy * .75).toFixed(1)}px)) scale(1) rotate(${(r * .8).toFixed(1)}deg)`, opacity: .85, offset: .7 },
          { transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(.9) rotate(${r.toFixed(1)}deg)`, opacity: 0 }
        ], { duration: rand(2000, 2800), easing: 'cubic-bezier(.25,.6,.4,1)' }).onfinish = () => n.remove();
      }
      noteT = setTimeout(spawnNote, rand(480, 860));
    };
    const sync = () => {
      phaseBtn.classList.toggle('is-playing', playing);
      phaseBtn.setAttribute('aria-label', playing ? 'Pause the song' : 'Play the song');
      phaseBtn.setAttribute('aria-pressed', String(playing));
      if (playing && !noteT) spawnNote();
    };

    const play = fadeSecs => {
      ensureGraph();
      if (mctx && mctx.state === 'suspended') mctx.resume().catch(() => {});
      if (song.paused) setSilent();
      if (!started) {
        started = true;
        if (M.start) { try { song.currentTime = M.start; } catch (_) { /* seeks once it has loaded */ } }
      }
      const p = song.play();
      Promise.resolve(p).then(() => {
        playing = true; sync();
        fadeTo(VOL, fadeSecs * 1000);
      }, () => { playing = false; sync(); arm(); });   /* the browser wants another tap first */
    };
    const pause = () => {
      playing = false; sync();
      fadeTo(0, 650, () => { if (!playing) song.pause(); });
    };

    /* fallback: the first real tap or key press anywhere (taps on the moon button are left to the button) */
    const GESTURES = ['touchend', 'click', 'keydown'];
    const onGesture = e => {
      if (e.target && e.target.closest && e.target.closest('#phase')) return;
      if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'Tab')) return;
      disarm();
      if (!playing && !userPaused) play(M.fadeIn ?? 3);
    };
    const arm = () => GESTURES.forEach(t => addEventListener(t, onGesture, { capture: true, passive: true }));
    const disarm = () => GESTURES.forEach(t => removeEventListener(t, onGesture, { capture: true }));

    /* breaking the seal opens the doors and starts the song in the same tap */
    startSong = () => { disarm(); if (!playing && !userPaused) play(M.fadeIn ?? 3); };
    if (opened) arm();   /* the gate was skipped */

    phaseBtn.addEventListener('click', () => {
      disarm();
      const r = phaseBtn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 10, 50);
      if (playing) { userPaused = true; pause(); }
      else { userPaused = false; play(1.4); }
    });

    /* quiet while the guest is in another tab or app, back again when they return */
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { if (playing) { hiddenPause = true; playing = false; sync(); song.pause(); } }
      else if (hiddenPause) { hiddenPause = false; if (!userPaused) play(1.6); }
    });
    sync();
  } else {
    phaseBtn.addEventListener('click', () => {
      const r = phaseBtn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 12, 60);
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    const max = Math.max(1, root.scrollHeight - innerHeight);
    /* with a song the moon stays in reach from the moment the doors open, so it can be silenced on the first screen */
    phaseBtn.classList.toggle('is-on', M ? body.classList.contains('is-live') : y > innerHeight * .6);
    phaseLit.setAttribute('d', phasePath(y / max));
    drift();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* =========================================================
     12. Hashtag + toast
     ========================================================= */
  const toastEl = $('#toast');
  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }
  $('#hashtag').addEventListener('click', async e => {
    const tag = D.couple.hashtag;
    let ok = false;
    try { await navigator.clipboard.writeText(tag); ok = true; } catch (_) {
      const ta = el('textarea'); ta.value = tag; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (__) { ok = false; }
      ta.remove();
    }
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 16, 80, true);
    toast(ok ? `${tag} copied, use it when you share your photos` : `Our hashtag is ${tag}`);
  });
})();
