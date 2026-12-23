import { useEffect, useState } from 'react';
import Cup from './Cup.jsx';

export const HEART = '#D9567E';

// "Together": the first person's cup pours into a shared cup, then the
// second person's, and the full cup becomes a heart.
//   a, b  - { name, color } for each person (color of their top category)
//   still - show the finished heart without animating (report and print)
export default function Blend({ a, b, still }) {
  const [stage, setStage] = useState(still ? 3 : 0);
  useEffect(() => {
    if (still) return undefined;
    const timers = [
      setTimeout(() => setStage(1), 700),
      setTimeout(() => setStage(2), 2500),
      setTimeout(() => setStage(3), 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [still]);

  const level = [0, 0.42, 0.86, 0.86][stage];
  const color = stage >= 2 ? HEART : a.color;
  return (
    <div className="blend" aria-hidden="true">
      <Cup color={a.color} size={46} level={stage >= 1 ? 0.12 : 0.85} label={a.name} />
      <div className={`blend-mid${stage === 3 ? ' is-heart' : ''}`}>
        <div className="blend-cup"><Cup color={color} size={84} level={level} /></div>
        <svg className="blend-heart" viewBox="0 0 100 90" width="104" height="94">
          <path fill={HEART} d="M50 84 C20 60 4 44 4 26 C4 12 15 4 27 4 C37 4 45 9 50 18 C55 9 63 4 73 4 C85 4 96 12 96 26 C96 44 80 60 50 84 Z" />
        </svg>
      </div>
      <Cup color={b.color} size={46} level={stage >= 2 ? 0.12 : 0.85} label={b.name} />
    </div>
  );
}
