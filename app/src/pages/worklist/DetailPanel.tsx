import type { RefObject } from 'react';
import { Link } from 'react-router-dom';
import * as LROps from '../../data/lrOps';
import type { Lead } from '../../lib/types';
import { ROUTES } from '../../routes';
import { CC_ACTION, band, type Decision } from './constants';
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
}

/** Draft supply-interruption SMS for the properties in a lead's shutdown zone. */
export const noticeText = (l: Lead): string =>
  `Kennington Water: we need to repair a water main on ${l.street}. Your supply will be off today from 10:00 to about 14:00. Water may be cloudy afterwards; run the cold tap until clear. Bottled water: call 020 7946 0000. Ref ${l.id}`;

/** Right column: mini 3D location view, then the selected lead's evidence, isolation plan, customer impact, pipe history and actions. */
export function DetailPanel(props: DetailPanelProps) {
  const { lead: L, miniRef, onOpenCutaway } = props;
  return (
    <aside className="wl-detail">
      <div className="wl-detail__mini">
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
      {L ? <LeadDetail {...props} lead={L} /> : <div className="wl-detail__empty">Select a blip on the radar or a lead in the worklist.</div>}
    </aside>
  );
}

function LeadDetail({ lead: L, iso, notice, copied, queued, onToggleIso, onToggleNotice, onCopyNotice, onQueueNotice, onDecide }: DetailPanelProps & { lead: Lead }) {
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

        <div className="wl-sec wl-sec--ev">
          <span className="wl-sec__label">Evidence</span>
          {L.ev.map(([src, txt, pts], i) => (
            <div key={i} className="wl-ev">
              <div className="wl-ev__line">
                <span className="wl-ev__src">{src}</span>
                <span className="wl-ev__text">{txt}</span>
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

      <div className="wl-actions">
        <button type="button" onClick={() => onDecide('crew')} className="wl-actions__primary">
          Send crew
        </button>
        <button type="button" onClick={() => onDecide('watch')} className="wl-actions__btn">
          Watch
        </button>
        <button type="button" onClick={() => onDecide('dismiss')} className="wl-actions__btn">
          Dismiss
        </button>
        <Link to={ROUTES.jobpack + '?lead=' + L.id} target="_blank" title="Crew job pack (printable)" aria-label="Crew job pack" className="wl-actions__pack">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9V2h12v7" />
            <rect x="3" y="9" width="18" height="8" rx="1" />
            <path d="M6 14h12v8H6z" />
          </svg>
        </Link>
      </div>
    </>
  );
}
