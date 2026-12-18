/* Shahi Dwaar – tap the glow between the brass knockers, the carved palace doors open on film onto
   a courtyard mandap, and the names are written in the open sky while the film is still playing.
   From the moment the doors have opened the page scrolls on, down the red carpet into a cream
   Banarasi jharokha arch with the invitation and the two families, then the save the date behind
   two red curtains that the guest swipes apart, the flower shower, where rose petals fall over the
   couple in a palace courtyard, a page for each celebration (a tap on the things on its shelf
   sends up a little shower), the couple's photographs in a carved gold frame, the RSVP, and the thank-you on a haveli terrace
   at sunset, where sky lanterns rise. Everything the couple changes is in content.js. No inline scripts: the site's security policy
   blocks them. */
(function () {
  'use strict';

  var C = window.INVITE || {};
  var DV = window.DV || { reduce: false, adapt: function () {} };
  var root = document.documentElement;
  var reduce = !!DV.reduce;

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function num(v, normal) { return typeof v === 'number' ? v : normal; }
  function px(n) { return Math.round(n * 10) / 10 + 'px'; }
  function el(tag, cls, text) { var n = document.createElement(tag); n.className = cls; n.textContent = text; return n; }
  function put(id, text) { $(id).textContent = text || ''; $(id).hidden = !text; }

  /* ---------- fill in the couple's details ---------- */
  var NAMES = ['', ''], ORDER = ['groom', 'bride'];
  function fill() {
    document.querySelectorAll('[data-text]').forEach(function (n) {
      var v = get(n.getAttribute('data-text'));
      n.textContent = v || '';
      n.hidden = !v;
    });
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
    var names = order.map(function (k) { return String((C.couple || {})[k] || ''); });
    // each name with "Son of" (in italics) and the parents under it, on one line
    ['a', 'b'].forEach(function (k, i) {
      var who = (C.families || {})[order[i]] || {}, line = $('parents-' + k);
      put('name-' + k, names[i]);
      line.textContent = '';
      if (who.parents && who.relation) {
        var rel = document.createElement('em');
        rel.textContent = who.relation + ' ';
        line.appendChild(rel);
      }
      line.appendChild(document.createTextNode(who.parents || ''));
      line.hidden = !who.parents;
    });
    NAMES = names; ORDER = order;
    if (names[0] && names[1]) document.title = names.join(' & ') + (C.dateLong ? ' · ' + C.dateLong.replace(/^\w+,\s*/, '') : '');

    // personal links: …/?to=The%20Mehra%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    put('to', to && 'Dear ' + to + ',');
  }

  /* =====================================================================
     The opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film'), details = $('details');
  var pinH = innerHeight;   // the film's height on screen, kept by layout(): read on every scroll, never measured then
  var opened = false, free = false, written = false, rolling = false, broken = false;   // broken: the film could not be loaded
  var FILM = C.film || {};

  // the picture: cover on phones (the sides are cropped), whole on wide screens
  function layout() {
    var vw = pin.clientWidth, vh = pin.clientHeight, W, H, left, top, drift = 0;
    pinH = vh;
    if (vw / vh < .75) {
      W = Math.max(vw, vh * 9 / 16); H = W * 16 / 9;
      // where the picture's left edge goes to keep a point of it in the middle of the screen
      var at = function (x) { return clamp(vw / 2 - x * W, vw - W, 0); };
      left = at(num(FILM.focusX, .5));
      drift = at(num(FILM.focusEndX, .5)) - left;
      top = (vh - H) * .5;
    } else {
      H = vh; W = H * 9 / 16; left = (vw - W) / 2; top = 0;
    }
    stage.style.width = px(W); stage.style.height = px(H);
    stage.style.left = px(left); stage.style.top = px(top);
    stage.style.translate = 'none';
    stage.style.setProperty('--drift', px(drift));
    // the ring glows between the two brass knockers, where the doors meet (52% down the picture)
    var gate = $('gate').style;
    gate.setProperty('--ring-x', px(left + W * .5));
    gate.setProperty('--ring-y', px(top + H * .52));
    gate.setProperty('--ring-size', px(clamp(W * .17, 64, 120)));
  }

  function open() {
    if (opened || film.classList.contains('is-playing')) return;
    startSong();                  // inside the tap: phones only let a tap start sound
    if (reduce || broken || !video.canPlayType) { finish(false); return; }
    film.classList.add('is-playing');
    video.muted = true;           // the film is silent
    var started = video.play();
    if (started && started.catch) started.catch(function () { finish(false); });
    nextFrame();
    setTimeout(function () { if (!opened) film.classList.add('can-skip'); }, 1200);
  }

  // once the doors have opened the page can be scrolled, while the film plays on behind
  function unlock() {
    if (free) return;
    free = true;
    root.classList.remove('is-locked');
    smoothScroll();
    // preparing the pictures further down would make the film stutter, so it waits for the film to
    // end (finish), or for the guest to scroll past most of it
    addEventListener('scroll', function past() {
      if (window.scrollY < pinH * .6) return;
      removeEventListener('scroll', past);
      warmUp();
    }, { passive: true });
    // the jharokha's soft top edge fades in over the film as soon as the guest scrolls
    addEventListener('scroll', function moved() {
      removeEventListener('scroll', moved);
      film.classList.add('is-scrolled');
    }, { passive: true });
  }
  // the names are written while the film plays on, so when it stops they are already there
  function write() {
    unlock();
    if (written) return;
    written = true;
    details.querySelectorAll('.fd:not([hidden])').forEach(function (n, i) { n.style.setProperty('--i', i); });
    film.classList.add('is-written');
    setTimeout(petalRain, 350);   // a moment after the names begin, so the two don't start in the same frame
  }

  // as the names appear, a few rose petals drift down over the picture, once, and are gone (fewer on
  // a low-end phone, none for reduced motion). Each petal falls (the outer <i>) and sways as it turns
  // (the inner <b>): transform and opacity only.
  function petalRain() {
    if (reduce) return;
    var box = document.createElement('div'), n = DV.lite ? 6 : DV.mid ? 8 : 10, longest = 0;
    box.className = 'film__petals';
    box.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < n; k++) {
      var p = document.createElement('i'), b = document.createElement('b');
      var delay = Math.random() * 2.6, dur = 6 + Math.random() * 2.5;
      longest = Math.max(longest, delay + dur);
      p.style.left = (4 + (k + Math.random()) * 92 / n).toFixed(1) + '%';      // spread across the sky
      p.style.setProperty('--s', (.75 + Math.random() * .6).toFixed(2));
      p.style.setProperty('--dx', ((Math.random() - .5) * 18).toFixed(1) + 'cqw');
      p.style.animationDelay = delay.toFixed(2) + 's';
      p.style.animationDuration = dur.toFixed(2) + 's';
      b.style.setProperty('--r', (Math.random() < .5 ? -1 : 1) * (140 + Math.random() * 220) + 'deg');
      b.style.animationDuration = (1.6 + Math.random() * 1.2).toFixed(2) + 's';
      if (k % 4 === 0) p.className = 'is-light';
      p.appendChild(b);
      box.appendChild(p);
    }
    stage.insertBefore(box, details);                                       // under the names
    setTimeout(function () { box.remove(); }, (longest + .5) * 1000);
  }
  function keepTime(t) {
    if (t >= num(FILM.openAt, 3)) unlock();
    if (t >= num(FILM.writeAt, 3.9)) write();
  }

  // follows the picture on screen, frame by frame (or every screen refresh where that isn't available)
  function watch(now, frame) {
    if (opened) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the doors only once it is really playing,
    // never on a blank frame while it is still loading
    if (!rolling && !video.paused && video.readyState >= 2) { rolling = true; film.classList.add('is-rolling'); }
    keepTime(t);
    nextFrame();
  }
  function nextFrame() {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
    else requestAnimationFrame(function () { watch(); });
  }

  // played to the end (keep = true): the video simply stays paused on its last frame, nothing is
  // swapped and nothing blinks. Skipped, or the video can't play: the last frame as a picture.
  var showNow = function () {};   // initFilm: shows the first screen at once (a link straight to a part of the page)
  function finish(keep) {
    if (opened) return;
    opened = true;
    showNow();
    film.classList.remove('can-skip');
    try { video.pause(); } catch (e) { /* ignore */ }
    if (!keep) film.classList.add('is-fallback');
    write();
    film.classList.add('is-open');
    warmUp();
    if (song && DV.preloadLater) DV.preloadLater(song);
    DV.adapt(1500);
    // the picture has replaced the video: let the browser drop it
    if (!keep) setTimeout(function () { video.removeAttribute('src'); while (video.firstChild) video.removeChild(video.firstChild); video.load(); }, 1700);
  }

  function initFilm() {
    root.classList.add('is-locked');
    // Arriving (straight from a link, or from the homepage): the screen stays plain sandstone until
    // the picture of the doors is ready, then the doors and the ring fade in together (.is-ready), so
    // nothing pops in half-drawn. Only then are the film, the song and the last frame asked for, so
    // they never slow that first picture down. The last frame is decoded then too, ready for Skip.
    var first = stage.querySelector('.film__still--first'), last = $('still-last'), shown = false;
    function ready() {
      if (shown) return;
      shown = true;
      film.classList.add('is-ready');
      try { video.preload = 'auto'; if (video.networkState === 0) video.load(); } catch (e) { /* plays on the tap anyway */ }
      loadSong();
      if (!last.getAttribute('src')) last.src = last.getAttribute('data-src');
      if (last.decode) last.decode().catch(function () { /* shown when it loads */ });
    }
    if (first.decode) first.decode().then(ready, ready); else if (first.complete) ready(); else first.addEventListener('load', ready);
    setTimeout(ready, 4000);   // a slow connection: the doors show as they are, never later than this
    showNow = ready;
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', open);
    $('skip').addEventListener('click', function () { finish(false); });
    // the names follow the picture on screen (watch), but no frames are reported while the film is
    // scrolled out of sight or the tab is in the background: then its clock keeps time instead
    video.addEventListener('timeupdate', function () {
      if (!opened && film.classList.contains('is-playing') && (window.scrollY >= pinH || document.hidden)) keepTime(video.currentTime);
    });
    // no new frame arrives after the last one, so watch() can't see the end
    video.addEventListener('ended', function () { finish(true); });
    // a film that can't be loaded: the last <source> reports it, or the video itself does mid-play.
    // It often fails before the tap, so it is remembered: the tap then opens the last frame's picture
    function failed() { broken = true; if (film.classList.contains('is-playing')) finish(false); }
    video.addEventListener('error', failed);
    var sources = video.querySelectorAll('source');
    if (sources.length) sources[sources.length - 1].addEventListener('error', failed);
    // a reload always starts at the doors (a phone would otherwise return further down while the
    // page is still locked); a link straight to a part of the page skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* =====================================================================
     The cream Banarasi jharokha arch: the invitation and the families
     ===================================================================== */
  function invitation() {
    var I = C.invitation || {}, box = $('jh-families'), fam = C.families || {};
    function line(tag, cls, text) { if (text) box.appendChild(el(tag, cls, text)); }
    ORDER.forEach(function (key, i) {
      var who = fam[key];
      if (!who || !who.parents) return;
      if (box.childNodes.length) line('p', 'a-joined', I.joined);
      line('h3', 'a-name', who.name || NAMES[i]);
      line('p', 'a-rel', who.relation);
      line('p', 'a-parents', who.parents);
      line('p', 'a-place', who.place);
    });
    box.hidden = !box.childNodes.length;
    $('invite').hidden = !I.blessing && !I.heading && !I.text && $('to').hidden;
    // the rule shows only between two parts that are both shown
    if (box.hidden || $('invite').hidden) $('jh-rule').style.display = 'none';
    $('invitation').hidden = box.hidden && $('invite').hidden;
  }

  /* =====================================================================
     Save the date: two red curtains in the jharokha's window. A finger (or the mouse) dragged across
     them in any direction draws them apart, as far as it has moved; let go past a third of the way
     (or drag on past three quarters) and they open fully and stay open, petals burst out of the
     window and the date rises in. Let go sooner and they fall closed again. A tap without a swipe
     parts them a little, to show they move. Enter or Space opens them from the keyboard.
     ===================================================================== */
  function saveDate() {
    var D = C.date || {}, sec = $('date');
    if (!D.day && !D.month) { sec.hidden = true; return; }
    put('sd-month', [D.month, D.year].filter(Boolean).join(' · '));
    put('sd-names', NAMES.filter(Boolean).join(' & '));

    var box = $('sd-curtains'), L = $('sd-left'), R = $('sd-right');
    var isOpen = false, start = null, p = 0, span = 1, moved = false, raf = 0, peekT = 0;
    function draw() {
      raf = 0;
      var s = 'scaleX(' + (1 - .8 * p).toFixed(4) + ')';
      L.style.transform = s; R.style.transform = s;
    }
    function openIt() {
      if (isOpen) return;
      isOpen = true;
      start = null;
      sec.classList.remove('is-dragging', 'is-peek');
      sec.classList.add('is-open');
      box.removeAttribute('role'); box.removeAttribute('tabindex');
      box.setAttribute('aria-label', 'The curtains are open');
      // the petals have flown: let them go
      setTimeout(function () { $('sd-petals').textContent = ''; }, 4200);
    }
    box.addEventListener('pointerdown', function (e) {
      if (isOpen || (e.pointerType === 'mouse' && e.button !== 0)) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      span = box.getBoundingClientRect().width * .5;   // measured once per touch, never while scrolling
      moved = false; p = 0;
      try { box.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    box.addEventListener('pointermove', function (e) {
      if (!start || e.pointerId !== start.id) return;
      var d = Math.sqrt(Math.pow(e.clientX - start.x, 2) + Math.pow(e.clientY - start.y, 2));
      if (!moved && d > 6) { moved = true; sec.classList.remove('is-peek'); sec.classList.add('is-dragging'); }
      if (!moved) return;
      e.preventDefault();
      p = clamp(d / span, 0, 1);
      if (p > .75) { openIt(); return; }
      if (!raf) raf = requestAnimationFrame(draw);
    });
    function end(e) {
      if (!start || (e && e.pointerId !== start.id)) return;
      start = null;
      sec.classList.remove('is-dragging');
      if (moved && p > .33) { openIt(); return; }
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      p = 0; L.style.transform = ''; R.style.transform = '';   // they fall closed again
      if (!moved) {
        sec.classList.add('is-peek');
        clearTimeout(peekT);
        peekT = setTimeout(function () { sec.classList.remove('is-peek'); }, 450);
      }
    }
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    box.addEventListener('lostpointercapture', end);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
    });

    // the swipe hint moves only while the page is near; the petals are built ahead, in a quiet
    // moment, the first time it comes near (the opening then only adds a class)
    var built = false;
    function build() {
      if (built || reduce) return;
      built = true;
      var wrap = $('sd-petals'), n = DV.lite ? 8 : DV.mid ? 11 : 14;
      for (var k = 0; k < n; k++) {
        var i = document.createElement('i'), b = document.createElement('b');
        var a = (k / n) * Math.PI * 2 + Math.random() * .4, dist = 170 + Math.random() * 150;
        i.style.setProperty('--x', 'calc(' + Math.round(Math.cos(a) * dist * 1.25) + ' * var(--u))');
        i.style.setProperty('--y', 'calc(' + Math.round(Math.sin(a) * dist * .8 - 40) + ' * var(--u))');
        i.style.setProperty('--s', (.7 + Math.random() * .6).toFixed(2));
        i.style.setProperty('--d', (.12 + Math.random() * .35).toFixed(2) + 's');
        i.style.setProperty('--t', (2.2 + Math.random() * .9).toFixed(2) + 's');
        b.style.setProperty('--r', (Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 260) + 'deg');
        if (k % 4 === 0) i.className = 'is-gold';
        i.appendChild(b);
        wrap.appendChild(i);
      }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var near = entries[entries.length - 1].isIntersecting;
        sec.classList.toggle('is-near', near);
        if (near && !built) (window.requestIdleCallback || setTimeout)(build);
      }, { rootMargin: '300px 0px' }).observe(sec);
    } else { sec.classList.add('is-near'); build(); }
  }

  /* =====================================================================
     The celebrations: one page each, a silk dupatta over a carved shelf
     ===================================================================== */
  // each page's picture, the side its dupatta hangs on, the things on its shelf (centre x, y and
  // size, in picture pixels) and the shower they send up when tapped
  var DESIGNS = {
    haldi:     { pic: 'media/event-haldi.webp', side: 'left', spot: [258, 1080, 230], kinds: ['round', 'round', 'petal2', 'spark'], tap: 'Shower marigold petals' },
    mehndi:    { pic: 'media/event-mehndi.webp', side: 'right', spot: [650, 1150, 230], kinds: ['leaf', 'leaf', 'petal', 'spark'], tap: 'Scatter henna leaves and blossoms' },
    sangeet:   { pic: 'media/event-sangeet.webp', side: 'left', spot: [250, 1110, 240], kinds: ['note', 'note', 'petal', 'spark'], tap: 'Play the dholak' },
    wedding:   { pic: 'media/event-wedding.webp', side: 'right', spot: [610, 1185, 250], kinds: ['petal', 'petal', 'petal2', 'spark'], tap: 'Shower rose and jasmine petals' },
    reception: { pic: 'media/event-reception.webp', side: 'left', spot: [240, 1060, 230], kinds: ['spark', 'spark', 'petal', 'petal2'], tap: 'Light up the evening' }
  };
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  // wall-clock time of the place, never moved to the guest's own time zone
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function partsOf(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || '');
    if (!m) return null;
    var time = '';
    if (m[4]) { var h = +m[4]; time = (h % 12 || 12) + ':' + m[5] + ' ' + (h < 12 ? 'AM' : 'PM'); }
    return { y: +m[1], m: +m[2] - 1, d: +m[3], day: DAYS[new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay()], time: time };
  }
  // the ceremonies in the order they happen (ones without a start time keep their place at the end)
  function eventsInOrder() {
    return (Array.isArray(C.events) ? C.events : []).filter(function (e) { return e && e.name; })
      .map(function (e, i) { return { e: e, i: i, t: Date.parse(e.start) }; })
      .sort(function (a, b) {
        var at = isFinite(a.t), bt = isFinite(b.t);
        if (at && bt && a.t !== b.t) return a.t - b.t;
        if (at !== bt) return at ? -1 : 1;
        return a.i - b.i;
      })
      .map(function (x) { return x.e; });
  }
  function placeOf(e) {
    var V = C.venue || {}, own = e.venue || e.address;
    return { name: own ? e.venue : V.name, address: own ? e.address : V.address };
  }
  // a Google Maps link: the ceremony's own link (https only), or a search for its place
  function mapsLink(e) {
    if (/^https:\/\//i.test(e.maps || '')) return e.maps;
    var p = placeOf(e), q = [p.name, p.address].filter(Boolean).join(', ');
    return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '';
  }
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 22s-7-7.2-7-12.2a7 7 0 0 1 14 0C19 14.8 12 22 12 22Z" fill="currentColor"/dreamyvibes/><circle cx="12" cy="9.8" r="2.7" fill="#F3D48A"/></svg>';
  // the jharokha's gold rule, with a flower in the ceremony's own colour
  var RULE = '<svg class="part ev__rule" viewBox="0 0 240 26" aria-hidden="true" focusable="false">' +
    '<path d="M6 13H98M142 13H234" stroke="#A97A2C" stroke-width="1" stroke-linecap="round"/>' +
    '<circle cx="104" cy="13" r="1.7" fill="#A97A2C"/dreamyvibes/><circle cx="136" cy="13" r="1.7" fill="#A97A2C"/>' +
    '<g style="fill: var(--orn)" stroke="rgba(60, 20, 10, .35)" stroke-width=".5">' +
    [0, 72, 144, 216, 288].map(function (r) { return '<ellipse cx="120" cy="6.2" rx="3.6" ry="5" transform="rotate(' + r + ' 120 13)"/>'; }).join('') +
    '</g><circle cx="120" cy="13" r="2.3" fill="#E3B567"/></svg>';

  function celebrations() {
    var evs = eventsInOrder(), list = $('ev-list');
    if (!evs.length) { $('celebrations').hidden = true; return; }
    evs.forEach(function (e, n) {
      var key = DESIGNS[e.design] ? e.design : DESIGNS[e.key] ? e.key : Object.keys(DESIGNS)[n % 5];
      var D = DESIGNS[key], at = partsOf(e.start), till = partsOf(e.end), place = placeOf(e);
      var a = document.createElement('article'), id = 'ev-' + (e.key || n);
      a.className = 'ev ev--' + key + ' ev--' + D.side;
      a.setAttribute('aria-labelledby', id);
      a.style.setProperty('--sx', D.spot[0]); a.style.setProperty('--sy', D.spot[1]); a.style.setProperty('--ss', D.spot[2]);

      var img = document.createElement('img');
      img.className = 'ev__scene'; img.src = D.pic; img.alt = ''; img.width = 941; img.height = 1672;
      img.loading = 'lazy'; img.decoding = 'async';
      a.appendChild(img);

      function box(cls, lines) {
        var g = el('div', cls, '');
        lines.forEach(function (l) { if (l && l[2]) g.appendChild(el(l[0], l[1], l[2])); });
        return g;
      }
      // the head: the numeral, the name, the line under it
      var head = box('ev__head part', [['p', 'ev__num', ROMAN[n] || String(n + 1)], ['h3', 'ev__name', e.name], ['p', 'ev__tag', e.tagline]]);
      head.querySelector('.ev__name').id = id;
      a.appendChild(head);

      // the column: when, a gold rule, where, and Directions under it
      var col = el('div', 'ev__col', ''), time = at && at.time;
      if (time && till && till.time) time += ' – ' + till.time;
      var when = box('part ev__when', at ? [['p', 'ev__day', at.day], ['p', 'ev__big', String(at.d)], ['p', 'ev__month', MONTHS[at.m] + ' ' + at.y], ['p', 'ev__time', time]] : []);
      var where = box('part ev__where', [['p', 'ev__venue', place.name], ['p', 'ev__addr', place.address]]);
      // Directions: a small ivory pill in a fine double gold line; a gleam crosses it once
      var go = mapsLink(e);
      if (go) {
        var link = el('a', 'ev__btn', '');
        link.innerHTML = PIN + '<span>Directions</span>';
        link.href = go; link.target = '_blank'; link.rel = 'noopener';
        link.setAttribute('aria-label', 'Directions to the ' + e.name + ' (opens Google Maps)');
        var acts = el('div', 'part ev__go', '');
        acts.appendChild(link);
      }
      [when, where].forEach(function (g, i) {
        if (!g.childNodes.length) return;
        if (i && col.childNodes.length) col.insertAdjacentHTML('beforeend', RULE);
        col.appendChild(g);
      });
      if (acts) col.appendChild(acts);
      a.appendChild(col);

      // the things on the shelf: tap them for a little shower
      var burst = el('div', 'ev__burst', ''), touch = el('button', 'ev__touch', '');
      burst.setAttribute('aria-hidden', 'true');
      touch.type = 'button';
      touch.setAttribute('aria-label', D.tap);
      a.appendChild(burst);
      a.appendChild(touch);
      var popT = 0;
      function shower(n) {
        if (reduce) return;
        // a quick second tap restarts the glow
        touch.classList.remove('is-pop'); void touch.offsetWidth; touch.classList.add('is-pop');
        clearTimeout(popT); popT = setTimeout(function () { touch.classList.remove('is-pop'); }, 1200);
        var made = [];
        for (var k = 0; k < n; k++) {
          var kind = D.kinds[k % D.kinds.length], i = document.createElement('i'), b = document.createElement('b');
          // mostly upwards, out of the things on the shelf
          var ang = -Math.PI * (.08 + Math.random() * .84), dist = 150 + Math.random() * 190;
          i.className = 'k-' + kind;
          i.style.setProperty('--x', 'calc(' + Math.round(Math.cos(ang) * dist * 1.3) + ' * var(--u))');
          i.style.setProperty('--y', 'calc(' + Math.round(Math.sin(ang) * dist - 40) + ' * var(--u))');
          i.style.setProperty('--s', (.7 + Math.random() * .6).toFixed(2));
          i.style.setProperty('--d', (Math.random() * .25).toFixed(2) + 's');
          i.style.setProperty('--t', (2.2 + Math.random() * 1).toFixed(2) + 's');
          if (kind === 'note') {
            b.textContent = Math.random() < .5 ? '\u266A' : '\u266B';
            i.style.setProperty('--c', Math.random() < .5 ? 'var(--accent)' : '#B98A3A');
            i.style.setProperty('--fall', 'calc(-90 * var(--u))');                 // notes float on up
            b.style.setProperty('--r', ((Math.random() - .5) * 60).toFixed(0) + 'deg');
          } else {
            b.style.setProperty('--r', (Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 260) + 'deg');
          }
          i.appendChild(b);
          burst.appendChild(i);
          made.push(i);
        }
        setTimeout(function () { made.forEach(function (i) { i.remove(); }); }, 3700);
      }
      touch.addEventListener('click', function () {
        touch.classList.add('is-tapped');
        shower(DV.lite ? 9 : DV.mid ? 12 : 16);
      });
      // the first time the page is well in view, the shelf sends up a little shower by itself, so the
      // guest sees what a tap does
      if (!reduce && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (en) {
          if (!en[en.length - 1].isIntersecting) return;
          io.disconnect();
          setTimeout(function () { shower(DV.lite ? 7 : DV.mid ? 9 : 12); }, 600);
        }, { threshold: .55 });
        io.observe(a);
      }
      list.appendChild(a);
    });
    // the pulsing rings rest while their page is well off the screen
    if (DV.pauseOffscreen) DV.pauseOffscreen(list.querySelectorAll('.ev'));
  }

  /* =====================================================================
     Our moments: one photo at a time in a carved gold frame, the ones either side peeking in
     ===================================================================== */
  // The track scrolls sideways and snaps each photo to the middle (CSS scroll-snap), so a swipe, a
  // trackpad and the arrow keys all work as they do anywhere else. The photo nearest the middle is
  // shown full size, with the count ("02 / 03") and its caption; tapping a neighbour brings it in.
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function moments() {
    var pics = (Array.isArray(C.gallery) ? C.gallery : []).filter(function (p) { return p && p.photo; });
    if (!pics.length) { $('moments').hidden = true; return; }
    var track = $('mo-track'), prev = $('mo-prev'), next = $('mo-next'), count = $('mo-count'), cap = $('mo-caption');
    pics.forEach(function (p, i) {
      var f = el('figure', 'mo__slide', ''), box = el('div', 'mo__photo', ''), img = document.createElement('img'), frm = document.createElement('img');
      img.src = p.photo; img.alt = p.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
      if (p.position) img.style.objectPosition = p.position;
      frm.className = 'mo__frm'; frm.src = 'media/moments-frame.webp'; frm.alt = ''; frm.loading = 'lazy'; frm.decoding = 'async';
      f.setAttribute('role', 'group');
      f.setAttribute('aria-roledescription', 'slide');
      f.setAttribute('aria-label', (i + 1) + ' of ' + pics.length);
      box.appendChild(img); f.appendChild(box); f.appendChild(frm);
      f.addEventListener('click', function () { go(i); });
      track.appendChild(f);
    });
    var slides = track.children, at = -1;
    if (pics.length < 2) { prev.hidden = next.hidden = true; $('mo-hint').hidden = true; }

    function show(i) {
      if (i === at) return;
      var first = at < 0;
      at = i;
      for (var k = 0; k < slides.length; k++) slides[k].classList.toggle('is-active', k === i);
      count.innerHTML = '<b>' + two(i + 1) + '</b> / ' + two(pics.length);
      put('mo-caption', pics[i].caption);
      if (!first) { replay(count, 'is-pop'); if (pics[i].caption) replay(cap, 'is-pop'); }
      prev.disabled = i <= 0; next.disabled = i >= pics.length - 1;
    }
    function nearest() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, gap = Infinity;
      for (var k = 0; k < slides.length; k++) {
        var d = Math.abs(slides[k].offsetLeft + slides[k].offsetWidth / 2 - mid);
        if (d < gap) { gap = d; best = k; }
      }
      return best;
    }
    function go(i, instant) {
      i = clamp(i, 0, pics.length - 1);
      var s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: instant || reduce ? 'auto' : 'smooth' });
      show(i);
    }
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; show(nearest()); });
    }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(at + (e.key === 'ArrowLeft' ? -1 : 1)); }
    });
    prev.addEventListener('click', function () { go(at - 1); });
    next.addEventListener('click', function () { go(at + 1); });
    // it opens on the first photo, and keeps the one shown in the middle when the screen turns
    go(0, true);
    var t = 0;
    addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { var i = at; at = -1; go(i, true); }, 150); });
  }

  /* =====================================================================
     RSVP (the shared client, assets/lib/rsvp-client.js, sends and remembers the reply)
     ===================================================================== */
  function joinAnd(list) {
    return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
  }
  // replays a short CSS animation (the count's pop, the panes' rise) each time it is called
  function replay(n, cls) { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }
  // a burst of rose petals and gold out of the rose once the reply is saved
  function burst(box) {
    if (reduce) return;
    box.textContent = '';
    for (var k = 0; k < 14; k++) {
      var p = document.createElement('i'), a = (k / 14) * Math.PI * 2 + Math.random() * .4, d = 70 + Math.random() * 70;
      p.style.setProperty('--x', (Math.cos(a) * d).toFixed(0) + 'px');
      p.style.setProperty('--y', (Math.sin(a) * d * .8 - 20).toFixed(0) + 'px');
      p.style.setProperty('--r', ((Math.random() - .5) * 400).toFixed(0) + 'deg');
      p.style.setProperty('--d', (Math.random() * .25).toFixed(2) + 's');
      if (k % 4 === 0) p.className = 'is-gold';
      box.appendChild(p);
    }
    replay(box, 'is-on');
  }
  function rsvp() {
    var R = C.rsvp || {};
    if (!window.DreamyRSVP) { $('rsvp').hidden = true; return; }
    put('rsvp-by', R.deadline && 'Kindly reply by ' + R.deadline);
    var form = $('rsvp-form'), formWrap = $('rsvp-form-wrap'), sending = $('rsvp-sending'), done = $('rsvp-done');
    var err = $('rsvp-error'), yesBlock = $('form-yes'), noBlock = $('form-no'), swap = $('rsvp-swap'), seg = $('rsvp-seg');
    put('rsvp-miss-title', R.missTitle);
    put('rsvp-miss-text', (R.missText || '').replace(/\{names\}/g, NAMES.filter(Boolean).join(' & ') || 'us'));
    var evs = eventsInOrder().filter(function (e) { return e.key; });
    // the form's lines rise in one after another as the card comes into view (--n, style.css)
    [].forEach.call(form.children, function (n, i) { n.style.setProperty('--n', i); });

    // guests: 1 to maxGuests; the number pops each time it changes
    var max = Math.max(1, Math.min(20, Number(R.maxGuests) || 6));
    var guestsIn = form.elements.guests, val = $('guests-val'), steps = form.querySelectorAll('.rsv__step');
    function setGuests(n, pop) {
      n = clamp(Math.round(n) || 1, 1, max);
      guestsIn.value = n; val.textContent = n;
      steps[0].disabled = n <= 1; steps[1].disabled = n >= max;
      if (pop) replay(val, 'is-pop');
    }
    [].forEach.call(steps, function (b) { b.addEventListener('click', function () { setGuests(+guestsIn.value + +b.getAttribute('data-step'), true); }); });
    setGuests(1);

    // the celebrations, all ticked to begin with (with only one, there is nothing to choose)
    var chips = $('chips');
    evs.forEach(function (e) {
      var l = el('label', 'rsv__chip', ''), inp = document.createElement('input');
      inp.type = 'checkbox'; inp.name = 'events'; inp.value = e.key; inp.checked = true;
      l.appendChild(inp); l.appendChild(el('span', '', e.name));
      chips.appendChild(l);
    });
    $('rsvp-events').hidden = evs.length < 2;

    // accept or decline: the highlight slides to the choice, and the guests' part and the warm word
    // for a guest who cannot come cross-fade in their shared place (the card keeps its size). The one
    // not shown can't be reached by the keyboard or read out (inert)
    function sync() {
      var yes = form.elements.attending.value === 'yes';
      seg.classList.toggle('is-no', !yes);
      swap.classList.toggle('is-no', !yes);
      yesBlock.inert = !yes; noBlock.inert = yes;
      yesBlock.setAttribute('aria-hidden', yes ? 'false' : 'true');
      noBlock.setAttribute('aria-hidden', yes ? 'true' : 'false');
    }
    [].forEach.call(form.querySelectorAll('input[name="attending"]'), function (r) { r.addEventListener('change', sync); });
    sync();
    var guestName = '';
    try { guestName = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    if (guestName) form.elements.name.value = guestName;
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    var STORE = 'shahi-dwaar:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvp-turnstile') });
    form.addEventListener('focusin', function () { api.prepare().catch(function () {}); }, { once: true });

    var panes = [formWrap, sending, done];
    function show(pane) {
      panes.forEach(function (p) { p.hidden = p !== pane; });
      replay(pane, 'is-rising');
    }

    // shown only once the reply has really been saved
    function showDone(data, live) {
      var name = String(data.name || '').trim().split(/\s+/)[0];
      $('rsvp-thanks').textContent = 'Thank you, ' + name;
      // "The Wedding" reads "the Wedding" in the middle of the sentence
      var picked = evs.filter(function (e) { return (data.events || []).indexOf(e.key) !== -1; }).map(function (e) { return e.name.replace(/^The\s+/, ''); });
      $('rsvp-note').textContent = data.attending === 'yes'
        ? 'Thank you for confirming your presence' + (picked.length && evs.length > 1 ? ' at the ' + joinAnd(picked) : '') +
          (data.guests > 1 ? ' with ' + data.guests + ' guests' : '') + '. We look forward to celebrating with you.'
        : 'Thank you for letting us know. We will miss you, and your blessings will be with us on the day.';
      $('rsvp-copy').hidden = !api.editLink();
      show(done);
      if (live) { done.focus({ preventScroll: true }); replay(done, 'is-new'); burst($('rsvp-burst')); }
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
      if (data.attending === 'yes' && evs.length && !data.events.length) { err.textContent = 'Choose at least one celebration you will join.'; return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      var btn = form.querySelector('.rsv__send');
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
      var link = api.editLink(), b = $('rsvp-copy');
      if (!link || !navigator.clipboard) return;
      navigator.clipboard.writeText(link).then(function () {
        var was = b.textContent;
        b.textContent = 'Link copied: open it on any phone to change your reply';
        setTimeout(function () { b.textContent = was; }, 3000);
      }, function () { /* not allowed: nothing to do */ });
    });

    // a guest who has replied before sees their reply, and can change it
    function restore(saved) {
      if (!saved || !saved.name) return;
      form.elements.name.value = saved.name;
      form.elements.attending.value = saved.attending;
      setGuests(saved.guests || 1);
      var picked = saved.events || [];
      [].forEach.call(form.querySelectorAll('input[name="events"]'), function (b) { b.checked = !picked.length || picked.indexOf(b.value) !== -1; });
      form.elements.message.value = saved.message || '';
      sync();
      showDone(saved, false);
    }
    restore((api.saved() || {}).data);
    api.fromLink().then(function (s) { if (s) restore(s.data); }).catch(function () {});
  }

  /* =====================================================================
     The thank-you: the couple's names, and sky lanterns rising from the terrace at sunset
     ===================================================================== */
  function ending() {
    var E = C.closing || {}, sec = $('thanks'), sky = $('end-sky'), touch = $('end-bless'), hint = $('end-hint');
    // the two names in the script, the & between them in the italic serif (the script's own & reads as a squiggle)
    var names = $('end-names'), both = NAMES.filter(Boolean);
    names.textContent = '';
    both.forEach(function (n, i) {
      if (i) names.appendChild(el('span', 'end__amp', '&'));
      names.appendChild(document.createTextNode(n));
    });
    names.hidden = !E.signOff || !both.length;
    $('end-sign').hidden = !E.signOff && !E.families;
    put('end-hint', E.bless);
    if (!E.bless) touch.hidden = true;
    touch.setAttribute('aria-label', E.bless || 'Send your blessings');

    // where they are let go: along the top of the balustrade on the right (picture pixels), and they
    // rise only up the right of the sky, clear of the haveli
    var FROM = [[540, 1300], [610, 1290], [680, 1290], [740, 1300], [800, 1310], [870, 1320]];
    var live = 0;
    function release(n, spread) {
      if (reduce || live > 24) return;   // never too many in the sky at once
      for (var k = 0; k < n; k++) {
        var at = FROM[Math.floor(Math.random() * FROM.length)], i = document.createElement('i'), b = document.createElement('b');
        var t = 9 + Math.random() * 4, d = k * spread + Math.random() * .4;
        i.style.left = 'calc(' + Math.round(at[0] + (Math.random() - .5) * 50) + ' * var(--u))';
        i.style.top = 'calc(' + at[1] + ' * var(--u))';
        i.style.setProperty('--s', (.75 + Math.random() * .5).toFixed(2));
        i.style.setProperty('--dx', 'calc(' + Math.round(-40 + Math.random() * 110) + ' * var(--u))');
        i.style.setProperty('--rise', String(-Math.round(at[1] - 140 - Math.random() * 260)));
        i.style.setProperty('--t', t.toFixed(1) + 's');
        i.style.setProperty('--d', d.toFixed(2) + 's');
        b.style.setProperty('--w', (2.6 + Math.random() * 1.4).toFixed(1) + 's');
        i.appendChild(b);
        sky.appendChild(i);
        live++;
        (function (i, ms) { setTimeout(function () { i.remove(); live--; }, ms); })(i, (t + d + .3) * 1000);
      }
    }
    var popT = 0;
    touch.addEventListener('click', function () {
      // the hanging lantern lights up, and the blessings rise
      touch.classList.remove('is-pop'); void touch.offsetWidth; touch.classList.add('is-pop');
      clearTimeout(popT); popT = setTimeout(function () { touch.classList.remove('is-pop'); }, 1300);
      touch.classList.add('is-tapped');
      release(DV.lite ? 3 : DV.mid ? 4 : 6, .35);
      if (E.blessed && hint.textContent !== E.blessed) { hint.textContent = E.blessed; replay(hint, 'is-pop'); }
    });
    // the first time the page is well in view, a few rise by themselves
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (!en[en.length - 1].isIntersecting) return;
        io.disconnect();
        setTimeout(function () { release(DV.lite ? 2 : 3, 1.4); }, 500);
      }, { threshold: .4 });
      io.observe(sec);
    }
  }


  /* =====================================================================
     The flower shower: the first time the page comes
     well into view, a shower of rose petals falls over the courtyard, once (fewer on a low-end
     phone, none for reduced motion). Each petal falls (the <i>) and sways as it turns (the <b>).
     ===================================================================== */
  function blessings() {
    var B = C.blessings || {}, sec = $('blessings');
    document.querySelector('.fs__head').hidden = !B.title && !B.text;
    if (reduce || !('IntersectionObserver' in window)) return;
    function shower() {
      var box = $('fs-petals'), n = DV.lite ? 10 : DV.mid ? 13 : 18, longest = 0;
      for (var k = 0; k < n; k++) {
        var p = document.createElement('i'), b = document.createElement('b');
        var delay = Math.random() * 3, dur = 5.5 + Math.random() * 2.5;
        longest = Math.max(longest, delay + dur);
        p.style.left = (3 + (k + Math.random()) * 94 / n).toFixed(1) + '%';   // spread across the picture
        p.style.setProperty('--s', (.7 + Math.random() * .6).toFixed(2));
        p.style.setProperty('--dx', ((Math.random() - .5) * 16).toFixed(1) + 'cqw');
        p.style.animationDelay = delay.toFixed(2) + 's';
        p.style.animationDuration = dur.toFixed(2) + 's';
        b.style.setProperty('--r', (Math.random() < .5 ? -1 : 1) * (140 + Math.random() * 220) + 'deg');
        b.style.animationDuration = (1.6 + Math.random() * 1.2).toFixed(2) + 's';
        if (k % 4 === 0) p.className = 'is-light';
        p.appendChild(b);
        box.appendChild(p);
      }
      // the petals have fallen: let them go
      setTimeout(function () { box.textContent = ''; }, (longest + .5) * 1000);
    }
    var io = new IntersectionObserver(function (entries) {
      if (!entries[entries.length - 1].isIntersecting) return;
      io.disconnect();
      shower();
    }, { threshold: .35 });
    io.observe(sec);
  }

  // each part rises softly into place the first time it comes into view. Reduced motion: it is simply there
  function reveals() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.style.setProperty('--d', n++ * .12 + 's');
        en.target.classList.add('is-in');
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.part').forEach(function (p) { p.classList.add('reveal'); io.observe(p); });
  }

  // the pictures further down are made ready in the background, one at a time while the phone is
  // idle, once the film has ended or the guest has scrolled past most of it (preparing them during
  // the film would make it stutter), so none is drawn for the first time mid-scroll
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var pics = [document.querySelector('.jh__bottom'), document.querySelector('.sd__scene'), document.querySelector('.fs__scene')].concat([].slice.call(document.querySelectorAll('.ev__scene, .mo__scene, .mo__photo img, .mo__frm, .end__scene')));
    pics.forEach(function (im) { if (im) im.loading = 'eager'; });
    pics = pics.concat(['media/jharokha-edge.webp', 'media/jharokha-top.webp', 'media/jharokha-mid.webp', 'media/paper.webp'].map(function (src) {
      var im = new Image(); im.decoding = 'async'; im.src = src; return im;
    }));
    var i = 0;
    (function next() {
      if (i >= pics.length) return;
      var im = pics[i++], go = function () { if (window.requestIdleCallback) requestIdleCallback(next, { timeout: 800 }); else setTimeout(next, 60); };
      if (im && im.decode) im.decode().then(go, go); else go();
    })();
  }

  // on a computer the mouse wheel glides (Lenis); phones keep their own touch scrolling
  var lenis = null;
  function smoothScroll() {
    if (lenis || reduce || !window.Lenis || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    // allowNestedScroll: the wheel scrolls the RSVP message box and a trackpad swipes the photos, not the page
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true, allowNestedScroll: true });
  }

  /* =====================================================================
     The song: it fades in as the doors are tapped, and a round rose button pauses it
     ===================================================================== */
  var M = C.music || {}, song = null, songOn = false, songAway = false;
  function songStart() { return Math.max(0, Number(M.startAt) || 0); }
  function songLevel() { return clamp(Number(M.volume) || .6, 0, 1); }
  function atStart() { return !song || song.currentTime >= songStart() - .5; }
  function toStart() {
    if (!song || song.readyState < 1 || atStart()) return;
    try { song.currentTime = songStart(); } catch (e) { /* tried again when the song can seek */ }
  }
  function loadSong() {
    if (!M.src || song) return;
    song = new Audio();
    // only its length until the tap: downloading the whole song (4.7 MB) beside the film would slow
    // the film down on a slow connection. Played, it streams; once the film has ended it is fetched
    // in full in a quiet moment (DV.preloadLater), so it never stalls later on
    song.preload = 'metadata';
    song.src = M.src + (songStart() ? '#t=' + songStart() : '');
    ['loadedmetadata', 'canplay', 'playing'].forEach(function (type) { song.addEventListener(type, toStart); });
    song.addEventListener('ended', function () {
      try { song.currentTime = songStart(); } catch (e) { /* ignore */ }
      if (songOn) song.play();
    });
    song.load();
  }
  // started inside the guest's tap (phones only let a tap start sound), muted until it really is at
  // music.startAt, so its opening is never heard, then faded in over music.fadeIn seconds. iPhones
  // ignore the volume, so there it comes in at full volume, still from music.startAt.
  function startSong() {
    loadSong();
    if (!song || songOn) return;
    song.muted = true;
    try { song.volume = 0; } catch (e) { /* iPhones set the volume themselves */ }
    toStart();
    var p = song.play();
    if (p && p.catch) p.catch(function () { setSong(false); });
    setSong(true);
    $('music-btn').hidden = false;
    var secs = Math.max(.1, Number(M.fadeIn) || 3), t0 = 0;
    (function fade(t) {
      if (!songOn) { song.muted = false; return; }
      if (!t0) {
        if (!atStart() || song.paused) { toStart(); requestAnimationFrame(fade); return; }
        t0 = t;
        song.muted = false;
      }
      var k = clamp((t - t0) / (secs * 1000), 0, 1);
      try { song.volume = songLevel() * k; } catch (e) { /* iPhones */ }
      if (k < 1) requestAnimationFrame(fade);
    })(performance.now());
  }
  function setSong(on) {
    songOn = on;
    var btn = $('music-btn');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Pause the music' : 'Play the music');
    btn.classList.toggle('is-playing', on);
  }
  function initSong() {
    var btn = $('music-btn');
    if (!M.src) { btn.remove(); return; }
    // (the song is asked for once the doors are on the screen: ready() in initFilm)
    btn.addEventListener('click', function () {
      if (songOn) { song.pause(); setSong(false); return; }
      try { song.volume = songLevel(); } catch (e) { /* iPhones */ }
      var p = song.play();
      if (p && p.catch) p.catch(function () { setSong(false); });
      setSong(true);
    });
    // it rests while the page is in the background
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (songOn && !song.paused) { songAway = true; song.pause(); } }
      else if (songAway) { songAway = false; if (songOn) song.play(); }
    });
  }

  function init() {
    fill(); invitation(); saveDate(); celebrations(); moments(); rsvp(); ending(); blessings(); initSong(); reveals(); initFilm();
    // every other part of the page pauses its animations while it is far off-screen (each
    // celebration page does so on its own: they are tall, and only one is on the screen at a time)
    if (DV.pauseOffscreen) DV.pauseOffscreen(document.querySelectorAll('main > section:not(.evs)'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
