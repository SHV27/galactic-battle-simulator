import './BattleArena.css';

export default function BattleArena({ fighter1, fighter2, battleState, onEngage }) {
  const canEngage = fighter1 && fighter2 && fighter1.url !== fighter2.url;

  const btnText = {
    idle: '⚔ ENGAGE',
    loading: 'TRANSMITTING...',
    active: 'BATTLE ACTIVE',
    done: '⚔ ENGAGE AGAIN',
  }[battleState] || '⚔ ENGAGE';

  return (
    <div className="battle-arena">
      <button
        className={`engage-btn engage-btn--${battleState}`}
        disabled={!canEngage || battleState === 'loading' || battleState === 'active'}
        onClick={onEngage}
      >
        {btnText}
      </button>
      {!canEngage && battleState === 'idle' && (
        <p className="arena-hint">Select two different fighters to begin</p>
      )}
    </div>
  );
}
