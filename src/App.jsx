import { useEffect, useState } from 'react';
import Home from './screens/Home.jsx';
import Setup from './screens/Setup.jsx';
import Turn from './screens/Turn.jsx';
import Reveal from './screens/Reveal.jsx';
import Results from './screens/Results.jsx';
import About from './screens/About.jsx';
import Research from './screens/Research.jsx';
import ConfirmButton from './components/ConfirmButton.jsx';
import Cup from './components/Cup.jsx';
import { addAnswer, buildDeck, emptyTally, scores } from './lib/game.js';
import { CATEGORIES } from './data/scenarios/index.js';
import { clearAll, clearSession, keyFor, load, loadSession, save, saveSession } from './lib/storage.js';

// The "Watch a demo game" button. It shows while developing (npm run dev)
// and in builds made with VITE_DEMO=1. A normal build, such as the GitHub
// Pages one, leaves it out.
const DEMO_ENABLED = import.meta.env.DEV || import.meta.env.VITE_DEMO === '1';
const DEMO_CAPTION = {
  handoff: 'The phone is passed. Who goes first alternates each round.',
  turn: 'One player answers in private. The other never sees this screen.',
  reveal: 'Both answers appear together, with what each person is asking for.',
  results: 'The cups pour one at a time, then the two of you together.',
};

export default function App() {
  const [store, setStore] = useState(load);
  // A game in progress survives a refresh: it is restored from this device.
  const [saved] = useState(loadSession);
  const [screen, setScreen] = useState(saved?.game ? saved.screen : 'home');
  const [game, setGame] = useState(saved?.game || null);
  const [aboutFrom, setAboutFrom] = useState('home');
  const [researchFrom, setResearchFrom] = useState('home');

  useEffect(() => {
    if (game && !game.demo && ['handoff', 'turn', 'reveal', 'results'].includes(screen)) saveSession({ screen: screen === 'turn' ? 'handoff' : screen, game });
  }, [screen, game]);

  function go(next) {
    setScreen(next);
    window.scrollTo(0, 0);
  }
  const openAbout = (from) => { setAboutFrom(from); go('about'); };
  function commit(next) { setStore(next); save(next); }
  function leave() { clearSession(); setGame(null); go('home'); }

  // Demo: a short game that plays itself. Nothing from it is saved.
  function beginDemo() {
    const deck = buildDeck(5, CATEGORIES.map((c) => c.id), []);
    setGame({
      id: Date.now(), demo: true, names: ['Alex', 'Sam'], deck, idx: 0, turn: 0, pending: {}, rounds: [],
      session: [emptyTally(), emptyTally()], checkin: [null, null], promise: [null, null],
    });
    go('handoff');
  }
  useEffect(() => {
    if (!game?.demo || screen !== 'handoff') return undefined;
    const t = setTimeout(() => go('turn'), 1600);
    return () => clearTimeout(t);
  }, [game, screen]);

  function begin({ names, count, cats }) {
    const deck = buildDeck(count, cats, store.seen);
    // Profiles: remember everyone who has played on this device.
    const profiles = [...store.profiles];
    for (const n of names) if (!profiles.some((p) => keyFor(p) === keyFor(n))) profiles.push(n);
    commit({ ...store, names, profiles });
    setGame({
      id: Date.now(), names, deck, idx: 0, turn: 0, pending: {}, rounds: [],
      session: [emptyTally(), emptyTally()], checkin: [null, null], promise: [null, null],
    });
    go('handoff');
  }

  // Who answers first alternates each round.
  const order = game ? (game.idx % 2 === 0 ? [0, 1] : [1, 0]) : [0, 1];
  const player = order[game?.turn ?? 0];
  const scenario = game?.deck[game.idx];

  function finishTurn(answer) {
    const pending = { ...game.pending, [player]: answer };
    if (game.turn === 0) {
      setGame({ ...game, pending, turn: 1 });
      go('handoff');
      return;
    }
    const session = [0, 1].map((i) => addAnswer(game.session[i], pending[i], scenario));
    setGame({ ...game, pending: {}, session, rounds: [...game.rounds, { scenario, answers: pending }] });

    if (game.demo) { go('reveal'); return; }
    // Save after every round so nothing is lost if the tab closes.
    const players = { ...store.players };
    game.names.forEach((n, i) => {
      players[keyFor(n)] = addAnswer(players[keyFor(n)] || emptyTally(), pending[i], scenario);
    });
    // Per-situation counts: how often it has been played and what was picked.
    const c = { played: 0, w: 0, t: 0, a: 0, g: 0, p: 0, ...(store.counts[scenario.id] || {}) };
    c.played += 1; c[pending[0].first] += 1; c[pending[1].first] += 1;
    commit({ ...store, players, counts: { ...store.counts, [scenario.id]: c }, seen: [...new Set([...store.seen, scenario.id])] });
    go('reveal');
  }

  // One line per finished game, so next week's visit can pick up from it.
  function record(g) {
    if (g.demo) return;
    const entry = {
      id: g.id, date: new Date(g.id).toISOString(), names: g.names,
      topics: [...new Set(g.rounds.map((r) => r.scenario.cat))],
      scores: g.session.map(scores), checkin: g.checkin, promise: g.promise,
      done: store.history.find((h) => h.id === g.id)?.done || [false, false],
    };
    commit({ ...store, history: [...store.history.filter((h) => h.id !== g.id), entry] });
  }

  // Tick off last week's pick from the home screen.
  function toggleDone(i) {
    const history = [...store.history];
    const last = { ...history[history.length - 1] };
    const done = [...(last.done || [false, false])];
    done[i] = !done[i];
    history[history.length - 1] = { ...last, done };
    commit({ ...store, history });
  }

  function nextRound() {
    if (game.idx + 1 >= game.deck.length) { record(game); go('results'); return; }
    setGame({ ...game, idx: game.idx + 1, turn: 0 });
    go('handoff');
  }

  function updateResults(patch) {
    const g = { ...game, ...patch };
    setGame(g);
    record(g);
  }

  const render = () => {
  if (screen === 'research') return <Research onBack={() => go(researchFrom)} />;
  if (screen === 'about') return <About onBack={() => go(aboutFrom)} onResearch={() => { setResearchFrom('about'); go('research'); }} />;
  if (screen === 'home' || !game && screen !== 'setup') {
    return (
      <Home store={store} onStart={() => go('setup')} onDemo={DEMO_ENABLED ? beginDemo : null} onAbout={() => openAbout('home')}
        onResearch={() => { setResearchFrom('home'); go('research'); }} onDone={toggleDone}
        onReset={() => { clearAll(); clearSession(); setStore(load()); }} />
    );
  }
  if (screen === 'setup') {
    return <Setup names={store.names} profiles={store.profiles} onBack={() => go('home')} onBegin={begin} />;
  }
  if (screen === 'handoff') {
    return (
      <main className="screen handoff">
        <div className="handoff-cup"><Cup color="var(--tea)" size={92} level={game.session[player].n / game.deck.length} /></div>
        <p className="topic">Situation {game.idx + 1} of {game.deck.length}</p>
        <h1 className="display">Pass the phone to {game.names[player]}</h1>
        <p className="lede">{game.names[1 - player]}, no peeking. Your cups fill a little with every answer.</p>
        <div className="spacer" />
        <button className="btn primary" onClick={() => go('turn')}>I'm {game.names[player]}</button>
        <ConfirmButton label="End game" confirmLabel="Tap again to end. Finished rounds are saved." onConfirm={leave} />
      </main>
    );
  }
  if (screen === 'turn') {
    return (
      <Turn key={`${game.idx}-${player}`} scenario={scenario} me={game.names[player]} partner={game.names[1 - player]}
        round={game.idx + 1} total={game.deck.length} auto={!!game.demo} onDone={finishTurn} />
    );
  }
  if (screen === 'reveal') {
    const last = game.rounds[game.rounds.length - 1];
    return (
      <Reveal key={game.idx} scenario={last.scenario} names={game.names} answers={last.answers}
        round={game.idx + 1} total={game.deck.length}
        isLast={game.idx + 1 >= game.deck.length} auto={!!game.demo} onNext={nextRound} />
    );
  }
  const lifetime = game.names.map((n) => store.players[keyFor(n)] || emptyTally());
  return (
    <Results names={game.names} session={game.session} lifetime={lifetime} rounds={game.rounds}
      checkin={game.checkin} promise={game.promise} auto={!!game.demo} onUpdate={updateResults}
      onAgain={() => { clearSession(); go('setup'); }} onHome={leave} onAbout={() => openAbout('results')} />
  );
  };

  return (
    <>
      {game?.demo && DEMO_CAPTION[screen] && (
        <div className="demo-bar no-print">
          <p><b>Demo.</b> {DEMO_CAPTION[screen]}</p>
          <button onClick={leave}>Stop</button>
        </div>
      )}
      {render()}
    </>
  );
}
