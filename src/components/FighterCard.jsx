import { calculateCharacterScore, calculateShipScore } from '../utils/battleEngine';
import './FighterCard.css';

const StatRow = ({ label, value }) => (
  <tr>
    <td className="stat-label">{label}</td>
    <td className="stat-value">{value ?? '—'}</td>
  </tr>
);

export default function FighterCard({ fighter, mode, side, hp, isActive }) {
  if (!fighter) {
    return (
      <div className={`fighter-card fighter-card--${side} fighter-card--empty`}>
        <span className="fighter-card__placeholder">NO FIGHTER SELECTED</span>
      </div>
    );
  }

  const score = Math.round(
    mode === 'people' ? calculateCharacterScore(fighter) : calculateShipScore(fighter)
  );

  const hpColor = hp > 60 ? '#00e676' : hp > 30 ? '#ffff00' : '#ff1744';

  return (
    <div className={`fighter-card fighter-card--${side} ${isActive ? 'fighter-card--active' : ''} ${hp === 0 ? 'fighter-card--dead' : ''}`}>
      <div className="fighter-card__header">
        <span className="fighter-card__name">{fighter.name}</span>
        <span className="fighter-card__score">PWR: {score}</span>
      </div>

      <table className="fighter-card__stats">
        <tbody>
          {mode === 'people' ? (
            <>
              <StatRow label="HEIGHT" value={fighter.height !== 'unknown' ? `${fighter.height} cm` : 'Unknown'} />
              <StatRow label="MASS" value={fighter.mass !== 'unknown' ? `${fighter.mass} kg` : 'Unknown'} />
              <StatRow label="FILMS" value={fighter.films.length} />
              <StatRow label="STARSHIPS" value={fighter.starships.length} />
              <StatRow label="VEHICLES" value={fighter.vehicles.length} />
            </>
          ) : (
            <>
              <StatRow label="MODEL" value={fighter.model} />
              <StatRow label="LENGTH" value={`${fighter.length} m`} />
              <StatRow label="MGLT" value={fighter.MGLT} />
              <StatRow label="HYPERDRIVE" value={fighter.hyperdrive_rating} />
              <StatRow label="CREW" value={fighter.crew} />
              <StatRow label="FILMS" value={fighter.films.length} />
            </>
          )}
        </tbody>
      </table>

      <div className="fighter-card__hp-section">
        <div className="hp-label">
          <span>HULL INTEGRITY</span>
          <span style={{ color: hpColor }}>{hp}%</span>
        </div>
        <div className="hp-bar-track">
          <div
            className="hp-bar-fill"
            style={{
              width: `${hp}%`,
              backgroundColor: hpColor,
              boxShadow: `0 0 8px ${hpColor}88`,
              transition: 'width 0.6s ease, background-color 0.4s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}
