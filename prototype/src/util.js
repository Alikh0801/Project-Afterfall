// Small math and geometry helpers shared by every module.
(function () {
  'use strict';
  const U = {};

  // Seeded random numbers (mulberry32), so the same seed and inputs replay the same raid.
  U.rng = function (seed) {
    let a = seed >>> 0;
    const next = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      next,
      range: (lo, hi) => lo + (hi - lo) * next(),
      int: (lo, hi) => Math.floor(lo + (hi - lo + 1) * next()),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
    };
  };

  U.clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  U.dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
  U.dist2 = (ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay;
    return dx * dx + dy * dy;
  };

  // Segment against an axis-aligned rect (Liang-Barsky). Returns the entry fraction in [0, 1], or -1.
  const clip = { t0: 0, t1: 1 };
  function edge(p, q) {
    if (p === 0) return q >= 0;
    const t = q / p;
    if (p < 0) {
      if (t > clip.t1) return false;
      if (t > clip.t0) clip.t0 = t;
    } else {
      if (t < clip.t0) return false;
      if (t < clip.t1) clip.t1 = t;
    }
    return true;
  }
  U.segRect = function (x1, y1, x2, y2, r) {
    const dx = x2 - x1, dy = y2 - y1;
    clip.t0 = 0;
    clip.t1 = 1;
    if (edge(-dx, x1 - r.x) && edge(dx, r.x + r.w - x1) && edge(-dy, y1 - r.y) && edge(dy, r.y + r.h - y1)) return clip.t0;
    return -1;
  };

  // Distance along a ray (unit direction) to a circle, or -1.
  U.rayCircle = function (ox, oy, dx, dy, cx, cy, r) {
    const fx = ox - cx, fy = oy - cy;
    const b = fx * dx + fy * dy;
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - c;
    if (disc < 0) return -1;
    const s = Math.sqrt(disc);
    let t = -b - s;
    if (t < 0) t = -b + s;
    return t >= 0 ? t : -1;
  };

  // Push a circle (e.x, e.y, e.radius) out of a rect. Returns true if they overlapped.
  U.pushOut = function (e, r) {
    const cx = U.clamp(e.x, r.x, r.x + r.w), cy = U.clamp(e.y, r.y, r.y + r.h);
    const dx = e.x - cx, dy = e.y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 >= e.radius * e.radius) return false;
    if (d2 > 1e-6) {
      const d = Math.sqrt(d2), push = e.radius - d;
      e.x += (dx / d) * push;
      e.y += (dy / d) * push;
    } else {
      const left = e.x - r.x, right = r.x + r.w - e.x, top = e.y - r.y, bottom = r.y + r.h - e.y;
      const m = Math.min(left, right, top, bottom);
      if (m === left) e.x = r.x - e.radius;
      else if (m === right) e.x = r.x + r.w + e.radius;
      else if (m === top) e.y = r.y - e.radius;
      else e.y = r.y + r.h + e.radius;
    }
    return true;
  };

  // Distance from a point to a rect (0 when inside).
  U.pointRectDist = function (x, y, r) {
    const dx = Math.max(r.x - x, 0, x - (r.x + r.w));
    const dy = Math.max(r.y - y, 0, y - (r.y + r.h));
    return Math.hypot(dx, dy);
  };

  U.fmtTime = function (s) {
    s = Math.max(0, Math.ceil(s));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  AF.U = U;
})();
