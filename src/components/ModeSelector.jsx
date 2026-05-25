import './ModeSelector.css';

export default function ModeSelector({ mode, onChange }) {
  return (
    <div className="mode-selector">
      <button
        className={`mode-btn ${mode === 'people' ? 'active' : ''}`}
        onClick={() => onChange('people')}
      >
        ⚔ CHARACTER DUEL
      </button>
      <span className="mode-divider">|</span>
      <button
        className={`mode-btn ${mode === 'starships' ? 'active' : ''}`}
        onClick={() => onChange('starships')}
      >
        🚀 STARSHIP CLASH
      </button>
    </div>
  );
}
