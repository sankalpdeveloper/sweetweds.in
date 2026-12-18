/* Blossom Palace – tap the glow between two cherry blossom trees, they part on film onto a cream
   and gold palace, and the names are written in the open sky while the film is still playing.
   From the moment the trees have parted the page scrolls on, down the marble walk into a blush
   marble arch with the invitation and the two families, then save the date: scratch the rose gold
   off a cherry blossom medallion and the date shows, with a few petals spreading out of it.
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
    // the ring glows in the light between the two trees, a little below the middle of the picture
    var gate = $('gate').style;
    gate.setProperty('--ring-x', px(left + W * .5));
    gate.setProperty('--ring-y', px(top + H * .54));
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

  // once the palace shows between the trees the page can be scrolled, while the film plays on behind
  function unlock() {
    if (free) return;
    free = true;
    film.classList.add('is-free');
    root.classList.remove('is-locked');
    smoothScroll();
    // the arch's soft top edge fades in over the film as soon as the guest scrolls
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
    details.querySelectorAll('.fd:not([hidden])').forEach(function (n, i) { n.style.setProperty('--i', i); });
    film.classList.add('is-written');
    setTimeout(petalRain, 350);   // a moment after the names begin, so the two don't start in the same frame
  }

  // as the names appear, a few cherry blossom petals drift down over the picture, once, and are gone
  // (fewer on a low-end phone, none for reduced motion). Each petal falls (the outer <i>) and sways
  // as it turns (the inner <b>): transform and opacity only.
  function petalRain() {
    if (reduce) return;
    var box = document.createElement('div'), n = DV.lite ? 6 : 10, longest = 0;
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
      if (k % 3 === 0) p.className = 'is-light';
      p.appendChild(b);
      box.appendChild(p);
    }
    stage.insertBefore(box, details);                                       // under the names
    setTimeout(function () { box.remove(); }, (longest + .5) * 1000);
  }
  function keepTime(t) {
    if (t >= num(FILM.openAt, 2.8)) unlock();
    if (t >= num(FILM.writeAt, 3.2)) write();
  }

  // follows the picture on screen, frame by frame (or every screen refresh where that isn't available)
  function watch(now, frame) {
    if (opened) return;
    var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
    // the video takes over from the picture of the trees only once it is really playing,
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
  function finish(keep) {
    if (opened) return;
    opened = true;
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
    // a reload always starts at the trees (a phone would otherwise return further down while the
    // page is still locked); a link straight to a part of the page skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* =====================================================================
     The blush marble arch: the invitation and the families
     ===================================================================== */
  function invitation() {
    var I = C.invitation || {}, box = $('arch-families'), fam = C.families || {};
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
    if (box.hidden || $('invite').hidden) $('arch-rule').style.display = 'none';
    $('invitation').hidden = box.hidden && $('invite').hidden;
  }

  /* =====================================================================
     Save the date: scratch the rose gold off the cherry blossom medallion (as in the ring-box
     engagement page). The cover is drawn on a canvas (717 × 680, the flower's box in the picture):
     media/date-cover.webp, see-through outside the flower, with tiny glints that twinkle over it and
     a slow gleam across it until the first scratch. Scratching rubs it out along the finger's path.
     A coarse grid keeps count of how much is gone; past half, the rest melts away and a few petals
     spread out of the flower.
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
    cv.setAttribute('aria-label', 'Scratch the rose gold to reveal the date, or press Enter');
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
      var dx = (x - W * .497) / (W * .44), dy = (y - H * .541) / (H * .42);
      return dx * dx + dy * dy < 1;
    }

    /* Before the first scratch, paint() draws the whole cover: the rose gold, once its picture has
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
  // around, a little more to the sides (the flower is wider than the space above and below it)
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

  // every picture further down is made ready in the background, before the guest scrolls to it, in
  // page order, one at a time while the phone is idle: the pictures on the page (a lazy one not yet
  // loaded is passed over: it loads as it comes near, and must not hold up the rest), and the ones
  // the stylesheet and the scratch card draw (the event frame's three pieces, the rose-gold cover)
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var pics = [].slice.call(document.querySelectorAll('.arch__art, .arch__edge, .sd__art, .fest__art, .ev__pic img, .alb__slide img, .end__scene'));
    function extra(src) { var im = new Image(); im.decoding = 'async'; im.src = src; return im; }
    function before(n, list) { var at = n ? pics.indexOf(n) : -1; pics.splice.apply(pics, [at < 0 ? pics.length : at, 0].concat(list)); }
    before(document.querySelector('.fest__art'), [extra('media/date-cover.webp')]);
    before(document.querySelector('.ev__pic img'), ['media/event-top.webp', 'media/event-mid.webp', 'media/event-bottom.webp'].map(extra));
    var i = 0;
    (function next() {
      if (i >= pics.length) return;
      var im = pics[i++], go = function () { if (window.requestIdleCallback) requestIdleCallback(next, { timeout: 800 }); else setTimeout(next, 60); };
      if (im.loading === 'lazy' && !im.complete) { go(); return; }   // it loads when it comes near; never hold up the rest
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
     The ceremonies: one gold cherry blossom frame each
     ===================================================================== */
  // wall-clock time of the place, never moved to the guest's own time zone
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function partsOf(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || '');
    if (!m) return null;
    var wd = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
    var time = '';
    if (m[4]) { var h = +m[4]; time = (h % 12 || 12) + ':' + m[5] + ' ' + (h < 12 ? 'AM' : 'PM'); }
    return { day: DAYS[wd], date: +m[3] + ' ' + MONTHS[+m[2] - 1] + ' ' + m[1], time: time };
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
  // a Google Maps link: the ceremony's own link (https only), or a search for its place
  function mapsLink(e) {
    var V = C.venue || {};
    if (/^https:\/\//i.test(e.maps || '')) return e.maps;
    var own = e.venue || e.address;
    var q = e.mapsQuery || (own ? [e.venue, e.address].filter(Boolean).join(', ') : V.mapsQuery || [V.name, V.address].filter(Boolean).join(', '));
    return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '';
  }

  function ceremonies() {
    var evs = eventsInOrder(), list = $('ceremony-list'), V = C.venue || {};
    if (!evs.length) { $('ceremonies').hidden = true; return; }
    evs.forEach(function (e, n) {
      var a = document.createElement('article'), id = 'ev-' + (e.key || n);
      a.className = 'ev';
      a.setAttribute('aria-labelledby', id);
      var frame = el('div', 'ev__frame', '');
      frame.setAttribute('aria-hidden', 'true');
      ['ev__mid', 'ev__top', 'ev__bot'].forEach(function (c) { frame.appendChild(el('i', c, '')); });
      a.appendChild(frame);
      var box = el('div', 'ev__in', '');
      a.appendChild(box);
      // a group of lines, left out when it has none to show
      function group(lines) {
        var g = el('div', 'part', '');
        lines.forEach(function (l) { if (l && l[2]) g.appendChild(l[3] || el(l[0], l[1], l[2])); });
        if (g.childNodes.length) box.appendChild(g);
        return g;
      }
      function note(label, text) {
        if (!text) return null;
        var p = el('p', 'ev__note', '');
        p.appendChild(el('span', 'ev__label', label));
        p.appendChild(document.createTextNode(text));
        return p;
      }

      // its small painted picture, under the frame's scalloped top; it only decorates
      if (e.picture) {
        a.classList.add('has-pic');
        var pic = el('div', 'part ev__pic', ''), img = document.createElement('img');
        img.src = e.picture; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        pic.appendChild(img);
        box.appendChild(pic);
      }
      var head = group([['h3', 'ev__name', e.name], ['p', 'ev__tag', e.tagline], ['p', 'ev__desc', e.description]]);
      head.firstChild.id = id;

      var at = partsOf(e.start) || {}, till = partsOf(e.end) || {};
      var time = e.time || at.time, end = e.endTime || till.time;
      if (time && end) time += ' – ' + end;
      var when = [['p', 'ev__day', e.day || at.day], ['p', 'ev__date', e.date || at.date], ['p', 'ev__time', time]];
      var own = e.venue || e.address;
      var where = [['p', 'ev__venue', own ? e.venue : V.name], ['p', 'ev__addr', own ? e.address : V.address]];
      var notes = [['p', '', e.dress, note('Dress code', e.dress)], ['p', '', e.instructions, note('Please note', e.instructions)], ['p', '', e.host, note('Hosted by', e.host)]];

      // the arch's gold rule with its cherry blossom, between what it is and when and where it is
      var rule = $('arch-rule');
      if (rule && (when.some(function (l) { return l[2]; }) || where.some(function (l) { return l[2]; }))) {
        var r = rule.cloneNode(true);
        r.removeAttribute('id'); r.removeAttribute('style');
        r.setAttribute('class', 'part ev__rule');
        box.appendChild(r);
      }
      group(when);
      group(where);
      group(notes);

      var go = mapsLink(e);
      if (go) {
        var acts = el('p', 'part ev__actions', ''), link = el('a', 'ev__btn', '');
        // a map pin whose head is a cherry blossom, and the word
        link.innerHTML = '<svg class="ev__pin" viewBox="0 0 24 30" aria-hidden="true" focusable="false">' +
          '<path d="M12 29C12 29 2.5 18.6 2.5 11.5a9.5 9.5 0 0 1 19 0C21.5 18.6 12 29 12 29Z" fill="#6B1E3A" stroke="#C9A25B" stroke-width="1.2"/>' +
          '<g fill="#F7B6C6" stroke="#E08AA2" stroke-width=".4">' +
          '<ellipse cx="12" cy="7.4" rx="2.1" ry="2.9"/dreamyvibes/><ellipse cx="12" cy="7.4" rx="2.1" ry="2.9" transform="rotate(72 12 11.3)"/>' +
          '<ellipse cx="12" cy="7.4" rx="2.1" ry="2.9" transform="rotate(144 12 11.3)"/dreamyvibes/><ellipse cx="12" cy="7.4" rx="2.1" ry="2.9" transform="rotate(216 12 11.3)"/>' +
          '<ellipse cx="12" cy="7.4" rx="2.1" ry="2.9" transform="rotate(288 12 11.3)"/dreamyvibes/></g><circle cx="12" cy="11.3" r="1.4" fill="#E3B567"/></svg>' +
          '<span class="ev__word">Directions</span>';
        link.href = go; link.target = '_blank'; link.rel = 'noopener';
        link.setAttribute('aria-label', 'Directions to the ' + e.name + ' (opens Google Maps)');
        acts.appendChild(link);
        box.appendChild(acts);
      }
      list.appendChild(a);
    });
  }

  /* =====================================================================
     The album: one photo at a time, the ones either side peeking in
     ===================================================================== */
  // The track scrolls sideways and snaps each photo to the middle (CSS scroll-snap), so a swipe, a
  // trackpad and the arrow keys all work as they do anywhere else. The photo nearest the middle is
  // the one shown full size, with its caption under it; tapping a neighbour brings it to the middle.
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
  // a burst of petals out of the blossom once the reply is saved (the same petals as save the date)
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
    var err = $('rsvp-error'), yesBlock = $('form-yes'), seg = $('rsvp-seg');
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

    // the ceremonies, all ticked to begin with (with only one, there is nothing to choose)
    var chips = $('chips');
    evs.forEach(function (e) {
      var l = el('label', 'rsv__chip', ''), inp = document.createElement('input');
      inp.type = 'checkbox'; inp.name = 'events'; inp.value = e.key; inp.checked = true;
      l.appendChild(inp); l.appendChild(el('span', '', e.name));
      chips.appendChild(l);
    });
    $('rsvp-events').hidden = evs.length < 2;

    // accept or decline: the highlight slides to the choice, and the guests' part rises in again
    function sync(live) {
      var yes = form.elements.attending.value === 'yes';
      seg.classList.toggle('is-no', !yes);
      yesBlock.hidden = !yes;
      if (yes && live) replay(yesBlock, 'is-rising');
    }
    [].forEach.call(form.querySelectorAll('input[name="attending"]'), function (r) { r.addEventListener('change', function () { sync(true); }); });
    sync();
    var guestName = '';
    try { guestName = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    if (guestName) form.elements.name.value = guestName;
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    var STORE = 'blossom-palace:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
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
      var picked = evs.filter(function (e) { return (data.events || []).indexOf(e.key) !== -1; }).map(function (e) { return e.name; });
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
      if (data.attending === 'yes' && evs.length && !data.events.length) { err.textContent = 'Choose at least one ceremony you will join.'; return; }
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
     The ending: the thank-you, and the blessing button
     ===================================================================== */
  // a tap sends the couple the guest's blessings: a soft gold ring ripples out of the button, and a
  // few petals and gold sparks float up from it into the sky and fade. Every tap sends a few more
  // (never more than one shower at a time); reduced motion: only the words change.
  function ending() {
    var X = C.closing || {};
    put('end-when', C.dateLong);
    put('end-city', C.city);
    var btn = $('end-btn'), sky = $('end-bless'), frame = sky.parentNode, busy = false;
    // the blessings, in turn (a fresh order each time round, never the same one twice in a row)
    var words = (Array.isArray(X.blessings) ? X.blessings : []).filter(Boolean), deck = [], lastWord = '';
    // a small pink cherry blossom at the start of each blessing
    var FLOWER = '<svg class="end__flower" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><g fill="#F7B6C6" stroke="#D9849B" stroke-width=".6">' +
      '<ellipse cx="10" cy="5.3" rx="2.9" ry="4.2" transform="rotate(0 10 10)"/dreamyvibes/><ellipse cx="10" cy="5.3" rx="2.9" ry="4.2" transform="rotate(72 10 10)"/dreamyvibes/><ellipse cx="10" cy="5.3" rx="2.9" ry="4.2" transform="rotate(144 10 10)"/dreamyvibes/><ellipse cx="10" cy="5.3" rx="2.9" ry="4.2" transform="rotate(216 10 10)"/dreamyvibes/><ellipse cx="10" cy="5.3" rx="2.9" ry="4.2" transform="rotate(288 10 10)"/>' +
      '</g><circle cx="10" cy="10" r="2.2" fill="#E3B567"/></svg>';
    function nextWord() {
      if (!deck.length) {
        deck = words.slice();
        for (var k = deck.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = deck[k]; deck[k] = deck[j]; deck[j] = t; }
        if (deck.length > 1 && deck[deck.length - 1] === lastWord) deck.unshift(deck.pop());
      }
      return (lastWord = deck.pop());
    }
    // one blessing floats up from the button in a small ivory pill with a pink blossom, and fades
    function wish(ox, oy, f) {
      if (!words.length || frame.querySelectorAll('.end__wish').length >= 3) return;
      var w = document.createElement('span');
      w.className = 'end__wish';
      w.innerHTML = FLOWER + '<span></span>';
      w.lastChild.textContent = nextWord();
      w.style.left = ox + 'px'; w.style.top = oy + 'px';
      w.style.setProperty('--dx', ((Math.random() - .5) * f.width * .3).toFixed(0) + 'px');
      w.style.setProperty('--rise', (-(.2 + Math.random() * .12) * f.height).toFixed(0) + 'px');
      frame.appendChild(w);
      setTimeout(function () { w.remove(); }, 3700);
    }
    if (!X.bless) { $('end-act').remove(); return; }
    $('end-say-a').textContent = X.bless;
    $('end-say-b').textContent = X.blessed || X.bless;
    btn.addEventListener('click', function () {
      if (!btn.classList.contains('is-blessed')) {
        btn.classList.add('is-blessed');
        $('end-say-a').setAttribute('aria-hidden', 'true');
        $('end-say-b').removeAttribute('aria-hidden');
        $('end-status').textContent = X.blessed || '';
      }
      replay(btn, 'is-ripple');
      if (reduce || busy) return;
      busy = true;
      setTimeout(function () { busy = false; }, 700);
      var f = frame.getBoundingClientRect(), b = btn.getBoundingClientRect();
      var ox = b.left + b.width / 2 - f.left, oy = b.top + b.height / 2 - f.top;
      wish(ox, oy, f);
      var shower = document.createElement('div'), n = DV.lite ? 10 : 18, longest = 0;
      shower.className = 'end__shower';
      shower.style.left = ox + 'px'; shower.style.top = oy + 'px';
      for (var k = 0; k < n; k++) {
        var p = document.createElement('i'), s = document.createElement('b'), spark = k % 3 === 2;
        var delay = Math.random() * .6, dur = 2.8 + Math.random() * 1.4;
        longest = Math.max(longest, delay + dur);
        p.className = spark ? 'is-spark' : '';
        p.style.setProperty('--x', ((Math.random() - .5) * f.width * .8).toFixed(0) + 'px');
        p.style.setProperty('--y', (-(.25 + Math.random() * .3) * f.height).toFixed(0) + 'px');
        p.style.setProperty('--s', (.7 + Math.random() * .6).toFixed(2));
        p.style.animationDelay = delay.toFixed(2) + 's';
        p.style.animationDuration = dur.toFixed(2) + 's';
        s.style.setProperty('--r', (Math.random() < .5 ? -1 : 1) * (120 + Math.random() * 200) + 'deg');
        s.style.animationDuration = (1.4 + Math.random()).toFixed(2) + 's';
        p.appendChild(s);
        shower.appendChild(p);
      }
      sky.appendChild(shower);
      setTimeout(function () { shower.remove(); }, (longest + .3) * 1000);
    });
  }

  /* =====================================================================
     The song: it fades in as the trees are tapped, and a round blossom button pauses it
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
    loadSong();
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

  function init() { fill(); invitation(); saveDate(); celebrations(); ceremonies(); album(); rsvp(); ending(); initSong(); reveals(); initFilm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
