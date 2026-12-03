import type { CSSProperties, KeyboardEvent, ReactElement } from 'react';
import type { Map as MLMap } from 'maplibre-gl';
import { evidenceLinks, leadExtra, leadGeom, type DmaBalance, type Inlet, type ListenPoint, type TrunkFlow } from '../../data/lrOpsExtra';
import type { XY } from '../../lib/geoM';
import { LRData } from '../../lib/lrData';
import type { Lead } from '../../lib/types';

const halo: CSSProperties = { paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 4, strokeLinejoin: 'round' };
const MONO = 'IBM Plex Mono';

export interface DrawState {
  pts: XY[];
  cursor: XY | null;
  closed: boolean;
}

export interface NetworkOverlayProps {
  map: MLMap;
  el: HTMLDivElement;
  leads: Lead[];
  dim: Record<string, boolean>;
  sel: string | null;
  hover: string | null;
  evHover: number | null;
  onEvHover: (i: number | null) => void;
  balances: DmaBalance[];
  dmaSel: string | null;
  onDma: (name: string) => void;
  inlets: Inlet[];
  flows: TrunkFlow[];
  showEvidence: boolean;
  plan: { stops: { lead: string; listen: ListenPoint[] }[]; depot: { xy: XY; label: string }; active: string | null } | null;
  draw: DrawState | null;
  closeValves: { id: string; xy: XY }[];
}

/** Text, badges and connectors drawn over the Network map; re-rendered on every map move. */
export function NetworkOverlay(p: NetworkOverlayProps) {
  const { map: m, el } = p;
  const D = LRData;
  const W = el.clientWidth;
  const H = el.clientHeight;
  const P = (xy: XY) => {
    const q = m.project(D.ll(xy[0], xy[1]));
    return [q.x, q.y] as XY;
  };
  const z = m.getZoom();
  const kids: ReactElement[] = [];
  const drawing = !!p.draw && !p.draw.closed;
  const busy = !!p.draw;

  // Trunk mains: reservoir / boosters → DMA inlets (animated dashes show direction of flow).
  p.flows.forEach((f, k) => {
    const d = f.path.map((xy, i) => (i ? 'L' : 'M') + P(xy).map((v) => v.toFixed(1)).join(',')).join('');
    kids.push(
      <g key={'fl' + k} aria-hidden="true">
        <path d={d} fill="none" stroke="#1e3a8a" strokeOpacity={0.22} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#1e3a8a" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1.5 9" className="wl-net__flow" />
      </g>,
    );
  });
  ['SR-01', 'PS-01', 'PS-02'].forEach((id) => {
    const f = D.assets.features.find((a) => a.properties.id === id);
    if (!f) return;
    const q = m.project(f.geometry.coordinates);
    kids.push(
      <text key={'src' + id} x={q.x} y={id === 'SR-01' ? q.y - 16 : q.y + 24} textAnchor="middle" fontSize={11} fontWeight={600} fill="#1e3a8a" style={halo} aria-hidden="true">
        {id === 'SR-01' ? 'Reservoir SR-01' : 'Booster ' + id}
      </text>,
    );
  });

  // DMA labels: name, leakage and rise vs baseline (number, not just fill colour).
  p.balances.forEach((b) => {
    const a = D.dmaList.find((d) => d.name === b.name);
    if (!a) return;
    // Anchor towards the DMA's outer corner, away from the leads that cluster around its centre.
    const [x0, y0] = P([a.cx * 1.4, a.cy * 1.4]);
    if (x0 < 0 || x0 > W || y0 < 0 || y0 > H) return;
    const x = Math.min(Math.max(x0, 92), W - 92);
    const y = Math.min(Math.max(y0, 26), H - 26);
    if ((x > W - 150 && y < 150) || (busy && x < 330 && y < 260)) return; // keep clear of the map controls
    const on = p.dmaSel === b.name;
    const pct = Math.round(b.rise * 100);
    const label = 'DMA ' + b.name + ': leakage ' + b.leakage.toFixed(1) + ' litres per second, ' + pct + '% above baseline. Open water balance.';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        p.onDma(b.name);
      }
    };
    kids.push(
      <g key={'dm' + b.name} role="button" tabIndex={0} aria-label={label} onClick={() => p.onDma(b.name)} onKeyDown={key} className="wl-net__dma" style={{ pointerEvents: drawing ? 'none' : 'auto', cursor: 'pointer' }}>
        <rect x={x - 80} y={y - 21} width={160} height={40} rx={6} fill="#ffffff" fillOpacity={0.94} stroke={on ? '#2563eb' : '#cbd5e1'} strokeWidth={on ? 2 : 1} />
        <text x={x} y={y - 5} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing=".08em" fill="#1e3a8a">
          {'DMA ' + b.name.toUpperCase()}
        </text>
        <text x={x} y={y + 11} textAnchor="middle" fontSize={11.5} fill="#334155">
          <tspan fontFamily={MONO} fontWeight={600} fill="#0f172a">{b.leakage.toFixed(1)}</tspan>
          {' l/s leakage · '}
          <tspan fontWeight={600} fill={pct >= 50 ? '#5b21b6' : '#334155'}>{'+' + pct + '%'}</tspan>
        </text>
      </g>,
    );
  });

  // DMA inlets: arrow into the DMA + current inflow.
  p.inlets.forEach((inl) => {
    const [x, y] = P(inl.xy);
    const [x2, y2] = P([inl.xy[0] + inl.dir[0] * 30, inl.xy[1] + inl.dir[1] * 30]);
    const a = Math.atan2(y2 - y, x2 - x);
    const deg = (a * 180) / Math.PI;
    const lx = x + Math.cos(a) * 62;
    const ly = y + Math.sin(a) * 62;
    const w = 92;
    kids.push(
      <g key={'in' + inl.meter} aria-hidden="true">
        <g transform={`translate(${x},${y}) rotate(${deg})`}>
          <path d="M-3,-6 L14,0 L-3,6 Z" fill="#1e3a8a" stroke="#ffffff" strokeWidth={1.6} strokeLinejoin="round" />
        </g>
        <rect x={lx - w / 2} y={ly - 11} width={w} height={22} rx={4} fill="#ffffff" stroke="#1e3a8a" strokeOpacity={0.35} />
        <text x={lx - w / 2 + 7} y={ly + 4} fontSize={10.5} fontFamily={MONO} fontWeight={600} fill="#1e3a8a">
          {inl.meter}
        </text>
        <text x={lx + w / 2 - 7} y={ly + 4} textAnchor="end" fontSize={11} fontFamily={MONO} fontWeight={600} fill="#0f172a">
          {inl.flow.toFixed(1)}
          <tspan fontFamily="IBM Plex Sans" fontSize={10} fontWeight={500} fill="#64748b">
            {' l/s'}
          </tspan>
        </text>
      </g>,
    );
  });

  // Day plan: depot, numbered stops, listening points for the active stop.
  if (p.plan) {
    const [dx, dy] = P(p.plan.depot.xy);
    kids.push(
      <g key="depot" aria-hidden="true">
        <rect x={dx - 9} y={dy - 9} width={18} height={18} rx={4} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />
        <path d={`M${dx - 4},${dy + 3}L${dx - 4},${dy - 1}L${dx},${dy - 4}L${dx + 4},${dy - 1}L${dx + 4},${dy + 3}Z`} fill="#ffffff" />
        <text x={dx + 14} y={dy + 4} fontSize={11.5} fontWeight={600} fill="#0f172a" style={halo}>
          {p.plan.depot.label}
        </text>
      </g>,
    );
    p.plan.stops.forEach((s, i) => {
      const g = leadGeom(s.lead);
      if (!g) return;
      const [x, y] = P(g.xy);
      const on = p.plan!.active === s.lead;
      const lpBoxes: number[][] = [];
      if (on)
        s.listen.forEach((lp, k) => {
          const [lx, ly] = P(lp.xy);
          const box = [lx + 12, ly - 8, lx + 70, ly + 8];
          const free = !lpBoxes.some((b) => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]));
          lpBoxes.push([lx - 9, ly - 9, lx + 9, ly + 9]);
          if (free) lpBoxes.push(box);
          kids.push(
            <g key={'lp' + lp.id} aria-hidden="true">
              <circle cx={lx} cy={ly} r={9} fill="#0f766e" stroke="#ffffff" strokeWidth={2} />
              <text x={lx} y={ly + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#ffffff">
                {'L' + (k + 1)}
              </text>
              {z > 15.6 && free && (
                <text x={lx + 13} y={ly + 4} fontSize={10.5} fontFamily={MONO} fontWeight={600} fill="#134e4a" style={halo}>
                  {lp.id}
                </text>
              )}
            </g>,
          );
        });
      kids.push(
        <g key={'st' + s.lead} aria-hidden="true">
          <circle cx={x - 16} cy={y - 16} r={on ? 12 : 10.5} fill={on ? '#2563eb' : '#1e3a8a'} stroke="#ffffff" strokeWidth={2} />
          <text x={x - 16} y={y - 12} textAnchor="middle" fontSize={on ? 12 : 11} fontWeight={700} fill="#ffffff">
            {i + 1}
          </text>
        </g>,
      );
    });
  }

  // Lead labels (selected first; skip labels that collide).
  const placed: number[][] = [];
  const order = [...p.leads].sort((a, b) => Number(b.id === p.sel) - Number(a.id === p.sel) || b.score - a.score);
  order.forEach((l) => {
    const g = leadGeom(l.id);
    if (!g) return;
    const [x, y] = P(g.xy);
    if (x < -40 || y < -40 || x > W + 40 || y > H + 40) return;
    const isSel = p.sel === l.id;
    const isHov = p.hover === l.id;
    const loss = leadExtra(l.id).loss;
    const txt = isSel || isHov ? l.id + ' · ' + loss.toFixed(loss < 0.1 ? 2 : 1) + ' l/s' : l.id.slice(3);
    const w = txt.length * 7.2 + 4;
    const rr = g.precision === 'area' || g.precision === 'section' ? Math.min(g.r * (P([g.xy[0] + 1, g.xy[1]])[0] - x), 60) : isSel ? 22 : 10; // selected point has a pulse ring
    const lx = x + Math.max(10, rr * 0.72) + 4;
    const ly = y - Math.max(6, rr * 0.72) + 4;
    const box = [lx, ly - 12, lx + w, ly + 3];
    if (!isSel && !isHov && placed.some((b) => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) return;
    placed.push(box);
    kids.push(
      <text
        key={'lb' + l.id}
        x={lx}
        y={ly}
        fontSize={isSel ? 12.5 : 11.5}
        fontWeight={isSel ? 700 : 600}
        fontFamily={MONO}
        fill={p.dim[l.id] && !isSel ? '#94a3b8' : '#0f172a'}
        style={halo}
        aria-hidden="true"
      >
        {txt}
      </text>,
    );
  });

  // Evidence lines for the selected lead, labelled by source (cross-highlights the evidence list).
  const L = p.sel ? p.leads.find((l) => l.id === p.sel) : undefined;
  if (L && p.showEvidence) {
    const g = leadGeom(L.id);
    const c = P(g ? g.xy : (L.xy as XY));
    const links = evidenceLinks(L);
    const chips: ReactElement[] = [];
    links.forEach((lk, n) => {
      const hot = p.evHover === lk.i;
      const dimmed = p.evHover !== null && !hot;
      lk.pts.forEach((pt, k) => {
        const [x, y] = P(pt);
        kids.push(
          <g key={'evl' + n + '-' + k} style={{ opacity: dimmed ? 0.35 : 1 }} aria-hidden="true">
            <line x1={c[0]} y1={c[1]} x2={x} y2={y} stroke="#ffffff" strokeWidth={hot ? 5 : 4} strokeLinecap="round" />
            <line x1={c[0]} y1={c[1]} x2={x} y2={y} stroke={hot ? '#1d4ed8' : '#2563eb'} strokeWidth={hot ? 2.6 : 1.6} strokeDasharray={hot ? undefined : '5 4'} strokeLinecap="round" />
            <circle cx={x} cy={y} r={hot ? 5.5 : 4.5} fill="#ffffff" stroke={hot ? '#1d4ed8' : '#2563eb'} strokeWidth={2} />
          </g>,
        );
      });
      let [x, y] = P(lk.pts[0]);
      let edge = false;
      const M = 28;
      if (x < M || y < M || x > W - M || y > H - M) {
        // clip the connector to the view and label it where it leaves
        const dx = x - c[0];
        const dy = y - c[1];
        let t = 1;
        if (dx) t = Math.min(t, ((dx > 0 ? W - M : M) - c[0]) / dx);
        if (dy) t = Math.min(t, ((dy > 0 ? H - M : M) - c[1]) / dy);
        x = c[0] + dx * Math.max(0, t);
        y = c[1] + dy * Math.max(0, t);
        edge = true;
      }
      const right = edge ? x < W / 2 : x >= c[0];
      if (!edge && Math.hypot(x - c[0], y - c[1]) < 44) y += 24; // keep clear of the lead's own label
      const tw = (lk.label.length + (edge ? 2 : 0)) * 6.3 + 12;
      const sw = lk.src.length * 6.6 + 10;
      const cw = sw + tw + 4;
      const cx0 = right ? x + 9 : x - 9 - cw;
      chips.push(
        <g
          key={'evc' + n}
          onMouseEnter={() => p.onEvHover(lk.i)}
          onMouseLeave={() => p.onEvHover(null)}
          style={{ pointerEvents: drawing ? 'none' : 'auto', cursor: 'default', opacity: p.evHover !== null && !hot ? 0.55 : 1 }}
          aria-hidden="true"
        >
          <rect x={cx0} y={y - 11} width={cw} height={22} rx={4} fill={hot ? '#eff4ff' : '#ffffff'} stroke={hot ? '#2563eb' : '#bfd3fe'} strokeWidth={hot ? 1.5 : 1} />
          <rect x={cx0 + 3} y={y - 8} width={sw} height={16} rx={3} fill="#eff4ff" />
          <text x={cx0 + 3 + sw / 2} y={y + 3.5} textAnchor="middle" fontSize={10} fontFamily={MONO} fontWeight={600} fill="#1d4ed8">
            {lk.src}
          </text>
          <text x={cx0 + sw + 8} y={y + 4} fontSize={11} fontWeight={600} fill="#0f172a">
            {lk.label + (edge ? ' →' : '')}
          </text>
        </g>,
      );
    });
    if (z >= 15.2) kids.push(...chips);
  }

  // Draw tool: polygon, vertices, rubber band; then valves to close.
  if (p.draw && p.draw.pts.length) {
    const pts = p.draw.pts.map(P);
    const ring = p.draw.closed ? pts : p.draw.cursor ? [...pts, P(p.draw.cursor)] : pts;
    const d = ring.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('') + (p.draw.closed || ring.length > 2 ? 'Z' : '');
    kids.push(
      <g key="draw" aria-hidden="true">
        <path d={d} fill="#2563eb" fillOpacity={p.draw.closed ? 0.08 : 0.05} stroke="#1d4ed8" strokeWidth={2} strokeDasharray={p.draw.closed ? undefined : '6 4'} strokeLinejoin="round" />
        {!p.draw.closed &&
          pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={i === 0 && pts.length > 2 ? 7 : 4.5} fill="#ffffff" stroke="#1d4ed8" strokeWidth={2} />)}
      </g>,
    );
  }
  p.closeValves.forEach((v) => {
    const [x, y] = P(v.xy);
    kids.push(
      <g key={'cv' + v.id} aria-hidden="true">
        <circle cx={x} cy={y} r={10} fill="rgba(220,38,38,0.14)" stroke="#dc2626" strokeWidth={2.2} />
        {z > 15 && (
          <text x={x} y={y - 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#b91c1c" style={halo}>
            {'Close ' + v.id}
          </text>
        )}
      </g>,
    );
  });

  return (
    <svg width={W} height={H} style={{ display: 'block', fontFamily: 'IBM Plex Sans', overflow: 'hidden' }}>
      {kids}
    </svg>
  );
}
