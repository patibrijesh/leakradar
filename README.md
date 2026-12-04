# Leak Radar

Leak Radar is a demo of a leakage operations workspace for a UK water company. It shows how
night-flow analytics, acoustic loggers, satellite flags, customer contacts and smart meters can be
combined to find leaks faster, plan field work around them, and track the water saved.

All data is simulated. The network is generated over real streets in Kennington, London.

![Network view: DMAs shaded by leakage above baseline](app/docs/screenshots/01-network-water-balance.png)

## What it shows

| Screen | What it is for |
| --- | --- |
| **Worklist → Network** | DMAs shaded by night-flow leakage above baseline, inlet meters and trunk-main flow. Leads are drawn as uncertainty areas (area flag, section, pipe run, pinpoint) with lines to the evidence behind each one. |
| **Worklist → Day plan** | Each technician's leads grouped by patch and put in an order that cuts driving, with the pipe to survey, listening points, progress as pipe is checked, and hand-off to a repair job. |
| **Worklist → Radar** | Leads ranked by score with their supporting evidence. |
| **3D twin** | Buildings, mains, valves, loggers and critical customers in 3D, plus a dig-stage cutaway showing other buried services at the dig point. |
| **DMA panel** | Water balance (night flow − legitimate use = leakage) and a 28-night chart showing when the rise began. |
| **Draw tool** | Draw an area to see the valves to close, properties and critical customers inside it, and the share of DMA leakage it covers. Useful for planning a step test. |
| **Assistant** | A chat drawer that answers questions about leads, crews, DMAs and weekly stats using tools over the app's data. |
| **Crews** | Crew availability and the dispatch queue. |
| **Record outcome** | Capture what a crew found: leak type, flow, repair, or dry hole. |
| **Job packs** | Printable job sheets with location, isolation plan and site photos. |
| **Logger health** | Battery, signal and data gaps across the acoustic logger fleet. |
| **Weekly review** | Leads per week, hit rate by source, the find-and-fix funnel, water saved by source, and results by DMA. |

More screenshots are in [`app/docs/screenshots`](app/docs/screenshots).

## Run it

Requires Node 20 or later.

```sh
cd app
npm install
npm run dev
```

Then open http://localhost:5173.

| Route | Screen |
| --- | --- |
| `/` | Worklist |
| `/?view=twin` | 3D twin |
| `/?ai=1` | Worklist with the assistant open |
| `/crews` | Crews |
| `/outcomes` | Record outcome |
| `/job-packs` | Job packs |
| `/loggers` | Logger health |
| `/review` | Weekly review |

### Map tiles

Street data and base-map tiles come from `tiles.openfreemap.org`. If that host can't be reached,
the app falls back to a fixed synthetic street grid and the header reads "offline street grid".

### Assistant

There is no backend yet. The assistant's model call is a single function, `completeChat` in
`app/src/lib/assistantClient.ts`. Connect it to your own service, which should run the tool loop
over the tool definitions in `app/src/lib/assistantTools.ts`. Set the model ID with
`VITE_ASSISTANT_MODEL`.

## Tech

React 19, TypeScript, Vite, React Router and MapLibre GL. Each component has its own plain CSS file.

```
app/src/
  pages/        one folder per screen
  components/   app rail, top bar, shared page parts
  lib/          simulated network (lrData), map controller (lrMap), routing, assistant tools
  data/         simulated operations data (weeks, crews, loggers, outcomes, day plans)
```

## Repository layout

| Folder | Contents |
| --- | --- |
| `app/` | The application |
| `project/` | Original HTML design prototypes the app was built from |
| `reports/`, `research_notes/` | Background research on UK leakage practice |

## Notes

- Everything is simulated: leads, flows, crews, loggers and buried services. The dig cutaway
  names the National Underground Asset Register (NUAR) as where real buried-services data would
  come from.
- See [`app/README.md`](app/README.md) for a changelog, known limitations and differences from
  the original prototypes.
