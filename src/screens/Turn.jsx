import { useEffect, useState } from 'react';

// One player's private turn. Answers are not labeled with a category.
export default function Turn({ scenario, me, partner, round, total, auto, onDone }) {
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);

  // Demo mode: choose an answer, sometimes a second, then lock it in.
  useEffect(() => {
    if (!auto) return undefined;
    const langs = scenario.options.map((o) => o.lang).sort(() => Math.random() - 0.5);
    const pick = { first: langs[0], second: Math.random() < 0.4 ? langs[1] : null };
    const timers = [
      setTimeout(() => setFirst(pick.first), 1800),
      setTimeout(() => setSecond(pick.second), 2600),
      setTimeout(() => onDone(pick), 3900),
    ];
    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Say plainly whose side the answers are written from.
  let mode = `This one is about what you need from ${partner}`;
  let prompt = `What do you most need from ${partner} here?`;
  let hint = 'Each answer is in your own voice.';
  if (scenario.give) {
    mode = `This one is about what you would do for ${partner}`;
    prompt = `${partner} is the one struggling. What would you do?`;
    hint = 'Each answer is something you could do.';
  } else if (scenario.light) {
    mode = `A lighter one, about what you would love from ${partner}`;
    prompt = `What would you love most from ${partner} here?`;
  }
  if (scenario.prompt) prompt = scenario.prompt;

  function tap(lang) {
    if (lang === first) { setFirst(second); setSecond(null); }
    else if (lang === second) setSecond(null);
    else if (!first) setFirst(lang);
    else setSecond(lang);
  }

  return (
    <main className="screen turn">
      <header className="turn-head">
        <span className="who">{me}</span>
        <span className="count">{round} of {total}</span>
      </header>
      <p className="topic">{scenario.catName}</p>
      <p className="mode">{mode}</p>
      <p className="scenario">{scenario.text}</p>
      <h2 className="prompt">{prompt}</h2>
      <p className="hint">{hint} Tap the closest one. If a second one is also true, tap that too.</p>

      <ul className="options">
        {scenario.options.map((o) => {
          const rank = o.lang === first ? 1 : o.lang === second ? 2 : 0;
          return (
            <li key={o.lang}>
              <button className={`option${rank ? ' chosen' : ''}`} aria-pressed={!!rank} onClick={() => tap(o.lang)}>
                <span className="option-text">{o.text}</span>
                {rank > 0 && <span className="rank">{rank === 1 ? 'Most' : 'Also'}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="sticky">
        <button className="btn primary" disabled={!first} onClick={() => onDone({ first, second })}>
          Lock in my answer
        </button>
      </div>
    </main>
  );
}
