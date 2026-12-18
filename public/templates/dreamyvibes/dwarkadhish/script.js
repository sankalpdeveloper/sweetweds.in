/* Dwarkadhish – tap the teal curtains, they part on Shri Krishna at a palace window above Dwarka,
   and the names are written in the open sky while the film is still playing. From the moment the
   curtains have opened the page scrolls on, into a golden palace niche with the blessing, the
   invitation and the families, in the words of a Gujarati kankotri, then save the date with its
   countdown, the celebrations begin on a golden hindola, and each ceremony has its own golden
   temple card, then the couple's photographs, the RSVP, and the thank-you over a palace garden.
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
  function num(v, normal) { return typeof v === 'number' ? v : normal; }
  function px(n) { return Math.round(n * 10) / 10 + 'px'; }
  function el(tag, cls, text) { var n = document.createElement(tag); n.className = cls; n.textContent = text; return n; }
  function put(id, text) { $(id).textContent = text || ''; $(id).hidden = !text; }

  /* ---------- fill in the couple's details ---------- */
  var NAMES = ['', ''], ORDER = ['groom', 'bride'], GUEST = '';   // GUEST: from ?to=, for the RSVP's name
  function fill() {
    document.querySelectorAll('[data-text]').forEach(function (n) {
      var v = get(n.getAttribute('data-text'));
      n.textContent = v || '';
      n.hidden = !v;
    });
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
    var names = order.map(function (k) { return String((C.couple || {})[k] || ''); });
    // each name with the parents' names under it
    ['a', 'b'].forEach(function (k, i) {
      var who = (C.families || {})[order[i]] || {};
      put('name-' + k, names[i]);
      put('rel-' + k, who.parents && who.relation);
      put('parents-' + k, who.parents);
    });
    NAMES = names; ORDER = order;
    if (names[0] && names[1]) document.title = names.join(' & ') + (C.dateLong ? ' · ' + C.dateLong.replace(/^\w+,\s*/, '') : '');

    // personal links: …/?to=The%20Mehta%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) { /* old browser */ }
    put('to', to && 'Dear ' + to + ',');
    GUEST = to;
  }

  /* =====================================================================
     The opening film
     ===================================================================== */
  var film = document.querySelector('.film'), pin = document.querySelector('.film__pin');
  var stage = $('stage'), video = $('film'), details = $('details');
  var opened = false, free = false, written = false, rolling = false, broken = false;   // broken: the film could not be loaded
  var FILM = C.film || {};

  // the picture: cover on phones (the sides are cropped), whole on wide screens
  function layout() {
    var vw = pin.clientWidth, vh = pin.clientHeight, W, H, left, top, drift = 0;
    if (vw / vh < .75) {
      W = Math.max(vw, vh * 9 / 16); H = W * 16 / 9;
      // where the picture's left edge goes to keep a point of it in the middle of the screen
      var at = function (x) { return clamp(vw / 2 - x * W, vw - W, 0); };
      left = at(num(FILM.focusX, .5));
      drift = at(num(FILM.focusEndX, .455)) - left;
      top = (vh - H) * .5;
    } else {
      H = vh; W = H * 9 / 16; left = (vw - W) / 2; top = 0;
    }
    stage.style.width = px(W); stage.style.height = px(H);
    stage.style.left = px(left); stage.style.top = px(top);
    stage.style.translate = 'none';
    stage.style.setProperty('--drift', px(drift));
    // the ring sits on the seam between the curtains, at the middle of the picture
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
    // preparing the pictures further down would make the film stutter, so it waits for the film to
    // end (finish), or for the guest to scroll past most of it
    addEventListener('scroll', function past() {
      if (window.scrollY < pin.clientHeight * .6) return;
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
  }
  function keepTime(t) {
    if (t >= num(FILM.openAt, 4.2)) unlock();
    if (t >= num(FILM.writeAt, 5.2)) write();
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
      if (!opened && film.classList.contains('is-playing') && window.scrollY >= pin.clientHeight) keepTime(video.currentTime);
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
    // page is still locked); a link straight to a part of the page (#invitation) skips the film
    var target = null;
    try { if (location.hash.length > 1 && location.hash !== '#home') target = $(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* odd hash */ }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (target) { finish(false); setTimeout(function () { target.scrollIntoView(); }, 60); }
    else scrollTo(0, 0);
  }

  /* =====================================================================
     The golden niche: the blessing, the invitation and the families
     ===================================================================== */
  function niche() {
    var K = C.kankotri || {}, box = $('niche-families'), fam = C.families || {};
    function line(tag, cls, text) { if (text) box.appendChild(el(tag, cls, text)); }
    ORDER.forEach(function (key, i) {
      var who = fam[key];
      if (!who || !who.parents) return;
      if (box.childNodes.length) line('p', 'n-joined', K.joined);
      line('h3', 'n-name', who.name || NAMES[i]);
      line('p', 'n-rel', who.relation);
      line('p', 'n-parents', who.parents);
      line('p', 'n-place', who.place);
    });
    box.hidden = !box.childNodes.length;
    $('kankotri').hidden = !K.blessing && !K.heading && !K.text && $('to').hidden;
    // the rule shows only between two parts that are both shown
    if (box.hidden || $('kankotri').hidden) $('niche-rule').style.display = 'none';
    $('invitation').hidden = box.hidden && $('kankotri').hidden;
  }

  /* =====================================================================
     Save the date and the countdown
     ===================================================================== */
  // the frames are part of the picture, so the page needs both the date and the time it counts to
  function saveTheDate() {
    if (!C.dateLong || isNaN(Date.parse(C.weddingStart))) { $('save-the-date').hidden = true; return; }
    var parts = String(C.dateLong).split(/,\s*/);
    put('std-day', parts.length > 1 ? parts.shift() : '');
    put('std-date', parts.join(', '));
    put('std-time', C.muhurat || C.city);
    put('std-city', C.muhurat && C.city);
    countdown();
  }
  function countdown() {
    var target = Date.parse(C.weddingStart), box = $('cd'), nums = {};
    ['d', 'h', 'm', 's'].forEach(function (k) { nums[k] = box.querySelector('[data-cd="' + k + '"]'); });
    (function tick() {
      var left = Math.max(0, target - Date.now());
      var v = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
      for (var k in v) nums[k].textContent = String(v[k]).padStart(2, '0');
      nums.d.classList.toggle('std__num--long', v.d > 99);
      if (left) { setTimeout(tick, 1000 - (Date.now() % 1000)); return; }
      // the time has come: the numbers rest at 00 and the line under them says so
      put('cd-done', (C.saveTheDate || {}).done);
      $('std-line').hidden = true;
    })();
  }

  /* =====================================================================
     The celebrations: the golden hindola
     ===================================================================== */
  // the words were filled in by fill(); a box with nothing to show is hidden, and so is the page
  function celebrations() {
    var page = $('celebrations'), shown = 0;
    page.querySelectorAll('.cel__box').forEach(function (box) {
      var any = [].some.call(box.children, function (n) { return !n.hidden; });
      box.hidden = !any;
      if (any) shown++;
    });
    page.hidden = !shown;
  }

  /* =====================================================================
     Each ceremony, in its golden temple card
     ===================================================================== */
  // the day, the date and the time as written in the ISO date ("2027-02-10T16:00:00+05:30"): the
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
  function calEvent(e) {
    var V = C.venue || {}, own = e.venue || e.address;
    return {
      uid: e.key, title: e.name + ' · ' + NAMES.filter(Boolean).join(' & '), start: e.start, end: e.end,
      location: (own ? [e.venue, e.address] : [V.name, V.address]).filter(Boolean).join(', '),
      description: [e.tagline, e.description, e.dress && 'Dress code: ' + e.dress].filter(Boolean).join('\n')
    };
  }

  function ceremonies() {
    var evs = eventsInOrder(), list = $('ceremony-list'), V = C.venue || {};
    // with no ceremonies there is nothing for the celebrations page to introduce either
    if (!evs.length) { $('ceremonies').hidden = true; $('celebrations').hidden = true; return; }
    var file = NAMES.filter(Boolean).join('-');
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
      function group(cls, lines) {
        var g = el('div', 'part' + (cls ? ' ' + cls : ''), '');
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

      // its little painted picture (the thamboolam, the lamp…) under the crest; it only decorates
      if (e.vignette) {
        var pic = el('div', 'part ev__pic', ''), img = document.createElement('img');
        img.src = e.vignette; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        pic.appendChild(img);
        box.appendChild(pic);
      }
      var head = group('', [['h3', 'ev__name', e.name], ['p', 'ev__tag', e.tagline], ['p', 'ev__desc', e.description]]);
      head.firstChild.id = id;

      var at = partsOf(e.start) || {}, till = partsOf(e.end) || {};
      var time = e.time || at.time, end = e.endTime || till.time;
      if (time && end) time += ' – ' + end;
      var when = [['p', 'ev__day', e.day || at.day], ['p', 'ev__date', e.date || at.date], ['p', 'ev__time', time]];
      var own = e.venue || e.address;
      var where = [['p', 'ev__venue', own ? e.venue : V.name], ['p', 'ev__addr', own ? e.address : V.address]];
      var notes = [['p', '', e.dress, note('Dress code', e.dress)], ['p', '', e.instructions, note('Please note', e.instructions)], ['p', '', e.host, note('Hosted by', e.host)]];

      // the peacock-feather rule from the niche, between what it is and when and where it is
      if (when.some(function (l) { return l[2]; }) || where.some(function (l) { return l[2]; })) {
        var rule = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        rule.setAttribute('class', 'part ev__rule');
        rule.setAttribute('viewBox', '0 0 240 26');
        rule.setAttribute('aria-hidden', 'true');
        rule.setAttribute('focusable', 'false');
        var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#feather-rule');
        rule.appendChild(use);
        box.appendChild(rule);
      }
      group('', when);
      group('', where);
      group('', notes);

      // directions and the calendar
      var go = mapsLink(e), acts = el('p', 'part ev__actions', '');
      if (go) {
        var link = el('a', 'ev__btn', 'Directions');
        link.href = go; link.target = '_blank'; link.rel = 'noopener';
        link.setAttribute('aria-label', 'Directions to the ' + e.name + ' (opens Google Maps)');
        acts.appendChild(link);
      }
      if (isFinite(Date.parse(e.start))) {
        var cal = el('button', 'ev__btn ev__btn--soft', 'Add to calendar');
        cal.type = 'button';
        cal.setAttribute('aria-label', 'Add the ' + e.name + ' to your calendar');
        cal.addEventListener('click', function () { DV.calendar && DV.calendar([calEvent(e)], (file || 'wedding') + '-' + (e.key || n), 'Dwarkadhish'); });
        acts.appendChild(cal);
      }
      if (acts.childNodes.length) box.appendChild(acts);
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
  function rsvp(guestName) {
    var R = C.rsvp || {};
    if (!window.DreamyRSVP) { $('rsvp').hidden = true; return; }
    put('rsvp-by', R.deadline && 'Kindly reply by ' + R.deadline);
    var form = $('rsvp-form'), formWrap = $('rsvp-form-wrap'), sending = $('rsvp-sending'), done = $('rsvp-done');
    var err = $('rsvp-error'), yesBlock = $('form-yes');
    var evs = eventsInOrder().filter(function (e) { return e.key; });

    // guests: 1 to maxGuests
    var max = Math.max(1, Math.min(20, Number(R.maxGuests) || 6));
    var guestsIn = form.elements.guests, val = $('guests-val'), steps = form.querySelectorAll('.rsv__step');
    function setGuests(n) {
      n = clamp(Math.round(n) || 1, 1, max);
      guestsIn.value = n; val.textContent = n;
      steps[0].disabled = n <= 1; steps[1].disabled = n >= max;
    }
    [].forEach.call(steps, function (b) { b.addEventListener('click', function () { setGuests(+guestsIn.value + +b.getAttribute('data-step')); }); });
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

    function sync() { yesBlock.hidden = form.elements.attending.value !== 'yes'; }
    [].forEach.call(form.querySelectorAll('input[name="attending"]'), function (r) { r.addEventListener('change', sync); });
    sync();
    if (guestName) form.elements.name.value = guestName;
    form.elements.name.addEventListener('input', function () { err.textContent = ''; });

    var STORE = 'dwarkadhish:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvp-turnstile') });
    form.addEventListener('focusin', function () { api.prepare().catch(function () {}); }, { once: true });

    var panes = [formWrap, sending, done];
    function show(pane) { panes.forEach(function (p) { p.hidden = p !== pane; }); }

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

  // the ending: the date and the city, under the thank-you
  function ending() {
    put('end-when', C.dateLong);
    put('end-city', C.city);
  }

  /* =====================================================================
     The song: it fades in as the curtains are tapped, and a round button pauses it
     ===================================================================== */
  // loaded with the page, so it is ready the moment the curtains are tapped. It always plays from
  // music.startAt: the jump there is made as soon as the song knows its own length (a tap can come
  // before that), and each time round it starts there again, never from the song's own beginning.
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

    // the conch fills with gold, from its tip up, as the guest scrolls down the page; it eases toward
    // the scroll position, so it fills slowly (the same idea as the rose in Emerald Jharokha)
    var rect = $('music-fill'), BASE = 49, HEIGHT = 44, goal = 0, shown = 0, raf = 0;
    function paint() {
      rect.setAttribute('y', (BASE - HEIGHT * shown).toFixed(2));
      rect.setAttribute('height', (HEIGHT * shown).toFixed(2));
      btn.classList.toggle('is-full', shown > .985);
    }
    function ease() {
      shown += (goal - shown) * .09;
      if (Math.abs(goal - shown) < .0006) shown = goal;
      paint();
      raf = shown === goal ? 0 : requestAnimationFrame(ease);
    }
    function onScroll() {
      goal = clamp(window.scrollY / Math.max(1, root.scrollHeight - innerHeight), 0, 1);
      if (reduce) { shown = goal; paint(); } else if (!raf) raf = requestAnimationFrame(ease);
    }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
  }

  // a box placed on a picture keeps to its place there: when a couple's words need more room than it
  // has, they are made a little smaller (--k, never below 70%) instead of running over the picture
  function overflows(box) {
    var r = box.getBoundingClientRect(), out = false;
    [].forEach.call(box.children, function (n) {
      if (n.hidden) return;
      var c = n.getBoundingClientRect();
      if (c.top < r.top - .5 || c.bottom > r.bottom + .5 || c.left < r.left - .5 || c.right > r.right + .5) out = true;
    });
    return out;
  }
  function fit() {
    document.querySelectorAll('[data-fit]').forEach(function (box) {
      if (box.hidden || !box.offsetParent) return;
      box.style.removeProperty('--k');
      for (var k = 1; k > .71 && overflows(box);) { k -= .05; box.style.setProperty('--k', k.toFixed(2)); }
    });
  }
  function initFit() {
    fit();
    // the script fonts are wider than the ones shown while they load
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var t = 0;
    addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 150); });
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

  // every picture further down is made ready in the background, before the guest scrolls to it
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var pics = document.querySelectorAll('.niche__art, .std__art, .cel__art'), i = 0;
    (function next() {
      if (i >= pics.length) return;
      var im = pics[i++], go = function () { setTimeout(next, 60); };
      im.loading = 'eager';   // loading="lazy" until now, so the first picture and the film came first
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
  function init() { fill(); niche(); saveTheDate(); celebrations(); ceremonies(); album(); rsvp(GUEST); ending(); initSong(); initFit(); reveals(); initFilm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
