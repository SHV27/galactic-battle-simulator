import { useEffect, useRef } from 'react';
import './BattleLog.css';

export default function BattleLog({ entries }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  if (!entries.length) return null;

  return (
    <div className="battle-log">
      <div className="battle-log__header">BATTLE LOG — TRANSMISSION ACTIVE</div>
      <div className="battle-log__body">
        {entries.map((line, i) => (
          <div key={i} className="battle-log__line" style={{ animationDelay: `${(i % 3) * 0.08}s` }}>
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
