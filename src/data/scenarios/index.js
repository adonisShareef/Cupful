// One JSON file per topic. To add a situation, add an object to a file.
// To retire one, set "status": "retired". It stops being dealt, and its id
// stays reserved so saved history (and any future database) still lines up.
import roots from './roots.json';
import conflict from './conflict.json';
import stress from './stress.json';
import money from './money.json';
import home from './home.json';
import family from './family.json';
import trust from './trust.json';
import future from './future.json';
import closeness from './closeness.json';
import joy from './joy.json';
import play from './play.json';

// depth: 1 = light, 3 = most exposing. Games run from light to deep.
// light: true changes the question to "what would you love from...".
export const CATEGORIES = [
  { id: 'play', name: 'Just for fun', depth: 1, light: true, rows: play },
  { id: 'joy', name: 'Good days', depth: 1, light: true, rows: joy },
  { id: 'home', name: 'Home and load', depth: 1, rows: home },
  { id: 'money', name: 'Money', depth: 2, rows: money },
  { id: 'family', name: 'Family and friends', depth: 2, rows: family },
  { id: 'stress', name: 'Hard days', depth: 2, rows: stress },
  { id: 'closeness', name: 'Closeness', depth: 2, rows: closeness },
  { id: 'future', name: 'The future', depth: 2, rows: future },
  { id: 'conflict', name: 'Fights and repair', depth: 3, rows: conflict },
  { id: 'trust', name: 'Trust', depth: 3, rows: trust },
  { id: 'roots', name: 'Where we come from', depth: 3, rows: roots },
];

const KEY = { words: 'w', time: 't', acts: 'a', gifts: 'g', touch: 'p' };

export const SCENARIOS = CATEGORIES.flatMap((c) =>
  c.rows
    .filter((s) => s.status !== 'retired')
    .map((s) => ({
      id: s.id, cat: c.id, catName: c.name, depth: c.depth, light: !!c.light, prompt: s.prompt || null,
      text: s.text, talk: s.talk, give: !!s.give,
      options: Object.entries(s.options).map(([k, text]) => ({ lang: KEY[k], text })),
    })),
);
