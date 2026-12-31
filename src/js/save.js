// What the game remembers, kept only in this browser's localStorage. Nothing here is ever sent anywhere.
// The careful reading below comes from the code review of the installable version by Yoshilyn P. Fujitani (December 2026).
// Its own name, because the game in the handaventuresfm repository is on the same web address and uses 'handaventures:v1'.
const KEY = 'handaventures-exp:v1';
const isRecord = (v) => !!v && typeof v === 'object' && !Array.isArray(v),
  recordOr = (v) => (isRecord(v) ? v : {});
// A damaged save must never stop the game from opening: parts that make no sense are dropped, and the rest is kept.
export function parseSave(text) {
  let s;
  try {
    s = recordOr(JSON.parse(text));
  } catch {
    s = {};
  }
  return {
    ...s,
    name: typeof s.name === 'string' ? s.name : '',
    hero: s.hero === 'kuya' ? 'kuya' : 'ate',
    age: typeof s.age === 'string' ? s.age : '',
    ends: Object.fromEntries(Object.entries(recordOr(s.ends)).filter(([, found]) => Array.isArray(found))),
    runs: recordOr(s.runs),
    last: recordOr(s.last),
    set: recordOr(s.set),
    at: Number.isInteger(s.at) && s.at >= 0 ? s.at : 0,
    where: recordOr(s.where),
  };
}
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; /* storage is blocked: play without saving */
  }
};
export const mem = parseSave(read());
export const keep = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(mem));
  } catch {
    /* storage is full or blocked: play on without saving */
  }
};
export const erase = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* storage is blocked, so there is nothing to erase */
  }
};
