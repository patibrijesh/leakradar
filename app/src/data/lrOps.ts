// Simulated operations data for Leak Radar demo screens (outcomes, review, crews, loggers, pipe history).
// Ported 1:1 from the design prototype's lr-ops.js. Replace with real API data in production.

export type SourceKey = 'ACO' | 'DMA' | 'SAT' | 'CUST' | 'MTR';

export interface Week {
  w: string;
  from: string;
  det: number;
  sent: number;
  conf: number;
  fa: number;
  saved: number;
  partial?: boolean;
}

export interface SourceStat {
  k: SourceKey;
  label: string;
  sent: number;
  conf: number;
}

export interface DmaStat {
  name: string;
  sent: number;
  conf: number;
  saved: number;
}

export type OutcomeResult = 'Leak confirmed' | 'No leak found' | 'Customer-side';

export interface Outcome {
  id: string;
  date: string;
  dma: string;
  street: string;
  crew: string;
  found: OutcomeResult;
  type: string;
  asset: string;
  flow: number;
  score: number;
}

export interface Crew {
  id: string;
  lead: string;
  size: number;
  van: string;
  status: 'On site' | 'Travelling' | 'Available';
  job: string;
  street: string;
  eta: string;
  permit: string;
  skills: string[];
}

export interface LoggerHealth {
  id: string;
  t: 'Acoustic' | 'Pressure';
  dma: string;
  st: string;
  bat: number;
  last: string;
  fixed: boolean;
  sig: number;
}

export interface BurstEvent {
  date: string;
  y: number;
  type: string;
  fix: string;
}

export interface PipeHistory {
  dia: string;
  mat: string;
  year: number;
  age: number;
  length: number;
  bursts: BurstEvent[];
  rate: number;
  trend: number[];
}

const hash = (s: string): number => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};

const rnd = (seed: number) => {
  let x = seed || 1;
  return () => (
    (x = Math.imul(x ^ (x >>> 15), 2246822507) ^ Math.imul(x ^ (x >>> 13), 3266489909)),
    ((x ^= x >>> 16) >>> 0) / 4294967296
  );
};

export const firstSeenH: Record<string, number> = {
  'LR-2417': 6, 'LR-2409': 20, 'LR-2421': 31, 'LR-2398': 52, 'LR-2425': 12,
  'LR-2402': 74, 'LR-2430': 98, 'LR-2391': 121, 'LR-2433': 140, 'LR-2415': 160,
};

const MAT: Record<string, string> = {
  'cast iron': 'Cast iron', 'ductile iron': 'Ductile iron', PVC: 'PVC', PE: 'PE', 'asbestos cement': 'Asbestos cement',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function pipeHistory(lead: { id: string; pipe?: string; len?: number }): PipeHistory {
  const r = rnd(hash(lead.id));
  const m = (lead.pipe || '').match(/(\d+) mm (.+) · (\d{4})/) || [];
  const yr = +m[3] || 1960;
  const age = 2026 - yr;
  const n = Math.min(5, Math.round(age / 22 + r() * 2));
  const types = ['Circumferential crack', 'Joint failure', 'Ferrule leak', 'Corrosion pit', 'Longitudinal split'];
  const fix = ['Repair clamp', 'Joint replaced', 'Ferrule replaced', 'Section cut out, 1.2 m', 'Collar repair'];
  const ev: BurstEvent[] = [];
  for (let i = 0; i < n; i++) {
    const y = 2025 - Math.floor(r() * Math.max(4, age / 2));
    const mo = 1 + Math.floor(r() * 12);
    const k = Math.floor(r() * types.length);
    ev.push({ date: MONTHS[mo - 1] + ' ' + y, y: y * 12 + mo, type: types[k], fix: fix[k] });
  }
  ev.sort((a, b) => b.y - a.y);
  const rate = +(n / Math.max(1, (lead.len || 420) / 1000) / Math.max(1, age / 10)).toFixed(2);
  return {
    dia: m[1] || '—',
    mat: MAT[m[2]] || m[2] || '—',
    year: yr,
    age,
    length: Math.round(240 + r() * 520),
    bursts: ev,
    rate,
    trend: [...Array(10)].map((_, i) => +(0.15 + i * 0.02 * (age / 40) + r() * 0.12).toFixed(2)),
  };
}

export const weeks: Week[] = [
  { w: 'W44', from: '27 Oct', det: 31, sent: 14, conf: 10, fa: 4, saved: 0.42 },
  { w: 'W45', from: '3 Nov', det: 28, sent: 13, conf: 9, fa: 4, saved: 0.38 },
  { w: 'W46', from: '10 Nov', det: 35, sent: 17, conf: 13, fa: 4, saved: 0.61 },
  { w: 'W47', from: '17 Nov', det: 33, sent: 15, conf: 12, fa: 3, saved: 0.55 },
  { w: 'W48', from: '24 Nov', det: 38, sent: 19, conf: 16, fa: 3, saved: 0.74 },
  { w: 'W49', from: '1 Dec', det: 10, sent: 4, conf: 2, fa: 0, saved: 0.09, partial: true },
];

export const bySource: SourceStat[] = [
  { k: 'ACO', label: 'Acoustic', sent: 41, conf: 31 },
  { k: 'DMA', label: 'Flow & pressure', sent: 36, conf: 21 },
  { k: 'SAT', label: 'Satellite', sent: 18, conf: 7 },
  { k: 'CUST', label: 'Customer', sent: 22, conf: 15 },
  { k: 'MTR', label: 'Smart meter', sent: 12, conf: 10 },
];

/**
 * Find-and-fix funnel per week, aligned with `weeks` by `w`.
 * det = leads raised, inv = investigated by a leak technician (= weeks.sent),
 * pin = pinpointed, dug = excavated, conf = leak confirmed (= weeks.conf).
 * Dry holes = dug − conf. For complete weeks weeks.fa = (inv − pin) + (dug − conf).
 * cust = customer-side leaks found at investigation (a subset of inv − pin), routed to letters.
 * W49 is partial: one pinpointed lead is still awaiting excavation.
 */
export interface FunnelWeek {
  w: string;
  det: number;
  inv: number;
  pin: number;
  dug: number;
  conf: number;
  cust: number;
}

export const funnel: FunnelWeek[] = [
  { w: 'W44', det: 31, inv: 14, pin: 11, dug: 11, conf: 10, cust: 2 },
  { w: 'W45', det: 28, inv: 13, pin: 11, dug: 11, conf: 9, cust: 1 },
  { w: 'W46', det: 35, inv: 17, pin: 14, dug: 14, conf: 13, cust: 2 },
  { w: 'W47', det: 33, inv: 15, pin: 14, dug: 14, conf: 12, cust: 1 },
  { w: 'W48', det: 38, inv: 19, pin: 17, dug: 17, conf: 16, cust: 1 },
  { w: 'W49', det: 10, inv: 4, pin: 3, dug: 2, conf: 2, cust: 0 },
];

/**
 * Water saved per evidence source over the last 6 weeks. Each confirmed leak's saving and each
 * lead sent is split equally between the sources that contributed evidence, so `saved` sums to the
 * 6-week total of weeks.saved (2.79 Ml/d) and `sentShare` sums to the 6-week leads sent (82).
 */
export interface SourceSaved {
  k: SourceKey;
  label: string;
  saved: number;
  sentShare: number;
}

export const savedBySource: SourceSaved[] = [
  { k: 'ACO', label: 'Acoustic', saved: 0.98, sentShare: 26.5 },
  { k: 'DMA', label: 'Flow & pressure', saved: 0.71, sentShare: 21 },
  { k: 'SAT', label: 'Satellite', saved: 0.24, sentShare: 9.5 },
  { k: 'CUST', label: 'Customer', saved: 0.44, sentShare: 15 },
  { k: 'MTR', label: 'Smart meter', saved: 0.42, sentShare: 10 },
];

export const byDma: DmaStat[] = [
  { name: 'Kennington', sent: 24, conf: 19, saved: 0.81 },
  { name: 'Walworth', sent: 21, conf: 15, saved: 0.62 },
  { name: 'Camberwell', sent: 18, conf: 12, saved: 0.47 },
  { name: 'Oval', sent: 15, conf: 10, saved: 0.39 },
];

export const outcomes: Outcome[] = [
  { id: 'LR-2388', date: '1 Dec', dma: 'Kennington', street: 'Cleaver Square', crew: 'Crew 2', found: 'Leak confirmed', type: 'Joint failure', asset: 'Main', flow: 0.21, score: 83 },
  { id: 'LR-2385', date: '1 Dec', dma: 'Oval', street: 'Harleyford Road', crew: 'Crew 4', found: 'Leak confirmed', type: 'Ferrule leak', asset: 'Service', flow: 0.06, score: 72 },
  { id: 'LR-2381', date: '28 Nov', dma: 'Walworth', street: 'Penton Place', crew: 'Crew 1', found: 'No leak found', type: '—', asset: '—', flow: 0, score: 57 },
  { id: 'LR-2379', date: '28 Nov', dma: 'Camberwell', street: 'Camberwell New Road', crew: 'Crew 3', found: 'Leak confirmed', type: 'Circumferential crack', asset: 'Main', flow: 0.34, score: 91 },
  { id: 'LR-2374', date: '27 Nov', dma: 'Kennington', street: 'Kennington Road', crew: 'Crew 2', found: 'Customer-side', type: 'Supply pipe leak', asset: 'Customer', flow: 0.03, score: 49 },
  { id: 'LR-2370', date: '27 Nov', dma: 'Oval', street: 'Clapham Road', crew: 'Crew 5', found: 'Leak confirmed', type: 'Corrosion pit', asset: 'Main', flow: 0.12, score: 78 },
  { id: 'LR-2366', date: '26 Nov', dma: 'Walworth', street: 'Manor Place', crew: 'Crew 1', found: 'Leak confirmed', type: 'Stop tap leak', asset: 'Fitting', flow: 0.04, score: 64 },
  { id: 'LR-2361', date: '25 Nov', dma: 'Camberwell', street: 'Wyndham Road', crew: 'Crew 3', found: 'No leak found', type: '—', asset: '—', flow: 0, score: 52 },
];

export const crews: Crew[] = [
  { id: 'Crew 1', lead: 'M. Patel', size: 3, van: 'LV-31', status: 'On site', job: 'LR-2366 follow-up', street: 'Manor Place', eta: '—', permit: 'Granted', skills: ['Excavation', 'Mains'] },
  { id: 'Crew 2', lead: 'S. Hughes', size: 2, van: 'LV-18', status: 'Travelling', job: 'LR-2417', street: 'Kennington Lane', eta: '09:42', permit: 'Pending', skills: ['Leak location', 'Acoustic'] },
  { id: 'Crew 3', lead: 'R. Adeyemi', size: 3, van: 'LV-07', status: 'Available', job: '—', street: 'Depot · Camberwell', eta: '—', permit: '—', skills: ['Excavation', 'Mains', 'Traffic mgmt'] },
  { id: 'Crew 4', lead: 'L. Brennan', size: 2, van: 'LV-22', status: 'On site', job: 'LR-2385 reinstatement', street: 'Harleyford Road', eta: '—', permit: 'Granted', skills: ['Services', 'Meters'] },
  { id: 'Crew 5', lead: 'K. Nowak', size: 2, van: 'LV-14', status: 'Available', job: '—', street: 'Oval', eta: '—', permit: '—', skills: ['Leak location', 'Correlator'] },
];

function makeLoggers(): LoggerHealth[] {
  const r = rnd(77);
  const out: LoggerHealth[] = [];
  const ST = ['Healthy', 'Healthy', 'Healthy', 'Healthy', 'Healthy', 'Low battery', 'Stale data', 'Offline'];
  for (let i = 0; i < 28; i++) {
    const t = i % 3 === 2 ? 'Pressure' : 'Acoustic';
    const id = (t === 'Acoustic' ? 'AL-0' : 'PL-0') + (300 + i * 2 + Math.floor(r() * 2));
    const st = ST[Math.floor(r() * ST.length)];
    const bat = st === 'Low battery' ? Math.round(6 + r() * 10) : Math.round(38 + r() * 60);
    const last = st === 'Offline' ? Math.round(30 + r() * 40) + ' h' : st === 'Stale data' ? Math.round(6 + r() * 14) + ' h' : Math.round(2 + r() * 13) + ' min';
    out.push({ id, t, dma: ['Kennington', 'Walworth', 'Camberwell', 'Oval'][i % 4], st, bat, last, fixed: r() > 0.4, sig: st === 'Offline' ? 0 : Math.round(1 + r() * 3) });
  }
  return out;
}

export const loggers: LoggerHealth[] = makeLoggers();

export const phone = (i: number): string => '020 7946 0' + String(120 + i * 37).slice(-3);
