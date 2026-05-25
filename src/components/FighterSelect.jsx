import './FighterSelect.css';

export default function FighterSelect({ fighters, selected, onSelect, side, label }) {
  return (
    <div className={`fighter-select fighter-select--${side}`}>
      <label className="fighter-select__label">{label}</label>
      <select
        className="fighter-select__dropdown"
        value={selected?.url || ''}
        onChange={(e) => {
          const found = fighters.find((f) => f.url === e.target.value);
          onSelect(found || null);
        }}
      >
        <option value="">— Select a Fighter —</option>
        {fighters.map((f) => (
          <option key={f.url} value={f.url}>
            {f.name}
          </option>
        ))}
      </select>
    </div>
  );
}
