import { useEffect, useState } from 'react';
import Cup from '../components/Cup.jsx';
import ConfirmButton from '../components/ConfirmButton.jsx';
import { LANGS } from '../data/languages.js';
import { APP_NAME, CREDIT, TAGLINE } from '../config.js';
import { SCENARIOS } from '../data/scenarios/index.js';

export default function Home({ store, onStart, onDemo, onAbout, onResearch, onDone, onReset }) {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 250);
    return () => clearTimeout(t);
  }, []);
  const levels = [0.55, 0.9, 0.4, 0.7, 0.8];
  const unseen = SCENARIOS.length - store.seen.filter((id) => SCENARIOS.some((s) => s.id === id)).length;
  const played = Object.keys(store.players).length > 0;
  const last = store.history[store.history.length - 1];
  const lastDate = last && new Date(last.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric' });

  return (
    <main className="screen home">
      <div className="home-cups" aria-hidden="true">
        {LANGS.map((l, i) => (
          <Cup key={l.id} color={l.color} level={filled ? levels[i] : 0} size={52} />
        ))}
      </div>
      <h1 className="display">{APP_NAME}</h1>
      <p className="lede">{TAGLINE}</p>

      {last && last.promise.some(Boolean) && (
        <div className="talk lasttime">
          <h3>Last time, {lastDate}</h3>
          {last.names.map((n, i) => last.promise[i] && (
            <div className="done-row" key={n}>
              <p><b>{n}</b> picked: {last.promise[i]}</p>
              <button className={last.done?.[i] ? 'chip on' : 'chip'} aria-pressed={!!last.done?.[i]} onClick={() => onDone(i)}>
                {last.done?.[i] ? 'Done' : 'Mark as done'}
              </button>
            </div>
          ))}
          <p className="fine">{last.promise.every((p, i) => !p || last.done?.[i]) ? 'Both done. Ready for a new one?' : 'Tick it off when you have done it.'}</p>
        </div>
      )}

      <ol className="steps">
        <li>You both read a situation. Some are tender, some are hard.</li>
        <li>Each of you privately picks what you would need from the other.</li>
        <li>You see both answers, talk, and at the end your cups are poured.</li>
      </ol>

      <p className="fine">The situations were written for this game, based on behaviors described in published relationship research. <button className="link" onClick={onResearch}>See the research</button></p>

      <div className="spacer" />
      <p className="fine">
        {played
          ? `${unseen} of ${SCENARIOS.length} situations you haven't seen yet.`
          : `${SCENARIOS.length} situations. One phone, passed back and forth.`}
      </p>
      <button className="btn primary" onClick={onStart}>Start a game</button>
      {onDemo && <button className="btn outline" onClick={onDemo}>Watch a demo game (testing only)</button>}
      <button className="btn quiet" onClick={onAbout}>How {APP_NAME} works</button>
      {played && (
        <ConfirmButton label="Erase saved profiles and scores" confirmLabel="Tap again to erase everything" onConfirm={onReset} />
      )}
      <footer className="credit">{CREDIT}</footer>
    </main>
  );
}
