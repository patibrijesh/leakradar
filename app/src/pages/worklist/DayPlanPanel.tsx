import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { leadExtra, leadGeom, plasticOf, type DayPlan, type RepairJob, type Stage } from '../../data/lrOpsExtra';
import { dist } from '../../lib/geoM';
import type { Lead } from '../../lib/types';
import { ROUTES } from '../../routes';
import { StageChip } from './StageChip';
import './DayPlanPanel.css';

export interface DayPlanPanelProps {
  plan: DayPlan;
  leads: Lead[];
  active: string | null;
  checked: Record<string, boolean>;
  jobs: Record<string, RepairJob>;
  stage: (id: string) => Stage;
  onActive: (id: string) => void;
  onToggleSeg: (id: string) => void;
  onCheckAll: (lead: string, on: boolean) => void;
  onHandoff: (id: string) => void;
}

const hm = (min: number) => (min >= 60 ? Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') : min + ' min');
const km = (m: number) => (m / 1000).toFixed(1) + ' km';

/** Technician day plan: ordered stops, travel and survey time, pipe to walk, listening points, hand-off. */
export function DayPlanPanel({ plan, leads, active, checked, jobs, stage, onActive, onToggleSeg, onCheckAll, onHandoff }: DayPlanPanelProps) {
  const t = plan.tech;
  const allSegs = plan.stops.flatMap((s) => s.segments);
  const total = allSegs.reduce((a, s) => a + s.len, 0);
  const done = allSegs.filter((s) => checked[s.id]).reduce((a, s) => a + s.len, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const R = 17;
  const C = 2 * Math.PI * R;

  return (
    <div className="wl-plan">
      <div className="wl-plan__tech">
        <div className="wl-plan__avatar">{t.initials}</div>
        <div className="wl-plan__who">
          <span className="wl-plan__name">{t.name}</span>
          <span className="wl-plan__role">
            Leak technician · van {t.van}
          </span>
          <span className="wl-plan__kit">
            {t.patch.join(' & ')} · {t.kit}
          </span>
        </div>
        <div className="wl-plan__ring" role="img" aria-label={pct + '% of search pipe checked today'}>
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r={R} fill="none" stroke="#e2e8f0" strokeWidth="4" />
            <circle cx="22" cy="22" r={R} fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${(C * pct) / 100} ${C}`} transform="rotate(-90 22 22)" />
          </svg>
          <span className="wl-plan__pct">{pct}%</span>
        </div>
      </div>

      <div className="wl-detail__body wl-plan__body">
        <div className="wl-facts wl-plan__sum">
          <div className="wl-fact">
            <span className="wl-fact__k">Stops</span>
            <span className="wl-fact__v">{plan.stops.length}</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Travel</span>
            <span className="wl-fact__v">{hm(plan.travelMin)}</span>
            <span className="wl-plan__sub">{km(plan.travelM)}</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Survey</span>
            <span className="wl-fact__v">{hm(plan.surveyMin)}</span>
            <span className="wl-plan__sub">{(total / 1000).toFixed(2)} km of main</span>
          </div>
          <div className="wl-fact wl-fact--bl">
            <span className="wl-fact__k">Finish</span>
            <span className="wl-fact__v">{plan.finish}</span>
            <span className="wl-plan__sub">from 09:30</span>
          </div>
        </div>

        <div className="wl-sec">
          <div className="wl-sec__head">
            <span className="wl-sec__label">Visit order</span>
            <span className="wl-plan__hint">Clustered by patch, shortest drive first</span>
          </div>
          <ol className="wl-plan__stops">
            {plan.stops.map((s, i) => {
              const l = leads.find((x) => x.id === s.lead);
              if (!l) return null;
              const on = active === s.lead;
              const e = leadExtra(s.lead);
              const segLen = s.segments.reduce((a, x) => a + x.len, 0);
              const segDone = s.segments.filter((x) => checked[x.id]).reduce((a, x) => a + x.len, 0);
              const sp = segLen ? Math.round((segDone / segLen) * 100) : 0;
              const job = jobs[s.lead];
              const plastic = plasticOf(l.pipe);
              const g = leadGeom(s.lead);
              return (
                <Fragment key={s.lead}>
                  <li className="wl-plan__leg" aria-label={'Drive ' + s.travelMin + ' minutes, ' + km(s.travelM)}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 13l2-6h12l2 6v5H3z" />
                      <circle cx="7" cy="18" r="1.5" />
                      <circle cx="15" cy="18" r="1.5" />
                    </svg>
                    {i === 0 ? 'From ' + plan.tech.start.label + ' · ' : ''}
                    {s.travelMin} min · {km(s.travelM)}
                  </li>
                  <li className={'wl-stop' + (on ? ' is-on' : '') + (job ? ' is-done' : '')}>
                    <button type="button" className="wl-stop__head" onClick={() => onActive(s.lead)} aria-expanded={on}>
                      <span className="wl-stop__n">{job ? '✓' : i + 1}</span>
                      <span className="wl-stop__main">
                        <span className="wl-stop__line">
                          <span className="wl-row__id">{l.id}</span>
                          <span className="wl-stop__street">{l.street}</span>
                        </span>
                        <span className="wl-stop__line wl-stop__line--sub">
                          <StageChip stage={stage(l.id)} />
                          <span>{e.loss.toFixed(1)} l/s</span>
                          <span>· survey {s.surveyMin} min</span>
                        </span>
                      </span>
                      <span className="wl-stop__time">
                        {s.arrive}
                        <span className="wl-stop__time-to">–{s.leave}</span>
                      </span>
                    </button>
                    {on && (
                      <div className="wl-stop__body">
                        <div className="wl-stop__prog">
                          <div className="wl-stop__prog-top">
                            <span className="wl-fact__k">
                              Search area · {s.segments.length} segment{s.segments.length === 1 ? '' : 's'} · {segLen} m of main
                            </span>
                            <span className="wl-stop__pct">{sp}% checked</span>
                          </div>
                          <div className="wl-stop__bar">
                            <div style={{ width: sp + '%' }} />
                          </div>
                        </div>
                        <div className="wl-stop__segs" role="group" aria-label={'Pipe segments for ' + l.id + '. Mark each one checked when walked.'}>
                          {s.segments.map((sg, k) => {
                            const c = !!checked[sg.id];
                            return (
                              <button key={sg.id} type="button" className={'wl-seg-chip' + (c ? ' is-checked' : '')} aria-pressed={c} onClick={() => onToggleSeg(sg.id)} title={c ? 'Checked — click to undo' : 'Mark checked'}>
                                <span className="wl-seg-chip__box" aria-hidden="true">
                                  {c && (
                                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M5 12l5 5 9-10" />
                                    </svg>
                                  )}
                                </span>
                                S{k + 1} <span className="wl-seg-chip__m">{sg.len} m</span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="wl-stop__segacts">
                          <button type="button" className="wl-btn-sm wl-btn-sm--plain" onClick={() => onCheckAll(s.lead, sp < 100)}>
                            {sp < 100 ? 'Mark all checked' : 'Clear checks'}
                          </button>
                          <span className="wl-plan__hint">or click pipe on the map</span>
                        </div>

                        <div className="wl-stop__listen">
                          <span className="wl-fact__k">Suggested listening points</span>
                          {s.listen.map((lp, k) => (
                            <div key={lp.id} className="wl-lp">
                              <span className="wl-lp__n">L{k + 1}</span>
                              <span className="wl-lp__id">{lp.id}</span>
                              <span className="wl-lp__t">{lp.t === 'sv' ? 'Sluice valve' : 'Hydrant'}</span>
                              <span className="wl-lp__d">{g ? Math.round(dist(lp.xy, g.xy)) + ' m' : ''}</span>
                            </div>
                          ))}
                        </div>

                        {plastic && (
                          <div className="wl-caution">
                            <span className="wl-caution__t">{plastic}</span>
                            <span>Plastic main: noise carries only a few metres. Listen at every fitting, or use tracer gas.</span>
                          </div>
                        )}

                        {job ? (
                          <div className="wl-job">
                            <div className="wl-job__head">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12l5 5 9-10" />
                              </svg>
                              Repair job {job.id} created
                            </div>
                            <dl className="wl-job__dl">
                              <dt>Crew</dt>
                              <dd>
                                {job.crew} · {job.crewLead}
                              </dd>
                              <dt>Dig at</dt>
                              <dd>
                                <span className="wl-job__mono">
                                  {job.dig[1].toFixed(5)}, {job.dig[0].toFixed(5)}
                                </span>{' '}
                                · {job.digStreet}
                              </dd>
                              <dt>Isolation</dt>
                              <dd>
                                Shut {job.valves.join(', ') || '—'} · {job.props} properties off
                                {job.critical.length ? ' · ' + job.critical.join(', ') : ''}
                              </dd>
                            </dl>
                            <Link to={ROUTES.jobpack + '?lead=' + job.lead} target="_blank" className="wl-job__link">
                              Open job pack
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 17L17 7M9 7h8v8" />
                              </svg>
                            </Link>
                          </div>
                        ) : (
                          <button type="button" className="wl-actions__primary wl-stop__handoff" onClick={() => onHandoff(s.lead)}>
                            Pinpointed → hand off to repair
                          </button>
                        )}
                      </div>
                    )}
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
