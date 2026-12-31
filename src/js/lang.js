// The game in three languages. The stories and the screens are written in English, and lang/*.js holds each English piece beside
// its Tagalog and Taglish. T('English words') gives the words in the language the player picked, or the English if a piece has none.
import { PACKS } from '../lang/index.js';
export const MANY = typeof SCHOOL === 'undefined' || SCHOOL;
// [code, its name, the word for "Language", a line to try]
export const LANGS = [
  ['en', 'English', 'Language', 'Let’s get ready!'],
  ['tl', 'Tagalog', 'Wika', 'Maghanda na tayo!'],
  ['tg', 'Taglish', 'Wika', 'Tara, maghanda na tayo!'],
];
const maps = {};
if (MANY) for (const k in PACKS) maps[k] = new Map(PACKS[k].map(([e, tl, tg]) => [e, { tl, tg }]));
let now = 'en',
  story = null;
export const lang = () => now;
export const setLang = (l) => {
  now = MANY && LANGS.some(([k]) => k === l) ? l : 'en';
};
export const inStory = (id) => {
  story = id;
}; // the same English line can be worded another way in another story, so its own story comes first
const DAYS = {
  Monday: 'Lunes',
  Tuesday: 'Martes',
  Wednesday: 'Miyerkoles',
  Thursday: 'Huwebes',
  Friday: 'Biyernes',
  Saturday: 'Sabado',
  Sunday: 'Linggo',
};
const MONTHS = {
  January: 'Enero',
  February: 'Pebrero',
  March: 'Marso',
  April: 'Abril',
  May: 'Mayo',
  June: 'Hunyo',
  July: 'Hulyo',
  August: 'Agosto',
  September: 'Setyembre',
  October: 'Oktubre',
  November: 'Nobyembre',
  December: 'Disyembre',
};
// the time of a scene and the date of a version need no row of their own
const clock = (t) =>
  /^\w+day · [\d:]+ [AP]M$|^\w+ \d+, \d{4}$/.test(t) ? t.replace(/^\w+/, (d) => DAYS[d] ?? MONTHS[d] ?? d) : null;
const find = (en) => {
  for (const m of [maps[story], maps.ui]) if (m?.has(en)) return m.get(en);
  for (const k in maps) if (maps[k].has(en)) return maps[k].get(en);
  return null;
};
export function T(en, v) {
  let t = en;
  if (now !== 'en' && en) {
    t = find(en)?.[now] || clock(en);
    if (!t) {
      t = en;
      if (typeof DEV !== 'undefined' && DEV) (window.__miss ??= {})[en] = 1;
    }
  }
  return v ? String(t).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)) : t;
}
// a line in both of the other languages: a child who plays in one of them often types the other
export const both = (en) => {
  const r = en && find(en);
  return r ? [r.tl, r.tg] : [];
};
// what the child chose, as the notebook keeps it. A packed bag is kept as "Packed: " and the names of its things.
export const chosen = (l) =>
  l.startsWith('Packed: ')
    ? T('Packed: {list}', {
        list: l
          .slice(8)
          .split(', ')
          .map((x) => T(x))
          .join(', '),
      })
    : T(l);
