// Small planar geometry helpers in local metres (x east, y north), as used by LRData.toM / LRData.ll.

export type XY = [number, number];

export const dist = (a: XY, b: XY): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

export function polyLength(pts: XY[]): number {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += dist(pts[i - 1], pts[i]);
  return s;
}

/** Closest point on a polyline: the point, its distance along the line and its distance from `p`. */
export function nearestOnLine(pts: XY[], p: XY): { q: XY; along: number; d: number } {
  let best = { q: pts[0], along: 0, d: Infinity };
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2));
    const q: XY = [a[0] + dx * t, a[1] + dy * t];
    const d = dist(p, q);
    if (d < best.d) best = { q, along: acc + Math.sqrt(L2) * t, d };
    acc += Math.sqrt(L2);
  }
  return best;
}

/** Sub-polyline between two distances along `pts`. */
export function sliceLine(pts: XY[], from: number, to: number): XY[] {
  const out: XY[] = [];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const L = dist(a, b);
    const s0 = acc;
    const s1 = acc + L;
    const at = (s: number): XY => {
      const t = L ? (s - s0) / L : 0;
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };
    if (s1 >= from && s0 <= to) {
      if (!out.length) out.push(at(Math.max(from, s0)));
      out.push(at(Math.min(to, s1)));
    }
    acc = s1;
  }
  return out;
}

/** Split a polyline into pieces no longer than `max` metres (roughly equal lengths). */
export function chunkLine(pts: XY[], max: number): XY[][] {
  const L = polyLength(pts);
  const n = Math.max(1, Math.ceil(L / max));
  return [...Array(n)].map((_, i) => sliceLine(pts, (i * L) / n, ((i + 1) * L) / n)).filter((p) => p.length > 1);
}

/** Parts of a polyline inside a circle (sampled every `step` metres). */
export function clipLineToCircle(pts: XY[], c: XY, r: number, step = 3): XY[][] {
  const out: XY[][] = [];
  let cur: XY[] = [];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const n = Math.max(1, Math.ceil(dist(a, b) / step));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) {
      const p: XY = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
      if (dist(p, c) <= r) cur.push(p);
      else if (cur.length) {
        if (cur.length > 1) out.push(cur);
        cur = [];
      }
    }
  }
  if (cur.length > 1) out.push(cur);
  return out;
}

export function pointInPoly(p: XY, poly: XY[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi || 1e-9) + xi) inside = !inside;
  }
  return inside;
}

/** Intersection point of segments ab and cd, if any. */
export function segIntersect(a: XY, b: XY, c: XY, d: XY): XY | null {
  const r: XY = [b[0] - a[0], b[1] - a[1]];
  const s: XY = [d[0] - c[0], d[1] - c[1]];
  const den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
  const u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + r[0] * t, a[1] + r[1] * t] : null;
}

/** Convex hull (monotone chain). */
export function hull(points: XY[]): XY[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: XY[] = [];
  for (const q of p) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop();
    lo.push(q);
  }
  const up: XY[] = [];
  for (const q of [...p].reverse()) {
    while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop();
    up.push(q);
  }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

/** Rounded hull around points: hull of each point expanded by `r` metres. */
export function bufferedHull(points: XY[], r: number): XY[] {
  const ex: XY[] = [];
  points.forEach((p) => {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ex.push([p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)]);
    }
  });
  return hull(ex);
}

export function polyArea(poly: XY[]): number {
  let s = 0;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) s += (poly[j][0] + poly[i][0]) * (poly[j][1] - poly[i][1]);
  return Math.abs(s / 2);
}

/** Simplify a dense path by dropping points closer than `tol` to the chord (Douglas–Peucker). */
export function simplify(pts: XY[], tol: number): XY[] {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop()!;
    const a = pts[i];
    const b = pts[j];
    let md = 0;
    let mk = -1;
    for (let k = i + 1; k < j; k++) {
      const d = nearestOnLine([a, b], pts[k]).d;
      if (d > md) {
        md = d;
        mk = k;
      }
    }
    if (md > tol && mk > 0) {
      keep[mk] = 1;
      stack.push([i, mk], [mk, j]);
    }
  }
  return pts.filter((_, k) => keep[k]);
}

/**
 * Grid router over a rasterised line network (streets or mains): A* on 8-connected cells.
 * Works for real OSM geometry (no shared-node topology needed) and for the synthetic fallback.
 */
export class GridRouter {
  private readonly cell: number;
  private readonly x0: number;
  private readonly y0: number;
  private readonly w: number;
  private readonly h: number;
  private readonly mask: Uint8Array;

  constructor(lines: XY[][], bounds: [number, number, number, number], cell = 6) {
    this.cell = cell;
    this.x0 = bounds[0];
    this.y0 = bounds[1];
    this.w = Math.ceil((bounds[2] - bounds[0]) / cell) + 1;
    this.h = Math.ceil((bounds[3] - bounds[1]) / cell) + 1;
    this.mask = new Uint8Array(this.w * this.h);
    for (const pts of lines) {
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const n = Math.max(1, Math.ceil(dist(a, b) / (cell / 2)));
        for (let k = 0; k <= n; k++) {
          const gx = Math.round((a[0] + ((b[0] - a[0]) * k) / n - this.x0) / cell);
          const gy = Math.round((a[1] + ((b[1] - a[1]) * k) / n - this.y0) / cell);
          for (let dx = -1; dx <= 1; dx++)
            for (let dy = -1; dy <= 1; dy++) {
              const x = gx + dx;
              const y = gy + dy;
              if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.mask[y * this.w + x] = 1;
            }
        }
      }
    }
  }

  private snap(p: XY): number {
    const gx = Math.round((p[0] - this.x0) / this.cell);
    const gy = Math.round((p[1] - this.y0) / this.cell);
    let best = -1;
    let bd = Infinity;
    for (let r = 0; r < 40 && best < 0; r++)
      for (let dx = -r; dx <= r; dx++)
        for (let dy = -r; dy <= r; dy++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          const x = gx + dx;
          const y = gy + dy;
          if (x < 0 || y < 0 || x >= this.w || y >= this.h || !this.mask[y * this.w + x]) continue;
          const d = dx * dx + dy * dy;
          if (d < bd) {
            bd = d;
            best = y * this.w + x;
          }
        }
    return best;
  }

  /** Path from a to b along the network (metres), or null when not connected. */
  route(a: XY, b: XY): XY[] | null {
    const s = this.snap(a);
    const t = this.snap(b);
    if (s < 0 || t < 0) return null;
    const W = this.w;
    const g = new Float32Array(W * this.h).fill(Infinity);
    const from = new Int32Array(W * this.h).fill(-1);
    const tx = t % W;
    const ty = (t / W) | 0;
    const hfn = (i: number) => Math.hypot((i % W) - tx, ((i / W) | 0) - ty);
    // binary heap of [f, idx]
    const heap: number[][] = [];
    const push = (f: number, i: number) => {
      heap.push([f, i]);
      let k = heap.length - 1;
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (heap[p][0] <= heap[k][0]) break;
        [heap[p], heap[k]] = [heap[k], heap[p]];
        k = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop()!;
      if (heap.length) {
        heap[0] = last;
        let k = 0;
        for (;;) {
          const l = 2 * k + 1;
          const r = l + 1;
          let m = k;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === k) break;
          [heap[m], heap[k]] = [heap[k], heap[m]];
          k = m;
        }
      }
      return top;
    };
    g[s] = 0;
    push(hfn(s), s);
    const N8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
    let found = false;
    let guard = 0;
    while (heap.length && guard++ < 400000) {
      const [, i] = pop();
      if (i === t) {
        found = true;
        break;
      }
      const x = i % W;
      const y = (i / W) | 0;
      for (const [dx, dy, c] of N8) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= this.h) continue;
        const j = ny * W + nx;
        if (!this.mask[j]) continue;
        const ng = g[i] + c;
        if (ng < g[j]) {
          g[j] = ng;
          from[j] = i;
          push(ng + hfn(j), j);
        }
      }
    }
    if (!found) return null;
    const path: XY[] = [];
    for (let i = t; i >= 0; i = from[i]) path.push([this.x0 + (i % W) * this.cell, this.y0 + ((i / W) | 0) * this.cell]);
    path.reverse();
    return [a, ...simplify(path, this.cell * 0.6), b];
  }
}
