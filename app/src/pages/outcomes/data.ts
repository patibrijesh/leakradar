// Jobs awaiting an outcome and the result options on the Record outcome screen (from the design prototype).

export interface PendingJob {
  id: string;
  dma: string;
  street: string;
  crew: string;
  pipe: string;
  score: number;
  /** District meter the night flow is read from. */
  meter: string;
  /** Night flow before repair (l/s). */
  before: number;
  tag: string;
}

export const JOBS: PendingJob[] = [
  { id: 'LR-2417', dma: 'Kennington', street: 'Kennington Lane', crew: 'Crew 2', pipe: '150 mm cast iron · 1934', score: 87, meter: 'DM-04', before: 3.42, tag: 'En route' },
  { id: 'LR-2409', dma: 'Walworth', street: 'Penton Place', crew: 'Crew 1', pipe: '125 mm ductile iron · 1968', score: 81, meter: 'DM-07', before: 2.96, tag: 'On site' },
  { id: 'LR-2421', dma: 'Camberwell', street: 'Camberwell New Road', crew: 'Crew 3', pipe: '100 mm PVC · 1987', score: 74, meter: 'DM-11', before: 1.88, tag: 'Assigned' },
  { id: 'LR-2425', dma: 'Kennington', street: 'Cleaver Square', crew: 'Crew 4', pipe: '100 mm PE · 2004', score: 63, meter: 'DM-04', before: 3.1, tag: 'Assigned' },
];

export type FindKey = 'leak' | 'none' | 'cust' | 'other';
export type FindLabel = 'Leak confirmed' | 'No leak found' | 'Customer-side' | 'Other utility';

export const FIND: [key: FindKey, label: FindLabel, sub: string][] = [
  ['leak', 'Leak confirmed', 'Repaired on site'],
  ['none', 'No leak found', 'Ground and fittings checked'],
  ['cust', 'Customer-side', 'Supply pipe on private land'],
  ['other', 'Other utility', 'Sewer, drainage or another network'],
];

/** Result pill colours: [background, ink]. */
export const FC: Record<FindLabel, [string, string]> = {
  'Leak confirmed': ['#dcfce7', '#166534'],
  'No leak found': ['#f1f5f9', '#475569'],
  'Customer-side': ['#fef3c7', '#92400e'],
  'Other utility': ['#ede9fe', '#5b21b6'],
};

export const ASSETS = ['Main', 'Service pipe', 'Fitting / ferrule', 'Valve', 'Hydrant'];
export const FAILURES = ['Circumferential crack', 'Longitudinal split', 'Joint failure', 'Corrosion pit', 'Ferrule leak', 'Gland leak'];
export const REPAIRS = ['Repair clamp', 'Collar repair', 'Section replaced', 'Joint remade', 'Ferrule replaced'];
export const SURFACES = ['Carriageway', 'Footway', 'Verge', 'Private land'];
export const REINSTATEMENTS = ['Interim', 'Permanent', 'Not required'];
