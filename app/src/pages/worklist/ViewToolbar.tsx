import type { Technician } from '../../data/lrOpsExtra';
import type { LeadSource, MapView } from '../../lib/types';
import { SRC, TWIN_MODES, tabStyle } from './constants';
import './ViewToolbar.css';

/**
 * Main views. "Network" (default) is the operational map: DMA water balance, leads as uncertainty
 * areas, evidence lines and the draw tool. "Day plan" is the same map for one leak technician.
 */
export type MainView = 'network' | 'plan' | 'radar' | 'twin';

const VIEWS: [MainView, string][] = [
  ['network', 'Network'],
  ['plan', 'Day plan'],
  ['radar', 'Radar'],
  ['twin', '3D twin'],
];

export interface ViewToolbarProps {
  view: MainView;
  onView: (v: MainView) => void;
  src: Record<LeadSource, boolean>;
  onToggleSrc: (k: LeadSource) => void;
  twinMode: MapView;
  onTwinMode: (m: MapView) => void;
  techs: Technician[];
  tech: string;
  onTech: (id: string) => void;
}

/** Row above the main view: view switch, then source chips (radar), technicians (day plan) or twin modes (twin). */
export function ViewToolbar({ view, onView, src, onToggleSrc, twinMode, onTwinMode, techs, tech, onTech }: ViewToolbarProps) {
  return (
    <div className="wl-bar">
      <div className="wl-seg" role="tablist" aria-label="Main view">
        {VIEWS.map(([k, lab]) => (
          <button key={k} type="button" role="tab" aria-selected={view === k} onClick={() => onView(k)} className="wl-seg__btn" style={tabStyle(view === k)}>
            {lab}
          </button>
        ))}
      </div>
      <div className="wl-chips" style={{ display: view === 'radar' ? 'flex' : 'none' }}>
        {SRC.map(([k, lab]) => {
          const on = src[k];
          return (
            <button
              key={k}
              type="button"
              onClick={() => onToggleSrc(k)}
              aria-pressed={on}
              className="wl-chip"
              style={{ background: on ? '#eff4ff' : '#ffffff', color: on ? '#1d4ed8' : '#64748b', border: '1px solid ' + (on ? '#bfd3fe' : '#d5dde8') }}
            >
              {lab}
            </button>
          );
        })}
      </div>
      {view === 'network' && <span className="wl-bar__note">Leakage from night flow · 2 Dec</span>}
      <div className="wl-seg" role="group" aria-label="Leak technician" style={{ display: view === 'plan' ? 'flex' : 'none' }}>
        {techs.map((t) => (
          <button key={t.id} type="button" aria-pressed={tech === t.id} onClick={() => onTech(t.id)} className="wl-seg__btn wl-seg__btn--sm wl-seg__btn--tech" style={tabStyle(tech === t.id)}>
            <span className="wl-seg__avatar">{t.initials}</span>
            {t.name}
          </button>
        ))}
      </div>
      <div className="wl-seg" style={{ display: view === 'twin' ? 'flex' : 'none' }}>
        {TWIN_MODES.map(([k, lab]) => (
          <button key={k} type="button" aria-pressed={twinMode === k} onClick={() => onTwinMode(k)} className="wl-seg__btn wl-seg__btn--sm" style={tabStyle(twinMode === k)}>
            {lab}
          </button>
        ))}
      </div>
      {(view === 'network' || view === 'twin') && <span className="wl-bar__scan">Scan 09:14</span>}
    </div>
  );
}
