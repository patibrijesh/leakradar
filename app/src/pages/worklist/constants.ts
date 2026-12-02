// Static tables for the Worklist / Radar / 3D twin screen (ported from Leak Radar Twin.dc.html).
import type { LayerKey, LeadSource } from '../../lib/types';

export type BandKey = 'act' | 'inv' | 'mon';

export interface Band {
  key: BandKey;
  label: string;
  range: string;
  min: number;
  color: string;
  tint: string;
  ink: string;
}

export const BANDS: Band[] = [
  { key: 'act', label: 'Act now', range: '75+', min: 75, color: '#dc2626', tint: '#fef2f2', ink: '#b91c1c' },
  { key: 'inv', label: 'Investigate', range: '55–74', min: 55, color: '#d97706', tint: '#fffbeb', ink: '#b45309' },
  { key: 'mon', label: 'Monitor', range: 'below 55', min: 0, color: '#64748b', tint: '#f1f5f9', ink: '#475569' },
];

export const band = (s: number): Band => BANDS.find((b) => s >= b.min) ?? BANDS[2];

/** Short captions for the collapsed worklist rail. */
export const BAND_SHORT: Record<BandKey, string> = { act: 'Act', inv: 'Check', mon: 'Watch' };

export const SRC: [LeadSource, string][] = [
  ['ACO', 'Acoustic'],
  ['DMA', 'Flow'],
  ['SAT', 'Satellite'],
  ['CUST', 'Customer'],
  ['MTR', 'Smart meter'],
];

export const CC_ACTION: Record<'H' | 'D' | 'C' | 'S', string> = {
  H: 'Notify site manager before shutdown. Arrange alternative supply.',
  D: 'Priority Services Register. Deliver bottled water before shut-off.',
  C: 'Priority Services Register. Give 24 h notice and bottled water.',
  S: 'Notify head teacher. Schedule outside school hours.',
};

export type Decision = 'crew' | 'watch' | 'dismiss' | 'letter';

/** Decision status pill: [label, background, ink]. */
export const STATUS: Record<Decision, [string, string, string]> = {
  crew: ['With crew', '#dbeafe', '#1d4ed8'],
  watch: ['Watching', '#f1f5f9', '#475569'],
  dismiss: ['Dismissed', '#f1f5f9', '#94a3b8'],
  letter: ['Letter sent', '#f0fdfa', '#0f766e'],
};

/** Customer-side (supply pipe) lane colours. */
export const CUSTOMER_TONE = { color: '#0d9488', tint: '#f0fdfa', ink: '#0f766e' };

export type TwinLayer = Exclude<LayerKey, 'iso'>;

export const LAYERS: [TwinLayer, string][] = [
  ['buildings', 'Buildings'],
  ['pipes', 'Pipes'],
  ['loggers', 'Loggers'],
  ['dma', 'DMA boundaries'],
  ['sat', 'Satellite flags'],
  ['sim', 'Pressure simulation'],
  ['assets', 'Network assets'],
  ['valves', 'Sluice, air & washout valves'],
  ['services', 'Services & meters'],
  ['pma', 'PMA boundary'],
  ['critical', 'Critical customers'],
];

export const DEFAULT_LAYERS: Record<TwinLayer, boolean> = {
  pipes: true, loggers: true, dma: true, sat: true, sim: false, buildings: true,
  assets: true, valves: true, services: true, pma: true, critical: true,
};

export const TWIN_MODES: ['map' | '3d' | 'cutaway', string][] = [
  ['map', 'Map'],
  ['3d', '3D'],
  ['cutaway', 'Cutaway'],
];

/** Segmented-tab look shared by the Radar/3D twin switch and the twin mode switch. */
export const tabStyle = (on: boolean) => ({
  background: on ? '#ffffff' : 'transparent',
  color: on ? '#0f172a' : '#475569',
  boxShadow: on ? '0 1px 2px rgba(15,23,42,.12)' : 'none',
});

/** Sweep period (s) and whether the sweep animates (prototype props `sweepSeconds`, `sweep`). */
export const SWEEP_SECONDS = 8;
export const SWEEP_ON = true;
