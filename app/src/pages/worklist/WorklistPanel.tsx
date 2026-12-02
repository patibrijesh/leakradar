import type { Lead } from '../../lib/types';
import { BANDS, BAND_SHORT, STATUS, band, type Decision } from './constants';
import './WorklistPanel.css';

export interface WorklistPanelProps {
  /** Leads sorted by score, highest first. */
  sorted: Lead[];
  status: Record<string, Decision>;
  sel: string | null;
  hover: string | null;
  collapsed: boolean;
  withCrews: number;
  onToggle: () => void;
  onExpand: () => void;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

/** Left column: leads grouped by band, collapsible to a narrow rail of per-band open counts. */
export function WorklistPanel({ sorted, status, sel, hover, collapsed, withCrews, onToggle, onExpand, onSelect, onHover }: WorklistPanelProps) {
  const toggleTitle = collapsed ? 'Expand worklist' : 'Collapse worklist';
  const groups = BANDS.map((bd) => ({ bd, items: sorted.filter((l) => band(l.score) === bd) })).filter((g) => g.items.length);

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
          const n = sorted.filter((l) => band(l.score) === bd && !status[l.id]).length;
          const title = n + ' open · ' + bd.label + ' (' + bd.range + ') — expand worklist';
          return (
            <button key={bd.key} type="button" onClick={onExpand} title={title} aria-label={title} className="wl-list__rail-btn">
              <span className="wl-list__rail-count" style={{ background: bd.tint, color: bd.ink }}>{n}</span>
              <span className="wl-list__rail-short">{BAND_SHORT[bd.key]}</span>
            </button>
          );
        })}
        <div className="wl-list__rail-div" />
        <div title="Leads sent to crews" className="wl-list__rail-crew">
          <span className="wl-list__rail-count wl-list__rail-count--crew">{withCrews}</span>
          <span className="wl-list__rail-short">Crews</span>
        </div>
      </div>

      <div className="wl-list__body">
        {groups.map(({ bd, items }) => (
          <div key={bd.key} className="wl-group">
            <div className="wl-group__head">
              <span className="wl-group__dot" style={{ background: bd.color }} />
              <span className="wl-group__label">{bd.label}</span>
              <span className="wl-group__range">{bd.range}</span>
              <span className="wl-group__count">{items.length}</span>
            </div>
            {items.map((l) => {
              const st = status[l.id] ? STATUS[status[l.id]] : null;
              const isSel = sel === l.id;
              const hov = hover === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  className="wl-row"
                  onClick={() => onSelect(l.id)}
                  onMouseEnter={() => onHover(l.id)}
                  onMouseLeave={() => onHover(null)}
                  style={{
                    background: isSel ? '#eff4ff' : hov ? '#f8fafc' : 'transparent',
                    boxShadow: isSel ? 'inset 0 0 0 1px #bfd3fe' : 'none',
                    opacity: st ? 0.6 : 1,
                  }}
                >
                  <div className="wl-row__score" style={{ background: bd.tint, color: bd.ink }}>{l.score}</div>
                  <div className="wl-row__main">
                    <div className="wl-row__line">
                      <span className="wl-row__id">{l.id}</span>
                      <span className="wl-row__dma">{l.dma}</span>
                    </div>
                    <div className="wl-row__tags">
                      {l.src.map((t) => (
                        <span key={t} className="wl-row__tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="wl-row__status" style={st ? { display: 'inline-block', background: st[1], color: st[2] } : { display: 'none' }}>
                    {st ? st[0] : ''}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}
