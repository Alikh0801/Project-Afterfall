// Boot, keyboard and mouse input, the fixed-step loop, and AF.test for scripted playtests.
(function () {
  'use strict';
  const C = AF.CONFIG;
  const TICK = C.tick;
  const canvas = document.getElementById('game');
  const renderer = new AF.Renderer(canvas);
  const statusEl = document.getElementById('status');
  const testMode = /[?&]test(=|&|$)/.test(location.search);

  const app = { game: null, mode: 'menu', paused: false, sandbox: false, lastOpts: null, doneT: 0 };
  const keys = {};
  const mouse = { x: C.view.w / 2, y: C.view.h / 2, down: false };
  const edges = { fire: false, interact: false, reload: false, heal: false };

  // ---------- input ----------
  const VIEW_KEY = 'afterfall.view';
  try {
    const v = JSON.parse(localStorage.getItem(VIEW_KEY) || 'null');
    if (v) renderer.setView(v.tilt, v.zoom);
  } catch (err) {}
  const CONE_KEY = 'afterfall.cone';
  try {
    const c = localStorage.getItem(CONE_KEY);
    if (c) renderer.setCone(c === 'on');
  } catch (err) {}
  const GAME_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyC', 'KeyE', 'KeyR', 'KeyH', 'Space', 'Tab'];
  addEventListener('keydown', (e) => {
    if (app.mode !== 'raid') return;
    if (e.code === 'Escape') {
      setPaused(!app.paused);
      e.preventDefault();
      return;
    }
    if (e.code === 'F3') {
      renderer.debug = !renderer.debug;
      e.preventDefault();
      return;
    }
    // v0.4: V turns the view cone off and on, to compare
    if (e.code === 'KeyV') {
      const on = renderer.setCone(!renderer.cone());
      try {
        localStorage.setItem(CONE_KEY, on ? 'on' : 'off');
      } catch (err) {}
      renderer.note(on ? 'Baxış konusu: açıq (' + C.view.cone.half * 2 + '°)   ·   V bağlayır' : 'Baxış konusu: bağlı   ·   V açır');
      e.preventDefault();
      return;
    }
    // v0.4: camera angle [ ] and distance - =, 0 back to the default; remembered in this browser
    const cam = { BracketLeft: [-0.05, 0], BracketRight: [0.05, 0], Minus: [0, -1 / 16], Equal: [0, 1 / 16] }[e.code];
    if (cam || e.code === 'Digit0') {
      const v = renderer.view();
      const n = cam ? renderer.setView(v.tilt + cam[0], v.zoom + cam[1]) : renderer.setView(C.view.tilt, 1);
      try {
        localStorage.setItem(VIEW_KEY, JSON.stringify({ tilt: n.tilt, zoom: n.zoom }));
      } catch (err) {}
      renderer.note('Kamera: bucaq ' + n.deg + '°, görünən en ≈ ' + n.metres + ' m   ·   [ ] bucaq, − = məsafə, 0 əvvəlki');
      e.preventDefault();
      return;
    }
    if (GAME_KEYS.includes(e.code)) e.preventDefault();
    if (!keys[e.code]) {
      if (e.code === 'KeyE') edges.interact = true;
      if (e.code === 'KeyR') edges.reload = true;
      if (e.code === 'KeyH') edges.heal = true;
    }
    keys[e.code] = true;
  });
  addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });
  addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
    mouse.down = false;
    if (app.mode === 'raid' && !testMode) setPaused(true);
  });
  function toCanvas(e) {
    const r = canvas.getBoundingClientRect();
    const s = Math.min(r.width / C.view.w, r.height / C.view.h);
    const ox = (r.width - C.view.w * s) / 2, oy = (r.height - C.view.h * s) / 2;
    mouse.x = (e.clientX - r.left - ox) / s;
    mouse.y = (e.clientY - r.top - oy) / s;
  }
  canvas.addEventListener('pointermove', toCanvas);
  canvas.addEventListener('pointerdown', (e) => {
    if (app.mode !== 'raid' || app.paused) return;
    toCanvas(e);
    if (e.button === 0) {
      mouse.down = true;
      edges.fire = true;
    }
  });
  addEventListener('pointerup', (e) => {
    if (e.button === 0) mouse.down = false;
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // D-46: the cursor on (or near) a creature's picture aims at that creature; elsewhere at the ground under it.
  function aimTarget() {
    return app.mode === 'raid' && !app.paused ? renderer.pick(mouse.x, mouse.y, C.view.aimAssist) : null;
  }
  function aimWorld() {
    const t = aimTarget();
    return t ? { x: t.x, y: t.y } : renderer.screenToWorld(mouse.x, mouse.y);
  }
  function liveInput() {
    const k = keys;
    const aim = aimWorld();
    return {
      mx: (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0),
      my: (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0),
      sprint: !!(k.ShiftLeft || k.ShiftRight),
      sneak: !!k.KeyC,
      fire: mouse.down,
      fireEdge: edges.fire,
      interactEdge: edges.interact,
      reloadEdge: edges.reload,
      healEdge: edges.heal,
      aimX: aim.x,
      aimY: aim.y,
    };
  }
  const clearEdges = () => {
    edges.fire = edges.interact = edges.reload = edges.heal = false;
  };
  function idleInput(g) {
    return { mx: 0, my: 0, aimX: g.player.x + 1, aimY: g.player.y };
  }

  // ---------- raid flow ----------
  function startRaid(opts, sandbox) {
    app.lastOpts = opts;
    app.sandbox = !!sandbox;
    app.game = new AF.Game(opts);
    app.mode = 'raid';
    app.paused = false;
    app.doneT = 0;
    renderer.cam.init = false;
    for (const k in keys) keys[k] = false;
    mouse.down = false;
    clearEdges();
    AF.UI.show(null);
    canvas.focus && canvas.focus();
  }
  function setPaused(p) {
    if (app.mode !== 'raid') return;
    app.paused = p;
    AF.UI.show(p ? 'pause' : null);
  }
  function endRaid() {
    app.mode = 'results';
    AF.UI.showResults(app.game.results, app.sandbox);
    saveHot();
  }

  AF.UI.init({
    onStart(lo) {
      const p = AF.Profile.data;
      if (p.credits < lo.cost) return;
      p.credits -= lo.cost;
      p.ammo[lo.weapon] = 0; // the stash goes into the raid
      AF.Profile.save();
      startRaid({ seed: p.seed, weapon: lo.weapon, armor: lo.armor, suppressor: lo.suppressor, insure: lo.insure, extraAmmo: lo.extraAmmo }, false);
    },
    onBack() {
      app.mode = 'menu';
      AF.UI.show('base');
    },
    onAgain() {
      const o = Object.assign({}, app.lastOpts);
      const p = AF.Profile.data, lo = AF.UI.loadout();
      if (p.credits < lo.cost) {
        app.mode = 'menu';
        AF.UI.show('base');
        return;
      }
      p.credits -= lo.cost;
      p.ammo[lo.weapon] = 0;
      AF.Profile.save();
      startRaid({ seed: o.seed, weapon: lo.weapon, armor: lo.armor, suppressor: lo.suppressor, insure: lo.insure, extraAmmo: lo.extraAmmo }, false);
    },
    onResume() {
      setPaused(false);
    },
    onAbandon() {
      app.paused = false;
      AF.UI.show(null);
      app.game.finish('mia');
    },
  });

  // ---------- loop ----------
  let last = performance.now(), acc = 0, fpsT = 0, frames = 0, fps = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    frames++;
    fpsT += dt;
    if (fpsT >= 1) {
      fps = frames;
      frames = 0;
      fpsT = 0;
    }
    const g = app.game;
    if (app.mode === 'raid' && g && !app.paused && !testMode) {
      if (g.phase === 'play') {
        acc += dt;
        let steps = 0;
        while (acc >= TICK && steps < 6 && g.phase === 'play') {
          g.update(TICK, liveInput());
          clearEdges();
          acc -= TICK;
          steps++;
        }
        if (steps === 6) acc = 0;
      } else if (g.phase === 'ff') {
        const t0 = performance.now();
        let n = 0;
        while (g.phase === 'ff' && n < C.fastForwardTicksPerFrame && performance.now() - t0 < 12) {
          g.update(TICK, idleInput(g));
          n++;
        }
      }
      if (g.phase === 'done') {
        app.doneT += dt;
        if (app.doneT > 1.2) endRaid();
      }
    }
    // Sound for what happened in this frame's steps (no-op until the first click or key press).
    AF.Audio.frame(g, app.mode === 'raid' ? (app.paused ? 'paused' : 'raid') : app.mode);
    if (g && (app.mode === 'raid' || app.mode === 'results')) {
      renderer.draw(g, renderer.screenToWorld(mouse.x, mouse.y), { crosshair: app.mode === 'raid' && !app.paused, bigMap: app.mode === 'raid' && !app.paused && !!keys.Tab, target: aimTarget() });
    } else drawIdle();
    if (app.mode === 'raid' && g) {
      const ti = g.threatInfo();
      statusEl.textContent = (renderer.debug ? fps + ' fps · ' : '') + 'seed ' + g.seed + (ti.stage ? ' · təhlükə ' + ti.stage : '');
    } else statusEl.textContent = '';
  }

  // Behind the camp screen: a slow pan over the city.
  let idleGame = null;
  function drawIdle() {
    if (!idleGame) idleGame = new AF.Game({ seed: 7 });
    const t = performance.now() / 1000;
    idleGame.player.x = C.world.w / 2 + Math.cos(t * 0.05) * C.world.w * 0.32;
    idleGame.player.y = C.world.h / 2 + Math.sin(t * 0.07) * C.world.h * 0.3;
    renderer.draw(idleGame, { x: idleGame.player.x, y: idleGame.player.y }, { preview: true });
  }

  // ---------- persistence across new versions ----------
  function hotState() {
    return { profile: AF.Profile.data };
  }
  function saveHot() {
    AF.Profile.save();
  }
  function boot(saved) {
    AF.Profile.load(saved);
    AF.UI.show('base');
    requestAnimationFrame(frame);
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(hotState);
  if (hot && hot.ready) hot.ready(boot);
  else boot((hot && hot.data) || {});

  // ---------- AF.test: scripted playtests (playtest-loop) ----------
  // A route step: { ticks | seconds, move: [x, y], sprint, sneak, fire, aim: [wx, wy] | 'nearest', interact, reload, heal }.
  function scriptedInput(g, s, i) {
    let aimX = g.player.x + 1, aimY = g.player.y;
    if (s.fight) {
      // Shoot back only when an alien is in sight and close.
      const t = nearestEnemy(g, 340);
      const mv = s.move || [0, 0];
      return {
        mx: mv[0], my: mv[1], sprint: !!s.sprint && !t, sneak: !!s.sneak && !t,
        fire: !!t, fireEdge: !!t && i % 6 === 0, reloadEdge: !t && g.player.ammo < 4 && i % 30 === 0,
        aimX: t ? t.x : s.aim ? s.aim[0] : aimX, aimY: t ? t.y : s.aim ? s.aim[1] : aimY,
      };
    }
    if (s.aim === 'nearest') {
      const t = nearestEnemy(g);
      if (t) {
        aimX = t.x;
        aimY = t.y;
      }
    } else if (s.aim) {
      aimX = s.aim[0];
      aimY = s.aim[1];
    }
    const mv = s.move || [0, 0];
    return {
      mx: mv[0], my: mv[1], sprint: !!s.sprint, sneak: !!s.sneak,
      fire: !!s.fire, fireEdge: !!s.fire && i % 6 === 0,
      interactEdge: !!s.interact && i === 0, reloadEdge: !!s.reload && i === 0, healEdge: !!s.heal && i === 0,
      aimX, aimY,
    };
  }
  function nearestEnemy(g, range) {
    const p = g.player;
    let best = null, bd = range || 600;
    for (const a of g.aliens) {
      if (!a.alive) continue;
      const d = AF.U.dist(p.x, p.y, a.x, a.y);
      if (d < bd && g.map.los(p.x, p.y, a.x, a.y)) {
        best = a;
        bd = d;
      }
    }
    return best;
  }
  function step(n, s) {
    const g = app.game;
    for (let i = 0; i < n && g.phase === 'play'; i++) g.update(TICK, scriptedInput(g, s || {}, i));
    return g.snapshot();
  }

  AF.test = {
    start(opts) {
      startRaid(Object.assign({ seed: 1 }, opts || {}), true);
      return app.game.snapshot();
    },
    game: () => app.game,
    snapshot: () => app.game.snapshot(),
    results: () => app.game.results,
    step,
    run(route) {
      for (const s of route) {
        step(s.ticks || Math.round((s.seconds || 0) / TICK), s);
        if (app.game.phase !== 'play') break;
      }
      return app.game.snapshot();
    },
    // Walk the player along a nav path. opts: { sprint, sneak, fire, aim, maxSeconds }
    walkTo(x, y, opts) {
      const g = app.game, o = opts || {};
      const maxTicks = Math.round((o.maxSeconds || 60) / TICK);
      let path = g.nav.findPath(g.player.x, g.player.y, x, y) || [{ x, y }];
      for (let i = 0; i < maxTicks && g.phase === 'play'; i++) {
        const p = g.player;
        while (path.length && AF.U.dist(p.x, p.y, path[0].x, path[0].y) < 10) path.shift();
        if (!path.length) break;
        const wp = path[0], d = AF.U.dist(p.x, p.y, wp.x, wp.y);
        const s = Object.assign({}, o, { move: [(wp.x - p.x) / d, (wp.y - p.y) / d] });
        if (!o.aim) s.aim = o.fire ? 'nearest' : [wp.x, wp.y];
        if (o.fight) s.aim = [wp.x, wp.y];
        g.update(TICK, scriptedInput(g, s, i));
        if (i % 60 === 59) path = g.nav.findPath(p.x, p.y, x, y) || path;
      }
      return g.snapshot();
    },
    // Walk to the nearest container that still has loot and search it.
    lootNearest(opts) {
      const g = app.game, p = g.player;
      let best = null, bd = Infinity;
      for (const c of g.containers) {
        if (c.searched && !c.items.length) continue;
        if (c.kind === 'playerBag') continue;
        const d = AF.U.dist(p.x, p.y, c.x + c.w / 2, c.y + c.h / 2);
        if (d < bd) {
          best = c;
          bd = d;
        }
      }
      if (!best) return g.snapshot();
      this.walkTo(best.x + best.w / 2, best.y + best.h / 2, opts);
      step(1, { interact: true });
      step(Math.round((C.player.searchTime + 0.2) / TICK), {});
      return g.snapshot();
    },
    ffToEnd(maxSeconds) {
      const g = app.game;
      const n = Math.round((maxSeconds || C.raidSeconds) / TICK);
      for (let i = 0; i < n && g.phase !== 'done'; i++) g.update(TICK, idleInput(g));
      return g.snapshot();
    },
    showResults() {
      if (app.game.phase === 'done') endRaid();
      return app.game.results;
    },
    render(o) {
      renderer.cam.init = false;
      renderer.draw(app.game, renderer.screenToWorld(mouse.x, mouse.y), Object.assign({ crosshair: false, target: aimTarget() }, o));
    },
    debug(on) {
      renderer.debug = !!on;
    },
    teleport(x, y) {
      const p = app.game.player;
      p.x = x;
      p.y = y;
      renderer.cam.init = false;
      return app.game.snapshot();
    },
    // where a point z above the ground is on the 1280x720 view (v0.3: the view is angled)
    screenOf(wx, wy, z) {
      return renderer.worldToScreen(wx, wy, z || 0);
    },
    // v0.4: turn the view cone on or off (not saved); returns whether it is on
    cone(on) {
      if (on !== undefined) renderer.setCone(on);
      return renderer.cone();
    },
    // v0.4: set the camera angle and distance (not saved), returns the view
    view(tilt, zoom) {
      return renderer.setView(tilt, zoom);
    },
    // what the cursor at a screen point aims at (D-46): { x, y, target }
    aimAt(sx, sy) {
      mouse.x = sx;
      mouse.y = sy;
      const t = renderer.pick(sx, sy, C.view.aimAssist), a = aimWorld();
      return { x: a.x, y: a.y, target: t ? t.kind : null };
    },
    setMouse(wx, wy) {
      const m = renderer.worldToScreen(wx, wy);
      mouse.x = m.x;
      mouse.y = m.y;
    },
    testMode,
  };
})();
