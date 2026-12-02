import type { ReactNode, RefObject } from 'react';
import './RadarView.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PLAY = 'M7 4l13 8-13 8z';
const PAUSE = 'M6 5h4v14H6zM14 5h4v14h-4z';

/** Timeline label for `tH` hours before the 09:14 scan on Tue 2 Dec 2026. */
export function timeLabel(tH: number): string {
  const d = new Date(2026, 11, 2, 9, 14);
  d.setHours(d.getHours() - tH);
  const day = DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()];
  return tH === 0 ? 'Now · ' + day : day + ' ' + String(d.getHours()).padStart(2, '0') + ':00';
}

export interface RadarViewProps {
  visible: boolean;
  mapRef: RefObject<HTMLDivElement | null>;
  overlay: ReactNode;
  tH: number;
  playing: boolean;
  visibleCount: number;
  total: number;
  onPlay: () => void;
  onScrub: (tH: number) => void;
  onNow: () => void;
}

/** Radar view: top-down map with SVG overlay, legend line and 7-day timeline scrubber. */
export function RadarView({ visible, mapRef, overlay, tH, playing, visibleCount, total, onPlay, onScrub, onNow }: RadarViewProps) {
  const playTitle = playing ? 'Pause replay' : 'Replay last 7 days';
  return (
    <div className="wl-radar" style={{ display: visible ? 'block' : 'none' }}>
      <div className="wl-radar__frame">
        <div ref={mapRef} className="wl-radar__map" />
        <div className="wl-radar__overlay">{overlay}</div>
      </div>
      <div className="wl-radar__timeline">
        <button type="button" onClick={onPlay} title={playTitle} aria-label={playTitle} className="wl-radar__play">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d={playing ? PAUSE : PLAY} />
          </svg>
        </button>
        <span className="wl-radar__time">{timeLabel(tH)}</span>
        <input
          type="range"
          min="0"
          max="168"
          step="1"
          value={168 - tH}
          onChange={(e) => onScrub(168 - +e.target.value)}
          aria-label="Timeline"
          className="wl-radar__range"
        />
        <span className="wl-radar__count">{visibleCount + ' of ' + total + ' leads detected'}</span>
        <button type="button" onClick={onNow} className="wl-radar__now">
          Now
        </button>
      </div>
      <div className="wl-radar__legend">
        <span>Rings: distance</span>
        <span className="wl-radar__sep" />
        <span>Size: sources</span>
        <span className="wl-radar__keys">
          <span className="wl-radar__key">
            <span className="wl-radar__dot" style={{ background: '#dc2626' }} />
            Act now
          </span>
          <span className="wl-radar__key">
            <span className="wl-radar__dot" style={{ background: '#d97706' }} />
            Investigate
          </span>
          <span className="wl-radar__key">
            <span className="wl-radar__dot" style={{ background: '#64748b' }} />
            Monitor
          </span>
        </span>
      </div>
    </div>
  );
}
