// Mogra Jhula · a still opening, the supplied film, then native vertical scrolling.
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

  // The dynamic arch grows with the greeting. The fixed film and closing page
  // instead need long names to fit inside the wall between the chains.
  function fitWords() {
    for (const node of document.querySelectorAll('#names span:not(.amp), .farewell')) {
      node.style.removeProperty('font-size');
      const name = node.parentElement.id === 'names';
      const ratio = name ? $('names').clientWidth / node.offsetWidth : node.clientHeight / node.scrollHeight;
      if (ratio > 0 && ratio < 1) node.style.fontSize = parseFloat(getComputedStyle(node).fontSize) * ratio * .97 + 'px';
    }
  }

  function schedule() {
    const wedding = events.find(e => e.key === C.saveDate.event);
    const when = new Date(wedding?.start);
    if (!Number.isNaN(when.getTime())) {
      $('weekday').textContent = format(when, { weekday: 'long' });
      $('wedding-time').textContent = time(when);
      const units = ['Days', 'Hours', 'Mins'].map(label => {
        const unit = make('span'), amount = make('b');
        unit.append(amount, label);
        $('countdown').append(unit);
        return amount;
      });
      function update() {
        const now = new Date(), left = Math.ceil((when - now) / 60000);
        if (left > 0) {
          const values = [Math.floor(left / 1440), Math.floor(left / 60) % 24, left % 60];
          units.forEach((node, i) => node.textContent = String(values[i]).padStart(2, '0'));
        } else {
          $('countdown').textContent = format(now) === format(when) ? C.saveDate.onDay : C.saveDate.after;
        }
      }
      update();
      setInterval(update, 30000);
    } else $('date').hidden = !C.dateLong;

    $('celebrations').hidden = !events.length;
    for (const e of events) {
      const article = make('article', 'ceremony');
      const title = make('h3', '', e.name);
      title.id = 'event-' + e.key;
      article.setAttribute('aria-labelledby', title.id);
      if (e.image) {
        const img = make('img', 'art');
        img.alt = e.alt || ''; img.width = img.height = 622; img.dataset.src = e.image;
        article.append(img);
      }
      article.append(title);
      if (e.text) article.append(make('p', 'line', e.text));
      const start = new Date(e.start);
      if (!Number.isNaN(start.getTime())) {
        const date = make('time');
        date.dateTime = e.start;
        date.append(make('span', 'label', format(start, { weekday: 'long' })),
          format(start, { day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + time(start));
        article.append(date);
      }
      if (e.place) article.append(make('p', 'room', e.place));
      $('ceremonies').append(article);
    }
    const v = C.venue || {}, query = [v.name, v.address].filter(Boolean).join(', ');
    $('venue').hidden = !query && !v.maps;
    if (v.image) $('location').dataset.src = v.image;
    else $('location').hidden = true;
    $('directions').href = /^https?:\/\//i.test(v.maps) ? v.maps :
      'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.maps || query);
  }

  function swingReveal() {
    const push = $('push'), date = $('wedding-date'), options = C.saveDate;
    if (!options.hint || !$('countdown').children.length) {
      push.remove();
      return;
    }
    if (reduce && options.tapHint) push.querySelector('.hint span').textContent = options.tapHint;
    const seat = push.querySelector('.seat'), chains = push.querySelectorAll('.chain');
    let guide, drag, ignoreClick = false, released = false;
    date.inert = true;
    push.hidden = false;
    if (!reduce && 'IntersectionObserver' in window) {
      guide = new IntersectionObserver(([entry]) => {
        push.classList.toggle('guiding', entry.isIntersecting);
      }, { threshold: .35 });
      guide.observe(push);
    }

    // Two parallel chains keep the seat level. Length is in percent of the square.
    const length = 26.2;
    function pose(angle) {
      const x = length * Math.sin(angle), y = length * (Math.cos(angle) - 1);
      seat.style.transform = 'translate3d(' + x + '%, ' + y + '%, 0)';
      for (const chain of chains) chain.style.transform = 'rotate(' + -angle + 'rad)';
    }
    function reveal() {
      released = true;
      guide?.disconnect();
      date.inert = false;
      if (document.activeElement === push) date.focus({ preventScroll: true });
      push.hidden = true;
    }
    // Keep the information available even when the decorative cutouts fail.
    push.addEventListener('error', reveal, true);
    function release(angle) {
      if (released) return;
      if (reduce) { reveal(); return; }
      released = true;
      guide?.disconnect();
      push.classList.add('leaving');
      const start = performance.now();
      const impulse = Math.sign(angle || 1) * (.4 - Math.abs(angle));
      function swing(now) {
        if (push.hidden) return;
        const t = (now - start) / 1000;
        pose(Math.exp(-1.5 * t) * (angle * Math.cos(5 * t) + impulse * Math.sin(5 * t)));
        if (t >= .97 && date.inert) {
          push.classList.add('fading');
          date.inert = false;
        }
        if (t < 1.45) requestAnimationFrame(swing);
        else reveal();
      }
      requestAnimationFrame(swing);
    }

    // Leave vertical pans and pinch zoom with the browser, even over the seat.
    push.onpointerdown = e => {
      if (released || !e.isPrimary || e.button !== 0) return;
      ignoreClick = false;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, width: push.clientWidth, angle: 0 };
      push.setPointerCapture(e.pointerId);
    };
    push.onpointermove = e => {
      if (e.pointerId !== drag?.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!ignoreClick) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
        ignoreClick = true;
        if (Math.abs(dy) >= Math.abs(dx)) { drag = null; return; }
        push.classList.add('pulling');
      }
      drag.angle = .4 * Math.tanh(dx / (drag.width * .105));
      if (!reduce) pose(drag.angle);
    };
    push.onpointerup = push.onpointercancel = push.onlostpointercapture = e => {
      if (e.pointerId !== drag?.id) return;
      const angle = drag.angle;
      drag = null;
      push.classList.remove('pulling');
      if (e.type === 'pointerup' && Math.abs(angle) >= .13) release(angle);
      else if (angle && !reduce) pose(0);
    };
    push.onclick = e => {
      if (!ignoreClick || !e.detail) release(0);
    };
  }

  function album() {
    const photos = C.gallery.filter(pic => pic.photo), track = $('photos');
    if (!photos.length) { $('album').hidden = true; return; }
    photos.forEach(pic => {
      const img = make('img');
      img.dataset.src = pic.photo; img.alt = pic.alt || '';
      if (pic.position) img.style.objectPosition = pic.position;
      track.append(img);
    });
    let at = 0, stride = 0;
    function show(i) {
      at = Math.max(0, Math.min(photos.length - 1, i));
      $('prev').disabled = at === 0;
      $('next').disabled = at === photos.length - 1;
      $('photo-number').textContent = (at + 1) + ' / ' + photos.length;
    }
    function go(i) {
      show(i);
      track.scrollTo({ left: at * stride, behavior: behaviour });
    }
    show(0);
    document.querySelector('.browse').hidden = photos.length < 2;
    new ResizeObserver(() => {
      stride = (track.scrollWidth - track.clientWidth) / Math.max(1, photos.length - 1);
      if (stride) track.scrollLeft = at * stride;
    }).observe(track);
    track.addEventListener('scroll', () => {
      if (stride) {
        const i = Math.round(track.scrollLeft / stride);
        if (i !== at) show(i);
      }
    }, { passive: true });
    $('prev').onclick = () => go(at - 1);
    $('next').onclick = () => go(at + 1);
    track.onkeydown = e => {
      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault(); go(at + (e.key === 'ArrowLeft' ? -1 : 1));
      }
    };
  }

  function replies() {
    const r = C.rsvp, form = $('reply'), f = form.elements, picks = $('picks');
    const api = DreamyRSVP.create({
      endpoint: r.endpoint, siteKey: r.turnstileSiteKey, mount: $('check'),
      storeKey: 'mogra-jhula:' + (r.endpoint || location.pathname + names.join('-') + C.dateLong)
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

  // Preserve native touch momentum. Only desktops use the housewarming wheel smoothing.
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

  // Ambari's paper glides behind the whole invitation. Measure only at layout
  // changes, including the RSVP form changing height and the fonts settling.
  function paperScroll() {
    if (reduce) return;
    const paper = $('parchment'), track = $('ceremonies');
    const scenes = Array.from(track.children, (node, i) => ({ node, side: i % 2 ? 1 : -1 }));
    const clamp = x => Math.max(0, Math.min(1, x));
    let start, distance, travel, viewport, paperY, lastTime, raf;

    function layout() {
      viewport = paper.parentElement.offsetHeight;
      start = pages.getBoundingClientRect().top + scrollY;
      distance = Math.max(1, pages.offsetHeight - viewport);
      travel = Math.max(0, paper.offsetHeight - viewport);
      const top = track.getBoundingClientRect().top + scrollY;
      for (const scene of scenes) scene.top = top + scene.node.offsetTop;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      draw(performance.now(), true);
    }
    function draw(now, instant = false) {
      const y = scrollY;
      const dt = Math.min(64, Math.max(0, now - lastTime));
      const step = instant ? 1 : 1 - Math.exp(-dt / 130);
      lastTime = now;
      const goal = -travel * clamp((y - start) / distance);
      paperY = instant ? goal : paperY + (goal - paperY) * step;
      let moving = Math.abs(goal - paperY) > .2;
      if (!moving) paperY = goal;
      paper.style.transform = 'translate3d(0,' + paperY.toFixed(2) + 'px,0)';

      // The ceremony and its words move together. Return through the same
      // positions on the way back, without taking over touch or wheel input.
      for (const scene of scenes) {
        const progress = clamp((y + viewport - scene.top) / (viewport * .65));
        const target = (1 - progress) ** 3;
        if (scene.amount === target) continue;
        let k = instant ? target : scene.amount + (target - scene.amount) * step;
        if (Math.abs(k - target) < .001) k = target;
        else moving = true;
        scene.amount = k;
        scene.node.style.transform = k ? 'translate3d(' + (scene.side * k * 20) + '%, ' + (k * 42) + 'px, 0)' : '';
        scene.node.style.opacity = k ? String(1 - k) : '';
      }
      if (!instant) raf = moving ? requestAnimationFrame(draw) : 0;
    }
    function scroll() {
      if (raf) return;
      lastTime = performance.now();
      raf = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(layout);
    for (const el of [film, pages, paper, paper.parentElement, track]) observer.observe(el);
    addEventListener('scroll', scroll, { passive: true });
    layout();
  }

  function observe() {
    const items = [...illustrations(), ...pages.querySelectorAll('.reveal')];
    function show(node) {
      if (node.tagName === 'IMG') load(node);
      else node.classList.add('seen');
    }
    if (!('IntersectionObserver' in window)) { items.forEach(show); return; }
    function observer(margin) {
      return new IntersectionObserver((entries, io) => {
        for (const entry of entries) if (entry.isIntersecting) {
          show(entry.target); io.unobserve(entry.target);
        }
      }, { rootMargin: margin });
    }
    const images = observer('55% 0px'), words = observer('0px 0px -7%');
    items.forEach(node => {
      if (node.tagName === 'IMG') images.observe(node);
      else if (reduce) show(node);
      else words.observe(node);
    });
  }

  function audio() {
    if (!C.music?.src) return () => {};
    const song = new Audio(), button = $('music');
    song.loop = true;
    song.preload = 'none';
    song.src = C.music.src + (C.music.startAt ? '#t=' + C.music.startAt : '');
    if (!DV.lite) DV.preloadLater(song);
    function play() {
      button.hidden = false;
      song.play().catch(() => {});
    }
    function reflect() {
      button.setAttribute('aria-pressed', String(!song.paused));
      button.setAttribute('aria-label', song.paused ? 'Play music' : 'Pause music');
    }
    song.onplay = song.onpause = reflect;
    button.onclick = () => song.paused ? play() : song.pause();
    let resume = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { resume = !song.paused; song.pause(); }
      else if (resume) play();
    });
    return play;
  }

  function opening() {
    const startMusic = audio();
    const stage = film.querySelector('.stage'), skip = $('skip');
    for (const [key, value] of Object.entries({x:F.ringX, y:F.ringY, ring:F.ringSize, 'text-y':F.textY})) {
      stage.style.setProperty('--' + key, value * 100 + '%');
    }
    let ready = false, broken = false, playing = false, rolling = false, written = false;
    function arrive() {
      if (ready) return;
      ready = true;
      film.classList.add('ready');
      load($('last'));
      if (!reduce && !ended) video.preload = 'auto';
      observe();
      paperScroll();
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
      skip.hidden = true;
      if (!keepFrame) film.classList.add('fallback');
      write();
      film.classList.add('open');
      warmUp();
      DV.adapt(1500);
    }
    function timing(t) {
      if (t >= F.openAt) unlock();
      if (t >= F.writeAt) write();
    }
    function frame(now, data) {
      if (ended) return;
      if (!rolling && !video.paused && video.readyState >= 2) {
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
      if (reduce || broken || video.error || video.networkState === 3) { finish(false); return; }
      playing = true;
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
  swingReveal();
  album();
  replies();
  opening();
})();
