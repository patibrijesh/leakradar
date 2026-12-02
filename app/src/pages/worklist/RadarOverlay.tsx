import type { CSSProperties, ReactElement } from 'react';
import type { Map as MLMap } from 'maplibre-gl';
import { LRData } from '../../lib/lrData';
import type { Lead, LeadSource } from '../../lib/types';
import { SWEEP_ON, SWEEP_SECONDS, band, type Decision } from './constants';

export interface RadarOverlayProps {
  map: MLMap;
  el: HTMLDivElement;
  leads: Lead[];
  sel: string | null;
  hover: string | null;
  status: Record<string, Decision>;
  src: Record<LeadSource, boolean>;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

const halo: CSSProperties = { paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 4, strokeLinejoin: 'round' };

/**
 * SVG drawn over the radar map: crosshair, range rings in metres, DMA labels with open counts,
 * the rotating sweep and one blip per lead on its true location (colour = band, size = sources).
 * Re-rendered by the parent whenever the map moves or resizes.
 */
export function RadarOverlay({ map: m, el, leads, sel, hover, status, src, onSelect, onHover }: RadarOverlayProps) {
  const T = SWEEP_SECONDS;
  const anim = SWEEP_ON;
  const D = LRData;
  const kids: ReactElement[] = [];
  const W = el.clientWidth;
  const H = el.clientHeight;
  const c = m.project(D.center);
  const p2 = m.project(D.ll(100, 0));
  const ppm = (p2.x - c.x) / 100;
  const Rm = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - c.x, y - c.y)));

  kids.push(
    <line key="hx" x1={0} y1={c.y} x2={W} y2={c.y} stroke="#1e3a8a" strokeOpacity={0.18} />,
    <line key="vy" x1={c.x} y1={0} x2={c.x} y2={H} stroke="#1e3a8a" strokeOpacity={0.18} />,
  );
  [250, 500, 750, 1000, 1250].forEach((d) => {
    const r = d * ppm;
    kids.push(
      <circle key={'rg' + d} cx={c.x} cy={c.y} r={r} fill="none" stroke="#1e3a8a" strokeOpacity={d % 500 === 0 ? 0.32 : 0.18} strokeWidth={1} strokeDasharray={d % 500 === 0 ? undefined : '3 4'} />,
    );
    if (c.y + r < H - 48)
      kids.push(
        <text key={'rt' + d} x={c.x + 5} y={c.y + r - 5} fontSize={11} fontFamily="IBM Plex Mono" fill="#334155" style={halo}>
          {d >= 1000 ? d / 1000 + ' km' : d + ' m'}
        </text>,
      );
  });
  D.dmaList.forEach((d) => {
    const n = d.name;
    const cnt = leads.filter((l) => l.dma === n && !status[l.id]).length;
    const q = m.project(D.ll(d.cx, d.cy));
    const x = Math.min(Math.max(q.x, 70), W - 70);
    const y = Math.min(Math.max(q.y, 24), H - 30);
    kids.push(
      <g key={'dm' + n} style={{ pointerEvents: 'none' }}>
        <text x={x} y={y} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing=".08em" fill="#1e3a8a" style={halo}>
          {'DMA ' + n.toUpperCase()}
        </text>
        <text x={x} y={y + 14} textAnchor="middle" fontSize={11} fill="#475569" style={halo}>
          {cnt + ' open'}
        </text>
      </g>,
    );
  });
  if (anim) {
    const sl: ReactElement[] = [];
    for (let i = 0; i < 16; i++) {
      const a1 = -(i + 1) * 3.5;
      const a2 = -i * 3.5;
      const f = (a: number) => [Rm * Math.sin((a * Math.PI) / 180), -Rm * Math.cos((a * Math.PI) / 180)];
      const [x1, y1] = f(a1);
      const [x2, y2] = f(a2);
      sl.push(<path key={i} d={`M0,0L${x1},${y1}A${Rm},${Rm} 0 0 1 ${x2},${y2}Z`} fill="#2563eb" fillOpacity={0.16 * (1 - i / 16)} />);
    }
    kids.push(
      <g key="sw" transform={`translate(${c.x},${c.y})`}>
        <g className="wl-radar__sweep" style={{ transformOrigin: '0px 0px', animation: `lrsweep ${T}s linear infinite` }}>
          {sl}
          <line x1={0} y1={0} x2={0} y2={-Rm} stroke="#2563eb" strokeWidth={1.5} strokeOpacity={0.85} />
        </g>
      </g>,
    );
  }
  kids.push(<circle key="ctr" cx={c.x} cy={c.y} r={5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />);

  // Label placement: selected first, then by score; try right, left, above, below; skip if all collide.
  const placed: number[][] = [];
  const order = [...leads].sort((a, b) => Number(b.id === sel) - Number(a.id === sel) || b.score - a.score);
  const lab: Record<string, { x: number; y: number; a: 'start' | 'end'; t: string }> = {};
  order.forEach((l) => {
    const q = m.project(l.c);
    const sz = 5 + l.src.length * 2;
    const isSel = sel === l.id;
    const txt = isSel ? l.id + ' · ' + l.score : l.id.slice(3);
    const w = txt.length * 7.6 + 4;
    const cands: [number, number, 'start' | 'end'][] = [
      [q.x + sz + 7, q.y + 4, 'start'],
      [q.x - sz - 7, q.y + 4, 'end'],
      [q.x - w / 2, q.y - sz - 8, 'start'],
      [q.x - w / 2, q.y + sz + 16, 'start'],
    ];
    let pick: [number, number, 'start' | 'end', number[] | null] | null = null;
    for (const [lx, ly, an] of cands) {
      const x0 = an === 'end' ? lx - w : lx;
      const box = [x0, ly - 12, x0 + w, ly + 3];
      if (!placed.some((b) => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) {
        pick = [lx, ly, an, box];
        break;
      }
    }
    placed.push([q.x - sz, q.y - sz, q.x + sz, q.y + sz]);
    if (pick || isSel) {
      const p = pick || [cands[0][0], cands[0][1], 'start', null];
      if (p[3]) placed.push(p[3]);
      lab[l.id] = { x: p[0], y: p[1], a: p[2], t: txt };
    }
  });

  leads.forEach((l) => {
    const q = m.project(l.c);
    const x = q.x;
    const y = q.y;
    const brg = ((Math.atan2(x - c.x, -(y - c.y)) * 180) / Math.PI + 360) % 360;
    const b = band(l.score);
    const sz = 5 + l.src.length * 2;
    const on = l.src.some((s) => src[s]);
    const done = !!status[l.id];
    const isSel = sel === l.id;
    const isHov = hover === l.id;
    const lb = lab[l.id];
    kids.push(
      <g
        key={l.id}
        onClick={() => onSelect(l.id)}
        onMouseEnter={() => onHover(l.id)}
        onMouseLeave={() => onHover(null)}
        style={{ cursor: 'pointer', pointerEvents: 'auto', opacity: !on ? 0.2 : done ? 0.45 : 1, transition: 'opacity .2s' }}
      >
        {anim && !done && on && (
          <circle
            cx={x}
            cy={y}
            r={sz}
            fill={b.color}
            className="wl-radar__ping"
            style={{ transformOrigin: `${x}px ${y}px`, animation: `lrping ${T}s ease-out ${((brg / 360) * T).toFixed(2)}s infinite`, opacity: 0 }}
          />
        )}
        {(isSel || isHov) && <circle cx={x} cy={y} r={sz + 6} fill="none" stroke="#2563eb" strokeWidth={isSel ? 2 : 1.2} strokeOpacity={isSel ? 1 : 0.6} />}
        <circle cx={x} cy={y} r={sz} fill={done ? '#ffffff' : b.color} stroke={done ? b.color : '#ffffff'} strokeWidth={2} />
        {(lb || isHov) && (
          <text
            x={lb ? lb.x : x + sz + 7}
            y={lb ? lb.y : y + 4}
            textAnchor={lb ? lb.a : 'start'}
            fontSize={12.5}
            fontWeight={isSel ? 700 : 600}
            fill="#0f172a"
            fontFamily="IBM Plex Mono"
            style={halo}
          >
            {isSel ? l.id + ' · ' + l.score : l.id.slice(3)}
          </text>
        )}
        <circle cx={x} cy={y} r={sz + 10} fill="transparent" />
      </g>,
    );
  });

  return (
    <svg width={W} height={H} style={{ display: 'block', fontFamily: 'IBM Plex Sans', overflow: 'hidden' }}>
      {kids}
    </svg>
  );
}
