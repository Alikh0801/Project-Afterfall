// Canvas drawing: world, line-of-sight darkness, noise rings above the dark, and the HUD.
(function () {
  'use strict';
  const U = AF.U;
  const C = AF.CONFIG;
  const VW = C.view.w, VH = C.view.h;
  const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

  const COL = {
    ground: '#34352d',
    street: '#3e3f3c',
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
    const dark = document.createElement('canvas');
    dark.width = VW;
    dark.height = VH;
    const dctx = dark.getContext('2d');
    const cam = { x: 0, y: 0 };
    const RAYS = 360;
    const visPts = new Float32Array(RAYS * 2);
    this.cam = cam;
    this.debug = false;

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

    this.draw = function (g, aim, opts) {
      opts = opts || {};
      updateCamera(g, aim);
      const map = g.map, p = g.player;
      const preview = !!opts.preview;
      const spectate = !p.alive || preview;
      const shake = g.fx.shake;
      const ox = Math.round(cam.x + (shake ? (Math.random() - 0.5) * shake : 0));
      const oy = Math.round(cam.y + (shake ? (Math.random() - 0.5) * shake : 0));
      const t = g.time;

      ctx.save();
      ctx.fillStyle = COL.ground;
      ctx.fillRect(0, 0, VW, VH);
      ctx.translate(-ox, -oy);
      const inView = (x, y, r) => x + r > ox && x - r < ox + VW && y + r > oy && y - r < oy + VH;

      // streets
      ctx.fillStyle = COL.street;
      for (const s of map.streets) ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = COL.lane;
      ctx.lineWidth = 3;
      ctx.setLineDash([26, 22]);
      ctx.beginPath();
      for (const s of map.streets) {
        if (s.w < s.h) {
          ctx.moveTo(s.x + s.w / 2, s.y);
          ctx.lineTo(s.x + s.w / 2, s.y + s.h);
        } else {
          ctx.moveTo(s.x, s.y + s.h / 2);
          ctx.lineTo(s.x + s.w, s.y + s.h / 2);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // building floors
      for (const b of map.buildings) {
        const f = b.floor;
        ctx.fillStyle = COL.floor;
        ctx.fillRect(f.x, f.y, f.w, f.h);
        ctx.strokeStyle = COL.floorLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = f.x + 40; x < f.x + f.w; x += 40) {
          ctx.moveTo(x, f.y);
          ctx.lineTo(x, f.y + f.h);
        }
        for (let y = f.y + 40; y < f.y + f.h; y += 40) {
          ctx.moveTo(f.x, y);
          ctx.lineTo(f.x + f.w, y);
        }
        ctx.stroke();
      }

      // extraction zones
      for (const z of map.extracts) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 3);
        ctx.fillStyle = 'rgba(159, 194, 106, ' + (0.08 + pulse * 0.06) + ')';
        ctx.fillRect(z.x, z.y, z.w, z.h);
        ctx.strokeStyle = COL.extract;
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(z.x + 1, z.y + 1, z.w - 2, z.h - 2);
        ctx.setLineDash([]);
        ctx.fillStyle = COL.extract;
        ctx.font = '600 15px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText('Extraction', z.x + z.w / 2, z.y + z.h / 2 - 4);
        ctx.font = '500 13px ' + FONT;
        ctx.fillText(z.name, z.x + z.w / 2, z.y + z.h / 2 + 13);
      }

      // hive holes
      for (const h of map.hives) {
        if (!inView(h.x, h.y, 40)) continue;
        ctx.fillStyle = '#120d12';
        ctx.beginPath();
        ctx.ellipse(h.x, h.y, 26, 18, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = COL.hive;
        ctx.lineWidth = 4;
        ctx.stroke();
      }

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
        const empty = c.searched && !c.items.length;
        if (c.kind === 'crate') {
          ctx.fillStyle = empty ? COL.searched : c.label === 'Qutu' ? COL.loot : COL.lootRich;
          ctx.fillRect(c.x, c.y, c.w, c.h);
          ctx.strokeStyle = 'rgba(0,0,0,0.5)';
          ctx.lineWidth = 2;
          ctx.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2);
          if (!empty) {
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(c.x + c.w / 2 - 2, c.y + 3, 4, c.h - 6);
          }
        } else {
          ctx.fillStyle = empty ? COL.searched : COL[c.kind] || COL.bag;
          ctx.beginPath();
          ctx.ellipse(c.x + c.w / 2, c.y + c.h / 2, c.w / 2, c.h / 2, 0, 0, Math.PI * 2);
          ctx.fill();
          if (c.kind === 'playerBag' && !empty) {
            ctx.strokeStyle = COL.player;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(c.x + c.w / 2, c.y + c.h / 2, 18 + 4 * Math.sin(t * 5), 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      // walls and cover
      for (const o of map.obstacles) {
        if (!inView(o.x + o.w / 2, o.y + o.h / 2, Math.max(o.w, o.h))) continue;
        if (o.kind === 'car') {
          ctx.fillStyle = COL.car;
          roundRect(ctx, o.x, o.y, o.w, o.h, 8);
          ctx.fill();
          ctx.fillStyle = COL.carRoof;
          const horiz = o.w > o.h;
          if (horiz) ctx.fillRect(o.x + o.w * 0.3, o.y + 5, o.w * 0.4, o.h - 10);
          else ctx.fillRect(o.x + 5, o.y + o.h * 0.3, o.w - 10, o.h * 0.4);
        } else if (o.kind === 'crate') {
          ctx.fillStyle = COL.crate;
          ctx.fillRect(o.x, o.y, o.w, o.h);
          ctx.strokeStyle = 'rgba(0,0,0,0.4)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(o.x, o.y);
          ctx.lineTo(o.x + o.w, o.y + o.h);
          ctx.moveTo(o.x + o.w, o.y);
          ctx.lineTo(o.x, o.y + o.h);
          ctx.stroke();
        } else {
          ctx.fillStyle = COL.barricade;
          ctx.fillRect(o.x, o.y, o.w, o.h);
          ctx.fillStyle = 'rgba(20,20,20,0.55)';
          const long = Math.max(o.w, o.h);
          for (let k = 0; k < long; k += 24) {
            if (o.w > o.h) ctx.fillRect(o.x + k, o.y, 10, o.h);
            else ctx.fillRect(o.x, o.y + k, o.w, 10);
          }
        }
      }
      ctx.fillStyle = COL.wall;
      for (const b of map.buildings) for (const w of b.walls) ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.fillStyle = '#121310';
      for (let i = 0; i < 4; i++) {
        const s = map.solids[i];
        ctx.fillRect(s.x, s.y, s.w, s.h);
      }
      ctx.fillStyle = COL.wallTop;
      for (const b of map.buildings) for (const w of b.walls) ctx.fillRect(w.x + 2, w.y + 2, w.w - 4, Math.min(3, w.h - 4));

      // entities
      const eye = spectate ? g.playerBag || p : p;
      const vision = C.view.vision;
      const visible = (e) => {
        if (spectate || this.debug) return inView(e.x, e.y, 30);
        if (!inView(e.x, e.y, 30)) return false;
        const d = U.dist(eye.x, eye.y, e.x, e.y);
        return d < vision + e.radius && g.map.los(eye.x, eye.y, e.x, e.y);
      };
      for (const a of g.aliens) if (a.alive && visible(a)) drawAlien(ctx, a, t);
      for (const r of g.rivals) if (r.alive && !r.extracted && visible(r)) drawHuman(ctx, r, COL.rival, g.squad.hostile);
      if (p.alive && !preview) drawHuman(ctx, p, COL.player, false);

      // tracers
      for (const tr of g.tracers) {
        const a = 1 - tr.t / 0.1;
        ctx.strokeStyle = tr.team === 'rival' ? 'rgba(240,140,90,' + a + ')' : 'rgba(250,240,200,' + a + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tr.x1, tr.y1);
        ctx.lineTo(tr.x2, tr.y2);
        ctx.stroke();
      }
      ctx.restore();

      // darkness with a line-of-sight hole
      if (!this.debug) {
        dctx.globalCompositeOperation = 'source-over';
        dctx.clearRect(0, 0, VW, VH);
        dctx.fillStyle = spectate ? 'rgba(6, 7, 6, 0.5)' : 'rgba(6, 7, 6, 0.9)';
        dctx.fillRect(0, 0, VW, VH);
        dctx.globalCompositeOperation = 'destination-out';
        const ex = eye.x - ox, ey = eye.y - oy;
        visibility(map, eye.x, eye.y, vision);
        const grad = dctx.createRadialGradient(ex, ey, 30, ex, ey, vision);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(0.65, 'rgba(0,0,0,0.92)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        dctx.fillStyle = grad;
        dctx.beginPath();
        dctx.moveTo(visPts[0] - ox, visPts[1] - oy);
        for (let i = 1; i < RAYS; i++) dctx.lineTo(visPts[i * 2] - ox, visPts[i * 2 + 1] - oy);
        dctx.closePath();
        dctx.fill();
        // a little light around the body so walls next to you stay readable
        const g2 = dctx.createRadialGradient(ex, ey, 0, ex, ey, 46);
        g2.addColorStop(0, 'rgba(0,0,0,0.7)');
        g2.addColorStop(1, 'rgba(0,0,0,0)');
        dctx.fillStyle = g2;
        dctx.beginPath();
        dctx.arc(ex, ey, 46, 0, Math.PI * 2);
        dctx.fill();
        ctx.drawImage(dark, 0, 0);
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

    function drawHuman(ctx, e, color, hostile) {
      const a = e.kind === 'player' ? e.aim : e.face;
      ctx.save();
      ctx.translate(e.x, e.y);
      if (e.flash > 0) {
        ctx.fillStyle = 'rgba(255, 230, 160, 0.9)';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (e.radius + 12), Math.sin(a) * (e.radius + 12), 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#1a1a17';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * (e.radius + 10), Math.sin(a) * (e.radius + 10));
      ctx.stroke();
      ctx.fillStyle = e.hitT > 0 ? '#ffffff' : color;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (e.kind === 'player' && e.armor) {
        ctx.strokeStyle = '#9aa39a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, e.radius - 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (e.kind === 'rival') {
        ctx.fillStyle = hostile ? COL.danger : COL.warn;
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText(hostile ? 'Düşmən' : 'Rəqib', 0, -e.radius - 14);
        bar(ctx, -14, -e.radius - 10, 28, 3, e.hp / e.maxHp, COL.rival);
      }
      ctx.restore();
    }

    function drawAlien(ctx, a, t) {
      ctx.save();
      ctx.translate(a.x, a.y);
      const face = a.face || 0;
      const col = a.hitT > 0 ? '#ffffff' : COL[a.kind];
      if (a.kind === 'swarmling') {
        ctx.rotate(face);
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2, r = i % 2 ? a.radius * 0.6 : a.radius * 1.25;
          ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        ctx.fill();
      } else if (a.kind === 'stalker') {
        ctx.rotate(face);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(0, 0, a.radius * 1.35, a.radius * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d6efb0';
        ctx.fillRect(a.radius * 0.7, -4, 4, 3);
        ctx.fillRect(a.radius * 0.7, 2, 4, 3);
      } else if (a.kind === 'brute') {
        ctx.rotate(face);
        const lunge = a.lunge > 0 ? 4 : 0;
        ctx.fillStyle = col;
        roundRect(ctx, -a.radius + lunge, -a.radius, a.radius * 2, a.radius * 2, 9);
        ctx.fill();
        ctx.fillStyle = 'rgba(40,25,10,0.5)';
        ctx.fillRect(-a.radius * 0.4 + lunge, -a.radius * 0.8, a.radius * 0.8, a.radius * 1.6);
        ctx.rotate(-face);
        bar(ctx, -24, -a.radius - 12, 48, 4, a.hp / a.maxHp, COL.brute);
      } else if (a.kind === 'caller') {
        const pulse = a.alert ? 4 * Math.sin(t * 8) : 0;
        ctx.strokeStyle = 'rgba(160,122,224,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, a.radius + 7 + pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(0, 0, a.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2a1840';
        ctx.beginPath();
        ctx.arc(0, 0, a.radius * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COL.caller;
        ctx.font = '600 13px ' + FONT;
        ctx.textAlign = 'center';
        ctx.fillText('Çağırışçı', 0, -a.radius - 14);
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
        const ax = cxs + Math.cos(ang) * k, ay = cys + Math.sin(ang) * k;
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
      const callers = ti.alive ? 'Çağırışçı: ' + ti.alerted + '/' + ti.alive + ' həyəcanda' : 'Çağırışçı qalmadı';
      ctx.fillText(callers, bx, my + 58);
      if (ti.stage) {
        ctx.textAlign = 'right';
        ctx.fillText('növbəti dalğa: ' + Math.ceil(ti.callIn) + ' san', bx + bw, my + 58);
      }

      // top-right: messages
      ctx.textAlign = 'right';
      let yy = 30;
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
        ctx.fillText(p.weapon.name + (p.weapon.auto ? ' · avtomatik' : ''), VW - 224, VH - 56);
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
        const left = g.rivals.filter((r) => r.alive && !r.extracted).length;
        ctx.fillText('Raid sürətli davam edir: rəqiblər (' + left + ' nəfər) çantanı götürüb çıxa bilərmi? Sığorta bundan asılıdır.', VW / 2, VH - 54);
      }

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
