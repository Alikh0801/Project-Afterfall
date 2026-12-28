// Every tunable number of the prototype lives here.
// Values tagged [Balans] in docs/GDD.md are first guesses meant to be changed after playtests.
window.AF = window.AF || {};

AF.CONFIG = {
  tick: 1 / 60,
  aimReach: 16, // D-46: a bullet flies to the aimed point and at most this far past it, so it never hits things far behind it [Balans]
  raidSeconds: 480,
  world: { w: 4200, h: 3000, cell: 32 }, // v0.2: 3000 x 2200 -> 4200 x 3000
  view: {
    w: 1280, h: 720, vision: 430, hearing: 1500,
    // v0.3 (D-45): angled camera, drawing only; the simulation is still flat. [Balans]
    tilt: 0.75, // how much the ground is squashed on screen: 1 = straight down, smaller = flatter angle
    wallH: 46, // wall height on screen, px
    cutH: 9, // walls of the building you are in are cut down to this, so you can see inside
    gunZ: 23, // tracers leave the gun at this height above the ground, px
    // v0.4 view cone [Balans]: full sight only within `half` degrees of where you aim; around the body
    // you still see `near` units. `edge` degrees soften the cone's side. V turns it off and on.
    cone: { on: true, half: 60, edge: 10, near: 95 },
    aimAssist: 10, // D-46: a creature counts as aimed at when the cursor is this close to its picture, px [Balans]
    heights: { car: 22, crate: 18, barricade: 14, loot: 8, swarmling: 6, stalker: 11, brute: 28, caller: 20 },
  },

  player: {
    radius: 12,
    hp: 100,
    speed: { sneak: 85, walk: 150, sprint: 245 },
    armorReduction: 0.35,
    interactRange: 46,
    searchTime: 1.2,
    extractTime: 8,
    medkits: 2,
    healAmount: 40,
    healTime: 1.2,
    sneakSightFactor: 0.65, // aliens and rivals see a sneaking player from this fraction of their sight range
  },

  // Noise radius in pixels: a listener inside the radius hears it (GDD 8.1).
  noise: {
    stepInterval: 0.42,
    step: { sneak: 30, walk: 90, sprint: 260 },
    search: 140,
    heal: 60,
  },

  weapons: {
    pistol: { name: 'Tapança', damage: 20, fireDelay: 0.28, mag: 12, reserve: 48, reload: 1.3, spread: 0.035, range: 720, auto: false, noise: 620 },
    rifle: { name: 'Avtomat', damage: 24, fireDelay: 0.11, mag: 30, reserve: 90, reload: 2.0, spread: 0.06, range: 860, auto: true, noise: 760 },
  },

  shop: {
    startCredits: 1000,
    rifle: 400,
    armor: 250,
    insurance: 150,
    suppressor: 200,
    // Extra ammo bought in camp, on top of the free load (mag + reserve) every raid brings.
    // Unused extra ammo returns to the stash after extraction and is lost on death (GDD 7.1).
    ammo: {
      pistol: { rounds: 24, price: 40, max: 96 },
      rifle: { rounds: 30, price: 60, max: 180 },
    },
  },

  // Suppressor (v0.2, R-05): camp gear for either weapon. At risk like armor, can be insured.
  // v0.4 noisy extraction (Q-08) [Balans]: a nearer exit in the middle of the city. While you wait in it, a
  // siren sounds every `every` seconds: a noise of radius `noise` that aliens and Nexorat hear. Rivals avoid it.
  sirenExit: { on: true, name: 'Sirena qülləsi', x: 1930, y: 1030, w: 140, h: 140, time: 8, noise: 1100, every: 1 },

  // v0.4 living ecosystem (a 2D test of D-15) [Balans]. The city remembers loud places (shots, sirens) for
  // `memory` seconds. From `spreadFrom` on, every `spreadEvery` seconds a new hive grows near the loudest
  // remembered place (never closer than `minPlayer` to you); after `growTime` it opens, `brood` swarmlings
  // crawl out and waves can come from it. A wandering alien walks to a remembered loud place with chance
  // `gather` when it picks where to go next. Set on: false to play without it.
  ecosystem: {
    on: true, memory: 90, loud: 500, spreadFrom: 60, spreadEvery: 40, maxNew: 6, growTime: 12, brood: 3,
    minPlayer: 450, minHive: 260, gather: 0.35, gatherRange: 1400,
  },

  suppressor: { noise: 0.55, damage: 0.85 }, // multipliers on the weapon's shot noise and damage

  // Alien Reinforcement & Threat Escalation (GDD 8, D-18..D-20).
  threat: {
    hearMultiplier: 1.25, // callers hear further than other aliens
    add: { shot: 0.8, sprint: 0.3, walk: 0.1, sneak: 0.02, search: 0.3, heal: 0.1, siren: 3 }, // v0.2: shot 1.2 -> 0.8, sprint 0.4 -> 0.3; v0.4: siren [Balans]
    perSecondAlert: 0.1, // threat keeps rising slowly while a caller is alert (v0.2: 0.15 -> 0.1)
    decayPerSecond: 0, // D-28: threat never falls while the caller lives
    normalAt: 34,
    hardAt: 67,
    firstCallDelay: 0, // v0.2.1: 1.5 -> 0. The first call is a reflex: a caller that hears you or is shot calls at once
    callInterval: { EASY: 9, NORMAL: 12, HARD: 15 },
    maxAlivePerCaller: 18, // brutes do not count: HARD always brings its 2 mini-bosses (D-19). v0.2.1: 26 -> 18, with 6 rivals waking callers the waves piled up
    minSpawnDistance: 520,
    meterRange: 1300, // v0.2.1: the HUD meter shows a caller that heard you, or whose waves gather this close to you
    summonedDropLoot: false, // R-04: summoned aliens drop nothing, so waves cannot be farmed
  },

  waves: {
    EASY: { swarmlingBase: 4, swarmlingGrowth: 2, swarmlingMax: 12 },
    NORMAL: { stalkers: 3, swarmlings: 2 },
    HARD: { brutes: 2, escortStalkers: 2 },
  },

  aliens: {
    swarmling: { radius: 7, hp: 10, speed: 205, damage: 4, attackDelay: 0.55, sight: 260 },
    stalker: { radius: 12, hp: 55, speed: 175, damage: 11, attackDelay: 0.85, sight: 320 },
    brute: { radius: 24, hp: 520, speed: 118, damage: 32, attackDelay: 1.3, sight: 380 },
    caller: { radius: 13, hp: 110, speed: 130, keepDistance: 380, fleeDistance: 260 }, // v0.2.1: hp 60 -> 110
  },

  // Every caller keeps a small escort that follows it (v0.2.1, Q-07: it hides among ordinary aliens).
  escort: {
    perCaller: [['stalker', 1], ['swarmling', 2]],
    radius: 150, // the escort wanders this close to its caller
    catchUp: 230, // and walks back to it when farther than this
  },

  // Rival bot squads (GAME_BRIEF task 4). v0.2.1: one squad of 2 -> three squads of 2, the third one comes in later.
  rivals: {
    squads: [
      { name: 'A', enterAt: 0 },
      { name: 'B', enterAt: 0 },
      { name: 'C', enterAt: 120 }, // seconds into the raid
    ],
    perSquad: 2,
    squadAggression: 0.3, // chance that two squads turn hostile when they first see each other (also cut near a caller at NORMAL+)
    radius: 12,
    hp: 100,
    speed: 135,
    sight: 430,
    damage: 16,
    fireDelay: 0.38,
    mag: 20,
    reload: 1.8,
    spread: 0.09,
    range: 650,
    noise: 700,
    reaction: 0.45,
    aggression: 0.35, // chance to turn hostile on first sight of the player
    calmFactorWhenThreat: 0.3, // aggression is multiplied by this when a caller nearby is at NORMAL or above
    searchTime: 1.5,
    extractValue: 1600, // v0.2.1: 1300 -> 1600, squads stay longer
    extractWhenSecondsLeft: 120,
    personalSpace: 110,
    personalSpaceTime: 2,
    fleeHp: 35,
  },

  // Sound (v0.1.3, v0.2). Recorded-style samples (assets/sfx, embedded in src/sfx-data.js) with synthesised fallbacks in src/audio.js.
  // Ranges say how far the player hears a sound, in pixels. They change nothing the aliens hear (that is `noise` above).
  audio: {
    master: 0.7,
    ambience: 0.55, // wind, danger drone, distant creatures
    panWidth: 600, // pixels to the side for a full left or right pan
    wallGain: 0.55, // a sound behind a wall is quieter...
    wallCutoff: 900, // ...and muffled (low-pass, Hz)
    range: {
      shot: 1700,
      impact: 500,
      step: 430,
      search: 520,
      alien: 700, // alien moves, attacks and hits
      brute: 1150,
      die: 1000,
      callerClick: 950, // a caller clicks now and then, so it can be found by ear (GDD 8.2, Q-07)
      call: 2600,
      spawn: 1900,
      rivalOut: 1400,
      creature: 1700,
    },
    lowHp: 35, // heartbeat below this
    maxPerFrame: 12, // new sounds started in one frame
    maxAlienPerFrame: 4,
  },

  fastForwardTicksPerFrame: 60,
};
