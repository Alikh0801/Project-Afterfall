// Canvas drawing: world, line-of-sight darkness, noise rings above the dark, and the HUD.
(function () {
  'use strict';
  const U = AF.U;
  const C = AF.CONFIG;
  const VW = C.view.w, VH = C.view.h;
  // v0.3 (D-45): angled camera. The ground is squashed by TILT (1 would be straight down) and walls,
  // cover and people stand up from it, drawn back to front. The simulation is still flat 2D.
  // v0.4: the camera's angle and distance can be changed while playing (see setView in the renderer).
  const TILT0 = C.view.tilt;
  let TILT = TILT0, HK = 1, ZOOM = 1, WV = VW, VHW = VH / TILT0; // WV x VHW: the world area the view shows
  let WALL_H, CUT_H, GUN_Z, HGT;
  function applyView(tilt, zoom) {
    TILT = U.clamp(Math.round(tilt * 20) / 20, 0.5, 0.95);
    ZOOM = U.clamp(Math.round(zoom * 16) / 16, 0.625, 1.5); // a 1/16 step keeps tiles whole pixels
    // heights shrink as the camera looks more straight down (cosine of its angle), relative to the default
    HK = Math.sqrt(1 - TILT * TILT) / Math.sqrt(1 - TILT0 * TILT0);
    WALL_H = C.view.wallH * HK;
    CUT_H = C.view.cutH * HK;
    GUN_Z = C.view.gunZ * HK;
    HGT = {};
    for (const k in C.view.heights) HGT[k] = C.view.heights[k] * HK;
    WV = VW / ZOOM;
    VHW = VH / ZOOM / TILT;
  }
  applyView(TILT0, 1);
  const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

  const COL = {
    ground: '#34352d',
    street: '#42433f',
    lane: 'rgba(214, 205, 170, 0.10)',
    floor: '#4a4236',
    floorLine: 'rgba(255,255,255,0.03)',
    wallTop: '#a3a091',
    wallFace: '#6f6c60',
    car: '#5a5f58',
    carRoof: '#3e423d',
    crate: '#7d6341',
    barricade: '#7a6d48',
    extract: '#9fc26a',
    hive: '#4a2f4a',
    player: '#e9e3cf',
    rival: '#d9694a',
    swarmling: '#8fb04a',
    stalker: '#6fa08a',
    brute: '#b38a4a',
    caller: '#a07ae0',
    loot: '#d8b860',
    lootRich: '#e7d27a',
    searched: '#5d5b52',
    bag: '#8a7a5a',
    playerBag: '#e9e3cf',
    remains: '#7da04a',
    noisePlayer: '233, 227, 207',
    noiseRival: '217, 105, 74',
    noiseCall: '160, 122, 224',
    danger: '#e0563b',
    warn: '#e0a63b',
    good: '#9fc26a',
    info: '#d8d2bd',
  };
  AF.COL = COL;

  AF.Renderer = function (canvas) {
    const ctx = canvas.getContext('2d');
    const cam = { x: 0, y: 0 };
    const RAYS = 360;
    const visPts = new Float32Array(RAYS * 2);
    this.cam = cam;
    this.debug = false;

    // ---------- resolution (v0.2) ----------
    // The game is laid out in a 1280x720 view, but drawn at the screen's real pixel size (up to 2x),
    // so it is no longer a small picture stretched up.
    let scale = 1;
    function fitCanvas() {
      const cw = canvas.clientWidth || VW, ch = canvas.clientHeight || VH;
      const want = Math.min(cw / VW, ch / VH) * (window.devicePixelRatio || 1);
      const k = Math.round(U.clamp(want, 1, 2) * 16) / 16; // a 1/16 step keeps a 256-unit tile a whole number of pixels
      if (k === scale && canvas.width === Math.round(VW * k)) return;
      scale = k;
      canvas.width = Math.round(VW * k);
      canvas.height = Math.round(VH * k);
    }
    this.scale = () => scale;

    // ---------- angled projection (v0.3) ----------
    // A ground point (x, y) at height z is drawn at view point (x - OX, (y * KY - SOYP) / P - z).
    // KY is the ground's vertical pixel scale, rounded so a 256-unit tile is a whole number of pixels.
    // v0.4: P is pixels per world unit (scale x ZOOM). The world is drawn in "view units" (WV x VHW*TILT);
    // the HUD keeps its own 1280x720 units (hudT), so zooming does not resize it.
    let OX = 0, KY = TILT, SOYP = 0, P = 1; // SOYP: the camera's top edge on the squashed ground, in pixels
    const syOf = (y, z) => (y * KY - SOYP) / P - (z || 0);
    function groundT(ctx) {
      ctx.setTransform(P, 0, 0, KY, -OX * P, -SOYP); // draw in world units on the ground
    }
    function screenT(ctx) {
      ctx.setTransform(P, 0, 0, P, 0, 0); // draw in view units, standing up from the ground
    }
    function hudT(ctx) {
      ctx.setTransform(scale, 0, 0, scale, 0, 0); // draw in HUD units
    }
    this.setView = (tilt, zoom) => {
      applyView(tilt, zoom);
      return this.view();
    };
    // the camera's angle above the ground in degrees, and how close it is (100% = the default distance)
    let note = null;
    let coneOn = !!C.view.cone.on;
    this.setCone = (on) => (coneOn = !!on);
    this.cone = () => coneOn;
    this.note = (text) => (note = { text, t: performance.now() });
    this.view = () => ({ tilt: TILT, zoom: ZOOM, deg: Math.round((Math.asin(TILT) * 180) / Math.PI), pct: Math.round(ZOOM * 100) });
    // text that stays upright: drawn on screen at a world point, z above the ground
    function gText(ctx, s, x, y, z) {
      ctx.save();
      screenT(ctx);
      ctx.fillText(s, x - OX, syOf(y, z));
      ctx.restore();
    }

    // ---------- textures (v0.2) ----------
    // Made once from a fixed seed, so the city looks the same every time and the game's own RNG is never touched.
    function seeded(seed) {
      let s = seed >>> 0;
      return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
    }
    const TEX_RES = 2;
    function texture(size, seed, paint) {
      const c = document.createElement('canvas');
      c.width = c.height = size * TEX_RES;
      const x = c.getContext('2d');
      x.scale(TEX_RES, TEX_RES);
      paint(x, seeded(seed), size);
      return c;
    }
    function pattern(x, tex) {
      const pat = x.createPattern(tex, 'repeat');
      if (pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix([1 / TEX_RES, 0, 0, 1 / TEX_RES, 0, 0]));
      return pat;
    }
    // Draws fn at the 9 wrapped offsets so marks that cross an edge continue on the other side (no seams).
    function wrapped(x, size, fn) {
      for (let dx = -1; dx <= 1; dx++)
        for (let dy = -1; dy <= 1; dy++) {
          x.save();
          x.translate(dx * size, dy * size);
          fn();
          x.restore();
        }
    }
    function speckle(x, r, size, n, cols, smin, smax) {
      for (let i = 0; i < n; i++) {
        x.fillStyle = cols[(r() * cols.length) | 0];
        const s = smin + r() * (smax - smin);
        x.fillRect(r() * size, r() * size, s, s);
      }
    }
    function cracks(x, r, size, n, col, w) {
      for (let i = 0; i < n; i++) {
        let px = r() * size, py = r() * size, a = r() * Math.PI * 2;
        const pts = [[px, py]];
        const segs = 3 + ((r() * 5) | 0);
        for (let k = 0; k < segs; k++) {
          a += (r() - 0.5) * 1.3;
          const l = 6 + r() * 18;
          px += Math.cos(a) * l;
          py += Math.sin(a) * l;
          pts.push([px, py]);
        }
        wrapped(x, size, () => {
          x.strokeStyle = col;
          x.lineWidth = w;
          x.beginPath();
          x.moveTo(pts[0][0], pts[0][1]);
          for (let k = 1; k < pts.length; k++) x.lineTo(pts[k][0], pts[k][1]);
          x.stroke();
        });
      }
    }
    function blotches(x, r, size, n, cols, rmin, rmax) {
      for (let i = 0; i < n; i++) {
        const bx = r() * size, by = r() * size, br = rmin + r() * (rmax - rmin), col = cols[(r() * cols.length) | 0];
        wrapped(x, size, () => {
          const gr = x.createRadialGradient(bx, by, 0, bx, by, br);
          gr.addColorStop(0, col);
          gr.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = gr;
          x.fillRect(bx - br, by - br, br * 2, br * 2);
        });
      }
    }
    const TEX = {
      ground: texture(512, 11, (x, r, n) => {
        x.fillStyle = COL.ground;
        x.fillRect(0, 0, n, n);
        blotches(x, r, n, 34, ['rgba(255,255,255,0.025)', 'rgba(0,0,0,0.10)', 'rgba(80,66,40,0.12)'], 25, 90);
        speckle(x, r, n, 3200, ['#2e2f27', '#282922', '#3a3b31', '#323329'], 0.8, 2.2);
        for (let i = 0; i < 70; i++) {
          const px = r() * n, py = r() * n, pr = 0.8 + r() * 2;
          x.fillStyle = 'rgba(0,0,0,0.3)';
          x.beginPath();
          x.arc(px + 0.8, py + 1, pr, 0, Math.PI * 2);
          x.fill();
          x.fillStyle = r() < 0.5 ? '#403f35' : '#47463b';
          x.beginPath();
          x.arc(px, py, pr, 0, Math.PI * 2);
          x.fill();
        }
        cracks(x, r, n, 6, 'rgba(0,0,0,0.16)', 1);
      }),
      street: texture(512, 23, (x, r, n) => {
        x.fillStyle = COL.street;
        x.fillRect(0, 0, n, n);
        blotches(x, r, n, 28, ['rgba(0,0,0,0.09)', 'rgba(255,255,255,0.035)'], 30, 100);
        speckle(x, r, n, 8000, ['#4a4b47', '#383936', '#52534e', '#40413d'], 0.7, 1.5);
        cracks(x, r, n, 14, 'rgba(0,0,0,0.38)', 1.2);
        cracks(x, r, n, 6, 'rgba(255,255,255,0.05)', 0.8);
      }),
      floor: texture(160, 37, (x, r, n) => {
        x.fillStyle = COL.floor;
        x.fillRect(0, 0, n, n);
        for (let tx = 0; tx < n; tx += 40)
          for (let ty = 0; ty < n; ty += 40) {
            const v = r();
            x.fillStyle = v < 0.5 ? 'rgba(0,0,0,' + (0.03 + v * 0.08) + ')' : 'rgba(255,240,210,' + (v - 0.5) * 0.06 + ')';
            x.fillRect(tx, ty, 40, 40);
          }
        speckle(x, r, n, 500, ['rgba(0,0,0,0.18)', 'rgba(255,255,255,0.05)'], 0.7, 1.6);
        blotches(x, r, n, 3, ['rgba(20,12,5,0.18)'], 10, 26);
        x.strokeStyle = 'rgba(0,0,0,0.28)';
        x.lineWidth = 1;
        x.beginPath();
        for (let k = 0; k <= n; k += 40) {
          x.moveTo(k + 0.5, 0);
          x.lineTo(k + 0.5, n);
          x.moveTo(0, k + 0.5);
          x.lineTo(n, k + 0.5);
        }
        x.stroke();
        cracks(x, r, n, 2, 'rgba(0,0,0,0.25)', 0.8);
      }),
    };

    // ---------- colour helpers ----------
    const rgbCache = {};
    function shade(hex, f) {
      const key = hex + f;
      if (rgbCache[key]) return rgbCache[key];
      const n = parseInt(hex.slice(1), 16);
      let r = (n >> 16) & 255, g2 = (n >> 8) & 255, b = n & 255;
      if (f < 0) {
        r *= 1 + f;
        g2 *= 1 + f;
        b *= 1 + f;
      } else {
        r += (255 - r) * f;
        g2 += (255 - g2) * f;
        b += (255 - b) * f;
      }
      return (rgbCache[key] = 'rgb(' + (r | 0) + ',' + (g2 | 0) + ',' + (b | 0) + ')');
    }
    const hash = (x, y) => {
      let h = Math.imul((x | 0) * 73856093 ^ (y | 0) * 19349663, 2654435761) >>> 0;
      return h / 4294967296;
    };
    function glow(ctx, x, y, r, col) {
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, col);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // ---------- static world tiles (v0.2) ----------
    // Ground, streets, floors, cover and walls never change in a raid, so they are drawn once into
    // 256x256 tiles at screen resolution and only copied each frame.
    const TILE = 256;
    const tiles = new Map();
    let tilesKey = '', tileClock = 0;
    this.tileCount = () => tiles.size;
    function paintStatic(x, map, R) {
      const hit = (o, pad) => o.x + o.w + pad > R.x && o.x - pad < R.x + R.w && o.y + o.h + pad > R.y && o.y - pad < R.y + R.h;
      x.fillStyle = pattern(x, TEX.ground);
      x.fillRect(R.x, R.y, R.w, R.h);
      x.fillStyle = pattern(x, TEX.street);
      for (const s of map.streets) if (hit(s, 0)) x.fillRect(s.x, s.y, s.w, s.h);
      // kerbs along the long sides
      x.fillStyle = 'rgba(120, 118, 105, 0.35)';
      for (const s of map.streets) {
        if (!hit(s, 4)) continue;
        if (s.w < s.h) {
          x.fillRect(s.x - 3, s.y, 3, s.h);
          x.fillRect(s.x + s.w, s.y, 3, s.h);
        } else {
          x.fillRect(s.x, s.y - 3, s.w, 3);
          x.fillRect(s.x, s.y + s.h, s.w, 3);
        }
      }
      x.strokeStyle = COL.lane;
      x.lineWidth = 3;
      x.setLineDash([26, 22]);
      x.beginPath();
      for (const s of map.streets) {
        if (!hit(s, 0)) continue;
        if (s.w < s.h) {
          x.moveTo(s.x + s.w / 2, s.y);
          x.lineTo(s.x + s.w / 2, s.y + s.h);
        } else {
          x.moveTo(s.x, s.y + s.h / 2);
          x.lineTo(s.x + s.w, s.y + s.h / 2);
        }
      }
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = pattern(x, TEX.floor);
      for (const b of map.buildings) if (hit(b.floor, 0)) x.fillRect(b.floor.x, b.floor.y, b.floor.w, b.floor.h);
      for (const h of map.hives) if (hit({ x: h.x, y: h.y, w: 0, h: 0 }, 60)) drawHive(x, h);
      // shadows of walls and cover (light from the top left). v0.3: walls and cover stand up and are
      // drawn every frame in depth order; only their longer shadows stay on the ground tiles.
      x.fillStyle = 'rgba(0, 0, 0, 0.3)';
      x.beginPath();
      for (const b of map.buildings)
        for (const w of b.walls) if (hit(w, 22)) for (let i = 1; i <= 3; i++) x.rect(w.x + 5 * i, w.y + 6 * i, w.w, w.h);
      for (const o of map.obstacles) if (hit(o, 16)) for (let i = 1; i <= 2; i++) x.rect(o.x + 4 * i, o.y + 5 * i, o.w, o.h);
      x.fill();
      x.fillStyle = '#121310';
      for (let i = 0; i < 4; i++) if (hit(map.solids[i], 0)) x.fillRect(map.solids[i].x, map.solids[i].y, map.solids[i].w, map.solids[i].h);
    }
    function buildTile(map, tx, ty) {
      const px = Math.round(TILE * P), ph = Math.round(TILE * KY);
      const c = document.createElement('canvas');
      c.width = px;
      c.height = ph;
      const x = c.getContext('2d');
      const k = px / TILE;
      x.setTransform(k, 0, 0, ph / TILE, -tx * TILE * k, -ty * ph);
      paintStatic(x, map, { x: tx * TILE, y: ty * TILE, w: TILE, h: TILE });
      const t = { c, used: tileClock };
      tiles.set(tx + ',' + ty, t);
      return t;
    }
    function drawTiles(ctx, map, ox, oy) {
      const key = map.w + 'x' + map.h + ':' + map.solids.length + '@' + P + '/' + KY;
      if (key !== tilesKey) {
        tiles.clear();
        tilesKey = key;
      }
      tileClock++;
      const nx = Math.ceil(map.w / TILE), ny = Math.ceil(map.h / TILE);
      const x0 = Math.max(0, Math.floor(ox / TILE)), x1 = Math.min(nx - 1, Math.floor((ox + WV) / TILE));
      const y0 = Math.max(0, Math.floor(oy / TILE)), y1 = Math.min(ny - 1, Math.floor((oy + VHW) / TILE));
      // copied pixel for pixel (no resampling): the fast path
      const tp = Math.round(TILE * P), th = Math.round(TILE * KY), sx = Math.round(ox * P), sy = SOYP;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let ty = y0; ty <= y1; ty++)
        for (let tx = x0; tx <= x1; tx++) {
          const t = tiles.get(tx + ',' + ty) || buildTile(map, tx, ty);
          t.used = tileClock;
          ctx.drawImage(t.c, tx * tp - sx, ty * th - sy);
        }
      ctx.restore();
      // get the ring just outside the view ready, two tiles a frame, so walking never waits for one
      let budget = 2;
      for (let ty = y0 - 1; ty <= y1 + 1 && budget > 0; ty++)
        for (let tx = x0 - 1; tx <= x1 + 1 && budget > 0; tx++) {
          if (tx < 0 || ty < 0 || tx >= nx || ty >= ny || tiles.has(tx + ',' + ty)) continue;
          buildTile(map, tx, ty);
          budget--;
        }
      if (tiles.size > 72) {
        const old = [...tiles.entries()].sort((a, b) => a[1].used - b[1].used);
        for (let i = 0; i < tiles.size - 56; i++) tiles.delete(old[i][0]);
      }
    }

    // Darkness profile (same look as v0.1): A = darkness beyond sight. sight: alpha by distance inside the view
    // circle. shadow: the extra alpha behind walls that brings the total to A (or the body light near you).
    const stopCache = {};
    function darkStops(A, R) {
      const key = A + ':' + R;
      if (stopCache[key]) return stopCache[key];
      const k1 = 30 / R, k2 = (30 + 0.65 * (R - 30)) / R;
      const g = (k) => (k <= k1 ? 0 : k <= k2 ? (A * 0.08 * (k - k1)) / (k2 - k1) : A * 0.08 + (A * 0.92 * (k - k2)) / (1 - k2));
      const T = (k) => A * (1 - 0.7 * Math.max(0, 1 - (k * R) / 46));
      const sight = [[0, 0], [k1, 0], [k2, A * 0.08], [1, A]];
      const ks = [0, 15 / R, k1, 38 / R, 46 / R, 0.2, 0.35, 0.5, k2, 0.7, 0.76, 0.82, 0.87, 0.91, 0.94, 0.97, 0.99, 1];
      const shadow = ks.sort((a, b) => a - b).map((k) => {
        const gg = g(k);
        return [k, gg >= 0.999 ? 0 : +Math.max(0, (T(k) - gg) / (1 - gg)).toFixed(4)];
      });
      shadow[shadow.length - 1][1] = 0;
      return (stopCache[key] = { sight, shadow });
    }

    // Visibility polygon: rays from the eye stop at the first wall.
    // v0.4: with a view cone (cAng set), rays outside it reach only CONE.near.
    const CONE = C.view.cone, C_HALF = (CONE.half * Math.PI) / 180, C_EDGE = (CONE.edge * Math.PI) / 180;
    const angOff = (a, b) => Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    function coneReach(a, cAng, radius) {
      const d = angOff(a, cAng);
      if (d <= C_HALF) return radius;
      if (d >= C_HALF + C_EDGE) return CONE.near;
      const k = 1 - (d - C_HALF) / C_EDGE;
      return CONE.near + (radius - CONE.near) * k * k * (3 - 2 * k);
    }
    function visibility(map, ex, ey, radius, cAng) {
      for (let i = 0; i < RAYS; i++) {
        const a = (i / RAYS) * Math.PI * 2;
        const R = cAng == null ? radius : coneReach(a, cAng, radius);
        const tx = ex + Math.cos(a) * R, ty = ey + Math.sin(a) * R;
        const f = map.rayFrac(ex, ey, tx, ty);
        visPts[i * 2] = ex + (tx - ex) * f;
        visPts[i * 2 + 1] = ey + (ty - ey) * f;
      }
    }

    function updateCamera(g, aim) {
      const p = g.player;
      let fx, fy;
      if (p.alive) {
        const lx = U.clamp(aim.x - p.x, -260, 260) * 0.28, ly = U.clamp(aim.y - p.y, -200, 200) * 0.28;
        fx = p.x + lx;
        fy = p.y + ly;
      } else {
        const b = g.playerBag || p;
        fx = b.x;
        fy = b.y;
      }
      const tx = U.clamp(fx - WV / 2, 0, g.map.w - WV), ty = U.clamp(fy - VHW / 2, 0, g.map.h - VHW);
      if (cam.init) {
        cam.x += (tx - cam.x) * 0.18;
        cam.y += (ty - cam.y) * 0.18;
      } else {
        cam.x = tx;
        cam.y = ty;
        cam.init = true;
      }
    }

    // The point on the ground under the cursor, and back (z: height above the ground).
    // (screen points are in HUD units, the 1280x720 the mouse uses)
    this.screenToWorld = (sx, sy) => ({ x: sx / ZOOM + cam.x, y: (sy * scale + Math.round(cam.y * KY)) / KY });
    this.worldToScreen = (x, y, z) => ({ x: (x - cam.x) * ZOOM, y: ((y * KY - Math.round(cam.y * KY)) / P - (z || 0) * HK) * ZOOM });
    // D-46: creatures stand up off the ground, so the cursor is matched against their pictures on screen,
    // drawn last frame. pad: how near the cursor must be. Returns the creature, or null.
    const picks = [];
    this.pick = (mx, my, pad) => {
      let best = null, bd = 1;
      mx /= ZOOM;
      my /= ZOOM;
      pad /= ZOOM;
      for (const q of picks) {
        if (!q.e.alive) continue;
        const nx = (mx - q.x) / (q.rx + pad), ny = (my - q.y) / (q.ry + pad), d = nx * nx + ny * ny;
        if (d <= bd) {
          bd = d;
          best = q.e;
        }
      }
      return best;
    };

    // ---------- standing things (v0.3) ----------
    // Walls are cut into short pieces so each piece can be sorted and lit on its own.
    const chunkCache = new WeakMap();
    function wallChunks(map) {
      let list = chunkCache.get(map);
      if (list) return list;
      list = [];
      map.buildings.forEach((b, bi) => {
        for (const w of b.walls) {
          const horiz = w.w >= w.h, len = horiz ? w.w : w.h, n = Math.max(1, Math.ceil(len / 48));
          for (let i = 0; i < n; i++) {
            const a0 = Math.round((len * i) / n), a1 = Math.round((len * (i + 1)) / n);
            list.push(horiz ? { x: w.x + a0, y: w.y, w: a1 - a0, h: w.h, b: bi } : { x: w.x, y: w.y + a0, w: w.w, h: a1 - a0, b: bi });
          }
        }
      });
      chunkCache.set(map, list);
      return list;
    }
    function buildingAt(map, x, y) {
      for (let i = 0; i < map.buildings.length; i++) {
        const f = map.buildings[i].floor;
        if (x > f.x && x < f.x + f.w && y > f.y && y < f.y + f.h) return i;
      }
      return -1;
    }
    // distance from the eye to the nearest point of a rect, and whether the eye sees that point
    function rectSeen(map, ex, ey, o) {
      const qx = U.clamp(ex, o.x, o.x + o.w), qy = U.clamp(ey, o.y, o.y + o.h);
      const dx = ex - qx, dy = ey - qy, d = Math.hypot(dx, dy);
      if (d < 1) return { d: 0, lit: true, qx, qy };
      return { d, lit: map.los(ex, ey, qx + (dx / d) * 8, qy + (dy / d) * 8), qx, qy };
    }
    // the darkness that the ground has at distance k (0..1 of sight), from the same profile
    function sightDim(S, k) {
      const st = S.sight;
      for (let i = 1; i < st.length; i++) {
        if (k > st[i][0]) continue;
        const a = st[i - 1], b = st[i];
        return a[1] + ((b[1] - a[1]) * (k - a[0])) / (b[0] - a[0] || 1);
      }
      return st[st.length - 1][1];
    }

    // Render-only memory of where each creature was last frame, to animate legs only while it moves.
    const lastPos = new WeakMap();
    function moving(e) {
      const lp = lastPos.get(e);
      let m = 0;
      if (lp) m = Math.min(1, Math.hypot(e.x - lp.x, e.y - lp.y) * 0.8);
      lastPos.set(e, { x: e.x, y: e.y, m: lp ? lp.m * 0.7 + m * 0.3 : 0 });
      return lastPos.get(e).m;
    }

    this.draw = function (g, aim, opts) {
      opts = opts || {};
      fitCanvas();
      updateCamera(g, aim);
      const map = g.map, p = g.player;
      const preview = !!opts.preview;
      const spectate = !p.alive || preview;
      const shake = g.fx.shake;
      const ox = Math.round(cam.x + (shake ? (Math.random() - 0.5) * shake : 0));
      const oy = Math.round(cam.y + (shake ? (Math.random() - 0.5) * shake : 0));
      P = scale * ZOOM;
      KY = Math.round(TILE * TILT * P) / TILE;
      OX = ox;
      SOYP = Math.round(oy * KY);
      const t = g.time;
      // in world units; things just below the view still stand up into it
      const inView = (x, y, r) => x + r > ox && x - r < ox + WV && y + r > oy && y - r - WALL_H / TILT < oy + VHW;
      const rectInView = (o, pad) => o.x + o.w + pad > ox && o.x - pad < ox + WV && o.y + o.h + pad > oy && o.y - pad - WALL_H / TILT < oy + VHW;

      // ---- 1. the ground: tiles, then flat things on it
      screenT(ctx);
      drawTiles(ctx, map, ox, oy);
      groundT(ctx);

      // extraction zones: pulsing fill, corner brackets, a beacon
      for (const z of map.extracts) {
        if (!rectInView(z, 40)) continue;
        const pulse = 0.5 + 0.5 * Math.sin(t * 3);
        const zc = z.siren ? '224, 166, 59' : '159, 194, 106', zcol = z.siren ? COL.warn : COL.extract; // v0.4: the noisy exit is amber
        ctx.fillStyle = 'rgba(' + zc + ', ' + (0.08 + pulse * 0.06) + ')';
        ctx.fillRect(z.x, z.y, z.w, z.h);
        ctx.strokeStyle = 'rgba(' + zc + ', 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(z.x + 1, z.y + 1, z.w - 2, z.h - 2);
        ctx.setLineDash([]);
        ctx.strokeStyle = zcol;
        ctx.lineWidth = 4;
        const L = 22;
        ctx.beginPath();
        for (const [cx, cy, sx, sy] of [[z.x, z.y, 1, 1], [z.x + z.w, z.y, -1, 1], [z.x, z.y + z.h, 1, -1], [z.x + z.w, z.y + z.h, -1, -1]]) {
          ctx.moveTo(cx + sx * L, cy);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx, cy + sy * L);
        }
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, z.x + z.w / 2, z.y + z.h / 2, 60 + pulse * 20, 'rgba(' + zc + ', 0.16)');
        // the siren's light turns while it sounds
        if (z.siren && p.extractZone === z) {
          const a = t * 6;
          glow(ctx, z.x + z.w / 2 + Math.cos(a) * 50, z.y + z.h / 2 + Math.sin(a) * 50, 90, 'rgba(224, 86, 59, 0.3)');
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = zcol;
        ctx.font = '600 15px ' + FONT;
        ctx.textAlign = 'center';
        gText(ctx, z.siren ? 'Sirenalı extraction' : 'Extraction', z.x + z.w / 2, z.y + z.h / 2, 4);
        ctx.font = '500 13px ' + FONT;
        gText(ctx, z.name, z.x + z.w / 2, z.y + z.h / 2, -13);
      }

      // v0.4: new hives grow where it was loud (living ecosystem)
      for (const h of g.newHives || []) {
        if (!inView(h.x, h.y, 50)) continue;
        const k = Math.min(1, (t - h.born) / C.ecosystem.growTime);
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.scale(0.25 + 0.75 * k, 0.25 + 0.75 * k);
        ctx.translate(-h.x, -h.y);
        ctx.globalAlpha = 0.4 + 0.6 * k;
        drawHive(ctx, h);
        ctx.restore();
      }
      // hives breathe a little violet light
      ctx.globalCompositeOperation = 'lighter';
      for (const h of g.newHives ? map.hives.concat(g.newHives) : map.hives) if (inView(h.x, h.y, 40)) glow(ctx, h.x, h.y, 30, 'rgba(160, 122, 224, ' + (0.06 + 0.05 * Math.sin(t * 1.6 + h.x)) + ')');
      ctx.globalCompositeOperation = 'source-over';

      // decals
      for (const d of g.decals) {
        if (!inView(d.x, d.y, d.r)) continue;
        ctx.fillStyle = d.color === 'alien' ? 'rgba(120, 160, 60, 0.35)' : 'rgba(150, 40, 30, 0.45)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.r, d.r * 0.65, d.rot, 0, Math.PI * 2);
        ctx.fill();
      }

      // containers: low boxes and bags, under the darkness like the ground
      for (const c of g.containers) {
        if (!inView(c.x + c.w / 2, c.y + c.h / 2, 40)) continue;
        drawContainerStanding(ctx, c, t);
      }

      // ---- 2. darkness with a line-of-sight hole, on the ground only
      const eye = spectate ? g.playerBag || p : p;
      const vision = C.view.vision;
      const A = spectate ? 0.5 : 0.9;
      const S = darkStops(A, vision);
      const dark = !this.debug;
      // v0.4 view cone: around where the player aims (the live cursor), not for the dead or the debug view
      const useCone = coneOn && dark && !spectate;
      const cAng = useCone ? (Math.hypot(aim.x - p.x, aim.y - p.y) > 1 ? Math.atan2(aim.y - p.y, aim.x - p.x) : p.aim) : null;
      const inCone = (x, y, r) => {
        if (!useCone) return true;
        const d = Math.hypot(x - eye.x, y - eye.y);
        if (d < CONE.near + (r || 0)) return true;
        return angOff(Math.atan2(y - eye.y, x - eye.x), cAng) <= C_HALF + C_EDGE * 0.5 + Math.atan2(r || 0, d);
      };
      if (dark) {
        const ex = eye.x, ey = eye.y;
        visibility(map, ex, ey, vision, cAng);
        groundT(ctx);
        // 1) everywhere: clear near you, darker towards the edge of your sight and beyond it
        let gr = ctx.createRadialGradient(ex, ey, 0, ex, ey, vision);
        for (const st of S.sight) gr.addColorStop(st[0], 'rgba(6, 7, 6, ' + st[1] + ')');
        ctx.fillStyle = gr;
        ctx.fillRect(ox - 4, oy - 4, WV + 8, VHW + 8);
        // 2) inside that circle but behind walls: as dark as beyond your sight, a little lighter right at
        //    your body so walls next to you stay readable. It fades to nothing at the circle, so no seam.
        gr = ctx.createRadialGradient(ex, ey, 0, ex, ey, vision);
        for (const st of S.shadow) gr.addColorStop(st[0], 'rgba(6, 7, 6, ' + st[1] + ')');
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(ex, ey, vision, 0, Math.PI * 2);
        ctx.moveTo(visPts[0], visPts[1]);
        for (let i = 1; i < RAYS; i++) ctx.lineTo(visPts[i * 2], visPts[i * 2 + 1]);
        ctx.closePath();
        ctx.fill('evenodd');
      }
      // Things that stand up are drawn after the darkness, so each one is darkened by itself: by the
      // ground's darkness at its distance, or fully if the eye cannot see it.
      const dimAt = (d, lit) => {
        if (!dark) return 0;
        if (d >= vision) return A;
        if (!lit) return A * (1 - 0.7 * Math.max(0, 1 - d / 46));
        return sightDim(S, d / vision);
      };

      // ---- 3. walls, cover and everyone, back to front
      const visible = (e) => {
        if (spectate || this.debug) return inView(e.x, e.y, 30);
        if (!inView(e.x, e.y, 30)) return false;
        const d = U.dist(eye.x, eye.y, e.x, e.y);
        return d < vision + e.radius && inCone(e.x, e.y, e.radius) && g.map.los(eye.x, eye.y, e.x, e.y);
      };
      const rectLit = (o) => {
        const s = rectSeen(map, eye.x, eye.y, o);
        if (s.lit && !inCone(s.qx, s.qy, 0) && !inCone(o.x + o.w / 2, o.y + o.h / 2, 0)) s.lit = false;
        return s;
      };
      const props = [];
      for (const c of wallChunks(map)) if (rectInView(c, 4)) props.push({ k: c.y + c.h, kind: 0, o: c });
      for (const o of map.obstacles) if (rectInView(o, 4)) props.push({ k: o.y + o.h, kind: 1, o });
      for (const a of g.aliens) if (a.alive && visible(a)) props.push({ k: a.y, kind: 2, o: a });
      for (const r of g.rivals) if (r.alive && !r.extracted && visible(r)) props.push({ k: r.y, kind: 3, o: r });
      const showP = p.alive && !preview;
      if (showP) props.push({ k: p.y, kind: 4, o: p });
      props.sort((a, b) => a.k - b.k);
      picks.length = 0;
      // where the player is on screen: walls and cover in front of that spot turn see-through
      const psx = p.x - ox, psy = syOf(p.y);
      const coversPlayer = (o, H) =>
        showP && o.y + o.h > p.y && o.x - ox < psx + 14 && o.x - ox + o.w > psx - 14 && syOf(o.y) - H < psy + 4 && syOf(o.y + o.h) > psy - 46 * HK;
      const cutB = buildingAt(map, eye.x, eye.y);
      screenT(ctx);
      for (const it of props) {
        const o = it.o;
        if (it.kind === 0) {
          const H = o.b === cutB ? CUT_H : WALL_H;
          const x0 = o.x - ox, yT = syOf(o.y), yB = syOf(o.y + o.h);
          const s = rectLit(o);
          ctx.globalAlpha = H > CUT_H && coversPlayer(o, H) ? 0.35 : 1;
          drawWallChunk(ctx, x0, yT, yB, o.w, H, dimAt(s.d, s.lit));
          ctx.globalAlpha = 1;
        } else if (it.kind === 1) {
          const s = rectLit(o);
          ctx.globalAlpha = coversPlayer(o, HGT[o.kind] || 14) ? 0.45 : 1;
          drawCover(ctx, o, dimAt(s.d, s.lit));
          ctx.globalAlpha = 1;
        } else if (it.kind === 2) {
          ctx.globalAlpha = 1 - dimAt(U.dist(eye.x, eye.y, o.x, o.y), true);
          groundT(ctx);
          drawAlien(ctx, o, t, moving(o));
          screenT(ctx);
          picks.push({ e: o, x: o.x - ox, y: syOf(o.y, HGT[o.kind] || 4), rx: o.radius, ry: o.radius * TILT });
          ctx.globalAlpha = 1;
        } else {
          const mine = it.kind === 4;
          ctx.globalAlpha = mine ? 1 : 1 - dimAt(U.dist(eye.x, eye.y, o.x, o.y), true);
          drawFigure(ctx, o, mine ? COL.player : COL.rival, !mine && o.squad.hostile, t, moving(o));
          if (!mine) picks.push({ e: o, x: o.x - ox, y: syOf(o.y) - 21 * HK, rx: 9, ry: 22 * HK });
          ctx.globalAlpha = 1;
        }
      }

      // tracers at chest height, and muzzle light; darkened like everything else
      ctx.globalCompositeOperation = 'lighter';
      for (const tr of g.tracers) {
        const mx = (tr.x1 + tr.x2) / 2, my = (tr.y1 + tr.y2) / 2;
        const md = U.dist(eye.x, eye.y, mx, my);
        const a = (1 - tr.t / 0.1) * (1 - dimAt(md, md < vision && inCone(mx, my, 0) && map.los(eye.x, eye.y, mx, my)));
        if (a <= 0.01) continue;
        const rgb = tr.team === 'rival' ? '240,140,90' : '250,240,200';
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a * 0.25 + ')';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tr.x1 - ox, syOf(tr.y1, GUN_Z));
        ctx.lineTo(tr.x2 - ox, syOf(tr.y2, tr.end === 'ground' ? 0 : tr.end === 'body' ? 14 * HK : GUN_Z - 3 * HK));
        ctx.stroke();
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      for (const h of [p].concat(g.rivals)) {
        if (!h.alive || !(h.flash > 0) || !inView(h.x, h.y, 160)) continue;
        if (h !== p && !spectate && !visible(h)) continue;
        ctx.globalAlpha = h === p ? 1 : 1 - dimAt(U.dist(eye.x, eye.y, h.x, h.y), true);
        groundT(ctx);
        glow(ctx, h.x, h.y, h.suppressed ? 70 : 150, h.suppressed ? 'rgba(255, 210, 140, 0.08)' : 'rgba(255, 200, 120, 0.2)');
        screenT(ctx);
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = 'source-over';

      // ---- 4. sound is seen through the dark: rings on the ground
      groundT(ctx);
      for (const n of g.noises) {
        const k = n.t / n.life;
        if (k >= 1) continue;
        const rr = n.r * (n.kind === 'call' ? 0.15 + 0.85 * k : 0.25 + 0.75 * Math.sqrt(k));
        if (!inView(n.x, n.y, rr)) continue;
        const rgb = n.kind === 'call' ? COL.noiseCall : n.kind === 'siren' ? '224, 86, 59' : n.team === 'rival' ? COL.noiseRival : COL.noisePlayer;
        const alpha = (1 - k) * (n.kind === 'call' || n.kind === 'siren' ? 0.75 : n.kind === 'shot' ? 0.55 : 0.35);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + alpha + ')';
        ctx.lineWidth = n.kind === 'call' || n.kind === 'siren' ? 4 : n.kind === 'shot' ? 2 : 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      screenT(ctx);

      if (preview) return;
      if (this.debug) drawDebug(ctx, g, ox, oy);
      hudT(ctx);
      drawHud(ctx, g, aim, ox, oy, opts);
    };

    // a piece of wall: the front face (towards the camera) and the top, then its darkness
    function drawWallChunk(ctx, x0, yT, yB, w, H, dim) {
      ctx.fillStyle = COL.wallFace;
      ctx.fillRect(x0, yB - H, w, H);
      if (H > 20) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.13)';
        for (let y = yB - H + 12; y < yB - 4; y += 12) ctx.fillRect(x0, y, w, 1);
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fillRect(x0, yB - 2, w, 2);
      ctx.fillStyle = COL.wallTop;
      ctx.fillRect(x0, yT - H, w, yB - yT);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.fillRect(x0, yB - H, w, 1);
      if (dim > 0.01) {
        ctx.fillStyle = 'rgba(6, 7, 6, ' + dim + ')';
        ctx.fillRect(x0, yT - H, w, yB - yT + H);
      }
    }
    // cars, crates and barricades: the old top-down picture becomes the lid, a darker side below it
    function drawCover(ctx, o, dim) {
      const z = HGT[o.kind] || 14;
      const x0 = o.x - OX, yT = syOf(o.y), yB = syOf(o.y + o.h);
      groundT(ctx);
      ctx.save();
      ctx.translate(0, -z * P / KY);
      if (o.kind === 'car') drawCar(ctx, o);
      else if (o.kind === 'crate') drawCrate(ctx, o);
      else drawBarricade(ctx, o);
      ctx.restore();
      screenT(ctx);
      if (o.kind === 'car') {
        ctx.fillStyle = shade(CAR_COLS[(hash(o.x, o.y) * CAR_COLS.length) | 0], -0.45);
        roundRect(ctx, x0 + 1, yB - z, o.w - 2, z, 5);
        ctx.fill();
        ctx.fillStyle = '#151612';
        ctx.fillRect(x0 + 5, yB - 7, 9, 7);
        ctx.fillRect(x0 + o.w - 14, yB - 7, 9, 7);
      } else {
        ctx.fillStyle = o.kind === 'crate' ? shade(COL.crate, -0.4) : '#4b4943';
        ctx.fillRect(x0, yB - z, o.w, z);
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(x0 + 1, yB - z, o.w - 2, 1);
      if (dim > 0.01) {
        ctx.fillStyle = 'rgba(6, 7, 6, ' + dim + ')';
        ctx.fillRect(x0, yT - z, o.w, yB - yT + z);
      }
    }
    // loot boxes stand a little; bags lie flat
    function drawContainerStanding(ctx, c, t) {
      const z = c.kind === 'crate' ? HGT.loot : 2;
      groundT(ctx);
      ctx.save();
      ctx.translate(0, -z * P / KY);
      drawContainer(ctx, c, t);
      ctx.restore();
      if (c.kind !== 'crate') return;
      const empty = c.searched && !c.items.length;
      const base = empty ? COL.searched : c.label === 'Qutu' ? COL.loot : COL.lootRich;
      screenT(ctx);
      ctx.fillStyle = shade(base, -0.45);
      ctx.fillRect(c.x - OX, syOf(c.y + c.h) - z, c.w, z);
      groundT(ctx);
    }

    // ---------- world props ----------
    function drawHive(ctx, h) {
      const r = seeded((h.x * 31 + h.y * 17) | 0);
      const rot = r() * Math.PI;
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(rot);
      // slime around the hole
      ctx.fillStyle = 'rgba(74, 47, 74, 0.55)';
      for (let i = 0; i < 4; i++) {
        const a = r() * Math.PI * 2, d = 26 + r() * 14;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d * 0.75, 6 + r() * 7, 4 + r() * 4, a, 0, Math.PI * 2);
        ctx.fill();
      }
      // lumpy rim
      ctx.fillStyle = '#3b2438';
      ctx.beginPath();
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2, rr = 1 + (r() - 0.5) * 0.35;
        ctx.lineTo(Math.cos(a) * 31 * rr, Math.sin(a) * 23 * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5c3a58';
      ctx.lineWidth = 2;
      ctx.stroke();
      // the hole
      const hg = ctx.createRadialGradient(2, 2, 2, 0, 0, 22);
      hg.addColorStop(0, '#020102');
      hg.addColorStop(0.7, '#120a12');
      hg.addColorStop(1, '#2a1828');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawContainer(ctx, c, t) {
      const empty = c.searched && !c.items.length;
      const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
      if (c.kind === 'crate') {
        const base = empty ? COL.searched : c.label === 'Qutu' ? COL.loot : COL.lootRich;
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(c.x + 3, c.y + 4, c.w, c.h);
        ctx.fillStyle = shade(base, -0.25);
        ctx.fillRect(c.x, c.y, c.w, c.h);
        ctx.fillStyle = base;
        ctx.fillRect(c.x + 1, c.y + 1, c.w - 2, c.h * 0.42);
        if (empty) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(c.x + 3, c.y + c.h * 0.48, c.w - 6, c.h * 0.42);
        } else {
          ctx.fillStyle = shade(base, -0.1);
          ctx.fillRect(c.x + 1, c.y + c.h * 0.48, c.w - 2, c.h * 0.5);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(c.x, c.y + c.h * 0.42, c.w, 2);
        ctx.fillStyle = '#2e2a22';
        for (const [kx, ky] of [[0, 0], [c.w - 4, 0], [0, c.h - 4], [c.w - 4, c.h - 4]]) ctx.fillRect(c.x + kx, c.y + ky, 4, 4);
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.fillRect(c.x + 4, c.y + 1, c.w - 8, 1);
        if (!empty) {
          ctx.fillStyle = '#2e2a22';
          ctx.fillRect(cx - 4, c.y + c.h * 0.42 - 1, 8, 4);
          if (c.label !== 'Qutu') {
            ctx.globalCompositeOperation = 'lighter';
            glow(ctx, cx, cy, 26, 'rgba(231, 210, 122, ' + (0.06 + 0.05 * Math.sin(t * 2.4 + c.x)) + ')');
            ctx.globalCompositeOperation = 'source-over';
          }
        }
      } else {
        const col = empty ? COL.searched : COL[c.kind] || COL.bag;
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath();
        ctx.ellipse(cx + 3, cy + 4, c.w / 2, c.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = shade(col, -0.2);
        ctx.beginPath();
        ctx.ellipse(cx, cy, c.w / 2, c.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(cx - 1, cy - 2, c.w / 2 - 3, c.h / 2 - 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - c.w / 2 + 4, cy);
        ctx.lineTo(cx + c.w / 2 - 4, cy);
        ctx.stroke();
        if (c.kind === 'playerBag' && !empty) {
          ctx.strokeStyle = COL.player;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 18 + 4 * Math.sin(t * 5), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    const CAR_COLS = ['#6b4a3a', '#4c5a63', '#5d5f57', '#6a6450', '#3f4a3f'];
    function drawCar(ctx, o) {
      const hv = hash(o.x, o.y);
      const body = CAR_COLS[(hv * CAR_COLS.length) | 0];
      const horiz = o.w > o.h;
      ctx.save();
      ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
      if (!horiz) ctx.rotate(Math.PI / 2);
      if (hv > 0.5) ctx.rotate(Math.PI);
      const L = Math.max(o.w, o.h), W = Math.min(o.w, o.h);
      ctx.fillStyle = shade(body, -0.35);
      roundRect(ctx, -L / 2, -W / 2, L, W, 9);
      ctx.fill();
      ctx.fillStyle = body;
      roundRect(ctx, -L / 2 + 2, -W / 2 + 2, L - 4, W - 5, 8);
      ctx.fill();
      // windows and roof (front is +x)
      ctx.fillStyle = '#263034';
      ctx.beginPath();
      ctx.moveTo(L * 0.2, -W / 2 + 6);
      ctx.lineTo(L * 0.3, -W / 2 + 4);
      ctx.lineTo(L * 0.3, W / 2 - 4);
      ctx.lineTo(L * 0.2, W / 2 - 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-L * 0.36, -W / 2 + 6, L * 0.08, W - 12);
      ctx.fillStyle = shade(body, -0.15);
      ctx.fillRect(-L * 0.28, -W / 2 + 5, L * 0.48, W - 10);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(-L * 0.28, -W / 2 + 5, L * 0.48, 2);
      // lights, rust
      ctx.fillStyle = 'rgba(210, 200, 160, 0.55)';
      ctx.fillRect(L / 2 - 4, -W / 2 + 4, 3, 6);
      ctx.fillRect(L / 2 - 4, W / 2 - 10, 3, 6);
      ctx.fillStyle = 'rgba(150, 50, 40, 0.6)';
      ctx.fillRect(-L / 2 + 1, -W / 2 + 4, 3, 5);
      ctx.fillRect(-L / 2 + 1, W / 2 - 9, 3, 5);
      ctx.fillStyle = 'rgba(90, 50, 25, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-L * 0.38 + hv * 20, W * 0.2, 6, 4, hv * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function drawCrate(ctx, o) {
      ctx.fillStyle = shade(COL.crate, -0.3);
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = COL.crate;
      ctx.fillRect(o.x + 2, o.y + 2, o.w - 4, o.h - 4);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = o.y + 10; k < o.y + o.h - 4; k += 9) {
        ctx.moveTo(o.x + 2, k + 0.5);
        ctx.lineTo(o.x + o.w - 2, k + 0.5);
      }
      ctx.stroke();
      ctx.strokeStyle = shade(COL.crate, -0.4);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(o.x + 3, o.y + 3);
      ctx.lineTo(o.x + o.w - 3, o.y + o.h - 3);
      ctx.stroke();
      ctx.strokeRect(o.x + 2.5, o.y + 2.5, o.w - 5, o.h - 5);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(o.x + 2, o.y + 2, o.w - 4, 1.5);
    }
    function drawBarricade(ctx, o) {
      ctx.fillStyle = '#5d5b53';
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = '#8b8880';
      ctx.fillRect(o.x + 1, o.y + 1, o.w - 2, o.h - 3);
      // hazard stripes on the top face
      ctx.save();
      ctx.beginPath();
      const horiz = o.w > o.h;
      const band = horiz ? { x: o.x + 3, y: o.y + o.h * 0.3, w: o.w - 6, h: o.h * 0.4 } : { x: o.x + o.w * 0.3, y: o.y + 3, w: o.w * 0.4, h: o.h - 6 };
      ctx.rect(band.x, band.y, band.w, band.h);
      ctx.clip();
      ctx.fillStyle = '#b89a3a';
      ctx.fillRect(band.x, band.y, band.w, band.h);
      ctx.strokeStyle = '#2a2a24';
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let k = -20; k < Math.max(o.w, o.h) + 20; k += 14) {
        if (horiz) {
          ctx.moveTo(o.x + k, o.y + o.h);
          ctx.lineTo(o.x + k + o.h, o.y);
        } else {
          ctx.moveTo(o.x, o.y + k);
          ctx.lineTo(o.x + o.w, o.y + k + o.w);
        }
      }
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(o.x + 1, o.y + 1, o.w - 2, 1.5);
    }

    // ---------- people (v0.3: standing figures seen from above at an angle) ----------
    // Feet on the ground point, head about 42 px up. Facing comes from the aim (player) or the
    // direction of travel (rivals): away from the camera you see the backpack, towards it the visor.
    function drawFigure(ctx, e, color, hostile, t, mv) {
      const sx = e.x - OX, sy = syOf(e.y);
      const a = e.kind === 'player' ? e.aim : e.face;
      const fx = Math.cos(a), fy = Math.sin(a);
      const back = fy < -0.4;
      const side = Math.abs(fx) > 0.55 ? Math.sign(fx) : 0;
      const suit = e.hitT > 0 ? '#ffffff' : color;
      const gear = shade(color, -0.55), mid = shade(color, -0.25);
      const rifle = e.kind === 'rival' || e.weaponKey === 'rifle';
      // ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath();
      ctx.ellipse(sx + 2, sy, 11, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // v0.4: heights follow the camera angle; the gun's direction on the ground does not
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, HK);
      ctx.translate(-sx, -sy);
      const GY = TILT / HK;
      // legs with a small walk cycle while moving
      const sw = Math.sin(t * 13 + (e.id || 0) * 1.7) * 3.2 * mv;
      const l1 = Math.max(0, sw), l2 = Math.max(0, -sw);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'; // outline, so the legs read on dark ground
      ctx.fillRect(sx - 6 + side, sy - 15, 6, 16 - l1);
      ctx.fillRect(sx + side, sy - 15, 6, 16 - l2);
      ctx.fillStyle = shade(color, -0.38);
      ctx.fillRect(sx - 5 + side, sy - 15, 4, 15 - l1);
      ctx.fillRect(sx + 1 + side, sy - 15, 4, 15 - l2);
      ctx.fillStyle = '#1a1b17';
      ctx.fillRect(sx - 5.5 + side, sy - 3 - l1, 5, 3);
      ctx.fillRect(sx + 0.5 + side, sy - 3 - l2, 5, 3);
      // the gun goes from the right hand towards the aim, foreshortened like the ground
      const gl = rifle ? 19 : 12;
      // facing away, the gun is held at the right shoulder so it still shows past the body
      const hx = sx + (back ? 8 : side ? side * 2 : 4), hy = sy - (back ? 27 : 23);
      const gx = hx + fx * gl, gy = hy + fy * GY * gl;
      const ext = e.suppressed ? 8 : 0;
      const tip = { x: gx + fx * ext, y: gy + fy * GY * ext };
      const gun = () => {
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#141510';
        ctx.lineWidth = rifle ? 4 : 3.2;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(gx, gy);
        ctx.stroke();
        if (ext) {
          ctx.strokeStyle = '#2b2c26';
          ctx.lineWidth = rifle ? 5 : 4.4;
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(tip.x, tip.y);
          ctx.stroke();
        }
        ctx.strokeStyle = mid;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(sx + (side ? side : 5), sy - 28);
        ctx.lineTo(hx + fx * 4, hy + fy * GY * 4);
        ctx.stroke();
        ctx.lineCap = 'butt';
      };
      if (!back) {
        // backpack peeks out behind the shoulders
        ctx.fillStyle = gear;
        roundRect(ctx, sx - 8 - side * 3, sy - 32, 16, 15, 3);
        ctx.fill();
      } else gun();
      // torso, vest, belt
      ctx.fillStyle = suit;
      roundRect(ctx, sx - 7, sy - 31, 14, 17, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      if (e.kind === 'player' && e.armor) {
        ctx.fillStyle = '#7f877f';
        roundRect(ctx, sx - 5.5, sy - 29, 11, 10, 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fillRect(sx - 7, sy - 17, 14, 2);
      if (back) {
        ctx.fillStyle = gear;
        roundRect(ctx, sx - 6, sy - 30, 12, 14, 3);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(sx - 5, sy - 29, 10, 1.5);
      }
      // head: helmet, a highlight, the visor when facing the camera or sideways
      ctx.fillStyle = mid;
      ctx.beginPath();
      ctx.arc(sx + side * 0.5, sy - 36, 5.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      ctx.arc(sx - 1.5 + side * 0.5, sy - 38, 2.2, 0, Math.PI * 2);
      ctx.fill();
      if (!back) {
        ctx.fillStyle = '#1c2320';
        ctx.fillRect(sx - 3.5 + side * 2, sy - 37, side ? 4.5 : 7, 2.8);
        gun();
      }
      // muzzle flash
      if (e.flash > 0) {
        const big = !e.suppressed;
        const px = -fy * GY, py = fx; // across the barrel, on screen
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, tip.x + fx * 4, tip.y + fy * GY * 4, big ? 20 : 9, big ? 'rgba(255, 220, 150, 0.95)' : 'rgba(255, 220, 160, 0.5)');
        if (big) {
          ctx.fillStyle = 'rgba(255, 240, 200, 0.9)';
          ctx.beginPath();
          ctx.moveTo(tip.x + px * 4, tip.y + py * 4);
          ctx.lineTo(tip.x + fx * 16, tip.y + fy * GY * 16);
          ctx.lineTo(tip.x - px * 4, tip.y - py * 4);
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.restore();
      if (e.kind === 'rival') {
        ctx.fillStyle = hostile ? COL.danger : COL.warn;
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText((hostile ? 'Düşmən ' : 'Rəqib ') + e.squad.name, sx, sy - 54 * HK);
        bar(ctx, sx - 14, sy - 50 * HK, 28, 3, e.hp / e.maxHp, COL.rival);
      }
    }

    // ---------- creatures ----------
    // v0.4: aliens stand on legs (Nexorat hangs on tendrils) in the angled view, drawn in view units like
    // people. A point on an alien is (u along its facing, v to its side, z up, in world units).
    function drawAlien(ctx, a, t, mv) {
      ctx.save();
      screenT(ctx);
      const face = a.face || 0, fx = Math.cos(face), fy = Math.sin(face);
      const base = COL[a.kind], hit = a.hitT > 0, col = hit ? '#ffffff' : base;
      const r = a.radius, L = C.view.heights[a.kind] || 6; // L: body centre height
      const sx = a.x - OX, sy = syOf(a.y);
      const ph = t * (a.kind === 'brute' ? 7 : a.kind === 'stalker' ? 13 : 22) + a.id * 1.7;
      const PX = (u, v) => sx + fx * u - fy * v;
      const PY = (u, v, z) => sy + (fy * u + fx * v) * TILT - z * HK;
      const rot = Math.atan2(fy * TILT, fx), c2 = Math.cos(rot) ** 2, s2 = 1 - c2;
      // an egg-shaped body part: A along the facing, B to the side, H up
      const blob = (u, v, z, A, B, H, fill) => {
        const along = Math.sqrt(A * A * (fx * fx + fy * fy * TILT * TILT) + H * H * HK * HK * fy * fy);
        const across = Math.hypot(B * TILT, H * HK) * c2 + B * s2;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.ellipse(PX(u, v), PY(u, v, z), Math.max(along, 0.5), Math.max(across, 0.5), rot, 0, Math.PI * 2);
        ctx.fill();
      };
      const body = (u, v, z, A, B, H, c) => {
        blob(u, v, z - H * 0.18, A, B, H, hit ? col : shade(c, -0.32));
        blob(u, v, z, A * 0.96, B * 0.94, H * 0.9, hit ? col : c);
        blob(u - A * 0.1, v, z + H * 0.38, A * 0.62, B * 0.55, H * 0.45, hit ? col : shade(c, 0.16));
      };
      const dot = (u, v, z, s, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(PX(u, v) - s / 2, PY(u, v, z) - s / 2, s, s);
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, PX(u, v), PY(u, v, z), s * 3 + 3, c.replace('rgb', 'rgba').replace(')', ',0.3)'));
        ctx.globalCompositeOperation = 'source-over';
      };
      // legs go from a hip on the body to a foot on the ground, with a raised knee; the far ones are drawn first
      const legsBack = [], legsFront = [];
      const leg = (hu, hv, hz, fu, fv, knee, w, phase, stride, kneeFwd) => {
        const s = Math.sin(ph + phase) * stride, up = Math.max(0, Math.cos(ph + phase)) * stride * 0.6;
        const L2 = { hu, hv, hz, fu: fu + s, fv, fz: up, ku: (hu + fu + s) / 2 + (kneeFwd || 0), kv: hv + (fv - hv) * 0.62, kz: Math.max(hz, up) + knee, w };
        (PY(L2.fu, fv, 0) < sy ? legsBack : legsFront).push(L2);
      };
      const drawLegs = (list, c) => {
        ctx.strokeStyle = c;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const q of list) {
          ctx.lineWidth = q.w;
          ctx.beginPath();
          ctx.moveTo(PX(q.hu, q.hv), PY(q.hu, q.hv, q.hz));
          ctx.lineTo(PX(q.ku, q.kv), PY(q.ku, q.kv, q.kz));
          ctx.lineTo(PX(q.fu, q.fv), PY(q.fu, q.fv, q.fz));
          ctx.stroke();
        }
      };
      const legCol = hit ? col : shade(base, -0.5);
      const amp = 0.06 + 0.94 * mv;
      // facing away from the camera: the head is behind the body and its eyes are hidden
      const away = fy < -0.25;
      // the shadow stays on the ground
      ctx.fillStyle = a.kind === 'caller' ? 'rgba(0,0,0,0.26)' : 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(sx + 2, sy + 1, r * 1.3, r * 1.3 * TILT, 0, 0, Math.PI * 2);
      ctx.fill();

      if (a.kind === 'swarmling') {
        // six legs in a tripod gait
        for (let i = 0; i < 3; i++)
          for (const sd of [-1, 1]) {
            const hu = (i - 1) * 0.42 * r;
            leg(hu, sd * 0.45 * r, L, hu * 1.7, sd * 1.55 * r, r * 0.55, 1.4, (i % 2 === 0) === sd < 0 ? 0 : Math.PI, r * 0.45 * amp);
          }
        drawLegs(legsBack, legCol);
        const head = () => {
          body(0.85 * r, 0, L + 0.1 * r, 0.45 * r, 0.42 * r, 0.4 * r, shade(base, -0.25));
          ctx.strokeStyle = legCol;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (const sd of [-1, 1]) {
            ctx.moveTo(PX(1.15 * r, sd * 0.15 * r), PY(1.15 * r, sd * 0.15 * r, L + 0.3 * r));
            ctx.lineTo(PX(1.8 * r, sd * 0.45 * r), PY(1.8 * r, sd * 0.45 * r, L + 0.9 * r + Math.sin(ph * 1.3 + sd) * 1.2));
          }
          ctx.stroke();
          if (away) return;
          dot(1.2 * r, -0.2 * r, L + 0.2 * r, 2, 'rgb(232,255,154)');
          dot(1.2 * r, 0.2 * r, L + 0.2 * r, 2, 'rgb(232,255,154)');
        };
        if (away) head();
        body(-0.2 * r, 0, L, 0.95 * r, 0.72 * r, 0.6 * r, base);
        if (!away) head();
        drawLegs(legsFront, legCol);
      } else if (a.kind === 'stalker') {
        // four long legs with high knees, a whip tail
        for (const hu of [-0.6, 0.6])
          for (const sd of [-1, 1]) leg(hu * r, sd * 0.35 * r, L, hu * 1.6 * r, sd * 1.15 * r, r * 0.7, 2.2, (hu > 0) === sd > 0 ? 0 : Math.PI, r * 0.55 * amp);
        drawLegs(legsBack, legCol);
        const tail = () => {
          ctx.strokeStyle = hit ? col : shade(base, -0.25);
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          const sw = Math.sin(ph * 0.5) * r * 0.5, sw2 = Math.sin(ph * 0.5 + 1) * r * 0.7;
          ctx.beginPath();
          ctx.moveTo(PX(-1.2 * r, 0), PY(-1.2 * r, 0, L));
          ctx.quadraticCurveTo(PX(-1.9 * r, sw), PY(-1.9 * r, sw, L + 0.5 * r), PX(-2.6 * r, sw2), PY(-2.6 * r, sw2, L + 0.2 * r));
          ctx.stroke();
        };
        const head = () => {
          body(1.55 * r, 0, L + 0.15 * r, 0.55 * r, 0.32 * r, 0.3 * r, shade(base, -0.12));
          if (away) return;
          dot(1.75 * r, -0.16 * r, L + 0.3 * r, 3, 'rgb(214,239,176)');
          dot(1.75 * r, 0.16 * r, L + 0.3 * r, 3, 'rgb(214,239,176)');
        };
        if (fy >= 0) tail();
        if (away) head();
        body(0, 0, L, 1.45 * r, 0.55 * r, 0.5 * r, base);
        for (let k = -1; k <= 1; k++) blob(k * 0.5 * r - 0.1 * r, 0, L + 0.42 * r, 0.22 * r, 0.3 * r, 0.12 * r, hit ? col : shade(base, -0.28));
        if (!away) head();
        if (fy < 0) tail();
        drawLegs(legsFront, legCol);
      } else if (a.kind === 'brute') {
        // a hunched giant on two thick legs, claws forward
        const lunge = a.lunge > 0 ? 5 : 0, sw = Math.sin(ph) * 3 * (0.3 + mv);
        for (const sd of [-1, 1]) leg(-0.1 * r, sd * 0.5 * r, L - 0.45 * r, -0.05 * r, sd * 0.62 * r, 0.05 * r, 7, sd < 0 ? 0 : Math.PI, r * 0.3 * amp, 0.35 * r);
        drawLegs(legsBack, legCol);
        const arm = (sd) => {
          const cu = r + lunge + (sd < 0 ? sw : -sw), cv = sd * 0.78 * r, cz = L - 0.45 * r;
          ctx.strokeStyle = hit ? col : shade(base, -0.3);
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(PX(0.2 * r, sd * 0.85 * r), PY(0.2 * r, sd * 0.85 * r, L + 0.3 * r));
          ctx.lineTo(PX(0.65 * r + lunge / 2, sd * 0.95 * r), PY(0.65 * r, sd * 0.95 * r, L - 0.1 * r));
          ctx.lineTo(PX(cu, cv), PY(cu, cv, cz));
          ctx.stroke();
          ctx.strokeStyle = '#e6dcc0';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let k = -1; k <= 1; k++) {
            ctx.moveTo(PX(cu, cv + k * 3), PY(cu, cv + k * 3, cz));
            ctx.lineTo(PX(cu + 7, cv + k * 4), PY(cu + 7, cv + k * 4, cz - 3));
          }
          ctx.stroke();
        };
        // the arm on the far side goes behind the body
        const farSide = PY(0, -1, 0) < PY(0, 1, 0) ? -1 : 1;
        const head = () => {
          body(0.6 * r + lunge, 0, L + 0.4 * r, 0.3 * r, 0.32 * r, 0.26 * r, shade(base, -0.1));
          if (away) return;
          dot(0.85 * r + lunge, -0.13 * r, L + 0.45 * r, 3, 'rgb(255,176,112)');
          dot(0.85 * r + lunge, 0.13 * r, L + 0.45 * r, 3, 'rgb(255,176,112)');
        };
        arm(farSide);
        if (away) head();
        body(lunge * 0.5, 0, L, 0.8 * r, 0.85 * r, 0.62 * r, base);
        for (let k = 0; k < 3; k++) blob(-0.35 * r + k * 0.3 * r, 0, L + 0.52 * r, 0.16 * r, 0.6 * r, 0.12 * r, hit ? col : shade(base, -0.28));
        if (!away) head();
        arm(-farSide);
        drawLegs(legsFront, legCol);
        bar(ctx, sx - 24, sy - (L + r) * HK - 12, 48, 4, a.hp / a.maxHp, COL.brute);
      } else if (a.kind === 'caller') {
        // Nexorat floats; its tendrils reach down to the ground, its call pulses along the ground
        const pulse = a.alert ? 4 * Math.sin(t * 8) : 1.5 * Math.sin(t * 2);
        ctx.strokeStyle = 'rgba(160,122,224,' + (a.alert ? 0.75 : 0.45) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(sx, sy, r + 10 + pulse, (r + 10 + pulse) * TILT, 0, 0, Math.PI * 2);
        ctx.stroke();
        const tendril = (i) => {
          const ang = (i / 7) * Math.PI * 2 + Math.sin(t * 0.7 + i) * 0.2, wv = Math.sin(t * 3 + i * 1.3) * 4;
          const ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(ang + 0.25), st = Math.sin(ang + 0.25);
          ctx.moveTo(sx + ca * r * 0.6, sy + sa * r * 0.6 * TILT - (L - r * 0.5) * HK);
          ctx.quadraticCurveTo(sx + ca * r * 1.5 - sa * wv, sy + (sa * r * 1.5 + ca * wv) * TILT - L * 0.45 * HK, sx + ct * r * 2, sy + st * r * 2 * TILT);
        };
        ctx.strokeStyle = hit ? col : shade(base, -0.35);
        ctx.lineCap = 'round';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 7; i++) if (Math.sin((i / 7) * Math.PI * 2) < 0) tendril(i);
        ctx.stroke();
        const oy = sy - L * HK;
        const sg = ctx.createRadialGradient(sx - r * 0.3, oy - r * 0.35, 1, sx, oy, r + 1);
        sg.addColorStop(0, hit ? '#ffffff' : '#d8c2ff');
        sg.addColorStop(0.55, col);
        sg.addColorStop(1, '#4b2f7a');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, oy, r + pulse * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2a1840';
        ctx.beginPath();
        ctx.ellipse(sx, oy + r * 0.12, r * 0.42, r * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hit ? col : shade(base, -0.35);
        ctx.beginPath();
        for (let i = 0; i < 7; i++) if (Math.sin((i / 7) * Math.PI * 2) >= 0) tendril(i);
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, sx, oy, r * 2.4, 'rgba(160,122,224,' + (a.alert ? 0.28 : 0.12) + ')');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = COL.caller;
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText('Nexorat', sx, sy - (L + r) * HK - 12);
      }
      ctx.lineCap = 'butt';
      ctx.restore();
    }

    function drawDebug(ctx, g, ox, oy) {
      ctx.save();
      groundT(ctx);
      ctx.font = '12px monospace';
      ctx.textAlign = 'left';
      for (const a of g.aliens) {
        if (!a.alive) continue;
        if (a.path && a.path.length) {
          ctx.strokeStyle = 'rgba(160,122,224,0.4)';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          for (const w of a.path) ctx.lineTo(w.x, w.y);
          ctx.stroke();
        }
        if (a.kind === 'caller') {
          ctx.strokeStyle = 'rgba(160,122,224,0.25)';
          ctx.beginPath();
          ctx.arc(a.x, a.y, 30, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#d8c8ff';
          gText(ctx, (a.alert ? a.stage + ' ' : 'idle ') + a.threat.toFixed(1), a.x + 18, a.y, -4);
        } else {
          ctx.fillStyle = 'rgba(220,220,220,0.7)';
          gText(ctx, a.state, a.x + a.radius + 3, a.y, -3);
        }
      }
      for (const r of g.rivals) {
        if (!r.alive || r.extracted) continue;
        ctx.fillStyle = '#ffb090';
        gText(ctx, r.state + (r.target ? ' > ' + r.target.kind : '') + ' ' + AF.itemsValue(r.items), r.x + 16, r.y, -4);
      }
      ctx.restore();
    }

    // ---------- minimap (v0.2) ----------
    // Only you and the places: no aliens, rivals, callers or loot, so the map never replaces listening (pillar 2).
    const MINI_W = 220;
    let mapCache = null;
    const miniRect = (map) => {
      const h = Math.round((MINI_W * map.h) / map.w);
      return { x: VW - 16 - MINI_W, y: 14, w: MINI_W, h };
    };
    // The static layer (streets, buildings, extraction zones) is drawn once per map size.
    function mapLayer(map, w, h) {
      const cv = document.createElement('canvas');
      const sc = 2;
      cv.width = Math.round(w * sc);
      cv.height = Math.round(h * sc);
      const x = cv.getContext('2d');
      const k = cv.width / map.w;
      x.scale(k, k);
      x.fillStyle = '#1e1f1b';
      x.fillRect(0, 0, map.w, map.h);
      x.fillStyle = '#383933';
      for (const s of map.streets) x.fillRect(s.x, s.y, s.w, s.h);
      x.fillStyle = '#4f483c';
      for (const b of map.buildings) x.fillRect(b.floor.x, b.floor.y, b.floor.w, b.floor.h);
      x.fillStyle = '#a19d8c';
      for (const b of map.buildings) for (const w2 of b.walls) x.fillRect(w2.x, w2.y, Math.max(w2.w, 18), Math.max(w2.h, 18));
      for (const z of map.extracts) {
        x.fillStyle = z.siren ? 'rgba(224, 166, 59, 0.9)' : 'rgba(159, 194, 106, 0.9)';
        x.fillRect(z.x, z.y, z.w, z.h);
      }
      return cv;
    }
    function mapLayers(map) {
      const key = map.w + 'x' + map.h + ':' + map.solids.length;
      if (!mapCache || mapCache.key !== key) {
        const r = miniRect(map);
        mapCache = { key, mini: mapLayer(map, r.w, r.h), big: mapLayer(map, 1000, (1000 * map.h) / map.w) };
      }
      return mapCache;
    }
    // You: an arrow along your aim. After death: your bag.
    function youMarker(ctx, g, x, y, size) {
      const p = g.player;
      ctx.save();
      ctx.translate(x, y);
      if (p.alive) {
        ctx.rotate(p.aim || 0);
        ctx.fillStyle = COL.player;
        ctx.strokeStyle = '#0e0f0c';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.lineTo(-size * 0.7, -size * 0.65);
        ctx.lineTo(-size * 0.35, 0);
        ctx.lineTo(-size * 0.7, size * 0.65);
        ctx.closePath();
        ctx.stroke();
        ctx.fill();
      } else {
        ctx.strokeStyle = COL.player;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    function drawMinimap(ctx, g, ox, oy) {
      const map = g.map, r = miniRect(map), k = r.w / map.w;
      const L = mapLayers(map);
      panel(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 24);
      ctx.drawImage(L.mini, r.x, r.y, r.w, r.h);
      ctx.save();
      ctx.beginPath();
      ctx.rect(r.x, r.y, r.w, r.h);
      ctx.clip();
      ctx.strokeStyle = 'rgba(233, 227, 207, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(r.x + ox * k) + 0.5, Math.round(r.y + oy * k) + 0.5, Math.round(WV * k), Math.round(VHW * k));
      const p = g.player, b = p.alive ? p : g.playerBag || p;
      youMarker(ctx, g, r.x + b.x * k, r.y + b.y * k, 7);
      ctx.restore();
      ctx.font = '500 12px ' + FONT;
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(216,210,189,0.55)';
      ctx.fillText('[Tab] böyük xəritə', r.x, r.y + r.h + 15);
      return r;
    }
    // Hold Tab: the whole map with place names. Still only you and the places.
    function drawBigMap(ctx, g) {
      const map = g.map, L = mapLayers(map);
      const w = Math.min(VW - 120, ((VH - 110) * map.w) / map.h), h = (w * map.h) / map.w;
      const x0 = Math.round((VW - w) / 2), y0 = Math.round((VH - h) / 2) - 8, k = w / map.w;
      ctx.fillStyle = 'rgba(6, 7, 6, 0.82)';
      ctx.fillRect(0, 0, VW, VH);
      ctx.drawImage(L.big, x0, y0, w, h);
      ctx.strokeStyle = 'rgba(216, 210, 189, 0.3)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x0 - 0.5, y0 - 0.5, w + 1, h + 1);
      ctx.textAlign = 'center';
      ctx.font = '600 14px ' + FONT;
      for (const b of map.buildings) {
        const cx = x0 + (b.floor.x + b.floor.w / 2) * k, cy = y0 + (b.floor.y + b.floor.h / 2) * k;
        ctx.fillStyle = 'rgba(14,15,12,0.6)';
        const tw = ctx.measureText(b.name).width;
        ctx.fillRect(cx - tw / 2 - 4, cy - 12, tw + 8, 18);
        ctx.fillStyle = COL.info;
        ctx.fillText(b.name, cx, cy + 2);
      }
      const p = g.player;
      for (const z of map.extracts) {
        // the label sits beside the zone, on the side that faces the middle of the map
        const right = z.x + z.w / 2 < map.w / 2;
        const lx = right ? x0 + (z.x + z.w) * k + 8 : x0 + z.x * k - 8, cy = y0 + (z.y + z.h / 2) * k;
        ctx.textAlign = right ? 'left' : 'right';
        ctx.fillStyle = z.siren ? COL.warn : COL.extract;
        ctx.font = '700 14px ' + FONT;
        ctx.fillText((z.siren ? 'Sirenalı extraction: ' : 'Extraction: ') + z.name, lx, cy - 2);
        if (p.alive) {
          ctx.font = '500 13px ' + FONT;
          ctx.fillText(Math.round(U.dist(p.x, p.y, z.x + z.w / 2, z.y + z.h / 2) / 10) + ' m', lx, cy + 14);
        }
      }
      ctx.textAlign = 'center';
      const b = p.alive ? p : g.playerBag || p;
      youMarker(ctx, g, x0 + b.x * k, y0 + b.y * k, 10);
      ctx.font = '500 13px ' + FONT;
      ctx.fillStyle = 'rgba(216,210,189,0.6)';
      ctx.fillText('Xəritədə yalnız sən və yerlər görünür: yadplanetliləri və rəqibləri səsdən tap.', VW / 2, y0 + h + 22);
    }

    function drawHud(ctx, g, aim, ox, oy, opts) {
      const p = g.player;
      ctx.save();
      ctx.textBaseline = 'alphabetic';

      // damage vignette
      // v0.4: a short note, e.g. the new camera angle
      if (note && performance.now() - note.t < 3000) {
        ctx.font = '600 15px ' + FONT;
        ctx.textAlign = 'center';
        const w = ctx.measureText(note.text).width + 28;
        panel(ctx, VW / 2 - w / 2, 122, w, 30);
        ctx.fillStyle = COL.info;
        ctx.fillText(note.text, VW / 2, 142);
      }
      if (g.fx.flash > 0) {
        const v = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.3, VW / 2, VH / 2, VW * 0.65);
        v.addColorStop(0, 'rgba(160,30,20,0)');
        v.addColorStop(1, 'rgba(160,30,20,' + 0.55 * g.fx.flash + ')');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, VW, VH);
      }

      // edge arrows: extraction zones (green) and the last caller pulse (violet)
      const arrow = (wx, wy, color, label) => {
        const sx = (wx - ox) * ZOOM, sy = syOf(wy) * ZOOM; // HUD units
        if (sx > 0 && sx < VW && sy > 0 && sy < VH) return;
        const cxs = VW / 2, cys = VH / 2, ang = Math.atan2(sy - cys, sx - cxs);
        const kx = (VW / 2 - 40) / Math.abs(Math.cos(ang) || 1e-6), ky = (VH / 2 - 104) / Math.abs(Math.sin(ang) || 1e-6);
        const k = Math.min(kx, ky);
        const ax = cxs + Math.cos(ang) * k;
        let ay = cys + Math.sin(ang) * k;
        const mr = miniRect(g.map);
        if (ax > mr.x - 40 && ay < mr.y + mr.h + 60) ay = mr.y + mr.h + 60;
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(-8, -8);
        ctx.lineTo(-4, 0);
        ctx.lineTo(-8, 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        if (label) {
          ctx.fillStyle = color;
          ctx.font = '600 13px ' + FONT;
          ctx.textAlign = 'center';
          ctx.fillText(label, ax - Math.cos(ang) * 26, ay - Math.sin(ang) * 26 + 4);
        }
      };
      if (p.alive) {
        for (const z of g.map.extracts) {
          const d = Math.round(U.dist(p.x, p.y, z.x + z.w / 2, z.y + z.h / 2) / 10);
          arrow(z.x + z.w / 2, z.y + z.h / 2, z.siren ? COL.warn : COL.extract, d + 'm');
        }
        if (g.lastCall && g.time - g.lastCall.t < 2.5) arrow(g.lastCall.x, g.lastCall.y, COL.caller, 'çağırış');
      }

      // top-left: timer and load
      panel(ctx, 16, 14, 190, 66);
      ctx.fillStyle = g.timeLeft < 90 ? COL.danger : COL.info;
      ctx.font = '700 34px ' + FONT;
      ctx.textAlign = 'left';
      ctx.fillText(U.fmtTime(g.timeLeft), 28, 52);
      ctx.font = '500 13px ' + FONT;
      ctx.fillStyle = 'rgba(216,210,189,0.6)';
      ctx.fillText('Raid vaxtı', 110, 34);
      ctx.fillStyle = COL.loot;
      ctx.font = '600 16px ' + FONT;
      ctx.fillText(g.carriedValue() + ' kr', 110, 54);
      ctx.font = '500 13px ' + FONT;
      ctx.fillStyle = 'rgba(216,210,189,0.6)';
      ctx.fillText(p.items.length + ' əşya', 110, 70);

      // top-center: threat meter
      const ti = g.threatInfo();
      const mw = 360, mx = VW / 2 - mw / 2, my = 14;
      panel(ctx, mx, my, mw, 66);
      ctx.textAlign = 'left';
      ctx.font = '600 13px ' + FONT;
      ctx.fillStyle = 'rgba(216,210,189,0.7)';
      ctx.fillText('Təhlükə', mx + 12, my + 20);
      ctx.textAlign = 'right';
      const stageCol = ti.stage === 'HARD' ? COL.danger : ti.stage === 'NORMAL' ? COL.warn : ti.stage === 'EASY' ? COL.caller : COL.good;
      ctx.fillStyle = stageCol;
      ctx.font = '700 16px ' + FONT;
      ctx.fillText(ti.stage ? ti.stage : 'Sakit', mx + mw - 12, my + 21);
      const bx = mx + 12, by = my + 30, bw = mw - 24, bh = 10;
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = stageCol;
      ctx.fillRect(bx, by, (bw * ti.threat) / 100, bh);
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(bx + (bw * C.threat.normalAt) / 100 - 1, by - 2, 2, bh + 4);
      ctx.fillRect(bx + (bw * C.threat.hardAt) / 100 - 1, by - 2, 2, bh + 4);
      ctx.font = '500 13px ' + FONT;
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(216,210,189,0.6)';
      const callers = ti.alive ? 'Nexorat: ' + ti.alerted + '/' + ti.alive + ' həyəcanda' + (ti.far ? ' (' + ti.far + ' uzaqda)' : '') : 'Nexorat qalmadı';
      ctx.fillText(callers, bx, my + 58);
      if (ti.stage) {
        ctx.textAlign = 'right';
        ctx.fillText('növbəti dalğa: ' + Math.ceil(ti.callIn) + ' san', bx + bw, my + 58);
      }

      // top-right: minimap, then messages under it
      const mini = drawMinimap(ctx, g, ox, oy);
      ctx.textAlign = 'right';
      let yy = mini.y + mini.h + 50;
      for (let i = g.messages.length - 1; i >= 0; i--) {
        const m = g.messages[i];
        const a = Math.min(1, (m.life - m.t) / 0.8);
        ctx.globalAlpha = Math.max(0, a);
        ctx.font = '600 16px ' + FONT;
        const w = ctx.measureText(m.text).width;
        ctx.fillStyle = 'rgba(14,15,12,0.75)';
        ctx.fillRect(VW - 24 - w - 12, yy - 16, w + 20, 23);
        ctx.fillStyle = COL[m.tone] || COL.info;
        ctx.fillText(m.text, VW - 26, yy);
        yy += 28;
      }
      ctx.globalAlpha = 1;

      if (p.alive) {
        // bottom-left: health
        panel(ctx, 16, VH - 78, 260, 62);
        ctx.textAlign = 'left';
        ctx.font = '600 13px ' + FONT;
        ctx.fillStyle = 'rgba(216,210,189,0.7)';
        ctx.fillText('Sağlamlıq', 28, VH - 56);
        ctx.font = '700 22px ' + FONT;
        ctx.fillStyle = p.hp < 35 ? COL.danger : COL.info;
        ctx.textAlign = 'right';
        ctx.fillText(Math.ceil(p.hp), 264, VH - 54);
        bar(ctx, 28, VH - 46, 236, 8, p.hp / p.maxHp, p.hp < 35 ? COL.danger : COL.good);
        ctx.textAlign = 'left';
        ctx.font = '500 13px ' + FONT;
        ctx.fillStyle = 'rgba(216,210,189,0.75)';
        ctx.fillText('[H] Aptek: ' + p.medkits + (p.armor ? '   ·   Zireh: -' + Math.round(C.player.armorReduction * 100) + '% zərər' : ''), 28, VH - 24);

        // bottom-right: weapon
        panel(ctx, VW - 236, VH - 78, 220, 62);
        ctx.textAlign = 'left';
        ctx.font = '600 13px ' + FONT;
        ctx.fillStyle = 'rgba(216,210,189,0.7)';
        ctx.fillText(p.weapon.name + (p.suppressed ? ' · susdurucu' : p.weapon.auto ? ' · avtomatik' : ''), VW - 224, VH - 56);
        ctx.font = '700 28px ' + FONT;
        ctx.fillStyle = p.ammo === 0 ? COL.danger : COL.info;
        ctx.fillText(String(p.ammo), VW - 224, VH - 26);
        const aw = ctx.measureText(String(p.ammo)).width;
        ctx.font = '500 16px ' + FONT;
        ctx.fillStyle = 'rgba(216,210,189,0.6)';
        ctx.fillText('/ ' + p.reserve, VW - 224 + aw + 6, VH - 27);
        if (p.reloadT > 0) {
          ctx.fillStyle = COL.warn;
          ctx.textAlign = 'right';
          ctx.font = '600 14px ' + FONT;
          ctx.fillText('Doldurulur', VW - 28, VH - 28);
          bar(ctx, VW - 224, VH - 20, 196, 4, 1 - p.reloadT / p.weapon.reload, COL.warn);
        }

        // bottom-center: noise meter
        const nw = 300, nx = VW / 2 - nw / 2, ny = VH - 60;
        panel(ctx, nx, ny, nw, 44);
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(216,210,189,0.7)';
        ctx.fillText('Səs', nx + 12, ny + 18);
        const modeName = { sneak: 'Ehtiyatlı [C]', walk: 'Addım', sprint: 'Qaçış [Shift]' }[p.mode];
        ctx.textAlign = 'right';
        ctx.fillStyle = p.mode === 'sprint' ? COL.warn : p.mode === 'sneak' ? COL.good : COL.info;
        ctx.fillText(modeName, nx + nw - 12, ny + 18);
        const lvl = Math.min(1, p.noiseLevel / 820);
        bar(ctx, nx + 12, ny + 26, nw - 24, 8, lvl, lvl > 0.6 ? COL.danger : lvl > 0.25 ? COL.warn : COL.info);

        // prompts and progress near the player
        const px = (p.x - ox) * ZOOM, py = syOf(p.y) * ZOOM - 12; // a little above the feet, so the text sits below them
        const progress = (label, k, col) => {
          ctx.font = '600 15px ' + FONT;
          ctx.textAlign = 'center';
          ctx.fillStyle = col;
          ctx.fillText(label, px, py + 44);
          bar(ctx, px - 50, py + 51, 100, 6, k, col);
        };
        if (p.search) progress('Axtarılır...', p.search.t / C.player.searchTime, COL.loot);
        else if (p.healT > 0) progress('Müalicə', 1 - p.healT / C.player.healTime, COL.good);
        else if (p.extractZone) {
          const need = p.extractZone.siren ? C.sirenExit.time : C.player.extractTime;
          progress((p.extractZone.siren ? 'Sirena · extraction: ' : 'Extraction: ') + Math.ceil(need - p.extractT) + ' san', p.extractT / need, p.extractZone.siren ? COL.warn : COL.extract);
        }
        else if (g.prompt) {
          ctx.font = '600 15px ' + FONT;
          ctx.textAlign = 'center';
          ctx.fillStyle = COL.loot;
          ctx.fillText(g.prompt.text, px, py + 44);
        }

        // crosshair
        if (opts.crosshair !== false) {
          const sx = (aim.x - ox) * ZOOM, sy = syOf(aim.y) * ZOOM;
          // D-46: the creature the shot will go to gets corner marks
          const q = opts.target && picks.find((q) => q.e === opts.target);
          if (q) {
            const w = (q.rx + 5) * ZOOM, h = (q.ry + 5) * ZOOM, L = 5, qx = q.x * ZOOM, qy = q.y * ZOOM;
            ctx.strokeStyle = 'rgba(240, 235, 215, 0.75)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (const [cx, cy, ux, uy] of [[-1, -1, 1, 1], [1, -1, -1, 1], [-1, 1, 1, -1], [1, 1, -1, -1]]) {
              const x0 = qx + cx * w, y0 = qy + cy * h;
              ctx.moveTo(x0 + ux * L, y0);
              ctx.lineTo(x0, y0);
              ctx.lineTo(x0, y0 + uy * L);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = g.fx.hit > 0 ? COL.danger : 'rgba(240,235,215,0.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          const gap = 5 + (p.moving ? 4 : 0);
          ctx.moveTo(sx - gap - 7, sy);
          ctx.lineTo(sx - gap, sy);
          ctx.moveTo(sx + gap, sy);
          ctx.lineTo(sx + gap + 7, sy);
          ctx.moveTo(sx, sy - gap - 7);
          ctx.lineTo(sx, sy - gap);
          ctx.moveTo(sx, sy + gap);
          ctx.lineTo(sx, sy + gap + 7);
          ctx.stroke();
          if (g.fx.hit > 0) {
            ctx.beginPath();
            ctx.moveTo(sx - 9, sy - 9);
            ctx.lineTo(sx - 4, sy - 4);
            ctx.moveTo(sx + 9, sy - 9);
            ctx.lineTo(sx + 4, sy - 4);
            ctx.moveTo(sx - 9, sy + 9);
            ctx.lineTo(sx - 4, sy + 4);
            ctx.moveTo(sx + 9, sy + 9);
            ctx.lineTo(sx + 4, sy + 4);
            ctx.stroke();
          }
        }
      } else if (g.phase === 'ff') {
        ctx.fillStyle = 'rgba(10,10,9,0.7)';
        ctx.fillRect(0, VH - 120, VW, 84);
        ctx.textAlign = 'center';
        ctx.fillStyle = COL.danger;
        ctx.font = '700 30px ' + FONT;
        ctx.fillText('Öldün', VW / 2, VH - 82);
        ctx.fillStyle = COL.info;
        ctx.font = '500 16px ' + FONT;
        const left = g.rivals.filter((r) => r.alive && !r.extracted).length + g.squads.filter((sq) => !sq.entered).length * AF.CONFIG.rivals.perSquad;
        ctx.fillText('Raid sürətli davam edir: rəqiblər (' + left + ' nəfər) çantanı götürüb çıxa bilərmi? Sığorta bundan asılıdır.', VW / 2, VH - 54);
      }
      if (opts.bigMap) drawBigMap(ctx, g);

      ctx.restore();
    }

    function panel(ctx, x, y, w, h) {
      ctx.fillStyle = 'rgba(14, 15, 12, 0.72)';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(216, 210, 189, 0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    }
    function bar(ctx, x, y, w, h, k, col) {
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = col;
      ctx.fillRect(x, y, w * U.clamp(k, 0, 1), h);
    }
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  };
})();
