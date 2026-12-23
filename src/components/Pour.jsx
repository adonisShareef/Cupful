import { useEffect, useRef, useState } from 'react';
import Cup from './Cup.jsx';
import Radar from './Radar.jsx';
import { IDS, LANG, LANGS } from '../data/languages.js';

// Glide a set of numbers toward new targets, so the star grows smoothly.
function useTween(target, ms = 1100) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  const key = JSON.stringify(target);
  useEffect(() => {
    const goal = JSON.parse(key);
    const from = current.current;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      current.current = goal; setValue(goal);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / ms);
      const ease = 1 - (1 - k) ** 3;
      const next = {};
      for (const id of Object.keys(goal)) next[id] = (from[id] ?? 0) + (goal[id] - (from[id] ?? 0)) * ease;
      current.current = next; setValue(next);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, ms]);
  return value;
}

// The pour: five cups fill one at a time, lowest first, and the star grows a
// point with each cup. It runs by itself, and the arrow pours the next cup
// straight away.
//   main   - scores for the filled shape
//   second - optional second person's scores (drawn as an outline)
//   cups   - scores for the cups and printed numbers (defaults to main)
//   done   - start already poured (when coming back to a tab)
export default function Pour({ main, second, cups, done, onDone }) {
  const fill = cups || main;
  const order = [...IDS].sort((x, y) => fill[x] - fill[y]);
  const [step, setStep] = useState(done ? 5 : 0);

  useEffect(() => {
    if (step >= 5) { onDone?.(); return undefined; }
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 900 : 1900);
    return () => clearTimeout(t);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = (obj, prefix) => Object.fromEntries(IDS.map((id) => [prefix + id, order.indexOf(id) < step ? obj[id] : 0]));
  const tween = useTween({ ...shown(main, 'm'), ...shown(fill, 'c'), ...(second ? shown(second, 's') : {}) });
  const pick = (prefix) => Object.fromEntries(IDS.map((id) => [id, tween[prefix + id] ?? 0]));
  const max = Math.max(70, ...Object.values(main), ...(second ? Object.values(second) : []));
  const just = step > 0 ? LANG[order[step - 1]] : null;

  return (
    <div className="pour">
      <div className="cup-row">
        {LANGS.map((l) => (
          <Cup key={l.id} color={l.color} size={50} label={l.name}
            level={order.indexOf(l.id) < step ? fill[l.id] / 100 : 0} pulse={just?.id === l.id && step < 5} />
        ))}
      </div>
      <Radar values={pick('m')} second={second ? pick('s') : null} labels={pick('c')} max={max} />
      <div className="pour-bar" aria-live="polite">
        <p className="pour-caption">
          {step === 0 && 'Pouring…'}
          {just && step < 5 && <><b style={{ color: just.color }}>{just.full}</b> {Math.round(fill[just.id])}</>}
          {step >= 5 && 'All five poured.'}
        </p>
        {step < 5 && (
          <button className="pour-next" aria-label="Pour the next cup" onClick={() => setStep((s) => Math.min(5, s + 1))}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>
    </div>
  );
}
