import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import type { Map as MLMap, MapMouseEvent } from 'maplibre-gl';
import { WB_STEPS, analyseArea, leadGeom, type AreaAnalysis } from '../../data/lrOpsExtra';
import { polyArea, type XY } from '../../lib/geoM';
import { LRData } from '../../lib/lrData';
import type { NetworkLayers } from '../../lib/lrNetworkLayers';
import { NetworkOverlay, type DrawState, type NetworkOverlayProps } from './NetworkOverlay';
import './NetworkView.css';

export interface NetworkViewProps {
  visible: boolean;
  mapRef: RefObject<HTMLDivElement | null>;
  map: MLMap | null;
  layers: NetworkLayers | null;
  overlay: Omit<NetworkOverlayProps, 'map' | 'el' | 'draw' | 'closeValves'>;
  /** Day plan mode hides the draw tool and shows the plan legend. */
  planMode: boolean;
  sel: string | null;
  onSelect: (id: string) => void;
}

/** Network view: water-balance map with lead uncertainty areas, evidence lines, draw tool and legend. */
export function NetworkView({ visible, mapRef, map, layers, overlay, planMode, sel, onSelect }: NetworkViewProps) {
  const [, setRv] = useState(0);
  const [draw, setDraw] = useState<DrawState | null>(null);
  const [legend, setLegend] = useState(true);
  const drawRef = useRef<DrawState | null>(null);
  useEffect(() => {
    drawRef.current = draw;
  });

  // Re-render the overlay when the map moves.
  useEffect(() => {
    if (!map) return;
    const bump = () => setRv((v) => v + 1);
    map.on('move', bump);
    map.on('resize', bump);
    return () => {
      map.off('move', bump);
      map.off('resize', bump);
    };
  }, [map]);

  const drawing = !!draw && !draw.closed;
  useEffect(() => {
    layers?.setDrawing(drawing);
  }, [layers, drawing]);

  // Drawing with the mouse: click adds a vertex, click the first vertex / double-click / Enter closes.
  useEffect(() => {
    if (!map) return;
    const toXY = (e: MapMouseEvent): XY => LRData.toM([e.lngLat.lng, e.lngLat.lat]) as XY;
    const px = (xy: XY) => map.project(LRData.ll(xy[0], xy[1]));
    const close = (d: DrawState) => (d.pts.length >= 3 ? { ...d, closed: true, cursor: null } : d);
    const click = (e: MapMouseEvent) => {
      const d = drawRef.current;
      if (!d || d.closed) return;
      const xy = toXY(e);
      const last = d.pts[d.pts.length - 1];
      if (last) {
        const a = px(last);
        if (Math.hypot(a.x - e.point.x, a.y - e.point.y) < 5) return;
      }
      if (d.pts.length >= 3) {
        const f = px(d.pts[0]);
        if (Math.hypot(f.x - e.point.x, f.y - e.point.y) < 12) {
          setDraw(close(d));
          return;
        }
      }
      setDraw({ ...d, pts: [...d.pts, xy] });
    };
    const move = (e: MapMouseEvent) => {
      const d = drawRef.current;
      if (d && !d.closed) setDraw({ ...d, cursor: toXY(e) });
    };
    const dbl = (e: MapMouseEvent) => {
      const d = drawRef.current;
      if (!d || d.closed) return;
      e.preventDefault();
      setDraw(close(d));
    };
    map.on('click', click);
    map.on('mousemove', move);
    map.on('dblclick', dbl);
    return () => {
      map.off('click', click);
      map.off('mousemove', move);
      map.off('dblclick', dbl);
    };
  }, [map]);

  useEffect(() => {
    if (!drawing) return;
    const key = (e: KeyboardEvent) => {
      const d = drawRef.current;
      if (!d) return;
      if (e.key === 'Escape') setDraw(null);
      else if (e.key === 'Enter' && d.pts.length >= 3) setDraw({ ...d, closed: true, cursor: null });
      else if (e.key === 'Backspace') setDraw({ ...d, pts: d.pts.slice(0, -1) });
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [drawing]);

  const closedPts = draw && draw.closed ? draw.pts : null;
  // Frame the finished area, leaving room for the result card on the left.
  useEffect(() => {
    if (!map || !closedPts) return;
    const xs = closedPts.map((p) => p[0]);
    const ys = closedPts.map((p) => p[1]);
    map.fitBounds([LRData.ll(Math.min(...xs), Math.min(...ys)), LRData.ll(Math.max(...xs), Math.max(...ys))], {
      padding: { top: 40, bottom: 40, left: 340, right: 60 },
      duration: 600,
      maxZoom: 16.4,
    });
  }, [map, closedPts]);
  const res: AreaAnalysis | null = useMemo(() => (closedPts ? analyseArea(closedPts, polyArea(closedPts)) : null), [closedPts]);

  /** Keyboard-friendly alternative: an octagon of 160 m radius around the selected lead. */
  const aroundSel = () => {
    const g = sel ? leadGeom(sel) : undefined;
    if (!g) return;
    const pts: XY[] = [...Array(8)].map((_, i) => {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      return [g.xy[0] + 160 * Math.cos(a), g.xy[1] + 160 * Math.sin(a)];
    });
    setDraw({ pts, cursor: null, closed: true });
  };

  const el = map?.getContainer() as HTMLDivElement | undefined;
  const showDraw = !planMode;

  return (
    <div className="wl-net" style={{ display: visible ? 'block' : 'none' }}>
      <div ref={mapRef} className="wl-net__map" />
      <div className="wl-net__overlay">
        {map && el && <NetworkOverlay {...overlay} map={map} el={el} draw={showDraw ? draw : null} closeValves={showDraw && res ? res.valves : []} />}
      </div>

      {showDraw && (
        <div className="wl-net__tools">
          {!draw && (
            <div className="wl-net__toolrow">
              <button type="button" className="wl-net__tool" onClick={() => setDraw({ pts: [], cursor: null, closed: false })}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 18L9 5l8 3 3 10-9 2z" />
                  <circle cx="4" cy="18" r="1.6" fill="currentColor" />
                  <circle cx="9" cy="5" r="1.6" fill="currentColor" />
                  <circle cx="17" cy="8" r="1.6" fill="currentColor" />
                </svg>
                Draw area
              </button>
              {sel && (
                <button type="button" className="wl-net__tool wl-net__tool--quiet" onClick={aroundSel} title={'Step-test area of 160 m around ' + sel}>
                  Area around {sel}
                </button>
              )}
            </div>
          )}
          {drawing && (
            <div className="wl-net__hint" role="status">
              <span className="wl-net__hint-title">Drawing step-test area · {draw.pts.length} points</span>
              <span className="wl-net__hint-text">Click to add points. Click the first point, double-click or press Enter to finish. Backspace removes a point.</span>
              <div className="wl-net__hint-actions">
                <button type="button" className="wl-btn-sm wl-btn-sm--plain" disabled={draw.pts.length < 3} onClick={() => setDraw({ ...draw, closed: true, cursor: null })}>
                  Finish
                </button>
                <button type="button" className="wl-btn-sm wl-btn-sm--plain" onClick={() => setDraw(null)}>
                  Cancel
                </button>
              </div>
            </div>
          )}
          {res && <AreaCard res={res} onRedraw={() => setDraw({ pts: [], cursor: null, closed: false })} onClear={() => setDraw(null)} onSelect={onSelect} />}
        </div>
      )}

      <div className="wl-twin__zoom wl-net__zoom">
        <button type="button" onClick={() => map?.easeTo({ zoom: map.getZoom() + 1, duration: 300 })} className="wl-twin__zbtn" aria-label="Zoom in">
          +
        </button>
        <button type="button" onClick={() => map?.easeTo({ zoom: map.getZoom() - 1, duration: 300 })} className="wl-twin__zbtn wl-twin__zbtn--sep" aria-label="Zoom out">
          −
        </button>
        <button type="button" onClick={() => layers?.fitAll(true)} className="wl-twin__zbtn wl-twin__zbtn--sep" aria-label="Show all DMAs" title="Show all DMAs">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>

      <div className={'wl-net__legend' + (legend ? '' : ' is-min')}>
        <div className="wl-net__legend-head">
          <span className="wl-net__legend-title">Leakage vs baseline</span>
          <button type="button" className="wl-net__legend-tgl" onClick={() => setLegend(!legend)} aria-expanded={legend} aria-label={legend ? 'Hide legend' : 'Show legend'}>
            {legend ? 'Hide' : 'Legend'}
          </button>
        </div>
        {legend && (
          <>
            <div className="wl-net__scale" role="img" aria-label="DMA fill: leakage above baseline, from under 10% (lightest) to 75% or more (darkest)">
              {WB_STEPS.map((s) => (
                <div key={s.label} className="wl-net__step">
                  <span className="wl-net__swatch" style={{ background: s.color }} />
                  <span className="wl-net__step-l">{s.label}</span>
                </div>
              ))}
            </div>
            <span className="wl-net__legend-note">From minimum night flow, 02:00–04:00</span>
            <div className="wl-net__legend-sep" />
            <div className="wl-net__keys">
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <circle cx="11" cy="7" r="6" fill="rgba(217,119,6,.13)" stroke="#d97706" strokeWidth="1.5" strokeDasharray="2.5 2" />
                </svg>
                Area flagged
              </span>
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <circle cx="11" cy="7" r="5" fill="rgba(217,119,6,.13)" stroke="#d97706" strokeWidth="1.6" />
                </svg>
                Section
              </span>
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <path d="M3 7h16" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
                </svg>
                Pipe run
              </span>
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <circle cx="11" cy="7" r="4.5" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
                </svg>
                Pinpointed
              </span>
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <path d="M2 7h18" stroke="#0369a1" strokeWidth="2" strokeDasharray="4 3" />
                </svg>
                Plastic — acoustic weak
              </span>
              <span className="wl-net__key">
                <svg width="22" height="14" aria-hidden="true">
                  <path d="M2 7h18" stroke="#1e3a8a" strokeOpacity=".25" strokeWidth="5" strokeLinecap="round" />
                  <path d="M2 7h18" stroke="#1e3a8a" strokeWidth="2.2" strokeDasharray="1.5 5" strokeLinecap="round" />
                </svg>
                Trunk main flow
              </span>
              {planMode && (
                <>
                  <span className="wl-net__key">
                    <svg width="22" height="14" aria-hidden="true">
                      <path d="M2 7h18" stroke="#2563eb" strokeWidth="4" />
                    </svg>
                    Pipe to check
                  </span>
                  <span className="wl-net__key">
                    <svg width="22" height="14" aria-hidden="true">
                      <path d="M2 7h18" stroke="#94a3b8" strokeWidth="4" />
                    </svg>
                    Checked
                  </span>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function AreaCard({ res, onRedraw, onClear, onSelect }: { res: AreaAnalysis; onRedraw: () => void; onClear: () => void; onSelect: (id: string) => void }) {
  return (
    <section className="wl-area" aria-label="Step-test area result">
      <div className="wl-area__head">
        <span className="wl-sec__label">Step-test area</span>
        <div className="wl-area__btns">
          <button type="button" className="wl-btn-sm wl-btn-sm--plain" onClick={onRedraw}>
            Redraw
          </button>
          <button type="button" className="wl-btn-sm wl-btn-sm--plain" onClick={onClear}>
            Clear
          </button>
        </div>
      </div>
      <span className="wl-area__meta">
        {res.areaHa} ha · {(res.pipeM / 1000).toFixed(1)} km of main{res.dma ? ' · DMA ' + res.dma : ''}
      </span>
      <div className="wl-area__share">
        <div className="wl-area__share-top">
          <span className="wl-area__share-v">
            ≈ {res.shareLs.toFixed(1)} <span className="wl-area__unit">l/s</span>
          </span>
          <span className="wl-area__share-p">{res.sharePct}% of DMA leakage</span>
        </div>
        <div className="wl-area__bar" role="img" aria-label={res.sharePct + '% of the DMA leakage is estimated to be inside this area'}>
          <div style={{ width: Math.min(100, res.sharePct) + '%' }} />
        </div>
        <span className="wl-area__fine">Open leads inside plus background leakage pro rata to main length.</span>
      </div>
      <div className="wl-area__block">
        <span className="wl-fact__k">Boundary valves to close · {res.valves.length}</span>
        <div className="wl-iso__chips">
          {res.valves.slice(0, 12).map((v) => (
            <span key={v.id} className="wl-iso__chip">
              {v.id}
            </span>
          ))}
          {res.valves.length > 12 && <span className="wl-iso__chip wl-area__more">+{res.valves.length - 12} more</span>}
          {!res.valves.length && <span className="wl-area__none">No sluice valves on the boundary.</span>}
        </div>
        {res.unvalved > 0 && (
          <span className="wl-area__warn">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l9.5 17h-19z" />
              <path d="M12 10v4M12 17.5v.01" />
            </svg>
            {res.unvalved} main crossing{res.unvalved > 1 ? 's have' : ' has'} no valve within 45 m. Check GIS before the step test.
          </span>
        )}
      </div>
      <div className="wl-facts wl-facts--3 wl-area__facts">
        <div className="wl-fact">
          <span className="wl-fact__k">Loggers</span>
          <span className="wl-fact__v">{res.loggers.length}</span>
        </div>
        <div className="wl-fact wl-fact--bl">
          <span className="wl-fact__k">Properties</span>
          <span className="wl-fact__v">{res.props}</span>
        </div>
        <div className="wl-fact wl-fact--bl">
          <span className="wl-fact__k">Smart meters</span>
          <span className="wl-fact__v">{res.smart}</span>
        </div>
      </div>
      <div className="wl-area__block">
        <span className="wl-fact__k">Critical customers inside</span>
        {res.critical.length ? (
          res.critical.map((c) => (
            <span key={c.id} className="wl-area__crit">
              <span className="wl-iso__crit-t">{c.t}</span>
              {c.label} <span className="wl-area__crit-id">{c.id}</span>
            </span>
          ))
        ) : (
          <span className="wl-area__none">None inside.</span>
        )}
      </div>
      {res.leads.length > 0 && (
        <div className="wl-area__block">
          <span className="wl-fact__k">Open leads inside</span>
          <div className="wl-iso__chips">
            {res.leads.map((id) => (
              <button key={id} type="button" className="wl-area__lead" onClick={() => onSelect(id)}>
                {id}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
