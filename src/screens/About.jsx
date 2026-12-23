import { LANGS } from '../data/languages.js';
import { APP_NAME } from '../config.js';

export default function About({ onBack, onResearch }) {
  return (
    <main className="screen about">
      <button className="back" onClick={onBack}>Back</button>
      <h2 className="title">How {APP_NAME} works</h2>

      <h3 className="label">The idea</h3>
      <p>People feel loved in different ways. {APP_NAME} sorts those ways into five, and shows each of you which ones you reach for.</p>
      <ul className="recap">
        {LANGS.map((l) => (
          <li key={l.id} style={{ '--c': l.color }}>
            <p><span className="swatch" /><b>{l.full}</b>: wanting {l.need}.</p>
          </li>
        ))}
      </ul>

      <h3 className="label">What happens in a game</h3>
      <ol className="steps">
        <li>You both read the same situation.</li>
        <li>Each of you, in private, taps the answer that is closest to the truth. You can add a second.</li>
        <li>Both answers appear side by side, with what each of you is asking for and a question to talk about.</li>
        <li>After the last one, your five cups are poured and you get your scores.</li>
      </ol>

      <h3 className="label">How an answer becomes a score</h3>
      <p>Every situation has five answers written for it, one for each of the five ways. You see four of them, mixed up and unlabeled, so you answer as yourself and not for a result.</p>
      <ul className="recap">
        <li>
          <p className="recap-q">Example: "You grew up as the responsible one. You're exhausted, and part of you believes resting means failing someone."</p>
          <p>"I need a day that's fenced off, where nothing can get to me" counts toward <b>undivided time</b>.</p>
          <p>"I'll only rest if I can see that my list is truly being handled" counts toward <b>practical help</b>.</p>
        </li>
      </ul>
      <p>Every cup starts at 30 out of 100, because studies find that most people want all five. Your first pick adds a full point to its cup and a second pick adds 0.7. The cup rises by the share of times you reached for it when it was on offer. A cup at 100 means you chose it every time you could. A cup at 30 means it was not your first reach in these situations. It does not mean it doesn't matter to you.</p>

      <h3 className="label">Where it comes from</h3>
      <p>The situations and answers were written for this game. They are based on behaviors described in published relationship research, and the suggestions at the end each rest on more than one study. This is secondary research: existing studies were read and summarized, and the game itself has not been scientifically tested.</p>
      <button className="btn outline" onClick={onResearch}>See the research</button>

      <h3 className="label">What is saved</h3>
      <p>Profiles, scores, your last game and what you each picked to do are saved in this browser on this device, so you can refresh or come back next week. Nothing is sent anywhere. Clearing your browser data erases it.</p>

      <h3 className="label">Please read</h3>
      <p className="fine">{APP_NAME} is a conversation game for entertainment and reflection. It is not therapy, counseling, or medical or professional advice, and its scores are not a validated test. Research notes are short general summaries of published studies. They describe what researchers found in the people they studied and may not apply to you. Nobody behind {APP_NAME} is responsible for decisions you make based on it. If you are struggling or feel unsafe in a relationship, please contact a qualified professional or a local support service.</p>
    </main>
  );
}
