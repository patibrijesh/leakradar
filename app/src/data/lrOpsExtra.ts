// Simulated operational data for the Worklist extensions: lead stage & estimated loss, uncertainty
// geometry, DMA water balance (28 nights of minimum night flow), evidence source positions,
// leak technicians and their day plans, trunk-main flow paths and buried services for the dig cutaway.
// Everything is deterministic (seeded) and derived from LRData's geometry once `LRData.ready` resolves,
// so it works on the real OSM-derived network and on the offline synthetic street grid alike.
// Replace with real sources in production: DMA logger / SCADA flows, billing & smart meter MDM for
// legitimate night use, leakage workforce scheduling, and NUAR for buried services.
import { LRData } from '../lib/lrData';
import {
  GridRouter, bufferedHull, chunkLine, clipLineToCircle, dist, nearestOnLine, pointInPoly, polyLength, segIntersect, sliceLine, type XY,
} from '../lib/geoM';
import type { FC, Lead, LngLat } from '../lib/types';

// ───────────────────────────── Lead stage & loss ─────────────────────────────

export type Stage = 'Area flagged' | 'Section found' | 'Pinpointed' | 'Crew sent' | 'Fixed';
export const STAGES: Stage[] = ['Area flagged', 'Section found', 'Pinpointed', 'Crew sent', 'Fixed'];

/** How precisely the leak is located: drives the uncertainty shape drawn on the map. */
export type Precision = 'area' | 'section' | 'run' | 'point';
export type Side = 'network' | 'customer';

export interface LeadExtra {
  /** Estimated loss, litres per second (from night-flow step change / acoustic + pressure model). */
  loss: number;
  precision: Precision;
  /** Uncertainty radius in metres for area / section. */
  r: number;
  side: Side;
  /** Nights ago the leak started showing in the DMA night flow. */
  riseNights: number;
  /** How the current location was found. */
  how: string;
}

const SEED: Record<string, LeadExtra> = {
  'LR-2417': { loss: 1.1, precision: 'point', r: 0, side: 'network', riseNights: 9, how: 'Correlator and ground mic, 1 Dec' },
  'LR-2409': { loss: 1.6, precision: 'run', r: 0, side: 'network', riseNights: 12, how: 'Acoustic correlation between two loggers' },
  'LR-2421': { loss: 0.5, precision: 'section', r: 70, side: 'network', riseNights: 6, how: 'Pressure drop at one logger' },
  'LR-2398': { loss: 0.7, precision: 'section', r: 65, side: 'network', riseNights: 20, how: 'Leak noise at a single logger' },
  'LR-2425': { loss: 0.9, precision: 'area', r: 100, side: 'network', riseNights: 3, how: 'Satellite area plus customer report' },
  'LR-2402': { loss: 0.8, precision: 'section', r: 80, side: 'network', riseNights: 16, how: 'DMA night flow, boundary valve check' },
  'LR-2430': { loss: 0.15, precision: 'area', r: 100, side: 'network', riseNights: 2, how: 'Satellite only' },
  'LR-2391': { loss: 0.03, precision: 'point', r: 0, side: 'customer', riseNights: 5, how: 'Smart meter continuous night use' },
  'LR-2433': { loss: 0.1, precision: 'area', r: 100, side: 'network', riseNights: 1, how: 'Satellite only' },
  'LR-2415': { loss: 0.08, precision: 'section', r: 70, side: 'network', riseNights: 4, how: 'Leak noise at a single logger' },
};

const DEFAULT_EXTRA: LeadExtra = { loss: 0.2, precision: 'area', r: 100, side: 'network', riseNights: 3, how: 'Satellite only' };

export const leadExtra = (id: string): LeadExtra => SEED[id] ?? DEFAULT_EXTRA;

export const PRECISION_LABEL: Record<Precision, string> = {
  area: 'Area · about 100 m',
  section: 'Section · 60–80 m',
  run: 'Pipe run',
  point: 'Point',
};

/** Stage implied by the evidence alone, before any decision. */
export const baseStage = (id: string): Stage => {
  const p = leadExtra(id).precision;
  return p === 'area' ? 'Area flagged' : p === 'point' ? 'Pinpointed' : 'Section found';
};

/** Current stage: evidence stage, moved on by decisions (crew sent) or day-plan hand-offs. */
export const stageOf = (id: string, status?: string, override?: Stage): Stage =>
  override ?? (status === 'crew' ? 'Crew sent' : baseStage(id));

/** Plastic mains (PE, PVC): acoustic leak noise travels poorly, so correlators and loggers are weak. */
export const plasticOf = (pipe: string): 'PE' | 'PVC' | null => (/\bPVC\b/.test(pipe) ? 'PVC' : /\bPE\b/.test(pipe) ? 'PE' : null);
export const isPlasticMat = (mat: string): boolean => mat === 'PE' || mat === 'PVC';

// ───────────────────────────── DMA water balance ─────────────────────────────

interface DmaSeed {
  id: string;
  inlet: string;
  prv: string;
  props: number;
  /** Legitimate night use, l/s: households, non-households. */
  hh: number;
  nhh: number;
  /** Baseline leakage (30-night pre-rise level), l/s. */
  base: number;
  /** Leakage rise not yet explained by an open lead, l/s. */
  unexplained: number;
}

const DMA_SEED: Record<string, DmaSeed> = {
  Kennington: { id: 'DMA-04', inlet: 'DM-01', prv: 'PRV-01', props: 2840, hh: 2.6, nhh: 0.8, base: 3.1, unexplained: 0.3 },
  Walworth: { id: 'DMA-07', inlet: 'DM-02', prv: 'PRV-02', props: 3120, hh: 2.9, nhh: 0.9, base: 3.8, unexplained: 0 },
  Camberwell: { id: 'DMA-11', inlet: 'DM-03', prv: 'PRV-03', props: 2450, hh: 2.3, nhh: 0.7, base: 2.7, unexplained: 0.2 },
  Oval: { id: 'DMA-12', inlet: 'DM-04', prv: 'PRV-04', props: 1980, hh: 1.9, nhh: 0.5, base: 2.3, unexplained: 0.3 },
};

export interface Night {
  /** Date of the 02:00–04:00 window, e.g. "2 Dec". */
  date: string;
  weekend: boolean;
  mnf: number;
  hh: number;
  nhh: number;
  legit: number;
  leakage: number;
}

export interface DmaBalance {
  id: string;
  name: string;
  props: number;
  inlet: string;
  prv: string;
  /** Inlet flow now (09:14), l/s. */
  flowNow: number;
  mnf: number;
  hh: number;
  nhh: number;
  legit: number;
  leakage: number;
  base: number;
  /** leakage / baseline − 1. */
  rise: number;
  unexplained: number;
  /** Litres per property per day (leakage). */
  lppd: number;
  nights: Night[];
  /** Index into `nights` where the rise began, and the size of the step. */
  riseAt: number;
  riseLs: number;
  leads: string[];
}

/** Sequential scale for leakage above baseline (violet, light → dark). */
export const WB_STEPS: { max: number; label: string; color: string }[] = [
  { max: 0.1, label: '< 10%', color: '#f5f3ff' },
  { max: 0.25, label: '10–25%', color: '#e4dcfd' },
  { max: 0.5, label: '25–50%', color: '#cbb9fa' },
  { max: 0.75, label: '50–75%', color: '#a98cf2' },
  { max: Infinity, label: '75%+', color: '#8462e3' },
];
export const wbColor = (rise: number): string => (WB_STEPS.find((s) => rise < s.max) ?? WB_STEPS[4]).color;

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const hash = (s: string): number => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};
const rng = (seed: number) => {
  let x = seed || 1;
  return () => {
    x = (x * 48271) % 2147483647;
    return (x - 1) / 2147483646;
  };
};
const r2 = (v: number) => Math.round(v * 100) / 100;

// ───────────────────────────── Technicians ─────────────────────────────

export interface Technician {
  id: string;
  name: string;
  initials: string;
  van: string;
  patch: string[];
  kit: string;
  start: { label: string; xy: XY };
}

export const TECHNICIANS: Technician[] = [
  { id: 'T1', name: 'R. Shah', initials: 'RS', van: 'LV-41', patch: ['Kennington', 'Oval'], kit: 'Correlator, ground mic', start: { label: 'Kennington depot', xy: [-820, 40] } },
  { id: 'T2', name: 'E. Clarke', initials: 'EC', van: 'LV-44', patch: ['Walworth'], kit: 'Ground mic, listening stick', start: { label: 'Walworth yard', xy: [860, 640] } },
  { id: 'T3', name: 'M. Doyle', initials: 'MD', van: 'LV-47', patch: ['Camberwell'], kit: 'Correlator, tracer gas', start: { label: 'Camberwell depot', xy: [880, -660] } },
];

export interface Segment {
  id: string;
  pts: XY[];
  len: number;
}
export interface ListenPoint {
  id: string;
  t: 'sv' | 'hyd';
  xy: XY;
}
export interface PlanStop {
  lead: string;
  arrive: string;
  leave: string;
  travelMin: number;
  travelM: number;
  surveyMin: number;
  route: XY[];
  segments: Segment[];
  listen: ListenPoint[];
}
export interface DayPlan {
  tech: Technician;
  stops: PlanStop[];
  travelMin: number;
  travelM: number;
  surveyMin: number;
  finish: string;
}

// ───────────────────────────── Geometry state (built once after LRData.ready) ─────────────────────────────

interface PipeM {
  id: string;
  pts: XY[];
  main: boolean;
  mat: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: any;
}

export interface LeadGeom {
  precision: Precision;
  /** Centre of the uncertainty area / dig point (metres). */
  xy: XY;
  r: number;
  /** Pipe run (acoustic correlation) in metres. */
  run?: XY[];
  pipeId?: string;
  /** Material of the main the lead sits on (aligned to the lead's recorded pipe). */
  mat: string;
}

export interface EvidenceLink {
  /** Index into lead.ev. */
  i: number;
  src: string;
  label: string;
  pts: XY[];
}

interface State {
  pipes: PipeM[];
  geom: Record<string, LeadGeom>;
  dmaGrid: Int8Array;
  dmaNames: string[];
  pipeLenByDma: number[];
  streetRouter: GridRouter;
  mainRouter: GridRouter;
}

let S: State | null = null;
const GX0 = -1000;
const GY0 = -760;
const GC = 12;
const GW = Math.ceil(2000 / GC);
const GH = Math.ceil(1520 / GC);

const m = (c: LngLat): XY => LRData.toM(c) as XY;
const toLL = (p: XY): LngLat => LRData.ll(p[0], p[1]);

function parsePipe(s: string): { dia: number; mat: string; yr: number } | null {
  const mm = s.match(/(\d+) mm (.+) · (\d{4})/);
  if (!mm) return null;
  const MAT: Record<string, string> = { 'cast iron': 'Cast iron', 'ductile iron': 'Ductile iron', PVC: 'PVC', PE: 'PE', 'asbestos cement': 'Asbestos cement' };
  return { dia: +mm[1], mat: MAT[mm[2]] ?? mm[2], yr: +mm[3] };
}

/** Builds geometry state; idempotent. Call after `LRData.ready` and before maps add their sources. */
export function prepareExtra(): void {
  if (S) return;
  const D = LRData;
  const pipes: PipeM[] = D.pipes.features.map((f) => ({
    id: f.properties.id,
    pts: (f.geometry.coordinates as LngLat[]).map(m),
    main: f.properties.main === 1,
    mat: f.properties.mat,
    props: f.properties,
  }));
  // DMA lookup grid from the fill rectangles.
  const names = D.dmaList.map((d) => d.name);
  const grid = new Int8Array(GW * GH).fill(-1);
  D.dmas.features.forEach((f) => {
    const ring = (f.geometry.coordinates[0] as LngLat[]).map(m);
    const xs = ring.map((p) => p[0]);
    const ys = ring.map((p) => p[1]);
    const k = names.indexOf(f.properties.name);
    for (let x = Math.min(...xs) + GC / 2; x < Math.max(...xs); x += GC)
      for (let y = Math.min(...ys) + GC / 2; y < Math.max(...ys); y += GC) {
        const i = Math.floor((x - GX0) / GC);
        const j = Math.floor((y - GY0) / GC);
        if (i >= 0 && j >= 0 && i < GW && j < GH) grid[j * GW + i] = k;
      }
  });
  const at = (p: XY) => {
    const i = Math.floor((p[0] - GX0) / GC);
    const j = Math.floor((p[1] - GY0) / GC);
    return i < 0 || j < 0 || i >= GW || j >= GH ? -1 : grid[j * GW + i];
  };
  const lenBy = names.map(() => 0);
  pipes.forEach((p) => {
    for (let i = 1; i < p.pts.length; i++) {
      const k = at(p.pts[i]);
      if (k >= 0) lenBy[k] += dist(p.pts[i - 1], p.pts[i]);
    }
  });

  // Lead geometry: snap to the nearest distribution main and align that main's material to the lead record.
  const geom: Record<string, LeadGeom> = {};
  const taps = D.taps.features;
  D.leads.forEach((l) => {
    const ex = leadExtra(l.id);
    let best: PipeM | null = null;
    let bq = { q: l.xy as XY, along: 0, d: Infinity };
    pipes.forEach((p) => {
      if (p.main) return;
      const n = nearestOnLine(p.pts, l.xy as XY);
      if (n.d < bq.d) {
        bq = n;
        best = p;
      }
    });
    const rec = parsePipe(l.pipe);
    const bp = best as PipeM | null;
    if (bp && rec && bq.d < 40) {
      bp.props.mat = rec.mat;
      bp.props.dia = rec.dia;
      bp.props.yr = rec.yr;
      bp.mat = rec.mat;
    }
    let xy: XY = bp && bq.d < 40 ? bq.q : (l.xy as XY);
    let run: XY[] | undefined;
    if (ex.precision === 'run' && bp) {
      const L = polyLength(bp.pts);
      const a = Math.max(0, bq.along - 60);
      const b = Math.min(L, bq.along + 60);
      run = sliceLine(bp.pts, a, b);
    }
    if (ex.side === 'customer') {
      const t = taps.find((f) => f.properties.nf === 1);
      if (t) xy = m(t.geometry.coordinates);
    }
    geom[l.id] = { precision: ex.precision, xy, r: ex.r, run, pipeId: bp?.id, mat: rec?.mat ?? bp?.mat ?? '' };
  });

  const bounds: [number, number, number, number] = [-1010, -770, 1010, 770];
  S = {
    pipes,
    geom,
    dmaGrid: grid,
    dmaNames: names,
    pipeLenByDma: lenBy,
    streetRouter: new GridRouter(pipes.map((p) => p.pts), bounds, 6),
    mainRouter: new GridRouter(pipes.filter((p) => p.main).map((p) => p.pts), bounds, 6),
  };
}

const st = (): State => {
  prepareExtra();
  return S!;
};

export const leadGeom = (id: string): LeadGeom | undefined => st().geom[id];

export function dmaIndexAt(p: XY): number {
  const s = st();
  const i = Math.floor((p[0] - GX0) / GC);
  const j = Math.floor((p[1] - GY0) / GC);
  return i < 0 || j < 0 || i >= GW || j >= GH ? -1 : s.dmaGrid[j * GW + i];
}

/** Circle polygon (lng/lat ring) around a metre point. */
export const circleLL = (c: XY, r: number, n = 48): LngLat[] => LRData.circle(c, r, n)[0];

/** Uncertainty features for the water-balance map: area/section circles, pipe runs and points. */
export function leadAreaFC(leads: Lead[], props: (l: Lead) => Record<string, unknown>, pinned: Record<string, boolean> = {}): { areas: FC; runs: FC; points: FC } {
  const areas: FC['features'] = [];
  const runs: FC['features'] = [];
  const points: FC['features'] = [];
  leads.forEach((l) => {
    const g0 = leadGeom(l.id);
    if (!g0) return;
    const g = pinned[l.id] ? { ...g0, precision: 'point' as Precision } : g0;
    const p = { id: l.id, ...props(l) };
    if (g.precision === 'area' || g.precision === 'section')
      areas.push({ type: 'Feature', properties: { ...p, kind: g.precision }, geometry: { type: 'Polygon', coordinates: [circleLL(g.xy, g.r)] } });
    else if (g.precision === 'run' && g.run) {
      runs.push({ type: 'Feature', properties: p, geometry: { type: 'LineString', coordinates: g.run.map(toLL) } });
      areas.push({ type: 'Feature', properties: { ...p, kind: 'run' }, geometry: { type: 'Polygon', coordinates: [closeRing(bufferedHull(g.run, 16).map(toLL))] } });
    }
    points.push({ type: 'Feature', properties: { ...p, kind: g.precision }, geometry: { type: 'Point', coordinates: toLL(g.xy) } });
  });
  return { areas: fc(areas), runs: fc(runs), points: fc(points) };
}

const fc = (features: FC['features']): FC => ({ type: 'FeatureCollection', features });
const closeRing = (r: LngLat[]): LngLat[] => (r.length ? [...r, r[0]] : r);

/** Plastic (PE/PVC) and other pipes, after material alignment. */
export function pipeFC(): { plastic: FC; other: FC } {
  const D = LRData;
  return {
    plastic: fc(D.pipes.features.filter((f) => isPlasticMat(f.properties.mat))),
    other: fc(D.pipes.features.filter((f) => !isPlasticMat(f.properties.mat))),
  };
}

// ───────────────────────────── Balance ─────────────────────────────

let balCache: DmaBalance[] | null = null;

export function dmaBalances(): DmaBalance[] {
  if (balCache) return balCache;
  const D = LRData;
  const out = D.dmaList.map((d) => {
    const sd = DMA_SEED[d.name] ?? DMA_SEED.Kennington;
    const leads = D.leads.filter((l) => l.dma === d.name);
    const r = rng(hash(d.name));
    const nights: Night[] = [];
    let riseAt = 27;
    leads.forEach((l) => {
      const e = leadExtra(l.id);
      if (e.loss >= 0.3) riseAt = Math.min(riseAt, 27 - e.riseNights);
    });
    const ramp = (i: number, s: number) => (i < s ? 0 : Math.min(1, (i - s + 1) / 2));
    for (let i = 0; i < 28; i++) {
      const dt = new Date(2026, 11, 2 - (27 - i));
      const wk = dt.getDay() === 0 || dt.getDay() === 6;
      const hh = sd.hh * (1 + 0.03 * Math.sin(i * 0.9) + (wk ? 0.05 : 0)) + (r() - 0.5) * 0.12;
      const nhh = sd.nhh * (wk ? 0.55 : 1) + (r() - 0.5) * 0.05;
      let lk = sd.base + sd.unexplained * ramp(i, 17) + (r() - 0.5) * 0.18;
      leads.forEach((l) => {
        const e = leadExtra(l.id);
        lk += e.loss * ramp(i, 27 - e.riseNights);
      });
      nights.push({ date: dt.getDate() + ' ' + MON[dt.getMonth()], weekend: wk, hh: r2(hh), nhh: r2(nhh), legit: r2(hh + nhh), leakage: r2(lk), mnf: r2(hh + nhh + lk) });
    }
    const leakage = r2(sd.base + sd.unexplained + leads.reduce((a, l) => a + leadExtra(l.id).loss, 0));
    const legit = r2(sd.hh + sd.nhh);
    const flowNow = r2((sd.props * 340) / 86400 * 1.45 + leakage);
    const riseLs = r2(leakage - sd.base);
    return {
      id: sd.id,
      name: d.name,
      props: sd.props,
      inlet: sd.inlet,
      prv: sd.prv,
      flowNow,
      mnf: r2(legit + leakage),
      hh: sd.hh,
      nhh: sd.nhh,
      legit,
      leakage,
      base: sd.base,
      rise: leakage / sd.base - 1,
      unexplained: sd.unexplained,
      lppd: Math.round((leakage * 86400) / sd.props),
      nights: nights.map((n, i) => (i === 27 ? { ...n, leakage, mnf: r2(n.legit + leakage) } : n)),
      riseAt,
      riseLs,
      leads: leads.map((l) => l.id),
    };
  });
  balCache = out;
  return out;
}

export const dmaBalance = (name: string): DmaBalance | undefined => dmaBalances().find((b) => b.name === name || b.id === name);

// ───────────────────────────── Inlets & trunk flow ─────────────────────────────

export interface Inlet {
  dma: string;
  meter: string;
  prv: string;
  xy: XY;
  /** Unit vector pointing into the DMA. */
  dir: XY;
  flow: number;
}

function asset(id: string): XY | null {
  const f = LRData.assets.features.find((a) => a.properties.id === id);
  return f ? m(f.geometry.coordinates) : null;
}

export function inlets(): Inlet[] {
  return dmaBalances()
    .map((b) => {
      const prv = asset(b.prv);
      const met = asset(b.inlet);
      if (!prv || !met) return null;
      const L = dist(prv, met) || 1;
      return { dma: b.name, meter: b.inlet, prv: b.prv, xy: prv, dir: [(met[0] - prv[0]) / L, (met[1] - prv[1]) / L] as XY, flow: b.flowNow };
    })
    .filter((x): x is Inlet => !!x);
}

export interface TrunkFlow {
  from: string;
  to: string;
  path: XY[];
}

let flowCache: TrunkFlow[] | null = null;
/** Trunk-main paths from the service reservoir / booster stations to each DMA inlet. */
export function trunkFlows(): TrunkFlow[] {
  if (flowCache) return flowCache;
  const srcs = ['SR-01', 'PS-01', 'PS-02'].map((id) => ({ id, xy: asset(id) })).filter((s): s is { id: string; xy: XY } => !!s.xy);
  const out: TrunkFlow[] = [];
  inlets().forEach((inl) => {
    let best: TrunkFlow | null = null;
    let bl = Infinity;
    srcs.forEach((s) => {
      const p = st().mainRouter.route(s.xy, inl.xy) ?? [s.xy, inl.xy];
      const L = polyLength(p);
      if (L < bl) {
        bl = L;
        best = { from: s.id, to: inl.meter, path: p };
      }
    });
    if (best) out.push(best);
  });
  flowCache = out;
  return out;
}

// ───────────────────────────── Evidence links ─────────────────────────────

const evCache: Record<string, EvidenceLink[]> = {};

/** Map positions of the sensors / contacts / meters behind each evidence line (NET records have none). */
export function evidenceLinks(l: Lead): EvidenceLink[] {
  if (evCache[l.id]) return evCache[l.id];
  const D = LRData;
  const g = leadGeom(l.id);
  const c: XY = g ? g.xy : (l.xy as XY);
  const loggers = D.loggers.features.map((f) => ({ id: f.properties.id as string, t: f.properties.t as string, xy: m(f.geometry.coordinates) }));
  const taps = D.taps.features.map((f) => ({ smart: f.properties.smart === 1, nf: f.properties.nf === 1, xy: m(f.geometry.coordinates) }));
  const used = new Set<string>();
  const byDist = <T extends { xy: XY }>(arr: T[]) => [...arr].sort((a, b) => dist(a.xy, c) - dist(b.xy, c));
  const r = rng(hash(l.id + 'ev'));
  const off = (k: number): XY => {
    const a = r() * Math.PI * 2;
    return [c[0] + Math.cos(a) * (60 + k * 25), c[1] + Math.sin(a) * (60 + k * 25)];
  };
  const out: EvidenceLink[] = [];
  l.ev.forEach(([src, text], i) => {
    if (src === 'ACO') {
      const ids = text.match(/AL-\d{4}/g) ?? [l.logger.split(' ')[0]];
      const cand = byDist(loggers.filter((x) => x.t === 'Acoustic' && dist(x.xy, c) > 15));
      const picks: XY[] = [];
      ids.forEach((_, k) => {
        const p = cand.find((x) => {
          if (used.has(x.id)) return false;
          if (k === 0 || !picks.length) return true;
          const a = Math.atan2(picks[0][1] - c[1], picks[0][0] - c[0]);
          const b = Math.atan2(x.xy[1] - c[1], x.xy[0] - c[0]);
          return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) > 1.9;
        }) ?? cand.find((x) => !used.has(x.id));
        if (p) {
          used.add(p.id);
          picks.push(p.xy);
        } else picks.push(off(k));
      });
      ids.forEach((id, k) => out.push({ i, src, label: id, pts: [picks[k]] }));
    } else if (src === 'DMA') {
      const id = text.match(/PL-\d{4}/)?.[0];
      if (id) {
        const p = byDist(loggers.filter((x) => x.t === 'Pressure' && !used.has(x.id)))[0];
        if (p) used.add(p.id);
        out.push({ i, src, label: id, pts: [p ? p.xy : off(1)] });
      } else {
        const inl = inlets().find((x) => x.dma === l.dma);
        out.push({ i, src, label: (inl ? inl.meter : 'DMA meter') + ' night flow', pts: [inl ? inl.xy : off(2)] });
      }
    } else if (src === 'SAT') {
      out.push({ i, src, label: 'Sentinel-1 area', pts: [[(l.xy[0] as number) + 8, (l.xy[1] as number) - 6]] });
    } else if (src === 'CUST') {
      const n = Math.min(3, +(text.match(/^(\d+)/)?.[1] ?? 1));
      const near = byDist(taps.filter((t) => dist(t.xy, c) > 25 && dist(t.xy, c) < 140));
      const pts: XY[] = [];
      for (let k = 0; k < n; k++) pts.push(near[k * 3 + 1]?.xy ?? off(k));
      out.push({ i, src, label: n > 1 ? n + ' customer contacts' : 'Customer contact', pts });
    } else if (src === 'MTR') {
      const n = +(text.match(/^(\d+)/)?.[1] ?? 1);
      const nf = taps.find((t) => t.nf);
      const pts: XY[] =
        l.id === 'LR-2391' && nf ? [nf.xy] : byDist(taps.filter((t) => t.smart && dist(t.xy, c) > 12 && dist(t.xy, c) < 160)).slice(0, Math.min(4, n)).map((t) => t.xy);
      out.push({ i, src, label: n > 1 ? n + ' smart meters' : 'Smart meter', pts: pts.length ? pts : [off(1)] });
    }
  });
  evCache[l.id] = out;
  return out;
}

// ───────────────────────────── Draw tool analysis ─────────────────────────────

export interface AreaAnalysis {
  valves: { id: string; xy: XY }[];
  /** Pipe crossings with no sluice valve within 45 m (records need checking). */
  unvalved: number;
  loggers: string[];
  props: number;
  smart: number;
  critical: { id: string; t: string; label: string }[];
  leads: string[];
  dma: string | null;
  pipeM: number;
  shareLs: number;
  sharePct: number;
  areaHa: number;
}

export function analyseArea(poly: XY[], areaM2: number): AreaAnalysis {
  const D = LRData;
  const s = st();
  const inside = (p: XY) => pointInPoly(p, poly);
  const sv = D.assets.features.filter((f) => f.properties.t === 'sv').map((f) => ({ id: f.properties.id as string, xy: m(f.geometry.coordinates) }));
  const valves = new Map<string, XY>();
  let unvalved = 0;
  const lenBy = s.dmaNames.map(() => 0);
  s.pipes.forEach((p) => {
    for (let i = 1; i < p.pts.length; i++) {
      const a = p.pts[i - 1];
      const b = p.pts[i];
      for (let k = 0; k < poly.length; k++) {
        const x = segIntersect(a, b, poly[k], poly[(k + 1) % poly.length]);
        if (!x) continue;
        let best: { id: string; xy: XY } | null = null;
        let bd = 45;
        sv.forEach((v) => {
          const d = dist(v.xy, x);
          if (d < bd) {
            bd = d;
            best = v;
          }
        });
        const bv = best as { id: string; xy: XY } | null;
        if (bv) valves.set(bv.id, bv.xy);
        else unvalved++;
      }
      const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (inside(mid)) {
        const k = dmaIndexAt(mid);
        if (k >= 0) lenBy[k] += dist(a, b);
      }
    }
  });
  const tapsIn = D.taps.features.filter((f) => inside(m(f.geometry.coordinates)));
  const k = lenBy.indexOf(Math.max(...lenBy));
  const dma = lenBy[k] > 0 ? s.dmaNames[k] : null;
  const bal = dma ? dmaBalance(dma) : undefined;
  const leadsIn = D.leads.filter((l) => inside(leadGeom(l.id)?.xy ?? (l.xy as XY)));
  let shareLs = 0;
  if (bal && dma) {
    const frac = lenBy[k] / (s.pipeLenByDma[k] || 1);
    shareLs = leadsIn.filter((l) => l.dma === dma).reduce((a, l) => a + leadExtra(l.id).loss, 0) + (bal.base + bal.unexplained) * frac;
  }
  return {
    valves: [...valves].map(([id, xy]) => ({ id, xy })),
    unvalved,
    loggers: D.loggers.features.filter((f) => inside(m(f.geometry.coordinates))).map((f) => f.properties.id),
    props: tapsIn.length,
    smart: tapsIn.filter((f) => f.properties.smart === 1).length,
    critical: D.critical.features.filter((f) => inside(m(f.geometry.coordinates))).map((f) => ({ id: f.properties.id, t: f.properties.t, label: f.properties.label })),
    leads: leadsIn.map((l) => l.id),
    dma,
    pipeM: Math.round(lenBy.reduce((a, b) => a + b, 0)),
    shareLs: r2(shareLs),
    sharePct: bal ? Math.round((shareLs / bal.leakage) * 100) : 0,
    areaHa: Math.round(areaM2 / 1000) / 10,
  };
}

// ───────────────────────────── Day plans ─────────────────────────────

const fmtT = (min: number) => {
  const h = Math.floor(min / 60);
  return String(h).padStart(2, '0') + ':' + String(Math.round(min % 60)).padStart(2, '0');
};

/** Pipe segments to walk inside a lead's search area (≤ 55 m each). */
export function searchSegments(id: string): Segment[] {
  const s = st();
  const g = s.geom[id];
  if (!g) return [];
  let parts: XY[][] = [];
  if (g.precision === 'run' && g.run) parts = [g.run];
  else if (g.precision === 'point') {
    const p = s.pipes.find((x) => x.id === g.pipeId);
    if (p) {
      const n = nearestOnLine(p.pts, g.xy);
      parts = [sliceLine(p.pts, Math.max(0, n.along - 15), n.along + 15)];
    }
  } else s.pipes.forEach((p) => parts.push(...clipLineToCircle(p.pts, g.xy, g.r)));
  const segs: Segment[] = [];
  parts
    .filter((p) => polyLength(p) > 8)
    .forEach((p) => chunkLine(p, 55).forEach((c) => segs.push({ id: id + '-S' + (segs.length + 1), pts: c, len: Math.round(polyLength(c)) })));
  return segs;
}

export function listenPoints(id: string): ListenPoint[] {
  const g = leadGeom(id);
  if (!g) return [];
  const c = g.xy;
  const R = g.precision === 'run' ? 75 : g.precision === 'point' ? 40 : g.r + 15;
  const all = LRData.assets.features
    .filter((f) => f.properties.t === 'sv' || f.properties.t === 'hyd')
    .map((f) => ({ id: f.properties.id as string, t: f.properties.t as 'sv' | 'hyd', xy: m(f.geometry.coordinates) }))
    .sort((a, b) => dist(a.xy, c) - dist(b.xy, c));
  const inn = all.filter((a) => dist(a.xy, c) <= R).slice(0, 5);
  return inn.length >= 2 ? inn : all.slice(0, 2);
}

const surveyMin = (id: string, segs: Segment[]): number => {
  if (leadExtra(id).precision === 'point') return 20;
  const L = segs.reduce((a, s) => a + s.len, 0);
  return Math.round((15 + (L / 100) * 10) / 5) * 5;
};

const planCache: Record<string, DayPlan> = {};

/** Visit order (nearest neighbour + 2-opt), street-following legs and timings for one technician. */
export function dayPlan(techId: string): DayPlan {
  if (planCache[techId]) return planCache[techId];
  const tech = TECHNICIANS.find((t) => t.id === techId) ?? TECHNICIANS[0];
  const ids = LRData.leads.filter((l) => tech.patch.includes(l.dma) && leadExtra(l.id).side === 'network').map((l) => l.id);
  const P = (id: string) => leadGeom(id)?.xy ?? [0, 0];
  // nearest neighbour from the depot
  const order: string[] = [];
  let cur: XY = tech.start.xy;
  const left = [...ids];
  while (left.length) {
    left.sort((a, b) => dist(P(a), cur) - dist(P(b), cur));
    const n = left.shift()!;
    order.push(n);
    cur = P(n);
  }
  const tour = (o: string[]) => o.reduce((a, id, i) => a + dist(i ? P(o[i - 1]) : tech.start.xy, P(id)), 0);
  for (let pass = 0; pass < 3; pass++)
    for (let i = 0; i < order.length - 1; i++)
      for (let j = i + 1; j < order.length; j++) {
        const nx = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
        if (tour(nx) < tour(order) - 1) order.splice(0, order.length, ...nx);
      }
  let t = 9 * 60 + 30;
  let prev: XY = tech.start.xy;
  const stops: PlanStop[] = order.map((id) => {
    const route = st().streetRouter.route(prev, P(id)) ?? [prev, P(id)];
    const travelM = Math.round(polyLength(route));
    const travelMin = Math.max(4, Math.round(((travelM / 1000 / 14) * 60 + 4)));
    const segments = searchSegments(id);
    const sm = surveyMin(id, segments);
    const arrive = t + travelMin;
    t = arrive + sm;
    prev = P(id);
    return { lead: id, arrive: fmtT(arrive), leave: fmtT(t), travelMin, travelM, surveyMin: sm, route, segments, listen: listenPoints(id) };
  });
  const plan: DayPlan = {
    tech,
    stops,
    travelMin: stops.reduce((a, s) => a + s.travelMin, 0),
    travelM: stops.reduce((a, s) => a + s.travelM, 0),
    surveyMin: stops.reduce((a, s) => a + s.surveyMin, 0),
    finish: fmtT(t),
  };
  planCache[techId] = plan;
  return plan;
}

export const techForLead = (id: string): Technician | undefined => {
  const l = LRData.leads.find((x) => x.id === id);
  return l && leadExtra(id).side === 'network' ? TECHNICIANS.find((t) => t.patch.includes(l.dma)) : undefined;
};

/** Remaining search area: buffered hull around the pipe still to be checked. */
export function remainingArea(segs: Segment[], checked: Record<string, boolean>): LngLat[] | null {
  const pts = segs.filter((s) => !checked[s.id]).flatMap((s) => s.pts);
  if (!pts.length) return null;
  return closeRing(bufferedHull(pts, 14).map(toLL));
}

// ───────────────────────────── Repair hand-off ─────────────────────────────

export interface RepairJob {
  id: string;
  lead: string;
  crew: string;
  crewLead: string;
  dig: LngLat;
  digStreet: string;
  valves: string[];
  props: number;
  critical: string[];
  created: string;
}

export function makeRepairJob(l: Lead, crew: { id: string; lead: string }): RepairJob {
  const g = leadGeom(l.id);
  return {
    id: 'RJ-' + l.id.slice(3),
    lead: l.id,
    crew: crew.id,
    crewLead: crew.lead,
    dig: toLL(g ? g.xy : (l.xy as XY)),
    digStreet: l.street,
    valves: l.iso ? l.iso.valves.map((v) => v.id) : [],
    props: l.iso ? l.iso.props : 0,
    critical: l.iso ? l.iso.critical.map((c) => c.label) : [],
    created: '09:14',
  };
}

// ───────────────────────────── Buried services (dig cutaway) ─────────────────────────────

export interface BuriedKind {
  k: 'gas' | 'elec' | 'tel';
  label: string;
  detail: string;
  color: string;
  depth: number;
}

/** UK utility colour conventions (NJUG): gas yellow, electricity red, telecoms green; water main blue. */
export const BURIED: BuriedKind[] = [
  { k: 'gas', label: 'Gas', detail: 'LP main, 180 mm PE', color: '#eab308', depth: 0.75 },
  { k: 'elec', label: 'Electricity', detail: 'LV cable, 11 kV duct', color: '#e11d48', depth: 0.6 },
  { k: 'tel', label: 'Telecoms', detail: 'Fibre duct, 2-way', color: '#16a34a', depth: 0.4 },
];

/** Cover to the crown of the water main (m), by material and age. */
export const mainCover = (pipe: string): number => (/cast iron/.test(pipe) ? 1.1 : /asbestos/.test(pipe) ? 1.0 : /ductile/.test(pipe) ? 0.95 : 0.9);

function offsetLine(pts: XY[], d: number): XY[] {
  return pts.map((p, k) => {
    const a = pts[Math.max(0, k - 1)];
    const b = pts[Math.min(pts.length - 1, k + 1)];
    const L = dist(a, b) || 1;
    return [p[0] - ((b[1] - a[1]) / L) * d, p[1] + ((b[0] - a[0]) / L) * d];
  });
}

function ribbon(pts: XY[], w: number): LngLat[] {
  const A = offsetLine(pts, w / 2);
  const B = offsetLine(pts, -w / 2).reverse();
  return closeRing([...A, ...B].map(toLL));
}

/**
 * Simulated buried services around a lead's dig point, as 3D ribbons for the cutaway (ground slab top = 12,
 * vertical exaggeration ×9, matching the existing pipes-3d layer). Real source: NUAR.
 */
export function buriedServicesFC(id: string): FC {
  const s = st();
  const g = s.geom[id];
  const p = g && s.pipes.find((x) => x.id === g.pipeId);
  if (!g || !p) return fc([]);
  const n = nearestOnLine(p.pts, g.xy);
  const run = sliceLine(p.pts, Math.max(0, n.along - 70), n.along + 70);
  if (run.length < 2) return fc([]);
  const G = 12;
  const EX = 9;
  const feats: FC['features'] = [];
  const add = (k: string, color: string, pts: XY[], w: number, depth: number, h: number) =>
    feats.push({ type: 'Feature', properties: { k, color, base: G - depth * EX - h, top: G - depth * EX }, geometry: { type: 'Polygon', coordinates: [ribbon(pts, w)] } });
  add('gas', BURIED[0].color, offsetLine(run, 3.2), 1.5, BURIED[0].depth, 0.9);
  add('elec', BURIED[1].color, offsetLine(run, -3.4), 1.3, BURIED[1].depth, 0.7);
  add('tel', BURIED[2].color, offsetLine(run, 5.6), 1.3, BURIED[2].depth, 0.6);
  // service crossings near the dig point: a gas service and an electricity feed to properties
  const a = nearestOnLine(run, g.xy).along;
  [
    [a - 9, 'gas', BURIED[0], 0.5],
    [a + 7, 'elec', BURIED[1], 0.45],
  ].forEach(([at, k, b, w]) => {
    const q = sliceLine(run, Math.max(0, (at as number) - 0.5), (at as number) + 0.5);
    if (q.length < 2) return;
    const dx = q[1][0] - q[0][0];
    const dy = q[1][1] - q[0][1];
    const L = Math.hypot(dx, dy) || 1;
    const c = q[0];
    const cross: XY[] = [[c[0] - (dy / L) * 9, c[1] + (dx / L) * 9], [c[0] + (dy / L) * 9, c[1] - (dx / L) * 9]];
    const bk = b as BuriedKind;
    add(k as string, bk.color, cross, w as number, bk.depth - 0.1, 0.5);
  });
  return fc(feats);
}
