// Grid pathfinding (A*) so aliens and rival bots can walk around buildings.
(function () {
  'use strict';
  const DC = [1, -1, 0, 0, 1, 1, -1, -1];
  const DR = [0, 0, 1, -1, 1, -1, 1, -1];

  AF.Nav = function (map, cell, clearance) {
    const cols = Math.ceil(map.w / cell), rows = Math.ceil(map.h / cell), n = cols * rows;
    const blocked = new Uint8Array(n);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cell + cell / 2, y = r * cell + cell / 2;
        for (const s of map.solids) {
          const dx = Math.max(s.x - x, 0, x - (s.x + s.w)), dy = Math.max(s.y - y, 0, y - (s.y + s.h));
          if (dx * dx + dy * dy < clearance * clearance) {
            blocked[r * cols + c] = 1;
            break;
          }
        }
      }
    }

    const g = new Float32Array(n), parent = new Int32Array(n);
    const seen = new Uint32Array(n), closed = new Uint32Array(n);
    const cap = n * 8, heapI = new Int32Array(cap), heapK = new Float32Array(cap);
    let size = 0, search = 0;

    function push(i, k) {
      if (size >= cap) return;
      let p = size++;
      while (p > 0) {
        const q = (p - 1) >> 1;
        if (heapK[q] <= k) break;
        heapI[p] = heapI[q];
        heapK[p] = heapK[q];
        p = q;
      }
      heapI[p] = i;
      heapK[p] = k;
    }
    function pop() {
      const top = heapI[0];
      const li = heapI[--size], lk = heapK[size];
      let p = 0;
      for (;;) {
        let c = 2 * p + 1;
        if (c >= size) break;
        if (c + 1 < size && heapK[c + 1] < heapK[c]) c++;
        if (heapK[c] >= lk) break;
        heapI[p] = heapI[c];
        heapK[p] = heapK[c];
        p = c;
      }
      heapI[p] = li;
      heapK[p] = lk;
      return top;
    }

    function index(x, y) {
      const c = Math.min(cols - 1, Math.max(0, Math.floor(x / cell)));
      const r = Math.min(rows - 1, Math.max(0, Math.floor(y / cell)));
      return r * cols + c;
    }
    function nearestFree(i) {
      if (!blocked[i]) return i;
      const c0 = i % cols, r0 = (i / cols) | 0;
      for (let rad = 1; rad <= 6; rad++) {
        for (let dr = -rad; dr <= rad; dr++) {
          for (let dc = -rad; dc <= rad; dc++) {
            if (Math.abs(dr) !== rad && Math.abs(dc) !== rad) continue;
            const c = c0 + dc, r = r0 + dr;
            if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
            if (!blocked[r * cols + c]) return r * cols + c;
          }
        }
      }
      return -1;
    }
    const center = (i) => ({ x: (i % cols) * cell + cell / 2, y: ((i / cols) | 0) * cell + cell / 2 });

    // Centre of the nearest walkable cell, used to place spawns.
    this.freePoint = function (x, y) {
      const i = nearestFree(index(x, y));
      return i < 0 ? { x, y } : center(i);
    };
    this.isFree = (x, y) => !blocked[index(x, y)];

    this.findPath = function (sx, sy, tx, ty) {
      const s = nearestFree(index(sx, sy)), t = nearestFree(index(tx, ty));
      if (s < 0 || t < 0) return null;
      search++;
      size = 0;
      const tc = t % cols, tr = (t / cols) | 0;
      const h = (i) => {
        const dx = Math.abs((i % cols) - tc), dy = Math.abs(((i / cols) | 0) - tr);
        return dx + dy - 0.5858 * Math.min(dx, dy);
      };
      seen[s] = search;
      g[s] = 0;
      parent[s] = -1;
      push(s, h(s));
      let found = false, expanded = 0;
      while (size > 0) {
        const cur = pop();
        if (closed[cur] === search) continue;
        closed[cur] = search;
        if (cur === t) {
          found = true;
          break;
        }
        if (++expanded > 7000) break;
        const cc = cur % cols, cr = (cur / cols) | 0;
        for (let k = 0; k < 8; k++) {
          const nc = cc + DC[k], nr = cr + DR[k];
          if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
          const ni = nr * cols + nc;
          if (blocked[ni] || closed[ni] === search) continue;
          const diag = DC[k] !== 0 && DR[k] !== 0;
          if (diag && (blocked[cr * cols + nc] || blocked[nr * cols + cc])) continue;
          const ng = g[cur] + (diag ? 1.4142 : 1);
          if (seen[ni] !== search || ng < g[ni]) {
            seen[ni] = search;
            g[ni] = ng;
            parent[ni] = cur;
            push(ni, ng + h(ni));
          }
        }
      }
      if (!found) return null;
      const pts = [];
      for (let i = t; i !== -1; i = parent[i]) pts.push(center(i));
      pts.reverse();
      if (!blocked[index(tx, ty)]) pts[pts.length - 1] = { x: tx, y: ty };
      return smooth(pts, sx, sy);
    };

    // Skip waypoints that can be reached in a straight line.
    function smooth(pts, sx, sy) {
      const out = [];
      let cx = sx, cy = sy, i = 0;
      while (i < pts.length) {
        let j = i;
        while (j + 1 < pts.length && map.clearMove(cx, cy, pts[j + 1].x, pts[j + 1].y)) j++;
        out.push(pts[j]);
        cx = pts[j].x;
        cy = pts[j].y;
        i = j + 1;
      }
      return out;
    }

    this.cols = cols;
    this.rows = rows;
    this.cell = cell;
    this.blocked = blocked;
  };
})();
