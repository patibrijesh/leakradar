import { Link } from 'react-router-dom';
import { PageShell } from '../components/PageShell';
import type { RailKey } from '../components/AppRail';
import { ROUTES } from '../routes';

/** Temporary stand-in for screens from the handoff that have not been implemented yet. */
export function NotBuilt({ active, title }: { active: RailKey; title: string }) {
  return (
    <PageShell active={active}>
      <main style={{ padding: '24px 28px 40px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 12, color: '#64748b' }}>{title}</span>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.01em' }}>Not built yet</h1>
        <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
          This screen is part of the design handoff but has not been implemented. <Link to={ROUTES.review}>Go to Weekly review</Link>
        </p>
      </main>
    </PageShell>
  );
}
