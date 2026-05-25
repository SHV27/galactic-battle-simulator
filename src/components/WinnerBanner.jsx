import './WinnerBanner.css';

export default function WinnerBanner({ winner, hp1Final, hp2Final, mode, onReset }) {
  if (!winner) return null;

  const hpDiff = Math.abs(hp1Final - hp2Final);
  const flavour = mode === 'people'
    ? 'The Force has spoken.'
    : 'Shields at critical — battle over.';

  const handleShare = () => {
    const text = `${winner.name} defeated their opponent in the Galactic Battle Simulator! May the Force be with them.`;
    navigator.clipboard.writeText(text).then(() => alert('Result copied to clipboard!'));
  };

  return (
    <div className="winner-banner">
      <div className="winner-banner__glow" />
      <div className="winner-banner__content">
        <div className="winner-banner__title">⚡ VICTOR ⚡</div>
        <div className="winner-banner__name">{winner.name}</div>
        <div className="winner-banner__detail">HP advantage: +{hpDiff} — {flavour}</div>
        <div className="winner-banner__actions">
          <button className="banner-btn" onClick={onReset}>⚔ BATTLE AGAIN</button>
          <button className="banner-btn banner-btn--share" onClick={handleShare}>SHARE RESULT</button>
        </div>
      </div>
    </div>
  );
}
