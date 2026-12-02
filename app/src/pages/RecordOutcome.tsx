import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppRail } from '../components/AppRail';
import { TopBar } from '../components/TopBar';
import { ImageSlot } from '../components/ImageSlot';
import { outcomes } from '../data/lrOps';
import { ROUTES } from '../routes';
import { ASSETS, FAILURES, FC, FIND, JOBS, REINSTATEMENTS, REPAIRS, SURFACES, type FindKey, type FindLabel } from './outcomes/data';
import './outcomes/RecordOutcome.css';

interface Form {
  asset: string;
  failure: string;
  repair: string;
  dist: number | string;
  before: number | string;
  after: number | string;
  notes: string;
}

interface Row {
  id: string;
  date: string;
  dma: string;
  street: string;
  crew: string;
  found: FindLabel;
  type: string;
  flow: number;
  score: number;
}

const INITIAL_FORM: Form = { asset: 'Main', failure: 'Circumferential crack', repair: 'Repair clamp', dist: 6, before: 3.42, after: 3.14, notes: '' };

/** Delay before moving on to the next open job after saving. */
const ADVANCE_MS = 900;

export function RecordOutcome() {
  const [sel, setSel] = useState('LR-2417');
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [find, setFind] = useState<FindKey>('leak');
  const [f, setFState] = useState<Form>(INITIAL_FORM);
  const [added, setAdded] = useState<Row[]>([]);
  const [msg, setMsg] = useState('');
  const [site, setSite] = useState({ surface: 'Carriageway', reinstatement: 'Interim', interrupted: '185' as number | string });
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (id: string) => {
    const j = JOBS.find((x) => x.id === id)!;
    window.clearTimeout(timer.current);
    setSel(id);
    setMsg('');
    setFind('leak');
    setFState((p) => ({ ...p, before: j.before, after: +(j.before - 0.28).toFixed(2), notes: '' }));
  };
  const setF = <K extends keyof Form>(k: K, v: Form[K]) => {
    setFState((p) => ({ ...p, [k]: v }));
    setMsg('');
  };

  const j = JOBS.find((x) => x.id === sel)!;
  const sv = find === 'leak' ? Math.max(0, (+f.before || 0) - (+f.after || 0)) : 0;
  const label = FIND.find((x) => x[0] === find)![1];
  const recent = [...added, ...outcomes].map((r) => {
    const c = FC[r.found] || FC['No leak found'];
    return { ...r, bg: c[0], ink: c[1], flowText: r.flow ? '−' + r.flow.toFixed(2) + ' l/s' : '—' };
  });

  const submit = () => {
    const row: Row = { id: j.id, date: '2 Dec', dma: j.dma, street: j.street, crew: j.crew, found: label, type: find === 'leak' ? f.failure : '—', flow: sv, score: j.score };
    const next = JOBS.find((x) => x.id !== j.id && !done[x.id]);
    setAdded((a) => [row, ...a]);
    setDone((d) => ({ ...d, [j.id]: true }));
    setMsg(j.id + ' saved. The scoring model will use this result.');
    window.clearTimeout(timer.current);
    if (next) timer.current = window.setTimeout(() => pick(next.id), ADVANCE_MS);
  };

  return (
    <>
      <AppRail active="outcomes" />
      <div className="ro-shell">
        <TopBar />
        <div className="ro">
          <aside className="ro-jobs">
            <div className="ro-jobs__head">
              <span className="ro-label">Awaiting outcome</span>
              <span className="ro-jobs__count">{JOBS.filter((x) => !done[x.id]).length + ' jobs'}</span>
            </div>
            <div className="ro-jobs__list">
              {JOBS.map((x) => {
                const on = x.id === sel;
                const d = done[x.id];
                return (
                  <button
                    key={x.id}
                    type="button"
                    className="ro-job"
                    aria-pressed={on}
                    onClick={() => pick(x.id)}
                    style={{ background: on ? '#eff4ff' : 'transparent', boxShadow: on ? 'inset 0 0 0 1px #bfd3fe' : 'none', opacity: d ? 0.5 : 1 }}
                  >
                    <div className="ro-job__top">
                      <span className="ro-job__id">{x.id}</span>
                      <span className="ro-job__dma">{x.dma}</span>
                      <span className="ro-job__tag" style={{ background: d ? '#dcfce7' : '#f1f5f9', color: d ? '#166534' : '#475569' }}>
                        {d ? 'Recorded' : x.tag}
                      </span>
                    </div>
                    <span className="ro-job__where">
                      {x.street} · {x.crew}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="ro-main">
            <div className="ro-head">
              <div className="ro-head__title">
                <span className="ro-head__eyebrow">Record outcome</span>
                <h1 className="ro-head__h1">
                  <span className="ro-mono">{j.id}</span> · {j.street}
                </h1>
                <span className="ro-head__meta">
                  DMA {j.dma} · {j.pipe} · {j.crew} · predicted score {j.score}
                </span>
              </div>
            </div>

            <section className="ro-card ro-card--find">
              <span className="ro-label">What did the crew find?</span>
              <div className="ro-find">
                {FIND.map(([k, lab, sub]) => {
                  const on = find === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      className="ro-find__opt"
                      aria-pressed={on}
                      onClick={() => {
                        setFind(k);
                        setMsg('');
                      }}
                      style={{ background: on ? '#eff4ff' : '#ffffff', border: '1px solid ' + (on ? '#2563eb' : '#e2e8f0') }}
                    >
                      <span className="ro-find__label" style={{ color: on ? '#1d4ed8' : '#0f172a' }}>
                        {lab}
                      </span>
                      <span className="ro-find__sub">{sub}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="ro-card ro-card--leak" style={{ display: find === 'leak' ? 'flex' : 'none' }}>
              <span className="ro-label">Leak and repair</span>
              <div className="ro-grid">
                <label className="ro-field">
                  Asset
                  <select className="ro-select" value={f.asset} onChange={(e) => setF('asset', e.target.value)}>
                    {ASSETS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="ro-field">
                  Failure type
                  <select className="ro-select" value={f.failure} onChange={(e) => setF('failure', e.target.value)}>
                    {FAILURES.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="ro-field">
                  Repair
                  <select className="ro-select" value={f.repair} onChange={(e) => setF('repair', e.target.value)}>
                    {REPAIRS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="ro-field">
                  Distance from predicted point (m)
                  <input className="ro-input" type="number" value={f.dist} onChange={(e) => setF('dist', e.target.value)} />
                </label>
                <label className="ro-field">
                  Night flow before (l/s)
                  <input className="ro-input" type="number" step="0.01" value={f.before} onChange={(e) => setF('before', e.target.value)} />
                </label>
                <label className="ro-field">
                  Night flow after (l/s)
                  <input className="ro-input" type="number" step="0.01" value={f.after} onChange={(e) => setF('after', e.target.value)} />
                </label>
              </div>
              <div className="ro-saved">
                <div className="ro-saved__stat">
                  <span className="ro-saved__k">Leakage reduced</span>
                  <span className="ro-saved__v">{sv.toFixed(2)} l/s</span>
                </div>
                <div className="ro-saved__stat">
                  <span className="ro-saved__k">Per day</span>
                  <span className="ro-saved__v">{(sv * 86.4).toFixed(1)} m³</span>
                </div>
                <span className="ro-saved__note">Night flow is read from district meter {j.meter}</span>
              </div>
            </section>

            <section className="ro-card ro-card--site">
              <span className="ro-label">Site</span>
              <div className="ro-grid">
                <label className="ro-field">
                  Surface
                  <select className="ro-select" value={site.surface} onChange={(e) => setSite({ ...site, surface: e.target.value })}>
                    {SURFACES.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="ro-field">
                  Reinstatement
                  <select className="ro-select" value={site.reinstatement} onChange={(e) => setSite({ ...site, reinstatement: e.target.value })}>
                    {REINSTATEMENTS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="ro-field">
                  Supply interrupted (min)
                  <input className="ro-input" type="number" value={site.interrupted} onChange={(e) => setSite({ ...site, interrupted: e.target.value })} />
                </label>
              </div>
              <label className="ro-field">
                Crew notes
                <textarea
                  className="ro-input ro-textarea"
                  rows={3}
                  value={f.notes}
                  onChange={(e) => setF('notes', e.target.value)}
                  placeholder="What the crew saw, anything the model should learn from"
                />
              </label>
              <div className="ro-photos">
                <div className="ro-photo">
                  <ImageSlot id="outcome-photo-1" shape="rounded" radius={6} placeholder="Photo: leak before repair" />
                </div>
                <div className="ro-photo">
                  <ImageSlot id="outcome-photo-2" shape="rounded" radius={6} placeholder="Photo: repair fitted" />
                </div>
                <div className="ro-photo">
                  <ImageSlot id="outcome-photo-3" shape="rounded" radius={6} placeholder="Photo: reinstatement" />
                </div>
              </div>
            </section>

            <div className="ro-actions">
              <button type="button" className="ro-save" onClick={submit}>
                Save outcome
              </button>
              <span className="ro-msg" role="status">
                {msg}
              </span>
            </div>
          </main>

          <aside className="ro-recent">
            <div className="ro-recent__head">
              <span className="ro-label">Recent outcomes</span>
              <Link to={ROUTES.review} className="ro-recent__link">
                Weekly review
              </Link>
            </div>
            <div className="ro-recent__list">
              {recent.map((r, i) => (
                <div key={r.id + '-' + i} className="ro-row">
                  <div className="ro-row__top">
                    <span className="ro-mono ro-row__id">{r.id}</span>
                    <span className="ro-row__meta">
                      {r.date} · {r.crew}
                    </span>
                  </div>
                  <span className="ro-row__found" style={{ background: r.bg, color: r.ink }}>
                    {r.found}
                  </span>
                  <span className="ro-row__where">
                    {r.street} · {r.type}
                  </span>
                  <span className="ro-mono ro-row__flow">{r.flowText}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
