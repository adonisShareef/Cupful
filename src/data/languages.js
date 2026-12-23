// The five ways of feeling loved. The display names are this game's own
// wording (see the README note on trademarks). Order here is the order of the points on the star.
// During a game players only ever see the "need" wording and the research
// notes. The language names and colors appear on the results screen.
export const LANGS = [
  { id: 'w', name: 'Words', full: 'Reassuring words', color: '#B97A0A',
    need: 'reassurance in words',
    meaning: 'This is about hearing it said. A clear, specific sentence does more here than a kind action, because it takes away the guessing.',
    practices: [
      { finding: 'In a 14-day study of 214 couples, people who were more honest in how they thanked their partner reported better personal and relationship well-being, and so did their partners.', source: 'Le et al., 2026', action: 'Tell them one specific thing you appreciated today, and only say what you mean.' },
      { finding: 'In a two-week diary study of 65 couples, a day of feeling grateful for something a partner did was followed by a lift in connection the next day.', source: 'Algoe, Gable & Maisel, 2010', action: 'Thank them for one small thing within a day of it happening.' },
    ],
    asks: ['What words would you most want to hear from me in a moment like this?', 'Is there something I once said to you that you still hold on to?'],
    tips: ['Tell them the specific thing you noticed, not a general compliment.', 'Write it down sometimes. A note gets read again.', 'In an argument, reassure them first, then make your point.'] },
  { id: 't', name: 'Time', full: 'Undivided time', color: '#1F8A7A',
    need: 'undivided presence',
    meaning: 'This is about attention more than hours. It means: put other things down and be fully here with me.',
    practices: [
      { finding: 'A 2025 analysis of 52 studies and nearly 20,000 people linked looking at a phone while with a partner to lower relationship satisfaction, intimacy and closeness.', source: 'Ni et al., 2025, Frontiers in Psychology', action: 'Put both phones in another room for 20 minutes a day and spend that time together.' },
      { finding: 'Couples who did something new and absorbing together rated their relationship higher afterward than couples given a routine task.', source: 'Aron et al., 2000', action: 'Plan one outing this month that neither of you has done before.' },
    ],
    asks: ['What does having my full attention look like to you?', 'When did you last feel I was completely with you?'],
    tips: ['Put your phone away when you are together. Half your attention feels like none.', 'Keep one regular ritual together that never gets cancelled.', 'When they feel low, stay with them. You do not need to fix anything.'] },
  { id: 'a', name: 'Help', full: 'Practical help', color: '#3F6FB8',
    need: 'practical backup',
    meaning: 'This is about the load being shared. Seeing something handled says "you are not carrying this alone."',
    practices: [
      { finding: 'In a study of 322 mothers of young children, carrying more of the household planning and remembering was linked to more stress and lower relationship satisfaction.', source: 'Aviv, Saxbe et al., Archives of Women\'s Mental Health', action: 'Take over one recurring chore completely, including remembering when it needs doing.' },
      { finding: 'In a diary study of couples under a major stressor, help that lightened the load without drawing attention to itself did the most good.', source: 'Bolger, Zuckerman & Kessler, 2000', action: 'Do one of their tasks this week without mentioning it.' },
    ],
    asks: ['What is one thing I could take off your hands this week?', 'When has something I did meant more than anything I could have said?'],
    tips: ['Do the task before they have to ask. Not having to ask is the gift.', 'Keep your small promises. They notice every one.', 'Take over remembering a task as well as doing it.'] },
  { id: 'g', name: 'Gestures', full: 'Thoughtful gestures', color: '#C2557F',
    need: 'being kept in mind',
    meaning: 'This is about being thought of when you are not in the room. The thing itself can be tiny. What matters is the proof of attention.',
    practices: [
      { finding: 'Across six studies, gifts that carried something of the giver left both people feeling closer than gifts chosen only to match the receiver\'s tastes.', source: 'Aknin & Human, 2015', action: 'Give one small thing this month with something of you in it: a note, a playlist, a photo.' },
      { finding: 'Long-term couples interviewed for a 2025 study described showing gratitude through signs of affection and gifts as well as through words.', source: 'Health Psychology Open, 2025', action: 'Write down things they mention wanting, and get them one this month.' },
    ],
    asks: ['What is a small thing someone did that showed they had been thinking about you?', 'What do you keep because it reminds you that you are loved?'],
    tips: ['Bring them small things that show you were thinking of them. The price does not matter.', 'Keep a list of things they mention wanting, and surprise them with one.', 'Mark special moments with something they can keep.'] },
  { id: 'p', name: 'Closeness', full: 'Physical closeness', color: '#CC4E33',
    need: 'physical closeness',
    meaning: 'This is about the body settling first. Being near or being held calms things down before words can.',
    practices: [
      { finding: 'A 2025 study found partners did best when both were comfortable with affection, and that the difference people believed existed between them mattered more than the real one.', source: 'Personal Relationships, 2025', action: 'Ask what kind of touch they like most, and when. Do not guess from your own preference.' },
      { finding: 'In daily studies of couples, affectionate touch one day predicted the partner seeing the toucher as more caring and understanding the next day.', source: 'Carmichael et al., 2021', action: 'Add one unhurried hug a day, with nothing expected after it.' },
    ],
    asks: ['When do you most want me physically close?', 'What kind of closeness calms you fastest?'],
    tips: ['Touch them in passing during the day: a hand on their back, a proper hug.', 'After an argument, offer a hug before you try to talk it out.', 'Sit next to them, not across from them.'] },
];
export const LANG = Object.fromEntries(LANGS.map((l) => [l.id, l]));
export const IDS = LANGS.map((l) => l.id);

