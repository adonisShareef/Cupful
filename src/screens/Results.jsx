import { useEffect, useState } from 'react';
import Pour from '../components/Pour.jsx';
import Blend, { HEART } from '../components/Blend.jsx';
import Radar from '../components/Radar.jsx';
import { IDS, LANG } from '../data/languages.js';
import { archetypeFor, coupleFor } from '../data/archetypes.js';
import { ranked, scores } from '../lib/game.js';
import { APP_NAME, CREDIT } from '../config.js';

const CHECK = [
  { id: 'yes', label: 'Yes' },
  { id: 'partly', label: 'Partly' },
  { id: 'no', label: 'Not really' },
];
const DISCLAIMER = `${APP_NAME} is a conversation game. It is not therapy, counseling or professional advice, and its scores are not a test result. The research notes are general summaries of published studies and may not apply to you. If your relationship needs more than a game, talk to a qualified professional.`;

// Everything the "Us" tab and the report need, worked out once.
// Nothing here compares the two people or counts matching answers. It only
// records what each person asked for, and builds suggestions from that.
function summarize(names, rounds, session) {
  const sc = session.map(scores);
  const order = sc.map((s) => ranked(s));
  const tops = order.map((o) => LANG[o[0]]);
  const together = Object.fromEntries(IDS.map((id) => [id, Math.round((sc[0][id] + sc[1][id]) / 2)]));
  // The category both of you reach for most: your shared strength.
  const shared = LANG[[...IDS].sort((x, y) => Math.min(sc[0][y], sc[1][y]) - Math.min(sc[0][x], sc[1][x]))[0]];
  const alike = tops[0].id === tops[1].id || (order[0].slice(0, 2).includes(tops[1].id) && order[1].slice(0, 2).includes(tops[0].id));
  // For each person: what their partner asked for most, a line the partner
  // actually chose in this game as the example, and one studied way to give it.
  const reach = [0, 1].map((i) => {
    const j = 1 - i;
    const want = tops[j];
    const said = rounds.find((r) => !r.scenario.give && r.answers[j].first === want.id)
      || rounds.find((r) => r.answers[j].first === want.id);
    const example = said ? said.scenario.options.find((o) => o.lang === want.id).text : null;
    return { want, example, exampleGive: !!said?.scenario.give, practice: want.practices[tops[0].id === tops[1].id ? i : 0] };
  });
  const topics = [...new Set(rounds.map((r) => r.scenario.catName))];
  // The two of you as one: named from how your two top needs combine.
  const couple = coupleFor(tops[0].id, tops[1].id, names[0], names[1]);
  return { sc, order, tops, together, shared, alike, reach, topics, couple, total: rounds.length };
}

// What to say back after the honest check-in. The game only sees what each
// person asks for, never what the other one does, so these are prompts for
// a conversation and never a verdict.
function checkinNote(answer, me, partner, sum, i) {
  const mine = sum.tops[i].full.toLowerCase();
  const theirs = sum.tops[1 - i].full.toLowerCase();
  if (answer === 'yes' && sum.alike) return `Good. You two reach for many of the same things, which makes this easier. ${me}, tell ${partner} one recent thing they did that landed.`;
  if (answer === 'yes') return `Good. You fill up in different ways and ${me} still feels filled, which usually means ${partner} has learned ${me}'s way. ${me}, name one thing ${partner} does that shows it.`;
  if (answer === 'partly') return `Partly is a common honest answer. ${me} fills up fastest on ${mine}. ${partner}, the ideas above and the list below are where a little goes furthest.`;
  if (!sum.alike) return `Thank you for saying so. ${me} fills up on ${mine} and ${partner} on ${theirs}, so ${partner} may be giving love the way ${partner} would want to get it. That is a translation gap, not a shortage of love, and it is the easiest kind to close.`;
  return `Thank you for saying so. You both reach for similar things, so this is probably about how often, or about effort that goes unseen. ${me}, what have you stopped asking for? ${partner}, what do you do that you think goes unnoticed?`;
}

export default function Results({ names, session, lifetime, rounds, checkin, promise, auto, onUpdate, onAgain, onHome, onAbout }) {
  const [tab, setTab] = useState(0); // 0, 1 = a player; 2 = the two of you
  const [view, setView] = useState('main');
  const [poured, setPoured] = useState([false, false, false]);
  const hasHistory = [0, 1].some((i) => lifetime[i].n > session[i].n);
  const [allTime, setAllTime] = useState(false);
  const tallies = allTime ? lifetime : session;
  const sum = summarize(names, rounds, session);
  const setAt = (key, cur, i, v) => onUpdate({ [key]: cur.map((x, k) => (k === i ? v : x)) });
  const markPoured = (i) => setPoured((p) => (p[i] ? p : p.map((x, k) => (k === i ? true : x))));
  const goTab = (i) => { setTab(i); window.scrollTo(0, 0); };

  // Demo mode: after each pour, move to the next tab. On "Us", fill in the
  // check-in and the weekly picks, then stop so you can look around.
  useEffect(() => {
    if (!auto || !poured[tab]) return undefined;
    if (tab < 2) {
      const t = setTimeout(() => goTab(tab + 1), 4500);
      return () => clearTimeout(t);
    }
    if (checkin[0]) return undefined;
    const t = setTimeout(() => onUpdate({
      checkin: ['partly', 'yes'],
      promise: [sum.reach[0].practice.action, sum.reach[1].practice.action],
    }), 6500);
    return () => clearTimeout(t);
  }, [auto, poured, tab]); // eslint-disable-line react-hooks/exhaustive-deps

  if (view === 'report') {
    return <Report names={names} sum={sum} checkin={checkin} promise={promise} onBack={() => { setView('main'); window.scrollTo(0, 0); }} />;
  }

  return (
    <main className="screen results">
      <nav className="tabs" role="tablist">
        {[names[0], names[1], 'Us'].map((n, i) => (
          <button key={i} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => goTab(i)}>{n}</button>
        ))}
      </nav>

      {tab < 2 ? (
        <Person key={`${tab}-${allTime}`} name={names[tab]} partner={names[1 - tab]} tally={tallies[tab]} lifetime={lifetime[tab]}
          topics={sum.topics} done={poured[tab] || allTime} onDone={() => markPoured(tab)} />
      ) : (
        <Us names={names} sum={sum} checkin={checkin} promise={promise} done={poured[2]} onDone={() => markPoured(2)}
          onCheck={(i, v) => setAt('checkin', checkin, i, v)} onPromise={(i, v) => setAt('promise', promise, i, v)} />
      )}

      {tab < 2 && hasHistory && poured[tab] && (
        <div className="segmented two" role="radiogroup" aria-label="Which games to count">
          <button role="radio" aria-checked={!allTime} className={!allTime ? 'on' : ''} onClick={() => setAllTime(false)}><strong>This game</strong></button>
          <button role="radio" aria-checked={allTime} className={allTime ? 'on' : ''} onClick={() => setAllTime(true)}><strong>Every game</strong></button>
        </div>
      )}

      <div className="spacer" />
      {tab < 2
        ? <button className="btn primary" onClick={() => goTab(tab + 1)}>{tab === 0 ? `Next: ${names[1]}` : 'Next: the two of us'}</button>
        : <button className="btn primary" onClick={() => { setView('report'); window.scrollTo(0, 0); }}>Open our report</button>}
      <button className="btn outline" onClick={onAgain}>Play again with new situations</button>
      <button className="btn quiet" onClick={onAbout}>How {APP_NAME} works</button>
      <button className="btn quiet" onClick={onHome}>Back to start</button>
    </main>
  );
}

function Bars({ sc, order }) {
  return (
    <ul className="bars">
      {order.map((id) => (
        <li key={id} style={{ '--c': LANG[id].color }}>
          <span className="bar-name">{LANG[id].full}</span>
          <span className="bar-num">{sc[id]}<small>/100</small></span>
          <span className="bar-track"><span className="bar-fill" style={{ width: `${sc[id]}%` }} /></span>
        </li>
      ))}
    </ul>
  );
}

function Person({ name, partner, tally, lifetime, topics, done, onDone }) {
  const sc = scores(tally);
  const order = ranked(sc);
  const arch = archetypeFor(order[0], order[1]);
  const top = LANG[order[0]];
  const giveTop = lifetime.giveN >= 2 ? ranked(lifetime.givePts)[0] : null;
  const [shown, setShown] = useState(done);
  const [replay, setReplay] = useState(0);

  return (
    <section>
      <div className="panel">
        <h3>{name}'s cups</h3>
        <Pour key={replay} main={sc} done={done && replay === 0} onDone={() => { setShown(true); onDone(); }} />
        {shown && <button className="link center" onClick={() => setReplay((r) => r + 1)}>Replay the pour</button>}
      </div>

      {shown && (
        <div className="after-pour">
          <div className="panel">
            <h3>{name} is</h3>
            <h1 className="display arch">{arch.title}</h1>
            <p className="lede">{name} {arch.line}</p>
          </div>

          <div className="panel">
            <h3>{name}'s scores</h3>
            <Bars sc={sc} order={order} />
            <p className="fine">
              Every cup starts at 30, because most people want all five. It rises each time {name} reached for that kind of answer.
              A lower cup was not the first reach in these situations. It does not mean it doesn't matter to {name}.
            </p>
            <p className="fine">Topics in this game: {topics.join(', ')}. Every situation offered four of the five kinds of answer, so no cup was left out because of the topics you chose.</p>
          </div>

          <div className="panel" style={{ '--c': top.color }}>
            <h3>To fill {name}'s cup</h3>
            <ul className="tips">{top.tips.map((t) => <li key={t}>{t}</li>)}</ul>
            {giveTop && giveTop !== order[0] && (
              <p className="insight">
                {name} asks for <b style={{ color: top.color }}>{top.full.toLowerCase()}</b> and tends to offer{' '}
                <b style={{ color: LANG[giveTop].color }}>{LANG[giveTop].full.toLowerCase()}</b>. Good for {partner} to know.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Reach({ names, sum, i }) {
  const r = sum.reach[i];
  const j = 1 - i;
  return (
    <div className="reach" style={{ '--c': r.want.color }}>
      <h4>{names[i]}, for {names[j]}</h4>
      <p>{names[j]} is asking for <b>{r.want.need}</b>. {r.want.meaning}</p>
      {r.example && (
        <p className="reach-quote">
          {r.exampleGive ? `In this game ${names[j]} chose to give it this way:` : `In this game ${names[j]} put it this way:`} “{r.example}”
        </p>
      )}
      <p className="reach-try"><b>Try this:</b> {r.practice.action}</p>
      <p><b>Why it helps:</b> {r.practice.finding}</p>
      <p className="reach-src">Source: {r.practice.source}. All sources are under "See the research".</p>
    </div>
  );
}

function Together({ names, sum, still }) {
  const { couple, tops } = sum;
  return (
    <div className="panel panel-center">
      <h3>Together you are</h3>
      <Blend a={{ name: names[0], color: tops[0].color }} b={{ name: names[1], color: tops[1].color }} still={still} />
      <h2 className="display arch" style={{ color: HEART }}>{couple.title}</h2>
      <p className="lede">{couple.line}</p>
    </div>
  );
}

function Us({ names, sum, checkin, promise, done, onDone, onCheck, onPromise }) {
  const { sc, order, tops, together, shared, couple } = sum;
  const [shown, setShown] = useState(done);
  const [replay, setReplay] = useState(0);

  return (
    <section>
      <div className="panel">
        <h3>What fills you both</h3>
        <Pour key={replay} main={sc[0]} second={sc[1]} cups={together} done={done && replay === 0} onDone={() => { setShown(true); onDone(); }} />
        <p className="fine center">Filled shape: {names[0]}. Outline: {names[1]}. Cups: the two of you together.</p>
        {shown && <button className="link center" onClick={() => setReplay((r) => r + 1)}>Replay the pour</button>}
      </div>

      {shown && (
        <div className="after-pour">
          <Together key={replay} names={names} sum={sum} />

          <div className="panel">
            <h3>What you do well</h3>
            <p>{couple.well}</p>
            <p>
              Your shared strength is <b style={{ color: shared.color }}>{shared.full.toLowerCase()}</b>. You both reach for it,
              so it is the easiest way for the two of you to connect.
            </p>
          </div>

          <div className="panel">
            <h3>How you keep growing</h3>
            <p>{couple.grow}</p>
          </div>

          <div className="panel">
            <h3>What each of you is asking for</h3>
            <div className="pair">
              {[0, 1].map((i) => (
                <div key={i} style={{ '--c': tops[i].color }}>
                  <p className="topic">{names[i]}</p>
                  <p className="pair-top">{tops[i].full}</p>
                  <p className="fine">then {LANG[order[i][1]].full.toLowerCase()}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <h3>How to pour for each other</h3>
            <Reach names={names} sum={sum} i={0} />
            <Reach names={names} sum={sum} i={1} />
          </div>

          <div className="panel">
            <h3>An honest check-in</h3>
            {[0, 1].map((i) => (
              <div className="checkin" key={i}>
                <h4>{names[i]}, lately, does {names[1 - i]} fill your cup?</h4>
                <div className="segmented" role="radiogroup" aria-label={`${names[i]}'s answer`}>
                  {CHECK.map((c) => (
                    <button key={c.id} role="radio" aria-checked={checkin[i] === c.id} className={checkin[i] === c.id ? 'on' : ''} onClick={() => onCheck(i, c.id)}>
                      <strong>{c.label}</strong>
                    </button>
                  ))}
                </div>
                {checkin[i] && <p className="checkin-note">{checkinNote(checkin[i], names[i], names[1 - i], sum, i)}</p>}
              </div>
            ))}
          </div>

          <div className="panel">
            <h3>One thing each, this week</h3>
            {[0, 1].map((i) => (
              <div className="promise" key={i}>
                <p><b>{names[i]}</b>, pick one to do for {names[1 - i]}:</p>
                {[sum.reach[i].practice.action, ...tops[1 - i].tips.slice(0, 2)].map((t) => (
                  <button key={t} className={`option${promise[i] === t ? ' chosen' : ''}`} aria-pressed={promise[i] === t} onClick={() => onPromise(i, promise[i] === t ? null : t)}>
                    <span className="option-text">{t}</span>
                    {promise[i] === t && <span className="rank">This one</span>}
                  </button>
                ))}
              </div>
            ))}
            <p className="fine">Come back in a week. {APP_NAME} will show what you each picked so you can tick it off, and deal you new situations.</p>
          </div>

          <p className="closing">You don't have to fill up the same way. You only have to know how the other one does, and pour a little of that on purpose.</p>
          <p className="fine">{DISCLAIMER}</p>
        </div>
      )}
    </section>
  );
}

function Report({ names, sum, checkin, promise, onBack }) {
  const fmt = (d) => d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const [dates] = useState(() => {
    const now = new Date();
    return { today: fmt(now), next: fmt(new Date(now.getTime() + 7 * 864e5)) };
  });
  const label = (id) => CHECK.find((c) => c.id === id)?.label;
  return (
    <main className="screen report">
      <header className="report-head">
        <p className="topic">{APP_NAME} report</p>
        <h1 className="display">{names[0]} and {names[1]}</h1>
        <p className="lede">{dates.today}. {sum.total} situations: {sum.topics.join(', ')}.</p>
      </header>

      <div className="report-grid">
        {[0, 1].map((i) => {
          const o = sum.order[i];
          const arch = archetypeFor(o[0], o[1]);
          return (
            <section className="panel" key={i}>
              <h3>{names[i]}</h3>
              <h2>{arch.title}</h2>
              <p>{names[i]} {arch.line}</p>
              <Radar values={sum.sc[i]} />
              <Bars sc={sum.sc[i]} order={o} />
            </section>
          );
        })}
      </div>

      <div className="report-grid">
        <section className="panel panel-center">
          <h3>Together we are</h3>
          <Blend a={{ name: names[0], color: sum.tops[0].color }} b={{ name: names[1], color: sum.tops[1].color }} still />
          <h2 style={{ color: HEART }}>{sum.couple.title}</h2>
          <p>{sum.couple.line}</p>
        </section>
        <section className="panel">
          <h3>What fills us both</h3>
          <Radar values={sum.sc[0]} second={sum.sc[1]} labels={sum.together} />
          <p className="fine center">Filled: {names[0]}. Outline: {names[1]}. Numbers: together.</p>
        </section>
      </div>

      <div className="report-grid">
        <section className="panel">
          <h3>What we do well</h3>
          <p>{sum.couple.well}</p>
          <p>Our shared strength is <b>{sum.shared.full.toLowerCase()}</b>. We both reach for it.</p>
        </section>
        <section className="panel">
          <h3>How we keep growing</h3>
          <p>{sum.couple.grow}</p>
        </section>
      </div>

      <div className="report-grid">
        {[0, 1].map((i) => {
          const r = sum.reach[i];
          return (
            <section className="panel" key={i}>
              <h3>{names[i]}, for {names[1 - i]}</h3>
              <p>{names[1 - i]} is asking for <b>{r.want.need}</b>.{r.example && <> In the game: “{r.example}”</>}</p>
              <div className="kv"><b>Try this</b><span>{r.practice.action}</span></div>
              <div className="kv"><b>Why it helps</b><span>{r.practice.finding} (Source: {r.practice.source})</span></div>
            </section>
          );
        })}
      </div>

      <div className="report-grid">
        <section className="panel">
          <h3>Our check-in</h3>
          {[0, 1].map((i) => (
            <p key={i}>{names[i]}, asked "does {names[1 - i]} fill your cup lately?": <b>{checkin[i] ? label(checkin[i]) : 'not answered'}</b></p>
          ))}
        </section>
        <section className="panel">
          <h3>This week</h3>
          {[0, 1].map((i) => <p key={i}><b>{names[i]} will:</b> {promise[i] || '______________________________'}</p>)}
          <p>We'll check back on <b>{dates.next}</b>.</p>
        </section>
      </div>

      <section className="panel">
        <h3>Notes</h3>
        <div className="rule" /><div className="rule" />
      </section>

      <p className="fine">{DISCLAIMER} Full references are listed in the game under "See the research".</p>
      <footer className="credit">{APP_NAME}. {CREDIT}.</footer>

      <button className="btn primary no-print" onClick={() => { try { window.print(); } catch { /* preview frames block printing */ } }}>Print or save as PDF</button>
      <p className="fine center no-print">If nothing happens, use your browser's own Print or Share menu.</p>
      <button className="btn quiet no-print" onClick={onBack}>Back to results</button>
    </main>
  );
}
