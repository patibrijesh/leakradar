import { useState } from 'react';
import { leadExtra, type Stage } from '../../data/lrOpsExtra';
import type { Lead } from '../../lib/types';
import { BANDS, BAND_SHORT, CUSTOMER_TONE, STATUS, band, type Decision } from './constants';
import { StageChip } from './StageChip';
import './WorklistPanel.css';

export type SortKey = 'loss' | 'score';

export interface WorklistPanelProps {
  /** Leads sorted by score, highest first. */
  sorted: Lead[];
  status: Record<string, Decision>;
  sel: string | null;
  hover: string | null;
  collapsed: boolean;
  withCrews: number;
  sort: SortKey;
  onSort: (k: SortKey) => void;
  stage: (id: string) => Stage;
  onToggle: () => void;
  onExpand: () => void;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

const fmtLoss = (v: number) => (v < 0.1 ? v.toFixed(2) : v.toFixed(1));

/**
 * Left column. Network leads sorted by estimated water lost (default, one list) or by score (grouped by
 * band); customer-side supply-pipe leads sit in their own collapsible lane. Collapses to a rail of counts.
 */
export function WorklistPanel({ sorted, status, sel, hover, collapsed, withCrews, sort, onSort, stage, onToggle, onExpand, onSelect, onHover }: WorklistPanelProps) {
  const [custOpen, setCustOpen] = useState(true);
  const toggleTitle = collapsed ? 'Expand worklist' : 'Collapse worklist';
  const network = sorted.filter((l) => leadExtra(l.id).side === 'network');
  const customer = sorted.filter((l) => leadExtra(l.id).side === 'customer');
  const byLoss = [...network].sort((a, b) => leadExtra(b.id).loss - leadExtra(a.id).loss || b.score - a.score);
  const groups =
    sort === 'score'
      ? BANDS.map((bd) => ({ key: bd.key, bd, items: network.filter((l) => band(l.score) === bd) })).filter((g) => g.items.length)
      : [{ key: 'all', bd: null, items: byLoss }];
  const openLoss = network.filter((l) => !status[l.id]).reduce((a, l) => a + leadExtra(l.id).loss, 0);
  const custOpenN = customer.filter((l) => !status[l.id]).length;

  const row = (l: Lead) => {
    const st = status[l.id] ? STATUS[status[l.id]] : null;
    const bd = band(l.score);
    const isSel = sel === l.id;
    const hov = hover === l.id;
    const ex = leadExtra(l.id);
    const cust = ex.side === 'customer';
    const stg = stage(l.id);
    return (
      <button
        key={l.id}
        type="button"
        className="wl-row"
        onClick={() => onSelect(l.id)}
        onMouseEnter={() => onHover(l.id)}
        onMouseLeave={() => onHover(null)}
        aria-label={`${l.id}, ${l.dma}, score ${l.score} ${bd.label}, ${cust ? 'customer-side supply pipe' : stg}, estimated loss ${fmtLoss(ex.loss)} litres per second${st ? ', ' + st[0] : ''}`}
        aria-current={isSel ? 'true' : undefined}
        style={{
          background: isSel ? '#eff4ff' : hov ? '#f8fafc' : 'transparent',
          boxShadow: isSel ? 'inset 0 0 0 1px #bfd3fe' : 'none',
          opacity: st && st[0] !== 'With crew' ? 0.6 : 1,
        }}
      >
        <div className="wl-row__score" style={{ background: bd.tint, color: bd.ink }}>
          {l.score}
        </div>
        <div className="wl-row__main">
          <div className="wl-row__line">
            <span className="wl-row__id">{l.id}</span>
            <span className="wl-row__dma">{l.dma}</span>
          </div>
          <div className="wl-row__tags">
            {st && st[0] !== 'With crew' ? (
              <span className="wl-row__status" style={{ background: st[1], color: st[2] }}>
                {st[0]}
              </span>
            ) : (
              <StageChip stage={stg} customer={cust} />
            )}
            <span className="wl-row__src">{l.src.join(' ')}</span>
          </div>
        </div>
        <div className="wl-row__loss">
          <span className="wl-row__loss-v">{fmtLoss(ex.loss)}</span>
          <span className="wl-row__loss-u">l/s</span>
        </div>
      </button>
    );
  };

  return (
    <aside className={'wl-list' + (collapsed ? ' is-collapsed' : '')}>
      <div className="wl-list__head">
        <span className="wl-list__title">Worklist</span>
        <span className="wl-list__date">Tue 2 Dec · 09:14</span>
        <button type="button" onClick={onToggle} title={toggleTitle} aria-label={toggleTitle} className="wl-list__toggle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="wl-list__chev">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
            <path d="M15 10l-2 2 2 2" />
          </svg>
        </button>
      </div>

      <div className="wl-list__rail">
        <span className="wl-list__rail-cap">Open</span>
        {BANDS.map((bd) => {
          const n = network.filter((l) => band(l.score) === bd && !status[l.id]).length;
          const title = n + ' open · ' + bd.label + ' (' + bd.range + ') — expand worklist';
          return (
            <button key={bd.key} type="button" onClick={onExpand} title={title} aria-label={title} className="wl-list__rail-btn">
              <span className="wl-list__rail-count" style={{ background: bd.tint, color: bd.ink }}>
                {n}
              </span>
              <span className="wl-list__rail-short">{BAND_SHORT[bd.key]}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={onExpand}
          title={custOpenN + ' open · Customer-side supply pipe — expand worklist'}
          aria-label={custOpenN + ' open · Customer-side supply pipe — expand worklist'}
          className="wl-list__rail-btn"
        >
          <span className="wl-list__rail-count" style={{ background: CUSTOMER_TONE.tint, color: CUSTOMER_TONE.ink }}>
            {custOpenN}
          </span>
          <span className="wl-list__rail-short">Cust.</span>
        </button>
        <div className="wl-list__rail-div" />
        <div title="Leads sent to crews" className="wl-list__rail-crew">
          <span className="wl-list__rail-count wl-list__rail-count--crew">{withCrews}</span>
          <span className="wl-list__rail-short">Crews</span>
        </div>
        <div title={'Estimated loss on open network leads: ' + openLoss.toFixed(1) + ' l/s'} className="wl-list__rail-crew wl-list__rail-loss">
          <span className="wl-list__rail-lossv">{openLoss.toFixed(1)}</span>
          <span className="wl-list__rail-short">l/s</span>
        </div>
      </div>

      <div className="wl-list__body">
        <div className="wl-list__sort">
          <span className="wl-list__sort-k" id="wl-sort-label">
            Sort
          </span>
          <div className="wl-seg wl-seg--xs" role="radiogroup" aria-labelledby="wl-sort-label">
            {(
              [
                ['loss', 'By water lost'],
                ['score', 'By score'],
              ] as [SortKey, string][]
            ).map(([k, lab]) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={sort === k}
                onClick={() => onSort(k)}
                className="wl-seg__btn"
                style={{ background: sort === k ? '#ffffff' : 'transparent', color: sort === k ? '#0f172a' : '#475569', boxShadow: sort === k ? '0 1px 2px rgba(15,23,42,.12)' : 'none' }}
              >
                {lab}
              </button>
            ))}
          </div>
        </div>

        {groups.map(({ key, bd, items }) => (
          <div key={key} className="wl-group">
            <div className="wl-group__head">
              {bd ? (
                <>
                  <span className="wl-group__dot" style={{ background: bd.color }} />
                  <span className="wl-group__label">{bd.label}</span>
                  <span className="wl-group__range">{bd.range}</span>
                  <span className="wl-group__count">{items.length}</span>
                </>
              ) : (
                <>
                  <span className="wl-group__label">Network leads</span>
                  <span className="wl-group__range">{items.length}</span>
                  <span className="wl-group__count">
                    <b className="wl-group__loss">{openLoss.toFixed(1)} l/s</b> open
                  </span>
                </>
              )}
            </div>
            {items.map(row)}
          </div>
        ))}

        {customer.length > 0 && (
          <div className="wl-group wl-group--cust">
            <button type="button" className="wl-group__head wl-group__head--btn" aria-expanded={custOpen} onClick={() => setCustOpen(!custOpen)}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="wl-group__chev" style={{ transform: custOpen ? 'none' : 'rotate(-90deg)' }} aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
              <span className="wl-group__dot" style={{ background: CUSTOMER_TONE.color }} />
              <span className="wl-group__label">Customer-side</span>
              <span className="wl-group__range">supply pipe</span>
              <span className="wl-group__count">{customer.length}</span>
            </button>
            {custOpen && (
              <>
                <span className="wl-group__note">Private supply pipe leaks: customer letter and supply-pipe repair scheme, not a mains crew.</span>
                {customer.map(row)}
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
