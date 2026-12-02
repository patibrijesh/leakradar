// Public shapes of the simulated Leak Radar dataset (lrData) and map controller (lrMap).
import type { Map as MLMap } from 'maplibre-gl';

export type LeadSource = 'ACO' | 'DMA' | 'SAT' | 'CUST' | 'MTR';
export type LngLat = [number, number];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FC = { type: 'FeatureCollection'; features: any[] };

export interface IsolationPlan {
  r: number;
  valves: { id: string; d: number; c: LngLat }[];
  props: number;
  smart: number;
  critical: { t: 'H' | 'D' | 'C' | 'S'; label: string; id: string }[];
  zone: FC;
  pts: FC;
}

export interface Lead {
  id: string;
  score: number;
  d: number;
  src: LeadSource[];
  reason: string;
  pipe: string;
  logger: string;
  ev: [src: string, text: string, pts: number][];
  sim: number[];
  fit: string;
  burst: 'High' | 'Medium' | 'Low';
  xy: [number, number];
  c: LngLat;
  dma: string;
  street: string;
  iso?: IsolationPlan;
}

export interface LRDataset {
  center: LngLat;
  ll: (x: number, y: number) => LngLat;
  toM: (c: LngLat) => [number, number];
  style: string;
  leads: Lead[];
  dmaList: { name: string; cx: number; cy: number }[];
  pipes: FC;
  pipePolys: FC;
  dmas: FC;
  dmaEdges: FC;
  loggers: FC;
  assets: FC;
  services: FC;
  taps: FC;
  pma: FC;
  critical: FC;
  area: FC;
  /** True when the OSM tiles were unavailable and the deterministic synthetic street grid was used. */
  synthetic: boolean;
  /** Synthetic street centre-lines (offline fallback only; empty when real OSM roads are used). */
  streets: FC;
  circle: (xy: [number, number], r: number, n?: number) => LngLat[][];
  pressureCells: (l: Lead) => FC;
  leadPts: () => FC;
  leadCols: () => FC;
  satFlags: () => FC;
  /** Resolves once the simulated network has been generated from the OSM street tiles. */
  ready: Promise<LRDataset>;
}

export type MapView = 'map' | '3d' | 'cutaway';
export type LayerKey =
  | 'pipes' | 'loggers' | 'dma' | 'sat' | 'sim' | 'buildings' | 'assets'
  | 'valves' | 'services' | 'pma' | 'critical' | 'iso';

export interface MapOptions {
  iso?: boolean;
  onSelect?: (id: string) => void;
  onAsset?: (props: Record<string, unknown>) => void;
  onPipe?: (props: Record<string, unknown>) => void;
  onLogger?: (props: Record<string, unknown>) => void;
  onReady?: () => void;
}

export interface MapController {
  map: MLMap;
  select: (id: string, fly?: boolean) => void;
  setView: (v: MapView) => void;
  setLayer: (k: LayerKey, on: boolean) => void;
  setIsolation: (on: boolean) => void;
  zoom: (d: number) => void;
  resetNorth: () => void;
  resize: () => void;
  destroy: () => void;
}
