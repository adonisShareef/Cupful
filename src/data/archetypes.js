// Playful labels built from a person's top two languages. These are for fun
// and conversation. They are not a tested personality typology.
const PAIRS = {
  'w+t': ['The Confidant', 'feels loved through long conversations where nothing is rushed and everything gets said.'],
  'w+a': ['The Champion', 'wants to hear that you believe in them, and then see you back it up.'],
  'w+g': ['The Romantic', 'keeps every card and note, and rereads them.'],
  'w+p': ['The Devotee', 'needs to hear it and feel it. A whispered "I love you" in a hug is the whole language.'],
  't+a': ['The Teammate', 'feels loved when life is done side by side, including the boring parts.'],
  't+g': ['The Memory Maker', 'collects shared days, and the little things that prove they happened.'],
  't+p': ['The Nester', 'is happiest close and unhurried: one couch, one blanket, nowhere to be.'],
  'a+g': ['The Provider', 'reads love in effort and forethought, in what you did and what you remembered.'],
  'a+p': ['The Protector', 'feels safe when they are looked after and held.'],
  'g+p': ['The Keeper', 'treasures what can be held: a keepsake, a hand.'],
};
export function archetypeFor(first, second) {
  const order = ['w', 't', 'a', 'g', 'p'];
  const key = [first, second].sort((x, y) => order.indexOf(x) - order.indexOf(y)).join('+');
  const [title, line] = PAIRS[key] || ['The Explorer', 'is still filling every cup a little.'];
  return { title, line };
}

// Archetypes for the two of you. These are different from the personal ones:
// they describe how your two top needs combine. Fifteen in all, five for
// couples who share a top need and ten for couples whose top needs differ.
// {x} is the partner whose top need is the first letter of the key, {y} the
// other. `well` is what the pairing does well, `grow` is how to keep growing.
const COUPLES = {
  'w+w': ['The Open Books', 'You both need to hear it said, so very little goes unspoken between you.', 'You say what you feel, which keeps small things from turning into big ones.', 'Words can run ahead of actions. Each week, back one kind thing you said with one thing you do.'],
  't+t': ['The Constant Companions', 'You both fill up on each other\'s full attention.', 'You make time for each other, and you both notice when it is missing.', 'Protect the quality of that time by putting phones in another room. Keep a little life of your own too, so you each bring something back.'],
  'a+a': ['The Builders', 'You both show love by getting things done for each other.', 'You are a dependable team, and neither of you carries the load alone.', 'Doing can quietly replace saying. Once a week, tell each other one thing you appreciated.'],
  'g+g': ['The Curators', 'You both feel loved when you have been kept in mind.', 'You notice the details about each other and act on them.', 'A thoughtful gesture cannot stand in for a hard conversation. Have the conversation first, then the gesture.'],
  'p+p': ['The Anchors', 'You both settle when you are close.', 'You reconnect quickly, often before a word is said.', 'After you have hugged it out, still talk it through, so the issue gets solved as well as soothed.'],
  'w+t': ['The Fireside', '{x} needs to hear it and {y} needs you there. A long, unhurried talk gives you both what you want.', 'You are good at real conversation, which feeds both of you at once.', '{y}, say the appreciative thing out loud. {x}, put the phone away and stay a little longer.'],
  'w+a': ['The Promise Keepers', '{x} feels loved through words and {y} through things being done.', 'Between you, things get both said and done.', 'Swap now and then. {y}, tell {x} what you appreciate. {x}, quietly take one task off {y}\'s list.'],
  'w+g': ['The Love Notes', '{x} holds on to what is said and {y} to the small things that show thought.', 'You both pay attention, and you both remember.', 'Combine the two: a short handwritten note covers both. {y}, say it as well as show it.'],
  'w+p': ['The Soft Landing', '{x} settles when it is said and {y} settles when you are close.', 'You know how to comfort each other, in two different ways.', 'Do both at once. Say the kind thing while you are holding each other.'],
  't+a': ['The Co-Pilots', '{x} wants your company and {y} wants your help. Doing life side by side gives you both.', 'You turn ordinary tasks into time together.', '{y}, sometimes sit down and do nothing with {x}. {x}, sometimes show love by handling a task.'],
  't+g': ['The Scrapbook', '{x} collects time together and {y} collects the tokens that prove it happened.', 'You make memories, and you keep them.', 'Plan one outing a month. {x} chooses the day and {y} brings something back from it.'],
  't+p': ['The Hideaway', '{x} needs your attention and {y} needs you near. An unhurried evening on one couch suits you both.', 'You are at ease together without needing a plan.', '{y}, add conversation to the closeness. {x}, add closeness to the conversation.'],
  'a+g': ['The Caretakers', '{x} feels loved through effort and {y} through being remembered.', 'You look after each other in practical, thoughtful ways.', 'Looking after each other can become the whole relationship. Add one evening a week that is only for fun.'],
  'a+p': ['The Shelter', '{x} feels loved when things are handled and {y} when they are held.', 'On a hard day, between you, one of you gets things handled and the other gets held.', '{x}, offer a hug before you start fixing. {y}, take one task off {x}\'s hands.'],
  'g+p': ['The Treasure Box', '{x} treasures the small thing that shows thought and {y} treasures being close.', 'You both value what can be felt and held.', '{y}, mark a moment with something {x} can keep. {x}, reach for {y} more often.'],
};
// topA and topB are each partner's top category id. nameA and nameB are their names.
export function coupleFor(topA, topB, nameA, nameB) {
  const order = ['w', 't', 'a', 'g', 'p'];
  const swap = order.indexOf(topA) > order.indexOf(topB);
  const [first, second] = swap ? [topB, topA] : [topA, topB];
  const [x, y] = swap ? [nameB, nameA] : [nameA, nameB];
  const fill = (text) => text.replaceAll('{x}', x).replaceAll('{y}', y);
  const [title, line, well, grow] = COUPLES[`${first}+${second}`];
  return { title, line: fill(line), well: fill(well), grow: fill(grow) };
}
