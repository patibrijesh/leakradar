import { useState } from 'react';
import type { DmaBalance } from '../../data/lrOpsExtra';

const W = 340;
const H = 196;
const PAD = { l: 30, r: 8, t: 30, b: 22 };

/**
 * Minimum night flow vs legitimate night use for the last 28 nights. The shaded gap is estimated
 * leakage; the dashed line is the baseline (legitimate use + baseline leakage); a marker shows where
 * the rise began. Hover (or focus + arrow keys) shows the night's numbers.
 */
export function NightFlowChart({ b }: { b: DmaBalance }) {
  const [hi, setHi] = useState<number | null>(null);
  const N = b.nights;
  const max = Math.ceil((Math.max(...N.map((n) => n.mnf)) * 1.1) / 2) * 2;
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (i / (N.length - 1)) * iw;
  const y = (v: number) => PAD.t + ih - (v / max) * ih;
  const line = (f: (i: number) => number) => N.map((_, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(f(i)).toFixed(1)).join('');
  const legitTop = line((i) => N[i].legit);
  const legitArea = legitTop + `L${x(N.length - 1)},${y(0)}L${x(0)},${y(0)}Z`;
  const gapArea = line((i) => N[i].mnf) + N.map((_, k) => 'L' + x(N.length - 1 - k).toFixed(1) + ',' + y(N[N.length - 1 - k].legit).toFixed(1)).join('') + 'Z';
  const base = line((i) => N[i].legit + b.base);
  const ticks = [...Array(max / 2 + 1)].map((_, k) => k * 2).filter((v) => v % (max > 12 ? 4 : 2) === 0);
  const rx = x(b.riseAt);
  const h = hi !== null ? N[hi] : null;
  const tipX = hi !== null ? Math.min(Math.max(x(hi) - 70, PAD.l), W - 148) : 0;

  return (
    <div className="wl-nf">
      <div className="wl-nf__legend" aria-hidden="true">
        <span className="wl-nf__key">
          <span className="wl-nf__sw wl-nf__sw--mnf" />
          Min. night flow
        </span>
        <span className="wl-nf__key">
          <span className="wl-nf__sw wl-nf__sw--legit" />
          Legitimate use
        </span>
        <span className="wl-nf__key">
          <span className="wl-nf__sw wl-nf__sw--gap" />
          Leakage
        </span>
        <span className="wl-nf__key">
          <span className="wl-nf__sw wl-nf__sw--base" />
          Baseline
        </span>
      </div>
      <svg
        width={W}
        height={H}
        role="img"
        tabIndex={0}
        aria-label={`Night flow for DMA ${b.name}, last 28 nights. Minimum night flow ${N[27].mnf} l/s against legitimate night use ${N[27].legit} l/s; estimated leakage ${b.leakage} l/s against a baseline of ${b.base} l/s. The rise began on ${N[b.riseAt].date}. Use left and right arrow keys to read each night.`}
        className="wl-nf__svg"
        onMouseLeave={() => setHi(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const i = Math.round(((e.clientX - r.left - PAD.l) / iw) * (N.length - 1));
          setHi(Math.max(0, Math.min(N.length - 1, i)));
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setHi(Math.max(0, (hi ?? N.length) - 1));
          else if (e.key === 'ArrowRight') setHi(Math.min(N.length - 1, (hi ?? -1) + 1));
          else if (e.key === 'Escape') setHi(null);
        }}
        onBlur={() => setHi(null)}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke={v ? '#eef2f6' : '#cbd5e1'} />
            <text x={PAD.l - 6} y={y(v) + 3.5} textAnchor="end" fontSize={10} fill="#64748b" fontFamily="IBM Plex Mono">
              {v}
            </text>
          </g>
        ))}
        <text x={PAD.l - 6} y={PAD.t - 12} textAnchor="end" fontSize={10} fill="#64748b">
          l/s
        </text>
        <path d={legitArea} fill="#e2e8f0" />
        <path d={gapArea} fill="#cbb9fa" fillOpacity={0.7} />
        <path d={legitTop} fill="none" stroke="#64748b" strokeWidth={1.5} />
        <path d={base} fill="none" stroke="#5b21b6" strokeWidth={1.4} strokeDasharray="4 3" />
        <path d={line((i) => N[i].mnf)} fill="none" stroke="#1e3a8a" strokeWidth={2} strokeLinejoin="round" />
        {/* rise annotation */}
        <line x1={rx} x2={rx} y1={PAD.t - 4} y2={y(0)} stroke="#0f172a" strokeWidth={1} strokeDasharray="2 2" />
        <circle cx={rx} cy={y(N[b.riseAt].mnf)} r={3.5} fill="#ffffff" stroke="#0f172a" strokeWidth={1.5} />
        <text x={Math.min(rx + 5, W - 150)} y={PAD.t - 8} fontSize={10.5} fontWeight={600} fill="#0f172a">
          {'Rise began ' + N[b.riseAt].date + ' · +' + b.riseLs.toFixed(1) + ' l/s'}
        </text>
        {[0, 7, 14, 21, 27].map((i) => (
          <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? 'start' : i === 27 ? 'end' : 'middle'} fontSize={10} fill="#64748b">
            {N[i].date}
          </text>
        ))}
        {h && hi !== null && (
          <g pointerEvents="none">
            <line x1={x(hi)} x2={x(hi)} y1={PAD.t} y2={y(0)} stroke="#94a3b8" />
            <circle cx={x(hi)} cy={y(h.mnf)} r={4} fill="#1e3a8a" stroke="#ffffff" strokeWidth={2} />
            <circle cx={x(hi)} cy={y(h.legit)} r={3.5} fill="#64748b" stroke="#ffffff" strokeWidth={2} />
            <rect x={tipX} y={PAD.t + 2} width={140} height={62} rx={5} fill="#0f172a" fillOpacity={0.94} />
            <text x={tipX + 9} y={PAD.t + 17} fontSize={10.5} fontWeight={600} fill="#ffffff">
              {'Night to ' + h.date + (h.weekend ? ' · weekend' : '')}
            </text>
            <text x={tipX + 9} y={PAD.t + 32} fontSize={10.5} fill="#cbd5e1">
              {'Min. night flow '}
              <tspan fill="#ffffff" fontFamily="IBM Plex Mono">{h.mnf.toFixed(1)}</tspan>
            </text>
            <text x={tipX + 9} y={PAD.t + 45} fontSize={10.5} fill="#cbd5e1">
              {'Legitimate use '}
              <tspan fill="#ffffff" fontFamily="IBM Plex Mono">{h.legit.toFixed(1)}</tspan>
            </text>
            <text x={tipX + 9} y={PAD.t + 58} fontSize={10.5} fill="#cbd5e1">
              {'Leakage '}
              <tspan fill="#ffffff" fontFamily="IBM Plex Mono">{h.leakage.toFixed(1)}</tspan>
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
