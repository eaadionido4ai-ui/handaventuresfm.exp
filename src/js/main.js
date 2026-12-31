// Handaventures, on its own: the shelf of stories, the player, the scene loop, saving on the device, and the clock.
import { Stage } from './stage.js';
import { UI, $, esc, star, mark, portrait, medal, endMedal } from './ui.js';
import { Audio } from './audio.js';
import { Director, CUT } from './director.js';
import { fresh, valid, clone, cleanName, textOf, choicesOf, order, choose, pack, endingOf, bond } from './rules.js';
import { match, moment, itemsIn, asideOf } from './own.js';
import { ITEMS, DEFAULT_ITEMS, NAMES } from './data.js';
import { LIST, ALL, ASK, byId, settingsOf } from './list.js';
import { U } from './mat.js';
import { VERSION, CHECKS, NOTICE, CODE } from './credits.js';
import { mem, keep, erase } from './save.js';
import { Tour } from './tour.js';
import { T, LANGS, MANY, lang, setLang, inStory, both, chosen } from './lang.js';

const testing = typeof DEV !== 'undefined' && DEV && window.__manual;
const ui = new UI(),
  audio = new Audio();
let stage,
  D = null,
  at = 0,
  cur = null,
  hist = [],
  playing = false,
  idleT = 0,
  last = 0,
  swap = 0;
addEventListener('unhandledrejection', (e) => {
  if (e.reason === CUT) e.preventDefault();
});

// ---- everything remembered stays on this device
// (mem, keep and erase are in save.js)
const runOf = (id) => {
  const r = mem.runs[id],
    t = byId(id);
  return r && t.film && valid(r.run, t.story) ? r : null;
};
const okHist = (h, t) => (Array.isArray(h) && h.every((x) => valid(x, t.story)) ? h : []);
// the last finished run of each story stays too, so its chapters can be watched again from the cover
const lastOf = (id) => {
  const l = mem.last[id],
    t = byId(id);
  return l && t.film && okHist(l.hist, t).length && Array.isArray(l.end?.log) ? l : null;
};

// a story can happen in more than one place. This is the one on the cover, in the setting the player picked.
const here = () => settingsOf(LIST[at]).find((x) => x.id === mem.where[LIST[at].id]) ?? LIST[at];
const goTo = (t) => {
  const b = t.base ?? t;
  at = LIST.indexOf(b);
  if (settingsOf(b).length > 1) mem.where[b.id] = t.id;
};

// ---- the player's age range. Players 9 and under get reading help and a reminder to play with a grown-up.
const AGES = [
  ['u6', '6 or younger'],
  ['7-9', '7 to 9'],
  ['10-12', '10 to 12'],
  ['13-17', '13 to 17'],
  ['adult', 'Grown-up'],
];
const young = () => mem.age === 'u6' || mem.age === '7-9';
const ageNote = () =>
  [
    mem.age === 'u6'
      ? 'Handaventures is made for ages 7 to 12, so please play with a grown-up.'
      : 'Please play with a grown-up nearby.',
    voice ? 'The lines will move slowly and be read aloud.' : 'The lines will move slowly.',
    'You can change this in Settings.',
  ]
    .map((t) => T(t))
    .join(' ');
// reading help: slow lines and the phone's voice. The player can still change both, and an older age puts back what was there.
function help(on) {
  if (on) {
    mem.help = { pace: ui.set.pace, tts: ui.set.tts };
    ui.set.pace = 'slow';
    if (voice) ui.set.tts = true;
  } else if (mem.help) {
    if (ui.set.pace === 'slow') ui.set.pace = mem.help.pace;
    if (ui.set.tts) ui.set.tts = mem.help.tts;
    delete mem.help;
  }
  sets();
}
let then = null,
  grownOk = false;
function grownUp(go) {
  if (!young() || grownOk) {
    grownOk = false;
    go();
    return;
  }
  then = go;
  ui.sheet(
    T('Play with a grown-up'),
    `<div class="hi">${portrait('mama', mem.hero, 'happy')}<p>${mem.age === 'u6' ? T('Handaventures is made for children 7 to 12.') + ' ' : ''}${T('Ask a parent, a teacher or an older family member to play with you. Talk about each choice together.')}</p></div><button class="btn y big" data-a="withme">${T('A grown-up is with me')}</button><button class="btn" data-a="later">${T('I’ll ask a grown-up first')}</button>`,
  );
}

const GLOBE =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.300 12h17.400M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/></svg>';
const paint = () => new Promise((r) => (testing ? setTimeout(r, 0) : requestAnimationFrame(() => setTimeout(r, 0)))),
  bar = (p) => {
    $('load').querySelector('b').style.width = p + '%';
  };
async function boot() {
  Object.assign(ui.set, mem.set);
  setLang(ui.set.lang);
  apply();
  await paint();
  bar(25);
  const f = document.fonts;
  if (f)
    await Promise.race([
      Promise.all([
        f.load('400 40px "Bowlby One"'),
        f.load('500 18px "Playpen Sans"'),
        f.load('700 18px "Playpen Sans"'),
      ]).catch(() => {}),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  bar(50);
  await paint();
  try {
    const small = Math.min(screen.width, screen.height) < 360 || (navigator.deviceMemory ?? 8) <= 2;
    stage = new Stage($('stage'), { keep: !!testing, shadow: small ? 768 : 1024, maxPR: small ? 1.5 : 1.75 });
  } catch (e) {
    console.error(e);
    $('load').querySelector('p').textContent = T(
      'This browser cannot draw the 3D scenes. Try another browser on the same phone.',
    );
    $('load').querySelector('.bar').hidden = true;
    return;
  }
  stage.calm(ui.calm);
  stage.onStep = (c) =>
    audio.sfx(
      stage.water != null ? 'wade' : stage.env.cur.wet > 0.5 && !stage.env.room ? 'splash' : 'step',
      c.H.hr < 0.21 ? 0.7 : 1,
    );
  bar(75);
  await paint();
  bind();
  at = Math.min(LIST.length - 1, mem.at ?? 0);
  shelf();
  stage.update(0.016);
  try {
    stage.r.compile(stage.scene, stage.camera);
  } catch {
    /* drawn on first use */
  }
  stage.render();
  bar(100);
  await paint();
  $('load').style.opacity = 0;
  setTimeout(() => $('load')?.remove(), 420);
  ui.iris(true);
  if (testing) window.ready = 1;
  else requestAnimationFrame(frame);
  if (!testing || window.__tour) setTimeout(first, testing ? 0 : 900);
}

// ---- the clock
function frame(t) {
  requestAnimationFrame(frame);
  const raw = Math.min(0.05, (t - last) / 1000 || 0.016),
    ms = t - last;
  last = t;
  if (document.hidden) return;
  tick(raw);
  stage.render();
  if (ms < 200) stage.tune(ms);
}
function tick(raw) {
  ui.update(raw, stage);
  if (ui.covered && playing) return;
  stage.cam.safe(...ui.safe());
  stage.update(raw);
  D?.update(raw * (ui.asking ? 1 : stage.ts));
  if (ui.asking || !playing) idle(raw);
}
function idle(dt) {
  idleT += dt;
  if (idleT < 4.2) return;
  idleT = -Math.random() * 2.5;
  const l = stage.cast.filter((c) => c.H && !c.acts.length && !c.busy && !c.lowK.crawl && !c.lowK.duck);
  const c = l[Math.floor(Math.random() * l.length)];
  if (!c) return;
  const both = !c.holdL && !c.holdR;
  c.act(
    ['nod', 'look', both ? 'heart' : 'nod', both ? 'shrug' : 'look', both ? 'think' : 'nod'][
      Math.floor(Math.random() * 5)
    ],
  );
}

// ---- the shelf
const LISTI =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M9.5 6H20M9.5 12H20M9.5 18H20"/><path d="M4 6h.5M4 12h.5M4 18h.5" stroke-width="3.6"/></svg>';
const LOCK =
  '<svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="2" y="8.5" width="14" height="10" rx="2.5"/><path d="M5.2 8.5V6a3.8 3.8 0 0 1 7.6 0v2.5"/></svg>';
const REDO =
  '<svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h8a4.500 4.500 0 0 1 0 9H8M4 8l4-4M4 8l4 4"/></svg>';
function shelf() {
  playing = false;
  watching = null;
  $('rep').hidden = true;
  D?.kill();
  ui.cancel();
  cur = null;
  $('top').hidden = $('dock').hidden = true;
  $('shelf').hidden = false;
  const t = here();
  inStory(t.id);
  ui.theme(t);
  ui.story = t.story;
  ui.hero = mem.hero;
  D = new Director(stage, ui, audio, fresh(t.story, mem.name, mem.hero));
  stage.look = mem.hero;
  stage.clear();
  audio.bed();
  audio.setMood('play');
  D.fast = true;
  (t.film ?? LIST[0].film).cover(D);
  D.fast = false;
  for (let i = 0; i < 14; i++) stage.update(0.033);
  card();
  stage.cam.safe(...ui.safe());
  stage.cam.snap();
}
function card() {
  const t = here(),
    st = t.story,
    f = mem.ends[t.id] ?? [],
    E = Object.keys(st.endings),
    r = runOf(t.id),
    n = ctxCover(t)?.hist.length ?? 0;
  $('card').innerHTML =
    `<div class="tabs" role="tablist" aria-label="${T('Stories')}">${LIST.map((x, i) => `<button class="tab${settingsOf(x).every((v) => (mem.ends[v.id] ?? []).length === 4) ? ' all' : ''}" role="tab" aria-selected="${i === at}" aria-label="${T((settingsOf(x).find((v) => v.id === mem.where[x.id]) ?? x).name)}" data-at="${i}">${medal(x.icon, x.c)}</button>`).join('')}</div><h2>${T(t.name)}</h2><div class="ln"><span class="haz">${T(t.hazard)}</span>${t.grown ? `<span class="grow">${T('With a grown-up')}</span>` : ''}<span class="ends" style="margin-left:auto" role="img" aria-label="${T('{n} of 4 endings found', { n: f.length })}">${E.map((k) => endMedal(st, k, f.includes(k))).join('')}</span></div>${whereRow(t)}<p class="sh">${T(t.short)}</p><div class="two"><button class="btn y" id="bPlay"${t.film ? '' : ' disabled'}>${T(t.film ? (r ? 'Go on' : 'Play') : 'Coming soon')}</button>${r ? `<button class="btn" id="bOver">${T('Start over')}</button>` : ''}</div>${n ? `<button class="lk chl" id="bChap">${LISTI}<span>${T('Chapters you played')}</span><b class="cnt">${n}</b></button>` : ''}<nav><button class="lk" id="bHow">${T('How to play')}</button><button class="lk" id="bAbout">${T('About')}</button><button class="lk" id="bSet">${T('Settings')}</button></nav>`;
  $('bPlay').onclick = () => {
    audio.start();
    r ? grownUp(() => start(r.run, r.hist)) : begin();
  };
  if (r)
    $('bOver').onclick = () => {
      audio.start();
      begin();
    };
  if (n)
    $('bChap').onclick = () => {
      audio.start();
      audio.sfx('page');
      chapters(ctxCover(t));
    };
  $('bHow').onclick = how;
  $('bAbout').onclick = about;
  $('bSet').onclick = settings;
  for (const b of $('card').querySelectorAll('.tab')) b.onclick = () => turn(+b.dataset.at);
  for (const b of $('card').querySelectorAll('[data-w]')) b.onclick = (e) => move(b.dataset.w, e.detail === 0);
}
// "Where are you?": the same storm in another place, with its own scenes and endings
const whereRow = (t) => {
  const l = settingsOf(t);
  return l.length < 2
    ? ''
    : `<div class="wh${l.length > 2 ? ' w3' : ''}"><span id="whQ">${T(ASK)}</span><div class="seg" role="group" aria-labelledby="whQ">${l.map((x) => `<button type="button" data-w="${x.id}" aria-pressed="${x === t}">${T(x.where)}</button>`).join('')}</div></div>`;
};
async function move(id, key) {
  const t = byId(id);
  if (!t || t === here() || swap || tour.on) return;
  swap = 1;
  audio.start();
  audio.sfx('whoosh');
  await ui.iris(false);
  goTo(t);
  keep();
  shelf();
  if (key) $('card').querySelector(`[data-w="${id}"]`)?.focus({ preventScroll: true });
  await ui.iris(true);
  swap = 0;
}
async function turn(i) {
  i = (i + LIST.length) % LIST.length;
  if (i === at || swap || tour.on) return;
  swap = 1;
  audio.start();
  audio.sfx('whoosh');
  ui.theme(LIST[i]);
  await ui.iris(false);
  at = mem.at = i;
  keep();
  shelf();
  await ui.iris(true);
  swap = 0;
}
function begin() {
  grownOk = false;
  const t = here();
  if (t.grown) {
    ui.sheet(
      T('For grown-ups first'),
      `<p class="note o">${T(t.story.contentNote.replace(/^<b>.*?<\/b>\s*/, '')).replace(/^./, (c) => c.toUpperCase())}</p><button class="btn y big" data-a="grown">${T('A grown-up is with me')}</button><button class="btn" data-close>${T('Pick another story')}</button>`,
    );
    return;
  }
  who();
}
function who() {
  ui.sheet(
    T('Who is playing?'),
    `<div class="fld"><label for="plName">${T('Your name or nickname')}</label><input id="plName" maxlength="14" autocomplete="off" value="${esc(mem.name)}" placeholder="Tala"><small>${T('It stays on this device.')}</small></div><div class="fld"><span id="ageL">${T('How old are you?')}</span><div class="ages" role="group" aria-labelledby="ageL">${AGES.map(([v, n]) => `<button type="button" data-a="age" data-age="${v}" aria-pressed="${mem.age === v}">${T(n)}</button>`).join('')}</div><p class="note o anote" id="ageNote" role="status"${young() ? '' : ' hidden'}>${young() ? ageNote() : ''}</p></div><div class="fld"><span>${T('Play as')}</span><div class="heroes">${['ate', 'kuya'].map((h) => `<button data-a="hero" data-h="${h}" aria-pressed="${mem.hero === h}">${portrait('you', h)}<span>${h === 'ate' ? 'Ate' : 'Kuya'}<br><small>${T(h === 'ate' ? 'Migo’s big sister' : 'Migo’s big brother')}</small></span></button>`).join('')}</div></div><div class="fld"><span>${T('How should the lines move on?')}</span><div class="seg">${pace()}</div></div><button class="btn y big" data-a="go">${T('Start the story')}</button>${NOTICE ? `<p class="nb">${T(NOTICE.short)}</p>` : ''}`,
  );
}
const pace = () =>
  [
    ['auto', 'By themselves'],
    ['slow', 'Slowly'],
    ['tap', 'When I tap'],
  ]
    .map(
      ([v, n]) =>
        `<button type="button" data-a="pace" data-v="${v}" aria-pressed="${ui.set.pace === v}">${T(n)}</button>`,
    )
    .join('');

// ---- playing a story
function start(run, h = []) {
  hist = h.map(clone);
  $('shelf').hidden = true;
  $('top').hidden = $('dock').hidden = false;
  ui.close();
  play(clone(run));
}
function save(run) {
  mem.runs[run.story] = run ? { run, hist: hist.slice(-12) } : undefined;
  keep();
}
// w is set when a chapter is watched again: the same choice is made for the player, and nothing is saved
async function play(s, w = null) {
  D?.kill();
  ui.cancel();
  playing = true;
  if (!w && watching) {
    watching = null;
    $('rep').hidden = true;
  }
  const t = byId(s.story),
    st = t.story,
    film = t.film;
  goTo(t);
  inStory(t.id);
  ui.theme(t);
  ui.story = st;
  ui.hero = s.hero;
  stage.look = s.hero;
  const d = (D = new Director(stage, ui, audio, s));
  d.story = st;
  d.t = t;
  ui.voice = speak;
  d.used = (id, note) => {
    if (s.bag.includes(id)) s.used[id] = note;
  };
  const s0 = w ? clone(s) : null;
  try {
    if (s.at === 'END') {
      await finish(d, s, st, film);
      return;
    }
    for (;;) {
      const back = clone(s);
      if (!w) {
        cur = back;
        save(back);
      }
      const sc = st.scenes[s.at],
        f = film.scenes[s.at];
      d.fast = false;
      d.last = null;
      d.prev = null;
      ui.hush();
      ui.quiet();
      audio.bed();
      ui.drawIris(0);
      ui.k = ui.kT = 0;
      stage.clear();
      d.fast = true;
      f.set(d, s);
      d.fast = false;
      for (let i = 0; i < 14; i++) stage.update(0.033);
      ui.stars(s.stars);
      ui.status(sc.status, sc.time, sc.title);
      stage.cam.safe(...ui.safe());
      stage.cam.snap();
      ui.chapter(sc.title, w ? 'Watching again' : sc.time);
      audio.sfx('iris');
      await ui.iris(true);
      await d.wait(f.still ?? 1.0);
      d.ok();
      await d.scene(textOf(sc, s), f.cues);
      ui.hush();
      d.ok();
      let fb,
        way,
        list = null,
        typed = null;
      if (w) {
        // the choice that was made the first time, shown for a moment
        d.fast = false;
        f.hold?.(d, s);
        if (!f.hold) d.cam(d.group(d.near(d.A('you')).map((c) => c.id)), 0.5);
        if (sc.type === 'bag') {
          const ids = sc.items ?? DEFAULT_ITEMS,
            picks = w.how.picks.filter((id) => ids.includes(id)).slice(0, sc.pick);
          ui.showBag(sc, ids, []);
          await d.wait(0.6);
          d.ok();
          const on = [];
          for (const id of picks) {
            on.push(id);
            ui.showBag(sc, ids, on);
            audio.sfx('pick');
            f.toggle?.(d, s, id, true);
            await d.wait(0.45);
            d.ok();
          }
          await d.wait(0.8);
          d.ok();
          ui.shut();
          fb = pack(s, sc, picks, ITEMS);
        } else {
          list = choicesOf(sc, s);
          const ways = list.map((c, i) => (f.way ? f.ways[f.way(c, i, s)] : f.ways[i]) ?? {}),
            i = Math.min(list.length - 1, Math.max(0, w.how.i));
          typed = w.how.typed || null;
          ui.showPick(
            order(sc, s).map((k) => ({ i: k, label: list[k].label })),
            i,
            typed,
          );
          await d.wait(1.8);
          d.ok();
          ui.shut();
          audio.sfx('pop');
          way = ways[i];
          const c = list[i];
          s.pick = i;
          fb = { ...choose(s, c), c };
          if (typed) s.log.at(-1).own = typed;
        }
      } else
        for (;;) {
          // until something that belongs to the story is chosen
          d.fast = false;
          f.hold?.(d, s);
          if (!f.hold) d.cam(d.group(d.near(d.A('you')).map((c) => c.id)), 0.5);
          idleT = 0;
          typed = null;
          if (sc.type === 'bag') {
            const ids = sc.items ?? DEFAULT_ITEMS;
            const p = await ui.bag(sc, ids, {
              n: hist.length,
              toggle: (id, on) => {
                audio.sfx(on ? 'pick' : 'tap');
                f.toggle?.(d, s, id, on);
              },
            });
            d.ok();
            if (p.picks) {
              fb = pack(s, sc, p.picks, ITEMS);
              break;
            }
            const got = itemsIn(p.typed, ids).slice(0, sc.pick);
            if (got.length === sc.pick) {
              for (const id of got) f.toggle?.(d, s, id, true);
              await d.wait(0.9);
              fb = pack(s, sc, got, ITEMS);
              break;
            }
            await say(
              d,
              f,
              s,
              p.typed,
              got.length ? T('Good thinking! Pick {n} things for the bag.', { n: sc.pick }) : null,
            );
            continue;
          }
          list = choicesOf(sc, s);
          const ways = list.map((c, i) => (f.way ? f.ways[f.way(c, i, s)] : f.ways[i]) ?? {});
          const p = await ui.choose(
            order(sc, s).map((i) => ({ i, label: list[i].label })),
            { n: hist.length },
          );
          d.ok();
          audio.sfx('pop');
          let i = p.i;
          if (p.typed) {
            typed = p.typed;
            i = match(
              typed,
              list.map((c) => (lang() === 'en' ? c : { ...c, also: [...both(c.label), ...both(c.say)] })),
              ways,
              f,
            );
            if (i == null) {
              await say(d, f, s, typed, asideOf(typed, f));
              continue;
            }
          }
          way = ways[i];
          const c = list[i];
          s.pick = i;
          fb = { ...choose(s, c), c };
          if (typed) s.log.at(-1).own = typed;
          break;
        }
      ui.hush();
      audio.sfx('pop');
      if (fb.bag) {
        await f.packed?.(d, s, fb);
        await d.perform(fb.line, f.after);
      } else {
        const c = fb.c,
          you = typed
            ? { who: 'you', say: typed, raw: true, mood: c.mood }
            : c.say
              ? { who: 'you', say: c.say, mood: c.mood, whisper: c.whisper }
              : c.think
                ? { who: 'you', think: c.think, mood: c.mood }
                : null;
        await way.go?.(d, s);
        if (you) await d.perform(you, way.you);
        await d.scene(c.result, way.cues);
        await way.end?.(d, s);
      }
      ui.hush();
      d.ok();
      d.fast = false;
      ui.stars(s.stars, fb.kind === 'good');
      audio.sfx(fb.kind === 'good' ? 'stamp' : 'stampBad');
      (way?.still ?? f.calm)?.(d, s);
      const feel = fb.bag ? { mama: fb.kind === 'good' ? 1 : 0 } : way.bond;
      const was = clone(s.bond);
      for (const id in feel ?? {}) bond(s, id, feel[id]);
      const up = Object.keys(feel ?? {}).find((id) => (s.bond[id] ?? 1) > (was[id] ?? 1));
      if (up)
        ui.slip(
          `<span class="pf">${portrait(up, s.hero)}</span>${esc(T('{who} trusts you more.', { who: T(NAMES[up]) }))}`,
        );
      if (!w) ui.badge();
      const a = await ui.tip(fb, s, w ? (w.ctx.end ? 'end' : 'story') : null);
      d.ok();
      if (w) {
        w.over = true;
        if (a === 'again') pickAgain(w.ctx, w.k);
        else wback();
        return;
      }
      if (a === 'again') {
        Object.assign(s, clone(back));
        for (const k in s) if (!(k in back)) delete s[k];
        s.mix += 17;
        await ui.iris(false);
        d.ok();
        continue;
      }
      hist.push(back);
      if (hist.length > 12) hist.shift();
      audio.sfx('iris');
      await ui.iris(false);
      d.ok();
      if (fb.next === 'END') {
        await finish(d, s, st, film);
        return;
      }
      s.at = fb.next;
      s.n++;
    }
  } catch (e) {
    if (e !== CUT) {
      console.error(e);
      window.__err = String(e?.stack ?? e);
      if (D === d) {
        ui.slip(T('Something tripped. Starting this scene again.'));
        setTimeout(() => D === d && (w ? play(clone(s0), w) : cur && play(clone(cur))), 1600);
      }
    }
  }
}
// a typed move that is not one of the story's paths: a small moment, then back to the question
async function say(d, f, s, typed, reply) {
  const near = typeof f.near === 'function' ? f.near(s) : f.near,
    m = moment(typed, f.tone, near),
    hush = f.tone === 'quiet';
  if (reply) Object.assign(m, { act: 'think', mood: 'think' });
  if (m.care) {
    ui.sheet(
      T('Are you okay?'),
      `<p class="note o">${T('If you or someone you know is hurt, sad or in danger, please tell a grown-up you trust right now, like a parent, a teacher or a neighbor.')}</p><button class="btn y big" data-close>${T('Okay')}</button>`,
    );
    return;
  }
  s.own.push(typed);
  if (s.own.length > 12) s.own.shift();
  d.mood('you', m.mood ?? 'happy');
  if (m.act === 'hug' && near && d.A(near).H) {
    const a = d.A('you'),
      b = d.A(near);
    if (Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z) < 1.1) d.act('you', 'hug', { with: near });
    else d.act('you', 'heart');
  } else if (m.act) d.act('you', m.act);
  if (m.act === 'sing') d.sfx('jingle');
  await d.say(
    { who: 'you', say: typed, raw: true, whisper: hush },
    { shot: f.frame?.(d) ?? d.cu('you', { w: 1.05, h: 0.95 }), act: null },
  );
  if (near)
    await d.say(
      { who: near, say: reply ?? m.say, whisper: hush, mood: f.tone ? 'worried' : 'happy' },
      f.frame ? { shot: null } : {},
    );
  ui.hush();
  d.ok();
}
async function finish(d, s, st, film) {
  const k = endingOf(s, st),
    E = st.endings[k],
    list = (mem.ends[st.id] ??= []),
    isNew = !list.includes(k);
  if (isNew) list.push(k);
  delete mem.runs[st.id];
  mem.last[st.id] = { hist: hist.slice(-12).map(clone), end: clone(s) };
  keep();
  cur = null;
  stage.clear();
  audio.bed();
  ui.hush();
  ui.stars(s.stars);
  ui.status(st.endStatus, st.endChip, '');
  d.fast = true;
  film.ending(d, s, k);
  d.fast = false;
  for (let i = 0; i < 14; i++) stage.update(0.033);
  stage.cam.safe(...ui.safe());
  stage.cam.snap();
  audio.sfx(k === 'hero' ? 'star' : 'warm');
  await ui.iris(true);
  await d.wait(0.9);
  await d.perform(E.line, film.endCue);
  ui.hush();
  d.ok();
  endSheet(s, st, k, isNew);
}
// the end screen; isNew is null when coming back to it from a chapter watched again
function endSheet(s, st, k, isNew) {
  const E = st.endings[k],
    list = mem.ends[st.id] ?? [],
    G = s.log.map((l) => `<li>${mark(l.kind)}<div><b>${esc(chosen(l.label))}</b>${esc(T(l.tip))}</div></li>`).join('');
  ui.sheet(
    T('The end'),
    `<div class="fin">${endMedal(st, k, true)}<small>${T(isNew == null ? 'Your ending' : isNew ? 'You found a new ending' : 'You found this ending again')}</small><h2>${esc(T(E.name))}</h2></div><p>${esc(T(E.text))}</p><div class="srow" role="img" aria-label="${T('{n} of {m} safety stars', { n: s.stars, m: s.scored })}">${Array.from({ length: s.scored }, (_, i) => star(i < s.stars, 30)).join('')}</div><button class="btn y big" data-a="again">${T('Play again')}</button><div class="two"><button class="btn" data-a="back1">${T('Redo last scene')}</button><button class="btn" data-a="shelf">${T('All stories')}</button></div>${settingsOf(
      byId(st.id),
    )
      .filter((x) => x.id !== st.id)
      .map(
        (x) =>
          `<button class="btn" data-a="where" data-w="${x.id}">${T('{story}: play it {place}', { story: T(x.name), place: low(T(x.where)) })}</button>`,
      )
      .join('')}<h3>${T('Endings found: {n} of 4', { n: list.length })}</h3><div class="found">${Object.keys(st.endings)
      .map(
        (e) =>
          `<div>${endMedal(st, e, list.includes(e))}${list.includes(e) ? esc(T(st.endings[e].name)) : '???'}</div>`,
      )
      .join(
        '',
      )}</div><h3>${T('What you learned')}</h3><ul class="li">${G}</ul>${NOTICE ? `<p class="note o"><b class="nh">${T(NOTICE.head)}</b>${T(NOTICE.short)}</p>` : ''}<div class="two"><button class="btn" data-a="nb">${T('Open the notebook')}</button><button class="btn" data-a="chap">${LISTI}${T('Chapters')}</button></div><p class="note">${esc(T(st.grownups))}</p>`,
    { locked: true },
  );
  D.done = s;
}
function redo() {
  if (watching) {
    const w = watching;
    w.over = false;
    ui.close();
    play(clone(w.ctx.hist[w.k]), w);
    return;
  }
  ui.close();
  if (!cur && !D?.done) return;
  const h = hist.pop();
  play(clone(h ?? cur));
}

// ---- chapters: the scenes already played. Only those open up, so nothing can be skipped ahead.
let watching = null,
  chap = null;
function ctxCover(t) {
  const r = runOf(t.id);
  if (r) {
    const h = okHist(r.hist, t);
    return h.length ? { t, hist: h, now: r.run, from: 'cover' } : null;
  }
  const l = lastOf(t.id);
  return l ? { t, hist: l.hist, end: l.end, from: 'cover' } : null;
}
function ctxNow() {
  const t = here();
  if (D?.done) return hist.length ? { t, hist: hist.slice(), end: D.done, from: 'end' } : null;
  if (playing && cur) return hist.length ? { t, hist: hist.slice(), now: cur, from: 'book' } : null;
  return ctxCover(t);
}
const nextOf = (c, k) => c.hist[k + 1] ?? c.now ?? c.end;
function chapters(c) {
  if (!c) return;
  chap = c;
  const st = c.t.story;
  const li = c.hist
    .map((h, k) => {
      const sc = st.scenes[h.at],
        l = nextOf(c, k)?.log?.[h.log.length];
      return `<li><span class="cn">${k + 1}</span><div><b>${esc(T(sc.title))}</b><small>${esc(T(sc.time))}</small>${l ? `<p class="pk">${mark(l.kind)}<span>${l.own ? esc(T('You typed: “{t}”', { t: l.own })) : esc(chosen(l.label))}</span></p>` : ''}</div><div class="two"><button class="btn" data-a="watch" data-k="${k}">${T('Watch again')}</button><button class="btn" data-a="pick" data-k="${k}">${T('Choose again')}</button></div></li>`;
    })
    .join('');
  const sn = c.now && st.scenes[c.now.at],
    now = sn
      ? `<li class="here"><span class="cn">${c.hist.length + 1}</span><div><b>${esc(T(sn.title))}</b><small>${esc(T(sn.time))}</small><p class="pk you">${T('You are here')}</p>${c.from === 'cover' ? `<button class="btn y" data-a="goon">${T('Go on')}</button>` : ''}</div></li>`
      : '';
  const k = c.end ? endingOf(c.end, st) : null,
    end = k
      ? `<li class="end"><span class="cn">${endMedal(st, k, true)}</span><div><small>${T('Your ending')}</small><b>${esc(T(st.endings[k].name))}</b></div></li>`
      : '';
  ui.sheet(
    T('Chapters'),
    `<p class="chsub">${esc(T(c.t.name))}${c.t.where ? `, ${low(T(c.t.where))}` : ''}. ${T('Watch a chapter again, or choose again from it. Only the chapters you played are here.')}</p><ol class="chs">${li}${now}${end}</ol>${c.end ? '' : `<p class="lock">${LOCK}${T('The next chapters open as you play.')}</p>`}`,
  );
}
function watch(c, k) {
  const h = c.hist[k],
    nx = nextOf(c, k),
    sc = c.t.story.scenes[h.at],
    l = nx?.log?.[h.log.length];
  if (!l) return;
  let how;
  if (sc.type === 'bag') how = { picks: (nx.bag ?? []).slice() };
  else {
    const list = choicesOf(sc, h);
    let i = list.findIndex((x) => x.label === l.label);
    if (i < 0) i = nx.pick ?? 0;
    how = { i, typed: l.own ?? null };
  }
  watching = { ctx: c, k, how, over: false };
  $('shelf').hidden = true;
  $('top').hidden = $('dock').hidden = false;
  $('rep').hidden = false;
  ui.after = null;
  ui.close();
  audio.start();
  play(clone(h), watching);
}
// choosing again starts the story over from that chapter, since later scenes depend on earlier choices. Endings found stay.
function pickAgain(c, k, sure) {
  if (c.now && k < c.hist.length - 1 && !sure) {
    chap = c;
    const sc = c.t.story.scenes[c.hist[k].at],
      ow = !!watching?.over;
    ui.sheet(
      T('Choose again?'),
      `<p class="note">${esc(T('You will play from chapter {n}, “{title}.” The chapters after it start over. The endings you found stay.', { n: k + 1, title: T(sc.title) }).replace(/([!?…])\.”/, '$1”'))}</p><button class="btn y big" data-a="pick2" data-k="${k}">${T('Choose again')}</button><button class="btn" data-a="${ow ? 'wback' : 'chback'}">${T(ow ? 'Back to my story' : 'Cancel')}</button>`,
      { locked: ow },
    );
    return;
  }
  watching = null;
  $('rep').hidden = true;
  hist = c.hist.slice(0, k).map(clone);
  const h = clone(c.hist[k]);
  $('shelf').hidden = true;
  $('top').hidden = $('dock').hidden = false;
  ui.after = null;
  ui.close();
  audio.start();
  play(h);
}
// after watching a chapter again: back to where the player was
function wback() {
  const w = watching;
  watching = null;
  $('rep').hidden = true;
  ui.after = null;
  ui.close();
  if (!w) return;
  const c = w.ctx;
  if (c.end) toEnd(c);
  else start(c.now, c.hist);
}
async function toEnd(c) {
  D?.kill();
  ui.cancel();
  playing = true;
  cur = null;
  hist = c.hist.map(clone);
  const t = c.t,
    st = t.story,
    s = clone(c.end),
    film = t.film,
    k = endingOf(s, st);
  goTo(t);
  inStory(t.id);
  ui.theme(t);
  ui.story = st;
  ui.hero = s.hero;
  stage.look = s.hero;
  const d = (D = new Director(stage, ui, audio, s));
  d.story = st;
  d.t = t;
  ui.voice = speak;
  $('shelf').hidden = true;
  $('top').hidden = $('dock').hidden = false;
  try {
    await ui.iris(false);
    d.ok();
    stage.clear();
    audio.bed();
    ui.hush();
    ui.stars(s.stars);
    ui.status(st.endStatus, st.endChip, '');
    d.fast = true;
    film.ending(d, s, k);
    d.fast = false;
    for (let i = 0; i < 14; i++) stage.update(0.033);
    stage.cam.safe(...ui.safe());
    stage.cam.snap();
    await ui.iris(true);
    d.ok();
    endSheet(s, st, k, null);
  } catch (e) {
    if (e !== CUT) console.error(e);
  }
}

// ---- the app tour, offered once on the first visit and kept under How to play and About
const tour = new Tour({
  face: (m) => portrait('migo', mem.hero, m),
  say: (t) => speak('migo', T(t)),
  done: () => {
    ui.hushVoice?.();
    $('bPlay')?.focus({ preventScroll: true });
  },
  pic: (k) => {
    if (k === 'choices') {
      const st = LIST[0].story,
        l = choicesOf(st.scenes[st.start], fresh(st, '', mem.hero));
      return `<div class="tmini" aria-hidden="true"><b>${T('What will you do?')}</b>${l
        .slice(0, 2)
        .map((c, i) => `<span class="ch"><i>${'AB'[i]}</i><span>${esc(T(c.label))}</span></span>`)
        .join('')}<span class="tin">${T('Or type your own move')}</span></div>`;
    }
    return `<div class="ttools" aria-hidden="true"><span><i class="ib">${$('bBook').querySelector('svg').outerHTML}</i>${T('Notebook')}</span><span><i class="ib">${REDO}</i>${T('Redo a scene')}</span><span><i class="ib">${LISTI}</i>${T('Chapters')}</span></div>`;
  },
});
function startTour() {
  if (playing || tour.on) return;
  if (mem.toured !== 1) {
    mem.toured = 1;
    keep();
  }
  audio.start();
  tour.start();
}
function offer() {
  if (mem.toured || playing || ui.covered || tour.on) return;
  mem.toured = 1;
  keep();
  ui.sheet(
    T('New here?'),
    `<div class="hi">${portrait('migo', mem.hero, 'happy')}<p>${T('Migo can show you around the game in a few quick stops.')}</p></div><button class="btn y big" data-a="tour">${T('Take the tour')}</button><button class="btn" data-close>${T('Not now')}</button>`,
  );
}

// ---- sheets
function how() {
  const li = (h, t) => `<li>${mark('good')}<div><b>${T(h)}</b>${T(t)}</div></li>`;
  ui.sheet(
    T('How to play'),
    `<ul class="li">${li('Watch', 'The family acts out the story. Tap the picture or the balloon to move faster.')}${li('Choose', 'Pick what you would do, or type your own move and tap Go.')}${li('Learn', 'Every choice ends with a safety tip. Safe choices earn a star.')}${li('Remember', 'What you pack and decide comes back later. Your notebook keeps track of it.')}${li('Try again', 'Redo a scene any time, or open Chapters to watch one again. Each story has 4 endings to find.')}</ul><button class="btn y big" data-close>${T('Got it')}</button><button class="lk tlk" data-a="tour">${T('Take the app tour with Migo')}</button>`,
  );
}
// the small cap beside a credited name shows the person's other affiliations, as in the library
const CAP =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9.5L12 5l10 4.5L12 14z"/><path d="M6.5 11.8V16c1.6 1.4 3.4 2 5.5 2s3.9-.6 5.5-2v-4.2"/><path d="M22 9.5V15"/></svg>';
const REVIEWS = () =>
  `<h3>${T('Checks and reviews')}</h3><p class="ver">${T('Version {n}, {date}', { n: VERSION.n, date: T(VERSION.date) })}</p><ul class="rv">${CHECKS.map((c) => `<li><div><b>${esc(T(c.name))}</b><small>${esc(T(c.what))}</small>${c.dated ? `<small>${esc(T('Review date: {date}', { date: c.date ? T(c.date) : T('pending') }))}</small>` : ''}${c.by ? `<small>${esc(c.by)}${c.date && !c.dated ? ', ' + esc(c.date) : ''}${c.version ? ', ' + T('version {n}', { n: esc(c.version) }) : ''}</small>` : ''}</div><span class="st${c.by ? ' ok' : ''}">${T(c.by ? 'Done' : 'Pending')}</span></li>`).join('')}</ul><p class="sm">${T('Each line stays Pending until its review is really done.')}</p>`;
function about() {
  const p = (t) => `<p>${T(t)}</p>`,
    h = (t) => `<h3>${T(t)}</h3>`;
  ui.sheet(
    T('About'),
    `<div class="ttl"><p class="sro">HANDAventures: Handling Adversities through Interactive Story Game Adventure</p><div aria-hidden="true"><p class="tlg">HANDA<i>ventures</i></p><p class="tnm"><span class="hlt">Hand</span>ling <span class="hlt">A</span>dversities through Interactive Story Game Ad<span class="hlt">venture</span></p></div></div><p class="note">${[T(settingsOf(LIST[0]).length > 1 ? 'Handaventures is a series of six choose-your-path stories about what to do before, during and after a disaster. “Handa” means ready. A child plays as Ate or Kuya, helps the family through a typhoon, a flood, an earthquake, a landslide, a fire or a school lockdown, and sees what each choice leads to.' : 'Handaventures is a series of five choose-your-path stories about what to do before, during and after a disaster. “Handa” means ready. A child plays as Ate or Kuya, helps the family through a typhoon, a flood, an earthquake, a fire or a school lockdown, and sees what each choice leads to.'), ...(settingsOf(LIST[0]).length > 1 ? [T('The typhoon, earthquake and fire stories can be played at home or at school.'), T('The typhoon and the earthquake can also be played by the sea, with a storm surge or a tsunami.')] : []), MANY ? T('Every story can be read in English, Tagalog or Taglish.') : ''].filter(Boolean).join(' ')}</p>${NOTICE ? `${h(NOTICE.head)}<p class="note o">${T(NOTICE.full)}</p>` : ''}${h('Who made it')}<ul class="li"><li><div><b>Celine Tatco</b>${T('Concept. Senior Project Associate, UPRI')}</div></li><li><div><b>Edward Andrew A. Dionido<button class="cap" data-a="aff" aria-expanded="false" aria-controls="aff" aria-label="${T('Affiliations of {who}', { who: 'Edward Andrew A. Dionido' })}">${CAP}</button></b>${T('Developed with AI assistance. Science Research Specialist II, UPRI')}<span class="aff" id="aff" hidden><b>${T('Affiliations')}</b>MS Environmental Science (Ongoing)<br>College of Professional and Graduate Studies, De La Salle University Dasmariñas</span></div></li><li><div><b>${T('Code validated by: {who}', { who: CODE.who })}</b>${CODE.note ? T(CODE.note) : ''}</div></li></ul><p class="note o"><b>${T('Subject for code and content validation.')}</b> ${T('The families, the school, the barangay and the storms in these stories are made up. The story titles are working names.')}</p>${REVIEWS()}${h('For parents and teachers')}${p('Made for children about 7 to 12 years old. Play together and talk about each choice. Lockdown at School should be previewed by a grown-up first. Players who pick an age of 9 or under get slower lines and a reminder to play with a grown-up.')}${h('Privacy')}${p('No account is needed, no AI answers the child, and nothing is sent anywhere. Once this page is open, it plays without internet. The name, the age range, the notebook and the endings stay on this device.')}<button class="btn" data-a="wipe">${T('Forget everything on this device')}</button>${h('App tour')}${p('Migo shows new players around the game in a few quick stops.')}<button class="btn" data-a="tour">${T('Take the tour')}</button>${h('Also used')}${p('three.js for the 3D pictures, and the Bowlby One and Playpen Sans typefaces. All three are free to share.')}`,
  );
}
const SW = (id, n, t, on) =>
  `<button class="opt" role="switch" aria-checked="${on}" data-a="${id}"><span>${n}<small>${t}</small></span><span class="sw"></span></button>`;
function settings() {
  const s = ui.set,
    go = playing,
    row = (n, seg) =>
      `<div class="opt" style="display:grid;justify-content:stretch;align-items:stretch;gap:8px;padding:12px 0"><span>${T(n)}</span><div class="seg">${seg}</div></div>`;
  ui.sheet(
    T(go ? 'Paused' : 'Settings'),
    `<div>${MANY ? row('Language', LANGS.map(([k, n]) => `<button type="button" data-a="lang2" data-l="${k}" aria-pressed="${lang() === k}">${n}</button>`).join('')) : ''}${SW('snd', T('Sound'), T('Voices, music and weather'), s.snd)}${voice ? SW('tts', T('Read the lines aloud'), T('Uses this device’s own voice'), s.tts) : lang() === 'en' ? '' : `<p class="opt nov">${T('This device has no Filipino voice yet, so it can’t read the lines aloud. A grown-up can look for one in the device’s settings.')}</p>`}${SW('big', T('Bigger words'), T('In balloons and choices'), s.big)}${row('Lines move on', pace())}</div>${go ? `<button class="btn y big" data-close>${T('Keep playing')}</button><div class="two">${watching ? `<button class="btn" data-a="wback">${T('Back to my story')}</button>` : `<button class="btn" data-a="back1">${T('Redo last scene')}</button>`}<button class="btn" data-a="shelf">${T('All stories')}</button></div>` : ''}`,
  );
}
// ---- the language: asked once on the first visit, then kept on the cover and in Settings
function pickLang(next) {
  afterLang = next ?? null;
  ui.sheet(
    'Choose a language',
    `<p class="lsub" lang="fil">Pumili ng wika</p>${LANGS.map(([k, n, , hi]) => `<button class="lch" data-a="lang" data-l="${k}" aria-pressed="${ui.set.lang === k}" lang="${k === 'en' ? 'en' : 'fil'}"><b>${n}</b><span>${hi}</span></button>`).join('')}`,
    { locked: !!next },
  );
}
let afterLang = null;
function useLang(l) {
  ui.set.lang = l;
  setLang(l);
  voices();
  if (young() && mem.help && voice) ui.set.tts = true;
  sets();
  if (playing) ui.relang();
  else if (!$('shelf').hidden) card();
}
function first() {
  if (playing || ui.covered || tour.on) return;
  if (MANY && !mem.set?.lang) pickLang(offer);
  else offer();
}
function act(a, b) {
  if (a === 'grown') {
    grownOk = true;
    who();
    return;
  }
  if (a === 'hero') {
    mem.hero = b.dataset.h;
    keep();
    for (const x of $('sheet').querySelectorAll('[data-h]')) x.setAttribute('aria-pressed', x === b);
    audio.sfx('pop');
    return;
  }
  if (a === 'pace') {
    ui.set.pace = b.dataset.v;
    for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b);
    sets();
    return;
  }
  if (a === 'age') {
    const was = young();
    mem.age = b.dataset.age;
    for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b);
    if (young() !== was) help(young());
    keep();
    const n = $('ageNote');
    n.classList.remove('err');
    n.textContent = young() ? ageNote() : '';
    n.hidden = !young();
    const g = $('sheet').querySelector('.seg');
    if (g) g.innerHTML = pace();
    audio.sfx('pop');
    return;
  }
  if (a === 'go') {
    if (!mem.age) {
      const n = $('ageNote');
      n.textContent = T('Tap how old you are first.');
      n.classList.add('err');
      n.hidden = false;
      $('sheet').querySelector('[data-age]').focus();
      n.scrollIntoView?.({ block: 'nearest' });
      audio.sfx('tap');
      return;
    }
    mem.name = cleanName($('plName').value);
    keep();
    const t = here();
    delete mem.runs[t.id];
    audio.start();
    grownUp(() => start(fresh(t.story, mem.name, mem.hero)));
    return;
  }
  if (a === 'withme') {
    const g = then;
    then = null;
    grownOk = false;
    ui.close();
    g?.();
    return;
  }
  if (a === 'later') {
    then = null;
    ui.close();
    return;
  }
  if (a === 'again') {
    ui.close();
    const t = here();
    start(fresh(t.story, mem.name, mem.hero));
    return;
  }
  if (a === 'back1') {
    redo();
    return;
  }
  if (a === 'shelf') {
    ui.after = null;
    ui.close();
    ui.drawIris(0);
    ui.k = ui.kT = 0;
    shelf();
    ui.iris(true);
    return;
  }
  if (a === 'nb') {
    const html = $('sheet').innerHTML;
    ui.close();
    ui.book(D.done, here().story);
    ui.after = () => {
      ui.sheet(T('The end'), '', { locked: true });
      $('sheet').innerHTML = html;
    };
    return;
  }
  if (a === 'where') {
    goTo(byId(b.dataset.w));
    keep();
    ui.after = null;
    ui.close();
    ui.drawIris(0);
    ui.k = ui.kT = 0;
    shelf();
    ui.iris(true);
    return;
  }
  if (a === 'chap') {
    const c = ctxNow();
    if (!c) return;
    audio.sfx('page');
    if (c.from === 'end') {
      const html = $('sheet').innerHTML;
      ui.close();
      chapters(c);
      ui.after = () => {
        ui.sheet(T('The end'), '', { locked: true });
        $('sheet').innerHTML = html;
      };
    } else chapters(c);
    return;
  }
  if (a === 'watch') {
    if (chap) watch(chap, +b.dataset.k);
    return;
  }
  if (a === 'pick') {
    if (chap) pickAgain(chap, +b.dataset.k);
    return;
  }
  if (a === 'pick2') {
    if (chap) pickAgain(chap, +b.dataset.k, true);
    return;
  }
  if (a === 'chback') {
    chapters(chap);
    return;
  }
  if (a === 'wback') {
    wback();
    return;
  }
  if (a === 'goon') {
    ui.after = null;
    ui.close();
    const r = chap && runOf(chap.t.id);
    if (r) grownUp(() => start(r.run, r.hist));
    return;
  }
  if (a === 'tour') {
    ui.after = null;
    ui.close();
    startTour();
    return;
  }
  if (a === 'aff') {
    const m = document.getElementById('aff');
    m.hidden = !m.hidden;
    b.setAttribute('aria-expanded', String(!m.hidden));
    return;
  }
  if (a === 'lang') {
    audio.start();
    audio.sfx('pop');
    const f = afterLang;
    afterLang = null;
    useLang(b.dataset.l);
    ui.close();
    if (f) f();
    else $('bLang').focus({ preventScroll: true });
    return;
  }
  if (a === 'lang2') {
    audio.sfx('pop');
    const back = ui.back;
    useLang(b.dataset.l);
    settings();
    ui.back = back;
    $('sheet').querySelector(`[data-l="${b.dataset.l}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (a === 'wipe') {
    if (b.dataset.sure) {
      erase();
      Object.assign(mem, { name: '', hero: 'ate', age: '', ends: {}, runs: {}, last: {}, at: 0, where: {} });
      delete mem.help;
      delete mem.toured;
      ui.close();
      shelf();
    } else {
      b.dataset.sure = 1;
      b.textContent = T('Tap again to forget the name, age, notebook and endings');
    }
    return;
  }
  if (['snd', 'tts', 'big'].includes(a)) {
    ui.set[a] = !ui.set[a];
    b.setAttribute('aria-checked', ui.set[a]);
    if (a === 'snd' && ui.set.snd) audio.start();
    sets();
  }
}
const sets = () => {
  mem.set = { ...ui.set };
  keep();
  apply();
};
function apply() {
  const l = lang(),
    put = (q, t) => {
      for (const e of document.querySelectorAll(q)) {
        const n = [...e.childNodes].find((c) => c.nodeType === 3 && c.data.trim());
        if (n) n.data = t;
      }
    };
  document.documentElement.classList.toggle('lg', !!ui.set.big);
  document.documentElement.lang = l === 'en' ? 'en' : 'fil';
  audio.set(ui.set.snd);
  if (MANY) {
    const n = LANGS.find(([k]) => k === l)[1];
    $('bLang').hidden = false;
    $('bLang').innerHTML = `${GLOBE}<span>${n}</span>`;
    $('bLang').setAttribute('aria-label', `${T('Language')}: ${n}`);
  }
  put('.tag, #load p', T('Be ready for anything.'));
  put('#bSkip', T('Skip') + ' ');
  put('#rep', T('Watching again'));
  $('bMenu').setAttribute('aria-label', T('Menu'));
  $('bBook').setAttribute('aria-label', T('Notebook'));
  $('stage').setAttribute('aria-label', T('The story, acted out'));
}

// ---- reading aloud with the device's own voice, when it has one
const low = (t) => t.toLowerCase();
let voice = null;
const SAY = {
  migo: [1.65, 1.05],
  ate: [1.45, 1.0],
  kuyaYou: [1.3, 1.0],
  tonton: [1.2, 1.02],
  isay: [1.4, 1.0],
  tanod: [0.75, 0.97],
  mama: [1.15, 0.97],
  teacher: [1.2, 0.97],
  lola: [0.95, 0.85],
  papa: [0.7, 0.95],
  kuya: [0.95, 1.05],
  radio: [0.9, 1.02],
  pa: [0.85, 0.95],
  firefighter: [0.8, 1.0],
  neighbor: [1.1, 0.97],
  n: [1.0, 0.95],
};
function voices() {
  try {
    const l = speechSynthesis.getVoices(),
      is = (re) => l.find((v) => re.test(v.lang) && v.localService) ?? l.find((v) => re.test(v.lang));
    voice =
      (lang() === 'en' ? (l.find((v) => /^en[-_]PH/i.test(v.lang)) ?? is(/^en/i)) : is(/^(fil|tl)([-_]|$)/i)) ?? null;
  } catch {
    voice = null;
  }
} // Tagalog and Taglish are read only by a Filipino voice
function speak(id, text) {
  if (!voice || !ui.set.tts || !ui.set.snd) return null;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text),
      p = SAY[id === 'you' ? (D?.run?.hero === 'kuya' ? 'kuyaYou' : 'ate') : id] ?? [1, 1];
    u.voice = voice;
    u.lang = voice.lang;
    u.pitch = p[0];
    u.rate = p[1];
    const r = new Promise((res) => {
      u.onend = u.onerror = () => res();
      setTimeout(res, 2500 + text.length * 120);
    });
    speechSynthesis.speak(u);
    ui.hushVoice = () => {
      try {
        speechSynthesis.cancel();
      } catch {
        /* already quiet */
      }
    };
    return r;
  } catch {
    return null;
  }
}

// ---- controls
function bind() {
  try {
    voices();
    speechSynthesis.addEventListener('voiceschanged', voices);
  } catch {
    /* no speech here */
  }
  ui.onRedo = redo;
  ui.onSheetAct = act;
  ui.onSheet = (on) => {
    if (playing) audio.pause(on && ui.set.snd);
  };
  $('bMenu').onclick = settings;
  $('bLang').onclick = () => {
    if (tour.on || swap) return;
    audio.start();
    audio.sfx('tap');
    pickLang();
  };
  $('bBook').onclick = () => {
    audio.sfx('page');
    ui.book(D?.run ?? cur, ui.story, {
      chap: !watching && playing && !!cur && hist.length > 0 && !D?.done ? LISTI : '',
    });
  };
  $('bSkip').onclick = (e) => {
    e.stopPropagation();
    D?.skip();
  };
  const tap = () => {
    audio.start();
    if (playing && !ui.asking) D?.tap();
  };
  $('stage').addEventListener('click', tap);
  $('bal').addEventListener('click', tap);
  let x0 = null;
  $('stage').addEventListener('pointerdown', (e) => {
    x0 = e.clientX;
    audio.start();
  });
  addEventListener('pointerup', (e) => {
    if (x0 != null && !playing && !ui.covered && !tour.on && Math.abs(e.clientX - x0) > 46)
      turn(at + (e.clientX < x0 ? 1 : -1));
    x0 = null;
  });
  addEventListener('pointercancel', () => {
    x0 = null;
  }); // the browser took the touch over, for example to scroll: forget it, so that the next tap is not read as a swipe
  addEventListener('keydown', (e) => {
    if (tour.on) return;
    if (e.key === 'Escape' && !ui.locked) ui.close();
    if (ui.covered || /INPUT|BUTTON/.test(document.activeElement?.tagName)) return;
    if (!playing) {
      if (e.key === 'ArrowRight') turn(at + 1);
      if (e.key === 'ArrowLeft') turn(at - 1);
      return;
    }
    if (ui.asking) {
      const b = $('panel').querySelectorAll('.ch')[+e.key - 1];
      b?.click();
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      D?.tap();
    }
  });
  addEventListener('resize', () => {
    stage.size();
    ui.drawIris(ui.k);
    ui.fit();
  });
  document.addEventListener('visibilitychange', () => audio.pause(document.hidden || (ui.covered && playing)));
  $('stage').addEventListener('webglcontextlost', (e) => e.preventDefault());
  $('stage').addEventListener('webglcontextrestored', () => stage.size());
}
if (typeof DEV !== 'undefined' && DEV)
  window.GAME = {
    get stage() {
      return stage;
    },
    ui,
    audio,
    mem,
    LIST,
    ALL,
    byId,
    here,
    move,
    U,
    get D() {
      return D;
    },
    get cur() {
      return cur;
    },
    get hist() {
      return hist;
    },
    get watching() {
      return watching;
    },
    tick,
    start,
    fresh,
    redo,
    shelf,
    turn,
    play,
    endingOf,
    chapters,
    ctxNow,
    ctxCover,
    watch,
    pickAgain,
    wback,
    tour,
    startTour,
    offer,
    first,
    pickLang,
    useLang,
    settings,
    how,
    about,
    who,
    T,
    get voice() {
      return voice;
    },
  };
boot();
