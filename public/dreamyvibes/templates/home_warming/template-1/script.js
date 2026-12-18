/* Housewarming · Template 1 – tap the green door, it swings open onto a cream courtyard with
   Shri Ganesh, and the invitation is written onto the wall of the film's last frame (page 1).
   Scroll on (or tap "Details") to a cream arch between lavender flowers holding the details (page 2).
   Everything the family changes is in content.js. No inline scripts: the site's security policy
   blocks them. */
(function () {
  'use strict';

  var C = window.INVITE || {};
  var D = C.details || {};
  var DV = window.DV || { reduce: false, adapt: function () {} };
  var root = document.documentElement;
  var reduce = !!DV.reduce;

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
    return n;
  }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function f(n) { return Math.round(n * 10) / 10; }

  /* ---------- fill in the family's details ---------- */
  function fill() {
    var nodes = document.querySelectorAll('[data-text]');
    for (var i = 0; i < nodes.length; i++) {
      var v = get(nodes[i].getAttribute('data-text'));
      if (v === undefined || v === null || v === '') { nodes[i].hidden = true; continue; }
      nodes[i].textContent = String(v);
    }
    if (C.family || C.title) document.title = [String(C.family || '').replace(/[’']s$/i, '').trim(), C.title].filter(Boolean).join(' · ');
    // personal links: …/?to=The%20Das%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    if (to) { var t = $('to'); t.textContent = to; t.hidden = false; }
    // the script lines: each word's capital in a script whose capitals read clearly (style.css .ini)
    var scr = document.querySelectorAll('.fd--title, .ad--head, .ad--hosts');
    for (var k = 0; k < scr.length; k++) initials(scr[k]);
  }
  function initials(node) {
    var words = node.textContent.split(/(\s+)/);
    node.textContent = '';
    words.forEach(function (w) {
      if (/^[A-Z]/.test(w)) {
        var b = el('b', 'ini', w.charAt(0));
        node.appendChild(b);
        node.appendChild(document.createTextNode(w.slice(1)));
      } else node.appendChild(document.createTextNode(w));
    });
  }

  // page 2: the programme, and the way to the house
  function details() {
    var prog = $('programme');
    var items = Array.isArray(D.programme) ? D.programme.filter(function (p) { return p && (p.time || p.name); }) : [];
    if (!items.length) prog.hidden = true;
    items.forEach(function (p) {
      var li = el('li');
      li.appendChild(el('span', 't', p.time));
      var dot = el('span', 'd'); dot.setAttribute('aria-hidden', 'true');
      li.appendChild(dot);
      li.appendChild(el('span', 'n', p.name));
      prog.appendChild(li);
    });
    var go = $('go'), q = String(D.maps || D.address || '').trim();
    if (!q) go.hidden = true;
    else go.href = /^https?:\/\//.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }

  /* =====================================================================
     Page 1 · the opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film'), fdetails = $('words');
  var archStage = $('arch-stage'), archPin = document.querySelector('.arch__pin');
  var FILM = C.film || {};
  var opened = false;

  // a 9:16 picture: cover on phones (the sides are cropped around fx), whole on wider screens
  function place(box, frame, fx) {
    var vw = frame.clientWidth, vh = frame.clientHeight, W, H, left, top;
    if (vw / vh < .625) {
      W = Math.max(vw, vh * 9 / 16); H = W * 16 / 9;
      left = W > vw ? clamp(vw / 2 - fx * W, vw - W, 0) : (vw - W) / 2;
      top = (vh - H) / 2;
    } else {
      H = vh; W = H * 9 / 16; left = (vw - W) / 2; top = 0;
    }
    box.style.width = f(W) + 'px'; box.style.height = f(H) + 'px';
    box.style.left = f(left) + 'px'; box.style.top = f(top) + 'px';
    box.style.translate = 'none';
    return { W: W, H: H, left: left, top: top };
  }
  function layout() {
    var r = place(stage, pin, typeof FILM.focusX === 'number' ? FILM.focusX : .5);
    place(archStage, archPin, .5);
    // the ring sits on the brass knocker (48.2% across, 38.2% down the picture)
    var gate = $('gate');
    gate.style.setProperty('--knock-x', f(r.left + r.W * .482) + 'px');
    gate.style.setProperty('--knock-y', f(r.top + r.H * .382) + 'px');
    gate.style.setProperty('--knock-size', f(clamp(r.W * .19, 70, 120)) + 'px');
    // the "Details" cue sits on the floor just under the thali (its tray ends 93.6% down the
    // picture), never over it, and always fully on screen
    var next = $('next'), vh = pin.clientHeight, nh = next.offsetHeight || 34;
    next.style.top = f(Math.min(r.top + r.H * .944, vh - nh - 6)) + 'px';
    next.style.bottom = 'auto';
  }

  function open() {
    if (opened) return;
    playMusic();                  // inside the guest's tap: phones only allow sound a tap starts
    if (reduce || !video.canPlayType) { finish(false, true); return; }
    film.classList.add('is-playing');
    video.muted = true;
    var started = video.play();
    if (started && started.catch) started.catch(function () { finish(); });
    if (!watching) { watching = true; nextFrame(); }
    setTimeout(function () { if (!opened) film.classList.add('can-skip'); }, 1400);
  }

  // page 1 is written onto the wall while the film is still slowing to rest, so when it stops the
  // words are already settling into place; from then on the guest can scroll down to page 2
  var written = false;
  function write() {
    if (written) return;
    written = true;
    var parts = fdetails.querySelectorAll('.fd--blessing, .fd--to:not([hidden]), .fd--family, .fd--title, .fd--rule, .fd--line');
    for (var i = 0; i < parts.length; i++) parts[i].style.setProperty('--i', i);
    film.classList.add('is-written');
    root.classList.remove('is-locked');
    smoothScroll();
  }

  /* ---------- smooth scrolling ----------
     On a computer the mouse wheel glides (Lenis) instead of jumping a step at a time; phones keep
     their own touch scrolling. Started once the door has opened (the page is locked before). */
  var lenis = null;
  function smoothScroll() {
    if (lenis || reduce || !window.Lenis) return;
    if (!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }
  function scrollToDetails(instant) {
    var arch = document.querySelector('.arch');
    if (lenis && !instant) lenis.scrollTo(arch, { duration: 1.6 });
    else arch.scrollIntoView({ behavior: instant || reduce ? 'auto' : 'smooth' });
  }

  // follows the film frame by frame (or every screen refresh where that isn't available)
  var watching = false, rolling = false;
  function watch(now, frame) {
    if (opened) { watching = false; return; }
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the closed door only once it is really playing,
    // never on a blank or mid-load frame, so the start is seamless
    if (!rolling && !video.paused && !video.seeking && video.readyState >= 2 && t > 0) {
      rolling = true; film.classList.add('is-rolling');
    }
    var end = video.duration || 7.6;
    var at = typeof FILM.writeAt === 'number' ? FILM.writeAt : 1.3;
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
    DV.adapt(1500);
    // the picture has replaced the video: let the browser drop it
    if (!keep) setTimeout(function () { video.removeAttribute('src'); while (video.firstChild) video.removeChild(video.firstChild); video.load(); }, instant ? 100 : 1500);
  }

  /* ---------- the song (optional) ----------
     Loaded with the page so it is ready the moment the door is tapped; started inside that tap,
     faded in from silence, and looped. (media/music-sahiba.mp3 also has the fade-in in the file
     itself, because iPhones ignore volume changes made by a page.) */
  var M = C.music || {}, song = null, songOn = false, songAway = false;
  function songStart() { return Math.max(0, Number(M.startAt) || 0); }
  function loadMusic() {
    if (!M.src || song) return;
    song = new Audio();
    song.preload = 'auto';
    song.loop = true;
    song.src = M.src + (songStart() ? '#t=' + songStart() : '');
    song.load();
  }
  function playMusic() {
    loadMusic();
    if (!song || songOn) return;
    songOn = true;
    var target = clamp(Number(M.volume) || .6, 0, 1), secs = Math.max(.1, Number(M.fadeIn) || 2.5), t0 = 0;
    try { if (songStart() && song.currentTime < songStart()) song.currentTime = songStart(); } catch (e) { /* not loaded yet: #t= does it */ }
    try { song.volume = 0; } catch (e) { /* iPhones */ }
    var p = song.play();
    if (p && p.catch) p.catch(function () { songOn = false; });
    musicButton(target);
    (function fade(t) {
      if (!t0) t0 = t;
      var k = clamp((t - t0) / (secs * 1000), 0, 1);
      try { song.volume = target * k; } catch (e) { /* iPhones ignore volume */ }
      if (k < 1) requestAnimationFrame(fade);
    })(performance.now());
  }

  // the small round bell: pauses the song or plays it again; the song also rests while the page
  // is in the background
  var musicReady = false;
  function musicButton(level) {
    var btn = $('music-btn');
    if (!btn || musicReady) return;
    musicReady = true;
    btn.hidden = false;
    var on = true;
    function set(v) {
      on = v;
      btn.setAttribute('aria-pressed', v ? 'true' : 'false');
      btn.setAttribute('aria-label', v ? 'Pause the music' : 'Play the music');
      btn.classList.toggle('is-off', !v);
    }
    btn.addEventListener('click', function () {
      if (on) { song.pause(); set(false); }
      else { try { song.volume = level; } catch (e) { /* iPhones */ } var p = song.play(); if (p && p.catch) p.catch(function () { set(false); }); set(true); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (on && !song.paused) { songAway = true; song.pause(); } }
      else if (songAway) { songAway = false; if (on) song.play(); }
    });
  }

  function initFilm() {
    root.classList.add('is-locked');
    loadMusic();
    // a link straight to the details has no door to tap: the song starts with the guest's first tap
    document.addEventListener('pointerdown', function first() {
      if (opened) playMusic();
      if (songOn) document.removeEventListener('pointerdown', first);
    });
    // decode the last frame now, so it is ready the moment it is needed
    var last = $('still-last');
    if (last.decode) last.decode().catch(function () { /* shown when it loads */ });
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', open);
    $('skip').addEventListener('click', function () { finish(); });
    video.addEventListener('ended', function () { finish(true); });
    video.addEventListener('error', function () { if (film.classList.contains('is-playing')) finish(); }, true);
    // "Details": glide down to page 2 without adding #details to the address
    $('next').addEventListener('click', function (e) {
      e.preventDefault();
      scrollToDetails();
    });
    // a link straight to the details skips the door
    if (location.hash === '#details') {
      finish(false, true);
      setTimeout(function () { scrollToDetails(true); }, 60);
    }
  }

  /* =====================================================================
     Page 2 · written in the first time it comes into view
     ===================================================================== */
  function initArch() {
    var arch = document.querySelector('.arch');
    var parts = arch.querySelectorAll('.ad:not([hidden])');
    for (var i = 0; i < parts.length; i++) parts[i].style.setProperty('--i', i);
    if (reduce || !('IntersectionObserver' in window)) { arch.classList.add('is-in'); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { arch.classList.add('is-in'); io.disconnect(); }
    }, { threshold: .35 });
    io.observe(arch);
  }

  // the "Details" cue fades away once the guest is on the way down, and back at the top
  var away = false, ticking = false;
  function onScroll() {
    ticking = false;
    var now = (window.scrollY || 0) > innerHeight * .12;
    if (now !== away) { away = now; film.classList.toggle('is-away', now); }
  }

  function init() {
    fill();
    details();
    initFilm();
    initArch();
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
