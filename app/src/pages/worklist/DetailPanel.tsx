import type { ReactNode, RefObject } from 'react';
import { Link } from 'react-router-dom';
import * as LROps from '../../data/lrOps';
import { PRECISION_LABEL, leadExtra, plasticOf, type Stage } from '../../data/lrOpsExtra';
import type { Lead } from '../../lib/types';
import { ROUTES } from '../../routes';
import { CC_ACTION, band, type Decision } from './constants';
import { noticeText } from './format';
import { StageStepper } from './StageChip';
import './DetailPanel.css';

export interface DetailPanelProps {
  lead: Lead | undefined;
  miniRef: RefObject<HTMLDivElement | null>;
  iso: boolean;
  notice: boolean;
  copied: boolean;
  queued: boolean;
  onOpenCutaway: () => void;
  onToggleIso: () => void;
  onToggleNotice: () => void;
  onCopyNotice: (text: string) => void;
  onQueueNotice: () => void;
  onDecide: (kind: Decision) => void;
  /** Current stage of the lead (evidence + decisions + day-plan hand-offs). */
  stage: Stage;
  /** Evidence row hovered here or on the map (index into lead.ev). */
  evHover: number | null;
  onEvHover: (i: number | null) => void;
  /** Evidence lines are drawn on the map (Network view). */
  evOnMap: boolean;
  /** Replaces the mini map + lead detail (DMA water balance, technician day plan). */
  alt?: ReactNode;
}

/** Right column: mini 3D location view, then the selected lead's evidence, isolation plan, customer impact, pipe history and actions. */
export function DetailPanel(props: DetailPanelProps) {
  const { lead: L, miniRef, onOpenCutaway, alt } = props;
  return (
    <aside className="wl-detail" aria-label={alt ? 'Details' : 'Lead detail'}>
      {alt}
      <div className="wl-detail__mini" style={alt ? { display: 'none' } : undefined}>
        <div ref={miniRef} className="wl-detail__mini-map" />
        <div className="wl-detail__mini-tag">3D location</div>
        <button type="button" onClick={onOpenCutaway} className="wl-detail__cutaway" style={{ display: L ? 'flex' : 'none' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l9 5-9 5-9-5 9-5z" />
            <path d="M3 13l9 5 9-5" />
          </svg>
          Open cutaway
        </button>
      </div>
      {alt ? null : L ? <LeadDetail {...props} lead={L} /> : <div className="wl-detail__empty">Select a lead on the map or in the worklist.</div>}
    </aside>
  );
}

function LeadDetail({ lead: L, iso, notice, copied, queued, onToggleIso, onToggleNotice, onCopyNotice, onQueueNotice, onDecide, stage, evHover, onEvHover, evOnMap }: DetailPanelProps & { lead: Lead }) {
  const ex = leadExtra(L.id);
  const cust = ex.side === 'customer';
  const plastic = cust ? null : plasticOf(L.pipe);
  const acousticEv = L.src.includes('ACO');
  const b = band(L.score);
  const maxPts = Math.max(...L.ev.map((e) => e[2]));
  const ph = LROps.pipeHistory(L);
  const mx = Math.max(...ph.trend);
  const crit = L.iso ? L.iso.critical : [];
  const isoProps = L.iso ? L.iso.props : '–';
  const isoSmart = L.iso ? L.iso.smart : '–';
  const text = noticeText(L);

  return (
    <>
      <div className="wl-detail__body">
        <div className="wl-detail__top">
          <div className="wl-detail__idcol">
            <span className="wl-detail__id">{L.id}</span>
            <span className="wl-detail__where">
              {L.street} · DMA {L.dma} · {L.pipe}
            </span>
          </div>
          <div className="wl-detail__score" style={{ background: b.tint, color: b.ink }}>
            <span className="wl-detail__score-num">{L.score}</span>
            <span className="wl-detail__score-band">{b.label}</span>
          </div>
        </div>
        <p className="wl-detail__reason">{L.reason}</p>

        {cust ? (
          <div className="wl-cust">
            <span className="wl-cust__t">Customer-side</span>
            <span>
              Continuous night use at one smart meter points to a leak on the customer&apos;s supply pipe, after the stop tap. Send a leak notification letter and offer the free
              supply-pipe repair scheme. No mains crew or shutdown needed.
            </span>
          </div>
        ) : (
          <StageStepper stage={stage} />
        )}
        <div className="wl-facts wl-facts--3 wl-detail__loss">
          <div className="wl-fact">
            <span className="wl-fact__k">Est. loss</span>
            <span className="wl-fact__v wl-fact__v--mono">
              {ex.loss < 0.1 ? ex.loss.toFixed(2) : ex.loss.toFixed(1)} <span className="wl-fact__u">l/s</span>
            </span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Located to</span>
            <span className="wl-fact__v">{cust ? 'Property' : PRECISION_LABEL[ex.precision].split(' · ')[0]}</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Per day</span>
            <span className="wl-fact__v wl-fact__v--mono">
              {Math.round(ex.loss * 86.4)} <span className="wl-fact__u">m³</span>
            </span>
          </div>
          <div className="wl-fact wl-fact--full wl-fact--how">
            <span className="wl-fact__k">How it was located</span>
            <span className="wl-fact__v wl-fact__v--sm">{ex.how}</span>
          </div>
        </div>
        {plastic && (
          <div className="wl-caution" role="note">
            <span className="wl-caution__t">{plastic}</span>
            <span>
              Plastic main — acoustic detection is weak: leak noise carries only a few metres on {plastic}.{' '}
              {acousticEv ? 'Treat the acoustic evidence with caution. ' : ''}Confirm with a step test, ground mic at every fitting or tracer gas.
            </span>
          </div>
        )}

        <div className="wl-sec wl-sec--ev">
          <div className="wl-sec__head">
            <span className="wl-sec__label">Evidence</span>
            {evOnMap && <span className="wl-ev__maphint">Hover to see it on the map</span>}
          </div>
          {L.ev.map(([src, txt, pts], i) => (
            <div
              key={i}
              className={'wl-ev' + (evHover === i ? ' is-hot' : '') + (evOnMap && src !== 'NET' ? ' is-linked' : '')}
              tabIndex={evOnMap && src !== 'NET' ? 0 : undefined}
              onMouseEnter={() => onEvHover(i)}
              onMouseLeave={() => onEvHover(null)}
              onFocus={() => onEvHover(i)}
              onBlur={() => onEvHover(null)}
            >
              <div className="wl-ev__line">
                <span className="wl-ev__src">{src}</span>
                <span className="wl-ev__text">{txt}</span>
                {evOnMap && src !== 'NET' && (
                  <svg className="wl-ev__pin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-label="Shown on map">
                    <path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" />
                    <circle cx="12" cy="10" r="2.2" />
                  </svg>
                )}
                <span className="wl-ev__pts">+{pts}</span>
              </div>
              <div className="wl-ev__track">
                <div className="wl-ev__bar" style={{ width: Math.round((pts / maxPts) * 100) + '%' }} />
              </div>
            </div>
          ))}
        </div>

        <div className="wl-facts wl-facts--2">
          <div className="wl-fact">
            <span className="wl-fact__k">Pressure model fit</span>
            <span className="wl-fact__v">{L.fit}</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Burst risk</span>
            <span className="wl-fact__v">{L.burst}</span>
          </div>
          <div className="wl-fact wl-fact--full">
            <span className="wl-fact__k">Nearest logger</span>
            <span className="wl-fact__v">{L.logger}</span>
          </div>
        </div>

        {!cust && (
        <div className="wl-sec">
          <div className="wl-sec__head">
            <span className="wl-sec__label">Isolation plan</span>
            <button
              type="button"
              onClick={onToggleIso}
              className="wl-btn-sm"
              style={{ background: iso ? '#fef2f2' : '#ffffff', color: iso ? '#b91c1c' : '#0f172a', border: '1px solid ' + (iso ? '#fecaca' : '#cbd5e1') }}
            >
              {iso ? 'Hide on map' : 'Show on map'}
            </button>
          </div>
          <div className="wl-iso">
            <div className="wl-iso__valves">
              <span className="wl-fact__k">Sluice valves to shut</span>
              <div className="wl-iso__chips">
                {(L.iso ? L.iso.valves : []).map((v) => (
                  <span key={v.id} className="wl-iso__chip">
                    {v.id} <span className="wl-iso__chip-d">{v.d} m</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="wl-iso__grid">
              <div className="wl-fact">
                <span className="wl-fact__k">Properties off supply</span>
                <span className="wl-fact__v">{isoProps}</span>
              </div>
              <div className="wl-fact wl-fact--bl">
                <span className="wl-fact__k">Smart meters in zone</span>
                <span className="wl-fact__v">{isoSmart}</span>
              </div>
            </div>
            {crit.map((c) => (
              <div key={c.id} className="wl-iso__crit">
                <span className="wl-iso__crit-t">{c.t}</span>
                <div className="wl-iso__crit-text">
                  <span className="wl-iso__crit-label">
                    {c.label} · {c.id}
                  </span>
                  <span className="wl-iso__crit-action">{CC_ACTION[c.t]}</span>
                </div>
              </div>
            ))}
            {L.iso && !L.iso.critical.length && <div className="wl-iso__none">No critical customers in the shutdown zone.</div>}
          </div>
        </div>
        )}

        {!cust && (
        <div className="wl-sec">
          <div className="wl-sec__head">
            <span className="wl-sec__label">Customer impact</span>
            <button type="button" onClick={onToggleNotice} className="wl-btn-sm wl-btn-sm--plain">
              {notice ? 'Hide notice' : 'Draft customer SMS'}
            </button>
          </div>
          {crit.map((c, i) => {
            const phone = LROps.phone(i + (L.score % 7));
            return (
              <div key={c.id} className="wl-phone">
                <span className="wl-phone__t">{c.t}</span>
                <span className="wl-phone__label">{c.label}</span>
                <a href={'tel:' + phone.replace(/\s/g, '')} className="wl-phone__num">
                  {phone}
                </a>
              </div>
            );
          })}
          {notice && (
            <div className="wl-notice">
              <div className="wl-notice__meta">
                <span>SMS to {isoProps} properties</span>
                <span>{text.length} chars</span>
              </div>
              <p className="wl-notice__text">{text}</p>
              <div className="wl-notice__actions">
                <button type="button" onClick={() => onCopyNotice(text)} className="wl-notice__btn wl-notice__btn--plain">
                  {copied ? 'Copied' : 'Copy text'}
                </button>
                <button type="button" onClick={onQueueNotice} className="wl-notice__btn wl-notice__btn--primary" style={{ background: queued ? '#16a34a' : '#2563eb' }}>
                  {queued ? 'Queued for send' : 'Queue for send'}
                </button>
              </div>
            </div>
          )}
        </div>
        )}

        <div className="wl-sec">
          <span className="wl-sec__label">Pipe history</span>
          <div className="wl-facts wl-facts--3">
            <div className="wl-fact">
              <span className="wl-fact__k">Age</span>
              <span className="wl-fact__v">{ph.age} yrs</span>
            </div>
            <div className="wl-fact wl-fact--bl">
              <span className="wl-fact__k">Length</span>
              <span className="wl-fact__v">{ph.length} m</span>
            </div>
            <div className="wl-fact wl-fact--bl">
              <span className="wl-fact__k">Bursts</span>
              <span className="wl-fact__v">{ph.bursts.length}</span>
            </div>
          </div>
          <div className="wl-trend" title="Modelled burst risk, last 10 years">
            {ph.trend.map((v, i) => (
              <div key={i} className="wl-trend__bar" style={{ background: v / mx > 0.8 ? '#f59e0b' : '#93c5fd', height: Math.round((v / mx) * 100) + '%' }} />
            ))}
          </div>
          <div className="wl-trend__axis">
            <span>2016</span>
            <span>Burst risk trend</span>
            <span>2025</span>
          </div>
          {ph.bursts.map((e, i) => (
            <div key={i} className="wl-burst">
              <span className="wl-burst__date">{e.date}</span>
              <div className="wl-burst__text">
                <span className="wl-burst__type">{e.type}</span>
                <span className="wl-burst__fix">{e.fix}</span>
              </div>
            </div>
          ))}
          {!ph.bursts.length && <span className="wl-burst__none">No recorded bursts on this pipe.</span>}
        </div>
      </div>

      <div className={'wl-actions' + (cust ? ' wl-actions--cust' : '')}>
        {cust ? (
          <button type="button" onClick={() => onDecide('letter')} className="wl-actions__primary wl-actions__primary--cust">
            Send customer letter
          </button>
        ) : (
          <button type="button" onClick={() => onDecide('crew')} className="wl-actions__primary">
            Send crew
          </button>
        )}
        <button type="button" onClick={() => onDecide('watch')} className="wl-actions__btn">
          Watch
        </button>
        <button type="button" onClick={() => onDecide('dismiss')} className="wl-actions__btn">
          Dismiss
        </button>
        {!cust && (
        <Link to={ROUTES.jobpack + '?lead=' + L.id} target="_blank" title="Crew job pack (printable)" aria-label="Crew job pack" className="wl-actions__pack">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9V2h12v7" />
            <rect x="3" y="9" width="18" height="8" rx="1" />
            <path d="M6 14h12v8H6z" />
          </svg>
        </Link>
        )}
      </div>
    </>
  );
}
