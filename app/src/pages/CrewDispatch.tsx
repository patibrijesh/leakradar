import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AppRail } from '../components/AppRail';
import { LRData } from '../lib/lrData';
import { createMap } from '../lib/lrMap';
import type { LngLat, MapController } from '../lib/types';
import { crews as opsCrews, type Crew } from '../data/lrOps';
import './crews/CrewDispatch.css';

type CrewStatus = Crew['status'];

/** Score bands: chip tint + ink. */
const BANDS = [
  { min: 75, tint: '#fef2f2', ink: '#b91c1c' },
  { min: 55, tint: '#fffbeb', ink: '#b45309' },
  { min: 0, tint: '#f1f5f9', ink: '#475569' },
];
const band = (s: number) => BANDS.find((b) => s >= b.min)!;

/** Crew status colours: [dot, pill background, pill ink]. */
const ST: Record<CrewStatus, [string, string, string]> = {
  Available: ['#16a34a', '#dcfce7', '#166534'],
  Travelling: ['#2563eb', '#dbeafe', '#1d4ed8'],
  'On site': ['#d97706', '#fef3c7', '#92400e'],
};

const COUNTS: [CrewStatus, string][] = [
  ['Available', '#16a34a'],
  ['Travelling', '#2563eb'],
  ['On site', '#d97706'],
];

/** Crew position: next to its job's lead if it has one, else a fixed spot (depot / patrol). */
function crewPos(c: Crew, i: number): LngLat {
  const l = LRData.leads.find((x) => x.id === c.job);
  if (l) return [l.c[0] + (c.status === 'Travelling' ? -0.0022 : 0.0002), l.c[1] + (c.status === 'Travelling' ? 0.0012 : 0.0002)];
  return LRData.ll([-700, 500, -200, 600, 100][i], [-400, 300, 650, -500, 80][i]);
}

const permitInk = (p: string) => (p === 'Granted' ? '#166534' : p === '—' ? '#64748b' : '#b45309');

export function CrewDispatch() {
  const [ready, setReady] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [crews, setCrews] = useState<Crew[] | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const ctl = useRef<MapController | null>(null);
  const markers = useRef<Record<string, maplibregl.Marker>>({});

  // Wait for the simulated network, then copy the crews into local state and start the map.
  useEffect(() => {
    let live = true;
    LRData.ready.then(() => {
      if (!live) return;
      setCrews(opsCrews.map((c) => ({ ...c })));
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    const m = createMap(mapRef.current, {
      onSelect: (id) => setSel(id),
      onReady: () => {
        m.setView('map');
        (['sim', 'services', 'valves', 'critical', 'sat'] as const).forEach((k) => m.setLayer(k, false));
        placeRef.current(crewsRef.current);
      },
    });
    ctl.current = m;
    return () => {
      m.destroy();
      ctl.current = null;
      markers.current = {};
    };
  }, [ready]);

  // Crew markers: pill with a status-coloured number and "Crew N · job". Placed when the map
  // loads and after every assignment (as in the prototype).
  const placeCrews = (list: Crew[] | null) => {
    const m = ctl.current;
    if (!m || !list) return;
    list.forEach((c, i) => {
      const pos = crewPos(c, i);
      let mk = markers.current[c.id];
      if (!mk) {
        const el = document.createElement('div');
        el.style.cssText =
          'display:flex;align-items:center;gap:6px;padding:4px 8px 4px 4px;border-radius:999px;background:#fff;box-shadow:0 2px 6px rgba(15,23,42,.25);font:600 12px IBM Plex Sans,sans-serif;color:#0f172a;white-space:nowrap';
        el.innerHTML =
          '<span style="width:18px;height:18px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:10px"></span><span></span>';
        mk = markers.current[c.id] = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(m.map);
      }
      const el = mk.getElement();
      const dot = el.children[0] as HTMLElement;
      dot.style.background = ST[c.status][0];
      dot.textContent = c.id.slice(-1);
      el.children[1].textContent = c.id + (c.job !== '—' ? ' · ' + c.job : '');
      mk.setLngLat(pos);
    });
  };
  const crewsRef = useRef(crews);
  crewsRef.current = crews;
  const placeRef = useRef(placeCrews);
  placeRef.current = placeCrews;

  const list = crews ?? [];
  const busy = new Set(list.map((c) => c.job));
  const queue = ready ? LRData.leads.filter((l) => l.score >= 55 && !busy.has(l.id)).sort((a, b) => b.score - a.score) : [];
  const selL = ready && sel ? LRData.leads.find((l) => l.id === sel) : undefined;

  const assign = (c: Crew) => {
    if (!sel || !crews) return;
    const lead = LRData.leads.find((l) => l.id === sel)!;
    const next = crews.map((x): Crew =>
      x.id === c.id
        ? { ...x, status: 'Travelling', job: sel, eta: '09:' + (40 + Math.floor(Math.random() * 15)), permit: 'Requested', street: lead.street }
        : x,
    );
    setCrews(next);
    setSel(null);
    placeCrews(next);
  };

  return (
    <>
      <AppRail active="crews" />
      <div className="cd">
        <header className="cd-top">
          <div className="cd-top__loc">
            <span>Kennington, London · simulated network</span>
          </div>
          <div className="cd-top__counts">
            {COUNTS.map(([k, ink]) => (
              <div key={k} className="cd-count">
                <span className="cd-count__n" style={{ color: ink }}>
                  {list.filter((c) => c.status === k).length}
                </span>
                <span className="cd-count__label">{k.toLowerCase()}</span>
              </div>
            ))}
          </div>
        </header>

        <div className="cd-body">
          <aside className="cd-side cd-side--queue">
            <div className="cd-side__head">
              <span className="cd-label">Needs a crew</span>
              <span className="cd-meta">{queue.length} leads</span>
            </div>
            <div className="cd-queue">
              {queue.map((l) => {
                const b = band(l.score);
                const on = sel === l.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    className="cd-q"
                    aria-pressed={on}
                    style={{ background: on ? '#eff4ff' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px #bfd3fe' : 'none' }}
                    onClick={() => {
                      setSel(l.id);
                      ctl.current?.select(l.id);
                    }}
                  >
                    <div className="cd-q__score" style={{ background: b.tint, color: b.ink }}>
                      {l.score}
                    </div>
                    <div className="cd-q__text">
                      <span className="cd-q__id">{l.id}</span>
                      <span className="cd-q__where">
                        {l.street} · {l.dma}
                      </span>
                    </div>
                  </button>
                );
              })}
              {ready && !queue.length && <span className="cd-queue__empty">Every lead scoring 55+ has a crew.</span>}
            </div>
          </aside>

          <main className="cd-main">
            <div className="cd-map">
              <div ref={mapRef} className="cd-map__canvas" />
              <div className="cd-legend">
                {COUNTS.map(([k, col]) => (
                  <span key={k} className="cd-legend__item">
                    <span className="cd-dot" style={{ background: col }} />
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </main>

          <aside className="cd-side cd-side--crews">
            <div className="cd-side__head">
              <span className="cd-label">Crews · today</span>
              <span className="cd-meta">{selL ? 'Assign ' + selL.id + ' to an available crew' : 'Pick a lead to assign'}</span>
            </div>
            <div className="cd-crews">
              {list.map((c) => {
                const st = ST[c.status];
                return (
                  <div key={c.id} className="cd-crew">
                    <div className="cd-crew__head">
                      <span className="cd-dot" style={{ background: st[0] }} />
                      <span className="cd-crew__id">{c.id}</span>
                      <span className="cd-crew__team">
                        {c.lead} · {c.size} people · {c.van}
                      </span>
                      <span className="cd-pill" style={{ background: st[1], color: st[2] }}>
                        {c.status}
                      </span>
                    </div>
                    <div className="cd-crew__facts">
                      <div className="cd-fact">
                        <span className="cd-fact__k">Job</span>
                        <span className="cd-fact__v cd-fact__v--mono">{c.job}</span>
                      </div>
                      <div className="cd-fact">
                        <span className="cd-fact__k">ETA</span>
                        <span className="cd-fact__v">{c.eta}</span>
                      </div>
                      <div className="cd-fact">
                        <span className="cd-fact__k">Permit to dig</span>
                        <span className="cd-fact__v" style={{ color: permitInk(c.permit) }}>
                          {c.permit}
                        </span>
                      </div>
                    </div>
                    <div className="cd-crew__foot">
                      {c.skills.map((k) => (
                        <span key={k} className="cd-skill">
                          {k}
                        </span>
                      ))}
                      <span className="cd-crew__street">{c.street}</span>
                    </div>
                    {c.status === 'Available' && selL && (
                      <button type="button" className="cd-assign" onClick={() => assign(c)}>
                        Assign {selL.id}
                      </button>
                    )}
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
