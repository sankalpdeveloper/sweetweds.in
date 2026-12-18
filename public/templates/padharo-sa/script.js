/* Traditional Rajasthan – tap the palace door, it opens, the invitation appears.
   Loaded in <head> (no inline scripts: the site's security policy blocks them). */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // genuinely low-end phones keep the simple page (no scroll-linked scenes). The test is shared by
  // every template: see assets/lib/dv.js (?lite previews the simple page, ?full forces the scenes).
  var lite = window.DV.lite;

  // runs fn once the next frame is on screen, so heavy set-up never holds up an animation's first frames
  function afterPaint(fn) { requestAnimationFrame(function () { setTimeout(fn, 0); }); }
  // a computer's mouse or trackpad (Lenis smooths its wheel; phones keep their own touch scrolling)
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- small helpers ---------- */
  var C = window.INVITE || {};
  var SVGNS = 'http://www.w3.org/2000/svg';
  // the two names, in the order content.js asks for
  var NAMES = (function () {
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
    var couple = C.couple || {};
    return [String(couple[order[0]] || ''), String(couple[order[1]] || '')];
  })();
  // the parents' line under each name, in the same order
  var PARENTS = (function () {
    var order = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
    var parents = C.parents || {};
    return [String(parents[order[0]] || ''), String(parents[order[1]] || '')];
  })();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
    return n;
  }
  // a small inline drawing: each path is a 'd' string, or { d, cls }
  function svg(viewBox, paths, cls) {
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', viewBox);
    s.setAttribute('aria-hidden', 'true');
    if (cls) s.setAttribute('class', cls);
    paths.forEach(function (p) {
      var e = document.createElementNS(SVGNS, 'path');
      e.setAttribute('d', p.d || p);
      if (p.cls) e.setAttribute('class', p.cls);
      s.appendChild(e);
    });
    return s;
  }
  function list(a) { return Array.isArray(a) ? a.filter(Boolean) : []; }
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function clock(v) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(v || '');
    if (!m) return '';
    var h = +m[1];
    return ((h + 11) % 12 + 1) + ':' + m[2] + (h < 12 ? ' AM' : ' PM');
  }
  function hex(v) { return /^#[0-9a-f]{3,8}$/i.test(v || '') ? v : ''; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  // 'a', 'a and b', 'a, b and c'
  function joinAnd(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : (a[0] || ''); }

  /* ---------- fill in the couple's details from content.js ---------- */
  function setText(field, value) {
    if (value === undefined || value === null || value === '') return;
    var els = document.querySelectorAll('[data-field="' + field + '"]');
    for (var i = 0; i < els.length; i++) els[i].textContent = String(value);
  }
  // like setText, but the line is left out when content.js leaves it empty
  function setOpt(field, value) {
    var els = document.querySelectorAll('[data-field="' + field + '"]');
    for (var i = 0; i < els.length; i++) {
      if (value) { els[i].textContent = String(value); els[i].hidden = false; }
      else els[i].hidden = true;
    }
  }

  function fill() {
    var c = C;
    var first = NAMES[0], second = NAMES[1];
    setText('first', first);
    setText('second', second);
    setOpt('firstParents', PARENTS[0]);
    setOpt('secondParents', PARENTS[1]);
    if (first && second) document.title = first + ' & ' + second + ' · Shubh Vivah';

    // the door, and the first view
    setText('doorGreeting', c.doorGreeting);
    setText('doorHint', c.doorHint);
    setOpt('invocation', c.invocation);

    // the gold frame on the lake
    setOpt('dateTitle', c.dateTitle);
    setOpt('dateLabel', c.dateLabel);
    setOpt('tithi', c.tithi);
    setOpt('venueLabel', c.venueLabel);
    setText('venue', c.venue);
    setOpt('venueNote', c.venueNote);
    setText('mapLabel', c.mapLabel);
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(c.date || '');
    if (m) {
      var d = new Date(+m[1], +m[2] - 1, +m[3]);
      var wd = d.toLocaleDateString('en-GB', { weekday: 'long' }), mo = d.toLocaleDateString('en-GB', { month: 'long' });
      setText('weekday', wd);
      setText('day', ('0' + d.getDate()).slice(-2));
      setText('month', mo);
      setText('year', d.getFullYear());
      // long names (WEDNESDAY · SEPTEMBER) get a slightly smaller row so it fits in the frame
      if (wd.length + mo.length > 13) {
        var row = document.querySelector('.panel__words .date__row');
        if (row) row.classList.add('date__row--long');
      }
      countdown(m, /^(\d{1,2}):(\d{2})$/.exec(c.time || ''), c.timeLabel);
    }
    var map = document.getElementById('venueMap');
    if (map && c.mapUrl && /^https:\/\//.test(c.mapUrl)) { map.href = c.mapUrl; map.hidden = false; }

    // the palace wall, the pavilion
    setText('eventsTitle', c.eventsTitle);
    setOpt('eventsIntro', c.eventsIntro);
    events(c.events);
    album(c);

    // personal links: …/?to=The%20Sharma%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) {}
    if (to) {
      var guest = document.getElementById('guest');
      guest.textContent = to;
      guest.hidden = false;
      var small = document.querySelector('.door__hint-small');
      if (small) small.textContent = to;
    }

    // the RSVP, under the album (a personal link fills in the guest's name)
    rsvp(c, to);

    // the closing words, and the hashtag under them
    setOpt('hashtag', c.hashtag);
    setText('closing', c.closing);
    setOpt('closingFrom', c.closingFrom);
  }

  /* ---------- the celebrations: one carved frame per event ----------
     Each card: the event's picture in the carved wooden frame, behind a velvet parda (palace
     curtain); then an arched ivory plaque with its Hindi name, its name, day, time and place.
     One card at a time, down the wall. As a card scrolls into view the parda draws apart to
     the sides, the picture fades up and starts a slow drift (as if the camera were breathing),
     and a sweep of golden light glints across it – the cards one after another. */
  function events(evs) {
    var grid = document.getElementById('eventsGrid');
    if (!grid) return;
    list(evs).forEach(function (ev, i) {
      if (!ev.name) return;
      var card = el('article', 'event');
      card.style.setProperty('--i', i);
      card.style.setProperty('--c', i % 2);   // its column, for the staggered timing
      var frame = el('div', 'event__frame');
      var win = el('div', 'event__window');
      if (ev.image && /^media\/[\w-]+\.(webp|jpe?g|png)$/.test(ev.image)) {
        var photo = el('img', 'event__photo');
        photo.src = ev.image; photo.alt = ''; photo.loading = 'lazy'; photo.decoding = 'async';
        win.appendChild(photo);
      }
      win.appendChild(el('span', 'event__parda event__parda--l'));
      win.appendChild(el('span', 'event__parda event__parda--r'));
      frame.appendChild(win);
      var border = el('img', 'event__border');
      border.src = 'media/event-frame.webp'; border.alt = ''; border.loading = 'lazy'; border.decoding = 'async';
      frame.appendChild(border);
      card.appendChild(frame);

      var info = el('div', 'event__info');
      if (ev.hindi) { var hi = el('p', 'event__hindi', ev.hindi); hi.lang = 'hi'; info.appendChild(hi); }
      info.appendChild(el('h3', 'event__name', ev.name));
      var rule = el('span', 'event__rule'); rule.setAttribute('aria-hidden', 'true');
      info.appendChild(rule);
      var d = parseDate(ev.date);
      if (d) info.appendChild(el('p', 'event__date', d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })));
      if (clock(ev.time)) info.appendChild(el('p', 'event__time', clock(ev.time)));
      if (ev.place) info.appendChild(el('p', 'event__where', ev.place));
      card.appendChild(info);
      grid.appendChild(card);
    });

    var cards = grid.querySelectorAll('.event');
    if (!('IntersectionObserver' in window)) {
      for (var k = 0; k < cards.length; k++) cards[k].classList.add('is-shown');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-shown'); io.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    for (var j = 0; j < cards.length; j++) io.observe(cards[j]);
  }

  /* ---------- the couple's photo album ----------
     A little pile of prints, each a white-bordered photo with a strip of gold tape and its
     caption, lying at its own slight angle. Swipe left (or tap, or the arrow) and the top print
     is tossed aside, then slips back in under the pile, bringing the next one up; swipe right
     brings the last one back on top. As the album scrolls into view the prints drop onto the
     pile one by one. */
  function album(c) {
    var A = c.album || {};
    var photos = list(A.photos).filter(function (p) { return p.image && /^media\/[\w-]+\.(webp|jpe?g|png)$/.test(p.image); });
    var section = document.getElementById('album'), stack = document.getElementById('albumStack');
    if (!section || !stack || !photos.length) return;
    section.hidden = false;
    setOpt('albumSubtitle', A.subtitle);
    setText('albumTitle', A.title);

    var ROT = [-2.5, 3.5, -4.5, 2, -3.5, 4.5, -1.5, 3];
    var prints = photos.map(function (p, i) {
      var pr = el('figure', 'album__print');
      pr.style.setProperty('--rot', ROT[i % ROT.length] + 'deg');
      pr.style.setProperty('--k', photos.length - 1 - i);   // the bottom of the pile lands first
      var img = el('img', 'album__photo');
      img.src = p.image; img.alt = p.caption || ('Photo ' + (i + 1)); img.loading = 'lazy'; img.decoding = 'async';
      pr.appendChild(img);
      pr.appendChild(el('figcaption', 'album__cap', p.caption || ''));
      stack.appendChild(pr);
      return pr;
    });

    var order = prints.slice();   // order[0] lies on top
    var prev = document.getElementById('albumPrev'), next = document.getElementById('albumNext'), count = document.getElementById('albumCount');
    function layout() {
      order.forEach(function (pr, k) {
        pr.style.zIndex = order.length - k;
        pr.classList.toggle('is-top', k === 0);
        pr.setAttribute('aria-hidden', k === 0 ? 'false' : 'true');
      });
      count.textContent = 'Photo ' + (prints.indexOf(order[0]) + 1) + ' of ' + prints.length;
    }
    var busy = false;
    // forward: the top print flies off to the left, then slides back in under the pile
    // back: the bottom print slides out, then comes back in on top
    function turn(forward) {
      if (busy || order.length < 2) return;
      busy = true;
      var pr = forward ? order[0] : order[order.length - 1];
      pr.classList.add('is-out');
      setTimeout(function () {
        if (forward) order.push(order.shift()); else order.unshift(order.pop());
        layout();
        pr.classList.remove('is-out');
        setTimeout(function () { busy = false; }, reduceMotion ? 0 : 350);
      }, reduceMotion ? 0 : 430);
    }
    prev.addEventListener('click', function () { turn(false); });
    next.addEventListener('click', function () { turn(true); });
    prev.hidden = next.hidden = prints.length < 2;
    stack.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); turn(false); }
    });
    var sx = null, sy = 0;
    stack.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    stack.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0);
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) turn(true);
    });
    stack.addEventListener('pointercancel', function () { sx = null; });
    layout();
  }

  /* ---------- the RSVP: a palace jharokha ----------
     A guest writes their name, chooses to come or to send blessings, says how many are coming,
     picks the celebrations, and sends. Replies go to the Sweet Events API through
     rsvp-client.js (rsvp.endpoint in content.js); with no endpoint they stay on the guest's
     own phone (demo). A guest who already replied sees their reply, and can change it. */
  function rsvp(c, guestName) {
    var R = c.rsvp || {};
    var section = document.getElementById('rsvp');
    if (!section) return;
    var $ = function (id) { return document.getElementById(id); };
    if (!window.DreamyRSVP) { section.hidden = true; return; }

    var form = $('rsvpForm'), formWrap = $('rsvpFormWrap'), sending = $('rsvpSending'), done = $('rsvpDone');
    var err = $('rsvpError'), yesBlock = $('rsvpYes'), card = section.querySelector('.rsvp__card');
    var evs = list(c.events).filter(function (e) { return e.key && e.name; });

    // the lines of writing come in one after another as the card scrolls into view
    var lines = section.querySelectorAll('.rs');
    for (var li = 0; li < lines.length; li++) lines[li].style.setProperty('--i', li);

    var by = parseDate(R.deadline);
    if (by) {
      $('rsvpBy').textContent = 'Kindly reply by ' + by.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      $('rsvpBy').hidden = false;
    }

    // guests: − n +
    var max = Math.max(1, Math.min(20, Number(R.maxGuests) || 6));
    var guestsIn = form.elements.guests, val = $('rsvpGuests');
    var steps = form.querySelectorAll('.rstep__btn');
    function setGuests(n, bump) {
      n = Math.max(1, Math.min(max, n | 0 || 1));
      guestsIn.value = n;
      val.textContent = n;
      steps[0].disabled = n <= 1;
      steps[1].disabled = n >= max;
      if (bump && !reduceMotion) { val.classList.remove('is-bump'); void val.offsetWidth; val.classList.add('is-bump'); }
    }
    for (var si = 0; si < steps.length; si++) {
      steps[si].addEventListener('click', function () { setGuests(+guestsIn.value + +this.getAttribute('data-step'), true); });
    }
    setGuests(1);

    // the celebrations, as chips (all chosen to begin with)
    var evBox = $('rsvpEvents');
    evs.forEach(function (ev) {
      var l = el('label', 'rchip');
      var inp = el('input'); inp.type = 'checkbox'; inp.name = 'events'; inp.value = ev.key; inp.checked = true;
      l.appendChild(inp);
      l.appendChild(el('span', null, ev.name));
      evBox.appendChild(l);
    });
    if (evs.length <= 1) $('rsvpEventsWrap').hidden = true;

    // guests and celebrations fold away for a guest who cannot come
    function sync() {
      var yes = form.elements.attending.value === 'yes';
      yesBlock.classList.toggle('is-closed', !yes);
      yesBlock.setAttribute('aria-hidden', yes ? 'false' : 'true');
      var inner = yesBlock.querySelectorAll('input, button');
      for (var k = 0; k < inner.length; k++) inner[k].tabIndex = yes ? 0 : -1;
      if (yes) setGuests(+guestsIn.value);
    }
    var radios = form.querySelectorAll('input[name="attending"]');
    for (var ri = 0; ri < radios.length; ri++) radios[ri].addEventListener('change', sync);
    sync();
    if (guestName) form.elements.name.value = guestName;
    form.elements.name.addEventListener('input', function () { form.elements.name.classList.remove('is-invalid'); err.textContent = ''; });

    var STORE = 'padharo-sa:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
    var api = window.DreamyRSVP.create({ endpoint: R.endpoint, siteKey: R.turnstileSiteKey, storeKey: STORE, mount: $('rsvpTurnstile') });
    form.addEventListener('focusin', function () { api.prepare().catch(function () {}); }, { once: true });

    // one pane at a time: the old one fades out, then the new one fades up
    var panes = [formWrap, sending, done];
    function show(panel, now) {
      var current = panes.filter(function (p) { return !p.hidden; })[0];
      if (current === panel) return wait(0);
      function swap() {
        panes.forEach(function (p) { p.classList.remove('is-leaving'); p.hidden = p !== panel; });
        if (scenesOn && window.ScrollTrigger) window.ScrollTrigger.refresh();
      }
      if (now || reduceMotion || !current) { swap(); return wait(0); }
      current.classList.add('is-leaving');
      return wait(280).then(swap);
    }
    // keep the card's top in view when it changes height under the guest
    function keepInView() {
      var r = card.getBoundingClientRect();
      if (r.top >= -window.innerHeight * .1 && r.top < window.innerHeight * .5) return;
      var y = window.scrollY + $('rsvpTitle').getBoundingClientRect().top - window.innerHeight * .1;
      if (lenis) lenis.scrollTo(y, { duration: 1 });
      else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    function showDone(data, live) {
      var yes = data.attending === 'yes';
      var name = String(data.name || '').trim().split(/\s+/)[0];
      $('rsvpThanks').textContent = yes ? 'Padharo sa, ' + name : 'Dhanyavaad, ' + name;
      var picked = evs.filter(function (ev) { return (data.events || []).indexOf(ev.key) !== -1; }).map(function (ev) { return ev.name; });
      $('rsvpNote').textContent = yes
        ? 'We have kept ' + (data.guests > 1 ? data.guests + ' places' : 'a place') + ' for you' + (picked.length && evs.length > 1 ? ' at the ' + joinAnd(picked) : '') + '. We can’t wait to welcome you.'
        : 'Thank you for letting us know. Your blessings will be with us on the day.';
      $('rsvpCopy').hidden = !api.editLink();
      done.classList.toggle('is-live', !!live);
      return show(done, !live).then(function () {
        if (live) { done.focus({ preventScroll: true }); keepInView(); }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.textContent = '';
      var fd = new FormData(form);
      var data = {
        name: String(fd.get('name') || '').trim(),
        attending: fd.get('attending'),
        guests: Number(fd.get('guests')) || 1,
        events: evs.length === 1 ? [evs[0].key] : fd.getAll('events'),
        message: String(fd.get('message') || '').trim()
      };
      if (!data.name) {
        var nm = form.elements.name;
        nm.classList.remove('is-invalid'); void nm.offsetWidth; nm.classList.add('is-invalid');
        err.textContent = 'Please write your name, so we know whom to welcome.';
        nm.focus();
        return;
      }
      if (data.attending === 'yes' && evs.length && !data.events.length) { err.textContent = 'Choose at least one celebration you will join.'; return; }
      if (data.attending === 'no') { data.guests = 0; data.events = []; }

      var btn = form.querySelector('.rsend');
      btn.disabled = true;
      var reply = api.send(data, { couple: NAMES.join(' & '), submittedAt: new Date().toISOString() })
        .then(function () { return null; }, function (er) { return er; });
      show(sending).then(function () {
        keepInView();
        return Promise.all([reply, wait(reduceMotion ? 0 : 1300)]);
      }).then(function (res) {
        btn.disabled = false;
        var failed = res[0];
        if (failed) {
          show(formWrap);
          err.textContent = failed.userMessage || 'We could not send your reply just now. Please try again in a moment.';
          return;
        }
        showDone(data, true);
      });
    });

    $('rsvpEdit').addEventListener('click', function () {
      show(formWrap).then(function () { form.elements.name.focus({ preventScroll: true }); });
    });
    var toastT = 0;
    function toast(text) {
      var t = $('rsvpToast');
      t.textContent = text; t.hidden = false;
      clearTimeout(toastT);
      toastT = setTimeout(function () { t.hidden = true; }, 3200);
    }
    $('rsvpCopy').addEventListener('click', function () {
      var link = api.editLink();
      if (!link) return;
      var copied = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(link) : Promise.reject();
      copied.then(function () { toast('Link copied – open it on any phone to change your reply'); },
        function () { window.prompt('Copy this link to change your reply later:', link); });
    });

    // a guest who already replied sees their reply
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

  /* ---------- the album, the RSVP card and the closing words rise in as they scroll into view (they simply show where IntersectionObserver is missing) ---------- */
  function reveal() {
    var els = document.querySelectorAll('.details__block, .rsvp__card, .finale__words');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    for (var i = 0; i < els.length; i++) { els[i].classList.add('rv'); io.observe(els[i]); }
  }

  /* ---------- the pavilion fits its details ----------
     The pavilion is its picture (media/mandap.webp) down to row 2280, then a seamless 300-row
     stretch of its carved pillars repeated as needed, then the picture's last 127 rows, which
     the tapering ending continues. The lower pillars repeat every 300 rows, so when the details
     need less room the picture is shown shorter by one or two whole bands (--cut, rows taken
     out above row 2281, where the cut is invisible); when they need more, whole stretches are
     added. Measured again whenever the details change size or the screen turns. */
  /* ---------- the carved wall reaches down to the mandap ----------
     The wall (.hall__art) runs from the top of the palace page to just past the mandap's
     canopy (row 520 of its 793 px wide picture), where its own lower part has melted into the
     ivory; measured again whenever the celebrations or the mandap change size. */
  /* ---------- the background music ----------
     The shehnai (music in content.js) takes over as the door video's own music fades: primed
     inside the guest's tap on the door (phones only allow sound that a tap starts), then
     faded in from MUSIC_AT. It plays through once and fades away (the fade is in the file).
     It runs through the same AudioContext as the bell (sound.js), so its fades are smooth on
     iPhones too; without Web Audio it fades the element's own volume instead. The round
     button pauses it with a short fade, or plays it again (from the start once it has ended).
     It rests while the page is hidden (another tab, the phone locked). */
  function makeMusic() {
    var M = C.music || {};
    var el = document.getElementById('music'), btn = document.getElementById('musicBtn');
    var none = { prime: function () {}, begin: function () {} };
    if (!M.src || !el || !btn) return none;
    var LEVEL = Math.max(0, Math.min(1, M.volume === undefined ? 0.5 : Number(M.volume) || 0));
    var fade = null, primed = false, begun = false, on = false, hiddenAway = false, stopT = 0, volRaf = 0;

    // fade to a level over some seconds
    function to(level, seconds) {
      if (fade) { fade(level, seconds); return; }
      cancelAnimationFrame(volRaf);
      var from = el.volume, t0 = performance.now(), ms = Math.max(1, seconds * 1000);
      (function step(now) {
        var k = Math.min(1, (now - t0) / ms);
        try { el.volume = from + (level - from) * k; } catch (e) {}
        if (k < 1) volRaf = requestAnimationFrame(step);
      })(t0);
    }
    function state(isOn) {
      on = isOn;
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      btn.setAttribute('aria-label', isOn ? 'Pause the music' : 'Play the music');
      btn.classList.toggle('is-off', !isOn);
    }
    function play(fromStart, seconds) {
      clearTimeout(stopT);
      if (fromStart) { try { el.currentTime = 0; } catch (e) {} }
      if (!fade) try { el.volume = 0; } catch (e) {}
      if (window.DoorSound && window.DoorSound.resume) window.DoorSound.resume();
      var p = el.play();
      if (p && p.catch) p.catch(function () { state(false); });
      to(LEVEL, seconds);
      state(true);
    }
    function stop(seconds) {
      to(0, seconds);
      clearTimeout(stopT);
      stopT = setTimeout(function () { el.pause(); }, seconds * 1000 + 60);
      state(false);
    }

    btn.addEventListener('click', function () {
      if (on) stop(0.6);
      else play(el.ended || (el.duration && el.currentTime >= el.duration - 0.3), 0.9);
    });
    el.addEventListener('ended', function () { state(false); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (on && !el.paused) { hiddenAway = true; el.pause(); } }
      else if (hiddenAway) { hiddenAway = false; if (on) play(false, 0.8); }
    });

    return {
      // inside the tap: load it, and wake it once silently so it may play later on its own
      prime: function (sound) {
        if (primed) return;
        primed = true;
        el.src = M.src;
        el.preload = 'auto';
        fade = sound && sound.music ? sound.music(el) : null;
        el.muted = true;
        var p = el.play();
        var settle = function () { if (!begun) { el.pause(); try { el.currentTime = 0; } catch (e) {} } el.muted = false; };
        if (p && p.then) p.then(settle, function () { el.muted = false; });
        else settle();
      },
      // the shehnai fades in (once)
      begin: function (seconds) {
        if (begun || !primed) return;
        begun = true;
        btn.hidden = false;
        play(true, seconds || 3);
      }
    };
  }

  /* ---------- the dhol fills with gold as the guest scrolls ----------
     The clip over the gold dhol (#dholFill) rises from the drum's lowest point (y 37.6) to
     its top (y 14.6) as the page is scrolled from top to bottom, easing after the
     scroll so it fills smoothly; once full, the drum glows (.is-full). */
  function dholFill() {
    var rect = document.getElementById('dholFill'), btn = document.getElementById('musicBtn');
    if (!rect || !btn) return;
    var BASE = 37.6, HEIGHT = 23, target = 0, shown = 0, raf = 0;   // the drum's lowest point and height, in its drawing units
    function paint() {
      rect.setAttribute('y', (BASE - HEIGHT * shown).toFixed(2));
      rect.setAttribute('height', (HEIGHT * shown).toFixed(2));
      btn.classList.toggle('is-full', shown > .985);
    }
    function ease() {
      shown += (target - shown) * .09;
      if (Math.abs(target - shown) < .0006) shown = target;
      paint();
      raf = shown === target ? 0 : requestAnimationFrame(ease);
    }
    function onScroll() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(1, window.scrollY / Math.max(1, max)));
      if (reduceMotion) { shown = target; paint(); } else if (!raf) raf = requestAnimationFrame(ease);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    onScroll();
  }

  /* ---------- smoothness: animations rest while their page is off screen ----------
     The birds, the diyas, the petals, the glimmer on the water, the button's sheen… keep
     running even where nobody can see them. Each page's own animations pause while it is
     off screen (with a margin, so they are already running as it scrolls in), leaving the
     phone's time for the scrolling itself. */
  function idle() {
    if (!('IntersectionObserver' in window)) return;
    var pages = document.querySelectorAll('.stage, .lake, .hall, .rsvp, .finale');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('is-idle', !en.isIntersecting); });
    }, { rootMargin: '30% 0px 30% 0px' });
    for (var i = 0; i < pages.length; i++) io.observe(pages[i]);
  }

  function wallFit() {
    var hall = document.getElementById('hall'), shrine = document.querySelector('.shrine');
    var content = document.querySelector('.hall__content');
    if (!hall || !shrine) return;
    function topIn(el) {
      var y = 0;
      while (el && el !== hall) { y += el.offsetTop; el = el.offsetParent; }
      return el === hall ? y : null;
    }
    function fit() {
      var y = topIn(shrine);
      if (y === null || !shrine.offsetWidth) return;
      var h = Math.round(y + shrine.offsetWidth / 793 * 520) + 'px';
      if (hall.style.getPropertyValue('--wall-h') !== h) hall.style.setProperty('--wall-h', h);
    }
    if ('ResizeObserver' in window && content) new ResizeObserver(fit).observe(content);
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  }

  function shrineFit() {
    var shrine = document.querySelector('.shrine'), box = document.getElementById('details');
    if (!shrine || !box) return;
    var refresh = 0;
    function fit() {
      var w = shrine.offsetWidth;
      if (!w) return;
      var sv = w / 793, base = 2408, tile = 300;
      // in picture rows: the details start at row 1032 and may run 580 rows on over the
      // tapering ending (its ivory stays wide between its pillars)
      var need = 1032 + box.offsetHeight / sv - 580;
      var cut = need <= base - 600 ? 600 : need <= base - 300 ? 300 : 0;
      var n = cut ? 0 : Math.max(0, Math.ceil((need - base) / tile - 0.02));
      var h = Math.ceil((base - cut + n * tile) * sv) + 'px';
      if (shrine.style.minHeight === h && shrine.style.getPropertyValue('--cut') === String(cut)) return;
      shrine.style.setProperty('--cut', cut);
      shrine.style.minHeight = h;
      // the page below moved: let the scroll-linked scenes measure it again
      if (scenesOn && window.ScrollTrigger) {
        clearTimeout(refresh);
        refresh = setTimeout(function () { window.ScrollTrigger.refresh(); }, 200);
      }
    }
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(fit);
      ro.observe(box);
      ro.observe(shrine);
    }
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  }

  /* ---------- the muhurat and a live countdown to it ----------
     The time in content.js is India time (+05:30), so every guest counts down to the same
     moment wherever they are. Ticks once a second; when the moment comes, the tiles give way
     to "The celebrations have begun". */
  function countdown(dm, tm, label) {
    if (!tm) return;
    var h = +tm[1], min = +tm[2];
    var at = Date.UTC(+dm[1], +dm[2] - 1, +dm[3], h, min) - 330 * 60000;   // IST → UTC
    var shown = ((h + 11) % 12 + 1) + ':' + ('0' + min).slice(-2) + (h < 12 ? ' AM' : ' PM');
    setText('time', shown);
    setText('timeLabel', label);
    var muhurat = document.getElementById('muhurat');
    if (muhurat) muhurat.hidden = false;

    var box = document.getElementById('countdown'), done = document.getElementById('countdownDone');
    if (!box) return;
    var cells = {};
    ['d', 'h', 'm', 's'].forEach(function (k) { cells[k] = box.querySelector('[data-cd="' + k + '"]'); });
    var pad = function (n) { return ('0' + n).slice(-2); };
    var timer = 0;
    function tick() {
      var left = Math.max(0, at - Date.now());
      if (!left) {
        box.hidden = true;
        if (done) done.hidden = false;
        clearInterval(timer);
        return;
      }
      var s = Math.floor(left / 1000);
      cells.d.textContent = Math.floor(s / 86400);
      cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
      cells.m.textContent = pad(Math.floor(s % 3600 / 60));
      cells.s.textContent = pad(s % 60);
    }
    box.hidden = false;
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------- order of the words appearing ---------- */
  function stagger() {
    var items = document.querySelectorAll(
      '.card .invocation, .card .guest, .card .names .name, .card .names .parents, .card .names .and'
    );
    for (var i = 0; i < items.length; i++) {
      items[i].classList.add('rise');
      items[i].style.setProperty('--i', i);
    }
  }

  /* ---------- a few rose petals drifting down over the card ---------- */
  function petals() {
    var box = document.getElementById('petals');
    if (!box || reduceMotion) return;
    var count = 9;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      var size = 1.8 + Math.random() * 1.6;
      p.style.setProperty('--x', (4 + (92 / count) * i + Math.random() * 6).toFixed(1) + '%');
      p.style.setProperty('--s', 'calc(' + size.toFixed(2) + ' * var(--u))');
      p.style.setProperty('--d', (9 + Math.random() * 7).toFixed(1) + 's');
      p.style.setProperty('--delay', (2.4 + Math.random() * 9).toFixed(1) + 's');
      p.style.setProperty('--drift', 'calc(' + (Math.random() * 24 - 12).toFixed(1) + ' * var(--u))');
      p.style.setProperty('--r', Math.round(240 + Math.random() * 360) * (Math.random() < .5 ? -1 : 1) + 'deg');
      box.appendChild(p);
    }
  }

  /* ---------- the door ---------- */
  function door() {
    var stage = document.getElementById('stage');
    var door = document.getElementById('door');
    var video = document.getElementById('doorVideo');
    var skip = document.getElementById('skip');
    var started = false, opened = false, stopped = false, safety = 0, stall = 0, retried = false, watching = false;
    var sound = window.DoorSound;
    var music = makeMusic();
    var MUSIC_AT = Math.max(0, Number((C.music || {}).startAt) || 6.8);

    // The video never leaves the screen. The details start appearing over it at 0:05
    // while it still plays, and at 0:08 it simply pauses there as the background.
    var REVEAL = 5.0;
    var END = 8.0;

    // Sounds, timed to the video: the bell starts to sway at about 2.3 s and swings
    // back at about 3.6 s; birds arrive as the evening view opens behind the doors.
    var CUES = [
      { t: 2.4, play: function (wait) { sound.bell(wait, 1); } },
      { t: 2.7, play: function (wait) { sound.birds(wait, 13); } },
      { t: 3.6, play: function (wait) { sound.bell(wait, 0.5); } }
    ];

    // follows the video frame by frame (or every screen refresh where that isn't available)
    function watch(now, frame) {
      if (stopped) { watching = false; return; }
      var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
      if (t >= REVEAL) open(false);
      if (sound && !video.paused) {
        CUES.forEach(function (c) {
          if (!c.done && t >= c.t - 0.15) { c.done = true; if (t < c.t + 0.5) c.play(c.t - t); }
        });
      }
      // the shehnai fades in under the door's own music as it draws to a close
      if (t >= MUSIC_AT) music.begin(3);
      // let the video's own sound settle in its last half second instead of cutting off
      if (t > END - 0.6) { try { video.volume = Math.max(0, Math.min(1, (END - t) / 0.6)); } catch (e) {} }
      if (t >= END - 0.5 / 24) { stopAtEnd(); watching = false; return; }
      next();
    }
    function next() {
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
      else requestAnimationFrame(function () { watch(); });
    }

    // 0:08 – just pause. The paused frame stays on screen: nothing is swapped, nothing blinks.
    function stopAtEnd() {
      if (stopped) return;
      stopped = true;
      video.pause();
      open(false);
      music.begin(2);
    }

    // Only if the video really can't play: show the 0:08 picture instead, and log why
    // (open the browser console to see it).
    function giveUp(reason) {
      if (window.console) console.warn('[door] showing the invitation without the video: ' + reason);
      stopped = true;
      try { video.pause(); } catch (e) {}
      open(true);
      if (started) music.begin(1.5);
    }

    // Shows the invitation's details over the video. `backup` also fades in the 0:08
    // picture, for when the video isn't there to stay on screen.
    function open(backup) {
      if (backup) stage.classList.add('is-fallback');
      if (opened) return;
      opened = true;
      clearTimeout(safety);
      if (backup) clearTimeout(stall);
      stage.classList.add('is-open');
      root.classList.add('is-scroll');      // the lake view below can now be scrolled to
      // the heavy set-up waits for the reveal's first frame
      afterPaint(function () {
        warmUp();                           // load and decode every picture below, before any scroll
        scenes();                           // …and scrolling to it is now a film
      });
      skip.hidden = true;
      door.setAttribute('aria-hidden', 'true');
      door.removeAttribute('tabindex');
    }

    function start() {
      if (started) return;
      started = true;
      door.classList.add('is-playing');
      skip.hidden = false;
      // sound has to be switched on inside the tap itself
      if (sound && !sound.unlock()) sound = null;
      music.prime(sound);                   // …and so does the music, though it starts later
      // have the last-frame picture decoded and ready before the video ends
      var still = document.getElementById('cardBg');
      if (still && still.decode) still.decode().catch(function () {});
      // the video failed to load earlier (e.g. a dropped connection): try once more
      if (video.error || video.networkState === 3 /* NETWORK_NO_SOURCE */) { retried = true; video.load(); }
      // if playback never begins at all, don't leave the guest stuck on the door
      safety = setTimeout(function () { giveUp('the video did not start within 20 s'); }, 20000);
      play();
    }

    function play() {
      var played;
      try { played = video.play(); } catch (e) { giveUp('play() threw ' + e); return; }
      if (played && played.catch) {
        played.catch(function (err) {
          // some browsers refuse sound; try once more silently
          video.muted = true;
          var again = video.play();
          if (again && again.catch) again.catch(function (e2) { giveUp('play() was refused: ' + (e2 && e2.name) + ' / ' + (err && err.name)); });
        });
      }
    }

    door.addEventListener('click', start);
    door.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); }
    });
    // Skip jumps ahead, so here a short fade to the 0:08 picture is expected
    skip.addEventListener('click', function () {
      if (sound) sound.fadeOut(1.8);
      stopped = true;
      try { video.pause(); } catch (e) {}
      open(true);
      music.begin(1.5);
    });

    // normally the watcher pauses the video at 0:08; 'ended' is only a backstop
    // (the last frame simply stays on screen)
    video.addEventListener('ended', stopAtEnd);
    // errors from the <video> and from its <source>s (capture phase: they don't bubble)
    video.addEventListener('error', function (e) {
      if (stopped) return;
      var sources = video.getElementsByTagName('source');
      if (e.target !== video) {
        // a <source> could not be used; the browser moves on to the next one by itself
        if (window.console) console.warn('[door] could not use ' + e.target.getAttribute('src'));
        if (e.target !== sources[sources.length - 1]) return;
      } else if (sources.length > 1) {
        // the chosen file loaded but would not decode: drop it and switch to the other format
        for (var i = 0; i < sources.length; i++) {
          if (sources[i].src === video.currentSrc) {
            if (window.console) console.warn('[door] ' + sources[i].getAttribute('src') + ' would not decode (MediaError ' + (video.error && video.error.code) + '), trying the other format');
            sources[i].parentNode.removeChild(sources[i]);
            video.load();
            if (started) play();
            return;
          }
        }
      }
      if (!started) return;
      if (!retried) { retried = true; video.load(); play(); return; }
      giveUp('no video format could be played (MediaError ' + (video.error ? video.error.code : 'none') + ')');
    }, true);
    // slow connection: show a spinner and wait; only give up after a long stall
    video.addEventListener('waiting', function () {
      door.classList.add('is-waiting');
      clearTimeout(stall);
      if (started) stall = setTimeout(function () { giveUp('the video stalled for 25 s'); }, 25000);
    });
    video.addEventListener('playing', function () {
      door.classList.remove('is-waiting');
      clearTimeout(safety);
      clearTimeout(stall);
      if (started && !watching) { watching = true; next(); }
    });

    // …/#open goes straight to the card (handy for previews and screenshots)
    if (location.hash === '#open') { started = stopped = true; door.classList.add('is-playing'); open(true); }
  }

  /* ---------- scrolling down to the lake ---------- */
  function lake() {
    var stage = document.getElementById('stage');
    var section = document.getElementById('lake');
    if (!section) return;

    var items = section.querySelectorAll('.lrise');
    for (var i = 0; i < items.length; i++) items[i].style.setProperty('--i', i);

    // the date rises in when the gold frame (below the couple) is about a quarter into view
    function show() { section.classList.add('is-in'); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { show(); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(section.querySelector('.panel') || section);
    } else show();

    // the "Scroll" cue bows out as soon as the guest starts scrolling
    window.addEventListener('scroll', function onScroll() {
      if (window.scrollY > 24) {
        stage.classList.add('is-scrolled');
        window.removeEventListener('scroll', onScroll);
      }
    }, { passive: true });
  }

  /* ---------- no blinking while scrolling ----------
     The pictures below the first view are marked loading="lazy" so the door video gets the
     connection first. The moment the doors open, they are all fetched and fully decoded –
     the <img>s and the pictures used as CSS backgrounds – while the guest is still on the
     first view, so none of them has to load (and flash in) once the guest scrolls. */
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    var imgs = document.querySelectorAll('.lake img, .hall img, .finale img');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      img.loading = 'eager';
      if (img.decode) img.decode().catch(function () {});
    }
    ['frame', 'shrine-end', 'shrine-tile', 'garch-l', 'garch-r', 'garch-beam-l', 'garch-beam-r', 'garch-crown', 'garch-fill-l', 'garch-fill-r', 'wall-tile', 'rsvp-sky', 'rsvp-frame']
      .forEach(function (name) {
        var pic = new Image();
        pic.src = 'media/' + name + '.webp';
        if (pic.decode) pic.decode().catch(function () {});
      });
  }

  /* ---------- scroll-linked scenes (GSAP + ScrollTrigger, see "Scroll-linked scenes" in style.css) ----------
     Each layer is moved by GSAP itself, following the guest's own scrolling – never taking
     it over – with a soft lag (scrub), and eased so it settles gently; scrolling back plays
     it all in reverse. The palace and the water never move, so the reflection always meets
     the view above, and the gold frame always lands exactly on the golden arch.
       1. as the lake scrolls in: the words and ornaments drift off the palace view, the gold
          date frame rises up over the water, and the date appears line by line
       2. as the palace wall scrolls in: the carved wall rises a little slower than the page,
          and the mandap glides up into its place
     On a computer, Lenis also smooths the mouse wheel (phones keep their own touch scrolling).
     Started when the doors open: until then the lake and the wall aren't in the page, so
     nothing below the first view could be measured. Without GSAP, for guests who prefer less
     motion, and on low-end phones, the page simply scrolls as before. */
  var scenesOn = false, lenis = null;
  function scenes() {
    var G = window.gsap, ST = window.ScrollTrigger;
    if (scenesOn || !G || !ST || reduceMotion || lite) return;
    var $ = function (s) { return document.querySelector(s); };
    var lake = $('#lake'), panel = $('.panel'), hall = $('#hall'), shrine = $('.shrine');
    if (!lake || !panel) return;
    scenesOn = true;

    G.registerPlugin(ST);
    // phones: the address bar sliding in and out must not re-measure the scenes (avoids jank)
    ST.config({ ignoreMobileResize: true });
    root.classList.add('st');

    // the mouse wheel glides on a computer; touch scrolling is left to the phone itself
    if (window.Lenis && finePointer) {
      lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: false });
      lenis.on('scroll', ST.update);
      G.ticker.add(function (t) { lenis.raf(t * 1000); });
      G.ticker.lagSmoothing(0);
    }

    // distances as a share of the screen's height, worked out again if the screen changes
    var vh = function (f) { return function () { return f * window.innerHeight; }; };
    var SCRUB = 1.4;   // seconds the scenes take to catch up with the finger: a soft glide

    // 1. the lake scrolls in (its top travels from the screen's bottom to its top)
    var tl = G.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: lake, start: 'top bottom', end: 'top top', scrub: SCRUB, invalidateOnRefresh: true }
    });
    // far back: the gold arch outline, bells and haze lift away slowly
    tl.to('.frame--back', { y: vh(-.05), opacity: .55, ease: 'sine.inOut', duration: 1 }, 0);
    // the words leave in turn, each a little faster, as if nearer
    [['.words > .group--top', 0, -.07], ['.words > .names', .1, -.11]]
      .forEach(function (w) {
        tl.to(w[0], { y: vh(w[2]), opacity: 0, ease: 'sine.in', duration: .55 }, w[1]);
      });
    // in front: the bougainvillea drifts up and out (through `translate`, keeping its sway)
    tl.fromTo('.flowers--top', { '--fx': '0px', '--fy': '0px' }, {
      '--fx': function () { return .04 * window.innerWidth + 'px'; },
      '--fy': function () { return -.06 * window.innerHeight + 'px'; },
      ease: 'sine.inOut', duration: 1
    }, 0);
    tl.to('.petals', { opacity: 0, duration: .8 }, 0);
    // the couple's chhatri rises a little out of the water as the lake comes up
    var couple = $('.couple');
    if (couple) {
      tl.fromTo(couple, { y: vh(.04), scale: .97, opacity: .3 }, {
        y: 0, scale: 1, opacity: 1, ease: 'power2.out', duration: 1
      }, 0);
    }

    // 1b. below the couple, the gold date frame rises up through the water as it comes into
    // view, slowing as it lands (its top 14% down the screen); its offset kept to whole
    // pixels: a fraction shows a faint seam in the frame picture
    var tlp = G.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top 14%', scrub: SCRUB, invalidateOnRefresh: true }
    });
    tlp.fromTo(panel, { y: vh(.06), scale: .96 }, {   // a short rise, so it stays close under the couple
      y: 0, scale: 1, ease: 'power2.out', duration: 1,
      modifiers: { y: function (v) { return Math.round(parseFloat(v)) + 'px'; } }
    }, 0);
    // …and the date appears line by line as it settles
    tlp.fromTo('.lake .lrise', { opacity: 0, y: function (i, el) { return el.parentNode.clientWidth * .04; } }, {
      opacity: 1, y: 0, ease: 'power2.out', duration: .22, stagger: .045
    }, .5);

    // 2. the palace wall scrolls in: the carved wall rises a little slower than the page…
    var wall = $('.hall__wall');
    if (hall && wall) {
      G.fromTo(wall, { y: vh(-.08) }, {
        y: 0, ease: 'none',
        scrollTrigger: { trigger: hall, start: 'top bottom', end: 'top top', scrub: SCRUB, invalidateOnRefresh: true }
      });
    }
    // …and the mandap glides up into its place, growing very slightly
    if (shrine) {
      G.fromTo(shrine, { y: vh(.12), scale: .96 }, {
        y: 0, scale: 1, ease: 'power2.out',
        scrollTrigger: { trigger: shrine, start: 'top bottom', end: 'top 20%', scrub: SCRUB, invalidateOnRefresh: true }
      });
    }
    ST.refresh();
  }

  ready(function () {
    // the "Scroll" cue glides down to the lake (the page's own smooth scrolling is off while
    // ScrollTrigger measures it)
    var cue = document.getElementById('scrollCue');
    if (cue) cue.addEventListener('click', function (e) {
      var lake = document.getElementById('lake');
      if (!lake || !lake.scrollIntoView) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(lake, { duration: 2, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
      else lake.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    fill();
    // endless shimmers redraw on every frame, so they only run near the screen (see style.css)
    window.DV.onScreen(document.querySelectorAll('.event, .rsend'), 'is-near');
    window.DV.pauseOffscreen('#card, body > section');
    reveal();
    shrineFit();
    wallFit();
    idle();
    dholFill();
    stagger();
    petals();
    door();
    lake();
  });
})();
