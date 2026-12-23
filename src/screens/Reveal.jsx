import { useEffect, useState } from 'react';
import Cup from '../components/Cup.jsx';
import { LANG } from '../data/languages.js';

// Both answers, side by side, with what each one is asking for and a
// follow-up question. Language names and colors stay hidden until the end.
export default function Reveal({ scenario, names, answers, round, total, isLast, auto, onNext }) {
  const [poured, setPoured] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPoured(true), 600);
    return () => clearTimeout(t);
  }, []);
  // Demo mode: read for a moment, scroll down, then move on.
  useEffect(() => {
    if (!auto) return undefined;
    const timers = [
      setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 3200),
      setTimeout(onNext, 6500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const text = (lang) => scenario.options.find((o) => o.lang === lang).text;

  return (
    <main className="screen reveal">
      <p className="topic">Together now</p>
      <p className="scenario small">{scenario.text}</p>

      {[0, 1].map((i) => {
        const mine = answers[i];
        const l = LANG[mine.first];
        const ask = l.asks[(round + i) % l.asks.length];
        return (
          <section className="reveal-card" key={i}>
            <header className="reveal-head">
              <h2 className="reveal-name">{names[i]}</h2>
              <Cup color="var(--tea)" size={58} level={(poured ? round : round - 1) / total} pulse={poured} label={`${round} of ${total}`} />
            </header>
            <p className="choice-text">“{text(mine.first)}”</p>
            {mine.second && <p className="choice-also">Also: “{text(mine.second)}”</p>}
            <div className="need">
              <p className="need-line">{scenario.give ? `${names[i]}'s instinct is to offer` : `Underneath this, ${names[i]} is asking for`} <b>{l.need}</b>.</p>
              <p className="need-note">{l.meaning}</p>
            </div>
            <p className="ask"><span>{names[1 - i]}, ask {names[i]}:</span> {ask}</p>
          </section>
        );
      })}

      <section className="talk">
        <h3>Talk about it</h3>
        <p>{scenario.talk}</p>
      </section>

      <div className="sticky">
        <button className="btn primary" onClick={onNext}>
          {isLast ? 'Pour our cups' : 'Next situation'}
        </button>
      </div>
    </main>
  );
}
