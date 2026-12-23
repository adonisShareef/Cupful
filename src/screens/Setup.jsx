import { useState } from 'react';
import { CATEGORIES } from '../data/scenarios/index.js';

const LENGTHS = [
  { n: 5, label: 'Short', note: '10 min' },
  { n: 8, label: 'Evening', note: '20 min' },
  { n: 12, label: 'Deep', note: '35 min' },
];

export default function Setup({ names, profiles = [], onBack, onBegin }) {
  const [a, setA] = useState(names[0] || '');
  const [b, setB] = useState(names[1] || '');
  const [count, setCount] = useState(8);
  const [cats, setCats] = useState(CATEGORIES.map((c) => c.id));
  const toggle = (id) => setCats((cur) => (cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id]));
  const sameName = a.trim() && a.trim().toLowerCase() === b.trim().toLowerCase();
  // Tapping a saved profile fills the first empty name, then the second.
  function pickProfile(n) {
    if (!a.trim() || a === n) setA(n);
    else setB(n);
  }
  const ready = a.trim() && b.trim() && !sameName && cats.length > 0;

  return (
    <main className="screen">
      <button className="back" onClick={onBack}>Back</button>
      <h2 className="title">Who's playing?</h2>
      {profiles.length > 0 && (
        <>
          <p className="fine">Saved profiles on this device. Tap to use one, or type a new name.</p>
          <div className="chips">
            {profiles.map((n) => (
              <button key={n} className={[a, b].includes(n) ? 'chip on' : 'chip'} onClick={() => pickProfile(n)}>{n}</button>
            ))}
          </div>
        </>
      )}
      <div className="names">
        <label>
          <span>First name</span>
          <input value={a} onChange={(e) => setA(e.target.value)} maxLength={16} autoComplete="off" enterKeyHint="next" />
        </label>
        <label>
          <span>First name</span>
          <input value={b} onChange={(e) => setB(e.target.value)} maxLength={16} autoComplete="off" enterKeyHint="done" />
        </label>
      </div>
      {sameName && <p className="warn">Use two different names so the scores stay separate.</p>}

      <h3 className="label">How long?</h3>
      <div className="segmented" role="radiogroup" aria-label="Game length">
        {LENGTHS.map((l) => (
          <button key={l.n} role="radio" aria-checked={count === l.n}
            className={count === l.n ? 'on' : ''} onClick={() => setCount(l.n)}>
            <strong>{l.label}</strong>
            <span>{l.n} situations, {l.note}</span>
          </button>
        ))}
      </div>

      <h3 className="label">Topics</h3>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c.id} aria-pressed={cats.includes(c.id)}
            className={cats.includes(c.id) ? 'chip on' : 'chip'} onClick={() => toggle(c.id)}>
            {c.name}
          </button>
        ))}
      </div>
      {cats.length === 0 && <p className="warn">Pick at least one topic.</p>}

      <div className="spacer" />
      <button className="btn primary" disabled={!ready}
        onClick={() => onBegin({ names: [a.trim(), b.trim()], count, cats })}>
        Deal the situations
      </button>
    </main>
  );
}
