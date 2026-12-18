// Resham Safar · a wedding in the Nilgiris.
(() => {
  'use strict';
  const C = window.INVITE, F = C.film, reduce = window.DV.reduce;
  const $ = id => document.getElementById(id);
  const names = C.order.map(key => C.couple[key]).filter(Boolean);
  const events = C.events.filter(e => e.name).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const format = (date, options) => new Intl.DateTimeFormat('en-IN', { timeZone: C.timeZone, ...options }).format(date);
  const time = date => format(date, { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase();
  const behaviour = reduce ? 'auto' : 'smooth';
  const film = $('home'), video = $('film'), pages = $('pages');
  const make = (tag, css, text) => {
    const item = document.createElement(tag);
    if (css) item.className = css;
    if (text) item.textContent = text;
    return item;
  };

  function invitation() {
    document.querySelectorAll('[data-text]').forEach(node => {
      const value = node.dataset.text.split('.').reduce((obj, key) => obj?.[key], C);
      node.hidden = !value;
      node.textContent = value || '';
    });
    document.title = [names.join(' & '), C.dateLong].filter(Boolean).join(' · ');
    const guest = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
    if (guest) {
      $('guest').textContent = /^the\s/i.test(guest) ? guest : 'Dear ' + guest + ',';
      $('guest').hidden = false;
    }
    $('signature').textContent = names.join(' & ');
    C.order.forEach(key => {
      const name = C.couple[key], family = C.families?.[key];
      if (!name) return;
      if ($('names').childElementCount) $('names').append(make('span', 'amp', '&'));
      $('names').append(make('span', '', name));
      if ($('families').childElementCount && C.invitation.joined) {
        $('families').append(make('p', 'join', C.invitation.joined));
      }
      const group = make('div');
      group.append(make('p', 'name', name));
      if (family?.parents) {
        if (family.relation) group.append(make('p', 'place', family.relation));
        group.append(make('p', 'parents', family.parents));
      }
      if (family?.place) group.append(make('p', 'place', family.place));
      $('families').append(group);
    });
  }

  // Fit the complete line inside both the artwork and the visible phone crop.
  function fitWords() {
    const line = $('names');
    const spans = [...line.children];
    const available = Math.min(line.clientWidth, film.clientWidth * .89);
    const gaps = parseFloat(getComputedStyle(line).columnGap) * (spans.length - 1);
    const width = spans.reduce((sum, span) => sum + span.offsetWidth, gaps);
    line.style.transform = 'scale(' + Math.min(1,available / Math.max(1,width)) + ')';
  }

  function scratchDate() {
    if ($('date').hidden) return;
    const button = $('scratch'), date = $('ticket-date');
    const canvas = button.querySelector('canvas'), ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    // Paint the foil once. The fixed drawing size keeps partial scratches on resize.
    const foil = ctx.createLinearGradient(0, 0, width, height);
    ['#c99547','#ffdf8a','#f8cb77','#fff1b1','#e7ac55'].forEach((c,i) => foil.addColorStop(i/4,c));
    ctx.fillStyle = foil;
    ctx.fillRect(0,0,width,height);
    for (let i=0; i<2800; i++) {
      ctx.fillStyle = i%2 ? '#fff9df50' : '#7b460f23';
      ctx.fillRect(Math.random()*width,Math.random()*height,1+Math.random()*5,1);
    }
    button.hidden = false;
    date.setAttribute('aria-hidden','true');
    const hint = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      button.classList.toggle('hinting',entry.isIntersecting);
    });
    hint?.observe(button);

    let pointer, previous, dragged, scaleX, scaleY, done = false, raf = 0;
    function reveal() {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      hint?.disconnect();
      button.classList.add('active');
      date.removeAttribute('aria-hidden');
      if (document.activeElement === button) date.focus({preventScroll:true});
      const hide = () => { button.hidden = true; };
      if (reduce || !button.animate) { hide(); return; }
      // Sweep the last ragged edge away, including for a tap or keyboard activation.
      const edge = x => 'polygon(' + x + '% 0,' + (x+6) + '% 15%,' + (x-3) + '% 36%,' +
        (x+8) + '% 60%,' + (x-5) + '% 82%,' + x + '% 100%,100% 100%,100% 0)';
      const wipe = button.animate([{clipPath:edge(-10)},{clipPath:edge(108)}],
        { duration:dragged ? 340 : 600, easing:'ease-out', fill:'forwards' });
      wipe.finished.then(hide,hide);
    }

    // Sample the brush on a coarse grid, avoiding canvas pixel reads during touch.
    const cells = new Uint8Array(48*12);
    let cleared = 0;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = ctx.lineJoin = 'round';
    function erase() {
      raf = 0;
      ctx.lineWidth = 64;
      ctx.stroke();
      ctx.globalAlpha = .42;
      ctx.lineWidth = 72;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      if (cleared >= cells.length*.34) reveal();
    }
    function point(e) {
      return { x:e.offsetX * scaleX, y:e.offsetY * scaleY };
    }
    function scratch(e) {
      if (done || pointer !== e.pointerId) return;
      const next = point(e), dx = next.x-previous.x, dy = next.y-previous.y;
      const length = Math.hypot(dx,dy);
      // A vertical swipe should scroll without marking the foil.
      if (!dragged && (length < 10 || Math.abs(dy) > Math.abs(dx))) return;
      dragged = true;
      button.classList.add('active');
      ctx.moveTo(previous.x,previous.y);
      ctx.lineTo(next.x,next.y);
      const steps = Math.max(1,Math.ceil(length/12));
      for (let i=0; i<=steps; i++) {
        const x = (previous.x+dx*i/steps)/10, y = (previous.y+dy*i/steps)/10;
        for (let row=Math.max(0,Math.floor(y-3)); row<Math.min(12,y+3); row++) {
          for (let col=Math.max(0,Math.floor(x-3)); col<Math.min(48,x+3); col++) {
            const k = row*48+col;
            if (!cells[k] && (col+.5-x)**2+(row+.5-y)**2 <= 10) {
              cells[k] = 1;
              cleared++;
            }
          }
        }
      }
      previous = next;
      if (!raf) raf = requestAnimationFrame(erase);
    }
    button.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0 || done) return;
      pointer = e.pointerId;
      dragged = false;
      scaleX = width/button.clientWidth;
      scaleY = height/button.clientHeight;
      previous = point(e);
      button.setPointerCapture(pointer);
    };
    button.onpointermove = scratch;
    button.onpointerup = e => {
      scratch(e);
      if (pointer === e.pointerId) pointer = null;
    };
    button.onlostpointercapture = e => { if (pointer === e.pointerId) pointer = null; };
    button.onclick = e => { if (!dragged || !e.detail) reveal(); };
  }

  function schedule() {
    const date = new Date(events.find(e => e.key === C.saveDate.event)?.start);
    const valid = !Number.isNaN(date.getTime());
    const stamp = C.dateLong || (valid ? format(date, {dateStyle: 'long'}) : '');
    $('date').hidden = !stamp;
    $('date-line').textContent = stamp;
    if (valid) {
      $('weekday').textContent = format(date, {weekday:'long'});
      $('weekday').hidden = false;
    }

    const v = C.venue, address = [v.name, v.address].filter(Boolean).join(', ');
    $('venue').hidden = !address && !v.maps;
    if (v.image) $('location').dataset.src = v.image;
    else $('location').hidden = true;
    $('directions').href = /^https?:\/\//i.test(v.maps) ? v.maps :
      'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.maps || address);

    const count = events.length;
    $('celebrations').hidden = !count;
    if (!count) return;
    const track = $('track'), stops = $('stops'), train = $('engine'), panels = $('scenes');
    const last = count - 1;
    $('route').hidden = !last;
    if (!last) document.querySelector('.hint').hidden = true;
    $('route').style.setProperty('--count', count);
    let selected = 0;
    events.forEach((e,i) => {
      const start = new Date(e.start);
      const dated = !Number.isNaN(start.getTime());
      const day = dated ? format(start, {weekday:'long', day:'numeric', month:'long'}) : '';
      const hour = dated ? time(start) : '';
      const article = make('article');
      article.id = 'event-' + e.key;
      const stop = make('button','stop', e.name);
      stop.setAttribute('aria-controls', article.id);
      stop.onclick = () => select(i);
      stops.append(stop);
      if (e.image) {
        const img = make('img');
        img.width = 832; img.height = 468; img.alt = e.alt || ''; img.dataset.src = e.image;
        article.append(img);
      }
      article.append(make('h3','',e.name));
      if (day) {
        const when = make('time','',day + ' · ' + hour);
        when.dateTime = e.start;
        article.append(when);
      }
      if (e.place) article.append(make('p','room',e.place));
      if (e.text) article.append(make('p','prose',e.text));
      panels.append(article);
    });
    function position(n) { train.style.left = (last ? n/last : .5)*100 + '%'; }
    function select(i) {
      const direction = i < selected ? -1 : 1;
      selected = i;
      position(i);
      for (let k = 0; k < count; k++) {
        stops.children[k].setAttribute('aria-pressed', k === i);
        panels.children[k].inert = k !== i;
      }
      const active = panels.children[i], img = active.querySelector('img');
      if (unlocked && img) load(img);
      if (unlocked && !reduce && !DV.lite) {
        active.animate([{transform:'translateX(' + direction*16 + 'px)',opacity:.6},
          {transform:'translateX(0)',opacity:1}],{duration:330,easing:'ease-out'});
      }
    }
    select(0);
    stops.onkeydown = e => {
      const to = {ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:last}[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(Math.max(0,Math.min(last,to)));
      stops.children[selected].focus({preventScroll:true});
    };
    // Only the rail captures horizontal movement. The browser owns vertical swipes.
    let drag;
    function follow(e) {
      if (e.pointerId !== drag?.id) return;
      drag.n = Math.min(last,Math.max(0,(e.clientX-drag.x)/drag.width*last));
      position(drag.n);
    }
    track.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      const box = track.getBoundingClientRect();
      drag = {id:e.pointerId,x:box.left,width:box.width};
      track.setPointerCapture(e.pointerId);
      track.classList.add('drag');
      follow(e);
    };
    track.onpointermove = follow;
    track.onpointerup = e => {
      if (e.pointerId !== drag?.id) return;
      follow(e);
      track.classList.remove('drag');
      select(Math.round(drag.n));
      drag = null;
    };
    track.onlostpointercapture = () => {
      if (!drag) return;
      drag = null;
      track.classList.remove('drag');
      position(selected);
    };
  }

  function album() {
    const photos = C.gallery.filter(pic => pic.photo);
    if (!photos.length) { $('album').hidden = true; return; }
    const photo = $('portrait'), strip = $('prints');
    let current = 0;
    function develop(i) {
      const pic = photos[i];
      current = i;
      photo.dataset.src = pic.photo;
      if (unlocked) photo.src = pic.photo;
      photo.alt = pic.alt || '';
      photo.style.objectPosition = pic.position || 'center';
      $('caption').textContent = pic.caption || '';
      [...strip.children].forEach((b,n) => b.setAttribute('aria-pressed', i === n));
      if (!reduce && !DV.lite && unlocked) {
        photo.animate([{filter:'sepia(1)',opacity:.55},{filter:'sepia(0)',opacity:1}],{duration:520});
      }
    }
    photos.forEach((pic,i) => {
      const button = make('button'), img = make('img');
      button.setAttribute('aria-label','Show photograph ' + (i+1));
      img.dataset.src = pic.photo; img.alt = '';
      button.append(img);
      button.onclick = () => develop(i);
      strip.append(button);
    });
    strip.hidden = $('print').disabled = photos.length === 1;
    $('print').onclick = () => develop((current + 1) % photos.length);
    develop(0);
  }

  function replies() {
    const r = C.rsvp, form = $('reply'), f = form.elements, picks = $('picks');
    const api = DreamyRSVP.create({
      endpoint: r.endpoint, siteKey: r.turnstileSiteKey, mount: $('check'),
      storeKey: 'resham-safar:' + (r.endpoint || location.pathname + names.join('-') + C.dateLong)
    });
    $('demo').hidden = api.connected;
    for (let i = 1; i <= (r.maxGuests || 6); i++) f.guests.add(new Option(i, i));
    for (const e of events) {
      const label = make('label'), box = make('input');
      box.type = 'checkbox'; box.name = 'events'; box.value = e.key; box.checked = true;
      label.append(box, make('span', '', e.name));
      picks.append(label);
    }
    picks.hidden = events.length < 2;
    function sync() {
      $('accepting').hidden = f.attending.value === 'no';
      $('error').textContent = '';
    }
    form.onchange = sync;
    form.addEventListener('focusin', () => api.prepare().catch(() => {}), { once: true });
    function confirmReply(data) {
      if (!data) return;
      f.name.value = data.name; f.attending.value = data.attending;
      f.guests.value = data.guests || 1; f.message.value = data.message || '';
      picks.querySelectorAll('input').forEach(box => {
        box.checked = !data.events?.length || data.events.includes(box.value);
      });
      sync();
      $('thanks').textContent = 'Thank you, ' + data.name.split(/\s+/)[0];
      $('answer').textContent = r[data.attending];
      $('copy').hidden = !api.editLink();
      $('status').textContent = '';
      form.hidden = true; $('answered').hidden = false;
    }
    form.onsubmit = async e => {
      e.preventDefault();
      if ($('send').disabled) return;
      const attending = f.attending.value, yes = attending === 'yes';
      const data = { name: f.name.value.trim(), attending, guests: yes ? Number(f.guests.value) : 0,
        events: yes ? new FormData(form).getAll('events') : [], message: f.message.value.trim() };
      if (!data.name) { $('error').textContent = 'Please enter your name.'; f.name.focus(); return; }
      if (yes && events.length && !data.events.length) {
        $('error').textContent = 'Choose at least one celebration.'; return;
      }
      $('send').disabled = true;
      $('send').textContent = 'Sending…';
      try {
        await api.send(data, { couple: names.join(' & '), submittedAt: new Date().toISOString() });
        confirmReply(data); $('answered').focus();
      } catch (error) {
        $('error').textContent = error.userMessage || 'Please try sending your reply again.';
      } finally {
        $('send').disabled = false;
        $('send').textContent = 'Send my reply';
      }
    };
    $('edit').onclick = () => {
      $('answered').hidden = true; form.hidden = false; f.name.focus();
    };
    $('copy').onclick = async () => {
      const link = api.editLink();
      try { await navigator.clipboard.writeText(link); $('status').textContent = 'Edit link copied.'; }
      catch { $('status').textContent = link; }
    };
    confirmReply(api.saved()?.data);
    api.fromLink().then(saved => confirmReply(saved?.data)).catch(() => {});
  }

  // Native momentum on touchscreens. Smooth wheel scrolling on desktop.
  let lenis, unlocked = false, ended = false, warmed = false, height = innerHeight;
  const illustrations = () => Array.from(pages.querySelectorAll('img[data-src]'));
  function load(img) {
    if (!img.hasAttribute('src')) {
      img.decoding = 'async'; img.src = img.dataset.src;
    }
  }
  function warmUp() {
    if (warmed) return;
    warmed = true;
    const queue = illustrations();
    function scheduleOne() {
      if (!queue.length) return;
      if (window.requestIdleCallback) requestIdleCallback(next, { timeout: 700 });
      else setTimeout(next, 80);
    }
    function next() {
      const img = queue.shift();
      load(img);
      const decoded = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 900))]).then(scheduleOne);
    }
    scheduleOne();
  }
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    film.classList.add('free');
    document.documentElement.classList.remove('locked');
    pages.inert = false;
    scratchDate();
    observe();
    if (!reduce && window.Lenis && matchMedia('(hover:hover) and (pointer:fine)').matches) {
      lenis = new Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, autoRaf: true });
    }
    let away = false;
    function scroll() {
      const y = scrollY;
      if (!ended && y > 0) film.classList.add('scrolled');
      const pastOpening = y > height * .1;
      if (away !== pastOpening) {
        away = pastOpening;
        film.classList.toggle('away', away);
        $('details').inert = away;
      }
      if (!warmed && y > height * .6) warmUp();
    }
    addEventListener('scroll', scroll, { passive: true });
  }

  function observe() {
    if (!window.IntersectionObserver) { warmUp(); return; }
    const images = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        load(entry.target);
        images.unobserve(entry.target);
      }
    }, { rootMargin:'65% 0px' });
    illustrations().forEach(img => images.observe(img));
  }

  const ambience = new Audio();
  ambience.preload = 'none';
  if (F.ambience) ambience.src = F.ambience;

  function audio() {
    if (!C.music?.src) return () => {};
    const song = new Audio(), button = $('music');
    song.loop = true;
    song.preload = 'none';
    song.src = C.music.src + (C.music.startAt ? '#t=' + C.music.startAt : '');
    if (!DV.lite && !reduce) DV.preloadLater(song);
    function play() {
      button.hidden = false;
      song.play().catch(() => {});
    }
    function reflect() {
      button.setAttribute('aria-pressed', String(!song.paused));
      button.setAttribute('aria-label', song.paused ? 'Play music' : 'Pause music');
    }
    song.onplay = song.onpause = reflect;
    button.onclick = () => {
      if (song.paused) play();
      else { song.pause(); ambience.pause(); }
    };
    let resume = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { resume = !song.paused; song.pause(); ambience.pause(); }
      else if (resume) play();
    });
    return play;
  }

  function opening() {
    const startMusic = audio();
    const skip = $('skip');
    let ready = false, broken = false, playing = false, rolling = false, written = false;
    function arrive() {
      if (ready) return;
      ready = true;
      film.classList.add('ready');
      load($('last'));
      if (!reduce && !ended && !DV.lite) video.preload = 'auto';

      document.fonts.ready.then(fitWords);
      new ResizeObserver(() => { height = film.clientHeight; fitWords(); }).observe(film);
    }
    function write() {
      if (written) return;
      written = true;
      unlock();
      film.classList.add('written');
    }
    function finish(keepFrame) {
      if (ended) return;
      ended = true;
      arrive();
      video.pause();
      ambience.pause();
      $('open').hidden = true;
      skip.hidden = true;
      if (!keepFrame) {
        const last = $('last');
        const showLast = () => film.classList.add('fallback');
        if (last.complete && last.naturalWidth) showLast();
        else last.addEventListener('load', showLast, {once:true});
      }
      write();
      film.classList.add('open');
      warmUp();
      DV.adapt(1500);
    }
    function timing(t) {
      if (t >= F.openAt) unlock();
      if (t >= F.writeAt) {
        skip.hidden = true;
        write();
      }
    }
    function frame(now, data) {
      if (ended) return;
      if (!rolling && !video.paused && video.readyState >= 2 && (data || video.currentTime > 0)) {
        rolling = true;
        film.classList.add('rolling');
      }
      timing(data?.mediaTime ?? video.currentTime);
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(frame);
      else requestAnimationFrame(frame);
    }
    function fail() {
      broken = true;
      if (playing) finish(false);
    }
    video.addEventListener('error', fail);
    video.querySelector('source:last-child').addEventListener('error', fail);
    video.addEventListener('ended', () => finish(true));
    video.addEventListener('timeupdate', () => {
      if (playing && !ended && scrollY >= height) timing(video.currentTime);
    });
    $('open').onclick = () => {
      if (playing || ended) return;
      startMusic();
      arrive();
      if (reduce || broken || video.error || video.networkState === 3) { finish(false); return; }
      playing = true;
      $('open').hidden = true;
      if (F.ambience) ambience.play().catch(() => {});
      film.classList.add('playing');
      video.play().catch(fail);
      frame();
      setTimeout(() => { if (!ended) skip.hidden = false; }, 1100);
    };
    skip.onclick = () => finish(false);
    $('details').onclick = e => {
      e.preventDefault();
      if (lenis) lenis.scrollTo($('couple'), { duration: 1.6 });
      else $('couple').scrollIntoView({ behavior: behaviour });
    };
    const section = $(location.hash.slice(1));
    if (section && pages.contains(section)) {
      finish(false);
      document.fonts.ready.then(() => section.scrollIntoView({ behavior: 'instant' }));
      // A tap activates audio on touch screens. Scrolling alone should stay silent.
      document.addEventListener('click', startMusic, { once: true });
    } else {
      scrollTo(0, 0);
      const first = $('first');
      if (first.decode) first.decode().then(arrive, arrive);
      else if (first.complete) arrive();
      else first.addEventListener('load', arrive);
      setTimeout(arrive, 4000);
    }
  }

  history.scrollRestoration = 'manual';
  document.documentElement.classList.add('locked');
  invitation();
  schedule();
  album();
  replies();
  opening();
})();
