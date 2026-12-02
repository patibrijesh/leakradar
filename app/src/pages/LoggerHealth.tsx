import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AppRail } from '../components/AppRail';
import { TopBar } from '../components/TopBar';
import { LRData } from '../lib/lrData';
import { createMap } from '../lib/lrMap';
import { loggers, type LoggerHealth as Logger } from '../data/lrOps';
import './loggers/LoggerHealth.css';

type Status = 'Healthy' | 'Low battery' | 'Stale data' | 'Offline';
type TypeTab = 'All' | Logger['t'];

/** Status colours: [dot/marker, pill background, pill ink]. */
const ST: Record<Status, [string, string, string]> = {
  Healthy: ['#16a34a', '#dcfce7', '#166534'],
  'Low battery': ['#d97706', '#fef3c7', '#92400e'],
  'Stale data': ['#7c3aed', '#ede9fe', '#5b21b6'],
  Offline: ['#dc2626', '#fee2e2', '#991b1b'],
};
const STATUSES = Object.keys(ST) as Status[];
const ORDER: Record<Status, number> = { Offline: 0, 'Stale data': 1, 'Low battery': 2, Healthy: 3 };
const TABS: TypeTab[] = ['All', 'Acoustic', 'Pressure'];

const stOf = (l: Logger) => l.st as Status;

export function LoggerHealth() {
  const [st, setSt] = useState<Status | null>(null);
  const [type, setType] = useState<TypeTab>('All');
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLElement>());

  const match = (l: Logger) => (!st || l.st === st) && (type === 'All' || l.t === type);

  // Wait for the simulated network, then start the map with one marker per fleet logger.
  useEffect(() => {
    let live = true;
    let ctl: ReturnType<typeof createMap> | null = null;
    LRData.ready.then(() => {
      if (!live || !mapRef.current) return;
      const m = (ctl = createMap(mapRef.current, {
        onReady: () => {
          const map = m.map;
          m.setView('map');
          (['sim', 'services', 'valves', 'critical', 'sat', 'assets', 'loggers'] as const).forEach((k) => m.setLayer(k, false));
          ['leads', 'lead-sel', 'lead-cols'].forEach((id) => map.getLayer(id) && map.setLayoutProperty(id, 'visibility', 'none'));
          const feats = (LRData.loggers && LRData.loggers.features) || [];
          loggers.forEach((lg, i) => {
            const f = feats[(i * 7) % Math.max(1, feats.length)];
            if (!f) return;
            const el = document.createElement('div');
            const c = ST[stOf(lg)][0];
            const sz = lg.st === 'Healthy' ? 10 : 14;
            el.title = lg.id + ' · ' + lg.st;
            el.style.cssText = `width:${sz}px;height:${sz}px;border-radius:${lg.t === 'Pressure' ? '2px' : '50%'};background:${c};border:2px solid #fff;box-shadow:0 1px 3px rgba(15,23,42,.35)`;
            els.current.set(lg.id, el);
            new maplibregl.Marker({ element: el }).setLngLat(f.geometry.coordinates).addTo(map);
          });
          setMapLoaded(true);
        },
      }));
    });
    return () => {
      live = false;
      ctl?.destroy();
      els.current.clear();
      setMapLoaded(false);
    };
  }, []);

  // Dim markers that the status / type filters exclude.
  useEffect(() => {
    if (!mapLoaded) return;
    loggers.forEach((lg) => {
      const el = els.current.get(lg.id);
      if (el) el.style.opacity = match(lg) ? '1' : '0.15';
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapLoaded, st, type]);

  const rows = loggers.filter(match).sort((a, b) => ORDER[stOf(a)] - ORDER[stOf(b)] || a.bat - b.bat);
  const gaps: Record<string, number> = {};
  loggers.filter((l) => l.st === 'Offline' || l.st === 'Stale data').forEach((l) => (gaps[l.dma] = (gaps[l.dma] || 0) + 1));
  const gapText = Object.keys(gaps).length
    ? Object.entries(gaps)
        .map(([d, n]) => d + ' (' + n + ' not reporting)')
        .join(', ')
    : 'none';

  return (
    <>
      <AppRail active="loggers" />
      <div className="lh">
        <TopBar />
        <div className="lh-body">
          <main className="lh-main">
            <div className="lh-kpis">
              {STATUSES.map((k) => (
                <button
                  key={k}
                  type="button"
                  className="lh-kpi"
                  aria-pressed={st === k}
                  style={{ borderColor: st === k ? ST[k][0] : '#e2e8f0' }}
                  onClick={() => setSt(st === k ? null : k)}
                >
                  <span className="lh-kpi__label">
                    <span className="lh-kpi__dot" style={{ background: ST[k][0] }} />
                    {k}
                  </span>
                  <span className="lh-kpi__n">{loggers.filter((l) => l.st === k).length}</span>
                </button>
              ))}
            </div>
            <div className="lh-map">
              <div ref={mapRef} className="lh-map__canvas" />
              <div className="lh-gaps">
                Coverage gaps: <b>{gapText}</b>
              </div>
            </div>
          </main>

          <aside className="lh-side">
            <div className="lh-side__head">
              <span className="lh-label">Loggers</span>
              <span className="lh-meta">
                {rows.length} of {loggers.length}
              </span>
              <div className="lh-tabs" role="group" aria-label="Logger type">
                {TABS.map((t) => (
                  <button key={t} type="button" aria-pressed={type === t} className={'lh-tab' + (type === t ? ' is-on' : '')} onClick={() => setType(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="lh-row lh-row--head">
              <span>Logger</span>
              <span>Type</span>
              <span>DMA</span>
              <span>Status</span>
              <span className="r">Battery</span>
              <span className="r">Last data</span>
            </div>
            <div className="lh-rows">
              {rows.map((l) => {
                const c = ST[stOf(l)];
                return (
                  <div key={l.id} className="lh-row lh-row--item">
                    <span className="lh-row__id">{l.id}</span>
                    <span className="lh-row__type">{l.t}</span>
                    <span className="lh-row__dma">
                      {l.dma} · {l.fixed ? 'Fixed' : 'Lift & shift'}
                    </span>
                    <span>
                      <span className="lh-pill" style={{ background: c[1], color: c[2] }}>
                        {l.st}
                      </span>
                    </span>
                    <span className="lh-bat">
                      <span className="lh-bat__track">
                        <span
                          className="lh-bat__fill"
                          style={{ background: l.bat < 20 ? '#dc2626' : l.bat < 40 ? '#d97706' : '#16a34a', width: l.bat + '%' }}
                        />
                      </span>
                      {l.bat}%
                    </span>
                    <span className="lh-last" style={{ color: /h$/.test(l.last) ? '#b91c1c' : '#475569' }}>
                      {l.last}
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
