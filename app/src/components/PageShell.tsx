import type { ReactNode } from 'react';
import { AppRail, type RailKey } from './AppRail';
import { TopBar } from './TopBar';
import './PageShell.css';

/** App shell shared by every page: fixed left rail + 56px top bar + page content. */
export function PageShell({ active, children }: { active: RailKey; children: ReactNode }) {
  return (
    <>
      <AppRail active={active} />
      <div className="lr-shell">
        <TopBar />
        {children}
      </div>
    </>
  );
}
