import { RESEARCH } from '../data/research.js';
import { APP_NAME } from '../config.js';

export default function Research({ onBack }) {
  const count = new Set(RESEARCH.flatMap((r) => r.sources.map((s) => s.cite))).size;
  return (
    <main className="screen about">
      <button className="back" onClick={onBack}>Back</button>
      <h2 className="title">The research behind {APP_NAME}</h2>
      <p className="lede">The situations and answers were written for this game. They are based on behaviors described in published relationship research.</p>
      <p>This is secondary research: {count} published studies, reviews and reports were read and summarized. No new study was run for {APP_NAME}, and the game itself has not been scientifically tested. Each section below says what several sources agree on, then lists them.</p>
      {RESEARCH.map((r) => (
        <section className="research" key={r.theme}>
          <h3>{r.theme}</h3>
          <p>{r.summary}</p>
          <ul>
            {r.sources.map((s) => (
              <li key={s.cite}>{s.cite}{s.url && <> <a href={s.url} target="_blank" rel="noreferrer">Read</a></>}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="fine">Summaries are short and general. They describe what researchers found in the people they studied, which may not match your situation.</p>
    </main>
  );
}
