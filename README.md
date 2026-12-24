# Cupful

A pass-the-phone game for two. Each round shows a situation. Each player privately picks the answer closest to the truth for them. Then both answers are shown side by side, with what each person is asking for and a question to talk about. At the end the cups are poured: each player gets a score out of 100 for five ways of feeling loved, an archetype, and a comparison with their partner. A closing check-in and a printable report wrap it up.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). To try it on your phone while it runs, use `npm run dev -- --host` and open the "Network" address on the same Wi-Fi.

## The demo button (testing only)

While you run `npm run dev`, the home screen has a "Watch a demo game" button. It plays a five-situation game by itself with two made-up players, Alex and Sam: it passes the phone, picks answers, shows each reveal, pours the cups for each player and for the two of them, and fills in the check-in. A strip at the top says what is happening and has a Stop button. Nothing from a demo is saved.

The button is left out of normal builds, so `npm run build` and the GitHub Pages workflow never include it. To get it in a built copy for testing, build with `VITE_DEMO=1 npm run build` (on Windows PowerShell: `$env:VITE_DEMO=1; npm run build`).

## How a game runs
1. Two names (or saved profiles), a length (5, 8 or 12 situations) and topics.
2. Situations are dealt from light topics to deep ones.
3. Each situation says plainly whose side it is about. Most ask "what do you most need from your partner here?" and the answers are in your own voice. Light topics ask "what would you love most from your partner here?" A few ask "your partner is struggling, what would you do?" and the answers are things you could do.
4. Player one picks the closest answer, plus an optional second. The phone is passed and player two does the same. Who goes first alternates.
5. The reveal shows both answers, says in plain words what each person is asking for with a sentence on what that means, and gives the partner one follow-up question. Then a talk-about-it question. No research is quoted here.
6. Results for each player: the five cups pour one at a time, lowest first, and the star grows a point with each cup. It runs by itself the first time a tab is opened, an arrow pours the next cup at once, and "Replay the pour" runs it again. Then the archetype, scores and tips appear.
7. "Us": the same pour for the two of you together, with both shapes on one star. Then each person's cup pours into one shared cup, the full cup turns into a heart, and you get an archetype for the relationship. Below that, in separate panels: what you do well, how you keep growing, what each of you is asking for, one research-backed way for each of you to pour for the other (with a line your partner chose in the game as the example), an honest check-in, and one thing each to do this week.
8. Report: the same content grouped into panels, two columns on a wide screen or in print, with all three charts, the couple archetype, the suggestions, the check-in answers, the two promises and a check-back date a week out.

The five category names and colors do not appear until the results screen.

### The archetype for the two of you

Each person gets one of ten personal archetypes from their own top two categories. The couple gets a different one, from a separate set of fifteen, based on how the two partners' top needs combine: five for couples who share a top need (for example "The Builders") and ten for couples whose top needs differ (for example "The Promise Keepers"). Each comes with what that pairing does well and how to keep growing, written with both names filled in. They live in `src/data/archetypes.js`.

Published couple typologies exist, the best known being Gottman's five types (conflict-avoiding, validating, volatile, hostile and hostile-detached, from observation of how couples argue; Gottman, 1993, and the Gottman Institute). Those classify couples by conflict style, which this game does not measure, so they are not used to label anyone here. What is borrowed is the main finding: there is more than one kind of happy couple, and each kind has its own strengths and its own risks. That is why every couple archetype has a "do well" and a "keep growing" and none is better than another. The names and descriptions are this game's own and are not a validated typology.

### What the "Us" page never does

It does not count how often you answered the same, list where you differed, or name a gap. The game is for understanding, and two people who fill up differently are not doing anything wrong. It only states what each person asked for and suggests how the other can give it.

### How the suggestions are built, with no AI

Everything is written in advance and assembled by simple rules:

1. Find what each person reached for most (their top category).
2. Look up that category's practice in `src/data/languages.js`: one concrete thing to try, why it helps, and the source. The card leads with "Try this", then "Why it helps", then a small source line.
3. Pull a real line the partner chose during the game in that category and show it as the example.
4. Offer that practice and two tips as the "one thing this week" choices.

To change or add advice, edit the `practices` and `tips` lists. To make suggestions specific to a situation later, add an optional field to a situation and show it in step 3.

### The check-in

The game sees what each person asks for. It cannot see what the other person does. So the check-in responds to each player's own answer with a prompt, never a verdict:

| Their answer | You two reach for | What the game says |
| --- | --- | --- |
| Yes | Similar things | Good. Name one recent thing that landed. |
| Yes | Different things | Good. Your partner has probably learned your way. Name one thing that shows it. |
| Partly | Either | Points the partner at the suggestions and tips for this player's top category. |
| Not really | Different things | Your partner may be giving love the way they would want it. A translation gap, the easiest kind to close. |
| Not really | Similar things | Probably about how often, or effort that goes unseen. Two questions to ask each other. |

## How the categories are hidden

Each situation has five answers, one per category. Three things make that harder to see while playing:

- Answers are written as a first-person thought ("I need a day that's fenced off"), not as a labeled action.
- Each situation shows four of the five answers. The one left out rotates, so players never see a tidy set of five.
- Nothing is labeled or color-coded during play.

This lowers the odds that a player answers to get a result. It cannot make the categories undetectable to someone who knows the five languages and goes looking, and whoever writes the answers will always be able to tell.

## The research library and how sources are used

`src/data/research.js` holds the library shown in the game under "See the research" (linked from the home screen and from "How Cupful works"). It is organized by theme. Each theme has one paragraph saying what several sources agree on, then the sources, with a link where one was checked. To add a paper, add it to the right theme and adjust the summary if it changes the picture.

This is secondary research: published studies, reviews and reports were read and summarized. No new study was run, and the game itself has not been scientifically tested. The home screen says the situations are "based on behaviors described in published relationship research", which is accurate. It would not be accurate to say the game is clinically validated or proven to improve relationships, so nothing in it says that.

Suggestions keep a short source line on purpose. Advice that names where it comes from is more credible and is clearly general information. Advice presented as the game's own instruction is neither. The attribution is quiet (one small line), not removed.

## Where the content comes from

The situations, answers and talk questions were written for this game. They are not taken from a published scale and have not been validated as a measurement. What comes from research is the structure:

| Part of the game | What the research says | Source |
| --- | --- | --- |
| Topics | Couples most often argue about tone and communication, money, emotional needs, life decisions, chores, family and time together. | YouGov polls of US couples; A. Gordon, "What Do Couples Fight About?", Psychology Today, 2021 |
| "Forever argument" situations | About 69% of couples' recurring problems are never solved, only managed. | The Gottman Institute |
| Both answer every situation, in turns | Pairs who took turns disclosing liked each other more than pairs where one person did the talking. | Sprecher, Treger, Wondra, Hilaire & Wallpe (2013), Journal of Experimental Social Psychology |
| Light to deep order | Gradually escalating, reciprocal questions build closeness. | Aron, Melinat, Aron, Vallone & Bator (1997), Personality and Social Psychology Bulletin 23(4) |
| Reassuring words | Feeling understood, validated and cared for is central to closeness. Everyday gratitude lifts connection the next day. | Reis, Clark & Holmes (2004); Algoe, Gable & Maisel (2010), Personal Relationships 17 |
| Undivided time | Couples who stayed married turned toward each other's bids for attention far more often (86% vs 33%). Shared novel activities raise relationship quality. | Gottman, as reported in Time; Aron et al. (2000), JPSP 78(2) |
| Practical help | Support that lightens the load quietly helps most. Help does the most good when it is responsive to the actual need. | Bolger, Zuckerman & Kessler (2000), JPSP 79(6); Maisel & Gable (2009), Psychological Science |
| Thoughtful gestures | Gifts that carry something of the giver build closeness. Small thoughtful gestures produce gratitude. | Aknin & Human (2015), Journal of Experimental Social Psychology 60; Algoe et al. (2010) |
| Physical closeness | Holding a partner's hand reduced the brain's response to threat. | Coan, Schaefer & Davidson (2006), Psychological Science 17(12); Coan et al. (2017) |
| Responsiveness over any one category | Daily surveys of 593 and 150 couples: satisfaction fluctuates normally, and how responsive a partner seems to one's needs is a key driver. | Scheling et al. (2025), Journal of Personality and Social Psychology 129(2), 407-437 |
| Cups never start empty | 499 people in long-term relationships: fewer than half had one primary category, and relationship quality tracked satisfaction across many loving behaviors. | "Revisiting the Five Love Languages Framework", Journal of Marital and Family Therapy 51(4), 2025 |
| Reassuring words, suggestion | 214 couples over 14 days: more honest expressions of thanks went with better personal and relationship well-being for both partners. | Le et al. (2026) |
| Undivided time, suggestion | Meta-analysis of 52 studies, about 19,700 people: phone use while with a partner is linked to lower satisfaction, intimacy and closeness. | Ni et al. (2025), Frontiers in Psychology 16 |
| Practical help, suggestion | 322 mothers of young children: carrying more of the household's cognitive labor was linked to more stress and lower relationship satisfaction. | Aviv, Saxbe et al., Archives of Women's Mental Health |
| Thoughtful gestures, suggestion | Interviews with long-term couples: gratitude is shown through affection and gifts as well as words. | Health Psychology Open (2025) |
| Physical closeness, suggestion | Partners did best when both were comfortable with affection; the difference they believed existed mattered more than the real one. Touch one day predicted being seen as more responsive the next. | Personal Relationships (2025), as reported by PsyPost; Carmichael et al. (2021), PSPB 48(2) |
| The five categories themselves | They are inspired by the popular love-languages idea. A 2024 review found little support for a single primary love language or for matching. Most people value all five. | Impett, Park & Muise (2024), Current Directions in Psychological Science |

Because of that last row, the game presents scores as a conversation starter and says so on the results screen. The archetype names are invented for fun. The same sources are listed inside the game under "How Cupful works".

On color: published work on interface color is thin and mixed. One review reports that lower-saturation palettes are linked with greater trust (Kosova, 2025). The beige base with muted accents is consistent with that, but it was chosen mainly because it reads as calm.

## Disclaimer and liability

The game shows this notice on the "Us" page, in the report and under "How Cupful works":

> Cupful is a conversation game for entertainment and reflection. It is not therapy, counseling, or medical or professional advice, and its scores are not a validated test. Research notes are short general summaries of published studies and may not apply to you.

Research findings are worded as "a study found", never as instructions or promises. A notice like this is sensible and standard, but it does not by itself make anyone immune from liability. Before the game goes public, and certainly before it collects accounts or money, have a lawyer write proper terms of use and a privacy policy.

## What is free to use, and what to watch

| Thing | Status |
| --- | --- |
| Situations, answers, questions, archetype names, tips | Written for this project. Yours to use. |
| Research | Cited and summarized in the project's own words. Citing published studies needs no permission. Nothing is copied from a paper, book or quiz. |
| React, Vite | MIT license. Free for commercial use. |
| Fraunces and Figtree fonts | SIL Open Font License. Free for commercial use. Bundled in the project. |
| The name "Cupful" | Not checked by a lawyer. Searches found an unrelated iPhone mood tracker called Cupful, and trademark registrations for a Korean coffee brand and a UK cafe-class application. None is a game or relationship product. Check domain availability and get a proper trademark search before selling anything. |
| "The 5 Love Languages" | A registered trademark of The Moody Bible Institute of Chicago (Moody Publishers). Their license terms also list the five phrase names as their marks, and they do not allow their quiz to be reproduced. This game therefore does not use that title, does not reproduce their quiz, and shows its own names for the five categories (Reassuring words, Undivided time, Practical help, Thoughtful gestures, Physical closeness). The display names live in `src/data/languages.js`. If you want the original names on a public or paid product, ask Moody for permission or talk to a lawyer first. |

This table is a plain summary, not legal advice.

## Adding and retiring situations

Situations live in `src/data/scenarios/`, one JSON file per topic. To add one, copy an entry and change it:

```json
{
  "id": "r13",
  "status": "active",
  "added": "2027-01-15",
  "text": "The situation, written to 'you'.",
  "options": {
    "words": "A first-person answer about being told.",
    "time": "A first-person answer about presence.",
    "acts": "A first-person answer about practical help.",
    "gifts": "A first-person answer about a thoughtful token.",
    "touch": "A first-person answer about physical closeness."
  },
  "talk": "A question for both players afterward."
}
```

- Every `id` must be unique, and should never be reused or changed. History and any future database key on it.
- To retire a situation, set `"status": "retired"`. It stops being dealt and its history stays valid.
- Add `"give": true` if the situation asks what the player would do for their partner.
- To add a topic, create a new JSON file and list it in `src/data/scenarios/index.js` with a depth of 1 (light) to 3 (deep).

## How repeats are avoided

The game remembers every situation id it has dealt on this device. A new game deals unseen situations first, in random order, and only reuses old ones once the selected topics are used up. There are 200 situations across 11 topics, so:

| Game length | Games before any repeat |
| --- | --- |
| 5 situations | 40 |
| 8 situations | 25 |
| 12 situations | 16 |

So 20 games at the 8-situation length never repeat. At the 12-situation length that would take 240 situations. The "Just for fun" topic holds 20 light, playful ones.

### How the answers are written

Every one of the 1,000 answers is a complete sentence in the player's own voice, so it reads as a reply to the question on screen:

- Most start "I need them to..." or "I need to hear...", answering "What do you most need from your partner here?"
- Thoughtful-gesture answers and light topics start "I'd love..." or "I want...".
- "What would you do" situations start "I'd...".

Keep to that pattern when adding situations. Name the thing plainly ("put the phone in another room", not "deal with it").

## What is stored, and moving to a database later
Everything is saved in the browser on the device (see `src/lib/storage.js`), which is why a refresh or a return visit picks up where you left off:

- `profiles`: names of everyone who has played on this device. Setup offers them as tap-to-use chips.
- `players`: running totals per profile.
- `history`: one entry per finished game with the date, names, topics, scores, check-in answers, the thing each person picked to do, and whether each has been ticked off. The home screen shows the last one with a "Mark as done" button per person, to support playing weekly.
- `seen`: situation ids already dealt.
- `counts`: per situation id, how many times it was played and how often each kind of answer was picked first.
- a separate session entry holding the game in progress.

Limits of this approach: the data lives in one browser on one device, it is gone if the browser data is cleared, and two phones do not share it.

GitHub Pages only serves files, so real accounts need a hosted backend. The usual low-cost route is a service such as Supabase or Firebase: add sign-in, then save the same objects there in place of `localStorage`. Only `src/lib/storage.js` and the calls to it in `src/App.jsx` would change. Once people create accounts you are holding personal and sensitive relationship data, which brings privacy-policy and data-protection duties worth getting advice on.

## Scoring
An earlier version scored a cup as "points divided by times on offer", which left most cups near zero and made it look as if a person did not care about four of the five. That was misleading, for a reason the research is clear on: when people are asked about each kind of love separately they rate all of them highly, and only forced-choice quizzes make one look dominant. A 2025 study of 499 people found fewer than half had one clear favorite at all.

So the cups now work like this (constants are at the top of the scoring code in `src/lib/game.js`):

- Every cup starts at 30 out of 100. No cup is ever empty.
- A first pick adds 1 point to its category. A second pick adds 0.7.
- Score = 30 + 70 x (points for that category / times it was on offer).
- 100 means it was chosen every time it could be. 30 means it was never the first reach in these situations, and the game says in words that this is not the same as not mattering.
- Every situation offers four of the five categories whatever its topic, so choosing only some topics does not starve any cup. The results name the topics played and say so.
- Archetype: named from the top two categories.

The baseline of 30 and the 0.7 weight are design choices informed by that research. They are not a validated formula, and a short game is a small sample. Scores settle as more games are played ("Every game" on the results screen adds them up).

## Change things

| What | Where |
| --- | --- |
| The name and tagline | `src/config.js` (and `<title>` in `index.html`) |
| Category names, need wording, research notes, follow-up questions, colors | `src/data/languages.js` |
| Archetype names, for each person and for the couple | `src/data/archetypes.js` |
| Research library | `src/data/research.js` |
| Dealing and scoring rules | `src/lib/game.js` |
| Colors and type | top of `src/index.css` |

## GitHub Pages

The live site is the single file `docs/index.html`. GitHub Pages is set to serve the `docs` folder of the `main` branch, which is free for a public repository.

### Linking this folder to GitHub (one time)

Double-click `setup-git.bat` in this folder. It needs [Git for Windows](https://git-scm.com/download/win). It connects the folder to https://github.com/adonisShareef/Cupful without changing any file, then commits and pushes anything that differs. It writes what it did to `setup-git.log`. Running it again later simply commits and pushes new changes.

### Updating the live site

```
npm run build:pages
git add -A
git commit -m "Describe the change"
git push
```

`npm run build:pages` rebuilds `docs/index.html` with everything (code, styles, fonts) inside it. After the push the site updates a minute or two later. The first push opens a browser window to sign in to GitHub. The demo button is never included in this build.

`github-pages-deploy.yml` is an optional alternative: moved into `.github/workflows/`, it makes GitHub build and publish on every push, with Pages set to "GitHub Actions" as its source.
