import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DocPage } from '../components/DocPage';
import { LRData } from '../lib/lrData';
import { crews, phone } from '../data/lrOps';
import './jobpack/JobPack.css';

/** What to do for each kind of critical customer before the supply goes off. */
const CC_ACTION: Record<'H' | 'D' | 'C' | 'S', string> = {
  H: 'Notify site manager. Arrange alternative supply.',
  D: 'Priority Services Register. Deliver bottled water first.',
  C: 'Priority Services Register. 24 h notice and bottled water.',
  S: 'Notify head teacher. Work outside school hours.',
};

const DEFAULT_LEAD = 'LR-2417';

/** Printable A4 crew job pack for one lead (`?lead=LR-2417`). */
export function JobPack() {
  const [params] = useSearchParams();
  const id = params.get('lead') || DEFAULT_LEAD;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    LRData.ready.then(() => {
      if (live) setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  const l = ready ? LRData.leads.find((x) => x.id === id) || LRData.leads[0] : undefined;
  const crew = l ? crews.find((c) => c.job === l.id)?.id || 'To be assigned' : '';
  const bandLabel = l ? (l.score >= 75 ? 'Act now' : l.score >= 55 ? 'Investigate' : 'Monitor') : '';
  const coords = l ? l.c[1].toFixed(5) + ', ' + l.c[0].toFixed(5) : '';
  const valves = l?.iso ? l.iso.valves.map((v, i) => ({ n: i + 1, id: v.id, d: v.d })) : [];
  const isoSummary = l?.iso ? l.iso.props + ' properties lose supply, including ' + l.iso.smart + ' with smart meters. Shutdown radius about ' + l.iso.r + ' m.' : '';
  const calls = l?.iso ? l.iso.critical.map((c, i) => ({ label: c.label, action: CC_ACTION[c.t], phone: phone(i + (l.score % 7)) })) : [];

  // Name the tab (and the saved PDF) after the lead; restore the app title on leave.
  const leadId = l ? l.id : id;
  useEffect(() => {
    const prev = document.title;
    document.title = 'Job pack ' + leadId + ' · Leak Radar';
    return () => {
      document.title = prev;
    };
  }, [leadId]);

  return (
    <DocPage margin="0.6in" size="a4">
      <div className="jp">
        <div className="jp-head">
          <div className="jp-head__l">
            <span className="jp-head__eyebrow">Crew job pack · Leak Radar</span>
            <span className="jp-head__id">{l ? l.id : id}</span>
            <span className="jp-head__where">
              {l?.street}, Kennington, London · DMA {l?.dma}
            </span>
          </div>
          <div className="jp-head__r">
            <span>Issued Tue 2 Dec 2026, 09:20</span>
            <span>Crew: {crew}</span>
            <span>
              Score <b className="jp-score">{l?.score}</b> · {bandLabel}
            </span>
          </div>
        </div>

        <div className="jp-loading" style={{ display: l ? 'none' : 'block' }}>
          Loading lead data…
        </div>

        <section className="jp-sec">
          <h2 className="jp-h2">Why this lead</h2>
          <p className="jp-p">{l?.reason}</p>
          <table className="jp-table">
            <thead>
              <tr>
                <th style={{ width: '60pt' }}>Source</th>
                <th>Evidence</th>
                <th style={{ textAlign: 'right', width: '40pt' }}>Points</th>
              </tr>
            </thead>
            <tbody>
              {(l ? l.ev : []).map(([src, text, pts], i) => (
                <tr key={i}>
                  <td className="jp-mono">{src}</td>
                  <td>{text}</td>
                  <td style={{ textAlign: 'right' }}>+{pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="jp-facts">
          <div className="jp-fact">
            <span className="jp-fact__k">Pipe</span>
            <b>{l?.pipe}</b>
          </div>
          <div className="jp-fact">
            <span className="jp-fact__k">Nearest logger</span>
            <b>{l?.logger}</b>
          </div>
          <div className="jp-fact">
            <span className="jp-fact__k">Grid reference</span>
            <b className="jp-mono">{coords}</b>
          </div>
        </section>

        <section className="jp-sec">
          <h2 className="jp-h2">Isolation: shut in this order</h2>
          <table className="jp-table jp-table--valves">
            <thead>
              <tr>
                <th style={{ width: '24pt' }}>#</th>
                <th>Valve</th>
                <th>Distance from leak</th>
                <th style={{ width: '70pt' }}>Shut ✓</th>
                <th style={{ width: '70pt' }}>Reopened ✓</th>
              </tr>
            </thead>
            <tbody>
              {valves.map((v) => (
                <tr key={v.id}>
                  <td>{v.n}</td>
                  <td className="jp-mono jp-valve">{v.id}</td>
                  <td>{v.d} m</td>
                  <td>☐</td>
                  <td>☐</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="jp-p jp-iso">{isoSummary}</p>
        </section>

        <section className="jp-sec">
          <h2 className="jp-h2">Call before you shut off</h2>
          {calls.map((c, i) => (
            <div key={i} className="jp-call">
              <b>{c.label}</b>
              <span>{c.action}</span>
              <span className="jp-call__phone">{c.phone}</span>
            </div>
          ))}
          <div className="jp-call">
            <b>Network control</b>
            <span>Confirm isolation start and end times</span>
            <span className="jp-call__phone">020 7946 0001</span>
          </div>
          <div className="jp-call">
            <b>Street works</b>
            <span>Permit reference and traffic management</span>
            <span className="jp-call__phone">020 7946 0002</span>
          </div>
        </section>

        <section className="jp-sec">
          <h2 className="jp-h2">On site</h2>
          <ul className="jp-list">
            <li>Check utility plans and scan with CAT and Genny before breaking ground.</li>
            <li>Confirm leak position with ground microphone or correlator before excavating.</li>
            <li>Flush after repair until water runs clear. Take a sample if the main was depressurised for more than 4 hours.</li>
            <li>Record the outcome in Leak Radar with photos before leaving site.</li>
          </ul>
        </section>

        <section className="jp-sec">
          <h2 className="jp-h2">Crew notes</h2>
          <div className="jp-notes" />
        </section>
        <span className="jp-foot">Network data is simulated for demonstration. Streets and buildings © OpenStreetMap contributors.</span>
      </div>
    </DocPage>
  );
}
