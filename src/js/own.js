// The child's own move. It is read on the device, with no internet: words are matched to one of the story's own
// paths, so every safety tip still comes from the checked script. Anything else becomes a small moment, and the
// story asks again.
const tidy = (t) =>
  String(t)
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^\p{L}\p{N}' ]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const STOP = new Set(
  "the a an and or to of in on at is are be it its it's i i'll we us me my our you your he she him her with for from so that this then will can could want go going let's lets let just up out some one do don't not no just ok okay please po ako ko ang ng sa na si mga kay ni para lang yung nang kung ito iyon yun yan iyan natin namin atin akin tayo kami kayo sila siya niya nila kaniya kanya kanila sina nina kina muna pero kasi dahil habang kapag pag may din rin daw raw pala naman sana baka gusto kailangan puwede pwede dapat pong ka mo ba pa ay at kang nating naming kong tayong akong agad".split(
    ' ',
  ),
);
const stem = (w) => w.replace(/'s$/, '').replace(/(ing|ed|es|s)$/, (m, _, i) => (i > 2 ? '' : m));
const words = (t) =>
  tidy(t)
    .split(' ')
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map(stem);
const NOT =
  /\b(don't|dont|do not|doesn't|not|no|never|won't|wont|can't|cant|refuse|huwag|wag|hindi|ayaw|ayoko|stop(?! to\b)|without|leave|forget|ignore|avoid|(?:stay |keep |get |go |move |step )?(?:far )?(?:away|far) from|(?:(?:la)?l(?:um)?a|[mp]ala|(?:in)?ila)yo(?: \w+){0,3}? sa|(?:la)?layuan|iwas\w*|umiwas|iwan\w*)\b/;
const RISK =
  /(?<!\b(?:not|isn't|no) )\b(dangerous|danger|unsafe|risky|delikado|mapanganib|bad idea|too deep|malalim|dirty|marumi|germs)\b/;
// Filipino words take prefixes and infixes (takbo, tumakbo, tatakbo), so they may start anywhere in a word. English ones start a word.
const TL = new Set(
  'tulong handa laro labas mamaya uwi bahay loob saranggola sandali bitaw iwan takbo hila kunin akyat laruan halaman buhat pasok ligpit hagdan bubong ilaw kandila posporo sindi kwarto layo gitna silip tingin bintana hintay antay pinto sabihin sumbong tawag tulak kahoy patpat aso marumi langoy tubig sige gamot talon taas lipat nood sama tara lakad dito bilis guhit yakap balik kuryente paa totoo tago lihim wala kahon mabigat turo ilalim mesa yuko dapa ulo pila tahimik sunod gamit lilim pader init silong tanong hanap puntahan puno mainit delikado saksak kasya gapang baba kama hawak salat kamay buksan bumbero sunog lapit panood takot sarili sulok patay hinga iyakin tigil papasok kapatid tanggal talun tsinelas yapak kabit pasuk sama daan lusong ikot habol habul lutas alis takas tawid hugas sund nahimik sara bunot bunut paalam kinig silong lundag kapit'.split(
    ' ',
  ),
);
const alt = (a) =>
  a[0] === '\\'
    ? a
    : a === 'tulong'
      ? 't(?:um|in)?ul[ou]ng'
      : TL.has(a)
        ? /^[aeiou]/.test(a)
          ? a
          : a[0] + '(?:um|in)?' + a.slice(1)
        : '\\b(?:(?:[mnp]ag|i|ma|na|i?pa)(?:\\w{2})?)?' + a + (/^(no|go|lot|hot|fit|off|it)$/.test(a) ? '\\b' : '');
const read = (re) => re && new RegExp(re.source.split('|').map(alt).join('|'), 'gi');

// A choice copied out, or nearly, always means that choice, whatever the rules below would make of its words.
const bits = (t) => new Set(tidy(t).replace(/'/g, '').split(' ')),
  same = (a, b) => {
    let n = 0;
    for (const w of a) if (b.has(w)) n++;
    return n / (a.size + b.size - n);
  };
const copied = (typed, choices) => {
  const a = bits(typed),
    no = NOT.test(tidy(typed));
  if (a.size < 3) return null;
  const z = choices.map((c) =>
      Math.max(
        0,
        ...[c.label, c.say, ...(c.also ?? [])]
          .filter((l) => l && NOT.test(tidy(l)) === no)
          .map((l) => same(a, bits(l))),
      ),
    ),
    top = Math.max(...z);
  return top >= 0.7 && z.filter((x) => x > top - 0.25).length === 1 ? z.indexOf(top) : null;
};
// which of the choices does it mean? null if none. ways: { like, sure }, scene: { aside }
export function match(typed, choices, ways, scene = {}) {
  const twin = copied(typed, choices);
  if (twin != null) return twin;
  const t = tidy(String(typed).replace(/[,;.!]+/g, ' zz ')),
    like = ways.map((w) => read(w.like)),
    hits = (i, x) => new Set(x.match(like[i] ?? /(?!)/g) ?? []).size;
  if (asideOf(typed, scene)) return null;
  const good = choices.findIndex((c) => c.kind === 'good'),
    no = t.search(NOT),
    sure = ways.findIndex((w) => w.sure?.test(t));
  if (sure >= 0) return sure;
  const count = (x) =>
    choices.map((c, i) => {
      const L = new Set(words(c.label + ' ' + (c.say ?? '') + ' ' + (c.also ?? []).join(' ')));
      let n = 3 * hits(i, x);
      for (const w of new Set(words(x))) if (L.has(w)) n += 1;
      return n;
    });
  if (no >= 0) {
    // "don't go outside", "away from the window": what follows counts for the other path, up to a comma or a "but"
    const b = t.slice(no).replace(NOT, ' '),
      cut = b.search(
        /huwag|wag|hindi|yo\b|yuan|iwas/.test(t.match(NOT)[0])
          ? /\b(zz|but|and|then|just|instead|kundi|at|pero|tapos|saka|dito|doon)\b/
          : /\b(zz|but|and|then|just|instead|kundi)\b/,
      ),
      deny = cut >= 0 ? b.slice(0, cut) : b,
      rest = t.slice(0, no) + ' ' + (cut >= 0 ? b.slice(cut) : ''),
      d = choices.map((_, i) => hits(i, deny)),
      r = choices.map((_, i) => hits(i, rest));
    if (choices.length === 2) {
      const v = [d[1] + r[0], d[0] + r[1]];
      if (v[0] + v[1] > 0) return v[0] !== v[1] ? (v[0] > v[1] ? 0 : 1) : d[0] !== d[1] ? (d[0] > d[1] ? 1 : 0) : null;
    } else if (d.some((x) => x > 0)) {
      const n = count(rest),
        m = Math.max(...n);
      return m < 2 || n.filter((x) => x === m).length > 1 ? null : n.indexOf(m);
    }
  }
  const n = count(t),
    best = Math.max(...n);
  if (RISK.test(t) && good >= 0 && (best > 0 || /\b(it|that|this|too|very)\b/.test(t))) return good;
  return best < 2 || n.filter((x) => x === best).length > 1 ? null : n.indexOf(best);
}
export const asideOf = (typed, scene) => scene.aside?.find(([re]) => re.test(tidy(typed)))?.[1] ?? null; // a fair idea that is neither path gets its own answer
// small moments: [words, what the body does, mood, what the nearest person says]
const FUN = [
  [
    /\b(kill|suicide|hurt myself|die|mamatay|magpakamatay|(?:saktan|patayin) (?:ko )?(?:na )?(?:ang )?(?:aking )?sarili|ayoko na(?:ng)? mabuhay)\b/,
    null,
    'sad',
    null,
    'care',
  ],
  [
    /\b(danc\w*|\w*sayaw\w*|sumayaw|budots|tiktok)\b/,
    'dance',
    'joy',
    ['Ha ha! Look at those moves!', 'Nice moves! You made everyone smile.'],
  ],
  [
    /\b(sing\w*|song|\w*kanta\w*|kumanta|\w*awit|karaoke)\b/,
    'sing',
    'joy',
    ['What a nice song! That helps.', 'Ha ha! You sing so well.'],
  ],
  [
    /\b(hug\w*|\w*yakap\w*|yumakap|cuddle)\b/,
    'hug',
    'tender',
    ['Aww. I needed that.', 'That hug makes me feel better.'],
  ],
  [/\b(laugh\w*|joke\w*|funny|\w*tawa\w*|tumawa|\w*biro|tickle)\b/, 'laugh', 'joy', ['Ha ha! You are so silly.']],
  [
    /\b(scared|afraid|cry\w*|\w*takot\w*|\w*iyak\w*|nervous|worried|kaba|kabado|kinakabahan|nag aalala)\b/,
    'heart',
    'worried',
    ['It’s okay to feel scared. We’re together.', 'I feel that way too sometimes. We’re right here.'],
  ],
  [
    /\b(pray\w*|\w*dasal\w*|manalangin|god|lord|diyos|panginoon)\b/,
    'heart',
    'tender',
    ['That’s a kind thought. Let’s keep each other safe.'],
  ],
  [
    /\b(eat|food|hungry|snack\w*|\w*gutom|\w*kain\w*|kumain|merienda|meryenda|rice|milo)\b/,
    'think',
    'happy',
    ['Ha ha, you’re always hungry! Food later, promise.'],
  ],
  [
    /\b(sleep\w*|nap|\w*tulog\w*|tired|pagod|\w*antok)\b/,
    'wobble',
    'sleepy',
    ['Sleepy already? Stay with us a little longer.'],
  ],
  [
    /\b(pee|poop|toilet|bathroom|cr|\w*wiwi|\w*ihi|\w*tae|banyo)\b/,
    'wobble',
    'worried',
    ['Ha ha, quick! Then come right back.'],
  ],
  [
    /\b(fly|lumipad|lilipad|magic\w*|mahika|superpower\w*|superhero|laser|dragon|teleport|invisible|darna|robot|portal|time travel)\b/,
    'cheer',
    'joy',
    ['Ha ha! I wish we could. What can we really do?', 'A hero thinks first. What will you really do?'],
  ],
  [
    /\b(punch|kick|fight|shoot|gun|stab|\w*suntok|suntukin|sumuntok|sipain|away|hit him|hit her|sapak\w*)\b/,
    'shake',
    'worried',
    ['No hurting. We help each other.'],
  ],
  [
    /\b(thank\w*|salamat|sorry|pasensya|patawad|love you|mahal)\b/,
    'bow',
    'tender',
    ['You have a good heart.', 'Aww. Thank you.'],
  ],
  [/\b(jump|hop|talon|tumalon|run around|takbo|tumakbo)\b/, 'hop', 'joy', ['So much energy! Save some for later.']],
  [
    /\b(nothing|wala|idk|i don't know|(?:di|hindi) ko alam|ewan|bahala)\b/,
    'shrug',
    'think',
    ['That’s okay. Take your time and think.'],
  ],
  [
    /(\?|^(why|what|how|when|where|who|bakit|ano|paano|saan|sino|kailan)\b)/,
    'think',
    'think',
    ['Good question! What do you think is safest?'],
  ],
];
const ELSE = [
  'Hmm. What would keep everyone safe?',
  'Let’s think. What is the safest thing to do?',
  'I hear you. But what should we do right now?',
];
// in the middle of danger nobody laughs or dances; during a lockdown everyone whispers
const NUDGE = {
  migo: ['{sib}, I’m scared! What should we do?', 'What do we do now, {sib}?'],
  tonton: ['Not now! What should we do?', 'Quick! What is the safest thing to do?'],
};
const TENSE = {
    tense: ['Not now! What would keep everyone safe?', 'Quick, let’s think. What is the safest thing to do?'],
    quiet: ['Shh. What is the safest thing to do?', 'Shh. Let’s stay low and quiet. What now?'],
  },
  PLAY = new Set(['dance', 'sing', 'laugh', 'cheer', 'hop', 'wobble']);
let last = '';
const pick = (l) => {
  const k = l.filter((x) => x !== last);
  return (last = k[Math.floor(Math.random() * k.length)] ?? l[0]);
};
export function moment(typed, tone, who) {
  const t = tidy(typed) + (/\?\s*$/.test(typed) ? ' ?' : ''),
    T = (tone === 'tense' && NUDGE[who]) || TENSE[tone];
  for (const [re, act, mood, say, kind] of FUN)
    if (re.test(t)) {
      if (kind === 'care') return { care: true };
      return T && (PLAY.has(act) || (act === 'think' && mood === 'happy'))
        ? { act: 'think', mood: 'worried', say: pick(T) }
        : { act, mood, say: pick(say) };
    }
  return { act: 'think', mood: T ? 'worried' : 'think', say: pick(T ?? ELSE) };
}
const ITEM_WORDS = {
  flashlight: /flash ?light|torch|lamp|\bilaw\b|\blight\b/,
  candle: /candle|kandila/,
  water: /water|tubig|bottle/,
  console: /console|game|laro\b|switch|ps ?[45]|xbox|nintendo|gadget|tablet/,
  firstaid: /first ?aid|band ?aid|bandage|gauze|benda|\bkit\b/,
  toy: /toy|teddy|bear|stuffed|doll|laruan|manika|plush/,
  whistle: /whistle|pito|silbato/,
  powerbank: /power ?bank|charger|battery|baterya/,
  papers: /paper|document|\bids?\b|birth cert|papel|dokumento/,
  medicine: /medicine|gamot|medication|pills?|vitamin|bitamina/,
  clothes: /clothes|shirt|damit|jacket|dry|tuyo/,
};
export const itemsIn = (typed, ids) => ids.filter((id) => ITEM_WORDS[id].test(tidy(typed)));
