// The Dead City block: buildings, cover, loot containers, extraction zones and hive holes.
(function () {
  'use strict';
  const U = AF.U;
  const WALL = 14;
  const DOOR = 64;

  // A building is a rect of walls with door gaps. doors: [side, offset]; inner: [x, y, w, h] relative.
  function building(name, x, y, w, h, doors, inner) {
    const make = {
      n: (a, b) => ({ x: x + a, y, w: b - a, h: WALL }),
      s: (a, b) => ({ x: x + a, y: y + h - WALL, w: b - a, h: WALL }),
      w: (a, b) => ({ x, y: y + a, w: WALL, h: b - a }),
      e: (a, b) => ({ x: x + w - WALL, y: y + a, w: WALL, h: b - a }),
    };
    const len = { n: w, s: w, w: h, e: h };
    const walls = [];
    for (const side of ['n', 's', 'w', 'e']) {
      const gaps = doors.filter((d) => d[0] === side).map((d) => d[1]).sort((a, b) => a - b);
      let pos = 0;
      for (const at of gaps) {
        if (at > pos) walls.push(make[side](pos, at));
        pos = at + DOOR;
      }
      if (pos < len[side]) walls.push(make[side](pos, len[side]));
    }
    for (const r of inner) walls.push({ x: x + r[0], y: y + r[1], w: r[2], h: r[3] });
    return { name, floor: { x, y, w, h }, walls };
  }

  AF.buildMap = function () {
    const W = AF.CONFIG.world.w, H = AF.CONFIG.world.h;

    // v0.2: the old block (x < 3000, y < 2200) is unchanged; the east and south districts are new.
    const buildings = [
      building('Mağaza', 300, 300, 480, 360, [['s', 200], ['e', 150]], [[240, 14, 14, 200]]),
      building('Klinika', 1180, 140, 640, 440, [['s', 120], ['s', 460], ['n', 300]], [[14, 220, 260, 14], [330, 220, 14, 150]]),
      building('Köşk', 1250, 720, 220, 170, [['e', 60]], []),
      building('Anbar', 2250, 420, 580, 440, [['w', 200], ['n', 120]], [[290, 14, 14, 180]]),
      building('Yaşayış binası', 300, 1320, 520, 420, [['s', 120], ['e', 260]], [[14, 200, 200, 14], [300, 14, 14, 160], [300, 260, 14, 146]]),
      building('Tədqiqat ofisi', 1200, 1340, 600, 520, [['n', 180], ['w', 300]], [[14, 250, 220, 14], [300, 14, 14, 200], [300, 300, 14, 206], [380, 250, 206, 14]]),
      building('Qaraj', 2220, 1300, 440, 360, [['w', 150], ['s', 260]], []),
      // east district
      building('Elektrik stansiyası', 3320, 160, 600, 440, [['w', 180], ['s', 400]], [[300, 14, 14, 220], [14, 260, 180, 14]]),
      building('Aptek', 3400, 760, 260, 180, [['w', 60]], []),
      building('Məktəb', 3300, 1320, 640, 480, [['w', 200], ['n', 420], ['s', 120]], [[14, 240, 240, 14], [320, 14, 14, 200], [320, 300, 14, 166], [400, 240, 226, 14]]),
      // south district
      building('Avtobus deposu', 240, 2540, 620, 360, [['n', 200], ['e', 140]], [[300, 14, 14, 180]]),
      building('Bazar', 1200, 2520, 560, 380, [['n', 120], ['n', 380], ['w', 160]], [[14, 190, 180, 14], [360, 190, 186, 14]]),
      building('Laboratoriya', 2240, 2520, 600, 360, [['n', 120], ['e', 200]], [[14, 180, 220, 14], [300, 14, 14, 166], [300, 260, 14, 86], [380, 180, 206, 14]]),
      building('Nasos stansiyası', 3400, 2560, 300, 240, [['n', 100], ['e', 80]], []),
    ];

    const border = [
      { x: 0, y: 0, w: W, h: 40 },
      { x: 0, y: H - 40, w: W, h: 40 },
      { x: 0, y: 0, w: 40, h: H },
      { x: W - 40, y: 0, w: 40, h: H },
    ];

    const obstacles = [
      // cars
      ['car', 120, 640, 90, 44], ['car', 560, 860, 44, 90], ['car', 940, 400, 44, 90], ['car', 1600, 1060, 90, 44],
      ['car', 2000, 700, 44, 90], ['car', 2400, 1100, 90, 44], ['car', 1030, 1600, 44, 90], ['car', 2050, 1800, 44, 90],
      ['car', 700, 1900, 90, 44], ['car', 2600, 1950, 90, 44], ['car', 2700, 300, 90, 44], ['car', 400, 1080, 90, 44],
      ['car', 3100, 400, 44, 90], ['car', 3500, 1950, 90, 44], ['car', 3700, 1950, 90, 44], ['car', 3900, 2080, 90, 44],
      ['car', 1400, 2300, 90, 44], ['car', 2900, 2300, 90, 44], ['car', 1000, 2800, 44, 90], ['car', 4050, 1100, 44, 90],
      ['car', 2000, 2600, 44, 90],
      // crates
      ['crate', 2500, 560, 40, 40], ['crate', 2560, 560, 40, 40], ['crate', 2640, 740, 40, 40], ['crate', 2700, 740, 40, 40],
      ['crate', 150, 1500, 40, 40], ['crate', 1700, 1950, 40, 40], ['crate', 2800, 1600, 40, 40],
      ['crate', 3250, 1100, 40, 40], ['crate', 3960, 2500, 40, 40], ['crate', 4010, 2500, 40, 40], ['crate', 1850, 2850, 40, 40],
      // barricades
      ['barricade', 1250, 1090, 150, 18], ['barricade', 2200, 1060, 150, 18], ['barricade', 980, 1700, 18, 150], ['barricade', 1960, 300, 18, 150],
      ['barricade', 3050, 1900, 150, 18], ['barricade', 2400, 2300, 150, 18], ['barricade', 3600, 1090, 150, 18],
    ].map((o) => ({ kind: o[0], x: o[1], y: o[2], w: o[3], h: o[4] }));

    const extracts = [
      { name: 'Metro girişi', x: 70, y: 70, w: 180, h: 130 },
      { name: 'Kanalizasiya lyuku', x: 3960, y: 2770, w: 170, h: 160 },
    ];
    // v0.4: the noisy exit (config sirenExit)
    const SE = AF.CONFIG.sirenExit;
    if (SE && SE.on) extracts.push({ name: SE.name, siren: true, x: SE.x, y: SE.y, w: SE.w, h: SE.h });

    // [x, y, tier]; tier 3 is the richest (Research office, Laboratory).
    const containers = [
      [330, 330, 1], [700, 600, 1], [560, 330, 2],
      [1210, 170, 2], [1760, 170, 2], [1230, 520, 2], [1700, 520, 3],
      [1290, 760, 1],
      [2280, 450, 1], [2780, 450, 2], [2780, 800, 2], [2300, 800, 1],
      [330, 1350, 1], [760, 1350, 1], [330, 1680, 2], [760, 1680, 1],
      [1230, 1370, 3], [1740, 1370, 3], [1230, 1800, 3], [1740, 1800, 2], [1560, 1700, 3],
      [2250, 1330, 1], [2600, 1330, 2], [2600, 1600, 1],
      [2850, 700, 1], [150, 1850, 1],
      // east
      [3350, 190, 1], [3860, 190, 2], [3350, 540, 1], [3860, 540, 2], [3700, 420, 2],
      [3600, 790, 2], [3430, 880, 1],
      [3330, 1350, 1], [3880, 1350, 2], [3330, 1740, 1], [3880, 1740, 2], [3500, 1450, 1],
      [4080, 900, 1],
      // south
      [270, 2570, 1], [800, 2570, 1], [270, 2850, 1], [800, 2850, 2],
      [1230, 2550, 1], [1700, 2550, 1], [1230, 2850, 2], [1700, 2850, 1], [1460, 2690, 2],
      [2270, 2550, 3], [2780, 2550, 2], [2270, 2830, 2], [2780, 2830, 3], [2600, 2740, 2],
      [3430, 2590, 1], [3640, 2740, 2], [1950, 2350, 1],
    ].map((c) => ({ x: c[0], y: c[1], w: 34, h: 26, tier: c[2] }));

    const hives = [
      [1700, 850], [1150, 2080], [2880, 1300], [600, 1110], [2500, 110],
      [80, 1100], [1500, 960], [2300, 2080], [950, 120], [2050, 1450],
      [3750, 980], [4080, 1650], [3250, 2350], [600, 2360], [1600, 2400], [2950, 2850], [3700, 100],
    ].map((h) => ({ x: h[0], y: h[1] }));

    const streets = [
      { x: 900, y: 40, w: 200, h: H - 80 },
      { x: 1900, y: 40, w: 200, h: H - 80 },
      { x: 3000, y: 40, w: 200, h: H - 80 },
      { x: 40, y: 1000, w: W - 80, h: 200 },
      { x: 40, y: 2240, w: W - 80, h: 200 },
    ];

    const solids = border.concat(...buildings.map((b) => b.walls), obstacles);
    const MOVE_PAD = 9;
    const padded = solids.map((s) => ({ x: s.x - MOVE_PAD, y: s.y - MOVE_PAD, w: s.w + 2 * MOVE_PAD, h: s.h + 2 * MOVE_PAD }));

    const map = {
      w: W, h: H, buildings, obstacles, extracts, containers, hives, streets, solids,
      playerSpawn: { x: 150, y: 2880 },
      // One point per rival squad (v0.2.1): A north, B east, C south (C comes in later, see config).
      rivalSpawns: [{ x: 2850, y: 150 }, { x: 4060, y: 1080 }, { x: 2000, y: 2890 }],
      callerHomes: [{ x: 1650, y: 820 }, { x: 2800, y: 1450 }, { x: 2600, y: 2350 }],
      // [kind, x, y, roams between hives, swarmlings following it]
      ambient: [
        ['stalker', 1500, 650], ['stalker', 2400, 950, 1], ['stalker', 1500, 1950],
        ['swarmling', 1000, 1500], ['swarmling', 1030, 1530], ['swarmling', 970, 1540],
        ['swarmling', 2450, 1750], ['swarmling', 2480, 1780], ['swarmling', 2420, 1790],
        ['stalker', 3100, 700, 1], ['stalker', 3700, 2150], ['stalker', 1900, 2700],
        ['swarmling', 3600, 1150], ['swarmling', 3630, 1180], ['swarmling', 3570, 1190],
        ['swarmling', 1000, 2650], ['swarmling', 1030, 2680], ['swarmling', 970, 2690],
        // v0.2.1: roaming stalkers, each with 2 swarmlings
        // (they start away from the player's corner and roam in later)
        ['stalker', 500, 1300, 1, 2], ['stalker', 2500, 600, 1, 2], ['stalker', 3600, 2000, 1, 2], ['stalker', 2300, 1650, 1, 2],
      ],
    };

    // Fraction along the segment where the first solid blocks it (1 = clear).
    map.rayFrac = function (x1, y1, x2, y2) {
      let best = 1;
      for (let i = 0; i < solids.length; i++) {
        const t = U.segRect(x1, y1, x2, y2, solids[i]);
        if (t >= 0 && t < best) best = t;
      }
      return best;
    };
    map.los = (x1, y1, x2, y2) => map.rayFrac(x1, y1, x2, y2) >= 0.999;

    // True if a small agent can walk straight from one point to another.
    map.clearMove = function (x1, y1, x2, y2) {
      for (let i = 0; i < padded.length; i++) if (U.segRect(x1, y1, x2, y2, padded[i]) >= 0) return false;
      return true;
    };

    map.collide = function (e) {
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < solids.length; i++) U.pushOut(e, solids[i]);
      e.x = U.clamp(e.x, 40 + e.radius, W - 40 - e.radius);
      e.y = U.clamp(e.y, 40 + e.radius, H - 40 - e.radius);
    };

    map.extractAt = function (x, y) {
      for (const z of extracts) if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) return z;
      return null;
    };

    return map;
  };
})();
