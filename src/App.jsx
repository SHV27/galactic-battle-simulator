import { useState, useCallback } from 'react';
import { useSwapi } from './hooks/useSwapi';
import { simulateBattle, getCommentary } from './utils/battleEngine';
import ModeSelector from './components/ModeSelector';
import FighterSelect from './components/FighterSelect';
import FighterCard from './components/FighterCard';
import BattleArena from './components/BattleArena';
import BattleLog from './components/BattleLog';
import WinnerBanner from './components/WinnerBanner';
import './App.css';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default function App() {
  const { people, starships, loading, error, retry } = useSwapi();

  const [mode, setMode] = useState('people');
  const [fighter1, setFighter1] = useState(null);
  const [fighter2, setFighter2] = useState(null);
  const [hp1, setHp1] = useState(100);
  const [hp2, setHp2] = useState(100);
  const [log, setLog] = useState([]);
  const [battleState, setBattleState] = useState('idle');
  const [winner, setWinner] = useState(null);
  const [hp1Final, setHp1Final] = useState(0);
  const [hp2Final, setHp2Final] = useState(0);
  const [activeCard, setActiveCard] = useState(null);

  const fighters = mode === 'people' ? people : starships;

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setFighter1(null);
    setFighter2(null);
    setHp1(100);
    setHp2(100);
    setLog([]);
    setBattleState('idle');
    setWinner(null);
    setActiveCard(null);
  };

  const handleEngage = useCallback(async () => {
    if (!fighter1 || !fighter2) return;

    setBattleState('loading');
    setLog([]);
    setHp1(100);
    setHp2(100);
    setWinner(null);
    setActiveCard(null);

    await sleep(600);
    setBattleState('active');

    const result = simulateBattle(fighter1, fighter2, mode);

    for (const round of result.rounds) {
      const lines = getCommentary(round, fighter1.name, fighter2.name, mode);
      setLog((prev) => [...prev, ...lines]);

      setActiveCard(round.roundWinner === fighter1.name ? 'left' : 'right');
      setHp1(round.hp1);
      setHp2(round.hp2);

      await sleep(1500);
    }

    setActiveCard(null);
    setHp1Final(result.hp1Final);
    setHp2Final(result.hp2Final);
    setWinner(result.winner);
    setLog((prev) => [...prev, `══════════════════════════════════════`]);
    setLog((prev) => [...prev, `[SYSTEM] ► BATTLE COMPLETE — ${result.winner.name.toUpperCase()} WINS`]);
    setBattleState('done');
  }, [fighter1, fighter2, mode]);

  const handleReset = () => {
    setHp1(100);
    setHp2(100);
    setLog([]);
    setBattleState('idle');
    setWinner(null);
    setActiveCard(null);
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner" />
        <p className="loading-text">Scanning the galaxy...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <p className="error-text">⚠ Transmission lost. Check your hyperlane connection.</p>
        <button className="retry-btn" onClick={retry}>Retry</button>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="starfield" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />

      <div className="app-inner">
        <header className="app-header">
          <div className="header-bracket">◄</div>
          <div className="header-center">
            <h1 className="app-title">GALACTIC BATTLE SIMULATOR</h1>
            <p className="app-subtitle">Imperial Tactical Combat System — v4.01</p>
          </div>
          <div className="header-bracket">►</div>
        </header>

        <ModeSelector mode={mode} onChange={handleModeChange} />

        <div className="fighters-row">
          <div className="fighter-col">
            <FighterSelect
              fighters={fighters}
              selected={fighter1}
              onSelect={setFighter1}
              side="left"
              label="FIGHTER I — CHALLENGER"
            />
            <FighterCard
              fighter={fighter1}
              mode={mode}
              side="left"
              hp={hp1}
              isActive={activeCard === 'left'}
            />
          </div>

          <div className="vs-divider">
            <span>VS</span>
          </div>

          <div className="fighter-col">
            <FighterSelect
              fighters={fighters}
              selected={fighter2}
              onSelect={setFighter2}
              side="right"
              label="FIGHTER II — DEFENDER"
            />
            <FighterCard
              fighter={fighter2}
              mode={mode}
              side="right"
              hp={hp2}
              isActive={activeCard === 'right'}
            />
          </div>
        </div>

        <BattleArena
          fighter1={fighter1}
          fighter2={fighter2}
          battleState={battleState}
          onEngage={handleEngage}
        />

        <BattleLog entries={log} />

        <WinnerBanner
          winner={winner}
          hp1Final={hp1Final}
          hp2Final={hp2Final}
          mode={mode}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}
