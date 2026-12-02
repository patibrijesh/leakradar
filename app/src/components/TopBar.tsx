import './TopBar.css';

/** 56px white top bar: location label on the left, signed-in user on the right. */
export function TopBar() {
  return (
    <header className="lr-topbar">
      <div className="lr-topbar__loc">
        <span>Kennington, London · simulated network</span>
      </div>
      <div className="lr-topbar__user">
        <div className="lr-topbar__avatar">JO</div>
        <div className="lr-topbar__who">
          <span className="lr-topbar__name">J. Okafor</span>
          <span className="lr-topbar__role">Leakage specialist</span>
        </div>
      </div>
    </header>
  );
}
