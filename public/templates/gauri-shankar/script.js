/* Gauri Shankar – tap the velvet curtains, they draw apart onto Shiv ji and Parvati ji,
   and the invitation appears over the parchment. The film stops on its last frame, which
   keeps breathing (lanterns, halos, petals, gold dust). Then one continuous walk down:
   a carved balcony rises in front of the gods, Shiv ji's and Parvati ji's hands reach for
   each other, a lotus blooms around the date, golden lotus vines link the celebrations,
   and the walk ends at a lotus pond at dusk.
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
  // runs fn after `ms`, then when the browser next has a quiet moment
  function idle(fn, ms) {
    setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 1500 }); else fn();
    }, ms);
  }
  // a computer's mouse or trackpad (Lenis smooths its wheel; phones keep their own touch scrolling)
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- small helpers ---------- */
  var C = window.INVITE || {};
  var SVGNS = 'http://www.w3.org/2000/svg';
  var ORDER = Array.isArray(C.order) && C.order.length === 2 ? C.order : ['groom', 'bride'];
  function pair(obj) { obj = obj || {}; return [String(obj[ORDER[0]] || ''), String(obj[ORDER[1]] || '')]; }
  var NAMES = pair(C.couple);
  var PARENTS = pair(C.parents);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
    return n;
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
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function joinAnd(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : (a[0] || ''); }
  function rnd(a, b) { return a + Math.random() * (b - a); }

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

  /* ---------- fill in the couple's details from content.js ---------- */
  function fill() {
    var c = C;
    week();
    setText('first', NAMES[0]);
    setText('second', NAMES[1]);
    setOpt('firstParents', PARENTS[0]);
    setOpt('secondParents', PARENTS[1]);
    if (NAMES[0] && NAMES[1]) document.title = NAMES[0] + ' & ' + NAMES[1] + ' · Shubh Vivah';

    setText('curtainGreeting', c.curtainGreeting);
    setText('curtainHint', c.curtainHint);
    setOpt('om', c.om);
    setOpt('invocation', c.invocation);
    setOpt('blessing', c.blessing);

    // the union: the two hands
    setOpt('unionHindi', c.unionHindi);
    setOpt('unionLine', c.unionLine);
    setOpt('unionNote', c.unionNote);
    var photo = document.getElementById('couplePhoto');
    if (photo && c.couplePhoto && /^media\/[\w-]+\.(webp|jpe?g|png|avif)$/.test(c.couplePhoto)) photo.src = c.couplePhoto;

    // the lotus: the date
    setOpt('dateTitle', c.dateTitle);
    setOpt('dateLabel', c.dateLabel);
    setOpt('tithi', c.tithi);
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(c.date || '');
    if (m) {
      var d = new Date(+m[1], +m[2] - 1, +m[3]);
      setText('weekday', d.toLocaleDateString('en-GB', { weekday: 'long' }));
      setText('day', ('0' + d.getDate()).slice(-2));
      setText('month', d.toLocaleDateString('en-GB', { month: 'long' }));
      setText('year', d.getFullYear());
      countdown(m, /^(\d{1,2}):(\d{2})$/.exec(c.time || ''), c.timeLabel);
    }

    // the celebrations
    setOpt('eventsIntro', c.eventsIntro);
    setText('eventsTitle', c.eventsTitle);
    events(c.events);

    // the venue
    setOpt('venueLabel', c.venueLabel);
    setText('venue', c.venue);
    setOpt('venueNote', c.venueNote);
    setText('mapLabel', c.mapLabel);
    var map = document.getElementById('venueMap');
    if (map && c.mapUrl && /^https:\/\//.test(c.mapUrl)) { map.href = c.mapUrl; map.hidden = false; }

    // personal links: …/?to=The%20Sharma%20Family
    var to = '';
    try { to = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60); } catch (e) {}
    if (to) {
      var guest = document.getElementById('guest');
      guest.textContent = to;
      guest.hidden = false;
      var small = document.querySelector('.curtain__hint-small');
      if (small) small.textContent = to;
    }

    rsvp(c, to);

    addToCalendar();

    setText('closing', c.closing);
    setOpt('closingFrom', c.closingFrom);
    setOpt('hashtag', c.hashtag);
  }

  /* ---------- the celebrations: one gold lotus arch each, along the thread ---------- */
  /* ---------- the celebrations: one painted page each ----------
     Each celebration is a page with its watercolour painting, its day, time and place; a lotus
     with the numeral's gold coin sits on the golden thread above it. As the page scrolls into
     view the painting paints itself in: a pale wash at the centre of the paper spreads outwards
     like water soaking in, the colour deepening and the edges sharpening, and the words rise in.
     All driven by --open (0 blank paper, 1 finished painting): scrubbed by scroll in scenes(),
     or eased in. */
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  function events(evs) {
    var box = document.getElementById('eventsList');
    if (!box) return;
    list(evs).forEach(function (ev, n) {
      if (!ev.name) return;
      var num = ROMAN[n] || String(n + 1);
      var item = el('article', 'chapter');
      // between the chapters: a golden lotus vine with jhumka bells (media/lotus-vine.webp),
      // growing down from its top lotus as the chapter comes in
      var mark = el('span', 'chapter__mark');
      mark.setAttribute('aria-hidden', 'true');
      var vine = el('img', 'chapter__vine');
      vine.src = 'media/lotus-vine.webp'; vine.alt = ''; vine.loading = 'lazy'; vine.decoding = 'async';
      vine.width = 260; vine.height = 761;
      mark.appendChild(vine);
      item.appendChild(mark);

      var book = el('div', 'book');
      // the page: the painting and the details
      var page = el('div', 'book__page');
      if (ev.image && /^media\/[\w-]+\.(webp|jpe?g|png|avif)$/.test(ev.image)) {
        var pic = el('img', 'book__scene');
        pic.src = ev.image; pic.alt = ''; pic.loading = 'lazy'; pic.decoding = 'async';
        page.appendChild(pic);
      }
      var words = el('div', 'book__words');
      words.appendChild(el('h3', 'book__name', ev.name));
      var rule = el('span', 'book__rule'); rule.setAttribute('aria-hidden', 'true'); rule.appendChild(el('i'));
      words.appendChild(rule);
      var d = parseDate(ev.date), when = [];
      if (d) when.push(d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }));
      if (clock(ev.time)) when.push(clock(ev.time));
      if (when.length) words.appendChild(el('p', 'book__when', when.join(' · ')));
      if (ev.place) words.appendChild(el('p', 'book__where', ev.place));
      if (ev.note) words.appendChild(el('p', 'book__note', ev.note));
      page.appendChild(words);
      book.appendChild(page);

      item.appendChild(book);
      box.appendChild(item);
    });
  }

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
    ['d', 'h', 'm', 's'].forEach(function (k) { cells[k] = document.querySelector('[data-cd="' + k + '"]'); });
    var tickEls = document.querySelectorAll('.dial__tick'), rest = document.getElementById('dialRest');
    var pad = function (n) { return ('0' + n).slice(-2); };
    var timer = 0;
    function tick() {
      var left = Math.max(0, at - Date.now());
      if (!left) {
        box.hidden = true;
        if (rest) rest.hidden = true;
        if (done) done.hidden = false;
        clearInterval(timer);
        return;
      }
      var s = Math.floor(left / 1000);
      cells.d.textContent = Math.floor(s / 86400);
      cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
      cells.m.textContent = pad(Math.floor(s % 3600 / 60));
      cells.s.textContent = pad(s % 60);
      // the dial: one gold tick for each second left in this minute
      for (var ti = 0; ti < tickEls.length; ti++) tickEls[ti].classList.toggle('is-on', ti < s % 60 || (s % 60 === 0 && ti === 0));
    }
    box.hidden = false;
    if (rest) rest.hidden = false;
    var lbl = document.getElementById('diyasLabel');
    if (lbl && C.countLabel) { lbl.textContent = C.countLabel; lbl.hidden = false; }
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------- "Add to my calendar": every celebration in one calendar file ----------
     Times in content.js are India time; the file gives them in UTC so every phone shows
     them right wherever the guest lives. Each celebration is entered as two hours long. */
  function addToCalendar() {
    var btn = document.getElementById('addCal');
    if (!btn) return;
    var evs = list(C.events).filter(function (e) { return parseDate(e.date) && /^\d{1,2}:\d{2}$/.test(e.time || ''); });
    if (!evs.length && parseDate(C.date) && C.time) evs = [{ name: 'Wedding', date: C.date, time: C.time, place: C.venue }];
    if (!evs.length) return;
    btn.hidden = false;
    function utc(date, time, plusH) {
      var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date), t = /^(\d{1,2}):(\d{2})$/.exec(time);
      var ms = Date.UTC(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]) - 330 * 60000 + (plusH || 0) * 3600000;
      return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    }
    // calendar text: commas, semicolons and backslashes are escaped, line breaks become \n
    function esc(v) { return String(v || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'); }
    btn.addEventListener('click', function () {
      var who = NAMES.filter(Boolean).join(' & ');
      var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sweet Events//Gauri Shankar//EN', 'CALSCALE:GREGORIAN'];
      evs.forEach(function (e, i) {
        lines.push('BEGIN:VEVENT',
          'UID:' + utc(e.date, e.time) + '-' + i + '@sweetevents.in',
          'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
          'DTSTART:' + utc(e.date, e.time),
          'DTEND:' + utc(e.date, e.time, 2),
          'SUMMARY:' + esc(e.name + (who ? ' · ' + who : '')),
          'LOCATION:' + esc([e.place, C.venueNote].filter(Boolean).join(', ')),
          'END:VEVENT');
      });
      lines.push('END:VCALENDAR');
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (who || 'wedding').replace(/[^\w]+/g, '-').toLowerCase() + '-wedding.ics';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
  }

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

    var STORE = 'gauri-shankar:' + NAMES.join('-') + (R.endpoint ? ':' + R.endpoint : '');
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
      $('rsvpThanks').textContent = yes ? 'Swagat hai, ' + name : 'Dhanyavaad, ' + name;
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

  /* ---------- "has this come up past a line on the screen?" ----------
     Calls fn(el) once for each element whose top has risen above `line` (a share of the screen's
     height from the top), then forgets it. An IntersectionObserver whose box reaches far above the
     screen, so an element a fast fling carries straight past still counts (it is "inside" the box
     above the screen), and nothing is measured on the scroll itself. Without IntersectionObserver,
     a check once per frame while scrolling. */
  function whenPast(els, line, fn) {
    els = [].slice.call(els);
    if (!els.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { io.unobserve(en.target); fn(en.target); }
        });
      }, { rootMargin: '100000px 0px ' + (-(1 - line) * 100).toFixed(0) + '% 0px' });
      els.forEach(function (e) { io.observe(e); });
      return;
    }
    var queued = false;
    function check() {
      queued = false;
      var y = window.innerHeight * line;
      els = els.filter(function (e) {
        if (e.getBoundingClientRect().top < y) { fn(e); return false; }
        return true;
      });
      if (!els.length) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); }
    }
    function onScroll() { if (!queued) { queued = true; requestAnimationFrame(check); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }

  /* ---------- things rise in as they scroll into view ---------- */
  function reveal() {
    // number the lines in each section, so they follow one another
    var groups = document.querySelectorAll('.vow, .utsav__head, .venue, .finale__words');
    for (var g = 0; g < groups.length; g++) {
      var its = groups[g].querySelectorAll('.rv');
      for (var i = 0; i < its.length; i++) its[i].style.setProperty('--i', i);
    }
    // whatever has come up into the lower part of the screen, or has already gone by above it, is shown
    whenPast(document.querySelectorAll('.journey .rv'), .9, function (e) { e.classList.add('is-in'); });
  }

  /* ---------- the wedding's week, and the countdown dial's ticks ---------- */
  function week() {
    var box = document.getElementById('week'), full = document.getElementById('dateFull');
    var day = parseDate(C.date);
    if (!box || !day) return;
    if (full) full.textContent = day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    for (var k = -3; k <= 3; k++) {
      var d = new Date(day.getFullYear(), day.getMonth(), day.getDate() + k);
      var cell = el('span', 'week__day' + (k === 0 ? ' is-day' : ''));
      cell.appendChild(el('i', null, d.toLocaleDateString('en-GB', { weekday: 'short' })));
      cell.appendChild(el('b', null, d.getDate()));
      if (k === 0) {
        // a hand-drawn lotus ring around the day: eight soft petals
        var ring = document.createElementNS(SVGNS, 'svg');
        ring.setAttribute('viewBox', '-50 -50 100 100');
        ring.setAttribute('class', 'week__ring');
        var pd = '';
        for (var p = 0; p < 8; p++) {
          var a0 = p * Math.PI / 4, a1 = a0 + Math.PI / 4, am = (a0 + a1) / 2;
          var r = 38, R = 50;
          pd += (p ? ' L' : 'M') + (Math.cos(a0) * r).toFixed(1) + ' ' + (Math.sin(a0) * r).toFixed(1) +
                ' Q' + (Math.cos(am) * R * 1.12).toFixed(1) + ' ' + (Math.sin(am) * R * 1.12).toFixed(1) + ' ' + (Math.cos(a1) * r).toFixed(1) + ' ' + (Math.sin(a1) * r).toFixed(1);
        }
        var path = document.createElementNS(SVGNS, 'path');
        path.setAttribute('d', pd + ' Z'); path.setAttribute('pathLength', '1');
        ring.appendChild(path);
        cell.appendChild(ring);
      }
      box.appendChild(cell);
    }
    var ticks = document.getElementById('dialTicks');
    if (ticks) {
      var t = '';
      for (var i = 0; i < 60; i++) {
        var ang = i * Math.PI / 30, long = i % 5 === 0;
        var r1 = long ? 36 : 38.5, r2 = 42.5;
        t += '<line class="dial__tick" x1="' + (Math.cos(ang) * r1).toFixed(2) + '" y1="' + (Math.sin(ang) * r1).toFixed(2) + '" x2="' + (Math.cos(ang) * r2).toFixed(2) + '" y2="' + (Math.sin(ang) * r2).toFixed(2) + '"/>';
      }
      ticks.innerHTML = t;
    }
  }

  /* ---------- scroll state: hides the "Scroll" cue once the guest starts scrolling ----------
     (the petals and gold dust that used to drift over the whole walk were a full-screen layer
     animating on top of the scrolling page, which made scrolling lag: removed) */
  function drift() {
    var stage = document.getElementById('stage');
    // (only the first page's own class changes: a class on <html> restyled the whole page mid-scroll)
    var scrolled = null;
    function onScroll() {
      var sc = window.scrollY > 24;
      if (sc !== scrolled) { scrolled = sc; stage.classList.toggle('is-scrolled', sc); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- the living picture on the first page ---------- */
  function alive() {
    if (reduceMotion) return;
    var petals = document.getElementById('petals');
    var count = 12;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.setProperty('--x', (3 + (94 / count) * i + rnd(0, 5)).toFixed(1) + '%');
      p.style.setProperty('--s', rnd(1.8, 3.4).toFixed(2) + 'cqw');
      p.style.setProperty('--d', rnd(9, 15).toFixed(1) + 's');
      p.style.setProperty('--delay', (i % 3 === 0 ? rnd(0, 1.2) : rnd(1.5, 10)).toFixed(1) + 's');
      p.style.setProperty('--drift', rnd(-12, 12).toFixed(1) + 'cqw');
      p.style.setProperty('--r', Math.round(rnd(240, 600)) * (Math.random() < .5 ? -1 : 1) + 'deg');
      petals.appendChild(p);
    }
    var dust = document.getElementById('dust');
    for (var j = 0; j < 14; j++) {
      var m = document.createElement('span');
      m.className = 'mote';
      m.style.setProperty('--x', rnd(28, 72).toFixed(1) + '%');
      m.style.setProperty('--b', rnd(4, 24).toFixed(1) + '%');
      m.style.setProperty('--s', rnd(.7, 1.6).toFixed(2) + 'cqw');
      m.style.setProperty('--d', rnd(5, 9).toFixed(1) + 's');
      m.style.setProperty('--delay', rnd(0, 7).toFixed(1) + 's');
      m.style.setProperty('--drift', rnd(-6, 6).toFixed(1) + 'cqw');
      dust.appendChild(m);
    }
  }

  /* ---------- no blinking while scrolling: load every picture below once the curtains open ---------- */
  var warmed = false;
  function warmUp() {
    if (warmed) return;
    warmed = true;
    // one picture at a time, so decoding them never competes with the first page coming in
    var imgs = [].slice.call(document.querySelectorAll('.journey img'));
    (function nextImg() {
      var im = imgs.shift();
      if (!im) { var f = new Image(); f.src = 'media/lotus-frame.webp'; return; }
      im.loading = 'eager';
      var done = im.decode ? im.decode() : Promise.resolve();
      done.catch(function () {}).then(function () { setTimeout(nextImg, 30); });
    })();
  }

  /* ---------- scroll-linked scenes (GSAP + ScrollTrigger) ----------
     Every movement follows the guest's own scrolling with a soft lag (scrub), and plays
     backwards when they scroll back up. Lenis gently eases wheel and touch scrolling. Without GSAP, for guests who prefer less motion, and on
     low-end phones, everything simply stands in its place. */
  var scenesOn = false, lenis = null;
  function scenes() {
    var G = window.gsap, ST = window.ScrollTrigger;
    var milan = document.getElementById('milan');
    if (scenesOn || !G || !ST || reduceMotion || lite) { return; }
    scenesOn = true;
    G.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });

    // Lenis smooths a computer's wheel only. Phones keep their own touch scrolling: running a finger's
    // scroll through script (syncTouch) always trails the finger a little and felt heavy, even on fast phones
    if (window.Lenis && finePointer) {
      lenis = new window.Lenis({ lerp: .12, smoothWheel: true, syncTouch: false, autoRaf: false });
      lenis.on('scroll', ST.update);
      G.ticker.add(function (t) { lenis.raf(t * 1000); });
      G.ticker.lagSmoothing(0);
    }
    var vh = function (f) { return function () { return f * window.innerHeight; }; };
    var SCRUB = .6;   // a short, soft catch-up: enough to hide a coarse wheel, not so much it feels late

    // 1. the balcony rising in front of the gods: done by the page's own scrolling (sticky .stage, style.css)

    // 2. the hands scattered down the page: each drifts in from its own side as it comes
    //    into view, turning a little as it settles; the glow behind the words settles too
    var accents = document.querySelectorAll('.hand-accent');
    for (var ai = 0; ai < accents.length; ai++) {
      var side = +accents[ai].getAttribute('data-side') || 1;
      G.fromTo(accents[ai], { xPercent: side * 55, rotation: side * 10, opacity: 0 }, {
        xPercent: 0, rotation: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: accents[ai], start: 'top bottom', end: 'top 45%', scrub: SCRUB }
      });
    }


    // 4a. each painting paints itself in once as its page arrives (.chapter.is-in, see reveal()): scrubbing
    //     it with the scroll redrew the painting's wash and colour on every frame, which made scrolling stutter


    ST.refresh();
  }

  /* ---------- the album: photos bloom in through an opening lotus ----------
     Two layers: the photo on show, and the next one above it, hidden behind a lotus-shaped
     mask. To turn, the lotus mask opens from the centre (growing and turning a little) until
     the new photo fills the window, while the old one drifts back, dims and softens. Moves on
     by itself every 5 s while the album is on screen; swipe, tap, arrow keys or the buttons
     turn it by hand. */
  function album() {
    var A = C.album || {};
    var photos = list(A.photos).filter(function (p) { return p.image && /^media\/[\w-]+\.(webp|jpe?g|png|avif)$/.test(p.image); });
    var sec = document.getElementById('album');
    if (!sec || !photos.length) return;
    sec.hidden = false;
    setOpt('albumSubtitle', A.subtitle);
    setText('albumTitle', A.title);
    var stage = document.getElementById('albumStage'), cap = document.getElementById('albumCap');
    var dotsBox = document.getElementById('albumDots'), win = document.getElementById('albumWindow');
    var dots = photos.map(function (p, i) {
      var d = el('span', 'album__dot');
      dotsBox.appendChild(d);
      return d;
    });
    function layer(i, cls) {
      var img = el('img', 'album__photo' + (cls ? ' ' + cls : ''));
      img.src = photos[i].image; img.alt = photos[i].caption || ('Photo ' + (i + 1)); img.decoding = 'async';
      stage.appendChild(img);
      return img;
    }
    // keep the next photos loaded, so a turn never waits
    photos.forEach(function (p) { var im = new Image(); im.src = p.image; });
    var at = 0, cur = layer(0, 'is-on'), busy = false, timer = 0, onScreen = false;
    function mark() {
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === at); });
      cap.textContent = photos[at].caption || '';
    }
    function go(step) {
      if (busy || photos.length < 2) return;
      busy = true;
      at = (at + step + photos.length) % photos.length;
      var next = layer(at, 'is-coming');
      cur.classList.add('is-going');
      sec.classList.remove('is-turning'); void sec.offsetWidth; sec.classList.add('is-turning');
      mark();
      setTimeout(function () {
        next.classList.remove('is-coming'); next.classList.add('is-on');
        if (cur.parentNode) cur.parentNode.removeChild(cur);
        cur = next; busy = false;
      }, reduceMotion ? 50 : 1500);
      restart();
    }
    function restart() {
      clearInterval(timer);
      if (onScreen && !reduceMotion && photos.length > 1) timer = setInterval(function () { if (!document.hidden) go(1); }, 5000);
    }
    document.getElementById('albumPrev').addEventListener('click', function () { go(-1); });
    document.getElementById('albumNext').addEventListener('click', function () { go(1); });
    win.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var sx = null, sy = 0;
    win.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    win.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) go(1);
    });
    win.addEventListener('pointercancel', function () { sx = null; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; restart(); }, { threshold: .35 }).observe(win);
    }
    mark();
    if (photos.length < 2) document.querySelector('.album__nav').hidden = true;
  }

  /* ---------- the ending's hands glide in as they come up the screen ---------- */
  function dropIn() {
    whenPast(document.querySelectorAll('.finale__hands'), .72, function (c) {
      // the hands only set off once both pictures are ready to draw, so they never pop in mid-way
      var imgs = [].slice.call(c.querySelectorAll('img')), met = false;
      var go = function () { if (!met) { met = true; document.getElementById('finale').classList.add('is-met'); } };
      imgs.forEach(function (im) { im.loading = 'eager'; });
      Promise.all(imgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : null; })).then(go);
      setTimeout(go, 1500);
    });
  }

  /* ---------- a golden glow wherever the guest touches ----------
     A tap or click blooms a soft gold ring and a few sparks at that spot. Only on a real tap
     (click), never when a finger starts or moves to scroll, so nothing is drawn over the page
     while it scrolls. All in one fixed layer that never takes a touch, each spark removed when
     its fade ends. */
  function touchGlow() {
    if (reduceMotion) return;
    var box = el('div', 'tglow');
    box.setAttribute('aria-hidden', 'true');
    document.body.appendChild(box);
    function spark(x, y, cls, life) {
      var n = el('span', cls);
      n.style.left = x + 'px'; n.style.top = y + 'px';
      box.appendChild(n);
      setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, life);
      return n;
    }
    function burst(x, y) {
      spark(x, y, 'tglow__ring', 900);
      spark(x, y, 'tglow__core', 700);
      for (var i = 0; i < 7; i++) {
        var p = spark(x, y, 'tglow__spark', 1000);
        var a = Math.random() * Math.PI * 2, d = 22 + Math.random() * 26;
        p.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
        p.style.setProperty('--dy', (Math.sin(a) * d - 8).toFixed(1) + 'px');
      }
    }
    document.addEventListener('click', function (e) { if (e.clientX || e.clientY) burst(e.clientX, e.clientY); }, { passive: true, capture: true });
  }

  /* ---------- the song ----------
     Must be started inside the guest's tap on the curtains (phones block sound otherwise): it
     begins from music.startAt, fades in over two seconds and loops. The film's own sound is turned down
     so the two don't clash. The trishul button pauses or plays it; it also rests while the
     page is in the background. */
  var song = { start: function () {} };
  function makeSong() {
    var M = C.music || {};
    var el = document.getElementById('music'), btn = document.getElementById('musicBtn');
    var none = { start: function () {} };
    if (!el || !btn || !M.src || !/^media\/[\w.-]+\.(mp3|m4a|ogg|wav)$/.test(M.src)) return none;
    el.src = M.src + '?v=61';
    // the song downloads once the page itself has loaded (the curtain film and pictures first)
    window.DV.preloadLater(el);
    var vol = Math.max(0, Math.min(1, Number(M.volume) || .7));
    var from = Math.max(0, Number(M.startAt) || 0);
    // loop back to the start point, not to 0:00
    if (from) {
      el.loop = false;
      el.addEventListener('ended', function () { if (wanted) { try { el.currentTime = from; } catch (e) {} var p = el.play(); if (p && p.catch) p.catch(function () {}); } });
    }
    var fadeRaf = 0, wanted = false;
    function fadeTo(level, secs, done) {
      cancelAnimationFrame(fadeRaf);
      var from = el.volume, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / (secs * 1000));
        try { el.volume = from + (level - from) * k; } catch (e) {}
        if (k < 1) fadeRaf = requestAnimationFrame(step); else if (done) done();
      })(t0);
    }
    function show(on) {
      btn.hidden = false;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Pause the music' : 'Play the music');
    }
    function play() {
      wanted = true;
      try { el.volume = 0; } catch (e) {}
      var p = el.play();
      show(true);
      if (p && p.then) p.then(function () { fadeTo(vol, 2); }, function () { show(false); wanted = false; });
      else fadeTo(vol, 2);
    }
    function pause() {
      wanted = false;
      show(false);
      fadeTo(0, .6, function () { el.pause(); });
    }
    btn.addEventListener('click', function () { if (el.paused || !wanted) play(); else pause(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (!el.paused) el.pause(); }
      else if (wanted) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
    });
    return {
      // inside the tap: from the very beginning
      start: function () {
        try { el.currentTime = from; } catch (e) {}
        // the file may not be ready to seek yet: seek again as soon as it is
        if (from && el.readyState < 1) el.addEventListener('loadedmetadata', function once() { el.removeEventListener('loadedmetadata', once); if (el.currentTime < from) try { el.currentTime = from; } catch (e) {} });
        play();
      }
    };
  }

  /* ---------- the curtains ---------- */
  function curtain() {
    var stage = document.getElementById('stage');
    var curtain = document.getElementById('curtain');
    var video = document.getElementById('film');
    var skip = document.getElementById('skip');
    var started = false, opened = false, stopped = false, safety = 0, stall = 0, retried = false, watching = false;

    // The film never leaves the screen. The words start appearing as the last curtain
    // settles (0:05.4), while it still plays; at its end it simply stays on its last frame.
    var REVEAL = 5.4;
    // how far the curtains have parted: [film time (s), half the gap as a % of the picture's width],
    // measured from the film. The words are uncovered to just inside the gap, so they never show on the velvet.
    var GAP = [[1.4, 0], [1.6, 1.5], [1.8, 2.5], [2.0, 5.5], [2.2, 7], [2.4, 9.5], [2.6, 12.5], [2.8, 15], [3.0, 18.5],
               [3.2, 21.5], [3.4, 25], [3.6, 28.5], [3.8, 31], [4.0, 34], [4.2, 36.5], [4.4, 40.5], [4.6, 44.5], [4.8, 48.5]];
    var card = document.getElementById('card'), parted = false;
    function part(t) {
      if (parted || t < GAP[0][0]) return;
      if (t >= GAP[GAP.length - 1][0]) { parted = true; card.style.clipPath = ''; return; }
      stage.classList.add('is-parting');
      var k = 1;
      while (GAP[k][0] < t) k++;
      var a = GAP[k - 1], b = GAP[k];
      var g = a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]) - 1;
      var side = (50 - Math.max(0, g)).toFixed(2) + '%';
      card.style.clipPath = 'inset(-10% ' + side + ' -10% ' + side + ')';
    }
    function end() { return isFinite(video.duration) && video.duration > 0 ? video.duration : 7.93; }

    function watch(now, frame) {
      if (stopped) { watching = false; return; }
      var t = frame && frame.mediaTime !== undefined ? frame.mediaTime : video.currentTime;
      var END = end();
      part(t);
      if (t >= REVEAL) open(false);
      if (t > END - 0.8) { try { video.volume = Math.max(0, Math.min(1, (END - t) / 0.8)); } catch (e) {} }
      if (t >= END - 1.5 / 24) { stopAtEnd(); watching = false; return; }
      next();
    }
    function next() {
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(watch);
      else requestAnimationFrame(function () { watch(); });
    }
    function stopAtEnd() {
      if (stopped) return;
      stopped = true;
      try { video.pause(); } catch (e) {}
      open(false);
    }
    function giveUp(reason) {
      if (window.console) console.warn('[curtain] showing the invitation without the film: ' + reason);
      stopped = true;
      try { video.pause(); } catch (e) {}
      open(true);
    }

    // shows the invitation over the film, and opens the walk below
    function open(backup) {
      if (backup) {
        var still = document.getElementById('still');
        if (still) still.loading = 'eager';
        stage.classList.add('is-fallback');
      }
      if (opened) return;
      opened = true;
      parted = true;
      card.style.clipPath = '';
      clearTimeout(safety);
      if (backup) clearTimeout(stall);
      stage.classList.add('is-open');
      root.classList.add('is-scroll');
      alive();
      window.DV.adapt(2500);   // once the first view is alive: if this phone can't keep up, the lighter version takes over
      // the heavy set-up waits until the first page is settled and the browser is idle, so nothing
      // competes with the reveal (the balcony only moves once the guest scrolls)
      root.classList.add('is-ready');
      idle(function () { scenes(); warmUp(); }, 600);
      skip.hidden = true;
      curtain.setAttribute('aria-hidden', 'true');
      curtain.removeAttribute('tabindex');
    }

    // while the film plays: lay out the walk below (unseen, the page can't scroll yet) and, once the film
    // has enough of itself loaded, decode its pictures; so the first scroll finds everything ready
    function prepare() {
      root.classList.add('is-ready');
      if (video.readyState >= 4) idle(warmUp, 600);
      else video.addEventListener('canplaythrough', function () { idle(warmUp, 600); }, { once: true });
    }

    function start() {
      if (started) return;
      started = true;
      idle(prepare, 300);
      curtain.classList.add('is-playing');
      skip.hidden = false;
      song.start();
      var still = document.getElementById('still');
      if (still) { still.loading = 'eager'; if (still.decode) still.decode().catch(function () {}); }
      if (video.error || video.networkState === 3 /* NETWORK_NO_SOURCE */) { retried = true; video.load(); }
      safety = setTimeout(function () { giveUp('the film did not start within 20 s'); }, 20000);
      play();
    }
    function play() {
      var played;
      try { played = video.play(); } catch (e) { giveUp('play() threw ' + e); return; }
      if (played && played.catch) {
        played.catch(function (err) {
          video.muted = true;
          var again = video.play();
          if (again && again.catch) again.catch(function (e2) { giveUp('play() was refused: ' + (e2 && e2.name) + ' / ' + (err && err.name)); });
        });
      }
    }

    curtain.addEventListener('click', start);
    curtain.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); }
    });
    skip.addEventListener('click', function () {
      stopped = true;
      try { video.pause(); } catch (e) {}
      open(true);
    });
    video.addEventListener('ended', stopAtEnd);
    video.addEventListener('error', function (e) {
      if (stopped) return;
      var sources = video.getElementsByTagName('source');
      if (e.target !== video) {
        if (window.console) console.warn('[curtain] could not use ' + e.target.getAttribute('src'));
        if (e.target !== sources[sources.length - 1]) return;
      } else if (sources.length > 1) {
        for (var i = 0; i < sources.length; i++) {
          if (sources[i].src === video.currentSrc) {
            sources[i].parentNode.removeChild(sources[i]);
            video.load();
            if (started) play();
            return;
          }
        }
      }
      if (!started) return;
      if (!retried) { retried = true; video.load(); play(); return; }
      giveUp('no film format could be played (MediaError ' + (video.error ? video.error.code : 'none') + ')');
    }, true);
    video.addEventListener('waiting', function () {
      curtain.classList.add('is-waiting');
      clearTimeout(stall);
      if (started) stall = setTimeout(function () { giveUp('the film stalled for 25 s'); }, 25000);
    });
    video.addEventListener('playing', function () {
      curtain.classList.remove('is-waiting');
      clearTimeout(safety);
      clearTimeout(stall);
      if (started && !watching) { watching = true; next(); }
    });

    // …/#open goes straight to the first page (handy for previews and screenshots)
    if (location.hash === '#open') { started = stopped = true; curtain.classList.add('is-playing'); open(true); }
  }

  ready(function () {
    // the "Scroll" cue glides down to the two hands
    var cue = document.getElementById('scrollCue');
    if (cue) cue.addEventListener('click', function (e) {
      var to = document.getElementById('milan');
      if (!to) return;
      e.preventDefault();
      var y = to.getBoundingClientRect().top + window.scrollY + window.innerHeight * .9;
      if (lenis) lenis.scrollTo(y, { duration: 3, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
      else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    fill();
    // the send button's endless shimmer redraws on every frame, so it only runs near the screen (see style.css)
    window.DV.onScreen(document.querySelectorAll('.rsend'), 'is-near');
    // the first view's motes and sparkles, and each part of the walk, pause while far off-screen
    window.DV.pauseOffscreen('#scene, #journey > section');
    reveal();
    dropIn();
    album();
    drift();
    song = makeSong();
    touchGlow();
    curtain();
  });
})();
