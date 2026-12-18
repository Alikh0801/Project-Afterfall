// Canvas drawing: world, line-of-sight darkness, noise rings above the dark, and the HUD.
(function () {
  'use strict';
  const U = AF.U;
  const C = AF.CONFIG;
  const VW = C.view.w, VH = C.view.h;
  const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

  const COL = {
    ground: '#34352d',
    street: '#42433f',
    lane: 'rgba(214, 205, 170, 0.10)',
    floor: '#4a4236',
    floorLine: 'rgba(255,255,255,0.03)',
    wall: '#8d8a7b',
    wallTop: '#aeab9b',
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
      // shadows of walls and cover (light from the top left)
      x.fillStyle = 'rgba(0, 0, 0, 0.3)';
      for (const b of map.buildings) for (const w of b.walls) if (hit(w, 10)) x.fillRect(w.x + 5, w.y + 7, w.w, w.h);
      for (const o of map.obstacles) {
        if (!hit(o, 10)) continue;
        if (o.kind === 'car') {
          roundRect(x, o.x + 5, o.y + 7, o.w, o.h, 9);
          x.fill();
        } else x.fillRect(o.x + 4, o.y + 6, o.w, o.h);
      }
      for (const o of map.obstacles) {
        if (!hit(o, 4)) continue;
        if (o.kind === 'car') drawCar(x, o);
        else if (o.kind === 'crate') drawCrate(x, o);
        else drawBarricade(x, o);
      }
      // walls: body, lit top edge, dark lower edge
      const walls = [];
      for (const b of map.buildings) for (const w of b.walls) if (hit(w, 2)) walls.push(w);
      x.fillStyle = COL.wall;
      for (const w of walls) x.fillRect(w.x, w.y, w.w, w.h);
      x.fillStyle = 'rgba(0,0,0,0.28)';
      for (const w of walls) {
        x.fillRect(w.x, w.y + w.h - 3, w.w, 3);
        x.fillRect(w.x + w.w - 2, w.y, 2, w.h);
      }
      x.fillStyle = COL.wallTop;
      for (const w of walls) x.fillRect(w.x + 2, w.y + 2, w.w - 4, Math.min(3, w.h - 4));
      x.fillStyle = '#121310';
      for (let i = 0; i < 4; i++) if (hit(map.solids[i], 0)) x.fillRect(map.solids[i].x, map.solids[i].y, map.solids[i].w, map.solids[i].h);
    }
    function buildTile(map, tx, ty) {
      const px = Math.round(TILE * scale);
      const c = document.createElement('canvas');
      c.width = c.height = px;
      const x = c.getContext('2d');
      const k = px / TILE;
      x.setTransform(k, 0, 0, k, -tx * TILE * k, -ty * TILE * k);
      paintStatic(x, map, { x: tx * TILE, y: ty * TILE, w: TILE, h: TILE });
      const t = { c, used: tileClock };
      tiles.set(tx + ',' + ty, t);
      return t;
    }
    function drawTiles(ctx, map, ox, oy) {
      const key = map.w + 'x' + map.h + ':' + map.solids.length + '@' + scale;
      if (key !== tilesKey) {
        tiles.clear();
        tilesKey = key;
      }
      tileClock++;
      const nx = Math.ceil(map.w / TILE), ny = Math.ceil(map.h / TILE);
      const x0 = Math.max(0, Math.floor(ox / TILE)), x1 = Math.min(nx - 1, Math.floor((ox + VW) / TILE));
      const y0 = Math.max(0, Math.floor(oy / TILE)), y1 = Math.min(ny - 1, Math.floor((oy + VH) / TILE));
      // copied pixel for pixel (no resampling): the fast path
      const tp = Math.round(TILE * scale), sx = Math.round(ox * scale), sy = Math.round(oy * scale);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let ty = y0; ty <= y1; ty++)
        for (let tx = x0; tx <= x1; tx++) {
          const t = tiles.get(tx + ',' + ty) || buildTile(map, tx, ty);
          t.used = tileClock;
          ctx.drawImage(t.c, tx * tp - sx, ty * tp - sy);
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
    function visibility(map, ex, ey, radius) {
      for (let i = 0; i < RAYS; i++) {
        const a = (i / RAYS) * Math.PI * 2;
        const tx = ex + Math.cos(a) * radius, ty = ey + Math.sin(a) * radius;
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
      const tx = U.clamp(fx - VW / 2, 0, g.map.w - VW), ty = U.clamp(fy - VH / 2, 0, g.map.h - VH);
      if (cam.init) {
        cam.x += (tx - cam.x) * 0.18;
        cam.y += (ty - cam.y) * 0.18;
      } else {
        cam.x = tx;
        cam.y = ty;
        cam.init = true;
      }
    }

    this.screenToWorld = (sx, sy) => ({ x: sx + cam.x, y: sy + cam.y });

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
      const t = g.time;

      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.save();
      ctx.translate(-ox, -oy);
      const inView = (x, y, r) => x + r > ox && x - r < ox + VW && y + r > oy && y - r < oy + VH;
      const rectInView = (o, pad) => o.x + o.w + pad > ox && o.x - pad < ox + VW && o.y + o.h + pad > oy && o.y - pad < oy + VH;

      // ground, streets, floors, cover, walls
      drawTiles(ctx, map, ox, oy);

      // extraction zones: pulsing fill, corner brackets, a beacon
      for (const z of map.extracts) {
        if (!rectInView(z, 40)) continue;
        const pulse = 0.5 + 0.5 * Math.sin(t * 3);
        ctx.fillStyle = 'rgba(159, 194, 106, ' + (0.08 + pulse * 0.06) + ')';
        ctx.fillRect(z.x, z.y, z.w, z.h);
        ctx.strokeStyle = 'rgba(159, 194, 106, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(z.x + 1, z.y + 1, z.w - 2, z.h - 2);
        ctx.setLineDash([]);
        ctx.strokeStyle = COL.extract;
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
        glow(ctx, z.x + z.w / 2, z.y + z.h / 2, 60 + pulse * 20, 'rgba(159, 194, 106, 0.16)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = COL.extract;
        ctx.font = '600 15px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText('Extraction', z.x + z.w / 2, z.y + z.h / 2 - 4);
        ctx.font = '500 13px ' + FONT;
        ctx.fillText(z.name, z.x + z.w / 2, z.y + z.h / 2 + 13);
      }

      // hives breathe a little violet light
      ctx.globalCompositeOperation = 'lighter';
      for (const h of map.hives) if (inView(h.x, h.y, 40)) glow(ctx, h.x, h.y, 30, 'rgba(160, 122, 224, ' + (0.06 + 0.05 * Math.sin(t * 1.6 + h.x)) + ')');
      ctx.globalCompositeOperation = 'source-over';

      // decals
      for (const d of g.decals) {
        if (!inView(d.x, d.y, d.r)) continue;
        ctx.fillStyle = d.color === 'alien' ? 'rgba(120, 160, 60, 0.35)' : 'rgba(150, 40, 30, 0.45)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.r, d.r * 0.65, d.rot, 0, Math.PI * 2);
        ctx.fill();
      }

      // containers
      for (const c of g.containers) {
        if (!inView(c.x + c.w / 2, c.y + c.h / 2, 40)) continue;
        drawContainer(ctx, c, t);
      }

      // entities
      const eye = spectate ? g.playerBag || p : p;
      const vision = C.view.vision;
      const visible = (e) => {
        if (spectate || this.debug) return inView(e.x, e.y, 30);
        if (!inView(e.x, e.y, 30)) return false;
        const d = U.dist(eye.x, eye.y, e.x, e.y);
        return d < vision + e.radius && g.map.los(eye.x, eye.y, e.x, e.y);
      };
      for (const a of g.aliens) if (a.alive && visible(a)) drawAlien(ctx, a, t, moving(a));
      for (const r of g.rivals) if (r.alive && !r.extracted && visible(r)) drawHuman(ctx, r, COL.rival, r.squad.hostile);
      if (p.alive && !preview) drawHuman(ctx, p, COL.player, false);

      // tracers and muzzle light
      ctx.globalCompositeOperation = 'lighter';
      for (const tr of g.tracers) {
        const a = 1 - tr.t / 0.1;
        const rgb = tr.team === 'rival' ? '240,140,90' : '250,240,200';
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a * 0.25 + ')';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tr.x1, tr.y1);
        ctx.lineTo(tr.x2, tr.y2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      for (const h of [p].concat(g.rivals)) {
        if (!h.alive || !(h.flash > 0) || !inView(h.x, h.y, 160)) continue;
        if (h !== p && !spectate && !visible(h)) continue;
        glow(ctx, h.x, h.y, h.suppressed ? 70 : 150, h.suppressed ? 'rgba(255, 210, 140, 0.08)' : 'rgba(255, 200, 120, 0.2)');
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.restore();

      // darkness with a line-of-sight hole, drawn straight onto the screen at full resolution
      if (!this.debug) {
        const ex = eye.x, ey = eye.y;
        visibility(map, ex, ey, vision);
        const S = darkStops(spectate ? 0.5 : 0.9, vision);
        ctx.save();
        ctx.translate(-ox, -oy);
        // 1) everywhere: clear near you, darker towards the edge of your sight and beyond it
        let gr = ctx.createRadialGradient(ex, ey, 0, ex, ey, vision);
        for (const st of S.sight) gr.addColorStop(st[0], 'rgba(6, 7, 6, ' + st[1] + ')');
        ctx.fillStyle = gr;
        ctx.fillRect(ox - 4, oy - 4, VW + 8, VH + 8);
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
        ctx.restore();
      }

      // sound is seen through the dark
      ctx.save();
      ctx.translate(-ox, -oy);
      for (const n of g.noises) {
        const k = n.t / n.life;
        if (k >= 1) continue;
        const rr = n.r * (n.kind === 'call' ? 0.15 + 0.85 * k : 0.25 + 0.75 * Math.sqrt(k));
        if (!inView(n.x, n.y, rr)) continue;
        const rgb = n.kind === 'call' ? COL.noiseCall : n.team === 'rival' ? COL.noiseRival : COL.noisePlayer;
        const alpha = (1 - k) * (n.kind === 'call' ? 0.75 : n.kind === 'shot' ? 0.55 : 0.35);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + alpha + ')';
        ctx.lineWidth = n.kind === 'call' ? 4 : n.kind === 'shot' ? 2 : 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      if (preview) return;
      if (this.debug) drawDebug(ctx, g, ox, oy);
      drawHud(ctx, g, aim, ox, oy, opts);
    };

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

    // ---------- people ----------
    function drawHuman(ctx, e, color, hostile) {
      const a = e.kind === 'player' ? e.aim : e.face;
      const r = e.radius;
      const body = e.hitT > 0 ? '#ffffff' : color;
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(3, 5, r * 1.15, r * 0.9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.rotate(a);
      // gun in the right hand
      const rifle = e.kind === 'rival' || e.weaponKey === 'rifle';
      const gl = r + (rifle ? 14 : 9), gw = rifle ? 4.5 : 3.5;
      ctx.fillStyle = '#16170f';
      ctx.fillRect(r * 0.1, 2, gl - r * 0.1, gw);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(r * 0.4, 2, gl - r * 0.4, 1);
      let tip = gl;
      if (e.suppressed) {
        ctx.fillStyle = '#2b2c26';
        ctx.fillRect(gl, 1, 10, gw + 2);
        tip = gl + 10;
      }
      // backpack, shoulders, hands, head
      ctx.fillStyle = shade(color, -0.5);
      roundRect(ctx, -r * 1.05, -r * 0.6, r * 0.62, r * 1.2, 3);
      ctx.fill();
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.72, r * 1.02, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (e.kind === 'player' && e.armor) {
        ctx.strokeStyle = '#8f988f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(-1, 0, r * 0.5, r * 0.8, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = shade(color, -0.2);
      ctx.beginPath();
      ctx.arc(r * 0.55, 4, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(color, -0.32);
      ctx.beginPath();
      ctx.arc(r * 0.1, 0, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(r * 0.02, -r * 0.14, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      // muzzle flash
      if (e.flash > 0) {
        const fx = tip + 3, fy = 2 + gw / 2, big = !e.suppressed;
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, fx + 4, fy, big ? 20 : 9, big ? 'rgba(255, 220, 150, 0.95)' : 'rgba(255, 220, 160, 0.5)');
        if (big) {
          ctx.fillStyle = 'rgba(255, 240, 200, 0.9)';
          ctx.beginPath();
          ctx.moveTo(fx, fy - 4);
          ctx.lineTo(fx + 16, fy);
          ctx.lineTo(fx, fy + 4);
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
        ctx.fillText((hostile ? 'Düşmən ' : 'Rəqib ') + e.squad.name, 0, -r - 14);
        bar(ctx, -14, -r - 10, 28, 3, e.hp / e.maxHp, COL.rival);
      }
      ctx.restore();
    }

    // ---------- creatures ----------
    function legs(ctx, n, len, spread, base, phase, amp, col, w) {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const along = n === 1 ? 0 : (i / (n - 1) - 0.5) * spread;
        for (const side of [-1, 1]) {
          const sw = Math.sin(phase + i * 2.1 + (side > 0 ? Math.PI : 0)) * amp;
          ctx.moveTo(along, side * base);
          ctx.lineTo(along + sw * 0.6 + len * 0.15, side * (base + len * 0.55));
          ctx.lineTo(along + sw + len * 0.05 * (i - (n - 1) / 2), side * (base + len));
        }
      }
      ctx.stroke();
      ctx.lineCap = 'butt';
    }
    function eyes(ctx, x, dy, r, col) {
      ctx.fillStyle = col;
      ctx.fillRect(x, -dy - r / 2, r, r);
      ctx.fillRect(x, dy - r / 2, r, r);
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, x + r / 2, 0, dy * 2.6 + 4, col.replace('rgb', 'rgba').replace(')', ',0.25)'));
      ctx.globalCompositeOperation = 'source-over';
    }
    function drawAlien(ctx, a, t, mv) {
      ctx.save();
      ctx.translate(a.x, a.y);
      const face = a.face || 0;
      const base = COL[a.kind];
      const col = a.hitT > 0 ? '#ffffff' : base;
      const r = a.radius;
      const ph = t * (a.kind === 'brute' ? 7 : a.kind === 'stalker' ? 13 : 22) + a.id * 1.7;
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath();
      ctx.ellipse(3, 5, r * 1.3, r, 0, 0, Math.PI * 2);
      ctx.fill();
      if (a.kind === 'swarmling') {
        ctx.rotate(face);
        legs(ctx, 3, r * 1.1, r * 1.2, r * 0.45, ph, r * 0.45 * (0.25 + mv), shade(base, -0.45), 1.4);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(-r * 0.15, 0, r * 1.1, r * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = shade(base, -0.3);
        ctx.beginPath();
        ctx.ellipse(r * 0.85, 0, r * 0.5, r * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-r * 0.9, -1, r * 1.4, 2);
        ctx.strokeStyle = shade(base, -0.5);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(r * 1.2, -2);
        ctx.lineTo(r * 1.7, -3.5 - Math.sin(ph * 1.3) * 1.2);
        ctx.moveTo(r * 1.2, 2);
        ctx.lineTo(r * 1.7, 3.5 + Math.sin(ph * 1.3) * 1.2);
        ctx.stroke();
        eyes(ctx, r * 0.95, 2.2, 2, 'rgb(232,255,154)');
      } else if (a.kind === 'stalker') {
        ctx.rotate(face);
        legs(ctx, 2, r * 1.25, r * 1.3, r * 0.35, ph, r * 0.55 * (0.2 + mv), shade(base, -0.45), 2);
        // tail
        ctx.strokeStyle = shade(base, -0.25);
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-r * 1.2, 0);
        ctx.quadraticCurveTo(-r * 1.9, Math.sin(ph * 0.5) * r * 0.5, -r * 2.5, Math.sin(ph * 0.5 + 1) * r * 0.7);
        ctx.stroke();
        ctx.lineCap = 'butt';
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.45, r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = shade(base, -0.25);
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.ellipse(k * r * 0.5 - r * 0.1, 0, r * 0.22, r * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = shade(base, -0.15);
        ctx.beginPath();
        ctx.moveTo(r * 1.2, -r * 0.4);
        ctx.lineTo(r * 2.0, 0);
        ctx.lineTo(r * 1.2, r * 0.4);
        ctx.closePath();
        ctx.fill();
        eyes(ctx, r * 1.25, 3.5, 3, 'rgb(214,239,176)');
      } else if (a.kind === 'brute') {
        ctx.rotate(face);
        const lunge = a.lunge > 0 ? 5 : 0;
        ctx.translate(lunge, 0);
        // arms / claws
        const sw = Math.sin(ph) * 3 * (0.3 + mv);
        ctx.fillStyle = shade(base, -0.3);
        roundRect(ctx, r * 0.35 + sw, -r * 1.05, r * 0.9, r * 0.5, 6);
        ctx.fill();
        roundRect(ctx, r * 0.35 - sw, r * 0.55, r * 0.9, r * 0.5, 6);
        ctx.fill();
        ctx.fillStyle = '#e6dcc0';
        for (const s of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            const cy = s * (r * 0.8) + (k - 1) * 5, cx = r * 1.25 + (s < 0 ? sw : -sw);
            ctx.moveTo(cx, cy - 1.5);
            ctx.lineTo(cx + 7, cy);
            ctx.lineTo(cx, cy + 1.5);
            ctx.fill();
          }
        }
        ctx.fillStyle = col;
        roundRect(ctx, -r, -r * 0.9, r * 1.8, r * 1.8, 12);
        ctx.fill();
        // armour plates along the back
        ctx.fillStyle = shade(base, -0.28);
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.ellipse(-r * 0.55 + k * r * 0.42, 0, r * 0.22, r * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.5)';
        ctx.lineWidth = 2;
        roundRect(ctx, -r, -r * 0.9, r * 1.8, r * 1.8, 12);
        ctx.stroke();
        eyes(ctx, r * 0.65, 5, 3, 'rgb(255,176,112)');
        ctx.restore();
        ctx.save();
        ctx.translate(a.x, a.y);
        bar(ctx, -24, -r - 12, 48, 4, a.hp / a.maxHp, COL.brute);
      } else if (a.kind === 'caller') {
        // tendrils
        ctx.strokeStyle = shade(base, -0.35);
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i < 7; i++) {
          const ang = (i / 7) * Math.PI * 2 + Math.sin(t * 0.7 + i) * 0.2;
          const wv = Math.sin(t * 3 + i * 1.3) * 4;
          ctx.moveTo(Math.cos(ang) * r * 0.8, Math.sin(ang) * r * 0.8);
          ctx.quadraticCurveTo(
            Math.cos(ang) * r * 1.5 - Math.sin(ang) * wv,
            Math.sin(ang) * r * 1.5 + Math.cos(ang) * wv,
            Math.cos(ang + 0.25) * r * 2.1,
            Math.sin(ang + 0.25) * r * 2.1
          );
        }
        ctx.stroke();
        ctx.lineCap = 'butt';
        const pulse = a.alert ? 4 * Math.sin(t * 8) : 1.5 * Math.sin(t * 2);
        ctx.strokeStyle = 'rgba(160,122,224,' + (a.alert ? 0.75 : 0.45) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r + 8 + pulse, 0, Math.PI * 2);
        ctx.stroke();
        const sg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r + 1);
        sg.addColorStop(0, a.hitT > 0 ? '#ffffff' : '#d8c2ff');
        sg.addColorStop(0.55, col);
        sg.addColorStop(1, '#4b2f7a');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(0, 0, r + pulse * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2a1840';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, 0, 0, r * 2.4, 'rgba(160,122,224,' + (a.alert ? 0.28 : 0.12) + ')');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = COL.caller;
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText('Çağırışçı', 0, -r - 16);
      }
      ctx.restore();
    }

    function drawDebug(ctx, g, ox, oy) {
      ctx.save();
      ctx.translate(-ox, -oy);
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
          ctx.fillText((a.alert ? a.stage + ' ' : 'idle ') + a.threat.toFixed(1), a.x + 18, a.y + 4);
        } else {
          ctx.fillStyle = 'rgba(220,220,220,0.7)';
          ctx.fillText(a.state, a.x + a.radius + 3, a.y + 3);
        }
      }
      for (const r of g.rivals) {
        if (!r.alive || r.extracted) continue;
        ctx.fillStyle = '#ffb090';
        ctx.fillText(r.state + (r.target ? ' > ' + r.target.kind : '') + ' ' + AF.itemsValue(r.items), r.x + 16, r.y + 4);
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
      x.fillStyle = 'rgba(159, 194, 106, 0.9)';
      for (const z of map.extracts) x.fillRect(z.x, z.y, z.w, z.h);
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
      ctx.strokeRect(Math.round(r.x + ox * k) + 0.5, Math.round(r.y + oy * k) + 0.5, Math.round(VW * k), Math.round(VH * k));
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
        ctx.fillStyle = COL.extract;
        ctx.font = '700 14px ' + FONT;
        ctx.fillText('Extraction: ' + z.name, lx, cy - 2);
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
      if (g.fx.flash > 0) {
        const v = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.3, VW / 2, VH / 2, VW * 0.65);
        v.addColorStop(0, 'rgba(160,30,20,0)');
        v.addColorStop(1, 'rgba(160,30,20,' + 0.55 * g.fx.flash + ')');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, VW, VH);
      }

      // edge arrows: extraction zones (green) and the last caller pulse (violet)
      const arrow = (wx, wy, color, label) => {
        const sx = wx - ox, sy = wy - oy;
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
          arrow(z.x + z.w / 2, z.y + z.h / 2, COL.extract, d + 'm');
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
      const callers = ti.alive ? 'Çağırışçı: ' + ti.alerted + '/' + ti.alive + ' həyəcanda' + (ti.far ? ' (' + ti.far + ' uzaqda)' : '') : 'Çağırışçı qalmadı';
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
        const px = p.x - ox, py = p.y - oy;
        const progress = (label, k, col) => {
          ctx.font = '600 15px ' + FONT;
          ctx.textAlign = 'center';
          ctx.fillStyle = col;
          ctx.fillText(label, px, py + 44);
          bar(ctx, px - 50, py + 51, 100, 6, k, col);
        };
        if (p.search) progress('Axtarılır...', p.search.t / C.player.searchTime, COL.loot);
        else if (p.healT > 0) progress('Müalicə', 1 - p.healT / C.player.healTime, COL.good);
        else if (p.extractZone) progress('Extraction: ' + Math.ceil(C.player.extractTime - p.extractT) + ' san', p.extractT / C.player.extractTime, COL.extract);
        else if (g.prompt) {
          ctx.font = '600 15px ' + FONT;
          ctx.textAlign = 'center';
          ctx.fillStyle = COL.loot;
          ctx.fillText(g.prompt.text, px, py + 44);
        }

        // crosshair
        if (opts.crosshair !== false) {
          const sx = aim.x - ox, sy = aim.y - oy;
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
