# Design spec: Leak Radar — leakage operations platform (3D twin + radar)

## Overview
Leak Radar is a desktop tool for UK water company leakage specialists. It ranks suspected leaks from several sources (acoustic loggers, DMA flow & pressure, satellite, customer contacts, smart meters), shows them on a top-down radar over a real map and a 3D digital twin, and supports the decision (send crew / watch / dismiss), isolation planning, crew dispatch, outcome recording and weekly performance review. An AI assistant answers questions using the app's own data.

Demo location: Kennington, London. Streets and buildings are real (OpenStreetMap via OpenFreeMap). All water network assets, leads, crews and readings are **simulated**.

## About the Design Files
The files in `design/` are **design references built in HTML** — working prototypes showing intended look and behaviour, not production code. Recreate them in the target codebase's environment (e.g. React + TypeScript + MapLibre GL / deck.gl) using its own patterns. If no codebase exists, React + TypeScript + MapLibre GL JS is recommended.

Each `.dc.html` opens directly in a browser (serve the folder over HTTP, e.g. `npx serve design`). Markup is in the `<x-dc>` block; logic is the `class Component` in the `<script data-dc-script>` block (React-class style: `state`, `setState`, `renderVals()` returns template values). `support.js` is the prototype runtime only — do not port it.

## Fidelity
**High-fidelity.** Final colours, type, spacing and interactions. Recreate pixel-accurately.

## App shell
- **Left rail** (`App Rail.dc.html`, on every page): fixed, 80px collapsed (icon + short caption), 232px expanded (overlay with 18% slate backdrop, shadow `8px 0 24px rgba(15,23,42,.10)`, width transition .2s ease). Toggle ☰/✕ at top; closes on ✕, Esc, backdrop click, or choosing Worklist/3D twin. Starts collapsed.
  - Groups: **Operate** (Worklist, 3D twin, Crews) · **Field** (Outcomes, Job packs) · **Assets** (Loggers) · **Insight** (Weekly review) · bottom: **Assistant**.
  - Active item: bg #eff4ff, text #1d4ed8, weight 600. Hover bg #f1f5f9.
- **Top bar**: 56px, white, bottom border #e2e8f0. Location label, live counts (detected / to decide / with crews), Assistant button, user.
- Landing page: **Worklist** (`Leak Radar Twin.dc.html`). Min desktop width 1240px.

## Screens
### 1. Worklist + Radar / 3D twin — `Leak Radar Twin.dc.html`
Grid: worklist 300px (collapsible to a narrow rail with labelled per-band counts) · main · detail 380px.
- **Worklist**: leads grouped by band — Act now (75+, #dc2626), Investigate (55–74, #d97706), Monitor (<55, #64748b). Row: score chip, ID (IBM Plex Mono), DMA, source tags, status pill.
- **Radar view**: top-down real map, sweep tied to data refresh, range rings in metres, blips on true location; colour = band, size = number of agreeing sources; ping on sweep pass. Source filter chips. Timeline scrubber replays the last 7 days.
- **3D twin view**: modes Map / 3D / Cutaway (pipes below street). Layer panel: buildings, pipes, loggers, DMA boundaries, satellite flags, pressure simulation, assets, sluice valves, service pipes & stop taps, customer meters, air valves & washouts, PMA boundary, critical customers. Zoom/North controls, legend.
- **Detail panel**: mini 3D location view, score + band, reason, evidence bars (+points), model fit, burst risk, nearest logger, **pipe history** (age, bursts, 10-yr risk trend), **isolation plan** (valves to shut, properties/smart meters off supply, critical customers; "Show on map" draws the shut-off zone), **customer impact** (critical-customer call list, draft SMS), actions Send crew (primary) / Watch / Dismiss / Job pack. Deciding auto-advances to next highest open lead.
- **Assistant drawer**: right-side chat. Tool-using agent (list leads, get lead detail, crews, weekly stats, select lead on map). Uses a placeholder `window.llm.complete` call in the prototype — replace with your backend LLM call + tool execution.

### 2. Crews — `Crew Dispatch.dc.html`
Crew list with status, location, assigned job, ETA, permit-to-dig status; map of crew positions.
### 3. Outcomes — `Record Outcome.dc.html`
Form to record result (confirmed/not found), repair type, flow saved, photos; recent outcomes table.
### 4. Loggers — `Logger Health.dc.html`
Logger fleet health: offline, low battery, stale data; coverage gaps on map.
### 5. Weekly review — `Weekly Review.dc.html`
KPI cards (detected, sent, confirmed, hit rate) with week-on-week deltas; leads-per-week bar chart; hit rate by source; by DMA.
### 6. Job pack — `Job Pack.dc.html`
Printable crew pack per lead: map, valves to shut, contacts, critical customers.

## Design tokens
- Ground #f4f6f9 · surface #ffffff · borders #e2e8f0 / #eef2f6 / #cbd5e1
- Ink #0f172a · secondary #334155 / #475569 · muted #64748b / #94a3b8
- Accent #2563eb (hover #1d4ed8) · accent tint #eff4ff · accent border #bfd3fe
- Bands: Act #dc2626 (tint #fef2f2, ink #b91c1c) · Investigate #d97706 (#fffbeb / #b45309) · Monitor #64748b (#f1f5f9 / #475569)
- Status: With crew #dbeafe/#1d4ed8 · positive delta #16a34a
- Type: IBM Plex Sans 400/500/600/700; IBM Plex Mono 500/600 for IDs & scores. Section labels 11px/700, .08em tracking, uppercase.
- Radius 6px (controls, cards), 4px (chips), 8px (map frames). Shadows: 0 1px 2px rgba(15,23,42,.06–.12); floating panels 0 2px 8px rgba(15,23,42,.08).

## Data model (see `lr-data.js`, `lr-ops.js`)
Lead { id, score, dma, street, src[], ev[[src,text,pts]], fit, burst, logger, pipe, xy/lnglat, isolation{valves, properties, smartMeters, critical[]}, history }. Plus GeoJSON for pipes, DMAs, PMA, loggers, valves, services, meters, critical customers; crews, outcomes, logger health, weekly stats.
Real integration sources: water company GIS (network), logger/DMA telemetry (SCADA / logger platforms), satellite leak provider, customer contact system, smart meter MDM, OS or OSM base mapping.

## Assets
- Base map & building footprints/heights: OpenStreetMap contributors via OpenFreeMap (positron style). Attribution required in production.
- MapLibre GL JS 4.7.1 (unpkg). Icons: inline stroke SVG (Lucide-style).
- No raster images.
