import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '../components/PageShell';
import { bySource, byDma, outcomes, weeks, type OutcomeResult, type SourceKey } from '../data/lrOps';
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

export function WeeklyReview() {
  const [wi, setWi] = useState(DEFAULT_WEEK);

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
