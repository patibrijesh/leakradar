import { leadExtra, wbColor, type DmaBalance, type Stage } from '../../data/lrOpsExtra';
import type { Lead } from '../../lib/types';
import { band } from './constants';
import { NightFlowChart } from './NightFlowChart';
import { StageChip } from './StageChip';
import './DmaPanel.css';

export interface DmaPanelProps {
  b: DmaBalance;
  leads: Lead[];
  stage: (id: string) => Stage;
  decided: (id: string) => boolean;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const fmt = (v: number) => v.toFixed(1);

/** Right panel when a DMA is clicked on the Network map: water balance, 28-night chart and open leads. */
export function DmaPanel({ b, leads, stage, decided, onSelect, onClose }: DmaPanelProps) {
  const open = leads.filter((l) => !decided(l.id)).sort((a, c) => leadExtra(c.id).loss - leadExtra(a.id).loss);
  const explained = open.reduce((a, l) => a + leadExtra(l.id).loss, 0);
  const rise = Math.max(0.01, b.leakage - b.base);
  const unexp = Math.max(0, rise - explained);
  const pct = Math.round(b.rise * 100);
  return (
    <div className="wl-dma">
      <div className="wl-dma__head">
        <div className="wl-detail__idcol">
          <span className="wl-dma__eyebrow">Water balance · {b.id}</span>
          <span className="wl-dma__title">DMA {b.name}</span>
          <span className="wl-detail__where">
            {b.props.toLocaleString('en-GB')} properties · inlet {b.inlet} via {b.prv}
          </span>
        </div>
        <button type="button" className="wl-dma__close" onClick={onClose} aria-label="Close DMA panel and return to lead">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="wl-detail__body wl-dma__body">
        <div className="wl-dma__hero">
          <span className="wl-dma__swatch" style={{ background: wbColor(b.rise) }} aria-hidden="true" />
          <div className="wl-dma__hero-main">
            <span className="wl-fact__k">Estimated leakage, last night</span>
            <span className="wl-dma__hero-v">
              {fmt(b.leakage)} <span className="wl-dma__unit">l/s</span>
            </span>
          </div>
          <div className="wl-dma__hero-side">
            <span className="wl-dma__rise">+{pct}%</span>
            <span className="wl-fact__k">vs baseline {fmt(b.base)} l/s</span>
          </div>
        </div>

        <div className="wl-dma__eq" aria-label={`Minimum night flow ${fmt(b.mnf)} minus legitimate night use ${fmt(b.legit)} equals leakage ${fmt(b.leakage)} litres per second`}>
          <div className="wl-dma__term">
            <span className="wl-dma__term-v">{fmt(b.mnf)}</span>
            <span className="wl-dma__term-k">Min. night flow</span>
          </div>
          <span className="wl-dma__op">−</span>
          <div className="wl-dma__term">
            <span className="wl-dma__term-v">{fmt(b.legit)}</span>
            <span className="wl-dma__term-k">
              Legit. use <span className="wl-dma__term-sub">HH {fmt(b.hh)} · NHH {fmt(b.nhh)}</span>
            </span>
          </div>
          <span className="wl-dma__op">=</span>
          <div className="wl-dma__term wl-dma__term--res">
            <span className="wl-dma__term-v">{fmt(b.leakage)}</span>
            <span className="wl-dma__term-k">Leakage</span>
          </div>
        </div>

        <div className="wl-sec">
          <div className="wl-sec__head">
            <span className="wl-sec__label">Night flow · last 28 nights</span>
            <span className="wl-dma__window">02:00–04:00</span>
          </div>
          <NightFlowChart b={b} />
        </div>

        <div className="wl-sec">
          <span className="wl-sec__label">Rise since {b.nights[b.riseAt].date}</span>
          <div className="wl-dma__split" role="img" aria-label={`Rise ${fmt(rise)} l/s: ${fmt(explained)} explained by open leads, ${fmt(unexp)} not yet located`}>
            <div className="wl-dma__split-a" style={{ width: Math.min(100, (explained / rise) * 100) + '%' }} />
            <div className="wl-dma__split-b" style={{ width: Math.min(100, (unexp / rise) * 100) + '%' }} />
          </div>
          <div className="wl-dma__split-keys">
            <span>
              <span className="wl-dma__k wl-dma__k--a" />
              Open leads <b>{fmt(explained)} l/s</b>
            </span>
            <span>
              <span className="wl-dma__k wl-dma__k--b" />
              Not yet located <b>{fmt(unexp)} l/s</b>
            </span>
          </div>
        </div>

        <div className="wl-facts wl-facts--3">
          <div className="wl-fact">
            <span className="wl-fact__k">Inflow now</span>
            <span className="wl-fact__v">{fmt(b.flowNow)} l/s</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Leakage / prop.</span>
            <span className="wl-fact__v">{b.lppd} l/d</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Open leads</span>
            <span className="wl-fact__v">{open.length}</span>
          </div>
        </div>

        <div className="wl-sec">
          <span className="wl-sec__label">Open leads in this DMA</span>
          {open.map((l) => {
            const bd = band(l.score);
            const e = leadExtra(l.id);
            return (
              <button key={l.id} type="button" className="wl-dma__lead" onClick={() => onSelect(l.id)}>
                <span className="wl-dma__lead-score" style={{ background: bd.tint, color: bd.ink }}>
                  {l.score}
                </span>
                <span className="wl-dma__lead-main">
                  <span className="wl-row__id">{l.id}</span>
                  <StageChip stage={stage(l.id)} customer={e.side === 'customer'} />
                </span>
                <span className="wl-dma__lead-loss">
                  {e.loss < 0.1 ? e.loss.toFixed(2) : e.loss.toFixed(1)} <span className="wl-dma__unit">l/s</span>
                </span>
              </button>
            );
          })}
          {!open.length && <span className="wl-burst__none">No open leads. The rise is not yet located — consider a step test.</span>}
        </div>
      </div>
    </div>
  );
}
