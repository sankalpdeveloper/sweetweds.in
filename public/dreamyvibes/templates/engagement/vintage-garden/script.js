/* Vintage Garden (engagement) – tap, the carved garden doors open onto the rose terrace, the
   couple dance, and the film (10 s) stops on its last frame, the two of them under the rose arch.
   From 0:07 the names (each with their family) are written into the sky above them while the
   film plays on, as in Ring Box. Then the page scrolls on: the invitation under the Mughal arch,
   and the date under a gold locket cover, scratched away by the guest (Ring Box's).
   Everything the couple changes is in content.js. No inline scripts: the site's security
   policy blocks them. */
(function () {
  'use strict';

  var C = window.INVITE || {};
  var DV = window.DV || { mid: false, reduce: !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) };
  var root = document.documentElement;
  var film = document.querySelector('.film'), video = document.getElementById('film');
  var NAMES_AT = 7;     // seconds into the film when the names start writing: the view has left the
                        // doors behind and the sky above the dancing couple is clear
  var opened = false, done = false, rolling = false, written = false;

  // the page starts at the film, and stays there until the names are being written
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  root.classList.add('is-locked');

  // the doors fade in only once their picture is fully drawn, so they never show half-loaded.
  // A picture that fails still lets the page show.
  (function ready() {
    var first = film.querySelector('.film__still--first'), shown = false;
    function show() {
      if (shown) return;
      shown = true;
      requestAnimationFrame(function () { film.classList.add('is-ready'); });
      // only now is the film asked for (preload="none" in index.html), so on a slow connection it
      // never holds up the first picture; a tap before this starts it anyway
      if (!opened && video.paused && video.readyState === 0) {
        try { video.preload = 'auto'; video.load(); } catch (e) { /* plays on the tap anyway */ }
      }
    }
    if (!first) { show(); return; }
    if (first.complete) {
      if (first.decode && first.naturalWidth) first.decode().then(show, show); else show();
      return;
    }
    first.addEventListener('load', function () {
      if (first.decode) first.decode().then(show, show); else show();
    });
    first.addEventListener('error', show);
    setTimeout(show, 2500);
  })();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = String(text);
    return n;
  }

  /* ---------- the names and families, from content.js ----------
     each name with "Daughter of" / "Son of" and the parents under it, "&" between the two;
     k is the class the lines get (fd: in the film's sky, ic: under the arch after it) */
  function couple(box, k) {
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['bride', 'groom'];
    var names = C.couple || {}, fam = C.families || {}, shown = [];
    order.forEach(function (key) {
      var name = String(names[key] || '').trim();
      if (!name) return;
      if (shown.length) box.appendChild(el('p', k + ' ' + k + '--amp', '&'));
      shown.push(name);
      box.appendChild(el('p', k + ' ' + k + '--name', name));
      var f = fam[key] || {};
      if (!f.parents) return;
      if (f.relation) box.appendChild(el('p', k + ' ' + k + '--rel', f.relation));
      // the parents in two parts, broken after the "&" (in the film always; under the arch only
      // when they don't fit on one line)
      var p = el('p', k + ' ' + k + '--parents'), parts = String(f.parents).split(/\s+&\s+/);
      parts.forEach(function (part, i) {
        if (i) p.appendChild(document.createTextNode(' '));
        p.appendChild(el('span', null, part + (i < parts.length - 1 ? ' &' : '')));
      });
      box.appendChild(p);
    });
    // each line appears a moment after the one above it
    var lines = box.querySelectorAll('.' + k);
    for (var i = 0; i < lines.length; i++) lines[i].style.setProperty('--i', i);
    return shown;
  }
  function details() {
    var shown = couple(document.getElementById('details'), 'fd');
    if (shown.length) document.title = shown.join(' & ') + ' · Engagement';
  }

  /* ---------- the invitation under the Mughal arch, after the film ---------- */
  function card() {
    var box = document.getElementById('card'), inv = C.invite || {};
    if (inv.heading) box.appendChild(el('h2', 'ic ic--heading', inv.heading));
    if (inv.intro) box.appendChild(el('p', 'ic ic--intro', inv.intro));
    box.appendChild(el('div', 'ic ic--rule'));
    couple(box, 'ic');
    var lines = box.querySelectorAll('.ic');
    for (var i = 0; i < lines.length; i++) lines[i].style.setProperty('--i', i);
    fits(box);
  }
  // the words always stay inside their arch: if a couple's words are long, they are drawn a little
  // smaller (down to 78%) rather than running over the roses, the balustrade or the couple
  function fit(box) {
    box.style.setProperty('--k', 1);
    var room = box.clientHeight, need = box.scrollHeight;
    if (room && need > room) box.style.setProperty('--k', Math.max(.78, room / need * .98).toFixed(3));
  }
  function fits(box) {
    function again() { fit(box); }
    again();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    window.addEventListener('resize', again);
  }

  /* ---------- when and where, in the empty arch above the couple's portrait ----------
     the day (from `date`: "Sunday, 14 February 2027"), the time, a gold line, the place, its address */
  function venue() {
    var box = document.getElementById('venue-words'), V = C.venue || {}, D = C.date || {};
    var day = [D.day, D.month, D.year].filter(Boolean).join(' ');
    var when = [D.weekday, day].filter(Boolean).join(', ');
    if (V.heading) box.appendChild(el('p', 'vd vd--heading', V.heading));
    if (when) box.appendChild(el('p', 'vd vd--when', when));
    if (D.time) box.appendChild(el('p', 'vd vd--time', D.time));
    if (V.name || V.address) box.appendChild(el('span', 'vd vd--rule'));
    if (V.name) box.appendChild(el('p', 'vd vd--place', V.name));
    if (V.address) box.appendChild(el('p', 'vd vd--address', V.address));
    // Get directions (Google Maps), as in Ring Box
    var q = V.mapsQuery || [V.name, V.address].filter(Boolean).join(', ');
    if (q) {
      var go = el('a', 'vd vd--go');
      go.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
      go.target = '_blank'; go.rel = 'noopener';
      go.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5c-3.9 0-7 3-7 6.9 0 5 7 12.1 7 12.1s7-7.1 7-12.1c0-3.9-3.1-6.9-7-6.9Zm0 9.4a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"/></svg><span>Get directions</span>';
      box.appendChild(go);
    }
    var lines = box.querySelectorAll('.vd');
    for (var i = 0; i < lines.length; i++) lines[i].style.setProperty('--i', i);
    fits(box);
  }
  // a part of the page shows itself as it scrolls into view (and stays)
  function reveal(sec, margin) {
    if (!('IntersectionObserver' in window)) { sec.classList.add('is-shown'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { sec.classList.add('is-shown'); io.disconnect(); }
      });
    }, { rootMargin: margin || '0px 0px -12% 0px' });
    io.observe(sec);
  }

  /* ---------- the date: scratch the locket cover away ----------
     The cover is drawn on a canvas (720 × 720, scaled to the medallion's opening by the stylesheet):
     gold at once, then the locket picture over it as soon as it has loaded. Scratching rubs it out
     along the finger's path. A coarse grid keeps count of how much is gone (reading the canvas
     back is refused for pages opened straight from the disk); past half, the rest melts away. */
  // the burst of petals out of the medallion once the date shows (as in Blossom Palace): each on its
  // own way out, all round, turning, then drifting down and fading. Blush rose petals, a few cream
  // ones like the medallion's flowers and small gold sparks. Fewer on a modest phone, none for
  // reduced motion. Made once, ahead (in a quiet moment), so the reveal only sets them moving.
  function petals() {
    var box = document.getElementById('medal-petals');
    if (!box || DV.reduce || box.childNodes.length) return;
    var n = DV.mid ? 12 : 20;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      var a = (i / n) * 2 * Math.PI + (Math.random() - .5) * .45;
      var d = 34 + Math.random() * 18;   // in cqw of the column
      if (i % 5 === 4) p.className = 'is-gold';
      else if (i % 4 === 1) p.className = 'is-cream';
      else if (i % 3 === 2) p.className = 'is-small';
      p.style.setProperty('--x', (Math.cos(a) * d).toFixed(1) + 'cqw');
      p.style.setProperty('--y', (Math.sin(a) * d * .9).toFixed(1) + 'cqw');
      p.style.setProperty('--r', Math.round((Math.random() - .5) * 540) + 'deg');
      p.style.setProperty('--d', (Math.random() * .3).toFixed(2) + 's');
      box.appendChild(p);
    }
  }

  function scratch() {
    var sec = document.getElementById('date'), cv = document.getElementById('medal-foil');
    var S = C.scratch || {}, D = C.date || {};
    [['medal-eyebrow', S.eyebrow], ['medal-title', S.title], ['medal-hint', S.hint]].forEach(function (p) {
      var n = document.getElementById(p[0]);
      if (p[1]) n.textContent = String(p[1]); else n.hidden = true;
    });

    // the date, under the cover
    var box = document.getElementById('medal-date'), said = [];
    [['weekday', D.weekday], ['day', D.day], ['month', [D.month, D.year].filter(Boolean).join(' ')], ['time', D.time]]
      .forEach(function (p) {
        var t = String(p[1] || '').trim();
        if (!t) return;
        box.appendChild(el('span', 'ld ld--' + p[0], t));
        said.push(t);
      });

    var revealed = false;
    function done() {
      if (revealed) return;
      revealed = true;
      petals();
      sec.classList.add('is-scratched', 'is-revealed');
      cv.setAttribute('tabindex', '-1');
      cv.setAttribute('aria-label', 'The date: ' + said.join(', '));
    }
    cv.setAttribute('aria-label', 'Scratch the gold to reveal the date, or press Enter');
    cv.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); done(); }
    });

    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) { done(); return; }
    var W = cv.width, R = W / 2;
    function layer() { var c = document.createElement('canvas'); c.width = c.height = W; return c; }

    /* Three layers, put together on the visible canvas (paint()):
       base:  the cover itself, gold straight away (so the date is never seen early), then the
              locket picture once it has loaded;
       zari:  tiny glints and little four-point stars that twinkle over it, like gold thread work;
       cut:   everything scratched so far, rubbed out of the two above. */
    var base = layer(), bctx = base.getContext('2d');
    bctx.beginPath(); bctx.arc(R, R, R, 0, 2 * Math.PI); bctx.clip();
    var g = bctx.createRadialGradient(R * .8, R * .7, R * .1, R, R, R);
    g.addColorStop(0, '#F3D58E'); g.addColorStop(.6, '#C99A45'); g.addColorStop(1, '#8E6626');
    bctx.fillStyle = g; bctx.fillRect(0, 0, W, W);
    var img = new Image();
    img.onload = function () { bctx.drawImage(img, 0, 0, W, W); paint(moving() ? now() : 2); };
    img.src = 'media/locket-cover.webp';

    var cut = layer(), cctx = cut.getContext('2d');
    cctx.lineCap = 'round'; cctx.lineJoin = 'round';

    // the zari: where each glint and star sits (inside the part of the opening that shows), how big
    // it is, and its own pace, so they flash one here, one there, never all at once
    var few = DV.mid, glints = [], k;
    function spot() {
      var a = Math.random() * 2 * Math.PI, d = Math.sqrt(Math.random()) * R * .9;
      return { x: R + Math.cos(a) * d, y: R + Math.sin(a) * d, phase: Math.random() * 6.3, pace: .8 + Math.random() * 1.6 };
    }
    for (k = 0; k < (few ? 45 : 80); k++) { var s1 = spot(); s1.size = 1.6 + Math.random() * 2.4; s1.star = false; glints.push(s1); }
    for (k = 0; k < (few ? 9 : 16); k++) { var s2 = spot(); s2.size = 9 + Math.random() * 13; s2.star = true; glints.push(s2); }

    function star(c, x, y, L, a) {
      // a soft glow, then four thin rays
      var glow = c.createRadialGradient(x, y, 0, x, y, L * .7);
      glow.addColorStop(0, 'rgba(255, 244, 205, ' + (.75 * a) + ')');
      glow.addColorStop(1, 'rgba(255, 220, 140, 0)');
      c.fillStyle = glow; c.beginPath(); c.arc(x, y, L * .7, 0, 2 * Math.PI); c.fill();
      c.fillStyle = 'rgba(255, 252, 238, ' + a + ')';
      var w = L * .13;
      c.beginPath();
      c.moveTo(x, y - L); c.quadraticCurveTo(x + w, y - w, x + L, y); c.quadraticCurveTo(x + w, y + w, x, y + L);
      c.quadraticCurveTo(x - w, y + w, x - L, y); c.quadraticCurveTo(x - w, y - w, x, y - L);
      c.fill();
    }
    function paint(t) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, W);
      ctx.drawImage(base, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < glints.length; i++) {
        var p = glints[i];
        // a quick flash, then a while dark: sin, sharpened
        var a = Math.pow(Math.max(0, Math.sin(t * p.pace + p.phase)), moving() ? 6 : 3);
        if (a < .02) continue;
        if (p.star) star(ctx, p.x, p.y, p.size * (.75 + .25 * a), a);
        else { ctx.fillStyle = 'rgba(255, 246, 214, ' + (.9 * a) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI); ctx.fill(); }
      }
      // a slow gleam across the cover, every 3.6 s, until the first scratch (drawn here rather
      // than as a moving CSS background, which the phone would repaint on every frame)
      var ph = (t % 3.6) / 3.6;
      if (moving() && ph < .55 && !sec.classList.contains('is-scratched')) {
        var gx = -W * .4 + (W * 1.8) * (ph / .55);
        ctx.save();
        ctx.translate(gx, R); ctx.rotate(-.44);
        var sh = ctx.createLinearGradient(-W * .13, 0, W * .13, 0);
        sh.addColorStop(0, 'rgba(255, 246, 214, 0)'); sh.addColorStop(.5, 'rgba(255, 246, 214, .32)'); sh.addColorStop(1, 'rgba(255, 246, 214, 0)');
        ctx.fillStyle = sh; ctx.fillRect(-W * .13, -W, W * .26, W * 2);
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(cut, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
    function now() { return (window.performance ? performance.now() : Date.now()) / 1000; }

    // twinkles about 30 times a second while the medallion is on the screen, and stops once the
    // date is revealed. A canvas redrawn on every frame keeps the whole page drawing (README,
    // "Keeping the motion smooth", rule 9), so on a modest phone (DV.mid, which DV.adapt can also
    // switch on mid-visit) and for guests who asked for less motion, the zari is drawn once and
    // stays still: still sparkling, just not moving.
    function moving() { return !DV.reduce && !DV.mid; }
    var near = false, raf = 0, last = 0, still = 0;
    // while the page is being scrolled the sparkles hold still (the canvas isn't redrawn), so every
    // frame goes to the scrolling; they carry on a moment after it stops
    window.addEventListener('scroll', function () { still = (window.performance ? performance.now() : Date.now()) + 220; }, { passive: true });
    function tick(ms) {
      raf = 0;
      if (revealed || !near) return;
      if (!moving()) { paint(2); return; }
      if (ms - last > 32 && ms > still) { last = ms; paint(ms / 1000); }
      raf = requestAnimationFrame(tick);
    }
    function wake() { if (!raf && near && !revealed && moving()) raf = requestAnimationFrame(tick); }
    paint(moving() ? now() : 2);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { near = en[0].isIntersecting; wake(); }, { rootMargin: '10% 0px' }).observe(cv);
    } else { near = true; wake(); }

    // the grid that keeps count: only cells well inside the opening (the edge is under the frame)
    var N = 24, cell = W / N, seen = new Uint8Array(N * N), total = 0, gone = 0, i, j;
    function inside(ci, cj) { var dx = (ci + .5) * cell - R, dy = (cj + .5) * cell - R; return dx * dx + dy * dy < (R * .88) * (R * .88); }
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) if (inside(i, j)) total++;

    var brush = W * .075;   // the finger's radius on the canvas
    function rub(x, y) {
      var i0 = Math.max(0, Math.floor((x - brush) / cell)), i1 = Math.min(N - 1, Math.floor((x + brush) / cell));
      var j0 = Math.max(0, Math.floor((y - brush) / cell)), j1 = Math.min(N - 1, Math.floor((y + brush) / cell));
      for (var cj = j0; cj <= j1; cj++) for (var ci = i0; ci <= i1; ci++) {
        var k = cj * N + ci, dx = (ci + .5) * cell - x, dy = (cj + .5) * cell - y;
        if (!seen[k] && inside(ci, cj) && dx * dx + dy * dy <= brush * brush) { seen[k] = 1; gone++; }
      }
    }
    function stroke(x0, y0, x1, y1) {
      cctx.lineWidth = brush * 2;
      cctx.beginPath(); cctx.moveTo(x0, y0); cctx.lineTo(x1 + .01, y1); cctx.stroke();
      if (!raf) paint(moving() ? now() : 2);   // (when it isn't twinkling, show the scratch at once)
      var d = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.ceil(d / (brush / 2)));
      for (var s = 0; s <= steps; s++) rub(x0 + (x1 - x0) * s / steps, y0 + (y1 - y0) * s / steps);
      if (gone / total > .5) done();
    }

    var down = false, lx = 0, ly = 0;
    function at(e) {
      var r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height];
    }
    cv.addEventListener('pointerdown', function (e) {
      if (revealed) return;
      e.preventDefault();
      down = true;
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      sec.classList.add('is-scratched');
      var p = at(e); lx = p[0]; ly = p[1];
      stroke(lx, ly, lx, ly);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!down || revealed) return;
      var p = at(e);
      stroke(lx, ly, p[0], p[1]);
      lx = p[0]; ly = p[1];
    });
    function up() { down = false; }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('lostpointercapture', up);

  }

  /* ---------- RSVP ----------
     Name, yes or no (a gold pill glides to the choice), how many guests (only for yes), an
     optional note. Sent by assets/lib/rsvp-client.js to rsvp.endpoint (with no endpoint, the demo:
     kept in this browser). The thank-you shows only once the reply is really saved; coming back
     later, the guest sees their reply and can change it. */
  function rsvp() {
    var sec = document.getElementById('rsvp');
    if (!sec) return;
    var R = C.rsvp || {};
    if (!window.DreamyRSVP) { sec.hidden = true; return; }
    function $(id) { return document.getElementById(id); }
    [['rsvp-eyebrow', R.eyebrow], ['rsvp-title', R.title], ['rsvp-by', R.deadline ? 'Kindly reply by ' + R.deadline : '']].forEach(function (p) {
      var n = $(p[0]);
      if (p[1]) n.textContent = String(p[1]); else n.hidden = true;
    });
    var ins = sec.querySelectorAll('.r-in');
    for (var ii = 0; ii < ins.length; ii++) ins[ii].style.setProperty('--i', ii);

    var form = $('rsvp-form'), wrap = $('rsvp-form-wrap'), done = $('rsvp-done'), err = $('rsvp-error');
    var toggle = $('rf-toggle'), more = $('rf-more'), send = form.querySelector('.rf__send');
    var evs = (Array.isArray(C.events) ? C.events : []).filter(function (e) { return e && e.key; });
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['bride', 'groom'];
    var names = order.map(function (k) { return String((C.couple || {})[k] || '').trim(); }).filter(Boolean);

    // yes / no: the pill glides, and the guests open or close
    function sync() {
      var no = form.elements.attending.value === 'no';
      toggle.classList.toggle('is-no', no);
      more.classList.toggle('is-closed', no);
      more.setAttribute('aria-hidden', String(no));
      var steps = more.querySelectorAll('button');
      for (var i = 0; i < steps.length; i++) steps[i].tabIndex = no ? -1 : 0;
    }
    var radios = form.querySelectorAll('input[name="attending"]');
    for (var ri = 0; ri < radios.length; ri++) radios[ri].addEventListener('change', sync);

    // guests: one to rsvp.maxGuests; the number fades in afresh as it changes
    var max = Math.max(1, Math.min(20, Number(R.maxGuests) || 6));
    var count = $('rf-count'), guestsIn = form.elements.guests, flip = false;
    var stepBtns = form.querySelectorAll('.rf__step');
    function setGuests(n, animate) {
      n = Math.max(1, Math.min(max, n | 0 || 1));
      if (String(n) !== guestsIn.value && animate && !DV.reduce) { flip = !flip; count.style.animationName = flip ? 'countA' : 'countB'; }
      guestsIn.value = n; count.textContent = n;
      stepBtns[0].disabled = n <= 1; stepBtns[1].disabled = n >= max;
    }
    for (var si = 0; si < stepBtns.length; si++) stepBtns[si].addEventListener('click', function () {
      setGuests(+guestsIn.value + +this.getAttribute('data-step'), true);
    });
    setGuests(1);

    // the note grows with what is written
    var note = form.elements.message;
    function grow() { note.style.height = 'auto'; note.style.height = note.scrollHeight + 'px'; }
    note.addEventListener('input', grow);
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    var STORE = 'vintage-garden:' + (names.join('-') || 'engagement') + (R.endpoint ? ':' + R.endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvp-turnstile') });
    form.addEventListener('focusin', function () { api.prepare().catch(function () {}); }, { once: true });

    // the form and the thank-you swap with a soft fade
    function swap(from, to, then, instant) {
      if (instant || DV.reduce || from.hidden) { from.hidden = true; to.hidden = false; if (then) then(); return; }
      from.classList.add('is-leaving');
      setTimeout(function () {
        from.hidden = true; from.classList.remove('is-leaving');
        to.hidden = false;
        if (then) then();
      }, 350);
    }

    function showDone(data, live) {
      var yes = data.attending === 'yes';
      var first = String(data.name || '').trim().split(/\s+/)[0];
      $('rsvp-thanks').textContent = 'Thank you, ' + first;
      $('rsvp-note').textContent = yes
        ? 'We are so happy you will be with us' + (data.guests > 1 ? ', all ' + data.guests + ' of you' : '') + '. We look forward to celebrating together.'
        : 'Thank you for letting us know. We will miss you, and your blessings will be with us on the day.';
      $('rsvp-copy').hidden = !api.editLink();
      $('rsvp-status').textContent = '';
      done.classList.toggle('is-live', !!live);
      swap(wrap, done, function () { if (live) done.focus({ preventScroll: true }); }, !live);
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (send.classList.contains('is-sending')) return;
      err.textContent = '';
      var fd = new FormData(form);
      var data = {
        name: String(fd.get('name') || '').trim(),
        attending: fd.get('attending') === 'no' ? 'no' : 'yes',
        guests: Number(fd.get('guests')) || 1,
        events: evs.map(function (e) { return e.key; }),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) { err.textContent = 'Please write your name.'; form.elements.name.focus(); return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      send.classList.add('is-sending');
      send.setAttribute('aria-disabled', 'true');
      send.querySelector('.rf__send-text').textContent = 'Sending';
      function reset() {
        send.classList.remove('is-sending');
        send.removeAttribute('aria-disabled');
        send.querySelector('.rf__send-text').textContent = 'Send my reply';
      }
      api.send(data, { couple: names.join(' & '), submittedAt: new Date().toISOString() }).then(function () {
        reset();
        showDone(data, true);
      }, function (er) {
        reset();
        err.textContent = (er && er.userMessage) || 'We could not send your reply just now. Please try again in a moment.';
      });
    });

    $('rsvp-edit').addEventListener('click', function () {
      done.classList.remove('is-live');
      swap(done, wrap, function () { form.elements.name.focus({ preventScroll: true }); });
    });
    $('rsvp-copy').addEventListener('click', function () {
      var link = api.editLink(), status = $('rsvp-status');
      if (!link) return;
      function ok() { status.textContent = 'Link copied. Open it on any phone to change your reply.'; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { status.textContent = link; });
      else status.textContent = link;
    });

    // a reply already given on this phone (or opened from its link): show it
    function restore(saved) {
      if (!saved || !saved.name) return;
      form.elements.name.value = saved.name;
      form.elements.attending.value = saved.attending === 'no' ? 'no' : 'yes';
      setGuests(saved.guests || 1);
      note.value = saved.message || '';
      sync(); grow();
      showDone(saved, false);
    }
    sync();
    restore((api.saved() || {}).data);
    api.fromLink().then(function (s) { if (s) restore(s.data); }).catch(function () {});
  }

  /* ---------- the countdown in the four hanging gold frames (as in Ring Box) ----------
     days, hours, minutes and seconds to countdown.to, changing on each new second (timed to the
     clock's own second, so it never skips or doubles a number). Each number that changes fades in
     afresh. It ticks only while it is near the screen; coming back, it jumps to the right time. */
  function countdown() {
    var sec = document.getElementById('count'), box = document.getElementById('countdown'), K = C.countdown || {};
    if (!sec || !box) return;
    var to = K.to ? new Date(K.to).getTime() : NaN;
    if (!isFinite(to)) { sec.hidden = true; return; }
    var cells = [0, 1, 2, 3].map(function (i) {
      var c = el('div', 'count__cell count__cell--' + i);
      var n = el('span', 'count__num', '0');
      c.appendChild(n);
      box.appendChild(c);
      return { n: n, v: null, flip: false };
    });
    var doneLine = null;
    function set(cell, val) {
      if (cell.v === val) return;
      var first = cell.v === null;
      cell.v = val;
      cell.n.textContent = val;
      if (first || DV.reduce) return;
      // two names for the same fade, used in turn, so it starts again on every change
      cell.flip = !cell.flip;
      cell.n.style.animationName = cell.flip ? 'countA' : 'countB';
    }
    function pad(x) { return x < 10 ? '0' + x : String(x); }
    var near = true, timer = 0;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var was = near;
        near = en[0].isIntersecting;
        if (near && !was) { clearTimeout(timer); tick(); }
      }, { rootMargin: '25% 0px' }).observe(box);
    }
    function tick() {
      timer = 0;
      var left = Math.max(0, to - Date.now()), s = Math.floor(left / 1000);
      set(cells[0], pad(Math.floor(s / 86400)));
      set(cells[1], pad(Math.floor(s / 3600) % 24));
      set(cells[2], pad(Math.floor(s / 60) % 60));
      set(cells[3], pad(s % 60));
      box.setAttribute('aria-label', Math.floor(s / 86400) + ' days, ' + (Math.floor(s / 3600) % 24) + ' hours, ' + (Math.floor(s / 60) % 60) + ' minutes to go');
      if (left <= 0) {
        if (K.done && !doneLine) { doneLine = el('p', 'count__done', K.done); sec.appendChild(doneLine); }
        return;
      }
      // the next tick lands just after the next whole second
      if (near) timer = setTimeout(tick, (left % 1000) + 20);
    }
    tick();
  }

  /* ---------- the ending: the thank-you in the sky above the couple under the rose arch (as in Ring Box) ---------- */
  function closing() {
    var sec = document.getElementById('thanks');
    if (!sec) return;
    var K = C.closing || {};
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['bride', 'groom'];
    var names = order.map(function (k) { return String((C.couple || {})[k] || '').trim(); }).filter(Boolean);
    [['end-title', K.heading], ['end-text', K.text], ['end-names', names.join(' & ')], ['end-families', K.families], ['end-date', C.dateLong]].forEach(function (p) {
      var n = document.getElementById(p[0]);
      if (p[1]) n.textContent = String(p[1]); else n.hidden = true;
    });
    var ins = sec.querySelectorAll('.e-in');
    for (var i = 0; i < ins.length; i++) ins[i].style.setProperty('--i', i);
    fits(document.getElementById('end-words'));
  }

  /* ---------- the pictures after the film, made ready while the guest is still watching it ----------
     Loaded lazily, each picture was otherwise fetched and decoded the moment it scrolled into view:
     on a slow phone that is a stutter of a sixth of a second as the arch, and again as the
     medallion, comes up. Once the names are written, they are fetched and decoded one after
     another, off the main thread (img.decode), so scrolling only has to draw them. */
  function warmUp() {
    var imgs = [].slice.call(document.querySelectorAll('.scroller img'));
    var bg = new Image(); bg.src = 'media/floral-tile.webp'; imgs.unshift(bg);   // (the page's background)
    (function next() {
      var im = imgs.shift();
      if (!im) return;
      im.loading = 'eager';
      var go = function () { setTimeout(next, 60); };
      if (im.decode) im.decode().then(go, go);
      else if (im.complete) go(); else { im.onload = im.onerror = go; }
    })();
  }

  /* ---------- smooth scrolling (Lenis), on computers only ----------
     the mouse wheel glides; phones keep their own touch scrolling, which is smoother there
     (README, "Keeping the motion smooth on phones", rule 4). Started once the page can be scrolled. */
  var lenis = null;
  function smoothScroll() {
    if (lenis || DV.reduce || !window.Lenis) return;
    if (!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }

  /* ---------- the song (only when content.js has one) ----------
     It starts with the tap that opens the doors; the round button in the corner pauses or plays
     it, and it rests while the page is in the background. */
  var song = null, songOn = true, songAway = false;
  function prepareSong() {
    var M = C.music || {};
    if (!M.src) return;
    song = new Audio();
    song.preload = 'metadata';
    song.loop = true;
    song.src = M.src;
    if (DV.preloadLater) DV.preloadLater(song);
  }
  function startSong() {
    if (!song) return;
    var M = C.music || {};
    try { song.volume = Math.max(0, Math.min(1, Number(M.volume) || .7)); } catch (e) { /* iPhones */ }
    var p = song.play();
    if (p && p.then) p.then(songButton, function () { /* not allowed: no button */ });
    else songButton();
  }
  function songButton() {
    var btn = document.getElementById('music-btn');
    if (!btn || !btn.hidden) return;
    btn.hidden = false;
    function set(on) {
      songOn = on;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Pause the music' : 'Play the music');
      btn.classList.toggle('is-off', !on);
    }
    btn.addEventListener('click', function () {
      if (songOn) { song.pause(); set(false); }
      else { var p = song.play(); if (p && p.catch) p.catch(function () { set(false); }); set(true); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (songOn && !song.paused) { songAway = true; song.pause(); } }
      else if (songAway) { songAway = false; if (songOn) song.play(); }
    });
  }

  /* ---------- the film ---------- */
  // the names are written while the film is still playing, so when it stops they are already
  // there; from then on the page can be scrolled (the rest of the invitation comes next)
  function write() {
    if (written) return;
    written = true;
    film.classList.add('is-written');
    root.classList.remove('is-locked');
    smoothScroll();
    reveal(document.getElementById('couple'));
    reveal(document.getElementById('date'));
    reveal(document.getElementById('venue'));
    reveal(document.getElementById('count'));
    reveal(document.getElementById('rsvp'));
    reveal(document.getElementById('thanks'));
    // a moment after the page opens, it watches its own frames for a second and a half; if this
    // phone falls behind, it switches to the lighter version (html.mid) for the rest of the visit
    if (DV.adapt) DV.adapt(1500);
    // (once the film has played out, about 3 s after the names start: the film keeps its decoder to
    // itself, and the reveal its first frames, README rule 3)
    setTimeout(warmUp, 2600);
  }
  function timeToWrite(t) { return t >= Math.min(NAMES_AT, (video.duration || 10) - .5); }

  // follows the film frame by frame: the video replaces the first picture only once it is really
  // playing, and the names are written at NAMES_AT
  function watch(now, frame) {
    if (done || written) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    if (!rolling && !video.paused && !video.seeking && video.readyState >= 2 && t > 0) {
      rolling = true; film.classList.add('is-rolling');
    }
    if (rolling && timeToWrite(t)) { write(); return; }
    next();
  }
  function next() {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
    else requestAnimationFrame(function () { watch(); });
  }

  // played to the end (keep): the video stays paused on its last frame. Skipped, or couldn't
  // play: the last frame as a picture.
  function finish(keep) {
    if (done) return;
    done = true;
    film.classList.remove('can-skip');
    try { video.pause(); } catch (e) { /* ignore */ }
    if (keep) film.classList.add('is-rolling');
    else film.classList.add('is-fallback');
    film.classList.add('is-open');
    write();
  }

  function open() {
    if (opened) return;
    opened = true;
    startSong();   // in the same tap as the film: phones allow sound only from a tap
    film.classList.add('is-playing');
    video.muted = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () { finish(false); });
    next();
    // Skip appears a moment after the tap (so a quick second tap doesn't skip by accident)
    setTimeout(function () { if (!done) film.classList.add('can-skip'); }, 800);
  }

  details();
  card();
  scratch();
  if (window.requestIdleCallback) requestIdleCallback(petals, { timeout: 4000 }); else setTimeout(petals, 1500);
  venue();
  countdown();
  rsvp();
  closing();
  prepareSong();
  // the lantern and the petals pause while their part of the page is far off the screen
  // (README, "Keeping the motion smooth", rule 6)
  if (DV.pauseOffscreen) DV.pauseOffscreen('.scroller section, .scroller footer');
  // (a backup for the frame-by-frame watch, which a busy phone can fall behind on)
  video.addEventListener('timeupdate', function () { if (rolling && timeToWrite(video.currentTime)) write(); });
  video.addEventListener('ended', function () { finish(true); });
  video.addEventListener('error', function () { if (opened) finish(false); }, true);
  document.getElementById('open').addEventListener('click', open);
  // skipped: the last frame as a picture covers the video, and the names are written at once
  document.getElementById('skip').addEventListener('click', function () { finish(false); });
})();
