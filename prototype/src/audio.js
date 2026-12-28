// Procedural sound: every cue is synthesised with Web Audio, there are no sound files.
// game.js records what happened in g.events; this file turns those cues into sound placed around
// the listener (the player, or the spot where they died): quieter with distance, muffled behind
// walls, panned left and right. Nothing here changes the simulation.
(function () {
  'use strict';
  const C = AF.CONFIG;
  const A = C.audio;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  // ---------- synth: sound recipes that work on any AudioContext (also OfflineAudioContext, for tests) ----------
  AF.AudioSynth = function (ctx, dest) {
    const sr = ctx.sampleRate;
    const noiseBuf = ctx.createBuffer(1, sr * 2, sr);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;

    function env(param, t, a, peak, d) {
      param.setValueAtTime(0.0001, t);
      param.linearRampToValueAtTime(peak, t + a);
      param.exponentialRampToValueAtTime(0.0001, t + a + d);
    }
    // Filtered noise burst. o: { type, f, f2, q, a, d, g }
    function N(out, t, o) {
      const a = o.a || 0.002;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = o.type || 'bandpass';
      f.frequency.setValueAtTime(o.f, t);
      if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + a + o.d);
      f.Q.value = o.q || 1;
      const g = ctx.createGain();
      env(g.gain, t, a, o.g, o.d);
      src.connect(f);
      f.connect(g);
      g.connect(out);
      src.start(t, Math.random() * 1.5);
      src.stop(t + a + o.d + 0.05);
    }
    // Tone with an optional pitch sweep, low-pass and vibrato. o: { w, f, f2, sweep, a, d, g, lp, vib, vibDepth }
    function T(out, t, o) {
      const a = o.a || 0.003, end = t + a + o.d + 0.05;
      const osc = ctx.createOscillator();
      osc.type = o.w || 'sine';
      osc.frequency.setValueAtTime(o.f, t);
      if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + a + (o.sweep || o.d));
      let node = osc;
      if (o.lp) {
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = o.lp;
        osc.connect(f);
        node = f;
      }
      const g = ctx.createGain();
      env(g.gain, t, a, o.g, o.d);
      node.connect(g);
      g.connect(out);
      if (o.vib) {
        const l = ctx.createOscillator(), lg = ctx.createGain();
        l.frequency.value = o.vib;
        lg.gain.value = o.vibDepth || o.f * 0.03;
        l.connect(lg);
        lg.connect(osc.frequency);
        l.start(t);
        l.stop(end);
      }
      osc.start(t);
      osc.stop(end);
    }
    const blips = (out, t, n, gap, o) => {
      for (let i = 0; i < n; i++) N(out, t + i * gap * rand(0.8, 1.2), Object.assign({}, o, { f: o.f * rand(0.85, 1.15) }));
    };

    const R = {
      // --- weapons ---
      pistol(o, t) {
        N(o, t, { f: 2600, q: 0.8, d: 0.07, g: 0.9 });
        T(o, t, { f: 150, f2: 45, d: 0.14, g: 0.9 });
        N(o, t + 0.01, { type: 'lowpass', f: 1400, f2: 300, d: 0.35, g: 0.22 });
      },
      rifle(o, t) {
        N(o, t, { f: 1900, q: 0.9, d: 0.05, g: 0.75 });
        T(o, t, { f: 120, f2: 45, d: 0.09, g: 0.8 });
        N(o, t + 0.008, { type: 'lowpass', f: 1100, f2: 260, d: 0.22, g: 0.2 });
      },
      pistolSup(o, t) {
        N(o, t, { type: 'lowpass', f: 900, d: 0.06, g: 0.5 });
        N(o, t + 0.01, { f: 3000, q: 5, d: 0.02, g: 0.25 });
      },
      rifleSup(o, t) {
        N(o, t, { type: 'lowpass', f: 800, d: 0.05, g: 0.5 });
        N(o, t + 0.015, { f: 2600, q: 5, d: 0.02, g: 0.3 });
      },
      rivalShot(o, t) {
        N(o, t, { f: 1500, q: 0.9, d: 0.06, g: 0.8 });
        T(o, t, { f: 105, f2: 40, d: 0.1, g: 0.7 });
        N(o, t + 0.01, { type: 'lowpass', f: 900, f2: 200, d: 0.3, g: 0.22 });
      },
      impact(o, t) {
        N(o, t, { f: 3200, q: 3, d: 0.04, g: 0.35 });
        T(o, t, { w: 'triangle', f: rand(1700, 2300), f2: 900, d: 0.07, g: 0.05 });
      },
      reload(o, t) {
        N(o, t, { f: 2400, q: 6, d: 0.02, g: 0.7 });
        N(o, t + 0.05, { f: 1100, q: 1.5, a: 0.02, d: 0.1, g: 0.3 });
      },
      reloadDone(o, t) {
        N(o, t, { f: 2000, q: 6, d: 0.02, g: 0.8 });
        N(o, t + 0.09, { f: 3000, q: 7, d: 0.02, g: 0.7 });
      },
      empty(o, t) {
        T(o, t, { w: 'square', f: 1900, d: 0.012, g: 0.12, lp: 4000 });
        N(o, t, { f: 3500, q: 5, d: 0.012, g: 0.25 });
      },
      // --- hits and damage ---
      hitAlien(o, t) {
        N(o, t, { f: 650, q: 1.8, d: 0.08, g: 0.6 });
        T(o, t, { f: 240, f2: 110, d: 0.07, g: 0.35 });
      },
      hitHuman(o, t) {
        N(o, t, { f: 900, q: 1.2, d: 0.06, g: 0.5 });
        T(o, t, { f: 180, f2: 90, d: 0.06, g: 0.25 });
      },
      hitMark(o, t) {
        T(o, t, { w: 'square', f: 2300, d: 0.025, g: 0.05, lp: 5000 });
      },
      hurt(o, t) {
        N(o, t, { type: 'lowpass', f: 600, f2: 150, d: 0.18, g: 0.8 });
        T(o, t, { w: 'sawtooth', f: 190, f2: 95, d: 0.2, g: 0.18, lp: 900 });
      },
      // --- deaths ---
      die_swarmling(o, t) {
        T(o, t, { w: 'sawtooth', f: rand(1300, 1600), f2: 280, d: 0.22, g: 0.16, lp: 4000 });
        N(o, t, { f: 2200, q: 2, d: 0.08, g: 0.3 });
      },
      die_stalker(o, t) {
        T(o, t, { w: 'sawtooth', f: 520, f2: 110, d: 0.45, g: 0.22, lp: 2000, vib: 18, vibDepth: 25 });
        N(o, t, { type: 'lowpass', f: 700, d: 0.25, g: 0.4 });
      },
      die_brute(o, t) {
        T(o, t, { w: 'sawtooth', f: 130, f2: 38, d: 1.1, g: 0.4, lp: 600 });
        N(o, t, { type: 'lowpass', f: 320, f2: 80, a: 0.02, d: 0.9, g: 0.8 });
        T(o, t + 0.25, { f: 55, f2: 30, d: 0.7, g: 0.7 });
      },
      die_caller(o, t) {
        T(o, t, { w: 'sawtooth', f: 950, f2: 180, d: 1.4, g: 0.25, lp: 2500, vib: 9, vibDepth: 40 });
        T(o, t, { w: 'sawtooth', f: 1430, f2: 270, d: 1.4, g: 0.12, lp: 2500, vib: 9, vibDepth: 60 });
        N(o, t, { f: 1800, d: 0.4, g: 0.2 });
      },
      die_rival(o, t) {
        N(o, t, { type: 'lowpass', f: 500, d: 0.25, g: 0.7 });
        T(o, t, { f: 170, f2: 80, d: 0.2, g: 0.2 });
      },
      die_player(o, t) {
        T(o, t, { f: 90, f2: 28, d: 1.6, g: 0.9 });
        N(o, t, { type: 'lowpass', f: 400, f2: 60, d: 1.3, g: 0.7 });
        T(o, t, { w: 'triangle', f: 440, f2: 110, sweep: 1.6, d: 1.8, g: 0.12 });
      },
      // --- alien voices and movement ---
      attack_swarmling(o, t) {
        blips(o, t, 3, 0.035, { f: 3700, q: 6, d: 0.025, g: 0.35 });
      },
      attack_stalker(o, t) {
        N(o, t, { type: 'highpass', f: 2500, a: 0.01, d: 0.16, g: 0.35 });
        T(o, t, { w: 'sawtooth', f: 320, f2: 140, d: 0.12, g: 0.2, lp: 1500 });
      },
      attack_brute(o, t) {
        N(o, t, { type: 'lowpass', f: 260, d: 0.35, g: 1 });
        T(o, t, { f: 75, f2: 32, d: 0.4, g: 0.9 });
      },
      skitter(o, t) {
        N(o, t, { f: rand(3500, 5000), q: 5, d: 0.018, g: 0.3 });
      },
      chitter(o, t) {
        const n = 4 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n; i++) T(o, t + i * 0.045, { w: 'square', f: rand(2500, 3500), d: 0.02, g: 0.05, lp: 5000 });
      },
      stalkerStep(o, t) {
        N(o, t, { f: rand(900, 1300), q: 2, d: 0.04, g: 0.35 });
      },
      hiss(o, t) {
        N(o, t, { type: 'highpass', f: 3500, a: 0.05, d: 0.4, g: 0.2 });
      },
      stomp(o, t) {
        T(o, t, { f: 60, f2: 34, d: 0.28, g: 0.9 });
        N(o, t, { type: 'lowpass', f: 220, d: 0.22, g: 0.6 });
      },
      growl(o, t) {
        T(o, t, { w: 'sawtooth', f: 70, f2: 58, a: 0.1, d: 0.8, g: 0.3, lp: 300, vib: 6, vibDepth: 6 });
      },
      callerClick(o, t) {
        blips(o, t, 3, 0.07, { f: 2600, q: 8, d: 0.02, g: 0.5 });
        T(o, t + 0.25, { f: 1500, f2: 2200, d: 0.12, g: 0.06 });
      },
      callerAlert(o, t) {
        T(o, t, { w: 'sawtooth', f: 600, f2: 1500, sweep: 0.25, d: 0.35, g: 0.25, lp: 3000, vib: 12, vibDepth: 30 });
        N(o, t, { f: 2500, q: 2, d: 0.3, g: 0.2 });
      },
      // The caller's summon: a rising wail, lower and heavier at higher stages.
      call(o, t, stage) {
        const base = stage === 'HARD' ? 200 : stage === 'NORMAL' ? 260 : 330;
        T(o, t, { w: 'sawtooth', f: base, f2: base * 2.4, sweep: 0.6, a: 0.3, d: 1.5, g: 0.22, lp: 2200, vib: 7, vibDepth: base * 0.06 });
        T(o, t, { w: 'sawtooth', f: base * 1.5, f2: base * 3.6, sweep: 0.6, a: 0.3, d: 1.5, g: 0.12, lp: 2200, vib: 7, vibDepth: base * 0.09 });
        if (stage === 'HARD') T(o, t, { f: 50, a: 0.2, d: 1.6, g: 0.5 });
        else if (stage === 'NORMAL') N(o, t, { type: 'lowpass', f: 400, a: 0.2, d: 1.0, g: 0.25 });
      },
      spawn(o, t) {
        N(o, t, { type: 'lowpass', f: 260, f2: 90, a: 0.15, d: 1.1, g: 0.7 });
        for (let i = 0; i < 6; i++) N(o, t + 0.2 + Math.random() * 0.8, { f: rand(3000, 4500), q: 5, d: 0.02, g: 0.3 });
      },
      // A far-off creature somewhere in the city.
      creature(o, t) {
        const k = Math.random();
        if (k < 0.45) T(o, t, { w: 'sawtooth', f: rand(250, 400), f2: rand(500, 700), sweep: 0.8, a: 0.3, d: 1.6, g: 0.35, lp: 700, vib: 5 });
        else if (k < 0.75) R.chitter(o, t);
        else R.growl(o, t);
      },
      // --- player actions ---
      step(o, t, mode) {
        if (mode === 'sneak') N(o, t, { f: rand(450, 600), q: 1.5, d: 0.035, g: 0.16 });
        else if (mode === 'sprint') {
          N(o, t, { f: rand(260, 360), q: 1, d: 0.06, g: 1 });
          N(o, t, { type: 'highpass', f: 2500, d: 0.04, g: 0.12 });
        } else N(o, t, { f: rand(300, 420), q: 1.2, d: 0.05, g: 0.6 });
      },
      search(o, t) {
        N(o, t, { f: rand(1200, 1800), f2: rand(2500, 3500), q: 0.9, a: 0.02, d: 0.22, g: 0.35 });
        N(o, t + 0.1, { f: 4000, q: 4, d: 0.015, g: 0.15 });
      },
      loot(o, t) {
        T(o, t, { w: 'triangle', f: 880, d: 0.18, g: 0.12 });
        T(o, t + 0.09, { w: 'triangle', f: 1318.5, d: 0.3, g: 0.12 });
      },
      lootEmpty(o, t) {
        T(o, t, { w: 'triangle', f: 392, d: 0.12, g: 0.08 });
        T(o, t + 0.1, { w: 'triangle', f: 294, d: 0.2, g: 0.08 });
      },
      heal(o, t) {
        N(o, t, { type: 'highpass', f: 5000, a: 0.02, d: 0.35, g: 0.12 });
        T(o, t, { f: 520, f2: 880, d: 0.35, g: 0.05 });
      },
      heartbeat(o, t) {
        T(o, t, { f: 62, f2: 42, d: 0.12, g: 0.55 });
        T(o, t + 0.17, { f: 58, f2: 40, d: 0.14, g: 0.4 });
      },
      // --- raid events ---
      stage(o, t, stage) {
        const hard = stage === 'HARD';
        T(o, t, { w: 'sawtooth', f: hard ? 98 : 110, a: 0.05, d: 1.2, g: 0.14, lp: 600 });
        T(o, t, { w: 'sawtooth', f: hard ? 138.6 : 116.5, a: 0.05, d: 1.2, g: 0.12, lp: 600 });
        if (hard) {
          T(o, t, { f: 55, d: 1.5, g: 0.4 });
          N(o, t, { type: 'lowpass', f: 200, d: 1.0, g: 0.4 });
        }
      },
      hostile(o, t) {
        for (let i = 0; i < 2; i++) {
          T(o, t + i * 0.24, { w: 'square', f: 740, d: 0.08, g: 0.06, lp: 2000 });
          T(o, t + i * 0.24 + 0.11, { w: 'square', f: 554, d: 0.1, g: 0.06, lp: 2000 });
        }
      },
      extractStart(o, t) {
        T(o, t, { f: 1250, d: 0.07, g: 0.1 });
        T(o, t + 0.09, { f: 1660, d: 0.1, g: 0.1 });
      },
      extractTick(o, t, left) {
        T(o, t, { f: left <= 3 ? 1500 : 1100, d: 0.06, g: 0.08 });
      },
      // v0.4: the noisy exit's siren, a two-tone wail each second
      siren(o, t) {
        T(o, t, { w: 'sawtooth', f: 620, f2: 940, d: 0.45, g: 0.06, lp: 2200 });
        T(o, t + 0.45, { w: 'sawtooth', f: 940, f2: 620, d: 0.45, g: 0.06, lp: 2200 });
      },
      extractCancel(o, t) {
        T(o, t, { f: 700, f2: 350, d: 0.18, g: 0.08 });
      },
      extracted(o, t) {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => T(o, t + i * 0.08, { w: 'triangle', f, d: 0.7, g: 0.09 }));
        N(o, t, { type: 'lowpass', f: 600, a: 0.3, d: 1.2, g: 0.15 });
      },
      mia(o, t) {
        T(o, t, { w: 'sawtooth', f: 98, a: 0.2, d: 2, g: 0.12, lp: 500 });
        T(o, t, { w: 'sawtooth', f: 103.8, a: 0.2, d: 2, g: 0.1, lp: 500 });
      },
      bagTaken(o, t) {
        T(o, t, { w: 'sawtooth', f: 233, f2: 196, d: 0.6, g: 0.1, lp: 900 });
        T(o, t, { w: 'sawtooth', f: 277, f2: 233, d: 0.6, g: 0.07, lp: 900 });
      },
      rivalOut(o, t) {
        N(o, t, { f: 1800, q: 3, d: 0.04, g: 0.2 });
        T(o, t + 0.05, { f: 900, d: 0.05, g: 0.08 });
      },
      // --- camp UI ---
      uiClick(o, t) {
        T(o, t, { w: 'square', f: 1300, d: 0.02, g: 0.04, lp: 3500 });
      },
      uiBuy(o, t) {
        T(o, t, { w: 'triangle', f: 990, d: 0.06, g: 0.07 });
        T(o, t + 0.05, { w: 'triangle', f: 1480, d: 0.1, g: 0.07 });
      },
      uiBack(o, t) {
        T(o, t, { w: 'triangle', f: 700, f2: 500, d: 0.06, g: 0.05 });
      },
      uiStart(o, t) {
        N(o, t, { type: 'lowpass', f: 800, f2: 200, a: 0.05, d: 0.5, g: 0.2 });
        T(o, t, { f: 220, f2: 110, d: 0.4, g: 0.1 });
      },
    };

    // Recorded-style samples (assets/sfx, generated with ElevenLabs via Creative Claw). A cue that has a sample
    // plays it; the recipes above stay as the fallback and for HUD beeps. rate: [min, max] playback speed,
    // dur: play only this many seconds, rnd: start at a random point of the sample.
    const pick = (a, b) => (Math.random() < 0.5 ? a : b);
    const SAMPLE = {
      pistol: { s: 'pistol', g: 0.9, rate: [0.96, 1.04] },
      rifle: { s: 'rifle', g: 0.75, rate: [0.97, 1.03] },
      pistolSup: { s: 'pistol-suppressed', g: 0.45, rate: [0.95, 1.05] },
      rifleSup: { s: 'rifle-suppressed', g: 0.45, rate: [0.95, 1.05] },
      rivalShot: { s: 'rifle', g: 0.8, rate: [0.88, 0.94] },
      impact: { s: 'impact-concrete', g: 0.35, rate: [0.9, 1.15] },
      hitAlien: { s: 'hit-alien', g: 0.5, rate: [0.9, 1.1] },
      reload: { s: 'reload', g: 0.45 },
      step: (mode) => ({ s: pick('step-concrete', 'step-gravel'), g: mode === 'sneak' ? 0.1 : mode === 'sprint' ? 0.6 : 0.32, rate: mode === 'sneak' ? [1.05, 1.15] : [0.9, 1.08], cutoff: mode === 'sneak' ? 2500 : 0 }),
      search: { s: 'search-crate', g: 0.4, dur: 0.55, rnd: true, rate: [0.95, 1.05] },
      heal: { s: 'heal-injector', g: 0.6 },
      attack_swarmling: { s: 'swarmling-screech', g: 0.45, rate: [1.15, 1.35], dur: 0.6 },
      attack_stalker: { s: 'stalker-hiss', g: 0.6, rate: [0.95, 1.1], dur: 0.8 },
      attack_brute: { s: 'brute-step', g: 1, rate: [0.7, 0.8], also: 'attack_brute' },
      skitter: { s: 'swarmling-skitter', g: 0.45, rate: [0.9, 1.25], dur: 0.3, rnd: true },
      stalkerStep: { s: 'swarmling-skitter', g: 0.5, rate: [0.5, 0.6], dur: 0.3, rnd: true },
      chitter: { s: 'swarmling-screech', g: 0.22, rate: [1.3, 1.6], dur: 0.45 },
      hiss: { s: 'stalker-hiss', g: 0.35, rate: [0.9, 1.05] },
      stomp: { s: 'brute-step', g: 1, rate: [0.9, 1.05] },
      growl: { s: 'brute-roar', g: 0.35, rate: [0.6, 0.7], dur: 1.4 },
      roar: { s: 'brute-roar', g: 0.8, rate: [0.9, 1.05] },
      callerClick: { s: 'caller-click', g: 0.55, rate: [0.95, 1.05] },
      callerAlert: { s: 'caller-wail', g: 0.6, rate: [1.25, 1.35], dur: 1.1 },
      call: (stage) => ({ s: 'caller-wail', g: 0.8, rate: stage === 'HARD' ? [0.78, 0.8] : stage === 'NORMAL' ? [0.88, 0.9] : [0.98, 1.02] }),
      spawn: { s: 'hive-spawn', g: 0.8, rate: [0.9, 1.1] },
      die_swarmling: { s: 'alien-death', g: 0.45, rate: [1.3, 1.5] },
      die_stalker: { s: 'alien-death', g: 0.65, rate: [0.9, 1.0] },
      die_brute: { s: 'brute-roar', g: 0.9, rate: [0.55, 0.6], also: 'die_brute' },
      die_caller: { s: 'caller-wail', g: 0.8, rate: [0.7, 0.75], dur: 2 },
      creature: { s: 'creature-distant', g: 1.2, rate: [0.8, 1.15] },
    };
    const bufs = {};
    // Decode AF.SFX_DATA (base64 mp3) and level every sample to the same peak.
    function loadSamples(data) {
      const jobs = Object.keys(data || {}).map((k) => {
        const bin = atob(data[k]), u = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        return new Promise((res) => ctx.decodeAudioData(u.buffer, res, () => res(null))).then((b) => {
          if (!b) return;
          let peak = 0;
          for (let c = 0; c < b.numberOfChannels; c++) {
            const d = b.getChannelData(c);
            for (let i = 0; i < d.length; i++) {
              const a = d[i] < 0 ? -d[i] : d[i];
              if (a > peak) peak = a;
            }
          }
          let first = 0;
          const d0 = b.getChannelData(0);
          while (first < d0.length && Math.abs(d0[first]) < peak * 0.05) first++;
          bufs[k] = { b, norm: peak > 0.001 ? Math.min(20, 1 / peak) : 1, onset: Math.max(0, first / b.sampleRate - 0.005) };
        });
      });
      return Promise.all(jobs).then(() => Object.keys(bufs).length);
    }

    // One sound through its own gain -> low-pass -> pan chain into dest.
    function chain(o, extraCutoff) {
      const g = ctx.createGain();
      g.gain.value = o.gain == null ? 1 : o.gain;
      let tail = g;
      const cut = Math.min(o.cutoff || 20000, extraCutoff || 20000);
      if (cut < 16000) {
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = cut;
        tail.connect(f);
        tail = f;
      }
      if (o.pan) {
        const p = ctx.createStereoPanner();
        p.pan.value = o.pan;
        tail.connect(p);
        tail = p;
      }
      tail.connect(dest);
      return g;
    }
    function playSample(sp, o, t) {
      const B = bufs[sp.s];
      const src = ctx.createBufferSource();
      src.buffer = B.b;
      const rate = sp.rate ? sp.rate[0] + Math.random() * (sp.rate[1] - sp.rate[0]) : 1;
      src.playbackRate.value = rate;
      const len = B.b.duration - B.onset;
      const offset = sp.rnd ? B.onset + Math.random() * Math.max(0, len - (sp.dur || 0)) : B.onset;
      const g = chain(o, sp.cutoff);
      const lvl = ctx.createGain();
      const k = sp.g * B.norm;
      lvl.gain.value = k;
      src.connect(lvl);
      lvl.connect(g);
      if (sp.dur) {
        const end = t + sp.dur / rate;
        lvl.gain.setValueAtTime(k, Math.max(t, end - 0.05));
        lvl.gain.linearRampToValueAtTime(0.0001, end);
        src.start(t, offset, sp.dur + 0.02);
      } else src.start(t, offset);
    }
    function play(name, opts) {
      const o = opts || {};
      const t = ctx.currentTime + (o.when || 0) + 0.005;
      let sp = SAMPLE[name];
      if (typeof sp === 'function') sp = sp(o.v);
      if (sp && bufs[sp.s] && !o.synth) {
        playSample(sp, o, t);
        if (!sp.also) return true;
        name = sp.also;
      }
      const r = R[name];
      if (!r) return false;
      r(chain(o), t, o.v);
      return true;
    }
    return { play, names: Object.keys(R), noiseBuf, loadSamples, sampleNames: Object.keys(SAMPLE), samples: bufs };
  };

  // ---------- engine: the page's AudioContext, events, ambience, on/off ----------
  const PREF = 'afterfall-sound';
  let on = true;
  try {
    on = localStorage.getItem(PREF) !== 'off';
  } catch (e) {
    /* storage may be blocked */
  }
  let ctx = null, synth = null, master = null, ambBus = null;
  const amb = {};
  const L = { x: 0, y: 0 };
  let curMap = null, started = 0;
  const last = {};
  const nextT = new WeakMap();
  const stats = { played: 0, dropped: 0, byName: {}, samples: 0 };

  function build() {
    master = ctx.createGain();
    master.gain.value = A.master;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 6;
    master.connect(comp);
    comp.connect(ctx.destination);
    const sfx = ctx.createGain();
    sfx.connect(master);
    ambBus = ctx.createGain();
    ambBus.gain.value = A.ambience;
    ambBus.connect(master);
    synth = AF.AudioSynth(ctx, sfx);

    // Wind: looping noise, low-passed, slowly breathing.
    const wind = ctx.createBufferSource();
    wind.buffer = synth.noiseBuf;
    wind.loop = true;
    const wf = ctx.createBiquadFilter();
    wf.type = 'lowpass';
    wf.frequency.value = 380;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoG.gain.value = 160;
    lfo.connect(lfoG);
    lfoG.connect(wf.frequency);
    amb.wind = ctx.createGain();
    amb.wind.gain.value = 0;
    wind.connect(wf);
    wf.connect(amb.wind);
    amb.wind.connect(ambBus);
    wind.start();
    lfo.start();
    // Recorded sounds replace the synthesised ones once decoded (a moment after the first click).
    if (AF.SFX_DATA) {
      synth.loadSamples(AF.SFX_DATA).then((n) => {
        stats.samples = n;
        const W = synth.samples['wind-loop'];
        if (!W) return;
        const src = ctx.createBufferSource();
        src.buffer = W.b;
        src.loop = true;
        const g = ctx.createGain();
        g.gain.value = W.norm * 0.45;
        src.connect(g);
        g.connect(amb.wind);
        src.start();
        wind.stop();
      });
    }

    // Danger drone: two detuned low saws; louder and brighter as the threat stage rises.
    amb.droneF = ctx.createBiquadFilter();
    amb.droneF.type = 'lowpass';
    amb.droneF.frequency.value = 120;
    amb.drone = ctx.createGain();
    amb.drone.gain.value = 0;
    [55, 55.4, 82.6].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = i === 2 ? 0.35 : 0.5;
      o.connect(og);
      og.connect(amb.droneF);
      o.start();
    });
    amb.droneF.connect(amb.drone);
    amb.drone.connect(ambBus);
    amb.nextCreature = ctx.currentTime + rand(4, 9);
    amb.nextHeart = 0;
  }

  function unlock() {
    if (!on) return;
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        build();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (e) {
      ctx = null;
    }
  }
  // Browsers only start sound after a click or key press.
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', unlock, true);

  const running = () => ctx && on && ctx.state === 'running';
  function ok(key, gap) {
    const t = ctx.currentTime;
    if (last[key] !== undefined && t - last[key] < gap) return false;
    last[key] = t;
    return true;
  }
  function count(name) {
    stats.played++;
    stats.byName[name] = (stats.byName[name] || 0) + 1;
  }
  // A sound at the listener: the player's own gun, steps, HUD cues.
  function flat(name, v, gain) {
    if (started >= A.maxPerFrame + 4) return stats.dropped++;
    started++;
    count(name);
    synth.play(name, { v, gain: gain == null ? 1 : gain });
  }
  // A sound in the world. o.min keeps it faintly audible beyond its range.
  function at(name, x, y, range, v, o) {
    if (started >= A.maxPerFrame) return stats.dropped++;
    const dx = x - L.x, dy = y - L.y, d = Math.hypot(dx, dy);
    const min = (o && o.min) || 0;
    if (d > range && !min) return;
    const k = Math.max(0, 1 - d / range);
    let gain = Math.max(k * k, min) * ((o && o.gain) || 1);
    let cutoff = 700 + 17000 * k * k;
    if (curMap && d > 30 && !curMap.los(L.x, L.y, x, y)) {
      gain *= A.wallGain;
      cutoff = Math.min(cutoff, A.wallCutoff);
    }
    if (gain < 0.004) return;
    started++;
    count(name);
    synth.play(name, { v, gain, cutoff, pan: clamp(dx / A.panWidth, -0.85, 0.85) });
  }

  const FF_TYPES = { end: 1, bagTaken: 1, rivalOut: 1, die: 1 };
  function onEvent(e, ff) {
    const R = A.range;
    if (ff && !FF_TYPES[e.type]) return;
    switch (e.type) {
      case 'shot':
        if (e.a === 'rival') ok('rshot', 0.05) && at('rivalShot', e.x, e.y, R.shot);
        else flat(e.a);
        break;
      case 'impact':
        ok('impact', 0.05) && at('impact', e.x, e.y, R.impact);
        break;
      case 'hit':
        if (e.b) flat('hitMark');
        ok('hit', 0.03) && at(e.a === 'alien' ? 'hitAlien' : 'hitHuman', e.x, e.y, R.alien);
        break;
      case 'hurt':
        ok('hurt', 0.08) && flat('hurt', e.a);
        break;
      case 'die':
        if (e.a === 'player') flat('die_player');
        else if (!ff || e.a === 'rival') {
          const r = e.a === 'brute' ? R.brute : e.a === 'caller' ? R.call * 0.6 : R.die;
          ok('die' + e.a, 0.04) && at('die_' + e.a, e.x, e.y, r);
        }
        break;
      case 'attack':
        ok('atk' + e.a, 0.06) && at('attack_' + e.a, e.x, e.y, e.a === 'brute' ? R.brute : R.alien);
        if (e.a === 'brute') ok('roar', 2.5) && at('roar', e.x, e.y, R.brute);
        break;
      case 'step':
        if (e.b === 'player') flat('step', e.a);
        else ok('rstep', 0.07) && at('step', e.x, e.y, R.step, 'walk');
        break;
      case 'search':
        if (e.a === 'player') flat('search');
        else ok('rsearch', 0.2) && at('search', e.x, e.y, R.search);
        break;
      case 'reload':
      case 'reloadDone':
        if (e.a === 'player') flat(e.type);
        else at(e.type, e.x, e.y, R.step);
        break;
      case 'loot':
      case 'lootEmpty':
      case 'heal':
      case 'empty':
      case 'extractStart':
      case 'extractCancel':
      case 'bagTaken':
        flat(e.type);
        break;
      case 'extractTick':
        flat('extractTick', e.a);
        break;
      case 'siren':
        flat('siren');
        break;
      case 'callerAlert':
        at('callerAlert', e.x, e.y, R.call, null, { min: 0.12 });
        break;
      case 'call':
        ok('call', 0.5) && at('call', e.x, e.y, R.call, e.a, { min: 0.08 });
        break;
      case 'spawn':
        ok('spawn', 0.5) && at('spawn', e.x, e.y, R.spawn);
        break;
      case 'stage':
        ok('stage', 1) && flat('stage', e.a);
        break;
      case 'hostile':
        ok('hostile', 1) && flat('hostile');
        break;
      case 'rivalOut':
        at('rivalOut', e.x, e.y, R.rivalOut, null, { min: 0.1 });
        break;
      case 'end':
        if (e.a === 'extracted') flat('extracted');
        else if (e.a === 'mia') flat('mia');
        break;
    }
  }

  // Aliens and callers make sound while they move or wait, so they can be heard before they are seen.
  function creatures(g, now) {
    let n = 0;
    const R = A.range;
    for (let i = 0; i < g.aliens.length && n < A.maxAlienPerFrame; i++) {
      const a = g.aliens[i];
      if (!a.alive) continue;
      const range = a.kind === 'brute' ? R.brute : a.kind === 'caller' ? R.callerClick : R.alien;
      if (Math.abs(a.x - L.x) > range || Math.abs(a.y - L.y) > range) continue;
      const due = nextT.get(a);
      if (due !== undefined && now < due) continue;
      const chase = a.state === 'chase', busy = chase || a.state === 'investigate';
      let name = null, wait;
      if (a.kind === 'caller') {
        name = 'callerClick';
        wait = a.alert ? rand(1.6, 2.6) : rand(2.6, 4.5);
      } else if (a.kind === 'swarmling') {
        if (busy) {
          name = Math.random() < 0.1 ? 'chitter' : 'skitter';
          wait = chase ? rand(0.13, 0.2) : rand(0.25, 0.35);
        } else {
          name = 'chitter';
          wait = rand(3, 7);
        }
      } else if (a.kind === 'stalker') {
        if (busy) {
          name = Math.random() < 0.15 ? 'hiss' : 'stalkerStep';
          wait = chase ? 0.28 : 0.45;
        } else {
          name = 'hiss';
          wait = rand(4, 8);
        }
      } else if (a.kind === 'brute') {
        if (busy || (a.path && a.path.length)) {
          name = chase && Math.random() < 0.08 ? 'roar' : 'stomp';
          wait = chase ? 0.5 : 0.75;
        } else {
          name = 'growl';
          wait = rand(4, 7);
        }
      }
      if (due === undefined) wait *= Math.random(); // spread first sounds out
      nextT.set(a, now + wait);
      if (!name || due === undefined) continue;
      n++;
      at(name, a.x, a.y, range, null, { gain: busy ? 1 : 0.6 });
    }
  }

  function ambience(g, mode, now) {
    const play = mode === 'raid' && g && g.phase === 'play';
    let wind = 0.5, drone = 0, cutoff = 120;
    if (mode === 'raid' && g) {
      const s = g.phase === 'play' ? g.threatInfo().stage : null;
      wind = 1;
      drone = s === 'HARD' ? 0.85 : s === 'NORMAL' ? 0.5 : s === 'EASY' ? 0.25 : 0;
      cutoff = s === 'HARD' ? 380 : s === 'NORMAL' ? 260 : 180;
    } else if (mode === 'paused') {
      wind = 0.4;
    } else if (mode === 'results') wind = 0.3;
    amb.wind.gain.setTargetAtTime(wind * 0.35, now, 0.8);
    amb.drone.gain.setTargetAtTime(drone * 0.22, now, 1.5);
    amb.droneF.frequency.setTargetAtTime(cutoff, now, 1.5);
    if (!play) return;
    const p = g.player;
    if (p.alive && p.hp < A.lowHp && now >= amb.nextHeart) {
      const k = 1 - p.hp / A.lowHp;
      flat('heartbeat', null, 0.4 + 0.6 * k);
      amb.nextHeart = now + 1.0 - 0.45 * k;
    }
    if (now >= amb.nextCreature) {
      amb.nextCreature = now + rand(7, 16);
      const ang = rand(0, Math.PI * 2), d = rand(900, 1400);
      at('creature', L.x + Math.cos(ang) * d, L.y + Math.sin(ang) * d, A.range.creature, null, { gain: 2.5 });
    }
    creatures(g, now);
  }

  // Called once per animation frame by main.js, after the simulation steps.
  // mode: 'raid' | 'paused' | 'menu' | 'results'
  function frame(g, mode) {
    const evs = g ? g.events : null;
    if (!running()) {
      if (evs) evs.length = 0;
      return;
    }
    started = 0;
    curMap = g ? g.map : null;
    if (g) {
      L.x = g.player.x;
      L.y = g.player.y;
    }
    const now = ctx.currentTime;
    if (evs && evs.length) {
      // After death the raid runs on fast; then only a few cues are worth hearing.
      const ff = g.phase === 'ff' || (g.phase === 'done' && !g.player.alive);
      for (let i = 0; i < evs.length; i++) {
        const e = evs[i];
        if (!ff && g.time - e.t > 0.3) continue; // stale (the tab was hidden): skip rather than burst
        onEvent(e, ff);
      }
      evs.length = 0;
    }
    ambience(g, mode, now);
  }

  // ---------- on/off: M key and the header button ----------
  const btn = document.getElementById('btn-sound');
  function label() {
    if (!btn) return;
    btn.textContent = on ? 'Səs: açıq' : 'Səs: bağlı';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  function setOn(v) {
    on = !!v;
    try {
      localStorage.setItem(PREF, on ? 'on' : 'off');
    } catch (e) {
      /* ignore */
    }
    if (on) unlock();
    else if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    label();
  }
  if (btn)
    btn.addEventListener('click', () => {
      setOn(!on);
      btn.blur(); // so Space in a raid does not press it again
    });
  addEventListener('keydown', (e) => {
    if (e.code !== 'KeyM' || e.repeat) return;
    const tg = e.target;
    if (tg && tg.matches && tg.matches('input, textarea, select')) return;
    setOn(!on);
  });
  label();

  // Camp buttons click, buy and start.
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (!b || b.disabled || b.id === 'btn-sound' || !running()) return;
    const act = b.dataset.act;
    started = 0;
    if (b.id === 'btn-start' || b.id === 'btn-again') flat('uiStart');
    else if (act === 'ammo+' || act === 'buy') flat('uiBuy');
    else if (act === 'ammo-') flat('uiBack');
    else flat('uiClick');
  });

  AF.Audio = {
    frame,
    unlock,
    setOn,
    isOn: () => on,
    state: () => (ctx ? ctx.state : 'none'),
    stats,
  };
})();
