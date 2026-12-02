import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AppRail } from '../components/AppRail';
import * as LROps from '../data/lrOps';
import { LRData } from '../lib/lrData';
import { createMap } from '../lib/lrMap';
import type { LeadSource, MapController, MapView } from '../lib/types';
import { AssistantDrawer } from './worklist/AssistantDrawer';
import { DEFAULT_LAYERS, type Decision, type TwinLayer } from './worklist/constants';
import { DetailPanel } from './worklist/DetailPanel';
import { RadarOverlay } from './worklist/RadarOverlay';
import { RadarView } from './worklist/RadarView';
import { TwinView } from './worklist/TwinView';
import { ViewToolbar, type MainView } from './worklist/ViewToolbar';
import { WorklistHeader } from './worklist/WorklistHeader';
import { WorklistPanel } from './worklist/WorklistPanel';
import './worklist/Worklist.css';

const DEFAULT_LEAD = 'LR-2417';
const ALL_SOURCES: Record<LeadSource, boolean> = { ACO: true, DMA: true, SAT: true, CUST: true, MTR: true };

/**
 * Landing page (Leak Radar Twin): worklist · Radar / 3D twin · lead detail, plus the assistant drawer.
 * `/?view=twin` opens the twin, `/?ai=1` opens the assistant.
 */
export function Worklist() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, Decision>>({});
  const [view, setViewState] = useState<MainView>(() => (new URLSearchParams(location.search).get('view') === 'twin' ? 'twin' : 'radar'));
  const [viewReq, setViewReq] = useState(0);
  const [twinMode, setTwinModeState] = useState<MapView>('3d');
  const [src, setSrc] = useState<Record<LeadSource, boolean>>(ALL_SOURCES);
  const [iso, setIso] = useState(false);
  const [tH, setTHState] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ai, setAi] = useState(() => new URLSearchParams(location.search).get('ai') === '1');
  const [notice, setNotice] = useState(false);
  const [copied, setCopied] = useState(false);
  const [queued, setQueued] = useState<Record<string, boolean>>({});
  const [layers, setLayers] = useState<Record<TwinLayer, boolean>>(DEFAULT_LAYERS);
  const [collapsed, setCollapsed] = useState(false);
  /** Radar map controller, set once its style has loaded and the radar look is applied. */
  const [radarMap, setRadarMap] = useState<MapController | null>(null);
  const [, setRv] = useState(0);

  const miniRef = useRef<HTMLDivElement>(null);
  const fullRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const mini = useRef<MapController | null>(null);
  const full = useRef<MapController | null>(null);
  const rmap = useRef<MapController | null>(null);
  const pl = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const tHRef = useRef(0);

  // Latest values for map callbacks that fire asynchronously (onReady).
  const latest = useRef({ layers, iso, twinMode, sel, status, view });
  useLayoutEffect(() => {
    latest.current = { layers, iso, twinMode, sel, status, view };
  });

  const setTH = (t: number) => {
    tHRef.current = t;
    setTHState(t);
  };

  const select = useCallback((id: string) => {
    setSel(id);
    setNotice(false);
    setCopied(false);
    latest.current.sel = id;
    mini.current?.select(id);
    full.current?.select(id);
  }, []);

  const initMini = useCallback(() => {
    if (mini.current || !miniRef.current) return;
    mini.current = createMap(miniRef.current, { onSelect: (id) => select(id), iso: latest.current.iso });
    mini.current.map.scrollZoom.disable();
  }, [select]);

  const initFull = useCallback(() => {
    if (full.current || !fullRef.current) return;
    const ctl = createMap(fullRef.current, {
      onSelect: (id) => select(id),
      onReady: () => {
        const s = latest.current;
        (Object.entries(s.layers) as [TwinLayer, boolean][]).forEach(([k, v]) => ctl.setLayer(k, v));
        ctl.setIsolation(s.iso);
        ctl.setView(s.twinMode);
      },
    });
    full.current = ctl;
    if (latest.current.sel) ctl.select(latest.current.sel);
  }, [select]);

  const initRadar = useCallback(() => {
    if (rmap.current || !radarRef.current) return;
    const D = LRData;
    const ctl = createMap(radarRef.current, {
      onReady: () => {
        const m = ctl.map;
        ctl.setView('map');
        m.stop();
        ['leads', 'lead-sel', 'lead-cols'].forEach((id) => m.getLayer(id) && m.setLayoutProperty(id, 'visibility', 'none'));
        m.setPaintProperty('dma-fill', 'fill-opacity', 0.75);
        m.setPaintProperty('dma-fill', 'fill-color', ['match', ['get', 'id'], 'DMA-04', '#dbeafe', 'DMA-07', '#e0f2fe', 'DMA-11', '#ede9fe', '#e2f3ea']);
        m.setPaintProperty('dma-line', 'line-width', 2.4);
        m.setPaintProperty('dma-line', 'line-opacity', 0.8);
        m.setPaintProperty('buildings', 'fill-extrusion-opacity', 0.55);
        m.dragRotate.disable();
        m.touchZoomRotate.disableRotation();
        m.fitBounds([D.ll(-990, -760), D.ll(990, 760)], { padding: 16, duration: 0, pitch: 0, bearing: 0 });
        const bump = () => setRv((v) => v + 1);
        m.on('move', bump);
        m.on('resize', bump);
        setRadarMap(ctl);
      },
    });
    rmap.current = ctl;
  }, []);

  const setView = useCallback((v: MainView) => {
    setViewState(v);
    setViewReq((n) => n + 1);
  }, []);

  const setTwinMode = (m: MapView) => {
    setTwinModeState(m);
    latest.current.twinMode = m;
    full.current?.setView(m);
  };

  // Mount: assistant/view events from the rail, page-level scroll lock, data readiness.
  useEffect(() => {
    window.__lrAssistant = true;
    const onAi = () => setAi(true);
    const onView = (e: Event) => setView((e as CustomEvent<MainView>).detail);
    window.addEventListener('lr-assistant', onAi);
    window.addEventListener('lr-view', onView);
    const html = document.documentElement;
    const prev = [html.style.overflow, html.style.height, document.body.style.overflow, document.body.style.height];
    html.style.overflow = 'hidden';
    html.style.height = '100%';
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
    let live = true;
    // Data ready: create the mini + radar maps, select the default lead, and the twin if it is showing.
    LRData.ready.then(() => {
      if (!live) return;
      setReady(true);
      initMini();
      initRadar();
      select(DEFAULT_LEAD);
      if (latest.current.view === 'twin') initFull();
    });
    return () => {
      live = false;
      window.__lrAssistant = false;
      window.removeEventListener('lr-assistant', onAi);
      window.removeEventListener('lr-view', onView);
      [html.style.overflow, html.style.height, document.body.style.overflow, document.body.style.height] = prev;
    };
  }, [setView, initMini, initRadar, initFull, select]);

  // Unmount: tear down maps and the replay timer.
  useEffect(
    () => () => {
      clearInterval(pl.current);
      for (const r of [rmap, mini, full]) {
        r.current?.destroy();
        r.current = null;
      }
    },
    [],
  );

  // View switched: lazily create the map for the view, then resize it once laid out.
  useEffect(() => {
    if (!viewReq) return;
    if (latest.current.view === 'twin') {
      initFull();
      const t = setTimeout(() => full.current?.resize(), 30);
      return () => clearTimeout(t);
    }
    initRadar();
    const t = setTimeout(() => rmap.current?.resize(), 30);
    return () => clearTimeout(t);
  }, [viewReq, initFull, initRadar]);

  const leads = ready ? LRData.leads : [];
  const sorted = [...leads].sort((a, b) => b.score - a.score);
  const L = leads.find((l) => l.id === sel);

  const decide = (kind: Decision) => {
    if (!sel) return;
    const next = { ...status, [sel]: kind };
    const nextLead = LRData.leads.filter((l) => !next[l.id]).sort((a, b) => b.score - a.score)[0];
    setStatus(next);
    if (nextLead) select(nextLead.id);
  };

  const resizeSoon = () => {
    setTimeout(() => {
      mini.current?.resize();
      full.current?.resize();
    }, 240);
  };

  const play = () => {
    if (playing) {
      clearInterval(pl.current);
      setPlaying(false);
      return;
    }
    setPlaying(true);
    setTH(tHRef.current <= 0 ? 168 : tHRef.current);
    pl.current = setInterval(() => {
      const t = tHRef.current - 2;
      if (t <= 0) {
        clearInterval(pl.current);
        setTH(0);
        setPlaying(false);
      } else setTH(t);
    }, 70);
  };

  const toggleIso = () => {
    const on = !iso;
    setIso(on);
    mini.current?.setIsolation(on);
    full.current?.setIsolation(on);
  };

  const radarLeads = leads.filter((l) => (LROps.firstSeenH[l.id] ?? 0) >= tH);
  const visibleCount = leads.filter((l) => (LROps.firstSeenH[l.id] ?? 0) >= tH).length;
  const overlay = radarMap ? (
    <RadarOverlay map={radarMap.map} el={radarMap.map.getContainer() as HTMLDivElement} leads={radarLeads} sel={sel} hover={hover} status={status} src={src} onSelect={select} onHover={setHover} />
  ) : null;

  return (
    <>
      <AppRail active={view === 'twin' ? 'twin' : 'worklist'} />
      <div className="wl-page">
        <WorklistHeader
          detected={leads.length}
          toDecide={leads.filter((l) => !status[l.id]).length}
          withCrews={leads.filter((l) => status[l.id] === 'crew').length}
          aiOpen={ai}
          onToggleAi={() => setAi(!ai)}
        />

        <div className="wl-cols" style={{ gridTemplateColumns: (collapsed ? '56px' : '300px') + ' minmax(0,1fr) 380px' }}>
          <WorklistPanel
            sorted={sorted}
            status={status}
            sel={sel}
            hover={hover}
            collapsed={collapsed}
            withCrews={leads.filter((l) => status[l.id] === 'crew').length}
            onToggle={() => {
              setCollapsed(!collapsed);
              resizeSoon();
            }}
            onExpand={() => {
              setCollapsed(false);
              resizeSoon();
            }}
            onSelect={select}
            onHover={setHover}
          />

          <main className="wl-main">
            <ViewToolbar
              view={view}
              onView={setView}
              src={src}
              onToggleSrc={(k) => setSrc({ ...src, [k]: !src[k] })}
              twinMode={twinMode}
              onTwinMode={setTwinMode}
            />
            <RadarView
              visible={view === 'radar'}
              mapRef={radarRef}
              overlay={overlay}
              tH={tH}
              playing={playing}
              visibleCount={visibleCount}
              total={leads.length}
              onPlay={play}
              onScrub={(t) => setTH(t)}
              onNow={() => {
                clearInterval(pl.current);
                setTH(0);
                setPlaying(false);
              }}
            />
            <TwinView
              visible={view === 'twin'}
              mapRef={fullRef}
              layers={layers}
              onToggleLayer={(k) => {
                setLayers({ ...layers, [k]: !layers[k] });
                full.current?.setLayer(k, !layers[k]);
              }}
              onZoomIn={() => full.current?.zoom(1)}
              onZoomOut={() => full.current?.zoom(-1)}
              onNorth={() => full.current?.resetNorth()}
            />
          </main>

          <DetailPanel
            lead={L}
            miniRef={miniRef}
            iso={iso}
            notice={notice}
            copied={copied}
            queued={!!(L && queued[L.id])}
            onOpenCutaway={() => {
              setView('twin');
              setTwinMode('cutaway');
            }}
            onToggleIso={toggleIso}
            onToggleNotice={() => {
              setNotice(!notice);
              setCopied(false);
            }}
            onCopyNotice={(text) => {
              navigator.clipboard?.writeText(text);
              setCopied(true);
            }}
            onQueueNotice={() => L && setQueued({ ...queued, [L.id]: true })}
            onDecide={decide}
          />
        </div>

        <AssistantDrawer open={ai} onClose={() => setAi(!ai)} sel={sel} getStatus={() => latest.current.status} select={select} />
      </div>
    </>
  );
}
