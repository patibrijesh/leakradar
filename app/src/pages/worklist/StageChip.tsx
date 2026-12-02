import { STAGES, type Stage } from '../../data/lrOpsExtra';
import './StageChip.css';

/** Stage colours: neutral while narrowing down, accent once pinpointed, crew blue, green when fixed. */
const TONE: Record<Stage, [string, string]> = {
  'Area flagged': ['#f1f5f9', '#475569'],
  'Section found': ['#f1f5f9', '#334155'],
  Pinpointed: ['#eff4ff', '#1d4ed8'],
  'Crew sent': ['#dbeafe', '#1d4ed8'],
  Fixed: ['#dcfce7', '#15803d'],
};

/** Compact stage pill. `pips` adds a 5-step progress track (text stays the primary signal). */
export function StageChip({ stage, customer, pips }: { stage: Stage; customer?: boolean; pips?: boolean }) {
  if (customer)
    return (
      <span className="wl-stage" style={{ background: '#f0fdfa', color: '#0f766e' }}>
        Supply pipe
      </span>
    );
  const [bg, ink] = TONE[stage];
  const k = STAGES.indexOf(stage);
  return (
    <span className="wl-stage" style={{ background: bg, color: ink }} title={'Stage ' + (k + 1) + ' of 5: ' + stage}>
      {pips && (
        <span className="wl-stage__pips" aria-hidden="true">
          {STAGES.map((s, i) => (
            <span key={s} style={{ background: i <= k ? ink : '#cbd5e1' }} />
          ))}
        </span>
      )}
      {stage}
    </span>
  );
}

/** Horizontal stepper for the detail panel: Area flagged → Section found → Pinpointed → Crew sent → Fixed. */
export function StageStepper({ stage }: { stage: Stage }) {
  const k = STAGES.indexOf(stage);
  return (
    <ol className="wl-stepper" aria-label={'Stage: ' + stage + ', step ' + (k + 1) + ' of 5'}>
      {STAGES.map((s, i) => (
        <li key={s} className={'wl-stepper__step' + (i < k ? ' is-done' : i === k ? ' is-cur' : '')} aria-current={i === k ? 'step' : undefined}>
          <span className="wl-stepper__dot">
            {i < k && (
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5 9-10" />
              </svg>
            )}
          </span>
          <span className="wl-stepper__label">{s}</span>
        </li>
      ))}
    </ol>
  );
}
