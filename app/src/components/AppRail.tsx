import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../routes';
import './AppRail.css';

export type RailKey = 'worklist' | 'twin' | 'crews' | 'outcomes' | 'jobpack' | 'loggers' | 'review';

type NavItem = [key: RailKey, label: string, href: string, iconPath: string];

const NAV: [group: string, items: NavItem[]][] = [
  ['Operate', [
    ['worklist', 'Worklist', ROUTES.worklist, 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M12 12L18 6'],
    ['twin', '3D twin', ROUTES.twin, 'M21 8l-9-5-9 5 9 5 9-5z M3 8v8l9 5 9-5V8 M12 13v8'],
    ['crews', 'Crews', ROUTES.crews, 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75'],
  ]],
  ['Field', [
    ['outcomes', 'Outcomes', ROUTES.outcomes, 'M9 2h6v4H9z M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 14l2 2 4-4'],
    ['jobpack', 'Job packs', ROUTES.jobpack, 'M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z'],
  ]],
  ['Assets', [
    ['loggers', 'Loggers', ROUTES.loggers, 'M22 12h-4l-3 9L9 3l-3 9H2'],
  ]],
  ['Insight', [
    ['review', 'Weekly review', ROUTES.review, 'M3 3v18h18 M8 17v-6 M13 17V7 M18 17v-4'],
  ]],
];

const ICON_MENU = 'M4 6h16 M4 12h16 M4 18h16';
const ICON_CLOSE = 'M18 6L6 18 M6 6l12 12';
const ICON_ASSISTANT = 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z';

declare global {
  interface Window {
    /** Set by the Worklist page when its assistant drawer is mounted. */
    __lrAssistant?: boolean;
  }
}

export interface AppRailProps {
  active?: RailKey;
}

/**
 * Left navigation rail. Fixed, 80px collapsed (icon + short caption),
 * 232px expanded as an overlay with an 18% slate backdrop.
 * Starts collapsed; closes on ✕, Esc, backdrop click, or choosing Worklist/3D twin.
 */
export function AppRail({ active = 'worklist' }: AppRailProps) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const onMain = active === 'worklist' || active === 'twin';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleLabel = open ? 'Collapse menu' : 'Expand menu';

  const openAi = () => {
    if (window.__lrAssistant) window.dispatchEvent(new Event('lr-assistant'));
    else navigate(ROUTES.assistant);
  };

  return (
    <div className="lr-rail-host">
      <div className={'lr-rail' + (open ? ' is-open' : '')}>
        <div className="lr-rail__backdrop" onClick={() => setOpen(false)} />
        <nav aria-label="Main" className="lr-rail__nav">
          <div className="lr-rail__head">
            <button
              type="button"
              className="lr-rail__toggle"
              onClick={() => setOpen(!open)}
              title={toggleLabel}
              aria-label={toggleLabel}
              aria-expanded={open ? 'true' : 'false'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d={open ? ICON_CLOSE : ICON_MENU} />
              </svg>
            </button>
            <Link to={ROUTES.worklist} className="lr-rail__brand">
              <span className="lr-rail__brand-name">Leak Radar</span>
              <span className="lr-rail__brand-sub">Network operations</span>
            </Link>
          </div>

          <div className="lr-rail__list">
            {NAV.map(([group, items]) => (
              <div key={group} className="lr-rail__group">
                <div className="lr-rail__group-head">
                  <span className="lr-rail__group-label">{group}</span>
                  <span className="lr-rail__divider" />
                </div>
                {items.map(([key, label, href, d]) => {
                  const on = key === active;
                  const onClick =
                    onMain && (key === 'worklist' || key === 'twin')
                      ? (e: MouseEvent) => {
                          e.preventDefault();
                          setOpen(false);
                          window.dispatchEvent(new CustomEvent('lr-view', { detail: key === 'twin' ? 'twin' : 'radar' }));
                        }
                      : undefined;
                  return (
                    <Link
                      key={key}
                      to={href}
                      onClick={onClick}
                      title={label}
                      aria-current={on ? 'page' : 'false'}
                      className={'lr-rail__item' + (on ? ' is-active' : '')}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lr-rail__icon">
                        <path d={d} />
                      </svg>
                      <span className="lr-rail__label">{label}</span>
                      <span className="lr-rail__caption">{key === 'review' ? 'Review' : label}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="lr-rail__foot">
            <button type="button" className="lr-rail__assistant" onClick={openAi} title="Assistant">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lr-rail__icon">
                <path d={ICON_ASSISTANT} />
              </svg>
              <span className="lr-rail__label">Assistant</span>
              <span className="lr-rail__caption lr-rail__caption--plain">Assistant</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
