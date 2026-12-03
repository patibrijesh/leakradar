import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AppRail } from '../components/AppRail';
import * as LROps from '../data/lrOps';
import {
  TECHNICIANS, dayPlan, dmaBalance, dmaBalances, inlets, leadAreaFC, leadExtra, leadGeom, makeRepairJob, prepareExtra, remainingArea, stageOf, trunkFlows,
  type RepairJob, type Stage,
} from '../data/lrOpsExtra';
import { LRData } from '../lib/lrData';
import { createMap } from '../lib/lrMap';
import { installCutawayServices, installNetworkLayers, type CutawayServices, type NetworkLayers } from '../lib/lrNetworkLayers';
import type { FC, LeadSource, MapController, MapView } from '../lib/types';
import { AssistantDrawer } from './worklist/AssistantDrawer';
import { DEFAULT_LAYERS, type Decision, type TwinLayer } from './worklist/constants';
import { DayPlanPanel } from './worklist/DayPlanPanel';
import { DetailPanel } from './worklist/DetailPanel';
import { DmaPanel } from './worklist/DmaPanel';
import { NetworkView } from './worklist/NetworkView';
import { RadarOverlay } from './worklist/RadarOverlay';
import { RadarView } from './worklist/RadarView';
import { TwinView } from './worklist/TwinView';
import { ViewToolbar, type MainView } from './worklist/ViewToolbar';
import { WorklistHeader } from './worklist/WorklistHeader';
import { WorklistPanel, type SortKey } from './worklist/WorklistPanel';
import './worklist/Worklist.css';

const DEFAULT_LEAD = 'LR-2417';
const ALL_SOURCES: Record<LeadSource, boolean> = { ACO: true, DMA: true, SAT: true, CUST: true, MTR: true };
const VIEWS: MainView[] = ['network', 'plan', 'radar', 'twin'];
const PINNED_STAGES: Stage[] = ['Pinpointed', 'Crew sent', 'Fixed'];

/**
 * Landing page (Leak Radar): worklist · Network (water balance, default) / Day plan / Radar / 3D twin · detail panel,
 * plus the assistant drawer. `/?view=twin|radar|plan` opens another view, `/?ai=1` opens the assistant.
 */
export function Worklist() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, Decision>>({});
  const [view, setViewState] = useState<MainView>(() => {
    const v = new URLSearchParams(location.search).get('view') as MainView | null;
    return v && VIEWS.includes(v) ? v : 'network';
  });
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
  /** Network map controller + its water-balance layers. */
  const [net, setNet] = useState<{ ctl: MapController; nl: NetworkLayers } | null>(null);
  const [fullReady, setFullReady] = useState(false);
  /** Offline street-grid fallback in use (known once LRData.ready resolves). */
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    LRData.ready.then((d) => setOffline(d.synthetic));
  }, []);
  const [, setRv] = useState(0);
  // Worklist extensions
  const [sort, setSort] = useState<SortKey>('loss');
  const [dmaSel, setDmaSel] = useState<string | null>(null);
  const [evHover, setEvHover] = useState<number | null>(null);
  const [tech, setTech] = useState(TECHNICIANS[0].id);
  const [planActive, setPlanActive] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [jobs, setJobs] = useState<Record<string, RepairJob>>({});
  const [stageOv, setStageOv] = useState<Record<string, Stage>>({});

  const miniRef = useRef<HTMLDivElement>(null);
  const fullRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const netRef = useRef<HTMLDivElement>(null);
  const mini = useRef<MapController | null>(null);
  const full = useRef<MapController | null>(null);
  const rmap = useRef<MapController | null>(null);
  const nmap = useRef<MapController | null>(null);
  const dig = useRef<CutawayServices | null>(null);
  const pl = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const tHRef = useRef(0);
  const readyRef = useRef(false);

  // Latest values for map callbacks that fire asynchronously (onReady, map clicks).
  const latest = useRef({ layers, iso, twinMode, sel, status, view, net, tech });
  useLayoutEffect(() => {
    latest.current = { layers, iso, twinMode, sel, status, view, net, tech };
  });

  const setTH = (t: number) => {
    tHRef.current = t;
    setTHState(t);
  };

  const select = useCallback((id: string, fly = true) => {
    setSel(id);
    setNotice(false);
    setCopied(false);
    setDmaSel(null);
    setEvHover(null);
    latest.current.sel = id;
    mini.current?.select(id);
    full.current?.select(id);
    const s = latest.current;
    const g = leadGeom(id);
    if (s.view === 'plan') {
      const inPlan = dayPlan(s.tech).stops.some((x) => x.lead === id);
      if (inPlan) setPlanActive(id);
    }
    if (fly && g && s.net && (s.view === 'network' || s.view === 'plan')) s.net.nl.flyTo(LRData.ll(g.xy[0], g.xy[1]), s.view === 'plan' ? 16.6 : 16);
  }, []);

  const toggleSeg = useCallback((id: string) => setChecked((c) => ({ ...c, [id]: !c[id] })), []);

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
        dig.current = installCutawayServices(ctl);
        setFullReady(true);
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

  const initNet = useCallback(() => {
    if (nmap.current || !netRef.current) return;
    const ctl = createMap(netRef.current, {
      onReady: () => {
        const nl = installNetworkLayers(ctl, {
          onLead: (id) => select(id),
          onDma: (name) => {
            setDmaSel(name);
            setEvHover(null);
          },
          onSegment: (id) => toggleSeg(id),
        });
        nl.setBalance(dmaBalances());
        setNet({ ctl, nl });
      },
    });
    nmap.current = ctl;
  }, [select, toggleSeg]);

  const setView = useCallback((v: MainView) => {
    setViewState(v);
    if (v === 'plan' && latest.current.view !== 'plan' && readyRef.current) setPlanActive(dayPlan(latest.current.tech).stops[0]?.lead ?? null);
    latest.current.view = v;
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
    // The rail's "Worklist" item asks for 'radar' (the original home view); home is now the Network view.
    const onView = (e: Event) => {
      const d = (e as CustomEvent<string>).detail;
      setView(d === 'twin' ? 'twin' : 'network');
    };
    window.addEventListener('lr-assistant', onAi);
    window.addEventListener('lr-view', onView);
    const html = document.documentElement;
    const prev = [html.style.overflow, html.style.height, document.body.style.overflow, document.body.style.height];
    html.style.overflow = 'hidden';
    html.style.height = '100%';
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
    let live = true;
    // Data ready: derive the extension data, create the mini map and the map for the current view, select the default lead.
    LRData.ready.then(() => {
      if (!live) return;
      prepareExtra();
      readyRef.current = true;
      setReady(true);
      if (latest.current.view === 'plan') setPlanActive(dayPlan(latest.current.tech).stops[0]?.lead ?? null);
      initMini();
      const v = latest.current.view;
      if (v === 'network' || v === 'plan') initNet();
      else if (v === 'radar') initRadar();
      else initFull();
      select(DEFAULT_LEAD, false);
    });
    return () => {
      live = false;
      window.__lrAssistant = false;
      window.removeEventListener('lr-assistant', onAi);
      window.removeEventListener('lr-view', onView);
      [html.style.overflow, html.style.height, document.body.style.overflow, document.body.style.height] = prev;
    };
  }, [setView, initMini, initRadar, initFull, initNet, select]);

  // Unmount: tear down maps and the replay timer.
  useEffect(
    () => () => {
      clearInterval(pl.current);
      for (const r of [rmap, mini, full, nmap]) {
        r.current?.destroy();
        r.current = null;
      }
    },
    [],
  );

  // View switched: lazily create the map for the view, then resize it once laid out.
  useEffect(() => {
    if (!viewReq || !ready) return;
    const v = latest.current.view;
    const ctl = v === 'twin' ? (initFull(), full) : v === 'radar' ? (initRadar(), rmap) : (initNet(), nmap);
    const t = setTimeout(() => ctl.current?.resize(), 30);
    return () => clearTimeout(t);
  }, [viewReq, ready, initFull, initRadar, initNet]);

  const leads = ready ? LRData.leads : [];
  const sorted = [...leads].sort((a, b) => b.score - a.score);
  const L = leads.find((l) => l.id === sel);
  const stage = useCallback((id: string) => stageOf(id, status[id], stageOv[id]), [status, stageOv]);
  const plan = ready ? dayPlan(tech) : null;
  const balances = useMemo(() => (ready ? dmaBalances() : []), [ready]);
  const inl = useMemo(() => (ready ? inlets() : []), [ready]);
  const flows = useMemo(() => (ready ? trunkFlows() : []), [ready]);

  // Network layers: lead uncertainty areas (dimmed once decided, or outside the technician's plan).
  useEffect(() => {
    if (!net || !ready) return;
    const inPlan = new Set(view === 'plan' && plan ? plan.stops.map((s) => s.lead) : []);
    const pinned: Record<string, boolean> = {};
    LRData.leads.forEach((l) => {
      if (stageOv[l.id] && PINNED_STAGES.includes(stageOv[l.id])) pinned[l.id] = true;
    });
    net.nl.setLeads(leadAreaFC(LRData.leads, (l) => ({ score: l.score, dim: (status[l.id] && status[l.id] !== 'crew') || (view === 'plan' && !inPlan.has(l.id)) ? 1 : 0 }), pinned));
  }, [net, ready, status, view, plan, stageOv]);

  useEffect(() => {
    net?.nl.setSelected(view === 'plan' ? null : sel);
  }, [net, sel, view]);

  // Day plan on the map: street-following route, pipe segments (checked = grey), shrinking remaining search area.
  useEffect(() => {
    if (!net) return;
    if (view !== 'plan' || !plan) {
      net.nl.setPlan(null);
      return;
    }
    const f = (features: FC['features']): FC => ({ type: 'FeatureCollection', features });
    const ll = (p: [number, number]) => LRData.ll(p[0], p[1]);
    net.nl.setPlan({
      route: f(plan.stops.map((s) => ({ type: 'Feature', properties: { lead: s.lead }, geometry: { type: 'LineString', coordinates: s.route.map(ll) } }))),
      segs: f(
        plan.stops.flatMap((s) =>
          s.segments.map((sg) => ({
            type: 'Feature',
            properties: { id: sg.id, checked: checked[sg.id] ? 1 : 0, active: !planActive || planActive === s.lead ? 1 : 0 },
            geometry: { type: 'LineString', coordinates: sg.pts.map(ll) },
          })),
        ),
      ),
      remain: f(
        plan.stops
          .filter((s) => !jobs[s.lead] && leadExtra(s.lead).precision !== 'point')
          .map((s) => remainingArea(s.segments, checked))
          .filter((r): r is NonNullable<typeof r> => !!r)
          .map((r) => ({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [r] } })),
      ),
    });
  }, [net, view, plan, checked, planActive, jobs]);

  // Entering the day plan / changing technician: fit the route and open the first stop not yet handed off.
  useEffect(() => {
    if (!net || view !== 'plan' || !plan) return;
    const pts = [plan.tech.start.xy, ...plan.stops.map((s) => leadGeom(s.lead)?.xy ?? plan.tech.start.xy)];
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    net.ctl.map.fitBounds([LRData.ll(Math.min(...xs), Math.min(...ys)), LRData.ll(Math.max(...xs), Math.max(...ys))], { padding: { top: 70, bottom: 70, left: 90, right: 90 }, duration: 600, maxZoom: 16.2 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [net, view, tech]);

  // Twin cutaway of a pinpointed lead: buried services + depth tag.
  const selStage = sel ? stage(sel) : null;
  const digLead = view === 'twin' && twinMode === 'cutaway' && L && leadExtra(L.id).side === 'network' && selStage && PINNED_STAGES.includes(selStage) ? L : null;
  useEffect(() => {
    if (fullReady) dig.current?.set(digLead, digLead ? null : (LRData.leads.find((l) => l.id === latest.current.sel) ?? null));
  }, [fullReady, digLead]);
  const digHint =
    view === 'twin' && twinMode === 'cutaway' && L && !digLead
      ? leadExtra(L.id).side === 'customer'
        ? L.id + ' is a customer-side supply pipe leak: no excavation by the mains crew.'
        : 'Buried services and dig depth appear once a lead is pinpointed. ' + L.id + ' is at “' + selStage + '”.'
      : null;

  // Right panel content: technician day plan, DMA water balance, or the lead detail.
  const altKind = view === 'plan' ? 'plan' : view === 'network' && dmaSel ? 'dma' : null;
  useEffect(() => {
    if (!altKind) {
      const t = setTimeout(() => mini.current?.resize(), 30);
      return () => clearTimeout(t);
    }
  }, [altKind]);

  const decide = (kind: Decision) => {
    if (!sel) return;
    const next = { ...status, [sel]: kind };
    const nextLead = LRData.leads.filter((l) => !next[l.id]).sort((a, b) => b.score - a.score)[0];
    setStatus(next);
    if (nextLead) select(nextLead.id);
  };

  const handoff = (id: string) => {
    const l = LRData.leads.find((x) => x.id === id);
    if (!l) return;
    const crew = LROps.crews.find((c) => c.status === 'Available' && c.skills.includes('Excavation')) ?? LROps.crews[0];
    setJobs({ ...jobs, [id]: makeRepairJob(l, { id: crew.id, lead: crew.lead }) });
    setStageOv({ ...stageOv, [id]: 'Crew sent' });
    setStatus({ ...status, [id]: 'crew' });
  };

  const resizeSoon = () => {
    setTimeout(() => {
      mini.current?.resize();
      full.current?.resize();
      nmap.current?.resize();
      rmap.current?.resize();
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

  const dim: Record<string, boolean> = {};
  leads.forEach((l) => {
    if ((status[l.id] && status[l.id] !== 'crew') || (view === 'plan' && plan && !plan.stops.some((s) => s.lead === l.id))) dim[l.id] = true;
  });
  const dmaB = dmaSel ? dmaBalance(dmaSel) : undefined;
  const openLoss = leads.filter((l) => !status[l.id] && leadExtra(l.id).side === 'network').reduce((a, l) => a + leadExtra(l.id).loss, 0);

  const alt =
    altKind === 'plan' && plan ? (
      <DayPlanPanel
        plan={plan}
        leads={leads}
        active={planActive}
        checked={checked}
        jobs={jobs}
        stage={stage}
        onActive={(id) => {
          setPlanActive(id);
          select(id);
        }}
        onToggleSeg={toggleSeg}
        onCheckAll={(lead, on) => {
          const st = plan.stops.find((s) => s.lead === lead);
          if (!st) return;
          const nx = { ...checked };
          st.segments.forEach((sg) => (nx[sg.id] = on));
          setChecked(nx);
        }}
        onHandoff={handoff}
      />
    ) : altKind === 'dma' && dmaB ? (
      <DmaPanel
        b={dmaB}
        leads={leads.filter((l) => l.dma === dmaB.name)}
        stage={stage}
        decided={(id) => !!status[id] && status[id] !== 'crew'}
        onSelect={(id) => select(id)}
        onClose={() => setDmaSel(null)}
      />
    ) : undefined;

  return (
    <>
      <AppRail active={view === 'twin' ? 'twin' : 'worklist'} />
      <div className="wl-page">
        <WorklistHeader
          detected={leads.length}
          toDecide={leads.filter((l) => !status[l.id]).length}
          withCrews={leads.filter((l) => status[l.id] === 'crew').length}
          openLoss={openLoss}
          synthetic={offline}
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
            sort={sort}
            onSort={setSort}
            stage={stage}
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
              techs={TECHNICIANS}
              tech={tech}
              onTech={(id) => {
                setTech(id);
                setPlanActive(dayPlan(id).stops[0]?.lead ?? null);
              }}
            />
            <NetworkView
              visible={view === 'network' || view === 'plan'}
              mapRef={netRef}
              map={net ? net.ctl.map : null}
              layers={net ? net.nl : null}
              planMode={view === 'plan'}
              sel={sel}
              onSelect={select}
              overlay={{
                leads,
                dim,
                sel,
                hover,
                evHover,
                onEvHover: setEvHover,
                balances,
                dmaSel: view === 'network' ? dmaSel : null,
                onDma: (name) => {
                  setDmaSel(name);
                  setEvHover(null);
                  if (view === 'plan') setView('network');
                },
                inlets: inl,
                flows,
                showEvidence: view === 'network' && !dmaSel,
                plan:
                  view === 'plan' && plan
                    ? { stops: plan.stops.map((s) => ({ lead: s.lead, listen: s.listen })), depot: { xy: plan.tech.start.xy, label: plan.tech.start.label }, active: planActive }
                    : null,
              }}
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
              dig={digLead}
              digHint={digHint}
            />
          </main>

          <DetailPanel
            lead={L}
            miniRef={miniRef}
            iso={iso}
            notice={notice}
            copied={copied}
            queued={!!(L && queued[L.id])}
            stage={sel ? stage(sel) : 'Area flagged'}
            evHover={evHover}
            onEvHover={setEvHover}
            evOnMap={view === 'network'}
            alt={alt}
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
