/* Traditional Rajasthan – a soft temple bell and evening birds while the doors open, then the
   background music (music.src in content.js) through the same audio graph.
   The bell and birds are made live with Web Audio, so they need no sound files.
   script.js calls DoorSound.unlock() on the tap, then bell() / birds() on cue.     */
(function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, out, dry, verb, birdBus, noise;

  function rand(a, b) { return a + Math.random() * (b - a); }

  /* warm stereo hall: decaying noise, softened so it doesn't hiss */
  function hall(seconds, decay) {
    var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
    var buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch), lp = 0;
      for (var i = 0; i < len; i++) {
        lp += 0.22 * ((Math.random() * 2 - 1) - lp);          // gentle low-pass
        d[i] = lp * Math.pow(1 - i / len, decay) * (i < rate * 0.012 ? i / (rate * 0.012) : 1);
      }
    }
    return buf;
  }

  function setup(given) {
    ctx = given || new AC();
    // let the bell ring even when an iPhone's ring/silent switch is on (Safari 16.4+)
    if (!given) try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}

    var limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -14; limiter.knee.value = 10; limiter.ratio.value = 3;
    limiter.attack.value = 0.005; limiter.release.value = 0.3;
    out = ctx.createGain(); out.gain.value = 1;
    out.connect(limiter); limiter.connect(ctx.destination);

    dry = ctx.createGain(); dry.connect(out);
    // the hall's echo takes a moment to compute, so it is made just after the tap: the film starts
    // at once, and the echo is ready long before the first bell (about 2 seconds in)
    verb = ctx.createConvolver();
    setTimeout(function () { verb.buffer = hall(3.4, 2.4); }, 0);
    var wet = ctx.createGain(); wet.gain.value = 0.5;
    verb.connect(wet); wet.connect(out);

    // birds are outdoors: mostly dry, with only a breath of the hall the bell rings in
    birdBus = ctx.createGain(); birdBus.gain.value = 0;
    var air = ctx.createBiquadFilter(); air.type = 'highpass'; air.frequency.value = 900;
    var birdSend = ctx.createGain(); birdSend.gain.value = 0.12;
    birdBus.connect(air); air.connect(dry); air.connect(birdSend); birdSend.connect(verb);

    noise = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
    var nd = noise.getChannelData(0);
    for (var i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  }

  /* ---------------- temple bell ----------------
     A brass bell's overtones are not whole multiples of its note, and each one fades
     at its own pace; slightly detuned pairs give the slow shimmer of a real bell.     */
  var PARTIALS = [   // [ratio to the note, loudness, seconds to fade]
    [0.5, 0.20, 6.0], [1, 1, 5.0], [1.183, 0.38, 3.6], [1.506, 0.24, 2.8],
    [2.0, 0.42, 2.3], [2.514, 0.17, 1.6], [3.011, 0.10, 1.1], [4.07, 0.05, 0.7], [5.18, 0.03, 0.45]
  ];

  function bell(at, strength) {
    var f0 = 698;                                   // F5 – a small brass temple bell
    var g = ctx.createGain(); g.gain.value = 0.085 * strength;
    var pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = rand(-0.08, 0.08); g.connect(pan); pan.connect(dry); pan.connect(verb); }
    else { g.connect(dry); g.connect(verb); }

    PARTIALS.forEach(function (p, idx) {
      // a soft strike wakes the high overtones less
      var amp = p[1] * Math.pow(strength, idx > 3 ? 1.6 : 0.6);
      for (var k = -1; k <= 1; k += 2) {
        var o = ctx.createOscillator(), e = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f0 * p[0] + k * (0.35 + 0.25 * p[0]);
        e.gain.setValueAtTime(0.0001, at);
        e.gain.exponentialRampToValueAtTime(amp * 0.5, at + 0.006);
        e.gain.exponentialRampToValueAtTime(0.0001, at + p[2]);
        o.connect(e); e.connect(g);
        o.start(at); o.stop(at + p[2] + 0.1);
      }
    });

    // the clapper touching the brass: a tiny filtered tick
    var n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = noise; bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 1.4;
    ng.gain.setValueAtTime(0.18 * strength, at);
    ng.gain.exponentialRampToValueAtTime(0.0001, at + 0.035);
    n.connect(bp); bp.connect(ng); ng.connect(g);
    n.start(at); n.stop(at + 0.06);
  }

  /* ---------------- birds ---------------- */
  function voice(pan, far) {
    var g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = far ? 3800 : 9000;
    g.gain.value = far ? 0.45 : 1;
    g.connect(lp);
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan; lp.connect(p); p.connect(birdBus); }
    else lp.connect(birdBus);
    return g;
  }

  // one note: a pure tone that glides, with a smooth swell and fall
  function note(dest, at, f1, f2, dur, level, wobble) {
    var o = ctx.createOscillator(), e = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f1, at);
    o.frequency.exponentialRampToValueAtTime(f2, at + dur);
    if (wobble) {                                   // the flutter in a real bird's voice
      var lfo = ctx.createOscillator(), depth = ctx.createGain();
      lfo.frequency.value = wobble; depth.gain.value = f1 * 0.035;
      lfo.connect(depth); depth.connect(o.frequency);
      lfo.start(at); lfo.stop(at + dur + 0.02);
    }
    e.gain.setValueAtTime(0.0001, at);
    e.gain.exponentialRampToValueAtTime(level, at + dur * 0.25);
    e.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(e); e.connect(dest);
    o.start(at); o.stop(at + dur + 0.02);
  }

  var SONGS = {
    // quick bright chirps, like a sparrow at dusk
    chirps: function (at, d) {
      var n = 2 + Math.floor(rand(0, 3)), t = at;
      for (var i = 0; i < n; i++) {
        var f = rand(4200, 5200);
        note(d, t, f, f * rand(0.78, 0.88), rand(0.05, 0.075), 0.05);
        t += rand(0.11, 0.16);
      }
    },
    // a soft rising-falling whistle
    whistle: function (at, d) {
      note(d, at, 2100, 2700, 0.16, 0.045, 0);
      note(d, at + 0.2, 2750, 2300, 0.2, 0.04, 0);
      if (Math.random() < 0.6) note(d, at + 0.46, 2300, 2900, 0.14, 0.03, 0);
    },
    // a light trill
    trill: function (at, d) {
      var n = 7 + Math.floor(rand(0, 5));
      for (var i = 0; i < n; i++) {
        var f = i % 2 ? 3700 : 3300;
        note(d, at + i * 0.055, f, f * 1.06, 0.045, 0.028 * (1 - i / (n * 1.6)));
      }
    },
    // a koel calling far away: "ku-oo", rising
    koel: function (at, d) {
      note(d, at, 1040, 1190, 0.3, 0.05, 6);
      note(d, at + 0.42, 1180, 1420, 0.38, 0.06, 6);
    }
  };

  // ~11 seconds of evening birdsong starting at `at`
  function birds(at, length) {
    length = length || 11;
    var plan = [
      [0.0, 'chirps', -0.6, false], [0.9, 'whistle', 0.55, false], [1.9, 'chirps', 0.7, true],
      [2.7, 'trill', -0.4, false], [3.6, 'koel', 0.1, true], [4.7, 'chirps', -0.7, false],
      [5.5, 'whistle', 0.5, true], [6.5, 'trill', 0.6, false], [7.4, 'chirps', -0.5, true],
      [8.6, 'koel', -0.2, true], [9.6, 'chirps', 0.65, false], [10.5, 'whistle', -0.55, true]
    ];
    plan.forEach(function (s) {
      if (s[0] < length) SONGS[s[1]](at + s[0] + rand(-0.12, 0.12), voice(s[2], s[3]));
    });
    var level = 2.4;   // sits about 15 dB under the video's own sound: present, never loud
    birdBus.gain.cancelScheduledValues(at);
    birdBus.gain.setValueAtTime(0.0001, at);
    birdBus.gain.exponentialRampToValueAtTime(level, at + 1.4);
    birdBus.gain.setValueAtTime(level, at + length - 3.5);
    birdBus.gain.exponentialRampToValueAtTime(0.0001, at + length);
  }

  window.DoorSound = {
    // must run inside the tap, or browsers keep the sound blocked
    unlock: function () {
      if (!AC) return false;
      try {
        if (!ctx) setup();
        if (ctx.state === 'suspended') ctx.resume();
        return true;
      } catch (e) { ctx = null; return false; }
    },
    now: function () { return ctx ? ctx.currentTime : 0; },
    bell: function (delay, strength) { if (ctx) bell(ctx.currentTime + Math.max(0, delay), strength || 1); },
    birds: function (delay, length) { if (ctx) birds(ctx.currentTime + Math.max(0, delay), length); },
    /* the background music: an <audio> element played through this same AudioContext, so its
       loudness can be faded smoothly everywhere (iPhones ignore an element's own volume).
       It has its own gain, straight to the speakers, so "Skip" quietening the bell and birds
       leaves it alone. Returns a gain-fading function, or null without Web Audio. */
    music: function (el) {
      if (!ctx || !el) return null;
      try {
        if (!el._dvGain) {
          var src = ctx.createMediaElementSource(el), g = ctx.createGain();
          g.gain.value = 0;
          src.connect(g); g.connect(ctx.destination);
          el._dvGain = g;
        }
      } catch (e) { return null; }
      var gain = el._dvGain.gain;
      return function fade(to, seconds) {
        if (ctx.state === 'suspended') ctx.resume();
        var t = ctx.currentTime;
        gain.cancelScheduledValues(t);
        gain.setValueAtTime(gain.value, t);
        gain.linearRampToValueAtTime(to, t + Math.max(0.01, seconds || 0));
      };
    },
    resume: function () { if (ctx && ctx.state !== 'running') try { ctx.resume(); } catch (e) {} },
    // gently quieten everything (used by "Skip")
    fadeOut: function (seconds) {
      if (!ctx) return;
      var t = ctx.currentTime;
      out.gain.cancelScheduledValues(t);
      out.gain.setValueAtTime(out.gain.value, t);
      out.gain.linearRampToValueAtTime(0, t + (seconds || 1.5));
    },
    // for testing only (before any tap): render the soundscape offline
    _render: function (seconds, cues) {
      var Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      setup(new Off(2, 44100 * seconds, 44100));
      var offline = ctx;
      cues.forEach(function (c) { if (c.bell) bell(c.t, c.bell); else birds(c.t, c.birds); });
      ctx = null;
      return offline.startRendering();
    }
  };
})();
