import { SCENARIOS } from '../data/scenarios/index.js';
import { IDS } from '../data/languages.js';

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pick the situations for one game.
// 1. Unseen situations come first, so nothing repeats until the whole
//    selected pool has been played.
// 2. The game runs from light topics to deep ones.
// 3. Each situation shows four of its five answers. Which one is left out
//    rotates, so the five categories are harder to spot and each is left
//    out equally often.
export function buildDeck(count, cats, seen) {
  const pool = SCENARIOS.filter((s) => cats.includes(s.cat));
  const seenSet = new Set(seen);
  const fresh = shuffle(pool.filter((s) => !seenSet.has(s.id)));
  const old = shuffle(pool.filter((s) => seenSet.has(s.id)));
  const picked = [...fresh, ...old].slice(0, count).sort((x, y) => x.depth - y.depth);
  const dropOrder = shuffle(IDS);
  return picked.map((s, i) => {
    const drop = dropOrder[i % dropOrder.length];
    return { ...s, options: shuffle(s.options.filter((o) => o.lang !== drop)) };
  });
}

const zero = () => Object.fromEntries(IDS.map((k) => [k, 0]));
export const emptyTally = () => ({ n: 0, pts: zero(), off: zero(), giveN: 0, givePts: zero() });

// How the cups fill.
// BASE: every cup starts part full. Research on these five categories finds
// that people rate all of them as meaningful, and that picking one answer
// over another shows a lean, not an absence. So no cup is ever empty.
// ALSO: a second pick counts for most of a first pick.
export const BASE = 30;
export const ALSO = 0.7;

// `off` counts how many times each category was on offer.
export function addAnswer(tally, answer, scenario) {
  const t = { ...tally, pts: { ...tally.pts }, givePts: { ...tally.givePts }, off: { ...(tally.off || zero()) } };
  if (!tally.off) for (const k of IDS) t.off[k] = tally.n; // scores saved by the first version
  t.n += 1;
  for (const o of scenario.options) t.off[o.lang] += 1;
  t.pts[answer.first] += 1;
  if (answer.second) t.pts[answer.second] += ALSO;
  if (scenario.give) {
    t.giveN += 1;
    t.givePts[answer.first] += 1;
    if (answer.second) t.givePts[answer.second] += ALSO;
  }
  return t;
}

// Score out of 100 = BASE + the share of times you reached for this
// category when it was on offer, scaled into the room above BASE.
export function scores(tally) {
  return Object.fromEntries(IDS.map((k) => {
    const offered = tally.off ? tally.off[k] : tally.n;
    const share = offered ? Math.min(1, tally.pts[k] / offered) : 0;
    return [k, Math.round(BASE + (100 - BASE) * share)];
  }));
}
export function ranked(values) {
  return [...IDS].sort((x, y) => values[y] - values[x]);
}
