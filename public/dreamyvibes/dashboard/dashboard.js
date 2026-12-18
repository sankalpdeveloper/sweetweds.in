/*
  DreamyVibes · RSVP dashboard
  ----------------------------
  Opened with the couple's private link:  /dashboard/?i=<slug>#key=<dashboard key>
  A dashboard with a password asks for it once on each device. The server then hands
  this device a long random "device pass", which is kept here and sent to the API as
  "Authorization: Bearer <device pass>", so the same link opens without the password
  next time. The link's key never stays in the address bar, and is not kept after sign-in.
  Every guest-written value is shown with textContent, never as HTML.
*/
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const POLL_MS = 20000;

  /* ---------- who is this for ---------- */
  /* /dashboard/?demo is the sample dashboard linked from the homepage: made-up replies kept in this page's memory,
     never sent anywhere and never saved. Every button works on them (see "sample dashboard" below). It is open to
     everyone, with no password. So is /dashboard/ on its own (typed in, or shared without "?demo"): with no couple
     named in the address there is nothing private to open, so it shows the sample too. A couple's own dashboard
     (?i=<their names>) still needs its private link and password. */
  const named = (new URLSearchParams(location.search).get('i') || '').trim().toLowerCase();
  const DEMO = new URLSearchParams(location.search).has('demo') || !named;
  const slug = DEMO ? 'sample' : named;
  if (DEMO && !new URLSearchParams(location.search).has('demo')) {
    history.replaceState(null, '', location.pathname + '?demo');   // so a reload or a shared copy stays the sample
  }
  const TOKEN_STORE = `dv-dashboard-session:${slug}`;   // the device pass
  const KEY_STORE = `dv-dashboard:${slug}`;              // older versions kept the link's key here
  const PENDING_KEY = `dv-dashboard-key:${slug}`;        // the link's key, only until the password is entered
  const read = (store, name) => { try { return store.getItem(name) || ''; } catch (_) { return ''; } };
  const write = (store, name, value) => { try { store.setItem(name, value); } catch (_) { /* private mode: kept in memory */ } };
  const drop = (store, name) => { try { store.removeItem(name); } catch (_) { /* ignore */ } };

  let token = DEMO ? '' : read(localStorage, TOKEN_STORE);
  let pendingKey = '';
  const fromHash = DEMO ? '' : new URLSearchParams(location.hash.slice(1)).get('key');
  if (DEMO) {
    /* nothing to sign in to */
  } else if (fromHash) {
    pendingKey = fromHash;
    write(sessionStorage, PENDING_KEY, fromHash);        // survives a reload until the password is entered
    history.replaceState(null, '', location.pathname + location.search);
  } else {
    pendingKey = read(sessionStorage, PENDING_KEY) || read(localStorage, KEY_STORE);
  }

  /* ---------- state ---------- */
  let inv = null;
  let replies = [];
  let version = null;
  let lastChecked = 0;
  let online = true;
  let busy = false;
  const filters = { q: '', status: 'all', event: '' };

  /* ---------- formatting ---------- */
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const shortDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const fullDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  const num = new Intl.NumberFormat('en-IN');
  function ago(iso) {
    const t = Date.parse(iso);
    if (Number.isNaN(t)) return '';
    const diff = (t - Date.now()) / 1000, a = Math.abs(diff);
    if (a < 45) return 'just now';
    if (a < 3600) return rtf.format(Math.round(diff / 60), 'minute');
    if (a < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
    if (a < 86400 * 7) return rtf.format(Math.round(diff / 86400), 'day');
    return shortDate.format(new Date(t));
  }
  const plural = (n, one, many) => `${num.format(n)} ${n === 1 ? one : many}`;
  const eventName = k => (inv.events.find(e => e.key === k) || { name: k }).name;

  /* ---------- API ---------- */
  class AuthError extends Error {}
  async function api(path, { method = 'GET', body, raw = false } = {}) {
    if (DEMO) {
      await new Promise(r => setTimeout(r, 220));   /* a moment's pause, like a real save */
      return sample.handle(path, method, body);
    }
    let res;
    try {
      res = await fetch(`/dreamyvibes/api/owner/${encodeURIComponent(slug)}${path}`, {
        method,
        headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
        cache: 'no-store'
      });
    } catch (_) {
      throw new Error('You seem to be offline. Check your connection and try again.');
    }
    if (res.status === 401) throw new AuthError();
    if (raw && res.ok) return res;
    let data = {};
    try { data = await res.json(); } catch (_) { /* empty body */ }
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  }

  /* ---------- sample dashboard: a stand-in for the server, in memory only ----------
     The same couple as the homepage's picture of a dashboard. A new reply "arrives" a few seconds after
     opening, to show how replies appear on their own. */
  const sample = DEMO && (() => {
    const EVENTS = [['haldi', 'Haldi'], ['mehendi', 'Mehendi'], ['sangeet', 'Sangeet'], ['wedding', 'Wedding'], ['reception', 'Reception']];
    const KEY = { H: 'haldi', M: 'mehendi', S: 'sangeet', W: 'wedding', R: 'reception' };
    /* name, coming (1/0), guests, celebrations by initial, note, minutes ago, changed minutes ago */
    const ROWS = [
      ['Rahul Sharma', 1, 3, 'SWR', '', 2],
      ['Priya Patel', 0, 0, '', 'We will be abroad that week, sending you both all our love!', 18],
      ['Aarav Mehta', 1, 2, 'HMSWR', 'Cannot wait for the sangeet!', 64],
      ['Sneha & Vikram Iyer', 1, 2, 'SWR', '', 140],
      ['The Bansal Family', 1, 4, 'HMSWR', 'Grandma is coming too, please keep a chair near the front.', 205, 30],
      ['Kabir Khanna', 1, 1, 'SW', '', 290],
      ['Meera Joshi', 1, 2, 'MSW', 'Will there be mehendi for guests as well?', 420],
      ['Dev Malhotra', 0, 0, '', 'So sorry to miss it. Congratulations!', 610],
      ['Ananya Rao', 1, 1, 'HMSWR', '', 780],
      ['The Agarwal Family', 1, 5, 'WR', '', 1020],
      ['Rohan & Isha Desai', 1, 2, 'SWR', 'Arriving the evening before.', 1340],
      ['Neha Kapoor', 1, 1, 'MSW', '', 1600],
      ['Arjun Nair', 1, 2, 'WR', '', 2100, 900],
      ['Simran Gill', 0, 0, '', '', 2650],
      ['The Reddy Family', 1, 4, 'HSWR', 'Two of us are vegetarian.', 3200],
      ['Karan Verma', 1, 1, 'SWR', '', 3900],
      ['Tanvi & Aditya Kulkarni', 1, 2, 'HMSWR', 'Counting the days!', 4700],
      ['Farhan Qureshi', 1, 2, 'WR', '', 5600],
      ['Pooja Singh', 1, 3, 'MSW', '', 6900],
      ['Nikhil Bhatia', 0, 0, '', 'Exams that week, I am so sorry.', 8200],
      ['The Chopra Family', 1, 6, 'HMSWR', '', 9800],
      ['Riya & Sameer Ahuja', 1, 2, 'SWR', '', 11600]
    ];
    const at = mins => new Date(Date.now() - mins * 60000).toISOString();
    let nextId = 0;
    const make = ([name, yes, guests, evs, message, mins, changed]) => ({
      id: `sample-${++nextId}`, name, attending: yes ? 'yes' : 'no', guests: yes ? guests : 0,
      events: yes ? [...evs].map(c => KEY[c]) : [], message, createdAt: at(mins), updatedAt: at(changed ?? mins)
    });
    let list = ROWS.map(make);
    const info = {
      title: 'Ishaan & Tara', dateLabel: 'Saturday, 6 February 2027',
      events: EVENTS.map(([key, name]) => ({ key, name })),
      isOpen: true, version: 1, notifyMode: 'each', notifyEmail: 'ishaan.tara@example.com', emailEnabled: true
    };
    const copy = r => ({ ...r, events: [...r.events] });
    const csvCell = v => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = () => {
      const lines = [['Name', 'Reply', 'Guests', ...info.events.map(e => e.name), 'Note', 'Replied on', 'Last changed']];
      [...list].sort((a, b) => (a.attending === b.attending ? a.name.localeCompare(b.name) : a.attending === 'yes' ? -1 : 1))
        .forEach(r => lines.push([r.name, r.attending === 'yes' ? 'Attending' : 'Not attending', String(r.guests),
          ...info.events.map(e => (r.events.includes(e.key) ? 'Yes' : '')), r.message,
          fullDate.format(new Date(r.createdAt)), r.updatedAt !== r.createdAt ? fullDate.format(new Date(r.updatedAt)) : '']));
      return '﻿' + lines.map(c => c.map(csvCell).join(',')).join('\r\n') + '\r\n';
    };
    return {
      handle(path, method, body) {
        if (path === '') return { invitation: { ...info }, responses: list.map(copy) };
        if (path === '/dreamyvibes/version') return { version: info.version };
        if (path === '/dreamyvibes/export.csv') return new Response(csv(), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
        if (path === '/dreamyvibes/settings') { Object.assign(info, body); info.version++; return { invitation: { ...info } }; }
        const id = (path.match(/^\/rsvp\/(.+)$/) || [])[1];
        const old = list.find(r => r.id === id);
        if (!old) throw new Error('That reply is no longer here.');
        info.version++;
        if (method === 'DELETE') { list = list.filter(r => r !== old); return {}; }
        const yes = body.attending === 'yes';
        const reply = { ...old, ...body, guests: yes ? body.guests : 0, events: yes ? body.events : [], updatedAt: new Date().toISOString() };
        list = list.map(r => (r === old ? reply : r));
        return { reply: copy(reply) };
      },
      arrive() {
        const r = make(['The Kapoor Family', 1, 5, 'HMSWR', 'Our whole family is coming. See you soon!', 0]);
        list.unshift(r);
        info.version++;
      }
    };
  })();

  /* ---------- page states ---------- */
  function showNotice(title, text, { retry = false, code } = {}) {
    $('#unlock').hidden = true;
    $('#skeleton').hidden = true;
    $('#app').hidden = true;
    $('#live').hidden = true;
    $('#notice-title').textContent = title;
    const p = $('#notice-text');
    p.textContent = text;
    if (code) { p.append(' '); const c = document.createElement('code'); c.textContent = code; p.append(c); }
    $('#notice-retry').hidden = !retry;
    $('#notice').hidden = false;
  }
  function showAuthError() {
    drop(localStorage, TOKEN_STORE);
    token = '';
    stopPolling();
    // the device pass was refused (link replaced, signed out elsewhere): start over with the link's key if we still have it
    if (pendingKey) return signIn('');
    showNotice('This link is not working', 'The dashboard link may be incomplete, or a newer one has replaced it. Ask DreamyVibes for a fresh link.');
  }

  /* ---------- sign in ---------- */
  function showUnlock(message = '') {
    $('#skeleton').hidden = true;
    $('#app').hidden = true;
    $('#live').hidden = true;
    $('#notice').hidden = true;
    $('#unlock-error').textContent = message;
    $('#unlock').hidden = false;
    $('#unlock-password').focus({ preventScroll: true });
  }

  // Trade the link's key (and password, if there is one) for a device pass.
  // With no password: either the invitation needs none (we are in), or we ask for it.
  async function signIn(password) {
    let res, data = {};
    try {
      res = await fetch(`/dreamyvibes/api/owner/${encodeURIComponent(slug)}/unlock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: pendingKey, password }),
        cache: 'no-store'
      });
      data = await res.json().catch(() => ({}));
    } catch (_) {
      return password ? showUnlock('You seem to be offline. Check your connection and try again.')
        : showNotice('We could not open your dashboard', 'You seem to be offline. Check your connection and try again.', { retry: true });
    }
    if (res.ok && data.needsPassword) return showUnlock();
    if (res.ok && data.token) {
      token = data.token;
      write(localStorage, TOKEN_STORE, token);
      drop(sessionStorage, PENDING_KEY);
      drop(localStorage, KEY_STORE);
      pendingKey = '';
      $('#unlock').hidden = true;
      $('#skeleton').hidden = false;
      return load();
    }
    if (password) return showUnlock(data.error || 'That password is not right.');   // wrong password, or locked
    drop(sessionStorage, PENDING_KEY);
    drop(localStorage, KEY_STORE);
    pendingKey = '';
    showNotice('This link is not working', 'The dashboard link may be incomplete, or a newer one has replaced it. Ask DreamyVibes for a fresh link.');
  }

  /* ---------- loading ---------- */
  async function load({ fromPoll = false } = {}) {
    if (busy) return;
    busy = true;
    try {
      const data = await api('');
      const before = new Set(replies.map(r => r.id));
      const isFirst = !inv;
      inv = data.invitation;
      replies = data.responses;
      version = inv.version;
      lastChecked = Date.now();
      setOnline(true);
      if (isFirst) { setup(); enterRows(); }
      const fresh = isFirst ? [] : replies.filter(r => !before.has(r.id));
      render(new Set(fresh.map(r => r.id)));
      if (fromPoll && fresh.length) {
        toast(fresh.length === 1 ? `New reply from ${fresh[0].name}` : `${fresh.length} new replies`);
      }
      $('#notice').hidden = true;
      $('#skeleton').hidden = true;
      $('#app').hidden = false;
      $('#live').hidden = false;
      startPolling();
    } catch (err) {
      if (err instanceof AuthError) return showAuthError();
      if (!inv) showNotice('We could not load your replies', err.message, { retry: true });
      else { setOnline(false); toast(err.message); }
    } finally {
      busy = false;
    }
  }

  /* live updates: a cheap version check, then a full reload only when something changed */
  let pollTimer = 0;
  function startPolling() { if (!pollTimer) pollTimer = setInterval(poll, POLL_MS); }
  function stopPolling() { clearInterval(pollTimer); pollTimer = 0; }
  async function poll() {
    if (document.hidden || busy || !inv) return;
    try {
      const { version: v } = await api('/dreamyvibes/version');
      lastChecked = Date.now();
      setOnline(true);
      if (v !== version) await load({ fromPoll: true });
    } catch (err) {
      if (err instanceof AuthError) return showAuthError();
      setOnline(false);
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
  setInterval(updateLive, 15000);

  function setOnline(v) { online = v; updateLive(); }
  function updateLive() {
    const live = $('#live');
    live.classList.toggle('is-off', !online);
    $('#live-text').textContent = online
      ? `Live · checked ${ago(new Date(lastChecked || Date.now()).toISOString())}`
      : 'Offline · retrying';
    if (inv) $('#s-latest').textContent = replies.length ? `latest ${ago(replies[0].createdAt)}` : 'none yet';
  }

  /* ---------- one-time setup once the invitation is known ---------- */
  function setup() {
    document.title = `${inv.title} · RSVP Dashboard`;
    $('#inv-title').textContent = inv.title;
    $('#inv-date').textContent = inv.dateLabel || 'RSVP dashboard';
    const sel = $('#ev-filter');
    for (const ev of inv.events) {
      const o = document.createElement('option');
      o.value = ev.key; o.textContent = ev.name;
      sel.append(o);
    }
    const box = $('#edit-events');
    for (const ev of inv.events) {
      const l = document.createElement('label');
      l.className = 'check';
      const i = document.createElement('input');
      i.type = 'checkbox'; i.name = 'events'; i.value = ev.key;
      const s = document.createElement('span');
      s.textContent = ev.name;
      l.append(i, s);
      box.append(l);
    }
  }

  /* ---------- motion ---------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the totals count up (or down) to their new value instead of jumping */
  function countTo(el, to) {
    const from = Number(el.dataset.n || 0);
    el.dataset.n = to;
    cancelAnimationFrame(el._raf);
    if (calm || from === to) { el.textContent = num.format(to); return; }
    const t0 = performance.now(), dur = from === 0 ? 900 : 500;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = num.format(Math.round(from + (to - from) * e));
      if (k < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
  }

  const barWas = new Map();   /* each celebration bar's last length, so a change grows from there */
  /* the replies ease in, one after another, when the list first shows and whenever the filters change */
  function enterRows() {
    if (calm) return;
    const body = $('#rows');
    body.classList.remove('is-entering');
    void body.offsetWidth;
    body.classList.add('is-entering');
    clearTimeout(body._t);
    body._t = setTimeout(() => body.classList.remove('is-entering'), 900);
  }

  /* ---------- rendering ---------- */
  function render(fresh = new Set()) {
    const yes = replies.filter(r => r.attending === 'yes');
    const no = replies.length - yes.length;
    const guests = yes.reduce((n, r) => n + r.guests, 0);
    countTo($('#s-guests'), guests);
    $('#s-guests-note').textContent = yes.length ? `including companions, from ${plural(yes.length, 'reply', 'replies')}` : 'including companions';
    countTo($('#s-yes'), yes.length);
    countTo($('#s-no'), no);
    countTo($('#s-total'), replies.length);
    $('#closed-banner').hidden = inv.isOpen;
    updateLive();
    renderBars(yes);
    renderRows(fresh);
  }

  function renderBars(yes) {
    const list = $('#bars');
    const rows = inv.events.map(ev => {
      const going = yes.filter(r => r.events.includes(ev.key));
      return { ev, guests: going.reduce((n, r) => n + r.guests, 0), count: going.length };
    });
    const max = Math.max(1, ...rows.map(r => r.guests));
    list.replaceChildren(...rows.map(({ ev, guests, count }) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bar';
      b.setAttribute('aria-pressed', String(filters.event === ev.key));
      b.setAttribute('aria-label', `${ev.name}: ${plural(guests, 'guest', 'guests')} from ${plural(count, 'reply', 'replies')}. Show these replies.`);
      const name = document.createElement('span');
      name.className = 'bar__name'; name.textContent = ev.name;
      const track = document.createElement('span');
      track.className = 'bar__track';
      const fill = document.createElement('span');
      fill.className = 'bar__fill';
      track.append(fill);
      const val = document.createElement('span');
      val.className = 'bar__value';
      const strong = document.createElement('b');
      strong.textContent = num.format(guests);
      val.append(strong, ` ${guests === 1 ? 'guest' : 'guests'} · ${plural(count, 'reply', 'replies')}`);
      b.append(name, track, val);
      b.addEventListener('click', () => {
        setEventFilter(filters.event === ev.key ? '' : ev.key);
        $('#replies').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      });
      li.append(b);
      /* the bar grows by scaling (smooth on a phone), from where it stood before */
      const k = guests / max;
      fill.style.transform = `scaleX(${barWas.get(ev.key) || 0})`;
      barWas.set(ev.key, k);
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.transform = `scaleX(${k})`; }));
      return li;
    }));
  }

  function matches(r) {
    if (filters.status !== 'all' && r.attending !== filters.status) return false;
    if (filters.event && !r.events.includes(filters.event)) return false;
    // the search looks at guests' names only (not their notes)
    if (filters.q && !String(r.name || '').toLocaleLowerCase().includes(filters.q)) return false;
    return true;
  }

  function renderRows(fresh) {
    const shown = replies.filter(matches);
    const filtered = filters.q || filters.status !== 'all' || filters.event;
    $('#rs-count').textContent = !replies.length ? ''
      : filtered ? `Showing ${num.format(shown.length)} of ${plural(replies.length, 'reply', 'replies')}`
      : plural(replies.length, 'reply', 'replies');

    const empty = $('#empty');
    $('#table-wrap').hidden = !shown.length;
    empty.hidden = shown.length > 0;
    if (!replies.length) {
      $('#empty-title').textContent = 'No replies yet';
      $('#empty-text').textContent = 'Replies appear here as soon as guests send them. There is no need to refresh this page.';
      $('#clear-filters').hidden = true;
    } else if (!shown.length) {
      $('#empty-title').textContent = 'No replies match';
      $('#empty-text').textContent = 'Try another name, or show every reply.';
      $('#clear-filters').hidden = false;
    }

    $('#rows').replaceChildren(...shown.map((r, i) => {
      const tr = row(r, fresh.has(r.id));
      tr.style.setProperty('--i', Math.min(i, 10));
      return tr;
    }));
  }

  function cell(cls, label) {
    const td = document.createElement('td');
    td.className = cls;
    if (label) td.dataset.label = label;
    return td;
  }
  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${id}`);
    svg.append(use);
    return svg;
  }

  function row(r, isNew) {
    const tr = document.createElement('tr');
    tr.dataset.id = r.id;
    if (isNew) { tr.classList.add('is-new'); setTimeout(() => tr.classList.remove('is-new'), 6000); }
    const yes = r.attending === 'yes';

    const name = cell('cell-name');
    const b = document.createElement('b'); b.textContent = r.name;
    name.append(b);
    if (r.updatedAt !== r.createdAt) {
      const s = document.createElement('small'); s.textContent = `changed ${ago(r.updatedAt)}`;
      name.append(s);
    }

    const status = cell('cell-status');
    const badge = document.createElement('span');
    badge.className = `badge badge--${yes ? 'yes' : 'no'}`;
    badge.append(icon(yes ? 'i-yes' : 'i-no'), yes ? 'Coming' : 'Not coming');
    status.append(badge);

    const guests = cell('cell-guests num', 'Guests');
    guests.textContent = yes ? num.format(r.guests) : '';
    if (!yes) guests.classList.add('is-blank');

    const events = cell('cell-events', 'Celebrations');
    if (yes) events.textContent = r.events.length === inv.events.length && inv.events.length > 1 ? 'All celebrations' : r.events.map(eventName).join(', ');
    else events.classList.add('is-blank');

    const note = cell('cell-note', 'Note');
    if (r.message) { const s = document.createElement('span'); s.textContent = r.message; s.title = r.message; note.append(s); }
    else { note.classList.add('is-blank'); const d = document.createElement('span'); d.className = 'dash'; d.textContent = '—'; note.append(d); }

    const time = cell('cell-time', 'Replied');
    const t = document.createElement('time');
    t.dateTime = r.createdAt; t.textContent = ago(r.createdAt); t.title = fullDate.format(new Date(r.createdAt));
    time.append(t);

    const actions = cell('cell-actions');
    const edit = document.createElement('button');
    edit.type = 'button'; edit.className = 'icon-btn';
    edit.setAttribute('aria-label', `Edit ${r.name}'s reply`);
    edit.append(icon('i-edit'));
    edit.addEventListener('click', () => openEdit(r));
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'icon-btn icon-btn--danger';
    del.setAttribute('aria-label', `Remove ${r.name}'s reply`);
    del.append(icon('i-trash'));
    del.addEventListener('click', () => openDelete(r));
    actions.append(edit, del);

    tr.append(name, status, guests, events, note, time, actions);
    return tr;
  }

  /* ---------- filters ---------- */
  let qTimer = 0;
  $('#q').addEventListener('input', e => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { filters.q = e.target.value.trim().toLocaleLowerCase(); renderRows(new Set()); enterRows(); }, 120);
  });
  $$('.seg button').forEach(btn => btn.addEventListener('click', () => {
    filters.status = btn.dataset.status;
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderRows(new Set());
    enterRows();
  }));
  function setEventFilter(k) {
    filters.event = k;
    $('#ev-filter').value = k;
    $$('.bar').forEach((b, i) => b.setAttribute('aria-pressed', String(inv.events[i].key === k)));
    renderRows(new Set());
    enterRows();
  }
  $('#ev-filter').addEventListener('change', e => setEventFilter(e.target.value));
  $('#clear-filters').addEventListener('click', () => {
    filters.q = ''; $('#q').value = '';
    filters.status = 'all';
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === 'all')));
    setEventFilter('');
  });

  /* ---------- dialogs ---------- */
  $$('dialog').forEach(d => {
    /* closing fades the dialog and its backdrop out instead of vanishing (Escape too) */
    const shut = d.close.bind(d);
    d.close = (...args) => {
      if (!d.open || d.classList.contains('is-closing')) return;
      if (calm) return shut(...args);
      d.classList.add('is-closing');
      setTimeout(() => { d.classList.remove('is-closing'); shut(...args); }, 200);
    };
    d.addEventListener('cancel', e => { e.preventDefault(); d.close(); });
    d.addEventListener('click', e => { if (e.target === d) d.close(); }); // backdrop
    $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
  });
  async function withBusy(form, fn) {
    const submit = $('button[type="submit"]', form);
    submit.disabled = true;
    try { await fn(); } finally { submit.disabled = false; }
  }

  /* edit */
  let editing = null;
  const editForm = $('#edit-form');
  const syncEditYes = () => { $('#edit-yes').hidden = editForm.elements.attending.value !== 'yes'; };
  $$('input[name="attending"]', editForm).forEach(i => i.addEventListener('change', syncEditYes));
  function openEdit(r) {
    editing = r;
    const f = editForm.elements;
    f.name.value = r.name;
    f.attending.value = r.attending;
    f.guests.value = r.attending === 'yes' ? r.guests : 1;
    $$('input[name="events"]', editForm).forEach(c => { c.checked = r.attending === 'yes' ? r.events.includes(c.value) : true; });
    f.message.value = r.message;
    $('#edit-error').textContent = '';
    syncEditYes();
    $('#edit-dialog').showModal();
    f.name.focus();
  }
  editForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = editForm.elements;
    const body = {
      name: f.name.value.trim(),
      attending: f.attending.value,
      guests: Number(f.guests.value),
      events: $$('input[name="events"]:checked', editForm).map(c => c.value),
      message: f.message.value.trim()
    };
    const err = $('#edit-error');
    if (!body.name) { err.textContent = 'Add a name.'; f.name.focus(); return; }
    if (body.attending === 'yes' && (!Number.isInteger(body.guests) || body.guests < 1)) { err.textContent = 'Guests must be at least 1.'; f.guests.focus(); return; }
    if (body.attending === 'yes' && !body.events.length) { err.textContent = 'Choose at least one celebration.'; return; }
    withBusy(editForm, async () => {
      try {
        const { reply } = await api(`/dreamyvibes/rsvp/${editing.id}`, { method: 'PUT', body });
        replies = replies.map(r => (r.id === reply.id ? reply : r));
        $('#edit-dialog').close();
        render(new Set([reply.id]));   /* the changed reply glows for a moment */
        toast('Reply updated');
        refreshVersion();
      } catch (ex) {
        if (ex instanceof AuthError) { $('#edit-dialog').close(); return showAuthError(); }
        err.textContent = ex.message;
      }
    });
  });

  /* delete */
  let deleting = null;
  function openDelete(r) {
    deleting = r;
    $('#delete-title').textContent = `Remove ${r.name}'s reply?`;
    $('#delete-text').textContent = 'This cannot be undone. If they reply again, they will appear as a new reply.';
    $('#delete-error').textContent = '';
    $('#delete-dialog').showModal();
  }
  $('#delete-form').addEventListener('submit', e => {
    e.preventDefault();
    withBusy(e.target, async () => {
      try {
        await api(`/dreamyvibes/rsvp/${deleting.id}`, { method: 'DELETE' });
        const gone = deleting.id;
        $('#delete-dialog').close();
        /* the reply folds away before the list closes up */
        const tr = $$('#rows tr').find(t => t.dataset.id === gone);
        if (tr && !calm) { tr.classList.add('is-removing'); await new Promise(r => setTimeout(r, 320)); }
        replies = replies.filter(r => r.id !== gone);
        render();
        toast('Reply removed');
        refreshVersion();
      } catch (ex) {
        if (ex instanceof AuthError) { $('#delete-dialog').close(); return showAuthError(); }
        $('#delete-error').textContent = ex.message;
      }
    });
  });

  /* after our own change, take the new version so the next poll does not reload for nothing */
  async function refreshVersion() {
    try { version = (await api('/dreamyvibes/version')).version; } catch (_) { /* next poll catches up */ }
  }

  /* settings */
  const setForm = $('#settings-form');
  const syncEmailField = () => { $('#email-field').hidden = setForm.elements.notifyMode.value === 'off'; };
  $$('input[name="notifyMode"]', setForm).forEach(i => i.addEventListener('change', syncEmailField));
  $('#open-settings').addEventListener('click', () => {
    const f = setForm.elements;
    f.notifyMode.value = inv.notifyMode;
    f.notifyEmail.value = inv.notifyEmail;
    f.isOpen.checked = inv.isOpen;
    $('#email-off').hidden = inv.emailEnabled;
    $('#settings-error').textContent = '';
    syncEmailField();
    $('#settings-dialog').showModal();
    $('input[name="notifyMode"]:checked', setForm).focus();
  });
  async function saveSettings(body) {
    const { invitation } = await api('/dreamyvibes/settings', { method: 'PATCH', body });
    inv = { ...inv, ...invitation };
    version = inv.version;
    render();
    return invitation;
  }
  setForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = setForm.elements;
    const body = { notifyMode: f.notifyMode.value, notifyEmail: f.notifyEmail.value.trim(), isOpen: f.isOpen.checked };
    if (body.notifyMode !== 'off' && !body.notifyEmail) { $('#settings-error').textContent = 'Add the email address to send notifications to.'; f.notifyEmail.focus(); return; }
    withBusy(setForm, async () => {
      try {
        await saveSettings(body);
        $('#settings-dialog').close();
        toast('Settings saved');
      } catch (ex) {
        if (ex instanceof AuthError) { $('#settings-dialog').close(); return showAuthError(); }
        $('#settings-error').textContent = ex.message;
      }
    });
  });
  $('#reopen').addEventListener('click', async e => {
    e.target.disabled = true;
    try { await saveSettings({ isOpen: true }); toast('Replies are open again'); }
    catch (ex) { if (ex instanceof AuthError) return showAuthError(); toast(ex.message); }
    finally { e.target.disabled = false; }
  });

  /* ---------- export ---------- */
  $('#export').addEventListener('click', async () => {
    const btn = $('#export'), label = $('span', btn);
    btn.disabled = true; label.textContent = 'Preparing…';
    try {
      const res = await api('/dreamyvibes/export.csv', { raw: true });
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url; a.download = `${slug}-guest-list.csv`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('Guest list downloaded. It opens in Excel or Google Sheets');
    } catch (ex) {
      if (ex instanceof AuthError) return showAuthError();
      toast(ex.message);
    } finally {
      btn.disabled = false; label.textContent = 'Download guest list';
    }
  });

  /* ---------- sign out ---------- */
  $('#forget').addEventListener('click', async () => {
    const was = token;
    drop(localStorage, TOKEN_STORE);
    drop(localStorage, KEY_STORE);
    drop(sessionStorage, PENDING_KEY);
    token = ''; pendingKey = '';
    stopPolling();
    showNotice('Signed out on this device', 'To open the dashboard again, use your private dashboard link and password.');
    // also forget this device on the server (best effort)
    if (was) fetch(`/dreamyvibes/api/owner/${encodeURIComponent(slug)}/signout`, { method: 'POST', headers: { Authorization: `Bearer ${was}` } }).catch(() => {});
  });

  /* ---------- toast ---------- */
  let toastT = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  /* ---------- start ---------- */
  $('#unlock-form').addEventListener('submit', async e => {
    e.preventDefault();
    const input = $('#unlock-password'), btn = $('#unlock-submit');
    if (!input.value.trim()) { $('#unlock-error').textContent = 'Please enter your password.'; return input.focus(); }
    btn.disabled = true; $('#unlock-error').textContent = '';
    try { await signIn(input.value); } finally { btn.disabled = false; input.value = ''; }
  });

  $('#notice-retry').addEventListener('click', () => {
    $('#notice').hidden = true;
    $('#skeleton').hidden = false;
    if (!token && pendingKey) signIn(''); else load();
  });

  if (DEMO) {
    $('#demo-bar').hidden = false;
    $('.top__tag').textContent = 'Sample RSVP dashboard';
    $('#forget').hidden = true;
    $('.foot p').textContent = 'This is a sample with made-up guests. Your own dashboard shows your guests, and only you can see it.';
    load().then(() => setTimeout(() => { sample.arrive(); load({ fromPoll: true }); }, 9000));
  } else if (token) {
    load();
  } else if (pendingKey) {
    signIn('');
  } else {
    showNotice('Open your private link on this device', 'For privacy, this device has not been signed in yet. Open the dashboard link DreamyVibes sent you, then enter your password. You only need it once on each device.');
  }
})();
