/* Srinivasa Kalyanam – tap the temple doors, they open on Sri Venkateswara and Padmavathi Thayar,
   and the couple's names, with their parents' names, are written on the film's last frame. The page
   then scrolls on, past a golden lotus divider, into a burgundy silk hall (the blessing, the
   invitation and the families), save the date with its countdown on hanging plaques, the
   introduction to the celebrations in a temple doorway, each event on a silk banner, and the
   venue, the photographs in a golden arch, the RSVP, and the thank you in the
   canopy of the wedding hall.
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them. */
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
  function f(n) { return Math.round(n * 10) / 10; }

  function put(id, text) { $(id).textContent = text || ''; $(id).hidden = !text; }

  /* ---------- fill in the couple's details ---------- */
  var NAMES = ['', ''], ORDER = ['groom', 'bride'], GUEST = '';
  function fill() {
    var nodes = document.querySelectorAll('[data-text]');
    for (var i = 0; i < nodes.length; i++) {
      var v = get(nodes[i].getAttribute('data-text'));
      if (v === undefined || v === null || v === '') { nodes[i].hidden = true; continue; }
      nodes[i].textContent = String(v);
    }
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
    var couple = C.couple || {};
    var a = String(couple[order[0]] || ''), b = String(couple[order[1]] || '');
    NAMES = [a, b]; ORDER = order;
    // each name with its parents' names under it
    ['a', 'b'].forEach(function (k, i) {
      var who = (C.families || {})[order[i]] || {};
      put('name-' + k, NAMES[i]);
      put('rel-' + k, who.parents && who.relation ? 'Beloved ' + who.relation + ' of' : '');
      put('parents-' + k, who.parents);
    });
    if (a && b) document.title = a + ' & ' + b + (C.dateLong ? ' · ' + C.dateLong.replace(/^\w+,\s*/, '') : '');

    // personal links: …/?to=The%20Reddy%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    if (to) { $('to').textContent = 'Dear ' + to + ','; $('to').hidden = false; GUEST = to; }
  }

  /* =====================================================================
     The opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film'), details = $('details');
  var opened = false, broken = false;   // broken: the film could not be loaded
  var FILM = C.film || {};

  // the picture: cover on phones (the sides are cropped around focusX), whole on wide screens
  function layout() {
    var vw = pin.clientWidth, vh = pin.clientHeight, W, H, left, top;
    if (vw / vh < .75) {
      W = Math.max(vw, vh * 9 / 16); H = W * 16 / 9;
      var fx = typeof FILM.focusX === 'number' ? FILM.focusX : .5;
      left = W > vw ? clamp(vw / 2 - fx * W, vw - W, 0) : 0;
      top = (vh - H) * .5;
    } else {
      H = vh; W = H * 9 / 16; left = (vw - W) / 2; top = 0;
    }
    stage.style.width = f(W) + 'px'; stage.style.height = f(H) + 'px';
    stage.style.left = f(left) + 'px'; stage.style.top = f(top) + 'px';
    stage.style.translate = 'none';
    // the ring sits round the pair of door knockers (50% across, 63.7% down the first frame)
    var gate = $('gate');
    gate.style.setProperty('--knock-x', f(left + W * .5) + 'px');
    gate.style.setProperty('--knock-y', f(top + H * .637) + 'px');
    gate.style.setProperty('--knock-size', f(clamp(W * .2, 70, 130)) + 'px');
  }

  function open() {
    if (opened || film.classList.contains('is-playing')) return;
    startMusic();                 // started inside the guest's tap: phones only allow sound a tap starts
    if (reduce || broken || !video.canPlayType) { finish(false); return; }
    film.classList.add('is-playing');
    video.muted = true;           // the film itself is silent
    var started = video.play();
    if (started && started.catch) started.catch(function () { finish(false); });
    nextFrame();
    setTimeout(function () { if (!opened) film.classList.add('can-skip'); }, 1200);
  }

  // once the doors are fully open the page can be scrolled, while the film plays on behind
  var free = false;
  function unlock() {
    if (free) return;
    free = true;
    film.classList.add('is-free');
    root.classList.remove('is-locked');
    smoothScroll();
    // preparing the pictures further down would make the film stutter, so it waits for the film to
    // end (finish), or for the guest to scroll past most of it
    addEventListener('scroll', function past() {
      if (window.scrollY < pin.clientHeight * .6) return;
      removeEventListener('scroll', past);
      warmUp();
    }, { passive: true });
  }
  // a moment later the names are written in, as the camera moves on towards its place
  var written = false;
  function write() {
    unlock();
    if (written) return;
    written = true;
    var parts = details.querySelectorAll('.fd:not([hidden])');
    for (var i = 0; i < parts.length; i++) parts[i].style.setProperty('--i', i);
    film.classList.add('is-written');
  }
  function seconds(v, normal) { return typeof v === 'number' ? v : normal; }
  function keepTime(t) {
    if (t >= seconds(FILM.openAt, 4.9)) unlock();
    if (t >= seconds(FILM.writeAt, 5.9)) write();
  }

  // follows the film frame by frame (or every screen refresh where that isn't available)
  var rolling = false;
  function watch(now, frame) {
    if (opened) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the doors only once it is really playing,
    // never on a blank frame while it is still loading
    if (!rolling && !video.paused && video.readyState >= 2) { rolling = true; film.classList.add('is-rolling'); }
    keepTime(t);
    if (video.ended) { finish(true); return; }
    nextFrame();
  }
  function nextFrame() {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
    else requestAnimationFrame(function () { watch(); });
  }

  // played to the end (keep = true): the video simply stays paused on its last frame, nothing is
  // swapped and nothing blinks. Skipped, or the video can't play: the last frame as a picture.
  function finish(keep) {
    if (opened) return;
    opened = true;
    film.classList.remove('can-skip');
    try { video.pause(); } catch (e) { /* ignore */ }
    if (!keep) film.classList.add('is-fallback');
    write();
    film.classList.add('is-open');
    showTilak();                  // opened by a link, with no tap: the song waits for a tap on the tilak
    warmUp();
    DV.adapt(1500);
    // the picture has replaced the video: let the browser drop it
    if (!keep) setTimeout(function () { video.removeAttribute('src'); while (video.firstChild) video.removeChild(video.firstChild); video.load(); }, 1700);
  }

  function initFilm() {
    root.classList.add('is-locked');
    loadMusic();
    // decode the last frame now, so it is ready if the film is skipped
    var last = $('still-last');
    if (last.decode) last.decode().catch(function () { /* shown when it loads */ });
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', open);
    $('skip').addEventListener('click', function () { finish(false); });
    // the names follow the picture on screen (watch), but no frames are reported while the film is
    // scrolled out of sight: then its clock keeps time instead
    video.addEventListener('timeupdate', function () {
      if (!opened && film.classList.contains('is-playing') && window.scrollY >= pin.clientHeight) keepTime(video.currentTime);
    });
    // no new frame arrives after the last one, so watch() alone could miss the end
    video.addEventListener('ended', function () { finish(true); });
    // a film that can't be loaded: the last <source> reports it, or the video itself does mid-play.
    // It often fails before the tap, so it is remembered: the tap then opens the last frame's picture
    function failed() { broken = true; if (film.classList.contains('is-playing')) finish(false); }
    video.addEventListener('error', failed);
    var sources = video.querySelectorAll('source');
    if (sources.length) sources[sources.length - 1].addEventListener('error', failed);
    // a reload always starts at the doors (a phone would otherwise return to the hall while the page
    // is still locked); a link straight to a part of the page (#save-the-date) skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    // a guest's own link to change a reply (?reply=…) opens on the RSVP
    if (!target && /[?&]reply=/.test(location.search)) target = $('rsvp');
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* ---------- the song (optional) and its button, the tilak ---------- */
  var MUSIC = C.music || {}, LEVEL = clamp(seconds(MUSIC.volume, .6), 0, 1);
  var song = null, started = false, away = false, fading = 0;
  function loadMusic() {
    if (!MUSIC.src) return;
    var at = Math.max(0, seconds(MUSIC.startAt, 0));
    song = new Audio();
    song.loop = true;
    song.preload = DV.preloadLater ? 'metadata' : 'auto';   // the film comes first, then the song
    song.src = MUSIC.src + (at ? '#t=' + at : '');
    if (DV.preloadLater) DV.preloadLater(song);
    // the tilak follows what the song really does (a phone call, say, can pause it)
    ['playing', 'pause', 'ended', 'error'].forEach(function (k) { song.addEventListener(k, paintTilak); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (!song.paused) { away = true; song.pause(); } }
      else if (away) { away = false; playSong(.6); }
    });
  }
  // plays, rising to its level over `secs` seconds (iPhones ignore the volume: see content.js)
  function playSong(secs) {
    var from = performance.now(), mine = ++fading;
    started = true;
    function level(v) { try { song.volume = v; } catch (e) { /* iPhones */ } }
    level(secs > 0 ? 0 : LEVEL);
    var p = song.play();
    if (p && p.catch) p.catch(paintTilak);
    if (secs > 0) requestAnimationFrame(function rise(now) {
      if (mine !== fading || song.paused) return;
      var k = clamp((now - from) / (secs * 1000), 0, 1);
      level(LEVEL * k);
      if (k < 1) requestAnimationFrame(rise);
    });
  }
  function startMusic() {
    if (!song) return;
    showTilak();
    playSong(seconds(MUSIC.fadeIn, 0));
  }
  function showTilak() { if (song) { $('music-btn').hidden = false; paintTilak(); } }
  function paintTilak() {
    var on = !song.paused && !song.error, btn = $('music-btn');
    btn.classList.toggle('is-playing', on);
    btn.setAttribute('aria-label', on ? 'Pause the music' : 'Play the music');
  }
  function tilak() {
    $('music-btn').addEventListener('click', function () {
      if (!song) return;
      if (!song.paused) { song.pause(); return; }
      playSong(started ? .6 : seconds(MUSIC.fadeIn, 0));
    });
    // its colour rises with the scroll: empty at the top of the page, full at the very end
    var up = $('tilak-rise').style, down = $('tilak-fill').style, room = 0, due = false, last = -1;
    function measure() { room = document.documentElement.scrollHeight - innerHeight; ask(); }
    function fill() {
      due = false;
      var p = room > 0 ? clamp(window.scrollY / room, 0, 1) : 0;
      if (p > .995) p = 1;
      if (p === last) return;
      last = p;
      var y = ((1 - p) * 100).toFixed(2);
      up.transform = 'translate3d(0,' + y + '%,0)';
      down.transform = 'translate3d(0,-' + y + '%,0)';
    }
    function ask() { if (!due) { due = true; requestAnimationFrame(fill); } }
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', measure);
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
    measure();
  }

  /* =====================================================================
     The burgundy hall (the blessing, the invitation and the families), then save the date
     ===================================================================== */
  function hall() {
    $('blessings').hidden = !C.blessing && !C.invitation && $('to').hidden;
    var box = $('hall-families'), fam = C.families || {};
    function line(tag, cls, text) { if (text) box.appendChild(el(tag, cls, text)); }
    ORDER.forEach(function (key, i) {
      var who = fam[key];
      if (!who || !who.parents) return;
      if (box.childNodes.length) line('p', 'h-weds', 'Weds');
      line('h2', 'h-name', who.name || NAMES[i]);
      line('p', 'h-rel', who.relation ? 'Beloved ' + who.relation + ' of' : '');
      line('p', 'h-parents', who.parents);
      line('p', 'h-place', who.place);
    });
    box.hidden = !box.childNodes.length;
    // the rule shows only between two parts that are both shown
    if ($('blessings').hidden || box.hidden) $('hall-rule').style.display = 'none';
  }

  // the arch and the plaques are pictures, so the page needs both the date and the time it counts to
  function saveTheDate() {
    if (!C.dateLong || isNaN(Date.parse(C.weddingStart))) { $('save-the-date').hidden = true; return; }
    var parts = String(C.dateLong).split(/,\s*/);
    put('std-day', parts.length > 1 ? parts.shift() : '');
    put('std-date', parts.join(', '));
    countdown();
  }

  function celebrations() {
    var F = C.celebrations || {};
    $('celebrations').hidden = !F.heading && !F.text;
  }

  /* ---------- the events: one silk banner each, the two banners taking turns ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  // "9:00 PM" from the wall-clock time written in an ISO date ("…T21:00:00+05:30")
  function timeOf(iso) {
    var m = /T(\d{2}):(\d{2})/.exec(iso || '');
    return m ? (+m[1] % 12 || 12) + ':' + m[2] + (+m[1] < 12 ? ' AM' : ' PM') : '';
  }
  // in the order they happen; ones without a start time keep their place at the end
  function eventsInOrder() {
    return (Array.isArray(C.events) ? C.events : []).filter(function (e) { return e && e.name; })
      .map(function (e, i) { var t = Date.parse(e.start); return { e: e, i: i, t: isNaN(t) ? Infinity : t }; })
      .sort(function (a, b) { return a.t === b.t ? a.i - b.i : a.t - b.t; })
      .map(function (x) { return x.e; });
  }
  function ceremonies() {
    var box = $('ceremonies'), evs = eventsInOrder();
    if (!evs.length) { box.hidden = true; return; }
    evs.forEach(function (e, n) {
      var art = el('article', 'ev'), words = el('div', 'ev__in part');
      var silk = el('img', 'ev__silk');
      silk.src = 'media/silk-' + (n % 2 ? 'b' : 'a') + '.webp'; silk.alt = ''; silk.decoding = 'async'; silk.loading = 'lazy';
      art.appendChild(silk);

      // its own small picture (the thamboolam, the veena…) above the name
      if (e.vignette) {
        var pic = el('img', 'ev__art');
        pic.src = e.vignette; pic.alt = ''; pic.decoding = 'async'; pic.loading = 'lazy';
        words.appendChild(pic);
      }
      function line(tag, cls, text) { if (text) words.appendChild(el(tag, cls, text)); }
      // a name with one long word is written a little smaller, so it never reaches the borders
      var long = Math.max.apply(null, e.name.split(/\s+/).map(function (w) { return w.length; })) > 11;
      line('h3', 'ev__name' + (long ? ' ev__name--long' : ''), e.name);
      line('p', 'ev__tag', e.tagline);
      var year = (/^(\d{4})-/.exec(e.start || '') || [])[1], date = e.date || '';
      if (date && year && !/\d{4}/.test(date)) date += ' ' + year;
      var from = e.time || timeOf(e.start), to = e.endTime || timeOf(e.end);
      if (e.day || date || from || e.venue) {
        var rule = $('hall-rule').cloneNode(true);
        rule.removeAttribute('id'); rule.removeAttribute('style'); rule.setAttribute('class', 'ev__rule');
        words.appendChild(rule);
      }
      line('p', 'ev__day', e.day);
      line('p', 'ev__date', date);
      line('p', 'ev__time', from && to ? from + ' – ' + to : from);
      line('p', 'ev__where', e.venue);
      art.appendChild(words);
      box.appendChild(art);
    });
  }

  /* ---------- the venue, and the way there ---------- */
  function venue() {
    var V = C.venue || {};
    $('venue').hidden = !V.name && !V.address;
    $('venue-go').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(V.mapsQuery || V.address || V.name || '');
  }

  /* ---------- the photographs: one at a time in the golden arch ---------- */
  function album() {
    var pics = (Array.isArray(C.gallery) ? C.gallery : []).filter(function (g) { return g && g.photo; }), n = pics.length;
    if (!n) { $('photos').hidden = true; return; }
    var win = $('album-win'), at = 0, dots = [], awake = false;

    // every photograph, one on top of the other; the one on show has the class is-on
    var imgs = pics.map(function (g) {
      var im = el('img', 'album__img');
      im.decoding = 'async'; im.draggable = false; im.alt = g.alt || '';
      if (g.focus) im.style.objectPosition = g.focus;
      im.setAttribute('data-src', g.photo);   // loaded later: see wake()
      win.appendChild(im);
      return im;
    });
    function load(im) { if (!im.getAttribute('src')) im.src = im.getAttribute('data-src'); }

    // no photograph is loaded until the album is about two screens away, so they never slow down the
    // first pages. Then the one on show comes first, and the others one at a time
    function wake() {
      if (awake) return;
      awake = true;
      load(imgs[at]);
      var i = 0;
      (function next() {
        if (i >= n) return;
        var im = imgs[i++], go = function () { setTimeout(next, 60); };
        load(im);
        if (im.decode) im.decode().then(go, go); else go();
      })();
    }

    function show(i) {
      at = (i + n) % n;
      if (awake) load(imgs[at]);
      imgs.forEach(function (im, k) { im.classList.toggle('is-on', k === at); im.setAttribute('aria-hidden', k === at ? 'false' : 'true'); });
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === at); d.setAttribute('aria-current', k === at ? 'true' : 'false'); });
      $('album-cap').textContent = pics[at].caption || '';
    }

    if (!pics.some(function (g) { return g.caption; })) $('album-cap').hidden = true;
    pics.forEach(function (g, i) {
      var d = el('button', 'album__dot');
      d.type = 'button'; d.setAttribute('aria-label', 'Photograph ' + (i + 1));
      d.addEventListener('click', function () { show(i); });
      $('album-dots').appendChild(d); dots.push(d);
    });
    show(0);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); wake(); }
      }, { rootMargin: '200% 0px' });
      io.observe(win);
    } else wake();
    if (n < 2) { $('album-bar').hidden = true; return; }

    $('album-prev').addEventListener('click', function () { show(at - 1); });
    $('album-next').addEventListener('click', function () { show(at + 1); });
    $('album').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      show(at + (e.key === 'ArrowLeft' ? -1 : 1));
    });
    // a sideways swipe on the photograph; up and down still scroll the page
    var sx = null, sy = 0;
    win.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    win.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
    });
    win.addEventListener('pointercancel', function () { sx = null; });
  }

  /* ---------- the RSVP ---------- */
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
  function joinAnd(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : (a[0] || ''); }

  function rsvp() {
    var R = C.rsvp;
    if (!R || !window.DreamyRSVP) { $('rsvp').hidden = true; return; }
    var form = $('rsvp-form'), formWrap = $('rsvp-form-wrap'), sending = $('rsvp-sending'), done = $('rsvp-done');
    var err = $('rsvp-error'), nameIn = form.elements.name, guestsIn = form.elements.guests;
    var evs = eventsInOrder().filter(function (e) { return e.key; });

    // how many guests
    var max = clamp(Number(R.maxGuests) || 6, 1, 20), steps = form.querySelectorAll('.stepper__btn');
    function setGuests(n) {
      n = clamp(Math.floor(Number(n)) || 1, 1, max);
      guestsIn.value = n; $('guests-val').textContent = n;
      steps[0].disabled = n <= 1; steps[1].disabled = n >= max;
    }
    steps.forEach(function (b) { b.addEventListener('click', function () { setGuests(+guestsIn.value + +b.getAttribute('data-step')); }); });
    setGuests(1);

    // which events
    var chips = $('chips');
    evs.forEach(function (e) {
      var l = el('label', 'chip'), inp = el('input', '');
      inp.type = 'checkbox'; inp.name = 'events'; inp.value = e.key; inp.checked = true;
      l.appendChild(inp); l.appendChild(el('span', '', e.name));
      chips.appendChild(l);
    });
    if (evs.length <= 1) chips.parentNode.hidden = true;

    // the guests and events are asked only of those who are coming
    function sync() { $('form-yes').hidden = form.elements.attending.value !== 'yes'; }
    form.querySelectorAll('input[name="attending"]').forEach(function (r) { r.addEventListener('change', sync); });
    sync();
    if (GUEST) nameIn.value = GUEST;
    function problem(text) { err.textContent = text; }
    form.addEventListener('input', function () { problem(''); nameIn.removeAttribute('aria-invalid'); });

    var api = window.DreamyRSVP.create({
      endpoint: R.endpoint, siteKey: R.turnstileSiteKey, mount: $('rsvp-turnstile'),
      storeKey: 'srinivasa-kalyanam:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '')
    });
    form.addEventListener('focusin', function () { api.prepare().catch(function () { /* asked again on sending */ }); }, { once: true });

    function show(pane) { [formWrap, sending, done].forEach(function (p) { p.hidden = p !== pane; }); }

    // shown only after the reply has really been saved
    function showDone(data, live) {
      var picked = evs.filter(function (e) { return (data.events || []).indexOf(e.key) !== -1; }).map(function (e) { return e.name; });
      $('rsvp-thanks').textContent = 'Thank you, ' + String(data.name || '').trim();
      $('rsvp-note').textContent = data.attending === 'yes'
        ? 'Thank you for confirming your presence' + (picked.length && evs.length > 1 ? ' at the ' + joinAnd(picked) : '') + (data.guests > 1 ? ', for ' + data.guests + ' guests in all' : '') + '. We look forward to celebrating this beautiful occasion with you.'
        : 'Thank you for letting us know. We will miss you, and your blessings will be with us on the day.';
      $('rsvp-copy').hidden = !api.editLink();
      show(done);
      if (live) { done.focus({ preventScroll: true }); $('rsvp').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); }
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      problem('');
      var fd = new FormData(form), btn = $('rsvp-send');
      var data = {
        name: String(fd.get('name') || '').trim(),
        attending: fd.get('attending'),
        guests: Number(fd.get('guests')) || 1,
        events: evs.length === 1 ? [evs[0].key] : fd.getAll('events'),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) { problem('Please write your name.'); nameIn.setAttribute('aria-invalid', 'true'); nameIn.focus(); return; }
      if (data.attending === 'yes' && evs.length && !data.events.length) { problem('Please choose at least one event you will join.'); return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      btn.disabled = true;
      show(sending);
      api.send(data, { couple: NAMES.join(' & '), submittedAt: new Date().toISOString() }).then(function () {
        btn.disabled = false;
        showDone(data, true);
      }, function (e) {
        btn.disabled = false;
        show(formWrap);
        problem((e && e.userMessage) || 'We could not send your reply just now. Please try again in a moment.');
      });
    });

    $('rsvp-edit').addEventListener('click', function () { show(formWrap); nameIn.focus({ preventScroll: true }); $('rsvp').scrollIntoView({ block: 'start' }); });
    $('rsvp-copy').addEventListener('click', function () {
      var link = api.editLink();
      if (link) copy(link, 'Link copied. Open it on any phone to change your reply.');
    });

    // a reply already sent from this phone, or opened from the guest's own link
    function restore(saved) {
      if (!saved || !saved.name) return;
      nameIn.value = saved.name;
      form.elements.attending.value = saved.attending === 'no' ? 'no' : 'yes';
      setGuests(saved.guests || 1);
      var picked = saved.events || [];
      form.querySelectorAll('input[name="events"]').forEach(function (b) { b.checked = !picked.length || picked.indexOf(b.value) !== -1; });
      form.elements.message.value = saved.message || '';
      sync();
      showDone(saved, false);
    }
    restore((api.saved() || {}).data);
    api.fromLink().then(function (s) { if (s) restore(s.data); }).catch(function () { /* an old or mistyped link: the form is simply empty */ });
  }

  /* ---------- the thank you: one name above the other, the & between them ---------- */
  function thanks() {
    var box = $('thanks-names');
    NAMES.filter(Boolean).forEach(function (n, i) {
      if (i) box.appendChild(el('em', '', '&'));
      box.appendChild(el('span', '', n));
    });
    box.hidden = !box.childNodes.length;
  }

  // once the doors are open, every picture further down is made ready in the background, one at a
  // time, before the guest scrolls to it: so none of them holds up the scrolling or appears late.
  // Until then they are loading="lazy", so on a slow connection the first picture and the film come first
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var pics = document.querySelectorAll('.divider img, .hall__art, .std__art, .cd__art, .fest__art, .ev__silk, .ev__art, .album__arch, .album__frame, .thanks__art'), i = 0;
    (function next() {
      if (i >= pics.length) return;
      var im = pics[i++], go = function () { setTimeout(next, 60); };
      im.loading = 'eager';
      if (im.decode) im.decode().then(go, go); else go();
    })();
  }

  function countdown() {
    var target = Date.parse(C.weddingStart), box = $('cd'), nums = {};
    ['d', 'h', 'm', 's'].forEach(function (k) { nums[k] = box.querySelector('[data-cd="' + k + '"]'); });
    (function tick() {
      var left = Math.max(0, target - Date.now());
      var v = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
      for (var k in v) nums[k].textContent = String(v[k]).padStart(2, '0');
      nums.d.classList.toggle('cd__num--long', v.d > 99);
      if (left) { setTimeout(tick, 1000 - (Date.now() % 1000)); return; }
      // the day has come: the numbers rest at 00 and the line above them says so
      put('cd-done', (C.saveTheDate || {}).done);
      $('std-line').hidden = true;
    })();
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

  // on a computer the mouse wheel glides (Lenis); phones keep their own touch scrolling. Started
  // once the names are written (the page is locked before)
  var lenis = null;
  function smoothScroll() {
    if (lenis || reduce || !window.Lenis || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }

  /* ---------- go ---------- */
  function init() { fill(); hall(); saveTheDate(); celebrations(); ceremonies(); venue(); album(); rsvp(); thanks(); tilak(); reveals(); initFilm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
