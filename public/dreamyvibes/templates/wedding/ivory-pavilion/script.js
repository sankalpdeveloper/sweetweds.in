/* Ivory Pavilion – tap the seam of the ivory curtains, they part on film onto a garden with a white
   pavilion, and the names and families are written into the open sky while the film is still
   playing. From the moment the curtains have opened the page scrolls on, over cream floral
   wallpaper, into the invitation in a gold frame.
   Everything the couple changes is in content.js. No inline scripts: the site's security policy
   blocks them. */
(function () {
  'use strict';

  var C = window.INVITE || {};
  var DV = window.DV || { reduce: false, adapt: function () {} };
  var root = document.documentElement;
  var reduce = !!DV.reduce;

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function num(v, normal) { return typeof v === 'number' ? v : normal; }
  function px(n) { return Math.round(n * 10) / 10 + 'px'; }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C); }
  function put(id, text) { $(id).textContent = text || ''; $(id).hidden = !text; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  /* ---------- the couple: each name, "Daughter of" / "Son of" and the parents, "&" between them
     (the same build as Ring Box's, for the film and for the gold frame) ---------- */
  // namesOnly: just the two names and the "&" (the film's first page, when content.js asks), no families
  function couple(box, k, namesOnly) {
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['bride', 'groom'];
    var names = C.couple || {}, fam = C.families || {}, done = [];
    order.forEach(function (key) {
      var name = String(names[key] || '').trim();
      if (!name) return;
      if (done.length) box.appendChild(el('p', k + ' ' + k + '--amp', '&'));
      done.push(name);
      box.appendChild(el('p', k + ' ' + k + '--name', name));
      var f = fam[key] || {};
      if (namesOnly || !f.parents) return;
      if (f.relation) box.appendChild(el('p', k + ' ' + k + '--rel', f.relation));
      // the parents in two parts, broken after the "&" (in the film always; in the frame only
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
    return done;
  }
  // every [data-text] on the page takes its words from content.js; one with none is hidden
  function fillText() {
    document.querySelectorAll('[data-text]').forEach(function (n) {
      var v = get(n.getAttribute('data-text'));
      n.textContent = v || '';
      n.hidden = !v;
    });
  }
  function details() {
    var names = couple($('details'), 'fd', C.film && C.film.namesOnly);
    if (names.length) document.title = names.join(' & ') + (C.dateLong ? ' · ' + C.dateLong.replace(/^\w+,\s*/, '') : ' · Wedding');
  }

  /* =====================================================================
     The opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film');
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
    // the ring sits on the seam where the curtains meet, in the middle of the picture
    var gate = $('gate').style;
    gate.setProperty('--ring-x', px(left + W * .5));
    gate.setProperty('--ring-y', px(top + H * .5));
    gate.setProperty('--ring-size', px(clamp(W * .2, 70, 130)));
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

  // once the curtains have opened the page can be scrolled, while the film plays on behind
  function unlock() {
    if (free) return;
    free = true;
    film.classList.add('is-free');
    root.classList.remove('is-locked');
    smoothScroll();
    // the wallpaper grows out of the foot of the film as soon as the guest scrolls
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
  // the names are written while the film plays on, so when it stops they are already there
  function write() {
    unlock();
    if (written) return;
    written = true;
    film.classList.add('is-written');
  }
  function keepTime(t) {
    if (t >= num(FILM.openAt, 4.4)) unlock();
    if (t >= num(FILM.writeAt, 5)) write();
  }

  // follows the picture on screen, frame by frame (or every screen refresh where that isn't available)
  function watch(now, frame) {
    if (opened) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the curtains only once it is really playing,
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
    // Arriving (straight from a link, or from the homepage): the screen stays plain cream until the
    // picture of the curtains is ready, then the curtains and the ring fade in together (.is-ready),
    // so nothing pops in half-drawn. Only then are the film and the last frame asked for, so they
    // never slow that first picture down.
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
    setTimeout(ready, 4000);   // a slow connection: the curtains show as they are, never later than this
    showNow = ready;
    layout();
    var resizeT = 0;
    addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 120); });
    $('open').addEventListener('click', open);
    $('skip').addEventListener('click', function () { finish(false); });
    // the names follow the picture on screen (watch), but no frames are reported while the film is
    // scrolled out of sight: then its clock keeps time instead
    video.addEventListener('timeupdate', function () {
      if (!opened && film.classList.contains('is-playing') && window.scrollY >= pinH) keepTime(video.currentTime);
    });
    // no new frame arrives after the last one, so watch() can't see the end
    video.addEventListener('ended', function () { finish(true); });
    // a film that can't be loaded: the last <source> reports it, or the video itself does mid-play.
    // It often fails before the tap, so it is remembered: the tap then opens the last frame's picture
    function failed() { broken = true; if (film.classList.contains('is-playing')) finish(false); }
    video.addEventListener('error', failed);
    var sources = video.querySelectorAll('source');
    if (sources.length) sources[sources.length - 1].addEventListener('error', failed);
    // a reload always starts at the curtains (a phone would otherwise return further down while the
    // page is still locked); a link straight to a part of the page skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* =====================================================================
     Page 2: the invitation in the gold frame
     ===================================================================== */
  function card() {
    var box = $('card'), inv = C.invite || {};
    if (inv.heading) box.appendChild(el('h2', 'ic ic--heading', inv.heading));
    if (inv.intro) box.appendChild(el('p', 'ic ic--intro', inv.intro));
    box.appendChild(el('div', 'ic ic--rule'));
    couple(box, 'ic');
  }
  /* =====================================================================
     Page 3: save the date, a champagne gold emblem scratched away (Blossom Palace's scratch card)
     ===================================================================== */
  function saveDate() {
    var sec = $('date'), cv = $('sd-foil'), D = C.date || {};
    var box = $('sd-date'), said = [];
    [['weekday', D.weekday], ['day', D.day], ['month', [D.month, D.year].filter(Boolean).join(' ')], ['time', D.time]]
      .forEach(function (p) {
        var t = String(p[1] || '').trim();
        if (!t) return;
        box.appendChild(el('span', 'sd-d sd-d--' + p[0], t));
        said.push(t);
      });
    if (!said.length) { sec.hidden = true; return; }

    var revealed = false;
    function done() {
      if (revealed) return;
      revealed = true;
      petals();
      sec.classList.add('is-scratched', 'is-revealed');
      cv.setAttribute('tabindex', '-1');
      cv.setAttribute('aria-label', 'The date: ' + said.join(', '));
    }
    cv.setAttribute('aria-label', 'Scratch the champagne gold to reveal the date, or press Enter');
    cv.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); done(); }
    });

    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) { done(); return; }
    var W = cv.width, H = cv.height;
    function layer() { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }

    /* the flower's shape: where the cover is solid. Read from the picture once it has loaded; if the
       browser refuses (a page opened straight from the disk), a round guess is used instead */
    var shape = null, Q = 4, SW = Math.ceil(W / Q), SH = Math.ceil(H / Q);
    function inFlower(x, y) {
      if (shape) { var xi = (x / Q) | 0, yi = (y / Q) | 0; return x >= 0 && y >= 0 && xi < SW && yi < SH && shape[(yi * SW + xi) * 4 + 3] > 200; }
      var dx = (x - W * 0.498) / (W * .42), dy = (y - H * 0.547) / (H * .4);
      return dx * dx + dy * dy < 1;
    }

    /* Before the first scratch, paint() draws the whole cover: the champagne gold, once its picture has
       loaded, and over it the glints and the gleam, kept to the flower's shape.
       From the first scratch on, nothing is redrawn: the cover stays as it was, still sparkling,
       and each scratch only rubs its own short line out of the canvas (scrape()), once per screen
       refresh, however many moves the finger reports. Redrawing the whole cover on every move
       made scratching stutter on phones. */
    var cover = new Image(), ready = false, frozen = false;
    var few = DV.mid, glints = [];
    function spots() {
      glints = [];
      var k = 0, tries = 0;
      while (k < (few ? 50 : 90) && tries++ < 2000) {
        var x = Math.random() * W, y = Math.random() * H;
        if (!inFlower(x, y)) continue;
        var star = k % 6 === 0;
        glints.push({ x: x, y: y, star: star, size: star ? 8 + Math.random() * 12 : 1.4 + Math.random() * 2.2,
          phase: Math.random() * 6.3, pace: .8 + Math.random() * 1.6 });
        k++;
      }
    }
    // one star, drawn once at full strength, then reused at every size and strength (drawing each
    // star's glow and rays afresh 30 times a second cost the most)
    var sprite = null, SL = 32;
    function starSprite() {
      if (sprite) return sprite;
      sprite = document.createElement('canvas'); sprite.width = sprite.height = SL * 2;
      star(sprite.getContext('2d'), SL, SL, SL, 1);
      return sprite;
    }
    function star(c, x, y, L, a) {
      // a soft glow, then four thin rays
      var glow = c.createRadialGradient(x, y, 0, x, y, L * .7);
      glow.addColorStop(0, 'rgba(255, 240, 232, ' + (.75 * a) + ')');
      glow.addColorStop(1, 'rgba(255, 214, 200, 0)');
      c.fillStyle = glow; c.beginPath(); c.arc(x, y, L * .7, 0, 2 * Math.PI); c.fill();
      c.fillStyle = 'rgba(255, 252, 246, ' + a + ')';
      var w = L * .13;
      c.beginPath();
      c.moveTo(x, y - L); c.quadraticCurveTo(x + w, y - w, x + L, y); c.quadraticCurveTo(x + w, y + w, x, y + L);
      c.quadraticCurveTo(x - w, y + w, x - L, y); c.quadraticCurveTo(x - w, y - w, x, y - L);
      c.fill();
    }
    function paint(t) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      if (!ready) return;
      ctx.drawImage(cover, 0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < glints.length; i++) {
        var p = glints[i];
        // a quick flash, then a while dark: sin, sharpened
        var a = Math.pow(Math.max(0, Math.sin(t * p.pace + p.phase)), moving() ? 6 : 3);
        if (a < .02) continue;
        if (p.star) { var L = p.size * (.75 + .25 * a); ctx.globalAlpha = a; ctx.drawImage(starSprite(), p.x - L, p.y - L, L * 2, L * 2); ctx.globalAlpha = 1; }
        else { ctx.fillStyle = 'rgba(255, 244, 236, ' + (.9 * a) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI); ctx.fill(); }
      }
      // a slow gleam across the cover, every 3.6 s, until the first scratch
      var ph = (t % 3.6) / 3.6;
      if (moving() && ph < .55 && !sec.classList.contains('is-scratched')) {
        var gx = -W * .4 + (W * 1.8) * (ph / .55);
        ctx.save();
        ctx.translate(gx, H / 2); ctx.rotate(-.44);
        var sh = ctx.createLinearGradient(-W * .13, 0, W * .13, 0);
        sh.addColorStop(0, 'rgba(255, 242, 236, 0)'); sh.addColorStop(.5, 'rgba(255, 242, 236, .34)'); sh.addColorStop(1, 'rgba(255, 242, 236, 0)');
        ctx.fillStyle = sh; ctx.fillRect(-W * .13, -H, W * .26, H * 2);
        ctx.restore();
      }
      // the glints and the gleam stay inside the flower, never over its gold line
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(cover, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }
    function now() { return (window.performance ? performance.now() : Date.now()) / 1000; }

    // twinkles about 30 times a second while the medallion is on the screen, and stops at the
    // first scratch. On a modest phone (DV.mid) and for guests who asked for less motion, the
    // glints are drawn once and stay still (README, "Keeping the motion smooth", rule 9)
    function moving() { return !DV.reduce && !DV.mid; }
    var near = false, raf = 0, last = 0, scrolled = -1e9;
    // while the page is scrolling the sparkle rests (a still frame), so the scroll keeps every frame
    addEventListener('scroll', function () { scrolled = window.performance ? performance.now() : Date.now(); }, { passive: true });
    function tick(ms) {
      raf = 0;
      if (frozen || !near) return;
      if (!moving()) { paint(2); return; }
      if (ms - last > 40 && ms - scrolled > 250) { last = ms; paint(ms / 1000); }
      raf = requestAnimationFrame(tick);
    }
    function wake() { if (!raf && near && !frozen && ready && moving()) raf = requestAnimationFrame(tick); }
    // the first scratch: the twinkling stops, and the cover is drawn one last time without the gleam
    function freeze() {
      if (frozen) return;
      frozen = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      paint(moving() ? now() : 2);
    }

    // the grid that keeps count: only cells well inside the flower (its edge is under the gold line)
    var N = 24, cw = W / N, ch = H / N, seen, total, gone = 0;
    function grid() {
      seen = new Uint8Array(N * N); total = 0;
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
        var ok = inFlower((i + .5) * cw, (j + .5) * ch) && inFlower((i + .1) * cw, (j + .1) * ch) && inFlower((i + .9) * cw, (j + .9) * ch);
        if (ok) total++; else seen[j * N + i] = 2;   // 2: not counted
      }
    }
    grid();

    // the cover's picture: loaded as the medallion comes near (well before it shows)
    var asked = false;
    function load() {
      if (asked) return;
      asked = true;
      // the picture is unpacked by the browser in the background (decode), and the rest waits for a
      // quiet moment: done all at once as it arrived, it froze the scroll for a moment
      function setUp() {
        try {
          // the shape is read at a quarter of the size: 16 times less to read, plenty to know where the gold is
          var probe = document.createElement('canvas'), pc;
          probe.width = SW; probe.height = SH; pc = probe.getContext('2d');
          pc.drawImage(cover, 0, 0, SW, SH);
          shape = pc.getImageData(0, 0, SW, SH).data;
        } catch (e) { shape = null; /* opened from the disk: the round guess stays */ }
        if (!gone) grid();
        spots();
        petals();   // made ready now, in a quiet moment, so the reveal itself only sets them moving
        ready = true;
        paint(moving() ? now() : 2);
        sec.classList.add('is-covered');
        wake();
      }
      function later() { if (window.requestIdleCallback) requestIdleCallback(setUp, { timeout: 700 }); else setTimeout(setUp, 30); }
      cover.onload = function () {
        if (cover.decode) cover.decode().then(later, later); else later();
      };
      // no cover (it failed to load): the date simply shows
      cover.onerror = done;
      cover.src = 'media/date-cover.webp';
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) load(); }, { rootMargin: '200% 0px' }).observe(sec);
      new IntersectionObserver(function (en) { near = en[0].isIntersecting; sec.classList.toggle('is-near', near); wake(); }, { rootMargin: '10% 0px' }).observe(cv);
    } else { load(); near = true; sec.classList.add('is-near'); }

    var brush = W * .075;   // the finger's radius on the canvas
    function rub(x, y) {
      var i0 = Math.max(0, Math.floor((x - brush) / cw)), i1 = Math.min(N - 1, Math.floor((x + brush) / cw));
      var j0 = Math.max(0, Math.floor((y - brush) / ch)), j1 = Math.min(N - 1, Math.floor((y + brush) / ch));
      for (var cj = j0; cj <= j1; cj++) for (var ci = i0; ci <= i1; ci++) {
        var k = cj * N + ci, dx = (ci + .5) * cw - x, dy = (cj + .5) * ch - y;
        if (!seen[k] && dx * dx + dy * dy <= brush * brush) { seen[k] = 1; gone++; }
      }
    }
    // the finger's path since the last screen refresh: rubbed out of the canvas in one go
    var path = [], queued = 0;
    function scrape() {
      queued = 0;
      if (path.length < 2 || revealed) { path.length = 0; return; }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = brush * 2;
      ctx.beginPath();
      for (var p = 0; p < path.length; p += 2) {
        var x = path[p], y = path[p + 1];
        if (x === null) { ctx.moveTo(path[p + 2], path[p + 3]); continue; }   // (a new touch)
        if (p === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
      // keep the last point, so the next refresh's line joins on
      path = path.slice(-2);
      if (total && gone / total > .5) done();
    }
    function stroke(x0, y0, x1, y1, fresh) {
      if (fresh) path.push(null, null, x1, y1, x1 + .01, y1);
      else path.push(x1, y1);
      if (!queued) queued = requestAnimationFrame(scrape);
      var d = Math.hypot(x1 - x0, y1 - y0), steps = Math.max(1, Math.ceil(d / (brush / 2)));
      for (var s = 0; s <= steps; s++) rub(x0 + (x1 - x0) * s / steps, y0 + (y1 - y0) * s / steps);
    }

    // where the finger is on the canvas (its place on the screen is read once per touch, not on
    // every move, which would make the browser work out the page's layout again each time)
    var down = false, lx = 0, ly = 0, rect = null;
    function at(e) { return [(e.clientX - rect.left) * W / rect.width, (e.clientY - rect.top) * H / rect.height]; }
    cv.addEventListener('pointerdown', function (e) {
      if (revealed || !ready) return;
      e.preventDefault();
      down = true;
      rect = cv.getBoundingClientRect();
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      sec.classList.add('is-scratched');
      freeze();
      var p = at(e); lx = p[0]; ly = p[1];
      stroke(lx, ly, lx, ly, true);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!down || revealed) return;
      var p = at(e);
      stroke(lx, ly, p[0], p[1]);
      lx = p[0]; ly = p[1];
    }, { passive: true });
    function up() { down = false; }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('lostpointercapture', up);
  }

  // the petals that spread out of the flower once the date shows: each on its own way out, all
  // around, a little more to the sides 
  function petals() {
    var box = $('sd-petals');
    if (reduce || box.childNodes.length) return;
    var n = DV.mid ? 10 : 14;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      var a = (i / n) * 2 * Math.PI + (Math.random() - .5) * .5;
      var d = 30 + Math.random() * 16;   // in cqw of the picture
      if (i % 5 === 4) p.className = 'is-gold';
      else if (i % 3 === 1) p.className = 'is-small';
      p.style.setProperty('--x', (Math.cos(a) * d * 1.1).toFixed(1) + 'cqw');
      p.style.setProperty('--y', (Math.sin(a) * d * .85).toFixed(1) + 'cqw');
      p.style.setProperty('--r', Math.round((Math.random() - .5) * 540) + 'deg');
      p.style.setProperty('--d', (Math.random() * .35).toFixed(2) + 's');
      box.appendChild(p);
    }
  }

  /* =====================================================================
     Page 5: the ceremonies, one Jharokha frame each, then the venue
     ===================================================================== */
  // wall-clock time of the place, never moved to the guest's own time zone
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function partsOf(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || '');
    if (!m) return null;
    var wd = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay(), time = '';
    if (m[4]) { var h = +m[4]; time = (h % 12 || 12) + ':' + m[5] + ' ' + (h < 12 ? 'AM' : 'PM'); }
    return { day: DAYS[wd], date: +m[3] + ' ' + MONTHS[+m[2] - 1] + ' ' + m[1], time: time };
  }
  // the ceremonies in the order they happen (ones without a start keep their place at the end)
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
  function ceremonies() {
    var evs = eventsInOrder(), list = $('ceremony-list');
    if (!evs.length) { $('ceremonies').hidden = true; return; }
    evs.forEach(function (e, n) {
      var a = el('article', 'ev'), id = 'ev-' + (e.key || n);
      a.setAttribute('aria-labelledby', id);
      var frame = el('div', 'ev__frame');
      frame.setAttribute('aria-hidden', 'true');
      ['ev__mid', 'ev__top', 'ev__bot'].forEach(function (c) { frame.appendChild(el('i', c)); });
      a.appendChild(frame);
      var box = el('div', 'ev__in');
      a.appendChild(box);
      // its painted picture under the arch; it only decorates
      if (e.picture) {
        var img = el('img', 'ev__pic');
        img.src = e.picture; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        box.appendChild(img);
      }
      var name = el('h3', 'ev__name', e.name); name.id = id; box.appendChild(name);
      if (e.tagline) box.appendChild(el('p', 'ev__tag', e.tagline));
      box.appendChild(el('span', 'ev__rule'));
      var at = partsOf(e.start) || {};
      if (e.day || at.day) box.appendChild(el('p', 'ev__day', e.day || at.day));
      if (e.date || at.date) box.appendChild(el('p', 'ev__date', e.date || at.date));
      // the parts of the day, each with its time (a fine dotted line between them); or the one time
      if (Array.isArray(e.programme) && e.programme.length) {
        var ul = el('ul', 'ev__prog');
        e.programme.forEach(function (p) {
          var li = el('li');
          li.appendChild(el('span', 'ev__what', p[0])); li.appendChild(el('i')); li.appendChild(el('span', 'ev__when', p[1]));
          ul.appendChild(li);
        });
        box.appendChild(ul);
      } else if (e.time || at.time) box.appendChild(el('p', 'ev__time', e.time || at.time));
      list.appendChild(a);
      reveal(a);
    });
  }
  // the venue, once, after the last ceremony, with a Directions button (a Google Maps link, https only,
  // or a search for its name and address)
  function venue() {
    var V = C.venue || {}, btn = $('venue-btn');
    if (!V.name && !V.address) { $('venue').hidden = true; return; }
    var q = [V.name, V.address].filter(Boolean).join(', ');
    btn.href = /^https:\/\//i.test(V.maps || '') ? V.maps : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    btn.setAttribute('aria-label', 'Directions to ' + (V.name || 'the venue') + ' (opens Google Maps)');
    reveal($('venue'));
  }

  /* =====================================================================
     Page 6: the album (Blossom Palace's): one photo at a time, the ones either side peeking in
     ===================================================================== */
  function album() {
    var pics = (Array.isArray(C.gallery) ? C.gallery : []).filter(function (p) { return p && p.photo; });
    if (!pics.length) { $('album').hidden = true; return; }
    var A = C.album || {}, track = $('album-track'), prev = $('album-prev'), next = $('album-next');
    pics.forEach(function (p, i) {
      var f = el('figure', 'alb__slide', ''), img = document.createElement('img');
      img.src = p.photo; img.alt = p.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
      if (p.photoPos) img.style.objectPosition = p.photoPos;
      f.setAttribute('role', 'group');
      f.setAttribute('aria-roledescription', 'slide');
      f.setAttribute('aria-label', (i + 1) + ' of ' + pics.length);
      f.appendChild(img);
      f.addEventListener('click', function () { go(i); });
      track.appendChild(f);
    });
    var slides = track.children, at = -1;
    if (pics.length < 2) { prev.hidden = next.hidden = true; $('album-hint').hidden = true; }

    function show(i) {
      if (i === at) return;
      at = i;
      for (var k = 0; k < slides.length; k++) slides[k].classList.toggle('is-active', k === i);
      put('album-caption', pics[i].caption || A.caption);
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
    prev.addEventListener('click', function () { go(at - 1); });
    next.addEventListener('click', function () { go(at + 1); });
    // it opens on the middle photo, and keeps the one shown in the middle when the screen turns
    go(Math.floor((pics.length - 1) / 2), true);
    // the album is hidden while the page arrives (nothing can be measured then), so the photo shown
    // is centred again the first time the album comes into view
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        seen.disconnect();
        var i = at; at = -1; go(i, true);
      });
      seen.observe(track);
    }
    var t = 0;
    addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { var i = at; at = -1; go(i, true); }, 150); });
  }

  /* =====================================================================
     Page 7: RSVP (Ring Box's card; the shared client, assets/lib/rsvp-client.js, sends and remembers it)
     ===================================================================== */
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
    // "Regretfully decline": warm words in the guests' place, with the couple's names
    var moreIn = more.querySelector('.rf__more-in'), miss = $('rf-miss');
    if (names.length === 2) $('rf-miss-text').textContent = 'Your presence would have made our day complete. Though you cannot be with us, your love and blessings will be with ' + names.join(' & ') + ' as they begin their forever.';
    function sync() {
      var no = form.elements.attending.value === 'no';
      toggle.classList.toggle('is-no', no);
      more.classList.toggle('is-closed', no);
      moreIn.setAttribute('aria-hidden', String(no));
      miss.setAttribute('aria-hidden', String(!no));
      var steps = more.querySelectorAll('button, input');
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

    // which celebrations: a gold pill each, all ticked to begin with (with only one there is nothing to choose)
    var chips = $('rf-chips');
    evs.forEach(function (e) {
      var l = el('label', 'rf__chip'), inp = document.createElement('input');
      inp.type = 'checkbox'; inp.name = 'events'; inp.value = e.key; inp.checked = true;
      l.appendChild(inp); l.appendChild(el('span', null, e.name || e.key));
      chips.appendChild(l);
    });
    $('rf-events').hidden = evs.length < 2;
    function joinAnd(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }

    // the note grows with what is written
    var note = form.elements.message;
    function grow() { note.style.height = 'auto'; note.style.height = note.scrollHeight + 'px'; }
    note.addEventListener('input', grow);
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    // Replies go to the RSVP server only where there is one: the live site, a Cloudflare test version
    // (*.workers.dev) or `wrangler dev` (port 8787). Anywhere else (the phone preview on the Wi-Fi) the
    // reply is kept in this browser, as on the demos, so the whole reply can still be tried.
    var host = location.hostname, onServer = /(^|\.)dreamyvibes\.in$/.test(host) || /\.workers\.dev$/.test(host) || location.port === '8787';
    var endpoint = onServer ? (R.endpoint || '') : '';
    var STORE = 'ivory-pavilion:' + (names.join('-') || 'wedding') + (endpoint ? ':' + endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvp-turnstile') });

    // while the reply is on its way: the form dims, and a gold ring turns round a blossom that breathes,
    // with petals circling it (shown for at least 1.5 s, so it never just flickers)
    var card = sec.querySelector('.rsvp__card'), sending = el('div', 'rsvp__sending');
    sending.setAttribute('role', 'status');
    sending.innerHTML = '<span class="rs-ring" aria-hidden="true">' +
      '<svg class="rs-arc" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(176,138,78,.22)" stroke-width="1.5"/>' +
      '<circle cx="50" cy="50" r="44" fill="none" stroke="#B08A4E" stroke-width="2" stroke-linecap="round" stroke-dasharray="70 207"/></svg>' +
      '<span class="rs-orbit"><i></i><i></i><i></i></span>' +
      '<svg class="rs-bloom" viewBox="0 0 40 40"><g fill="#FFF8EC" stroke="#C9A35C" stroke-width=".9"><ellipse cx="20" cy="10.6" rx="5.7" ry="8.3" transform="rotate(0 20 20)"/dreamyvibes/><ellipse cx="20" cy="10.6" rx="5.7" ry="8.3" transform="rotate(72 20 20)"/dreamyvibes/><ellipse cx="20" cy="10.6" rx="5.7" ry="8.3" transform="rotate(144 20 20)"/dreamyvibes/><ellipse cx="20" cy="10.6" rx="5.7" ry="8.3" transform="rotate(216 20 20)"/dreamyvibes/><ellipse cx="20" cy="10.6" rx="5.7" ry="8.3" transform="rotate(288 20 20)"/dreamyvibes/></g><circle cx="20" cy="20" r="4.3" fill="#C9A35C"/></svg>' +
      '</span><span class="rs-text">Sending your reply</span>';
    card.appendChild(sending);
    // the card keeps its size: when the thank-you takes the form's place, and when "Regretfully decline"
    // folds the guests away (style.css: .rf__more keeps its room)
    function holdSize() { if (!wrap.hidden) card.style.minHeight = card.offsetHeight + 'px'; }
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
      var picked = evs.filter(function (e) { return (data.events || []).indexOf(e.key) !== -1; }).map(function (e) { return e.name || e.key; });
      var first = String(data.name || '').trim().split(/\s+/)[0];
      $('rsvp-thanks').textContent = 'Thank you, ' + first;
      $('rsvp-note').textContent = yes
        ? 'We are so happy you will be with us' + (data.guests > 1 ? ', all ' + data.guests + ' of you' : '') + (picked.length && picked.length < evs.length ? ', for the ' + joinAnd(picked) : '') + '. We look forward to celebrating together.'
        : 'Thank you for letting us know. We will miss you, and your blessings will be with us on the day.';
      $('rsvp-copy').hidden = !api.editLink();
      $('rsvp-status').textContent = '';
      holdSize();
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
        events: evs.length < 2 ? evs.map(function (e) { return e.key; }) : fd.getAll('events'),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) { err.textContent = 'Please write your name.'; form.elements.name.focus(); return; }
      if (data.attending === 'yes' && evs.length > 1 && !data.events.length) { err.textContent = 'Please choose at least one celebration you will join.'; return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }
      send.classList.add('is-sending');
      send.setAttribute('aria-disabled', 'true');
      send.querySelector('.rf__send-text').textContent = 'Sending';
      function reset() {
        send.classList.remove('is-sending');
        send.removeAttribute('aria-disabled');
        send.querySelector('.rf__send-text').textContent = 'Send my reply';
        card.classList.remove('is-sending');
      }
      var t0 = Date.now();
      card.classList.add('is-sending');
      api.send(data, { couple: names.join(' & '), submittedAt: new Date().toISOString() }).then(function () {
        setTimeout(function () { reset(); showDone(data, true); }, Math.max(0, (DV.reduce ? 300 : 1500) - (Date.now() - t0)));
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
      var had = saved.events || [];
      [].forEach.call(form.querySelectorAll('input[name="events"]'), function (b) { b.checked = !had.length || had.indexOf(b.value) !== -1; });
      note.value = saved.message || '';
      sync(); grow();
      showDone(saved, false);
    }
    sync();
    restore((api.saved() || {}).data);
    api.fromLink().then(function (s) { if (s) restore(s.data); }).catch(function () {});
  }

  // the frame fades in as it comes into view (and stays), then its lines one after another
  function reveal(sec) {
    if (reduce || !('IntersectionObserver' in window)) { sec.classList.add('is-shown'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { sec.classList.add('is-shown'); io.disconnect(); }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(sec);
  }

  // the pictures further down are made ready in the background, one at a time while the phone is idle
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var pics = ['media/wallpaper.webp', 'media/frame.webp', 'media/date-under.webp', 'media/date-cover.webp', 'media/hand.webp', 'media/vine.webp',
      'media/couple.webp', 'media/jharokha-top.webp', 'media/jharokha-mid.webp', 'media/jharokha-bottom.webp', 'media/rsvp-top.webp', 'media/rsvp-mid.webp', 'media/rsvp-bottom.webp', 'media/ending.webp'].map(function (src) { var im = new Image(); im.decoding = 'async'; im.src = src; return im; }), i = 0;
    (function next() {
      if (i >= pics.length) return;
      var im = pics[i++], go = function () { if (window.requestIdleCallback) requestIdleCallback(next, { timeout: 800 }); else setTimeout(next, 60); };
      if (im.decode) im.decode().then(go, go); else go();
    })();
  }

  // on a computer the mouse wheel glides (Lenis); phones keep their own touch scrolling
  var lenis = null;
  function smoothScroll() {
    if (lenis || reduce || !window.Lenis || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
  }

  /* ---------- go ---------- */
  // the celebrations' page is left out when it has neither a heading nor words
  function celebrations() {
    var F = C.celebrations || {};
    $('celebrations').hidden = !F.heading && !F.text;
  }

  /* =====================================================================
     The song: it fades in as the curtains are tapped, and a round blossom button pauses it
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
    // (the song is asked for once the curtains are on the screen: ready() in initFilm)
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

  /* =====================================================================
     The thank-you: the couple's names and the date, under the words of thanks
     ===================================================================== */
  function ending() {
    var X = C.closing || {};
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['bride', 'groom'];
    var names = order.map(function (k) { return String((C.couple || {})[k] || '').trim(); }).filter(Boolean);
    put('end-names', names.join(' & '));
    put('end-when', [C.dateLong, X.place].filter(Boolean).join(' · '));
  }

  function init() {
    fillText(); details(); card(); ending(); initSong(); saveDate(); celebrations(); ceremonies(); venue(); album(); rsvp();
    reveal($('couple')); reveal($('date')); reveal($('celebrations')); reveal($('album')); reveal($('rsvp')); reveal($('thank-you'));
    initFilm();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
