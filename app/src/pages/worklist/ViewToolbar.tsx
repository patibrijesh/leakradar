import type { LeadSource, MapView } from '../../lib/types';
import { SRC, TWIN_MODES, tabStyle } from './constants';
import './ViewToolbar.css';

export type MainView = 'radar' | 'twin';

export interface ViewToolbarProps {
  view: MainView;
  onView: (v: MainView) => void;
  src: Record<LeadSource, boolean>;
  onToggleSrc: (k: LeadSource) => void;
  twinMode: MapView;
  onTwinMode: (m: MapView) => void;
}

/** Row above the main view: Radar / 3D twin switch, then source filter chips (radar) or twin modes (twin). */
export function ViewToolbar({ view, onView, src, onToggleSrc, twinMode, onTwinMode }: ViewToolbarProps) {
  return (
    <div className="wl-bar">
      <div className="wl-seg">
        <button type="button" onClick={() => onView('radar')} className="wl-seg__btn" style={tabStyle(view === 'radar')}>
          Radar
        </button>
        <button type="button" onClick={() => onView('twin')} className="wl-seg__btn" style={tabStyle(view === 'twin')}>
          3D twin
        </button>
      </div>
      <div className="wl-chips" style={{ display: view === 'radar' ? 'flex' : 'none' }}>
        {SRC.map(([k, lab]) => {
          const on = src[k];
          return (
            <button
              key={k}
              type="button"
              onClick={() => onToggleSrc(k)}
              className="wl-chip"
              style={{ background: on ? '#eff4ff' : '#ffffff', color: on ? '#1d4ed8' : '#64748b', border: '1px solid ' + (on ? '#bfd3fe' : '#d5dde8') }}
            >
              {lab}
            </button>
          );
        })}
      </div>
      <div className="wl-seg" style={{ display: view === 'twin' ? 'flex' : 'none' }}>
        {TWIN_MODES.map(([k, lab]) => (
          <button key={k} type="button" onClick={() => onTwinMode(k)} className="wl-seg__btn wl-seg__btn--sm" style={tabStyle(twinMode === k)}>
            {lab}
          </button>
        ))}
      </div>
      <span className="wl-bar__scan">Scan 09:14</span>
    </div>
  );
}
