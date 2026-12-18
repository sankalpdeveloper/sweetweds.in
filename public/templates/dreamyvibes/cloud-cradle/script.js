/* Cloud Cradle – tap the glowing peach bow: it unties on film, the cloud it held together drifts
   apart, and the sky opens onto a little cradle among roses and peonies. The words are written in
   the clear sky while the film is still playing, and a few tiny hearts and stars float up once.
   Then the page scrolls on to the details on peach paper (the parents-to-be's photo, the date, the
   programme and the venue), to the countdown in four little gold frames, and to the
   thank-you among teddy bears and presents on the clouds, where butterflies flutter.
   Everything the parents change is in content.js. No inline scripts: the site's security policy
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

  /* ---------- fill in the details ---------- */
  function fill() {
    document.querySelectorAll('[data-text]').forEach(function (n) {
      var v = get(n.getAttribute('data-text'));
      n.textContent = v || '';
      n.hidden = !v;
    });
    // the parents-to-be, with a smaller gold "&" between them
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['mom', 'dad'];
    var names = order.map(function (k) { return String((C.parents || {})[k] || '').trim(); }).filter(Boolean);
    var box = $('names');
    box.textContent = '';
    names.forEach(function (name, i) {
      if (i) {
        var amp = document.createElement('span');
        amp.className = 'amp';
        amp.textContent = ' & ';
        box.appendChild(amp);
      }
      box.appendChild(document.createTextNode(name));
    });
    box.hidden = !names.length;
    // the rule shows only when there is a title above it and something below it
    if (!C.title || (!C.honouring && !names.length)) document.querySelector('.fd--rule').style.display = 'none';
    if (names.length) document.title = names.join(' & ') + ' · ' + (C.title || 'Baby Shower');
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
    // the ring glows on the bow's knot (x 540, y 645 of the 1080 × 1920 picture)
    var gate = $('gate').style;
    gate.setProperty('--ring-x', px(left + W * .5));
    gate.setProperty('--ring-y', px(top + H * .336));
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

  // once the cloud has parted the page can be scrolled, while the film plays on behind
  function unlock() {
    if (free) return;
    free = true;
    root.classList.remove('is-locked');
    smoothScroll();
    // the peach fade over the foot of the film appears as soon as the guest scrolls
    addEventListener('scroll', function moved() {
      removeEventListener('scroll', moved);
      film.classList.add('is-scrolled');
    }, { passive: true });
    // preparing the pictures further down would make the film stutter, so it waits for the film to
    // end (finish), or for the guest to scroll past most of it
    addEventListener('scroll', function past() {
      if (window.scrollY < pinH * .6) return;
      removeEventListener('scroll', past);
      warmUp();
    }, { passive: true });
  }
  // the words are written while the film plays on, so when it stops they are already there
  function write() {
    unlock();
    if (written) return;
    written = true;
    details.querySelectorAll('.fd:not([hidden])').forEach(function (n, i) { n.style.setProperty('--i', i); });
    film.classList.add('is-written');
    setTimeout(floatUp, 900);   // after the words have begun, so the two don't start in the same frame
  }

  // a few tiny hearts and gold stars float up through the sky, once, and are gone (fewer on a
  // low-end phone, none for reduced motion). Each rises (the outer <i>) and sways as it turns (the
  // inner <b>): transform and opacity only.
  function floatUp() {
    if (reduce) return;
    var box = document.createElement('div'), n = DV.lite ? 6 : 11, longest = 0;
    box.className = 'film__float';
    box.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < n; k++) {
      var p = document.createElement('i'), b = document.createElement('b');
      var delay = Math.random() * 3.2, dur = 7 + Math.random() * 3;
      longest = Math.max(longest, delay + dur);
      p.style.left = (6 + (k + Math.random()) * 88 / n).toFixed(1) + '%';     // spread across the sky
      p.style.setProperty('--s', (.7 + Math.random() * .6).toFixed(2));
      p.style.setProperty('--dx', ((Math.random() - .5) * 14).toFixed(1) + 'cqw');
      p.style.animationDelay = delay.toFixed(2) + 's';
      p.style.animationDuration = dur.toFixed(2) + 's';
      b.style.setProperty('--r', (8 + Math.random() * 14).toFixed(0) + 'deg');
      b.style.animationDuration = (1.8 + Math.random() * 1.4).toFixed(2) + 's';
      if (k % 3 === 1) p.className = 'is-star';
      p.appendChild(b);
      box.appendChild(p);
    }
    stage.insertBefore(box, details);                                       // under the words
    setTimeout(function () { box.remove(); }, (longest + .5) * 1000);
  }
  function keepTime(t) {
    if (t >= num(FILM.openAt, 4.3)) unlock();
    if (t >= num(FILM.writeAt, 5)) write();
  }

  // follows the picture on screen, frame by frame (or every screen refresh where that isn't available)
  function watch(now, frame) {
    if (opened) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the bow only once it is really playing,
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
    DV.adapt(1500);
    // the picture has replaced the video: let the browser drop it
    if (!keep) setTimeout(function () { video.removeAttribute('src'); while (video.firstChild) video.removeChild(video.firstChild); video.load(); }, 1700);
  }

  function initFilm() {
    root.classList.add('is-locked');
    // Arriving (straight from a link, or from the homepage): the screen stays a plain soft blush until
    // the picture of the bow is ready, then the bow and the ring fade in together (.is-ready), so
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
    setTimeout(ready, 4000);   // a slow connection: the bow shows as it is, never later than this
    showNow = ready;
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', open);
    $('skip').addEventListener('click', function () { finish(false); });
    // the words follow the picture on screen (watch), but no frames are reported while the tab is in
    // the background: then its clock keeps time instead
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
    // a reload always starts at the bow; a link straight to a part of the page skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* =====================================================================
     2. The details: the programme and the venue's Directions button, from content.js
     ===================================================================== */
  function detailsPage() {
    var list = $('b-programme');
    (Array.isArray(C.programme) ? C.programme : []).forEach(function (row) {
      if (!row || (!row.time && !row.what)) return;
      // the time on one side of a fine gold line, what happens on the other
      var li = document.createElement('li'), t = document.createElement('span'), w = document.createElement('span');
      t.className = 't'; t.textContent = row.time || '';
      w.className = 'w'; w.textContent = row.what || '';
      li.appendChild(t); li.appendChild(w);
      list.appendChild(li);
    });
    list.hidden = !list.childNodes.length;
    var V = C.venue || {}, map = $('b-map');
    if (V.map && /^https:\/\//.test(V.map)) { map.href = V.map; map.hidden = false; }
    $('b-venue').hidden = !V.name && !V.address;
    var D = C.date || {};
    $('b-date').hidden = !D.day && !D.month;
    // the gold rule shows only with something both above and below it
    if (list.hidden && $('b-venue').hidden) document.querySelector('.b-rule').style.display = 'none';

    // the parents-to-be's photo, with their names under it
    var X = C.details || {}, img = $('b-photo-img');
    if (!X.photo) { $('b-photo').hidden = true; }
    else {
      img.src = X.photo;
      img.alt = X.photoAlt || '';
      var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['mom', 'dad'];
      var names = order.map(function (k) { return String((C.parents || {})[k] || '').trim(); }).filter(Boolean), box = $('b-photo-names');
      names.forEach(function (name, i) {
        if (i) { var amp = document.createElement('span'); amp.className = 'amp'; amp.textContent = ' & '; box.appendChild(amp); }
        box.appendChild(document.createTextNode(name));
      });
      box.hidden = !names.length;
    }
  }

  /* =====================================================================
     3. The countdown: the days, hours, minutes and seconds to the celebration in the four little gold
     frames, counted only while the page is near; the date written under them
     ===================================================================== */
  function countdown() {
    var K = C.countdown || {}, sec = $('countdown'), D = C.date || {}, at = Date.parse(D.start || ''), timer = 0;
    var cd = { d: $('cd-d'), h: $('cd-h'), m: $('cd-m'), s: $('cd-s') };
    var when = [D.weekday, [D.day, D.month, D.year].filter(Boolean).join(' ')].filter(Boolean).join(', ');
    $('ph-date').textContent = when; $('ph-date').hidden = !when;
    if (isNaN(at)) { $('ph-clock').hidden = true; }
    function two(n) { return n < 10 ? '0' + n : String(n); }
    function tick() {
      var left = Math.floor((at - Date.now()) / 1000);
      if (left <= 0) {
        // the day has come: the frames rest at 00 and the words say so
        clearInterval(timer); timer = 0;
        cd.d.textContent = cd.h.textContent = cd.m.textContent = cd.s.textContent = '00';
        $('ph-here').textContent = K.arrived || ''; $('ph-here').hidden = !K.arrived;
        return;
      }
      cd.d.textContent = two(Math.floor(left / 86400));
      cd.h.textContent = two(Math.floor(left % 86400 / 3600));
      cd.m.textContent = two(Math.floor(left % 3600 / 60));
      cd.s.textContent = two(left % 60);
    }
    if (!isNaN(at)) tick();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var near = entries[entries.length - 1].isIntersecting;
        if (near) sec.classList.add('is-in');
        if (isNaN(at)) return;
        if (near && !timer) { tick(); if (at > Date.now()) timer = setInterval(tick, 1000); }
        else if (!near && timer) { clearInterval(timer); timer = 0; }
      }, { rootMargin: '0px 0px -10% 0px' }).observe(sec);
    } else { sec.classList.add('is-in'); if (!isNaN(at)) timer = setInterval(tick, 1000); }
  }

  /* =====================================================================
     4. Thank you: the parents-to-be's names under the words, and three butterflies fluttering round
     the teddies (fewer on a low-end phone), resting while the page is far off-screen
     ===================================================================== */
  function thanks() {
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['mom', 'dad'];
    var names = order.map(function (k) { return String((C.parents || {})[k] || '').trim(); }).filter(Boolean), box = $('ty-names');
    names.forEach(function (name, i) {
      if (i) { var amp = document.createElement('span'); amp.className = 'amp'; amp.textContent = ' & '; box.appendChild(amp); }
      box.appendChild(document.createTextNode(name));
    });
    box.hidden = !names.length;

    var sec = $('thank-you'), flight = $('ty-flight');
    // path, seconds round the loop, where in the loop it starts, size, wing beat
    var B = [['bf-path-1', 19, -3, 96, .24], ['bf-path-2', 24, -11, 84, .28], ['bf-path-3', 21, -7, 74, .22]];
    if (DV.lite) B = B.slice(0, 2);
    B.forEach(function (b) {
      var f = document.createElement('div'), bob = document.createElement('div');
      f.className = 'bf'; bob.className = 'bf__bob';
      f.style.setProperty('--path', b[0]);
      f.style.setProperty('--t', b[1] + 's');
      f.style.setProperty('--d', b[2] + 's');
      f.style.setProperty('--w', b[3]);
      f.style.setProperty('--flap', b[4] + 's');
      bob.style.animationDuration = (1.6 + Math.random() * .8).toFixed(2) + 's';
      // tipped back a little, and turned slightly one way or the other, so each is seen in depth
      var tilt = document.createElement('div');
      tilt.className = 'bf__tilt';
      tilt.style.setProperty('--yaw', ((Math.random() - .5) * 40).toFixed(0) + 'deg');
      ['bf__w bf__w--l', 'bf__b', 'bf__w bf__w--r'].forEach(function (cls) {
        var i = document.createElement('i'); i.className = cls;
        if (cls !== 'bf__b') i.appendChild(document.createElement('i'));   // the wing's shadow side
        tilt.appendChild(i);
      });
      bob.appendChild(tilt);
      f.appendChild(bob);
      flight.appendChild(f);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        sec.classList.toggle('is-near', entries[entries.length - 1].isIntersecting);
      }, { rootMargin: '200px 0px' }).observe(sec);
    } else sec.classList.add('is-near');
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
    function pic(src) { var im = new Image(); im.decoding = 'async'; im.src = src; return im; }
    // in the order they come down the page
    var pics = [document.querySelector('.bd__top'), pic('media/details-mid.webp'), $('b-photo-img'), document.querySelector('.bd__bottom'),
      document.querySelector('.ph__paper'), document.querySelector('.ty__scene'), pic('media/butterfly-wing.svg'), pic('media/butterfly-wing-left.svg'), pic('media/butterfly-shade.svg'), pic('media/butterfly-shade-left.svg'), pic('media/butterfly-body.svg')];
    pics.forEach(function (im) { if (im) im.loading = 'eager'; });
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
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }

  /* =====================================================================
     The song: it fades in as the bow is tapped, and a round heart button pauses it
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
    song.preload = 'auto';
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
    // (the song is asked for once the bow is on the screen: ready() in initFilm)
    btn.addEventListener('click', function () {
      if (songOn) { song.pause(); setSong(false); return; }
      loadSong();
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

  function init() { fill(); detailsPage(); countdown(); thanks(); initSong(); reveals(); initFilm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
