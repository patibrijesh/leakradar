import './WorklistHeader.css';

export interface WorklistHeaderProps {
  detected: number;
  toDecide: number;
  withCrews: number;
  /** Estimated loss on open network leads, l/s. */
  openLoss: number;
  /** True when map tiles were unavailable and the offline synthetic street grid is in use. */
  synthetic?: boolean;
  aiOpen: boolean;
  onToggleAi: () => void;
}

/** 56px top bar of the Worklist screen: location, live counts, Assistant toggle, user. */
export function WorklistHeader({ detected, toDecide, withCrews, openLoss, synthetic, aiOpen, onToggleAi }: WorklistHeaderProps) {
  return (
    <header className="wl-head">
      <div className="wl-head__loc">
        <span className="wl-head__loc-text">
          Kennington, London · {synthetic ? 'offline street grid' : 'OSM streets'} · simulated network
        </span>
      </div>
      <div className="wl-head__right">
        <div className="wl-head__stats">
          <div className="wl-head__stat">
            <span className="wl-head__num">{detected}</span>
            <span className="wl-head__cap">detected</span>
          </div>
          <div className="wl-head__stat">
            <span className="wl-head__num wl-head__num--accent">{toDecide}</span>
            <span className="wl-head__cap">to decide</span>
          </div>
          <div className="wl-head__stat">
            <span className="wl-head__num">{withCrews}</span>
            <span className="wl-head__cap">with crews</span>
          </div>
          <div className="wl-head__stat" title="Estimated loss on open network leads">
            <span className="wl-head__num">
              {openLoss.toFixed(1)}
              <span className="wl-head__unit"> l/s</span>
            </span>
            <span className="wl-head__cap">est. loss open</span>
          </div>
        </div>
        <button type="button" onClick={onToggleAi} className={'wl-head__ai' + (aiOpen ? ' is-on' : '')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
            <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
          </svg>
          Assistant
        </button>
        <div className="wl-head__user">
          <div className="wl-head__avatar">JO</div>
          <div className="wl-head__who">
            <span className="wl-head__name">J. Okafor</span>
            <span className="wl-head__role">Leakage specialist</span>
          </div>
        </div>
      </div>
    </header>
  );
}
