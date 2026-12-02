// App routes. Only the Weekly review screen is implemented so far; the rest are
// reserved for the other screens in the design handoff.
export const ROUTES = {
  worklist: '/',
  twin: '/?view=twin',
  assistant: '/?ai=1',
  crews: '/crews',
  outcomes: '/outcomes',
  jobpack: '/job-packs',
  loggers: '/loggers',
  review: '/review',
} as const;
