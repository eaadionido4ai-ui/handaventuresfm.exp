// How a story is scored and where it goes next. The same rules as the original Handaventures stories,
// kept apart from the pictures so they can be checked on their own.
export const clone = (o) => JSON.parse(JSON.stringify(o));
export const cleanName = (t) => {
  const n = String(t ?? '')
    .replace(/[^\p{L}\p{M}' .-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 14);
  return n ? n[0].toUpperCase() + n.slice(1) : '';
};
export const has = (s, id) => s.bag.includes(id);
export function fresh(story, name, hero) {
  return {
    v: 1,
    story: story.id,
    name: cleanName(name) || (hero === 'kuya' ? 'Luis' : 'Tala'),
    hero: hero === 'kuya' ? 'kuya' : 'ate',
    at: story.start,
    n: 1,
    stars: 0,
    scored: 0,
    log: [],
    bag: [],
    used: {},
    path: 'A',
    flags: {},
    bond: {},
    met: [],
    own: [],
    mix: Math.floor(Math.random() * 1e6),
  };
}
export const valid = (s, story) =>
  !!(
    s &&
    s.v === 1 &&
    s.story === story.id &&
    story.scenes[s.at] &&
    Array.isArray(s.log) &&
    Array.isArray(s.bag) &&
    s.flags &&
    s.bond &&
    typeof s.name === 'string'
  );
export const textOf = (sc, s) => (typeof sc.text === 'function' ? sc.text(s) : sc.text); // keeps the gaps, so that each line keeps its place
export const choicesOf = (sc, s) => (typeof sc.choices === 'function' ? sc.choices(s) : sc.choices);
// the safe choice is not always the first one on the screen
export function order(sc, s) {
  const n = choicesOf(sc, s).length,
    o = Array.from({ length: n }, (_, i) => i);
  let r = (s.mix + s.n * 7919) >>> 0;
  for (let i = n - 1; i > 0; i--) {
    r = (r * 1103515245 + 12345) >>> 0;
    const j = (r >>> 8) % (i + 1);
    [o[i], o[j]] = [o[j], o[i]];
  }
  return o;
}
export function choose(s, c) {
  s.scored++;
  if (c.kind === 'good') s.stars++;
  if (c.path) s.path = c.path;
  if (c.flag)
    [].concat(c.flag).forEach((f) => {
      s.flags[f] = true;
    });
  s.log.push({ label: c.label, kind: c.kind, tip: c.tip });
  return { kind: c.kind, head: c.head, tip: c.tip, next: typeof c.next === 'function' ? c.next(s) : c.next };
}
export function pack(s, sc, picks, items) {
  s.bag = picks.slice();
  const it = picks.map((id) => items.find((i) => i.id === id)),
    good = !it.some((i) => i.kind === 'bad');
  s.scored++;
  if (good) s.stars++;
  s.log.push({ label: 'Packed: ' + it.map((i) => i.name).join(', '), kind: good ? 'good' : 'bad', tip: sc.tip });
  return {
    bag: true,
    kind: good ? 'good' : 'bad',
    head: good ? 'Great packing!' : 'Let’s check your bag',
    line: good ? sc.goodLine : sc.badLine,
    tip: sc.tip,
    next: sc.next,
  };
}
export function endingOf(s, story) {
  if (story.special && s.flags[story.special.flag]) return story.special.ending;
  const r = s.scored ? s.stars / s.scored : 0;
  return r >= 0.85 ? 'hero' : r >= 0.55 ? 'safe' : 'lucky';
}
export const bond = (s, id, n) => {
  s.bond[id] = Math.max(0, Math.min(5, (s.bond[id] ?? 1) + n));
};
