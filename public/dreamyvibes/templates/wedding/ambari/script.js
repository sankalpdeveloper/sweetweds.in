/* Ambari – tap the palace doors, they open on the couple riding a temple elephant, and their
   names are written on the film's last frame. The page then scrolls on normally into the
   invitation as plain text in
   the standard order: couple, blessings, families, save the date, celebrations, ceremonies,
   photographs, schedule, guest information, RSVP and thank you.
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them. */
(function () {
  'use strict';

  var C = window.INVITE || {};
  var DV = window.DV || { lite: false, reduce: false, onScreen: function () {}, pauseOffscreen: function () {}, calendar: function () {}, adapt: function () {} };
  var root = document.documentElement;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var reduce = !!DV.reduce;
  if (reduce) root.classList.add('is-reduced');

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
    return n;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    return n;
  }
  function list(a) { return Array.isArray(a) ? a.filter(Boolean) : []; }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function joinAnd(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : (a[0] || ''); }
  function f(n) { return Math.round(n * 10) / 10; }

  var ORDER = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
  var couple = C.couple || {};
  var NAMES = [String(couple[ORDER[0]] || ''), String(couple[ORDER[1]] || '')];

  var toastT = 0;
  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    t.classList.add('is-shown');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('is-shown'); }, 3200);
  }
  function copy(text, done) {
    var p = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text) : Promise.reject();
    p.then(function () { toast(done); }, function () { window.prompt('Copy this:', text); });
  }

  /* ---------- fill in the couple's details ---------- */
  function fill() {
    var nodes = document.querySelectorAll('[data-text]');
    for (var i = 0; i < nodes.length; i++) {
      var v = get(nodes[i].getAttribute('data-text'));
      if (v === undefined || v === null || v === '') { nodes[i].hidden = true; continue; }
      nodes[i].textContent = String(v);
    }
    $('name-a').textContent = NAMES[0];
    $('name-b').textContent = NAMES[1];
    // the names at the end, one above the other with the & on its own line between them
    var foot = $('foot-names');
    NAMES.filter(Boolean).forEach(function (n, i) {
      if (i) foot.appendChild(el('span', 'amp', '&'));
      foot.appendChild(el('span', null, n));
    });
    if (NAMES[0] && NAMES[1]) document.title = NAMES[0] + ' & ' + NAMES[1] + (C.dateLong ? ' · ' + C.dateLong.replace(/^\w+,\s*/, '') : '');

    // personal links: …/?to=The%20Iyer%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    if (to) {
      var g = document.querySelectorAll('.guest-name');
      for (var k = 0; k < g.length; k++) g[k].textContent = to;
    }
    return to;
  }

  /* =====================================================================
     The opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film'), details = $('details');
  var opened = false, music = null;
  var FILM = C.film || {};

  // the picture: cover on phones (the sides are cropped around focusX), whole on wide screens
  function layout() {
    // the film has a thin cream strip under its carved border (the last 1% of its height): it is
    // always kept just below the screen, so the border meets the invitation with no gap
    var CUT = .01;
    var vw = pin.clientWidth, vh = pin.clientHeight, W, H, left, top;
    if (vw / vh < .75) {
      W = Math.max(vw, vh * 9 / 16 / (1 - CUT)); H = W * 16 / 9;
      var fx = typeof FILM.focusX === 'number' ? FILM.focusX : .5;
      left = W > vw ? clamp(vw / 2 - fx * W, vw - W, 0) : (vw - W) / 2;
      top = (vh - H * (1 - CUT)) * .4;
    } else {
      H = vh / (1 - CUT); W = H * 9 / 16; left = (vw - W) / 2; top = 0;
    }
    stage.style.width = f(W) + 'px'; stage.style.height = f(H) + 'px';
    stage.style.left = f(left) + 'px'; stage.style.top = f(top) + 'px';
    stage.style.translate = 'none';
    // the ring sits on the flower at the centre of the knocker plate (50% across, 49.8% down the picture)
    var gate = $('gate');
    gate.style.setProperty('--knock-x', f(left + W * .5) + 'px');
    gate.style.setProperty('--knock-y', f(top + H * .498) + 'px');
    gate.style.setProperty('--knock-size', f(clamp(W * .2, 70, 130)) + 'px');
    sideStrands(vw, W);
    onScroll();
  }

  // wide screens: jasmine strings hang in the cream beside the picture
  var strandsFor = 0;
  function sideStrands(vw, W) {
    var room = (vw - W) / 2;
    if (room < 60 || strandsFor === Math.round(room / 40)) return;
    strandsFor = Math.round(room / 40);
    ['.film__side--l', '.film__side--r'].forEach(function (sel, side) {
      var box = document.querySelector(sel);
      box.textContent = '';
      var count = Math.min(6, Math.max(1, Math.floor(room / 70)));
      for (var i = 0; i < count; i++) {
        var s = el('div', 'strand');
        var pos = (i + .5) / count;
        s.style.left = (side ? pos : 1 - pos) * 100 + '%';
        s.style.setProperty('--dl', (-i * 1.3) + 's');
        var h = 180 + ((i * 97) % 5) * 60;
        var v = svgEl('svg', { viewBox: '0 0 14 ' + h, height: h, 'aria-hidden': 'true' });
        v.appendChild(svgEl('path', { d: 'M7 0V' + (h - 20), stroke: '#B8892F', 'stroke-width': '.8' }));
        for (var y = 8; y < h - 24; y += 13) v.appendChild(svgEl('use', { href: '#s-bud', x: (y / 13) % 2 ? 2 : 3, y: y, width: 9, height: 15 }));
        v.appendChild(svgEl('use', { href: '#s-marigold', x: 0, y: h - 24, width: 14, height: 14 }));
        v.appendChild(svgEl('use', { href: '#s-marigold', x: 1, y: h - 12, width: 12, height: 12 }));
        s.appendChild(v);
        box.appendChild(s);
      }
    });
  }

  function open(now) {
    if (opened) return;
    if (now || reduce || !video.canPlayType) { finish(false, true); return; }
    film.classList.add('is-playing');
    primeMusic();
    startMusic();                 // the film is silent: the song carries the doors opening
    skipStill();
    video.muted = true;           // the film's own sound is off
    var started = video.play();
    if (started && started.catch) started.catch(function () { finish(); });
    if (!watching) { watching = true; nextFrame(); }
    setTimeout(function () { if (!opened) film.classList.add('can-skip'); }, 1200);
  }

  // the names are written into the sky while the film is still playing, so when it stops they
  // are already there; from then on the page can be scrolled, even while the film plays on
  var written = false;
  function write() {
    if (written) return;
    written = true;
    var parts = details.querySelectorAll('.fd--blessing, .fd--to, .fd--names span, .fd--names em, .fd--line, .fd--rule, .fd--date, .fd--time, .fd--place');
    for (var i = 0; i < parts.length; i++) parts[i].style.setProperty('--i', i);
    film.classList.add('is-written');
    root.classList.remove('is-locked');
    smoothScroll();
    onScroll();
    setTimeout(warmUp, 400);
  }

  // follows the film frame by frame (or every screen refresh where that isn't available)
  var watching = false, rolling = false;
  function watch(now, frame) {
    if (opened) { watching = false; return; }
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the doors only once it is really playing from the
    // start point: not on a stale, blank or mid-seek frame (phones load the film late, so the
    // jump to startAt can happen while it already plays; until then the doors picture stays)
    if (!rolling && !video.paused && !video.seeking && video.readyState >= 2 && t > Math.max(0, startAt() - .05)) {
      rolling = true; film.classList.add('is-rolling');
    }
    var end = video.duration || 8;
    var at = typeof FILM.writeAt === 'number' ? FILM.writeAt : 1.7;
    if (t >= end - at) write();
    if (video.ended) { finish(true); watching = false; return; }
    nextFrame();
  }
  function nextFrame() {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
    else requestAnimationFrame(function () { watch(); });
  }

  // played to the end (keep = true): the video simply stays paused on its last frame, nothing is
  // swapped and nothing blinks. Skipped, or the video can't play: the last frame as a picture.
  function finish(keep, instant) {
    if (opened) return;
    opened = true;
    film.classList.remove('can-skip');
    try { video.pause(); } catch (e) { /* ignore */ }
    if (!keep) film.classList.add('is-fallback');
    write();
    film.classList.add('is-open');
    var later = keep || instant ? 0 : 900;
    setTimeout(function () {
      root.classList.remove('is-locked');
      smoothScroll();
      film.classList.add('is-ready');
      startMusic();
      DV.adapt(1500);
      onScroll();
    }, later);
    // the picture has replaced the video: let the browser drop it
    if (!keep) setTimeout(function () { video.removeAttribute('src'); while (video.firstChild) video.removeChild(video.firstChild); video.load(); }, later + 800);
  }

  // the film's first ~0.7 s is the doors standing still: start a little in, so the doors begin to
  // open the moment they are tapped (film.startAt in content.js; the closed-doors picture stays on
  // screen until the video's first frame is ready, so nothing jumps)
  function startAt() { return typeof FILM.startAt === 'number' ? FILM.startAt : .6; }
  function skipStill() {
    var at = startAt();
    if (at > 0 && video.readyState >= 1 && video.currentTime < at - .05) { try { video.currentTime = at; } catch (e) { /* not loaded yet */ } }
  }

  function initFilm() {
    video.addEventListener('loadedmetadata', skipStill);
    if (video.readyState >= 1) skipStill();
    root.classList.add('is-locked');
    loadMusic();
    // decode the last frame now, so it is ready to cover the video the moment the film ends
    var last = $('still-last');
    if (last.decode) last.decode().catch(function () { /* shown when it loads */ });
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', function () { open(false); });
    $('skip').addEventListener('click', function () { finish(); });
    video.addEventListener('ended', function () { finish(true); });
    video.addEventListener('error', function () { if (film.classList.contains('is-playing')) finish(); }, true);
    // a link straight to a part of the page (#rsvp) or to a reply skips the doors
    var deep = (location.hash && location.hash.length > 1 && location.hash !== '#home') || /[?&]reply=/.test(location.search);
    if (deep) {
      finish(false, true);
      var target = document.querySelector(location.hash || '#rsvp');
      if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
    }
  }

  /* ---------- the song (optional) ---------- */
  // the song is loaded with the page, so it is ready the moment the doors are tapped
  var songEl = null;
  function songStart() { var M = C.music || {}; return Math.max(0, Number(M.startAt) || 0); }
  function loadMusic() {
    var M = C.music || {};
    if (!M.src || songEl) return;
    songEl = new Audio();
    songEl.preload = 'auto';
    songEl.loop = true;
    songEl.src = M.src + (songStart() ? '#t=' + songStart() : '');   // starts after the song's quiet intro
    songEl.load();
  }
  function primeMusic() {
    if (music) return;
    loadMusic();
    if (!songEl) return;
    music = songEl;
    try { if (songStart() && music.currentTime < songStart()) music.currentTime = songStart(); } catch (e) { /* not loaded yet: #t= does it */ }
    try { music.volume = 0; } catch (e) { /* iPhones */ }
    // started inside the guest's tap (phones only allow sound a tap starts), and faded in at once
    var p = music.play();
    if (p && p.catch) p.catch(function () { music = null; });
  }
  var musicStarted = false;
  function startMusic() {
    var M = C.music || {};
    if (!music || musicStarted) return;
    musicStarted = true;
    var target = clamp(Number(M.volume) || .6, 0, 1), secs = Math.max(.1, Number(M.fadeIn) || 3), t0 = performance.now();
    musicButton(target);
    (function fade(t) {
      if (!music) return;
      var k = clamp((t - t0) / (secs * 1000), 0, 1);
      try { music.volume = target * k; } catch (e) { /* iPhones ignore volume */ }
      if (k < 1) requestAnimationFrame(fade);
    })(t0);
  }

  // the small round button: pauses the song or plays it again; the song also rests while the
  // page is in the background
  var musicOn = true, musicAway = false;
  function musicButton(level) {
    var btn = $('music-btn');
    if (!btn || !btn.hidden) return;
    btn.hidden = false;
    function set(on) {
      musicOn = on;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Pause the music' : 'Play the music');
      btn.classList.toggle('is-off', !on);
    }
    btn.addEventListener('click', function () {
      if (!music) return;
      if (musicOn) { music.pause(); set(false); }
      else { try { music.volume = level; } catch (e) { /* iPhones */ } var p = music.play(); if (p && p.catch) p.catch(function () { set(false); }); set(true); }
    });
    document.addEventListener('visibilitychange', function () {
      if (!music) return;
      if (document.hidden) { if (musicOn && !music.paused) { musicAway = true; music.pause(); } }
      else if (musicAway) { musicAway = false; if (musicOn) music.play(); }
    });
  }

  /* =====================================================================
     The invitation after the film: plain sections, filled from content.js.
     A section (or a line) with nothing to show is hidden, never left empty.
     ===================================================================== */
  function hide(id) { var n = $(id); if (n) n.hidden = true; }
  function mapsLink(q) { return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : ''; }
  // "9:00 PM" from the wall-clock time written in an ISO date ("…T21:00:00+05:30")
  function timeOf(iso) {
    var m = /T(\d{2}):(\d{2})/.exec(iso || '');
    if (!m) return '';
    var h = +m[1], ap = h < 12 ? 'AM' : 'PM';
    return (h % 12 || 12) + ':' + m[2] + ' ' + ap;
  }
  function yearOf(iso) { var m = /^(\d{4})-/.exec(iso || ''); return m ? m[1] : ''; }
  function eventDate(e) {
    var d = e.date || '';
    if (d && !/\d{4}/.test(d) && yearOf(e.start)) d += ' ' + yearOf(e.start);
    return [e.day, d].filter(Boolean).join(', ');
  }
  function eventTime(e) {
    var start = e.time || timeOf(e.start), end = e.endTime || timeOf(e.end);
    return start && end ? start + ' – ' + end : start;
  }
  // the ceremonies in the order they happen (ones without a start time keep their place at the end)
  function eventsInOrder() {
    return list(C.events).map(function (e, i) { return { e: e, i: i, t: Date.parse(e.start) }; })
      .sort(function (a, b) {
        var at = isFinite(a.t), bt = isFinite(b.t);
        if (at && bt && a.t !== b.t) return a.t - b.t;
        if (at !== bt) return at ? -1 : 1;
        return a.i - b.i;
      })
      .map(function (x) { return x.e; });
  }
  function line(parent, tag, cls, text) { if (text) parent.appendChild(el(tag, cls, text)); }

  /* ---------- 3. blessings: hidden when there is nothing to say ---------- */
  function blessings() {
    if (!C.blessing && !C.invocation && !C.invitation) hide('blessings');
  }

  /* ---------- 4. the families, in the couple's chosen order ---------- */
  function families() {
    var fam = C.families || {}, box = $('families-list'), shown = 0;
    ORDER.forEach(function (key, i) {
      var who = fam[key];
      if (!who || !who.parents) return;
      if (shown) box.appendChild(el('p', 'weds', 'Weds'));
      var d = el('div', 'family');
      line(d, 'h3', null, who.name || couple[key]);
      if (who.relation) line(d, 'p', 'line', 'Beloved ' + who.relation + ' of');
      line(d, 'p', null, who.parents);
      line(d, 'p', 'small', who.place);
      box.appendChild(d);
      shown++;
    });
    if (!shown) hide('families');
  }

  // a lotus divider shows only between two parts that are both shown
  function tidyDividers() {
    var ds = document.querySelectorAll('.patra .divider');
    for (var i = 0; i < ds.length; i++) {
      var next = ds[i].nextElementSibling, prev = ds[i].previousElementSibling;
      while (prev && prev.hidden) prev = prev.previousElementSibling;
      ds[i].hidden = !next || next.hidden || !prev || prev.classList.contains('divider');
    }
  }

  /* ---------- 5. save the date, the countdown and the calendar ---------- */
  function saveTheDate() {
    var parts = String(C.dateLong || '').split(/,\s*/);
    var day = parts.length > 1 ? parts.shift() : '';
    $('std-day').textContent = day; $('std-day').hidden = !day;
    $('std-date').textContent = parts.join(', '); $('std-date').hidden = !parts.join('');
    var t = C.muhurtham ? 'Muhurtham · ' + C.muhurtham : '';
    $('std-time').textContent = t; $('std-time').hidden = !t;
    if (!C.dateLong && !C.weddingStart) hide('save-the-date');
  }

  function countdown() {
    var target = new Date(C.weddingStart).getTime();
    var box = $('cd'), doneLine = $('cd-done');
    if (!isFinite(target)) { box.hidden = true; return; }
    var nums = {};
    ['d', 'h', 'm', 's'].forEach(function (k) { nums[k] = box.querySelector('[data-cd="' + k + '"]'); });
    function tick() {
      var left = Math.max(0, target - Date.now());
      var v = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
      for (var k in v) nums[k].textContent = String(v[k]).padStart(2, '0');
      if (left === 0) {
        // the day has come: the plaques rest at 00 and the line under the city says so
        var msg = (C.saveTheDate || {}).done;
        if (msg) { doneLine.textContent = msg; doneLine.hidden = false; $('std-line').hidden = true; }
        return;
      }
      setTimeout(tick, 1000 - (Date.now() % 1000));
    }
    tick();
  }

  function calEvents(evs) {
    var V = C.venue || {};
    var where = [V.name, V.address].filter(Boolean).join(', ') || C.place || '';
    return evs.filter(function (e) { return e.start; }).map(function (e) {
      return { title: e.name + ' · ' + NAMES.join(' & '), start: e.start, end: e.end, location: [e.venue, where].filter(Boolean).join(', '), description: e.tagline || '' };
    });
  }
  function calendarButton() {
    var all = calEvents(eventsInOrder());
    if (!all.length && C.weddingStart) all = [{ title: 'Wedding · ' + NAMES.join(' & '), start: C.weddingStart, end: C.weddingEnd, location: C.place }];
    if (!all.length) { $('add-cal').hidden = true; return; }
    $('add-cal').addEventListener('click', function () { DV.calendar(all, NAMES.join('-') + '-wedding', 'Ambari'); });
  }

  /* ---------- 6 and 7. the celebrations, then each ceremony ---------- */
  function ceremonies() {
    var evs = eventsInOrder(), box = $('ceremony-list'), V = C.venue || {};
    var intro = C.celebrations || {};
    if (!evs.length) { hide('ceremonies'); hide('celebrations'); return; }
    if (!intro.heading && !intro.text) hide('celebrations');
    // every ceremony is written inside a golden arch standing on a lotus (media/ceremony-lotus.webp),
    // with only the essentials: what, when, where, and a button to add it to the calendar
    evs.forEach(function (e, n) {
      var a = el('article', 'ceremony');
      var card = el('div', 'lotus'), art = el('div', 'lotus__in');
      card.style.animationDelay = (-n * 2.3) + 's';   // each floats a little out of step with the others
      card.appendChild(art);
      a.appendChild(card);
      // its own little picture (e.vignette: the thamboolam, the veena…) crowns the arch, above the name
      if (e.vignette) {
        var v = el('img', 'lotus__art');
        v.src = e.vignette; v.alt = ''; v.loading = 'lazy'; v.decoding = 'async';
        card.appendChild(v);
      }
      line(art, 'h3', null, e.name);
      line(art, 'p', 'line', e.tagline);
      line(art, 'p', 'lotus__when', eventDate(e));
      line(art, 'p', 'lotus__when', eventTime(e));
      line(art, 'p', 'lotus__where', e.venue || e.venueName || V.name);
      if (e.start) {
        var actions = el('p', 'lotus__actions');
        var cal = el('button', 'btn', 'Add to calendar');
        cal.type = 'button';
        cal.addEventListener('click', function () { DV.calendar(calEvents([e]), NAMES.join('-') + '-' + e.key, 'Ambari'); });
        actions.appendChild(cal);
        art.appendChild(actions);
      }
      box.appendChild(a);
    });
  }

  /* ---------- 8. the venue, above the swans: one button for the way there ---------- */
  function venue() {
    var V = C.venue || {};
    var go = mapsLink(V.mapsQuery || V.address || V.name);
    if (go) $('venue-go').href = go; else $('venue-go').hidden = true;
    if (!V.name && !V.address) $('venue').hidden = true;
  }

  /* ---------- 8. the couple's photographs ---------- */
  // One photograph at a time, inside the floral temple archway: the photo sits behind the arch,
  // cut to its opening (media/arch-mask.png), so the pillars and the jasmine strings overlap it.
  // Arrows, swiping, the arrow keys, the dots and the thumbnails all change the photo.
  function archPhoto(src, alt, cls) {
    var box = el('div', cls);
    var win = el('div', 'album__win');
    var img = el('img', 'album__img');
    img.src = src; img.alt = alt || ''; img.loading = 'lazy'; img.decoding = 'async';
    win.appendChild(img);
    var frame = el('img', 'album__frame');
    frame.src = 'media/arch-frame.webp'; frame.alt = ''; frame.loading = 'lazy'; frame.decoding = 'async';
    box.appendChild(win); box.appendChild(frame);
    return { box: box, win: win, img: img };
  }
  function arrowButton(cls, label, d) {
    var b = el('button', 'album__nav ' + cls);
    b.type = 'button'; b.setAttribute('aria-label', label);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
    return b;
  }
  function photos() {
    var box = $('gallery-list');
    var pics = list(C.gallery).filter(function (g) { return g.photo; });
    if (!pics.length) { hide('photos'); return; }
    var at = 0, many = pics.length > 1;

    // the arch, with every photo stacked inside it (the shown one fades in)
    var stage = el('div', 'album__stage');
    var arch = archPhoto(pics[0].photo, pics[0].alt, 'album__arch');
    var imgs = [arch.img];
    pics.slice(1).forEach(function (g) {
      var img = el('img', 'album__img');
      img.src = g.photo; img.alt = g.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
      arch.win.appendChild(img); imgs.push(img);
    });
    stage.appendChild(arch.box);
    var prev = arrowButton('album__nav--prev', 'Previous photograph', 'M14.5 6l-6 6 6 6');
    var next = arrowButton('album__nav--next', 'Next photograph', 'M9.5 6l6 6-6 6');
    if (many) { stage.appendChild(prev); stage.appendChild(next); }
    box.appendChild(stage);

    var cap = el('p', 'album__cap'); cap.setAttribute('aria-live', 'polite');
    box.appendChild(cap);

    var dots = el('div', 'album__dots'), thumbs = el('div', 'album__thumbs'), dotEls = [], thumbEls = [];
    if (many) {
      pics.forEach(function (g, i) {
        var d = el('button', 'album__dot'); d.type = 'button'; d.setAttribute('aria-label', 'Photograph ' + (i + 1));
        d.addEventListener('click', function () { show(i); });
        dots.appendChild(d); dotEls.push(d);
        var t = el('button', 'album__thumb'); t.type = 'button'; t.setAttribute('aria-label', g.caption || 'Photograph ' + (i + 1));
        t.appendChild(archPhoto(g.photo, '', 'album__mini').box);
        t.addEventListener('click', function () { show(i); });
        thumbs.appendChild(t); thumbEls.push(t);
      });
      box.appendChild(dots); box.appendChild(thumbs);
    }

    function show(i) {
      at = (i + pics.length) % pics.length;
      imgs.forEach(function (im, k) { im.classList.toggle('is-on', k === at); im.setAttribute('aria-hidden', k === at ? 'false' : 'true'); });
      cap.textContent = pics[at].caption || '';
      dotEls.forEach(function (d, k) { d.classList.toggle('is-on', k === at); d.setAttribute('aria-current', k === at ? 'true' : 'false'); });
      thumbEls.forEach(function (t, k) { t.classList.toggle('is-on', k === at); t.setAttribute('aria-current', k === at ? 'true' : 'false'); });
    }
    show(0);
    if (!many) return;

    prev.addEventListener('click', function () { show(at - 1); });
    next.addEventListener('click', function () { show(at + 1); });
    box.tabIndex = 0;
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    // a sideways swipe on the arch changes the photo; up and down still scroll the page
    var sx = null, sy = 0;
    arch.box.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    arch.box.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
    });
    arch.box.addEventListener('pointercancel', function () { sx = null; });
  }

  /* =====================================================================
     11. RSVP
     ===================================================================== */
  function rsvp(guestName) {
    var R = C.rsvp || {};
    if (!window.DreamyRSVP) { hide('rsvp'); return; }
    var form = $('rsvp-form'), formWrap = $('rsvp-form-wrap'), sending = $('rsvp-sending'), done = $('rsvp-done');
    var err = $('rsvp-error'), yesBlock = $('form-yes');
    var evs = eventsInOrder().filter(function (e) { return e.key && e.name; });

    var max = Math.max(1, Math.min(20, Number(R.maxGuests) || 6));
    var guestsIn = form.elements.guests, val = $('guests-val');
    var steps = form.querySelectorAll('.stepper__btn');
    function setGuests(n) {
      n = Math.max(1, Math.min(max, n | 0 || 1));
      guestsIn.value = n; val.textContent = n;
      steps[0].disabled = n <= 1; steps[1].disabled = n >= max;
    }
    for (var si = 0; si < steps.length; si++) steps[si].addEventListener('click', function () { setGuests(+guestsIn.value + +this.getAttribute('data-step')); });
    setGuests(1);

    var chips = $('chips');
    evs.forEach(function (e) {
      var l = el('label', 'chip');
      var inp = el('input'); inp.type = 'checkbox'; inp.name = 'events'; inp.value = e.key; inp.checked = true;
      l.appendChild(inp); l.appendChild(el('span', null, e.name));
      chips.appendChild(l);
    });
    if (evs.length <= 1) chips.parentNode.hidden = true;

    function sync() { yesBlock.hidden = form.elements.attending.value !== 'yes'; }
    var radios = form.querySelectorAll('input[name="attending"]');
    for (var ri = 0; ri < radios.length; ri++) radios[ri].addEventListener('change', sync);
    sync();
    if (guestName) form.elements.name.value = guestName;
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    var STORE = 'ambari:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvp-turnstile') });
    form.addEventListener('focusin', function () { api.prepare().catch(function () {}); }, { once: true });

    var panes = [formWrap, sending, done];
    function show(panel) { panes.forEach(function (p) { p.hidden = p !== panel; }); }

    // shown only after the reply has really been saved
    function showDone(data, live) {
      var yes = data.attending === 'yes';
      var name = String(data.name || '').trim().split(/\s+/)[0];
      $('rsvp-thanks').textContent = 'Thank you, ' + name;
      var picked = evs.filter(function (e) { return (data.events || []).indexOf(e.key) !== -1; }).map(function (e) { return e.name; });
      $('rsvp-note').textContent = yes
        ? 'Thank you for confirming your presence' + (picked.length && evs.length > 1 ? ' at the ' + joinAnd(picked) : '') + (data.guests > 1 ? ' with ' + data.guests + ' guests' : '') + '. We look forward to celebrating this beautiful occasion with you.'
        : 'Thank you for letting us know. We will miss you, and your blessings will be with us on the day.';
      $('rsvp-copy').hidden = !api.editLink();
      show(done);
      if (live) done.focus({ preventScroll: true });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      err.textContent = '';
      var fd = new FormData(form);
      var data = {
        name: String(fd.get('name') || '').trim(),
        attending: fd.get('attending'),
        guests: Number(fd.get('guests')) || 1,
        events: evs.length === 1 ? [evs[0].key] : fd.getAll('events'),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) { err.textContent = 'Please write your name.'; form.elements.name.focus(); return; }
      if (data.attending === 'yes' && evs.length && !data.events.length) { err.textContent = 'Choose at least one ceremony you will join.'; return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      var btn = form.querySelector('.form__submit');
      btn.disabled = true;
      show(sending);
      api.send(data, { couple: NAMES.join(' & '), submittedAt: new Date().toISOString() }).then(function () {
        btn.disabled = false;
        showDone(data, true);
      }, function (er) {
        btn.disabled = false;
        show(formWrap);
        err.textContent = (er && er.userMessage) || 'We could not send your reply just now. Please try again in a moment.';
      });
    });

    $('rsvp-edit').addEventListener('click', function () { show(formWrap); form.elements.name.focus({ preventScroll: true }); });
    $('rsvp-copy').addEventListener('click', function () {
      var link = api.editLink();
      if (link) copy(link, 'Link copied – open it on any phone to change your reply');
    });

    function restore(saved) {
      if (!saved || !saved.name) return;
      form.elements.name.value = saved.name;
      form.elements.attending.value = saved.attending;
      setGuests(saved.guests || 1);
      var picked = saved.events || [];
      var boxes = form.querySelectorAll('input[name="events"]');
      for (var bi = 0; bi < boxes.length; bi++) boxes[bi].checked = !picked.length || picked.indexOf(boxes[bi].value) !== -1;
      form.elements.message.value = saved.message || '';
      sync();
      showDone(saved, false);
    }
    restore((api.saved() || {}).data);
    api.fromLink().then(function (s) { if (s) restore(s.data); }).catch(function () {});
  }

  /* ---------- the parchment: from its top (bells) to its bottom (the temple) over the page after the film ---------- */
  // It glides: every frame it moves part of the way to where the scroll says it should be, so it
  // eases in and out instead of stepping with each scroll event (and keeps easing after a flick).
  var parchImg = $('parchment-img'), firstSec = $('couple');
  var parchTravel = 0, parchY = null, parchGoal = 0, parchRaf = 0, parchT = 0;
  function measureParchment() { if (parchImg) parchTravel = Math.max(0, parchImg.offsetHeight - innerHeight); }
  function parchment() {
    if (!parchImg || !firstSec) return;
    var vh = innerHeight, y = window.scrollY;
    var start = y + firstSec.getBoundingClientRect().top - vh;      // the first section starts to come up
    var end = document.documentElement.scrollHeight - vh;          // the very bottom of the page
    var p = end > start ? clamp((y - start) / (end - start), 0, 1) : 0;
    parchGoal = -parchTravel * p;
    if (parchY === null || reduce) { parchY = parchGoal; placeParchment(); return; }
    if (!parchRaf) { parchT = performance.now(); parchRaf = requestAnimationFrame(glideParchment); }
  }
  function glideParchment(now) {
    parchRaf = 0;
    var dt = Math.min(64, now - parchT); parchT = now;
    var d = parchGoal - parchY;
    parchY = Math.abs(d) < .25 ? parchGoal : parchY + d * (1 - Math.pow(.9, dt / 16.7));   // ~10% of the way per 60 Hz frame, at any refresh rate
    placeParchment();
    if (parchY !== parchGoal) parchRaf = requestAnimationFrame(glideParchment);
  }
  function placeParchment() { parchImg.style.transform = 'translate3d(0,' + f(parchY) + 'px,0)'; }

  /* ---------- the ceremonies glide in, following the scroll ----------
     Each arch floats in slowly from its own side of the zig-zag (the 1st, 3rd… from the left, the
     others from the right): while its top rises from the bottom of the screen to a quarter of the
     way down it, it drifts a short way across into place, rising softly and fading in, like a lotus
     carried in on still water. No tilt, and never across the screen. Once in, it stays: scrolling
     back up does not send it away again (it keeps floating gently in place, see .lotus in style.css).
     Scrolling back sends it out again. Reduced motion: they are simply in place. */
  // Each card's place (k: 1 = off to its side, 0 = in its spot) follows the scroll, and the card
  // glides towards it a little each frame, so it moves smoothly even when the scroll jumps.
  var lotusCards = null, lotusRaf = 0, lotusT = 0;
  function lotusScroll() {
    if (reduce) return;
    // (looked up again until the ceremonies are built: the film runs this once before they exist)
    if (!lotusCards || !lotusCards.length) lotusCards = document.querySelectorAll('#ceremonies .ceremony');
    var vh = innerHeight;
    for (var i = 0; i < lotusCards.length; i++) {
      var c = lotusCards[i];
      var p = clamp((vh - c.getBoundingClientRect().top) / (vh * .75), 0, 1);
      var goal = Math.pow(1 - p, 3);                          // eases out: slows as it arrives
      c._goal = c._goal === undefined ? goal : Math.min(c._goal, goal);   // only ever further in
      if (c._k === undefined) { c._k = c._goal; placeLotus(c, i); }
    }
    if (!lotusRaf) { lotusT = performance.now(); lotusRaf = requestAnimationFrame(glideLotus); }
  }
  function glideLotus(now) {
    lotusRaf = 0;
    var dt = Math.min(64, now - lotusT); lotusT = now;
    var step = 1 - Math.pow(.955, dt / 16.7), moving = false;  // ~4.5% of the way per 60 Hz frame: a slow drift
    for (var i = 0; i < lotusCards.length; i++) {
      var c = lotusCards[i], d = c._goal - c._k;
      if (!d) continue;
      if (Math.abs(d) < .001) c._k = c._goal; else { c._k += d * step; moving = true; }
      placeLotus(c, i);
    }
    if (moving) lotusRaf = requestAnimationFrame(glideLotus);
  }
  function placeLotus(c, i) {
    var k = c._k, side = i % 2 ? 1 : -1;
    c.style.transform = k ? 'translate3d(' + f(side * k * 26) + 'vw,' + f(k * 60) + 'px,0)' : '';
    c.style.opacity = k ? (1 - k).toFixed(3) : '';
  }

  /* ---------- smooth scrolling ----------
     On a computer the mouse wheel glides (Lenis) instead of jumping a step at a time; phones keep
     their own touch scrolling. Started once the doors have opened (the page is locked before). */
  var lenis = null;
  function smoothScroll() {
    if (lenis || reduce || !window.Lenis) return;
    if (!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }

  /* ---------- no picture blinks in while scrolling ----------
     Once the doors are open, every picture below (including the ones drawn as CSS backgrounds and
     border images) is loaded and decoded in the background, a few at a time, before the guest
     scrolls to it. */
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var srcs = ['patra-frame', 'lotus-divider', 'countdown-art', 'temple-tank', 'ceremony-lotus', 'chain',
      'swan-pond', 'rod', 'lamp-a', 'lamp-b', 'arch-frame', 'ending'].map(function (n) { return 'media/' + n + (n === 'chain' ? '.png' : '.webp'); });
    list(C.gallery).forEach(function (g) { if (g.photo) srcs.push(g.photo); });
    var i = 0;
    (function next() {
      if (i >= srcs.length) return;
      var im = new Image(); im.decoding = 'async'; im.src = srcs[i++];
      var go = function () { setTimeout(next, 30); };
      if (im.decode) im.decode().then(go, go); else { im.onload = im.onerror = go; }
    })();
  }

  /* ---------- each part of the page rises softly into place the first time it comes into view ----------
     It waits for its own pictures to be decoded first (at most 700 ms), so nothing appears half
     drawn. The lotus cards have their own glide. Reduced motion: everything is simply there. */
  function reveals() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var els = document.querySelectorAll('.patra__part, .patra .divider, .std__frame, #celebrations .wrap, .venue, .pond-art, .gallery, .album__cap, .album__dots, .album__thumbs, .board, #thanks .wrap, .thanks__scene');
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var t = en.target, delay = n++ * .12;
        var imgs = t.tagName === 'IMG' ? [t] : Array.prototype.slice.call(t.querySelectorAll('img'));
        var ready = Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : null; }));
        Promise.race([ready, wait(700)]).then(function () {
          t.style.setProperty('--d', delay + 's');
          t.classList.add('is-in');
        });
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    for (var i = 0; i < els.length; i++) {
      // already on screen when the page opens (a link straight to a section): leave it as it is
      if (els[i].getBoundingClientRect().top < innerHeight * .9 && !root.classList.contains('is-locked')) continue;
      els[i].classList.add('reveal');
      io.observe(els[i]);
    }
  }

  /* ---------- a soft gold ripple wherever the page is tapped ---------- */
  function tapGlow() {
    if (reduce) return;
    addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      var g = el('span', 'tap-glow');
      g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
      document.body.appendChild(g);
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 800);
    }, { passive: true });
  }

  /* ---------- scroll ---------- */
  var ticking = false;
  function onScroll() { ticking = false; lotusScroll(); parchment(); }
  function requestScroll() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }

  /* ---------- go ---------- */
  function init() {
    var guest = fill();
    initFilm();
    blessings();
    families();
    tidyDividers();
    saveTheDate();
    countdown();
    calendarButton();
    ceremonies();
    venue();
    photos();
    rsvp(guest);
    addEventListener('scroll', requestScroll, { passive: true });
    tapGlow();
    reveals();
    // the parchment's height is known once it has loaded, and changes with the screen size
    measureParchment();
    if (parchImg && !parchImg.complete) parchImg.addEventListener('load', function () { measureParchment(); requestScroll(); });
    var parchResize = 0;
    addEventListener('resize', function () { clearTimeout(parchResize); parchResize = setTimeout(function () { measureParchment(); requestScroll(); }, 120); });
    onScroll();
    DV.pauseOffscreen('main > section:not(.film), footer');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
