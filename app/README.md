# Leak Radar — app

React + TypeScript + Vite implementation of the HTML prototypes in `../project`.

## Run

```sh
npm install
npm run dev      # http://localhost:5173/review
npm run build
```

## Status

| Screen | Route | Status |
| --- | --- | --- |
| Weekly review (`Weekly Review.dc.html`) | `/review` | Done, pixel-matched to the prototype at 1440px |
| App rail (`App Rail.dc.html`) | all pages | Done |
| Worklist, Crews, Outcomes, Job packs, Loggers | `/`, `/crews`, … | Placeholder |

Data is the simulated demo data from `lr-ops.js`, ported to `src/data/lrOps.ts`.

### Deviation from the prototype

The expanded rail's "Leak Radar / Network operations" brand link used `display:inline` on a
flex-column link, so both lines ran together and were clipped. It is rendered as a two-line
flex column here.
