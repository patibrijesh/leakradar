# Leak Radar — app

React + TypeScript + Vite implementation of the HTML prototypes in `../project`, extended with
map-centred leakage features for a UK water demo. All data is simulated.

## Run

```sh
npm install
npm run dev      # http://localhost:5173/
npm run build
```

Map tiles come from `tiles.openfreemap.org`. If that host is unreachable, the Worklist falls back to
a fixed-seed synthetic street grid around Kennington. The header then reads "offline street grid"
rather than "OSM streets".

## Screens

| Screen | Route | Source |
| --- | --- | --- |
| Worklist (+ Network, Day plan, Radar, 3D twin tabs) | `/` | Design, extended |
| 3D twin | `/?view=twin` | Design, extended (dig cutaway) |
| Assistant | `/?ai=1` | Design (model call is a placeholder) |
| Crews | `/crews` | Design |
| Record outcome | `/outcomes` | Design |
| Job packs | `/job-packs` | Design |
| Logger health | `/loggers` | Design |
| Weekly review | `/review` | Design, extended |
| App rail | all pages | Design |

## Changelog: what follows the design and what is new

### Follows the design exactly
- App rail, Crews, Record outcome, Job packs, Logger health: ported from the `.dc.html` prototypes
  and pixel-checked at 1440 px.
- Weekly review: KPI row, leads-per-week chart, hit rate by source, DMA table and outcomes table
  are pixel-matched to the prototype.
- Worklist radar, detail panel, isolation plan, 3D twin map/3D views and the assistant panel keep
  the prototype's layout, data (`lr-data.js` → `src/lib/lrData.ts`, `lr-ops.js` →
  `src/data/lrOps.ts`) and behaviour.

### New (not in the design)
**Weekly review**
- Find-and-fix funnel card (flagged → section → pinpointed → repaired, with dry holes).
- Water saved by source card.

**Worklist** (data in `src/data/lrOpsExtra.ts`, layers in `src/lib/lrNetworkLayers.ts`)
- **Network tab (new default):** DMAs shaded by night-flow leakage above baseline, with values on
  every label, plus DMA inlet meters and trunk-main flow from the reservoir and boosters.
- **DMA panel:** water balance (night flow − legitimate use = leakage) and a 28-night chart with
  the rise marked.
- **Uncertainty areas:** area flags, sections, acoustic pipe runs and pinpointed points are drawn
  differently, so how well located a lead is can be seen on the map.
- **Evidence lines:** from the selected lead to the loggers, meters, contacts and satellite area
  behind it, cross-highlighted with the evidence list.
- **Plastic pipes:** PE/PVC drawn dashed, with an "acoustic weak" caution.
- **Draw tool:** draw an area to see the valves to close, valve-record gaps, properties, critical
  customers and the share of DMA leakage inside it (a step-test helper).
- **Worklist rows:** estimated loss and find-and-fix stage on each row; sort by water lost or by
  score; a separate customer-side (supply pipe) lane.
- **Day plan tab:** technicians' leads grouped by patch and put in an order that cuts driving,
  with street routing, pipe to survey, listening points, mark-as-checked progress and hand-off
  to a repair job pack.
- **Dig-stage cutaway:** simulated gas, electricity and telecoms with depths at the dig point,
  labelled as simulated with NUAR named as the real source.
- **Offline street grid:** a synthetic fallback when map tiles are unavailable.
- **Assistant tools:** each lead now includes its stage, loss, how precisely it is located, how it
  was found, whether it is network or customer-side, and the plastic flag. A new
  `dma_water_balance` tool was added.

### Deviations from the prototype (bug fixes)
- Expanded rail brand link: `display:inline` on a flex-column link made the two lines run together;
  rendered as a two-line column.
- Logger battery showed "42 %" with a stray gap from a runtime span; rendered as "42%".
- The prototype loaded `lr-data.js` twice, so Crews queue rows and Job pack data could be missing;
  loaded once here.
- `?view=twin` waits until data is ready before switching view.

### Known limitations
- The real-tile path has not been checked in the build sandbox (tiles blocked there).
- Day plans assume a 09:30 start. Repair hand-offs go to the first excavation crew.
- The DMA table's saved total (2.29 Ml/d) differs from the weekly total (2.79 Ml/d) in the original
  demo data.
- LR-2391's evidence text says "0.4 l/h", which doesn't match its 0.03 l/s estimate.
