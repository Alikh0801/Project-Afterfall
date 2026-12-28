// Raid simulation: player, rival squads, aliens, noise and the callers' waves. Nothing here draws.
(function () {
  'use strict';
  const U = AF.U;
  const C = AF.CONFIG;

  const LOOT = [
    { name: 'Mis kabel', cat: 'Material', value: 40, tier: 1 },
    { name: 'Batareya', cat: 'Material', value: 60, tier: 1 },
    { name: 'Elektron plata', cat: 'Material', value: 90, tier: 2 },
    { name: 'Sursat qutusu', cat: 'Hərbi', value: 70, tier: 1 },
    { name: 'Silah hissəsi', cat: 'Hərbi', value: 120, tier: 2 },
    { name: 'Taktiki ratsiya', cat: 'Hərbi', value: 160, tier: 2 },
    { name: 'Yadplanetli toxuması', cat: 'Yadplanetli', value: 150, tier: 2 },
    { name: 'Spor kapsulu', cat: 'Yadplanetli', value: 210, tier: 3 },
    { name: 'Enerji nüvəsi', cat: 'Yadplanetli', value: 260, tier: 3 },
    { name: 'Naməlum cihaz', cat: 'Yadplanetli', value: 320, tier: 3 },
    { name: 'Qızıl saat', cat: 'Dəyərli', value: 140, tier: 2 },
    { name: 'Məlumat diski', cat: 'Dəyərli', value: 180, tier: 2 },
    { name: 'Hərbi sənədlər', cat: 'Dəyərli', value: 220, tier: 3 },
  ];
  AF.LOOT = LOOT;

  const stageOf = (threat) => (threat >= C.threat.hardAt ? 'HARD' : threat >= C.threat.normalAt ? 'NORMAL' : 'EASY');
  AF.stageOf = stageOf;
  const STAGE_RANK = { EASY: 1, NORMAL: 2, HARD: 3 };

  const NOISE_NAMES = { shot: 'atəş', sprint: 'qaçış', walk: 'addım', sneak: 'ehtiyatlı addım', search: 'axtarış', heal: 'müalicə', siren: 'sirena' };
  const KIND_NAMES = { swarmling: 'Swarmling', stalker: 'Stalker', brute: 'Brute', caller: 'Nexorat' };
  AF.KIND_NAMES = KIND_NAMES;

  const itemsValue = (items) => items.reduce((s, it) => s + (it.gear ? 0 : it.value), 0);
  AF.itemsValue = itemsValue;

  AF.Game = function (opts) {
    opts = opts || {};
    const g = this;
    const seed = opts.seed >>> 0 || 1;
    const rng = U.rng(seed);
    const map = AF.buildMap();
    const nav = new AF.Nav(map, C.world.cell, 10);
    let nextId = 1;

    const aliens = [], rivals = [], containers = [];
    const stats = {
      shots: 0,
      hits: 0,
      kills: { swarmling: 0, stalker: 0, brute: 0, caller: 0, rival: 0 },
      waves: { EASY: 0, NORMAL: 0, HARD: 0 },
      wavesNearPlayer: 0,
      damageTaken: 0,
      loudest: 0,
      searched: 0,
      maxStage: null,
      callerAlertedBy: null,
      firstAlertAt: null,
    };
    // Rival squads (v0.2.1: several). hostile/rolled: towards the player; foes/met: towards other squads.
    const squads = C.rivals.squads.map((d, i) => ({
      id: i, name: d.name, enterAt: d.enterAt || 0, spawn: map.rivalSpawns[i % map.rivalSpawns.length], entered: false, members: [],
      hostile: false, rolled: false, spaceT: 0, extracting: false, zone: null, foes: new Set(), met: new Set(),
    }));

    Object.assign(g, {
      seed, rng, map, nav, aliens, rivals, containers, stats, squads,
      time: 0,
      timeLeft: C.raidSeconds,
      phase: 'play', // play -> (ff: player dead, raid runs on) -> done
      noises: [],
      tracers: [],
      decals: [],
      messages: [],
      timeline: [],
      events: [], // sound cues for audio.js; drained by the page every frame
      fx: { shake: 0, flash: 0, hit: 0 },
      prompt: null,
      results: null,
      pathBudget: 0,
    });

    // ---------- helpers ----------
    const active = (e) => e.alive && !e.extracted;
    const dist = (a, b) => U.dist(a.x, a.y, b.x, b.y);
    function msg(text, tone) {
      g.messages.push({ text, tone: tone || 'info', t: 0, life: 4.5 });
      if (g.messages.length > 6) g.messages.shift();
    }
    function log(text) {
      g.timeline.push({ t: g.time, text });
    }
    // Sound cue for audio.js. It only records what happened: no rng, no game state, so runs stay identical.
    function emit(type, x, y, a, b) {
      if (g.events.length < 256) g.events.push({ type, x, y, a, b, t: g.time });
    }
    function makeItem(name, cat, value, extra) {
      return Object.assign({ id: nextId++, name, cat, value, gear: null, insured: false, extractedBy: null }, extra || {});
    }
    function rollItems(tier) {
      const n = 1 + (rng.next() < 0.2 + 0.2 * tier ? 1 : 0);
      const out = [];
      for (let k = 0; k < n; k++) {
        let total = 0;
        const ws = LOOT.map((it) => {
          const w = it.tier === tier ? 3 : it.tier < tier ? 1.5 : it.tier === tier + 1 ? 0.6 : 0.15;
          total += w;
          return w;
        });
        let r = rng.next() * total, pick = LOOT[0];
        for (let i = 0; i < LOOT.length; i++) {
          r -= ws[i];
          if (r <= 0) {
            pick = LOOT[i];
            break;
          }
        }
        out.push(makeItem(pick.name, pick.cat, pick.value));
      }
      return out;
    }
    function addContainer(kind, x, y, w, h, items, label) {
      const c = { id: nextId++, kind, x, y, w, h, items, searched: false, claim: null, label };
      containers.push(c);
      return c;
    }
    function dropBag(x, y, items, kind, label) {
      return addContainer(kind, x - 11, y - 9, 22, 18, items, label);
    }
    const cx = (c) => c.x + c.w / 2, cy = (c) => c.y + c.h / 2;

    function canSee(o, t, range) {
      if (t === g.player && t.mode === 'sneak') range *= C.player.sneakSightFactor;
      if (U.dist2(o.x, o.y, t.x, t.y) > range * range) return false;
      return map.los(o.x, o.y, t.x, t.y);
    }
    function nearestVisibleHuman(o, range) {
      let best = null, bd = Infinity;
      const p = g.player;
      if (p.alive && canSee(o, p, range)) {
        best = p;
        bd = dist(o, p);
      }
      for (const r of rivals) {
        if (!active(r)) continue;
        const d = dist(o, r);
        if (d < bd && canSee(o, r, range)) {
          best = r;
          bd = d;
        }
      }
      return best;
    }

    // ---------- movement ----------
    function navTo(e, x, y, force) {
      if (!force && e.goal && Math.abs(e.goal.x - x) + Math.abs(e.goal.y - y) < 48 && e.path && e.path.length && e.repathT > 0) return;
      e.goal = { x, y };
      if (map.clearMove(e.x, e.y, x, y)) {
        e.path = [{ x, y }];
        e.repathT = 1;
        return;
      }
      if (g.pathBudget <= 0) {
        e.repathT = 0;
        return;
      }
      g.pathBudget--;
      e.path = nav.findPath(e.x, e.y, x, y) || [];
      e.repathT = 1.2 + rng.next() * 0.4;
    }
    function followPath(e, speed, dt) {
      const path = e.path;
      if (!path || !path.length) return true;
      const wp = path[0];
      const dx = wp.x - e.x, dy = wp.y - e.y, d = Math.hypot(dx, dy), step = speed * dt;
      if (d <= Math.max(step, 3)) {
        e.x = wp.x;
        e.y = wp.y;
        path.shift();
      } else {
        e.x += (dx / d) * step;
        e.y += (dy / d) * step;
        e.face = Math.atan2(dy, dx);
      }
      map.collide(e);
      return path.length === 0;
    }
    // If an agent has been pushing into a corner, drop its path so it plans again.
    function checkStuck(e) {
      if (e.path && e.path.length) {
        if (U.dist(e.x, e.y, e.lastX, e.lastY) < 2) e.stuck = (e.stuck || 0) + 1;
        else e.stuck = 0;
        if (e.stuck >= 4) {
          e.stuck = 0;
          const goal = e.goal;
          e.path = null;
          e.repathT = 0;
          e.x += rng.range(-4, 4);
          e.y += rng.range(-4, 4);
          map.collide(e);
          if (goal) navTo(e, goal.x, goal.y, true);
        }
      }
      e.lastX = e.x;
      e.lastY = e.y;
    }
    function awayPoint(e, from, len) {
      const a = Math.atan2(e.y - from.y, e.x - from.x) + rng.range(-0.5, 0.5);
      return nav.freePoint(U.clamp(e.x + Math.cos(a) * len, 60, map.w - 60), U.clamp(e.y + Math.sin(a) * len, 60, map.h - 60));
    }

    // ---------- noise (GDD 8.1) ----------
    function noise(x, y, r, kind, src) {
      const team = src ? src.team : 'world';
      g.noises.push({ x, y, r, t: 0, life: kind === 'shot' ? 0.55 : kind === 'siren' ? 1.0 : 0.7, kind, team });
      const p = g.player;
      if (src === p) {
        p.noiseLevel = Math.max(p.noiseLevel, r);
        if (r > stats.loudest) stats.loudest = r;
      }
      if (team !== 'player' && team !== 'rival') return;
      if (ECO.on && r >= ECO.loud) remember(x, y, r);
      for (const a of aliens) {
        if (!a.alive) continue;
        const d = U.dist(x, y, a.x, a.y);
        const hr = a.kind === 'caller' ? r * C.threat.hearMultiplier : r;
        if (d > hr) continue;
        // Walls muffle sound: beyond 60% of the radius, a listener needs a clear line.
        if (d > hr * 0.6 && !map.los(x, y, a.x, a.y)) continue;
        if (a.kind === 'caller') callerHear(a, x, y, kind, src);
        else if (a.state !== 'chase') investigate(a, x, y);
      }
    }
    g.noise = noise;

    // ---------- living ecosystem (v0.4, a 2D test of D-15) ----------
    // The city remembers where it was loud; new hives grow there and wandering aliens drift there.
    const ECO = C.ecosystem || { on: false };
    g.loud = [];
    g.newHives = [];
    let spreadT = 0;
    function remember(x, y, r) {
      for (const m of g.loud) {
        if (U.dist2(m.x, m.y, x, y) < 200 * 200) {
          m.w += r;
          m.t = g.time;
          return;
        }
      }
      g.loud.push({ x, y, w: r, t: g.time });
      if (g.loud.length > 40) g.loud.shift();
    }
    // all hives waves and roamers can use: the map's own and the new ones that have opened
    function hives() {
      if (!g.newHives.length) return map.hives;
      return map.hives.concat(g.newHives.filter((h) => h.open));
    }
    function loudest() {
      let best = null, bw = 0;
      for (const m of g.loud) {
        const w = m.w * (1 - (g.time - m.t) / ECO.memory);
        if (w > bw) {
          bw = w;
          best = m;
        }
      }
      return best;
    }
    function updateEcosystem(dt) {
      g.loud = g.loud.filter((m) => g.time - m.t < ECO.memory);
      for (const h of g.newHives) {
        if (h.open || g.time - h.born < ECO.growTime) continue;
        h.open = true;
        for (let i = 0; i < ECO.brood; i++) spawnAlien('swarmling', h.x + rng.range(-25, 25), h.y + rng.range(-25, 25), { roam: true, home: { x: h.x, y: h.y } });
        emit('spawn', h.x, h.y);
        log('Yeni yuva açıldı, ' + ECO.brood + ' swarmling çıxdı');
        if (U.dist(h.x, h.y, g.player.x, g.player.y) < 900) msg('Yaxınlıqda yeni yuva açıldı', 'caller');
      }
      if (g.time < ECO.spreadFrom || g.newHives.length >= ECO.maxNew) return;
      spreadT -= dt;
      if (spreadT > 0) return;
      const m = loudest();
      if (!m) return;
      spreadT = ECO.spreadEvery;
      const all = map.hives.concat(g.newHives);
      for (let k = 0; k < 12; k++) {
        // near the loud place, but you are often standing in it: look up to 600 px around
        const a = rng.range(-Math.PI, Math.PI), d = rng.range(200, 600);
        const q = nav.freePoint(U.clamp(m.x + Math.cos(a) * d, 80, map.w - 80), U.clamp(m.y + Math.sin(a) * d, 80, map.h - 80));
        if (U.dist(q.x, q.y, g.player.x, g.player.y) < ECO.minPlayer) continue;
        if (map.extractAt(q.x, q.y)) continue;
        if (all.some((h) => U.dist(h.x, h.y, q.x, q.y) < ECO.minHive)) continue;
        g.newHives.push({ x: q.x, y: q.y, born: g.time, open: false });
        stats.newHives = (stats.newHives || 0) + 1;
        log('Səs-küylü yerdə yeni yuva böyüyür');
        return;
      }
    }

    // ---------- callers and waves (GDD 8.2-8.4) ----------
    function callerHear(c, x, y, kind, src) {
      c.zone = { x, y };
      c.zoneTeam = src.team;
      if (src === g.player) c.heardPlayer = true;
      c.threat = Math.min(100, c.threat + (C.threat.add[kind] || 0));
      if (!c.alert) {
        c.alert = true;
        emit('callerAlert', c.x, c.y, src === g.player ? 'player' : 'rival');
        c.callT = C.threat.firstCallDelay;
        c.repoT = 0;
        if (stats.firstAlertAt === null) stats.firstAlertAt = g.time;
        if (src === g.player) {
          stats.callerAlertedBy = stats.callerAlertedBy || 'player';
          msg('Nexorat səni eşitdi (' + NOISE_NAMES[kind] + ')', 'caller');
          log('Nexorat oyunçunu eşitdi: ' + NOISE_NAMES[kind]);
        } else {
          stats.callerAlertedBy = stats.callerAlertedBy || 'rival';
          log('Nexorat rəqib squad-ı eşitdi: ' + NOISE_NAMES[kind]);
        }
      }
      setStage(c);
    }
    // A caller concerns the player if it heard them, or if its waves gather near them (v0.2.1).
    function concerns(c) {
      const p = g.player;
      return !!c.heardPlayer || (!!c.zone && U.dist(c.zone.x, c.zone.y, p.x, p.y) < C.threat.meterRange);
    }
    function setStage(c) {
      const s = stageOf(c.threat);
      if (s === c.stage) return;
      c.stage = s;
      if (!stats.maxStage || STAGE_RANK[s] > STAGE_RANK[stats.maxStage]) stats.maxStage = s;
      if (s !== 'EASY') {
        emit('stage', c.x, c.y, s);
        if (concerns(c)) msg('Təhlükə yüksəldi: ' + s, s === 'HARD' ? 'danger' : 'warn');
        log('Təhlükə ' + s + ' oldu' + (concerns(c) ? '' : ' (uzaqdakı Nexorat)'));
      }
    }
    function pickHive(c) {
      const p = g.player;
      const focus = p.alive ? p : c.zone || c;
      let best = null, bd = Infinity, far = null, fd = -1;
      for (const h of hives()) {
        const dp = U.dist(h.x, h.y, focus.x, focus.y);
        const dc = U.dist(h.x, h.y, c.x, c.y);
        if (dp >= C.threat.minSpawnDistance && dc < bd) {
          best = h;
          bd = dc;
        }
        if (dp > fd) {
          far = h;
          fd = dp;
        }
      }
      return best || far;
    }
    function callWave(c) {
      const W = C.waves, stage = c.stage;
      const mine = aliens.filter((a) => a.alive && a.owner === c);
      let room = C.threat.maxAlivePerCaller - mine.filter((a) => a.kind !== 'brute').length;
      const hive = pickHive(c);
      const spawned = [];
      const spawn = (kind, n) => {
        for (let i = 0; i < n && (room > 0 || kind === 'brute'); i++, room--) {
          const a = spawnAlien(kind, hive.x + rng.range(-30, 30), hive.y + rng.range(-30, 30), { summoned: true, owner: c });
          spawned.push(a);
        }
      };
      if (stage === 'EASY') {
        spawn('swarmling', Math.min(W.EASY.swarmlingMax, W.EASY.swarmlingBase + W.EASY.swarmlingGrowth * c.waveN.EASY));
      } else if (stage === 'NORMAL') {
        spawn('stalker', W.NORMAL.stalkers);
        spawn('swarmling', W.NORMAL.swarmlings);
      } else {
        const brutes = mine.filter((a) => a.kind === 'brute').length;
        spawn('brute', Math.max(0, W.HARD.brutes - brutes));
        spawn('stalker', W.HARD.escortStalkers);
      }
      c.waveN[stage]++;
      stats.waves[stage]++;
      g.noises.push({ x: c.x, y: c.y, r: 1100, t: 0, life: 1.6, kind: 'call', team: 'alien' });
      g.lastCall = { x: c.x, y: c.y, t: g.time };
      emit('call', c.x, c.y, stage);
      if (spawned.length) emit('spawn', hive.x, hive.y, stage, spawned.length);
      // Everything this caller has summoned converges on the latest noise.
      for (const a of aliens) if (a.alive && a.owner === c && a.state !== 'chase') investigate(a, c.zone.x, c.zone.y);
      const p = g.player;
      const near = p.alive && c.zoneTeam === 'player';
      if (near) stats.wavesNearPlayer++;
      const counts = {};
      for (const a of spawned) counts[a.kind] = (counts[a.kind] || 0) + 1;
      if (!spawned.length) {
        log(stage + ' çağırış: limit dolub, yeni yadplanetli gəlmədi');
        return;
      }
      const what = Object.keys(counts).map((k) => counts[k] + ' ' + KIND_NAMES[k]).join(', ');
      const text = stage + ' dalğa: ' + what;
      const heard = !p.alive || U.dist(p.x, p.y, c.zone.x, c.zone.y) < 1500;
      if (near || heard) msg((near ? '' : 'Uzaqda — ') + text, stage === 'HARD' ? 'danger' : stage === 'NORMAL' ? 'warn' : 'caller');
      log(text + (near ? '' : ' (rəqiblərə)'));
    }

    function spawnAlien(kind, x, y, extra) {
      const s = C.aliens[kind];
      const p = nav.freePoint(x, y);
      const a = Object.assign(
        {
          id: nextId++, kind, team: 'alien', x: p.x, y: p.y, radius: s.radius, hp: s.hp, maxHp: s.hp, alive: true,
          state: 'wander', target: null, path: null, goal: null, repathT: 0, thinkT: rng.next() * 0.2, attackT: 0,
          home: { x: p.x, y: p.y }, summoned: false, owner: null, hitT: 0, face: rng.range(-Math.PI, Math.PI), waitT: rng.range(0, 2),
          lastX: p.x, lastY: p.y,
        },
        extra || {}
      );
      aliens.push(a);
      return a;
    }
    // v0.4: the nearest remembered loud place within reach, picked with chance ECO.gather
    function gatherSpot(a) {
      if (rng.next() >= ECO.gather) return null;
      let best = null, bd = ECO.gatherRange * ECO.gatherRange;
      for (const m of g.loud) {
        const d = U.dist2(a.x, a.y, m.x, m.y);
        if (d < bd) {
          bd = d;
          best = m;
        }
      }
      return best;
    }
    function investigate(a, x, y) {
      a.state = 'investigate';
      a.target = null;
      navTo(a, x + rng.range(-50, 50), y + rng.range(-50, 50), true);
    }

    function updateCaller(c, dt) {
      const S = C.aliens.caller;
      c.thinkT -= dt;
      c.repathT -= dt;
      if (c.thinkT <= 0) {
        c.thinkT = 0.25;
        checkStuck(c);
        const h = nearestVisibleHuman(c, S.fleeDistance);
        if (h) {
          const p = awayPoint(c, h, 320);
          navTo(c, p.x, p.y, true);
          c.fleeT = 1.5;
        } else if ((c.fleeT || 0) > 0) {
          c.fleeT -= 0.25;
        } else if (c.alert) {
          c.repoT -= 0.25;
          const dz = U.dist(c.x, c.y, c.zone.x, c.zone.y);
          if (c.repoT <= 0 || dz < S.keepDistance - 100 || dz > S.keepDistance + 260) {
            const a = Math.atan2(c.y - c.zone.y, c.x - c.zone.x) + rng.range(-0.9, 0.9);
            const p = nav.freePoint(U.clamp(c.zone.x + Math.cos(a) * S.keepDistance, 60, map.w - 60), U.clamp(c.zone.y + Math.sin(a) * S.keepDistance, 60, map.h - 60));
            navTo(c, p.x, p.y, true);
            c.repoT = 6;
          }
        } else if (!c.path || !c.path.length) {
          c.waitT -= 0.25;
          if (c.waitT <= 0) {
            navTo(c, c.home.x + rng.range(-140, 140), c.home.y + rng.range(-140, 140), true);
            c.waitT = rng.range(2, 4);
          }
        }
      }
      if (c.alert) {
        c.threat = U.clamp(c.threat + (C.threat.perSecondAlert - C.threat.decayPerSecond) * dt, 0, 100);
        setStage(c);
        c.callT -= dt;
        if (c.callT <= 0) {
          callWave(c);
          c.callT = C.threat.callInterval[c.stage];
        }
      }
      const speed = S.speed * ((c.fleeT || 0) > 0 ? 1.3 : c.alert ? 1 : 0.45);
      followPath(c, speed, dt);
    }

    function updateAlien(a, dt) {
      const S = C.aliens[a.kind];
      a.attackT -= dt;
      a.thinkT -= dt;
      a.repathT -= dt;
      if (a.hitT > 0) a.hitT -= dt;
      if (a.thinkT <= 0) {
        a.thinkT = 0.2 + rng.next() * 0.05;
        checkStuck(a);
        const seen = nearestVisibleHuman(a, S.sight);
        const t = a.target && active(a.target) ? a.target : null;
        if (seen) {
          a.target = seen;
          a.state = 'chase';
          a.lastSeen = { x: seen.x, y: seen.y };
          a.lostT = 0;
        } else if (a.state === 'chase') {
          if (t && dist(a, t) < 60) a.lastSeen = { x: t.x, y: t.y };
          else {
            a.lostT += 0.2;
            if (!t || a.lostT > 3.5) investigate(a, a.lastSeen.x, a.lastSeen.y);
          }
        } else if (a.guard && a.guard.alive && (a.state === 'wander' || a.state === 'linger') && dist(a, a.guard) > C.escort.catchUp) {
          // An escort walks back to the one it follows (a caller or a roaming stalker).
          investigate(a, a.guard.x, a.guard.y);
        }
        if (a.state === 'chase') {
          const tg = a.target && active(a.target) ? a.target : a.lastSeen;
          if (map.clearMove(a.x, a.y, tg.x, tg.y)) {
            a.direct = true;
            a.path = [{ x: tg.x, y: tg.y }];
          } else {
            a.direct = false;
            navTo(a, tg.x, tg.y);
          }
        } else if (a.state === 'investigate') {
          if (!a.path || !a.path.length) {
            a.state = 'linger';
            a.waitT = rng.range(2, 4);
            if (a.summoned) a.home = { x: a.x, y: a.y };
          }
        } else if (!a.path || !a.path.length) {
          a.waitT -= 0.2;
          if (a.waitT <= 0) {
            const gd = a.guard && a.guard.alive ? a.guard : null;
            if (gd) a.home = { x: gd.x, y: gd.y };
            const spot = ECO.on && a.state === 'wander' && !a.summoned && !gd && g.loud.length ? gatherSpot(a) : null;
            if (spot) {
              // v0.4: a wanderer walks over to a place where it was loud
              a.home = { x: spot.x, y: spot.y };
              navTo(a, spot.x + rng.range(-120, 120), spot.y + rng.range(-120, 120), true);
              a.waitT = rng.range(2, 4);
            } else if (a.roam && a.state === 'wander' && rng.next() < 0.5) {
              // A roamer walks over to another hive, so aliens move across the whole map (v0.2.1).
              const hs = hives();
              const h = hs[Math.floor(rng.next() * hs.length)];
              a.home = { x: h.x, y: h.y };
              navTo(a, h.x + rng.range(-100, 100), h.y + rng.range(-100, 100), true);
              a.waitT = rng.range(1, 3);
            } else {
              const r = gd ? C.escort.radius : a.state === 'linger' ? 120 : 220;
              a.state = 'wander';
              navTo(a, a.home.x + rng.range(-r, r), a.home.y + rng.range(-r, r), true);
              a.waitT = rng.range(1.5, 4);
            }
          }
        }
      }
      if (a.state === 'chase' && a.target && active(a.target)) {
        const tg = a.target;
        if (a.direct) a.path = [{ x: tg.x, y: tg.y }];
        const reach = a.radius + tg.radius + 6;
        if (U.dist2(a.x, a.y, tg.x, tg.y) < reach * reach) {
          a.face = Math.atan2(tg.y - a.y, tg.x - a.x);
          if (a.attackT <= 0) {
            a.attackT = S.attackDelay;
            a.lunge = 0.15;
            emit('attack', a.x, a.y, a.kind, tg === g.player ? 1 : 0);
            damage(tg, S.damage, a);
          }
          return;
        }
      }
      if (a.lunge > 0) a.lunge -= dt;
      const mul = a.state === 'wander' || a.state === 'linger' ? 0.4 : a.state === 'investigate' ? 0.8 : 1;
      followPath(a, S.speed * mul, dt);
    }

    function separate() {
      const n = aliens.length;
      for (let i = 0; i < n; i++) {
        const a = aliens[i];
        if (!a.alive) continue;
        for (let j = i + 1; j < n; j++) {
          const b = aliens[j];
          if (!b.alive) continue;
          const min = a.radius + b.radius;
          const dx = b.x - a.x, dy = b.y - a.y;
          if (dx > min || dx < -min || dy > min || dy < -min) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 < 1e-6) continue;
          const d = Math.sqrt(d2), push = (min - d) / d;
          const wa = b.radius / min, wb = a.radius / min;
          a.x -= dx * push * wa;
          a.y -= dy * push * wa;
          b.x += dx * push * wb;
          b.y += dy * push * wb;
          a.pushed = b.pushed = true;
        }
        // Aliens do not stand inside humans.
        for (const h of humans) {
          if (!active(h)) continue;
          const min = a.radius + h.radius;
          const dx = a.x - h.x, dy = a.y - h.y, d2 = dx * dx + dy * dy;
          if (d2 < min * min && d2 > 1e-6) {
            const d = Math.sqrt(d2);
            a.x = h.x + (dx / d) * min;
            a.y = h.y + (dy / d) * min;
            a.pushed = true;
          }
        }
      }
      for (const a of aliens) {
        if (a.pushed) {
          a.pushed = false;
          map.collide(a);
        }
      }
    }

    // ---------- combat ----------
    // D-46: the bullet flies to the point it was aimed at (aimDist away) and a little past it, not to full range.
    function fire(src, angle, w, spreadMul, aimDist) {
      const a = angle + (rng.next() * 2 - 1) * w.spread * spreadMul;
      const dx = Math.cos(a), dy = Math.sin(a);
      const ox = src.x + dx * (src.radius + 3), oy = src.y + dy * (src.radius + 3);
      const len = Math.max(0, Math.min(w.range, aimDist + C.aimReach - src.radius - 3));
      let best = len > 0 ? map.rayFrac(ox, oy, ox + dx * len, oy + dy * len) * len : 0, hit = null;
      const wall = best < len - 1;
      const test = (e) => {
        if (!active(e) || e === src || (src.squad && e.squad === src.squad)) return;
        const t = U.rayCircle(ox, oy, dx, dy, e.x, e.y, e.radius);
        if (t >= 0 && t < best) {
          best = t;
          hit = e;
        }
      };
      test(g.player);
      rivals.forEach(test);
      aliens.forEach(test);
      g.tracers.push({ x1: ox, y1: oy, x2: ox + dx * best, y2: oy + dy * best, t: 0, team: src.team, hit: !!hit, end: hit ? 'body' : wall ? 'wall' : 'ground' });
      src.flash = 0.06;
      noise(src.x, src.y, w.noise, 'shot', src);
      emit('shot', ox, oy, src === g.player ? src.weaponKey + (src.suppressed ? 'Sup' : '') : 'rival');
      if (hit) {
        if (src === g.player) {
          stats.hits++;
          g.fx.hit = 0.15;
        }
        emit('hit', hit.x, hit.y, hit.team, src === g.player ? 1 : 0);
        damage(hit, w.damage, src);
      } else if (src === g.player && wall) emit('impact', ox + dx * best, oy + dy * best);
    }

    function damage(t, amount, src) {
      if (!active(t)) return;
      const p = g.player;
      if (t === p) {
        if (p.armor) amount *= 1 - C.player.armorReduction;
        stats.damageTaken += amount;
        g.fx.flash = Math.min(1, g.fx.flash + amount / 40);
        g.fx.shake = Math.min(14, g.fx.shake + amount * 0.4);
        if (p.search) p.search = null;
        emit('hurt', p.x, p.y, amount);
      }
      t.hp -= amount;
      t.hitT = 0.12;
      if (t.team === 'rival' && src === p && !t.squad.hostile) {
        emit('hostile', t.x, t.y);
        t.squad.hostile = true;
        t.squad.rolled = true;
        msg('Squad ' + t.squad.name + '-nı vurdun — indi sənə düşməndir', 'danger');
        log('Oyunçu rəqibə atəş açdı: squad ' + t.squad.name + ' düşmən oldu');
      }
      if (t.team === 'rival' && src && src.squad && src.squad !== t.squad) makeFoes(src.squad, t.squad, 'atəş');
      if (t.team === 'alien' && src && src.team !== 'alien') {
        if (t.kind === 'caller') {
          if (!t.alert) callerHear(t, src.x, src.y, 'shot', src);
        } else {
          t.target = src;
          t.state = 'chase';
          t.lastSeen = { x: src.x, y: src.y };
          t.lostT = 0;
        }
      }
      if (t.hp <= 0) kill(t, src);
    }

    function kill(t, src) {
      t.alive = false;
      t.hp = 0;
      const p = g.player;
      emit('die', t.x, t.y, t.team === 'alien' ? t.kind : t.team);
      if (t.team === 'alien') {
        stats.kills[t.kind] += src === p ? 1 : 0;
        g.decals.push({ x: t.x, y: t.y, r: t.radius * 1.6, color: 'alien', rot: rng.next() * 6.28 });
        if (t.kind === 'caller') {
          dropBag(t.x, t.y, [makeItem('Nexorat səs vəzisi', 'Yadplanetli', 300)], 'remains', 'Nexorat qalığı');
          const who = src === p ? 'Sən Nexorat-ı öldürdün' : 'Nexorat öldü';
          msg(who + ' — onun dalğaları dayandı', 'good');
          log(who + ' (dalğalar dayandı)');
        } else if (!t.summoned && t.kind === 'stalker' && rng.next() < 0.5) {
          dropBag(t.x, t.y, [makeItem('Yadplanetli toxuması', 'Yadplanetli', 150)], 'remains', 'Stalker qalığı');
        } else if (t.summoned && C.threat.summonedDropLoot) {
          dropBag(t.x, t.y, rollItems(1), 'remains', 'Qalıq');
        }
      } else if (t.team === 'rival') {
        if (src === p) stats.kills.rival++;
        g.decals.push({ x: t.x, y: t.y, r: 16, color: 'human', rot: rng.next() * 6.28 });
        dropBag(t.x, t.y, t.items.concat([makeItem('Rəqib silahı', 'Hərbi', 180)]), 'bag', 'Rəqib çantası');
        t.items = [];
        if (t.searchC) t.searchC.claim = null;
        msg(src === p ? 'Rəqibi öldürdün' : 'Rəqib öldü', src === p ? 'good' : 'info');
        log(src === p ? 'Oyunçu rəqibi öldürdü' : 'Rəqib öldü (' + (src ? src.kind : '?') + ')');
      } else if (t === p) {
        g.decals.push({ x: t.x, y: t.y, r: 18, color: 'human', rot: rng.next() * 6.28 });
        p.carriedAtDeath = p.items.slice();
        g.playerBag = dropBag(p.x, p.y, p.items.concat(p.gearItems), 'playerBag', 'Sənin çantan');
        p.items = [];
        p.search = null;
        log('Oyunçu öldü (' + (src ? KIND_NAMES[src.kind] || 'rəqib' : '?') + ')');
        g.killedBy = src ? src.kind : null;
        msg('Öldün', 'danger');
        if (!p.gearItems.length || !rivalsInPlay()) finish('dead');
        else g.phase = 'ff';
      }
    }

    // ---------- player ----------
    const ps = map.playerSpawn;
    const weaponKey = opts.weapon === 'rifle' ? 'rifle' : 'pistol';
    const suppressed = !!opts.suppressor;
    const PW = suppressed
      ? Object.assign({}, C.weapons[weaponKey], { noise: Math.round(C.weapons[weaponKey].noise * C.suppressor.noise), damage: C.weapons[weaponKey].damage * C.suppressor.damage })
      : C.weapons[weaponKey];
    const player = {
      id: nextId++, kind: 'player', team: 'player', x: ps.x, y: ps.y, radius: C.player.radius, hp: C.player.hp, maxHp: C.player.hp,
      alive: true, armor: !!opts.armor, weaponKey, weapon: PW, ammo: PW.mag, reserve: PW.reserve, fireT: 0, reloadT: 0,
      aim: -Math.PI / 4, mode: 'walk', moving: false, stepT: 0, medkits: C.player.medkits, healT: 0, search: null,
      extractT: 0, extractZone: null, items: [], gearItems: [], hitT: 0, noiseLevel: 0, flash: 0, suppressed,
    };
    const extraAmmo = Math.max(0, Math.floor(opts.extraAmmo || 0));
    player.reserve += extraAmmo;
    const insure = opts.insure || {};
    if (weaponKey === 'rifle') player.gearItems.push(makeItem('Avtomat', 'Təchizat', C.shop.rifle, { gear: 'rifle', insured: !!insure.rifle }));
    if (player.armor) player.gearItems.push(makeItem('Zireh', 'Təchizat', C.shop.armor, { gear: 'armor', insured: !!insure.armor }));
    if (suppressed) player.gearItems.push(makeItem('Susdurucu', 'Təchizat', C.shop.suppressor, { gear: 'suppressor', insured: !!insure.suppressor }));
    g.player = player;

    function nearestContainer(p) {
      let best = null, bd = C.player.interactRange;
      for (const c of containers) {
        if (c.searched && !c.items.length) continue;
        const d = U.pointRectDist(p.x, p.y, c);
        // v0.2: not through a wall (the closest point of the box must be in sight)
        if (d <= bd && map.los(p.x, p.y, U.clamp(p.x, c.x, c.x + c.w), U.clamp(p.y, c.y, c.y + c.h))) {
          best = c;
          bd = d;
        }
      }
      return best;
    }
    function startReload(e, W) {
      if (e.reloadT > 0 || e.ammo >= W.mag || e.reserve <= 0) return false;
      e.reloadT = W.reload;
      emit('reload', e.x, e.y, 'player');
      return true;
    }

    function updatePlayer(dt, inp) {
      const p = player;
      p.aim = Math.atan2(inp.aimY - p.y, inp.aimX - p.x);
      let mx = inp.mx || 0, my = inp.my || 0;
      const len = Math.hypot(mx, my);
      if (len > 1) {
        mx /= len;
        my /= len;
      }
      p.moving = len > 0.01;
      let mode = inp.sneak ? 'sneak' : inp.sprint && p.moving && !inp.fire ? 'sprint' : 'walk';
      if (p.healT > 0 && mode === 'sprint') mode = 'walk';
      p.mode = mode;
      if (p.moving) {
        const speed = C.player.speed[mode] * (p.healT > 0 ? 0.6 : 1);
        p.x += mx * speed * dt;
        p.y += my * speed * dt;
        map.collide(p);
        p.stepT -= dt;
        if (p.stepT <= 0) {
          p.stepT = C.noise.stepInterval * (mode === 'sneak' ? 1.4 : mode === 'sprint' ? 0.8 : 1);
          noise(p.x, p.y, C.noise.step[mode], mode, p);
          emit('step', p.x, p.y, mode, 'player');
        }
      } else p.stepT = Math.min(p.stepT, 0.12);
      p.noiseLevel = Math.max(0, p.noiseLevel - 900 * dt);
      if (p.hitT > 0) p.hitT -= dt;
      if (p.flash > 0) p.flash -= dt;

      // search
      const near = nearestContainer(p);
      g.prompt = null;
      if (p.search) {
        const c = p.search.c;
        if (p.moving || inp.fire || U.pointRectDist(p.x, p.y, c) > C.player.interactRange) {
          p.search = null;
        } else {
          p.search.t += dt;
          p.search.noiseT -= dt;
          if (p.search.noiseT <= 0) {
            p.search.noiseT = 0.6;
            noise(cx(c), cy(c), C.noise.search, 'search', p);
            emit('search', cx(c), cy(c), 'player');
          }
          if (p.search.t >= C.player.searchTime) {
            const got = c.items.splice(0);
            c.searched = true;
            if (c.claim) c.claim = null;
            p.search = null;
            stats.searched++;
            const gear = got.filter((it) => it.gear);
            const loot = got.filter((it) => !it.gear);
            p.items.push(...loot);
            for (const it of gear) p.items.push(it); // own gear recovered from a bag is just carried
            emit(got.length ? 'loot' : 'lootEmpty', cx(c), cy(c), itemsValue(loot));
            if (got.length) msg('Tapdın: ' + got.map((it) => it.name + ' (' + it.value + ')').join(', '), 'good');
            else msg(c.label + ': boşdur', 'info');
          }
        }
      } else if (near) {
        g.prompt = { text: '[E] Axtar — ' + near.label, c: near };
        if (inp.interactEdge && !inp.fire) p.search = { c: near, t: 0, noiseT: 0 };
      }

      // heal
      if (inp.healEdge && p.healT <= 0 && p.medkits > 0 && p.hp < p.maxHp) {
        p.healT = C.player.healTime;
        p.medkits--;
        noise(p.x, p.y, C.noise.heal, 'heal', p);
        emit('heal', p.x, p.y);
      }
      if (p.healT > 0) {
        p.hp = Math.min(p.maxHp, p.hp + (C.player.healAmount / C.player.healTime) * dt);
        p.healT -= dt;
      }

      // weapon
      const W = p.weapon;
      p.fireT -= dt;
      if (p.reloadT > 0) {
        p.reloadT -= dt;
        if (p.reloadT <= 0) {
          const n = Math.min(W.mag - p.ammo, p.reserve);
          p.ammo += n;
          p.reserve -= n;
          emit('reloadDone', p.x, p.y, 'player');
        }
      }
      if (inp.reloadEdge) startReload(p, W);
      const wantFire = W.auto ? inp.fire : inp.fireEdge;
      if (wantFire && p.fireT <= 0 && p.reloadT <= 0 && p.healT <= 0 && !p.search) {
        if (p.ammo > 0) {
          p.ammo--;
          p.fireT = W.fireDelay;
          stats.shots++;
          fire(p, p.aim, W, p.mode === 'sprint' ? 2.2 : p.moving ? 1.4 : p.mode === 'sneak' ? 0.8 : 1, Math.hypot(inp.aimX - p.x, inp.aimY - p.y));
        } else if (!startReload(p, W) && inp.fireEdge) {
          msg('Sursat bitdi', 'warn');
          emit('empty', p.x, p.y);
        }
      }

      // extraction
      const z = map.extractAt(p.x, p.y);
      if (z) {
        const need = z.siren ? C.sirenExit.time : C.player.extractTime;
        if (p.extractZone !== z) {
          p.extractZone = z;
          p.extractT = 0;
          p.sirenT = 0;
          emit('extractStart', p.x, p.y);
          if (z.siren) {
            msg(z.name + ': ' + need + ' saniyə qal. Sirena hamını oyadır!', 'warn');
            log('Oyunçu sirenalı çıxışı işə saldı');
          } else msg(z.name + ': ' + need + ' saniyə zonada qal', 'good');
        }
        // v0.4: the noisy exit sounds a siren while you wait (Q-08)
        if (z.siren) {
          p.sirenT -= dt;
          if (p.sirenT <= 0) {
            p.sirenT += C.sirenExit.every;
            stats.sirens = (stats.sirens || 0) + 1;
            noise(z.x + z.w / 2, z.y + z.h / 2, C.sirenExit.noise, 'siren', p);
            emit('siren', z.x + z.w / 2, z.y + z.h / 2);
          }
        }
        const whole = Math.floor(p.extractT);
        p.extractT += dt;
        if (Math.floor(p.extractT) > whole && p.extractT < need) emit('extractTick', p.x, p.y, need - Math.floor(p.extractT));
        if (p.extractT >= need) finish('extracted', z);
      } else {
        if (p.extractZone) emit('extractCancel', p.x, p.y);
        p.extractZone = null;
        p.extractT = 0;
      }
    }

    // ---------- rival squads (GAME_BRIEF task 4) ----------
    const RW = { damage: C.rivals.damage, range: C.rivals.range, spread: C.rivals.spread, noise: C.rivals.noise, fireDelay: C.rivals.fireDelay, mag: C.rivals.mag, reload: C.rivals.reload };
    const humans = [player];
    function enterSquad(sq) {
      sq.entered = true;
      const face = Math.atan2(map.h / 2 - sq.spawn.y, map.w / 2 - sq.spawn.x);
      for (let j = 0; j < C.rivals.perSquad; j++) {
        const s = nav.freePoint(sq.spawn.x + j * 40, sq.spawn.y + j * 55);
        const r = {
          id: nextId++, kind: 'rival', team: 'rival', name: sq.name + '-' + (j + 1), squad: sq, x: s.x, y: s.y, radius: C.rivals.radius,
          hp: C.rivals.hp, maxHp: C.rivals.hp, alive: true, extracted: false, ammo: C.rivals.mag, reserve: 999, fireT: 0, reloadT: 0,
          state: 'loot', target: null, reactT: 0, path: null, goal: null, repathT: 0, thinkT: j * 0.1, items: [], searchC: null,
          searching: false, searchT: 0, searchNoiseT: 0, extractT: 0, stepT: rng.next() * 0.4, face, hitT: 0,
          lastX: s.x, lastY: s.y, flash: 0,
        };
        rivals.push(r);
        humans.push(r);
        sq.members.push(r);
      }
      if (g.time > 0) log('Squad ' + sq.name + ' raidə girdi');
    }
    for (const sq of squads) if (sq.enterAt <= 0) enterSquad(sq);
    const squadLeader = (sq) => sq.members.find(active);
    // Rivals still able to pick up the player's bag: in the raid now, or yet to come in.
    const rivalsInPlay = () => rivals.some(active) || squads.some((sq) => !sq.entered && sq.enterAt < C.raidSeconds);
    const threatNear = (r) => aliens.some((c) => c.alive && c.kind === 'caller' && c.alert && STAGE_RANK[c.stage] >= 2 && dist(c, r) < 1100);

    function rollStance(sq, r) {
      sq.rolled = true;
      let chance = C.rivals.aggression;
      if (threatNear(r)) chance *= C.rivals.calmFactorWhenThreat;
      sq.hostile = rng.next() < chance;
      if (sq.hostile) {
        emit('hostile', r.x, r.y);
        msg('Squad ' + sq.name + ' səni gördü və atəş açır!', 'danger');
        log('Squad ' + sq.name + ' oyunçunu gördü: düşmən (şans ' + Math.round(chance * 100) + '%)');
        sq.members.forEach((x) => (x.reactT = C.rivals.reaction));
      } else {
        msg('Squad ' + sq.name + ' səni gördü — hələlik atəş açmır. Yaxınlaşma.', 'warn');
        log('Squad ' + sq.name + ' oyunçunu gördü: neytral (düşmən şansı ' + Math.round(chance * 100) + '%)');
      }
    }
    // Two squads meet for the first time: fight or leave each other alone (v0.2.1).
    function meetSquads(sa, sb, r) {
      sa.met.add(sb.id);
      sb.met.add(sa.id);
      let chance = C.rivals.squadAggression;
      if (threatNear(r)) chance *= C.rivals.calmFactorWhenThreat;
      if (rng.next() < chance) makeFoes(sa, sb, 'qarşılaşdılar');
      else log('Squad ' + sa.name + ' və ' + sb.name + ' bir-birini gördü: toxunmadılar');
    }
    function makeFoes(sa, sb, why) {
      sa.met.add(sb.id);
      sb.met.add(sa.id);
      if (sa.foes.has(sb.id)) return;
      sa.foes.add(sb.id);
      sb.foes.add(sa.id);
      for (const x of sa.members.concat(sb.members)) if (!x.target) x.reactT = C.rivals.reaction;
      log('Squad ' + sa.name + ' və ' + sb.name + ' vuruşur (' + why + ')');
    }
    function startExtract(sq, reason) {
      if (sq.extracting) return;
      sq.extracting = true;
      const l = squadLeader(sq);
      let best = null, bd = Infinity;
      for (const z of map.extracts) {
        if (z.siren) continue; // rivals do not use the noisy exit
        const d = U.dist(l.x, l.y, z.x + z.w / 2, z.y + z.h / 2);
        if (d < bd) {
          best = z;
          bd = d;
        }
      }
      sq.zone = best;
      for (const r of sq.members) if (r.searchC) r.searchC.claim = null;
      log('Squad ' + sq.name + ' extraction-a gedir: ' + best.name + ' (' + reason + ')');
    }
    function updateSquads(dt) {
      for (const sq of squads) {
        if (!sq.entered && g.time >= sq.enterAt) enterSquad(sq);
        if (sq.entered) updateSquad(sq, dt);
      }
    }
    function updateSquad(sq, dt) {
      const act = sq.members.filter(active);
      if (!act.length) return;
      const value = act.reduce((s, r) => s + itemsValue(r.items), 0);
      if (!sq.extracting) {
        if (value >= C.rivals.extractValue) startExtract(sq, 'yük ' + value);
        else if (g.timeLeft <= C.rivals.extractWhenSecondsLeft) startExtract(sq, 'vaxt azdır');
        else if (act.length < sq.members.length) startExtract(sq, 'itki verdi');
      }
      const p = player;
      if (!sq.hostile && p.alive) {
        const close = act.some((r) => dist(r, p) < C.rivals.personalSpace);
        if (close) sq.spaceT += dt;
        else sq.spaceT = Math.max(0, sq.spaceT - dt * 0.5);
        if (sq.spaceT >= C.rivals.personalSpaceTime) {
          sq.hostile = true;
          sq.rolled = true;
          emit('hostile', p.x, p.y);
          msg('Squad ' + sq.name + '-ya çox yaxınlaşdın — atəş açırlar!', 'danger');
          log('Oyunçu squad ' + sq.name + '-ya çox yaxınlaşdı: düşmən oldu');
          act.forEach((x) => (x.reactT = C.rivals.reaction));
        }
      }
    }
    function pickContainer(r, anchor) {
      let best = null, bd = Infinity;
      for (const c of containers) {
        if (c.searched && !c.items.length) continue;
        if (c.claim && c.claim !== r && active(c.claim)) continue;
        if (anchor && U.dist(cx(c), cy(c), anchor.x, anchor.y) > 320) continue;
        const d = U.dist(cx(c), cy(c), r.x, r.y);
        if (d < bd) {
          best = c;
          bd = d;
        }
      }
      return best;
    }

    function rivalThink(r) {
      const R = C.rivals, p = player, sq = r.squad;
      checkStuck(r);
      const pSeen = p.alive && canSee(r, p, R.sight);
      if (pSeen) {
        r.lastPlayer = { x: p.x, y: p.y };
        r.lastPlayerT = g.time;
        if (!sq.rolled) rollStance(sq, r);
      }
      let target = null, td = Infinity;
      if (pSeen && sq.hostile) {
        target = p;
        td = dist(r, p);
      }
      // Other squads: meet them once, then shoot the hostile ones on sight.
      for (const o of rivals) {
        if (o.squad === sq || !active(o)) continue;
        const os = o.squad, d = dist(r, o);
        if (d > R.sight || (sq.met.has(os.id) && !sq.foes.has(os.id))) continue;
        if (!canSee(r, o, R.sight)) continue;
        if (!sq.met.has(os.id)) meetSquads(sq, os, r);
        if (sq.foes.has(os.id) && d < td) {
          target = o;
          td = d;
        }
      }
      for (const a of aliens) {
        if (!a.alive) continue;
        const d = dist(r, a);
        if (d >= td || d > R.sight) continue;
        if (!(d < 330 || a.target === r)) continue;
        if (!map.los(r.x, r.y, a.x, a.y)) continue;
        target = a;
        td = d;
      }
      if (target !== r.target) {
        if (target && !r.target) r.reactT = R.reaction;
        r.target = target;
      }
      if (!r.fled && r.hp < R.fleeHp) {
        r.fled = true;
        r.state = 'flee';
        r.fleeT = 3;
        startExtract(sq, 'yaralı');
      }

      if (r.state === 'flee') {
        r.fleeT -= 0.2;
        const threat = r.target || p;
        if (r.fleeT > 0 && threat) {
          const pt = awayPoint(r, threat, 260);
          navTo(r, pt.x, pt.y);
        } else r.state = 'extract';
        r.searching = false;
        return;
      }
      if (r.target) {
        r.searching = false;
        if (r.target.team === 'alien' && td < 150) {
          const pt = awayPoint(r, r.target, 160);
          navTo(r, pt.x, pt.y);
        } else r.path = null;
        return;
      }
      if (sq.hostile && p.alive && r.lastPlayer && g.time - r.lastPlayerT < 8) {
        r.searching = false;
        navTo(r, r.lastPlayer.x, r.lastPlayer.y);
        return;
      }
      if (sq.extracting) {
        r.searching = false;
        const z = sq.zone;
        navTo(r, z.x + z.w / 2 + (r === squadLeader(sq) ? -20 : 20), z.y + z.h / 2);
        return;
      }
      const leader = squadLeader(sq);
      if (r !== leader && dist(r, leader) > 240) {
        r.searching = false;
        navTo(r, leader.x, leader.y);
        return;
      }
      if (r.searchC && r.searchC.searched && !r.searchC.items.length) r.searchC = null;
      if (!r.searchC) {
        r.searchC = pickContainer(r, r === leader ? null : leader);
        r.searchT = 0;
      }
      const c = r.searchC;
      if (c) {
        c.claim = r;
        if (U.pointRectDist(r.x, r.y, c) <= C.player.interactRange - 6) {
          r.path = null;
          r.searching = true;
        } else {
          r.searching = false;
          r.searchT = 0;
          navTo(r, cx(c), cy(c));
        }
      } else if (r !== leader) {
        if (dist(r, leader) > 80) navTo(r, leader.x + 30, leader.y + 30);
        else r.path = null;
      } else startExtract(sq, 'loot qalmadı');
    }

    function updateRival(r, dt) {
      const R = C.rivals;
      r.fireT -= dt;
      r.reactT -= dt;
      r.repathT -= dt;
      if (r.hitT > 0) r.hitT -= dt;
      if (r.flash > 0) r.flash -= dt;
      if (r.reloadT > 0) {
        r.reloadT -= dt;
        if (r.reloadT <= 0) {
          r.ammo = R.mag;
          emit('reloadDone', r.x, r.y, 'rival');
        }
      }
      r.thinkT -= dt;
      if (r.thinkT <= 0) {
        r.thinkT = 0.2;
        rivalThink(r);
      }
      const t = r.target;
      if (t && active(t)) {
        r.face = Math.atan2(t.y - r.y, t.x - r.x);
        if (r.reactT <= 0 && r.fireT <= 0 && r.reloadT <= 0 && dist(r, t) <= R.range) {
          if (r.ammo > 0) {
            r.ammo--;
            r.fireT = R.fireDelay;
            fire(r, r.face, RW, 1, dist(r, t));
          } else {
            r.reloadT = R.reload;
            emit('reload', r.x, r.y, 'rival');
          }
        }
      }
      if (r.searching && r.searchC && !t) {
        const c = r.searchC;
        r.searchT += dt;
        r.searchNoiseT -= dt;
        if (r.searchNoiseT <= 0) {
          r.searchNoiseT = 0.6;
          noise(cx(c), cy(c), C.noise.search, 'search', r);
          emit('search', cx(c), cy(c), 'rival');
        }
        if (r.searchT >= R.searchTime) {
          const got = c.items.splice(0);
          r.items.push(...got);
          c.searched = true;
          c.claim = null;
          if (c.kind === 'playerBag') {
            log('Rəqib sənin çantanı götürdü (' + got.length + ' əşya)');
            emit('bagTaken', cx(c), cy(c));
            if (g.phase === 'ff') msg('Rəqib sənin çantanı götürdü', 'danger');
          }
          r.searchC = null;
          r.searching = false;
          r.searchT = 0;
        }
      }
      const ox = r.x, oy = r.y;
      followPath(r, R.speed * (r.state === 'flee' ? 1.4 : 1), dt);
      if (Math.abs(r.x - ox) + Math.abs(r.y - oy) > 0.5) {
        r.stepT -= dt;
        if (r.stepT <= 0) {
          r.stepT = C.noise.stepInterval;
          noise(r.x, r.y, C.noise.step.walk, 'walk', r);
          emit('step', r.x, r.y, 'walk', 'rival');
        }
      }
      const sq = r.squad;
      if (sq.extracting && sq.zone && map.extractAt(r.x, r.y) === sq.zone) {
        r.extractT += dt;
        if (r.extractT >= C.player.extractTime) {
          r.extracted = true;
          emit('rivalOut', r.x, r.y);
          for (const it of r.items) it.extractedBy = 'rival';
          const v = itemsValue(r.items);
          const gear = r.items.filter((it) => it.gear);
          log(r.name + ' çıxdı: ' + sq.zone.name + ' (' + v + ' kredit' + (gear.length ? ', sənin ' + gear.map((x) => x.name).join(', ') : '') + ')');
          msg('Rəqib çıxdı: ' + sq.zone.name, g.phase === 'ff' && gear.length ? 'danger' : 'info');
        }
      } else r.extractT = 0;
    }

    // ---------- world setup ----------
    for (const c of map.containers) addContainer('crate', c.x, c.y, c.w, c.h, rollItems(c.tier), c.tier === 3 ? 'Laboratoriya qutusu' : 'Qutu');
    // Each caller keeps an escort; ambient entries are [kind, x, y, roams, swarmlings following it].
    const followers = (lead, list) => {
      for (const [kind, n] of list) for (let i = 0; i < n; i++) spawnAlien(kind, lead.x + rng.range(-70, 70), lead.y + rng.range(-70, 70), { guard: lead });
    };
    for (const h of map.callerHomes) {
      const c = spawnAlien('caller', h.x, h.y, { threat: 0, alert: false, stage: null, callT: 0, zone: null, waveN: { EASY: 0, NORMAL: 0, HARD: 0 }, fleeT: 0, repoT: 0 });
      followers(c, C.escort.perCaller);
    }
    for (const a of map.ambient) {
      const lead = spawnAlien(a[0], a[1], a[2], a[3] ? { roam: true } : null);
      if (a[4]) followers(lead, [['swarmling', a[4]]]);
    }
    log('Raid başladı (seed ' + seed + ')');

    // ---------- end of raid ----------
    function finish(outcome, zone) {
      if (g.phase === 'done') return;
      g.phase = 'done';
      const p = player;
      emit('end', p.x, p.y, outcome);
      const carried = outcome === 'dead' ? p.carriedAtDeath || [] : p.items;
      const loot = carried.filter((it) => !it.gear);
      const gear = p.gearItems.map((it) => {
        let fate, reason;
        if (outcome === 'extracted') {
          fate = 'kept';
          reason = 'Sağ çıxdın';
        } else if (it.extractedBy) {
          fate = 'lost';
          reason = 'Rəqib squad onu çıxardı — sığorta işləmir';
        } else if (it.insured) {
          fate = 'returned';
          reason = 'Üsyançı yadplanetlilər geri gətirdi';
        } else {
          fate = 'lost';
          reason = 'Sığortasız idi';
        }
        return { name: it.name, gear: it.gear, insured: it.insured, fate, reason };
      });
      const lootValue = itemsValue(loot);
      log(outcome === 'extracted' ? 'Oyunçu çıxdı: ' + zone.name : outcome === 'mia' ? 'Vaxt bitdi: MIA' : 'Raid bitdi');
      g.results = {
        outcome,
        zone: zone ? zone.name : null,
        seed,
        weapon: weaponKey,
        armor: player.armor,
        suppressor: suppressed,
        time: g.time,
        loot,
        lootValue,
        earned: outcome === 'extracted' ? lootValue : 0,
        gear,
        // Free rounds are spent first, so up to all of the bought ammo can come back.
        ammo: { bought: extraAmmo, left: p.ammo + p.reserve, returned: outcome === 'extracted' ? Math.min(extraAmmo, p.ammo + p.reserve) : 0 },
        killedBy: g.killedBy || null,
        stats: JSON.parse(JSON.stringify(stats)),
        rivals: rivals.map((r) => ({ name: r.name, state: !r.alive ? 'dead' : r.extracted ? 'extracted' : 'in raid', value: itemsValue(r.items) })),
        timeline: g.timeline.slice(),
      };
    }
    g.finish = finish;

    // ---------- step ----------
    let tick = 0;
    g.update = function (dt, inp) {
      if (g.phase === 'done') return;
      tick++;
      g.time += dt;
      g.timeLeft -= dt;
      g.pathBudget = 6;
      if (g.phase === 'play') updatePlayer(dt, inp);
      if (g.phase === 'done') return;
      updateSquads(dt);
      if (ECO.on) updateEcosystem(dt);
      for (const r of rivals) if (active(r)) updateRival(r, dt);
      for (let i = 0; i < aliens.length; i++) {
        const a = aliens[i];
        if (!a.alive) continue;
        if (a.kind === 'caller') updateCaller(a, dt);
        else updateAlien(a, dt);
      }
      separate();
      for (const n of g.noises) n.t += dt;
      for (const t of g.tracers) t.t += dt;
      for (const m of g.messages) m.t += dt;
      if (tick % 15 === 0) {
        g.noises = g.noises.filter((n) => n.t < n.life);
        g.tracers = g.tracers.filter((t) => t.t < 0.1);
        g.messages = g.messages.filter((m) => m.t < m.life);
        if (g.decals.length > 160) g.decals.splice(0, g.decals.length - 160);
      }
      if (tick % 120 === 0) {
        for (let i = aliens.length - 1; i >= 0; i--) if (!aliens[i].alive) aliens.splice(i, 1);
      }
      const fx = g.fx;
      fx.shake = Math.max(0, fx.shake - 40 * dt);
      fx.flash = Math.max(0, fx.flash - 1.6 * dt);
      fx.hit = Math.max(0, fx.hit - dt);
      if (g.phase === 'play' && g.timeLeft <= 0) finish('mia');
      else if (g.phase === 'ff' && (!rivalsInPlay() || g.timeLeft <= 0)) finish('dead');
    };

    // ---------- read-only views for HUD and tests ----------
    g.threatInfo = function () {
      let best = null, alerted = 0, alive = 0, far = 0;
      for (const a of aliens) {
        if (!a.alive || a.kind !== 'caller') continue;
        alive++;
        if (!a.alert) continue;
        alerted++;
        // v0.2.1: the meter follows only callers that concern you: they heard you, or their waves gather near you.
        // Callers woken by rivals far away are only counted, so the meter keeps showing the price of your own noise.
        if (!concerns(a)) {
          far++;
          continue;
        }
        if (!best || a.threat > best.threat) best = a;
      }
      return best
        ? { stage: best.stage, threat: best.threat, callIn: Math.max(0, best.callT), alerted, alive, far }
        : { stage: null, threat: 0, callIn: 0, alerted, alive, far };
    };
    g.carriedValue = () => itemsValue(player.items);
    g.snapshot = function () {
      const p = player;
      const count = (pred) => aliens.filter((a) => a.alive && pred(a)).length;
      return {
        seed, time: +g.time.toFixed(2), timeLeft: +g.timeLeft.toFixed(2), phase: g.phase,
        player: { x: Math.round(p.x), y: Math.round(p.y), hp: Math.round(p.hp), alive: p.alive, ammo: p.ammo, reserve: p.reserve, mode: p.mode, items: p.items.length, value: itemsValue(p.items), extractT: +p.extractT.toFixed(2), searching: !!p.search },
        threat: g.threatInfo(),
        callers: aliens.filter((a) => a.kind === 'caller').map((c) => ({ alive: c.alive, alert: c.alert, threat: +c.threat.toFixed(1), stage: c.stage, x: Math.round(c.x), y: Math.round(c.y), waves: Object.assign({}, c.waveN) })),
        aliens: { total: count(() => true), summoned: count((a) => a.summoned), swarmling: count((a) => a.kind === 'swarmling'), stalker: count((a) => a.kind === 'stalker'), brute: count((a) => a.kind === 'brute'), chasing: count((a) => a.state === 'chase') },
        rivals: rivals.map((r) => ({ name: r.name, hp: Math.round(r.hp), alive: r.alive, extracted: r.extracted, state: r.state, target: r.target ? r.target.kind : null, value: itemsValue(r.items), x: Math.round(r.x), y: Math.round(r.y) })),
        squads: squads.map((sq) => ({ name: sq.name, entered: sq.entered, hostile: sq.hostile, rolled: sq.rolled, extracting: sq.extracting, foes: [...sq.foes].map((id) => squads[id].name) })),
        stats: JSON.parse(JSON.stringify(stats)),
      };
    };
  };
})();
