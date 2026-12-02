// Additive MapLibre layers for the Worklist "Network" view (water balance, lead uncertainty areas,
// plastic mains, technician day plan) and the dig-stage buried services in the 3D twin cutaway.
// Installed on a controller made by createMap(); the base layers from lrMap stay untouched.
import maplibregl, { type ExpressionSpecification, type GeoJSONSource, type MapMouseEvent } from 'maplibre-gl';
import { BURIED, buriedServicesFC, mainCover, pipeFC, wbColor, type DmaBalance } from '../data/lrOpsExtra';
import { LRData } from './lrData';
import type { FC, Lead, MapController } from './types';

const EMPTY: FC = { type: 'FeatureCollection', features: [] };
const PLASTIC = ['in', ['get', 'mat'], ['literal', ['PE', 'PVC']]] as ExpressionSpecification;
const DIM = ['case', ['==', ['get', 'dim'], 1], 0.28, 1] as ExpressionSpecification;

export interface NetworkHandlers {
  onLead: (id: string) => void;
  onDma: (name: string) => void;
  onSegment: (id: string) => void;
}

export interface PlanData {
  route: FC;
  segs: FC;
  remain: FC;
}

export interface NetworkLayers {
  setBalance: (b: DmaBalance[]) => void;
  setLeads: (d: { areas: FC; runs: FC; points: FC }) => void;
  setSelected: (id: string | null) => void;
  setPlan: (p: PlanData | null) => void;
  setDrawing: (on: boolean) => void;
  fitAll: (anim?: boolean) => void;
  flyTo: (c: [number, number], zoom?: number) => void;
}

export function installNetworkLayers(ctl: MapController, h: NetworkHandlers): NetworkLayers {
  const m = ctl.map;
  const D = LRData;
  let drawing = false;
  ctl.setView('map');
  m.stop();
  ['leads', 'lead-sel', 'lead-cols', 'sat-fill', 'sat-line', 'pressure'].forEach((id) => m.getLayer(id) && m.setLayoutProperty(id, 'visibility', 'none'));
  m.setPaintProperty('buildings', 'fill-extrusion-opacity', 0.5);
  m.setPaintProperty('dma-fill', 'fill-opacity', ['interpolate', ['linear'], ['zoom'], 14.5, 0.74, 16.5, 0.42]);
  m.setLayerZoomRange('loggers', 15, 24);
  m.setPaintProperty('dma-line', 'line-width', 2.2);
  m.setPaintProperty('dma-line', 'line-opacity', 0.75);
  m.setPaintProperty('loggers', 'circle-radius', ['interpolate', ['linear'], ['zoom'], 14, 1.8, 18, 5.5]);
  m.dragRotate.disable();
  m.touchZoomRotate.disableRotation();

  // Plastic mains: dashed, so "acoustic weak" reads without relying on colour.
  const plastic = pipeFC().plastic;
  m.addSource('nlPlastic', { type: 'geojson', data: plastic });
  m.setFilter('pipes', ['!', PLASTIC]);
  m.addLayer(
    {
      id: 'nl-plastic',
      type: 'line',
      source: 'nlPlastic',
      paint: {
        'line-color': '#0369a1',
        'line-width': ['interpolate', ['linear'], ['zoom'], 14, 1.3, 18, 3.2],
        'line-dasharray': [2, 1.6],
        'line-opacity': 0.95,
      },
    },
    'pma-line',
  );

  const add = (id: string) => m.addSource(id, { type: 'geojson', data: EMPTY });
  ['nlAreas', 'nlRuns', 'nlPoints', 'nlSel', 'planRoute', 'planSegs', 'planRemain'].forEach(add);
  const BAND = ['step', ['get', 'score'], '#64748b', 55, '#d97706', 75, '#dc2626'] as ExpressionSpecification;
  const before = 'loggers';
  m.addLayer({ id: 'plan-remain-fill', type: 'fill', source: 'planRemain', paint: { 'fill-color': '#2563eb', 'fill-opacity': 0.07 } }, before);
  m.addLayer({ id: 'plan-remain-line', type: 'line', source: 'planRemain', paint: { 'line-color': '#1d4ed8', 'line-width': 1.6, 'line-dasharray': [2, 1.5] } }, before);
  m.addLayer({ id: 'nl-area-fill', type: 'fill', source: 'nlAreas', paint: { 'fill-color': BAND, 'fill-opacity': ['*', 0.13, DIM] as ExpressionSpecification } }, before);
  m.addLayer(
    { id: 'nl-area-line', type: 'line', source: 'nlAreas', filter: ['==', ['get', 'kind'], 'area'], paint: { 'line-color': BAND, 'line-width': 1.6, 'line-dasharray': [2.2, 1.6], 'line-opacity': DIM } },
    before,
  );
  m.addLayer(
    { id: 'nl-section-line', type: 'line', source: 'nlAreas', filter: ['==', ['get', 'kind'], 'section'], paint: { 'line-color': BAND, 'line-width': 1.8, 'line-opacity': DIM } },
    before,
  );
  m.addLayer({ id: 'nl-run-case', type: 'line', source: 'nlRuns', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 7, 17, 13], 'line-opacity': DIM } }, before);
  m.addLayer({ id: 'nl-run', type: 'line', source: 'nlRuns', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': BAND, 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 4, 17, 8], 'line-opacity': DIM } }, before);
  m.addLayer({ id: 'nl-sel-area', type: 'line', source: 'nlSel', filter: ['==', ['geometry-type'], 'Polygon'], paint: { 'line-color': '#2563eb', 'line-width': 2.5 } }, 'nl-run-case');
  m.addLayer({ id: 'nl-sel-run', type: 'line', source: 'nlSel', filter: ['==', ['geometry-type'], 'LineString'], layout: { 'line-cap': 'round' }, paint: { 'line-color': '#2563eb', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 12, 17, 22], 'line-opacity': 0.3 } }, 'nl-run-case');
  m.addLayer({ id: 'nl-sel-pt', type: 'circle', source: 'nlSel', filter: ['==', ['geometry-type'], 'Point'], paint: { 'circle-radius': 15, 'circle-color': 'rgba(37,99,235,0.12)', 'circle-stroke-color': '#2563eb', 'circle-stroke-width': 2.5 } }, 'nl-run-case');
  m.addLayer({ id: 'plan-route-case', type: 'line', source: 'planRoute', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 7 } });
  m.addLayer({ id: 'plan-route', type: 'line', source: 'planRoute', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#1e3a8a', 'line-width': 3.2 } });
  m.addLayer({
    id: 'plan-segs',
    type: 'line',
    source: 'planSegs',
    layout: { 'line-cap': 'butt', 'line-join': 'round' },
    paint: { 'line-color': ['case', ['==', ['get', 'checked'], 1], '#94a3b8', '#2563eb'], 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 3, 17, 7], 'line-opacity': ['case', ['==', ['get', 'active'], 1], 1, 0.55] },
  });
  m.addLayer({ id: 'plan-segs-hit', type: 'line', source: 'planSegs', paint: { 'line-color': '#000000', 'line-width': 16, 'line-opacity': 0 } });
  m.addLayer({
    id: 'nl-points',
    type: 'circle',
    source: 'nlPoints',
    filter: ['==', ['get', 'kind'], 'point'],
    paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 14, 5, 18, 9], 'circle-color': BAND, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2, 'circle-opacity': DIM, 'circle-stroke-opacity': DIM },
  });

  const hit = ['plan-segs-hit', 'nl-points', 'nl-run', 'nl-area-fill'];
  m.on('click', (e: MapMouseEvent) => {
    if (drawing) return;
    const f = m.queryRenderedFeatures(e.point, { layers: hit.filter((l) => m.getLayer(l)) });
    if (f.length) {
      const top = f[0];
      if (top.layer.id === 'plan-segs-hit') h.onSegment(String(top.properties.id));
      else {
        // smallest uncertainty first when areas overlap
        const lead = f.find((x) => x.layer.id !== 'plan-segs-hit');
        if (lead) h.onLead(String(lead.properties.id));
      }
      return;
    }
    const d = m.queryRenderedFeatures(e.point, { layers: ['dma-fill'] });
    if (d.length) h.onDma(String(d[0].properties.name));
  });
  m.on('mousemove', (e: MapMouseEvent) => {
    if (drawing) return;
    const f = m.queryRenderedFeatures(e.point, { layers: [...hit, 'dma-fill'].filter((l) => m.getLayer(l)) });
    m.getCanvas().style.cursor = f.length ? 'pointer' : '';
  });

  const src = (id: string) => m.getSource(id) as GeoJSONSource;
  let leads = { areas: EMPTY, runs: EMPTY, points: EMPTY };
  let sel: string | null = null;
  const applySel = () => {
    const feats = [...leads.areas.features, ...leads.runs.features, ...leads.points.features].filter((f) => f.properties.id === sel);
    // prefer the most precise shape for the selection outline
    const pick = feats.find((f) => f.geometry.type === 'LineString') ?? feats.find((f) => f.properties.kind === 'point') ?? feats.find((f) => f.geometry.type === 'Polygon');
    src('nlSel').setData({ type: 'FeatureCollection', features: pick ? [pick] : [] });
  };
  const fitAll = (anim = false) => m.fitBounds([D.ll(-990, -760), D.ll(990, 760)], { padding: 10, duration: anim ? 700 : 0, pitch: 0, bearing: 0 });
  fitAll();

  return {
    setBalance(b) {
      const expr: unknown[] = ['match', ['get', 'name']];
      b.forEach((x) => expr.push(x.name, wbColor(x.rise)));
      expr.push('#f1f5f9');
      m.setPaintProperty('dma-fill', 'fill-color', expr as never);
    },
    setLeads(d) {
      leads = d;
      src('nlAreas').setData(d.areas);
      src('nlRuns').setData(d.runs);
      src('nlPoints').setData(d.points);
      applySel();
    },
    setSelected(id) {
      sel = id;
      applySel();
    },
    setPlan(p) {
      src('planRoute').setData(p ? p.route : EMPTY);
      src('planSegs').setData(p ? p.segs : EMPTY);
      src('planRemain').setData(p ? p.remain : EMPTY);
    },
    setDrawing(on) {
      drawing = on;
      if (on) m.doubleClickZoom.disable();
      else setTimeout(() => m.doubleClickZoom.enable(), 300);
      m.getCanvas().style.cursor = on ? 'crosshair' : '';
    },
    fitAll,
    flyTo(c, zoom = 16) {
      m.easeTo({ center: c, zoom: Math.max(m.getZoom(), zoom), duration: 800 });
    },
  };
}

/** Dig-stage cutaway: simulated buried services (gas, electricity, telecoms) as 3D ribbons plus a depth tag. */
export interface CutawayServices {
  /** Show services for a pinpointed lead (or clear). `sel` is the selected lead, whose pressure cells are restored on clear. */
  set: (lead: Lead | null, sel?: Lead | null) => void;
}

export function installCutawayServices(ctl: MapController): CutawayServices {
  const m = ctl.map;
  m.addSource('buried', { type: 'geojson', data: EMPTY });
  m.addLayer(
    {
      id: 'buried',
      type: 'fill-extrusion',
      source: 'buried',
      paint: { 'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-base': ['get', 'base'], 'fill-extrusion-height': ['get', 'top'], 'fill-extrusion-opacity': 0.95 },
    },
    'slab',
  );
  let marker: maplibregl.Marker | null = null;
  return {
    set(l, sel) {
      (m.getSource('buried') as GeoJSONSource).setData(l ? buriedServicesFC(l.id) : EMPTY);
      // Dig stage: the pressure simulation is no longer the question, and its columns would hide the services.
      const ps = m.getSource('pressure') as GeoJSONSource | undefined;
      if (ps) ps.setData(l ? EMPTY : sel ? LRData.pressureCells(sel) : EMPTY);
      marker?.remove();
      marker = null;
      if (l) {
        const el = document.createElement('div');
        el.className = 'wl-depth-tag';
        const cover = mainCover(l.pipe);
        el.innerHTML =
          '<span class="wl-depth-tag__k">Dig point · ' + l.id + '</span><span class="wl-depth-tag__v">Main crown ' + cover.toFixed(1) + ' m below road</span>' +
          '<span class="wl-depth-tag__s">' + BURIED.map((b) => b.label + ' ' + b.depth.toFixed(2) + ' m').join(' · ') + '</span>';
        marker = new maplibregl.Marker({ element: el, anchor: 'top', offset: [0, 18] }).setLngLat(l.c).addTo(m);
      }
    },
  };
}
