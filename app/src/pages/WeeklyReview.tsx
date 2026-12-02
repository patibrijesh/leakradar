import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/PageShell';
import { bySource, byDma, funnel, outcomes, savedBySource, weeks, type OutcomeResult, type SourceKey } from '../data/lrOps';
import { ROUTES } from '../routes';
import './WeeklyReview.css';

/** Result pill colours: [background, ink]. */
const FC: Record<OutcomeResult, [string, string]> = {
  'Leak confirmed': ['#dcfce7', '#166534'],
  'No leak found': ['#f1f5f9', '#475569'],
  'Customer-side': ['#fef3c7', '#92400e'],
};

/** Evidence source colours. */
const SC: Record<SourceKey, string> = { ACO: '#2563eb', DMA: '#0891b2', SAT: '#7c3aed', CUST: '#d97706', MTR: '#0d9488' };

const pc = (a: number, b: number): string => (b ? Math.round((a / b) * 100) + '%' : '—');

const NEUTRAL = '#64748b';
const GOOD = '#16a34a';
const BAD = '#dc2626';

/** Default selection: the latest complete week (W48). */
const DEFAULT_WEEK = 4;

/** Find-and-fix stages: label + bar colour (extends the Leads per week ramp, slate to accent). */
const STAGES = [
  ['det', 'Leads', '#cbd5e1'],
  ['inv', 'Investigated', '#93c5fd'],
  ['pin', 'Pinpointed', '#60a5fa'],
  ['dug', 'Dug', '#3b82f6'],
  ['conf', 'Confirmed', '#2563eb'],
] as const;
type StageKey = (typeof STAGES)[number][0];

/** Muted red for dry holes (bar segment) and its ink (Act band ink). */
const DRY = '#f2b2b2';
const DRY_INK = '#b91c1c';

const sum = <T,>(xs: readonly T[], f: (x: T) => number): number => xs.reduce((a, x) => a + f(x), 0);

export function WeeklyReview() {
  const [wi, setWi] = useState(DEFAULT_WEEK);
  const [six, setSix] = useState(false);

  const W = weeks;
  const w = W[wi];
  const p = W[wi - 1] as (typeof W)[number] | undefined;
  const mx = Math.max(...W.map((x) => x.det));

  /** Week-on-week delta text + colour. */
  const delta = (a: number, b: number | undefined, unit: string, inv = false): [string, string] => {
    if (b == null || !p) return ['—', NEUTRAL];
    const x = a - b;
    const good = inv ? x < 0 : x > 0;
    return [(x > 0 ? '+' : '') + (Number.isInteger(x) ? x : x.toFixed(2)) + unit + ' vs ' + p.w, x === 0 ? NEUTRAL : good ? GOOD : BAD];
  };

  const hr = w.sent ? w.conf / w.sent : 0;
  const phr = p && p.sent ? p.conf / p.sent : null;

  const kpis: [label: string, value: string | number, d: [string, string]][] = [
    ['Leads detected', w.det, delta(w.det, p?.det, '')],
    ['Sent to crews', w.sent, delta(w.sent, p?.sent, '')],
    ['Confirmed leaks', w.conf, delta(w.conf, p?.conf, '')],
    ['Hit rate', pc(w.conf, w.sent), phr == null ? ['—', NEUTRAL] : delta(Math.round(hr * 100), Math.round(phr * 100), ' pts')],
    ['Leakage reduced', w.saved + ' Ml/d', delta(w.saved, p?.saved, ' Ml/d')],
  ];

  // Find-and-fix funnel: selected week, or the last 6 weeks summed.
  const fw = funnel.find((f) => f.w === w.w) ?? funnel[funnel.length - 1];
  const fRows = six ? funnel : [fw];
  const fv = (k: StageKey | 'cust'): number => sum(fRows, (f) => f[k]);
  const fMax = fv('det');
  const dry = fv('dug') - fv('conf');

  // Water saved by source (last 6 weeks).
  const savedTotal = sum(savedBySource, (r) => r.saved);
  const savedMax = Math.max(...savedBySource.map((r) => r.saved));
  const sentTotal = sum(savedBySource, (r) => r.sentShare);
  const perMl = (sent: number, saved: number): string => (saved ? String(Math.round(sent / saved)) : '—');

  return (
    <PageShell active="review">
      <main className="wr">
        <div className="wr-head">
          <div className="wr-head__title">
            <span className="wr-head__eyebrow">Weekly review</span>
            <h1 className="wr-head__h1">
              Week {w.w} · from {w.from}
            </h1>
          </div>
          <div className="wr-tabs" role="group" aria-label="Week">
            {W.map((x, k) => (
              <button
                key={x.w}
                type="button"
                aria-pressed={k === wi}
                className={'wr-tab' + (k === wi ? ' is-on' : '')}
                onClick={() => setWi(k)}
              >
                {x.w}
              </button>
            ))}
          </div>
        </div>

        <div className="wr-kpis">
          {kpis.map(([label, value, [d, ink]]) => (
            <div key={label} className="wr-kpi">
              <span className="wr-kpi__label">{label}</span>
              <span className="wr-kpi__value">{value}</span>
              <span className="wr-kpi__delta" style={{ color: ink }}>
                {d}
              </span>
            </div>
          ))}
        </div>
        {w.partial && <span className="wr-partial">This week is in progress: figures cover Monday and Tuesday only.</span>}

        <div className="wr-row wr-row--a">
          <section className="wr-card wr-card--pad wr-chart">
            <div className="wr-chart__head">
              <span className="wr-section-label">Leads per week</span>
              <span className="wr-legend">
                <span className="wr-legend__item">
                  <span className="wr-legend__sw" style={{ background: '#cbd5e1' }} />
                  Detected
                </span>
                <span className="wr-legend__item">
                  <span className="wr-legend__sw" style={{ background: '#93c5fd' }} />
                  Sent to crew
                </span>
                <span className="wr-legend__item">
                  <span className="wr-legend__sw" style={{ background: '#2563eb' }} />
                  Confirmed
                </span>
              </span>
            </div>
            <div className="wr-bars">
              {W.map((x, k) => (
                <button
                  key={x.w}
                  type="button"
                  className="wr-bar"
                  style={{ background: k === wi ? '#f1f5fb' : 'transparent' }}
                  onClick={() => setWi(k)}
                  aria-label={`${x.w}: ${x.det} detected, ${x.sent} sent to crew, ${x.conf} confirmed`}
                >
                  <div title="Detected" className="wr-bar__col" style={{ background: '#cbd5e1', height: (x.det / mx) * 100 + '%' }} />
                  <div title="Sent" className="wr-bar__col" style={{ background: '#93c5fd', height: (x.sent / mx) * 100 + '%' }} />
                  <div title="Confirmed" className="wr-bar__col" style={{ background: '#2563eb', height: (x.conf / mx) * 100 + '%' }} />
                </button>
              ))}
            </div>
            <div className="wr-bar-labels">
              {W.map((x, k) => (
                <div key={x.w} className="wr-bar-label">
                  <span className="wr-bar-label__w" style={{ fontWeight: k === wi ? 700 : 500 }}>
                    {x.w}
                  </span>
                  <span className="wr-bar-label__hit">{pc(x.conf, x.sent)} hit rate</span>
                </div>
              ))}
            </div>
          </section>

          <section className="wr-card wr-card--pad wr-sources">
            <span className="wr-section-label">Hit rate by source · last 6 weeks</span>
            {bySource.map((r) => {
              const pct = pc(r.conf, r.sent);
              return (
                <div key={r.k} className="wr-source">
                  <span className="wr-source__label">{r.label}</span>
                  <div className="wr-source__track">
                    <div className="wr-source__fill" style={{ background: SC[r.k], width: pct }} />
                  </div>
                  <span className="wr-source__val">
                    <b>{pct}</b> · {r.conf}/{r.sent}
                  </span>
                </div>
              );
            })}
            <p className="wr-sources__note">
              Hit rate is confirmed leaks divided by leads sent to a crew. A lead counts for every source that contributed evidence.
            </p>
          </section>
        </div>

        <div className="wr-row wr-row--a">
          <section className="wr-card wr-card--pad wr-funnel" aria-label="Find-and-fix funnel">
            <div className="wr-chart__head">
              <span className="wr-section-label">Find-and-fix funnel · {six ? 'last 6 weeks' : w.w}</span>
              <span className="wr-legend">
                <span className="wr-legend__item">
                  <span className="wr-legend__sw" style={{ background: DRY }} />
                  Dry hole
                </span>
              </span>
              <div className="wr-tabs wr-tabs--sm" role="group" aria-label="Funnel period">
                <button type="button" aria-pressed={!six} className={'wr-tab' + (!six ? ' is-on' : '')} onClick={() => setSix(false)}>
                  {w.w}
                </button>
                <button type="button" aria-pressed={six} className={'wr-tab' + (six ? ' is-on' : '')} onClick={() => setSix(true)}>
                  Last 6 weeks
                </button>
              </div>
            </div>
            <div className="wr-stage wr-stage--head">
              <span>Stage</span>
              <span />
              <span className="r">Count</span>
              <span className="r">From previous</span>
            </div>
            {STAGES.map(([k, label, color], i) => {
              const n = fv(k);
              const prev = i ? fv(STAGES[i - 1][0]) : 0;
              return (
                <div key={k} className="wr-stage">
                  <span className="wr-stage__label">{label}</span>
                  <div className="wr-stage__track">
                    <div className="wr-stage__fill" style={{ background: color, width: fMax ? (n / fMax) * 100 + '%' : 0 }} />
                    {k === 'conf' && dry > 0 && (
                      <div
                        className="wr-stage__fill wr-stage__fill--dry"
                        title={`${dry} dry ${dry === 1 ? 'hole' : 'holes'}`}
                        style={{ background: DRY, width: (dry / fMax) * 100 + '%' }}
                      />
                    )}
                  </div>
                  <span className="wr-stage__n">{n}</span>
                  <span className="wr-stage__conv">{i ? <b>{pc(n, prev)}</b> : '—'}</span>
                </div>
              );
            })}
            <div className="wr-minis">
              <div className="wr-mini">
                <span className="wr-mini__label">Dry holes</span>
                <span className="wr-mini__value" style={{ color: DRY_INK }}>
                  {dry}
                </span>
                <span className="wr-mini__sub">{pc(dry, fv('dug'))} of digs found no leak</span>
              </div>
              <div className="wr-mini">
                <span className="wr-mini__label">Customer-side</span>
                <span className="wr-mini__value">{fv('cust')}</span>
                <span className="wr-mini__sub">Routed to letters, not dug</span>
              </div>
              <div className="wr-mini">
                <span className="wr-mini__label">Lead to confirmed leak</span>
                <span className="wr-mini__value">{pc(fv('conf'), fMax)}</span>
                <span className="wr-mini__sub">
                  {fv('conf')} of {fMax} leads raised
                </span>
              </div>
            </div>
          </section>

          <section className="wr-card wr-card--pad wr-funnel" aria-label="Water saved by source">
            <div className="wr-chart__head">
              <span className="wr-section-label">Water saved by source · last 6 weeks</span>
              <span className="wr-legend">
                <span>
                  <b className="wr-ink">{savedTotal.toFixed(2)} Ml/d</b> total
                </span>
              </span>
            </div>
            <div className="wr-saved wr-saved--head">
              <span>Source</span>
              <span />
              <span className="r">Saved (Ml/d)</span>
              <span className="r">Leads / Ml/d</span>
            </div>
            {savedBySource.map((r) => (
              <div key={r.k} className="wr-saved">
                <span className="wr-source__label">{r.label}</span>
                <div className="wr-source__track">
                  <div className="wr-source__fill" style={{ background: SC[r.k], width: (r.saved / savedMax) * 100 + '%' }} />
                </div>
                <span className="wr-source__val">
                  <b>{r.saved.toFixed(2)}</b> · {pc(r.saved, savedTotal)}
                </span>
                <span className="wr-source__val">
                  <b>{perMl(r.sentShare, r.saved)}</b>
                </span>
              </div>
            ))}
            <div className="wr-saved wr-saved--total">
              <span className="wr-source__label">All sources</span>
              <span />
              <span className="wr-source__val">
                <b>{savedTotal.toFixed(2)}</b> · 100%
              </span>
              <span className="wr-source__val">
                <b>{perMl(sentTotal, savedTotal)}</b>
              </span>
            </div>
            <p className="wr-sources__note">
              Savings and leads are split equally between the sources behind each lead, so sources add up to the total. Leads / Ml/d is leads
              sent to a crew per Ml/d saved: lower is better.
            </p>
          </section>
        </div>

        <div className="wr-row wr-row--b">
          <section className="wr-card">
            <div className="wr-card__head">
              <span className="wr-section-label">By DMA · last 6 weeks</span>
            </div>
            <div className="wr-dma wr-dma--head">
              <span>DMA</span>
              <span className="r">Sent</span>
              <span className="r">Hit rate</span>
              <span className="r">Saved (Ml/d)</span>
            </div>
            {byDma.map((d) => (
              <div key={d.name} className="wr-dma wr-dma--row">
                <span className="wr-dma__name">{d.name}</span>
                <span className="r mono">{d.sent}</span>
                <span className="r mono">{pc(d.conf, d.sent)}</span>
                <span className="r mono">{d.saved.toFixed(2)}</span>
              </div>
            ))}
          </section>

          <section className="wr-card">
            <div className="wr-card__head wr-card__head--flex">
              <span className="wr-section-label">Recent outcomes</span>
              <Link to={ROUTES.outcomes} className="wr-card__link">
                Record an outcome
              </Link>
            </div>
            <div className="wr-out wr-out--head">
              <span>Lead</span>
              <span>Date</span>
              <span>Street</span>
              <span>Failure</span>
              <span>Result</span>
              <span className="r">Saved</span>
            </div>
            {outcomes.map((o) => {
              const [bg, ink] = FC[o.found] ?? FC['No leak found'];
              return (
                <div key={o.id} className="wr-out wr-out--row">
                  <span className="wr-out__id">{o.id}</span>
                  <span className="wr-out__date">{o.date}</span>
                  <span>{o.street}</span>
                  <span className="wr-out__type">{o.type}</span>
                  <span>
                    <span className="wr-pill" style={{ background: bg, color: ink }}>
                      {o.found}
                    </span>
                  </span>
                  <span className="wr-out__flow">{o.flow ? o.flow.toFixed(2) + ' l/s' : '—'}</span>
                </div>
              );
            })}
          </section>
        </div>
      </main>
    </PageShell>
  );
}
