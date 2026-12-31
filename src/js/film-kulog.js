// How Bagyong Kulog is acted out. Every line of stories/story-typhoon.js has a place here, in order; a line with no
// cue of its own is staged by the director. Distances are in meters from the middle of each set.
import { U } from './mat.js';
import { has } from './rules.js';
import { T } from './lang.js';
import { run, brisk, radioAt, packing, torchOnTable, flashes, S, PI, toYou } from './acts.js';
const kulogBag = packing({
  flashlight: [-0.5, -0.12, 0.6],
  candle: [-0.3, -0.13, 0],
  water: [0.31, -0.13, 0],
  console: [0.5, -0.11, -0.2],
  firstaid: [-0.46, 0.15, 0.15],
  toy: [-0.22, 0.17, 0.1],
  whistle: [0.2, 0.19, 0.4],
  powerbank: [0.44, 0.16, -0.15],
});
const sheetDown = (D) => D.put('yero', -2.32, 0.36, -0.95, 0.35, 0.95, 0.12);
const kiteLine = (D) => {
  const st = D.s.thing('string');
  st.visible = true;
  st.position.set(0, 0, 0);
  const l = st.children[0],
    k = D.s.thing('kite');
  D.s.free.line = () => {
    const h = D.A('you').handPos('R');
    l.userData.span(h, k.position, 0.12);
  };
};
const family = {
  you: [-0.3, 0.15, 0.1],
  migo: [0.18, 0.42, -0.1],
  mama: [0.62, -0.1, -0.25],
  papa: [-0.92, -0.15, 0.3],
  lola: [1.16, 0.02, -0.4],
};

export default {
  cover(D) {
    D.s.place('yard');
    D.sky('gusty');
    D.s.leaves.kT = D.s.leaves.k = 0.75;
    D.on({
      ...family,
      you: [-0.34, 0.15, 0.12, { mood: 'sure' }],
      migo: [0.14, 0.34, -0.05, { mood: 'worried' }],
      mama: [0.6, -0.15, -0.3, { mood: 'worried' }],
      papa: [-0.94, -0.15, 0.32, { mood: 'sure' }],
      lola: [1.14, -0.05, -0.45, { mood: 'worried' }],
    });
    D.put('bag', -0.62, 0, 0.62, 0.25);
    const up = D.V(-3.2, 4.2, 1);
    for (const c of ['papa', 'mama', 'lola']) D.look(c, up);
    D.look('you', 'cam');
    D.look('migo', 'you');
    D.cam(D.wide(0.08, 0, { w: 2.75, h: 1.75, y: 0.8, up: 0.0, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Saturday, 7:30 AM
    morning: {
      near: 'mama',
      set(D) {
        D.s.place('sala');
        D.sky('sunny', 0, 'day');
        D.music('play');
        D.s.W.table.position.set(0.98, 0, -0.8);
        D.s.W.chairs[1].position.set(2.0, 0, -0.1);
        D.s.W.chairs[0].position.set(-2.1, 0, 0.75);
        radioAt(D, 0.72, 0.612, -0.74, -0.25);
        D.put('mug', 1.14, 0.612, -0.66);
        D.on({
          you: [0.06, -0.42, 0.95],
          lola: [-1.74, -0.86, 0.75, { low: ['sit', { h: 0.4 }], y: 0 }],
          mama: [2.0, 0.75, -1.2],
        });
        D.look('you', D.V(0.72, 0.72, -0.6));
        D.look('lola', D.V(0.5, 0.75, -0.74));
        D.cam(D.on3('radio', { w: 0.86, h: 0.8, up: 0.16, ang: -0.1, push: 0.08 }));
      },
      cues: [
        async (D, say) => {
          D.sfx('static');
          const p = say({ shot: null });
          await D.wait(3.1);
          D.cam(
            D.free([0.22, 1.12, 3.5], [0.36, 0.86, -0.5], 29, {
              to: [
                [0.12, 1.1, 3.1],
                [0.34, 0.86, -0.5],
              ],
              sec: 7,
            }),
          );
          D.act('you', 'nod');
          await p;
        },
        async (D, say) => {
          D.music('soft');
          D.look('you', null);
          const w = D.to('you', -0.95, -1.58, { v: brisk, face: PI, open: false });
          D.cam(
            D.free([-0.35, 1.3, 1.9], [-0.95, 1.22, -2.0], 36, {
              to: [
                [-0.55, 1.34, 0.75],
                [-1.0, 1.4, -2.2],
              ],
              sec: 4.5,
            }),
          );
          await w;
          D.look('you', D.V(-1.2, 2.6, -7));
          await say({ shot: null, act: 'reach', of: 'you', ao: { at: [-1.1, 1.1, -2.1], dur: 2.4 } });
        },
        async (D, say) => {
          D.to('you', -0.72, -0.98, { v: brisk, face: 0.35 });
          D.look('you', null);
          D.cam(D.free([-0.45, 1.05, 2.3], [-0.74, 0.92, -1.1], 27), 0.3);
          await D.wait(0.45);
          await say({ shot: null });
        },
        async (D, say) => {
          const w = D.to('mama', 0.1, -0.92, { v: brisk, face: 'you' });
          D.look('you', 'mama');
          D.face('you', 'mama');
          D.cam(D.free([-0.15, 1.2, 3.2], [-0.3, 0.95, -0.95], 33), 0.5);
          await w;
          D.music('play');
          await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.45, y: 0.9 }), act: 'talkB' });
        },
      ],
      hold(D) {
        D.mood('mama', 'happy');
        D.cam(D.two('you', 'mama', { pad: 0.8, h: 1.35, y: 0.95 }), 0.5);
      },
      ways: [
        {
          like: /help|tulong|ready|prepare|handa|pack|\byes\b|\boo\b|opo/,
          bond: { mama: 1 },
          you: { act: 'yay', mood: 'grin' },
          cues: [
            async (D, say) => {
              D.mood('mama', 'joy');
              D.act('mama', 'pat', { with: 'you' });
              await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.4, y: 0.95 }), act: null });
            },
          ],
        },
        {
          like: /play|laro|outside|labas|later|mamaya|\bball\b|friend|tonton/,
          bond: { mama: -1 },
          async go(D) {
            D.mood('you', 'joy');
          },
          you: async (D, say) => {
            const p = say({ shot: D.cu('you'), act: 'hop' });
            await D.wait(1.3);
            D.s.W.doorT = 1;
            D.sfx('door');
            await p;
          },
          cues: [
            async (D, say) => {
              D.to('you', 1.42, -1.72, { v: run, face: 'mama', open: false });
              D.face('mama', 1.2);
              D.mood('mama', 'worried');
              D.cam(D.group(['mama', 'you'], { pad: 0.62, h: 1.75, y: 0.95, max: 2.2 }), 0.4);
              await D.wait(1.1);
              D.cam(D.free([0.55, 1.2, 4.1], [0.78, 0.98, -1.4], 33));
              D.act('you', 'wave');
              await say({ shot: null, act: 'talkR' });
              D.to('you', 1.5, -3.0, { v: run });
              await D.wait(0.7);
              D.cam(D.cu('mama', { w: 1.05 }));
              await D.wait(0.5);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:00 PM, if the child stayed out
    play: {
      near: 'tonton',
      set(D) {
        D.s.place('yard');
        D.sky('sunny');
        D.music('play');
        D.put('can', 2.86, 0, 1.55);
        D.on({ you: [1.95, 1.3, 1.45, { open: false }], tonton: [3.62, 1.15, 'you'] });
        D.give('slip', 'you', { hand: 'R', off: [0, -0.02, 0.05] });
        D.look('you', D.V(2.86, 0.1, 1.55));
        D.look('tonton', 'you');
        D.cam(D.wide(2.8, 1.2, { w: 2.5, h: 1.6, y: 0.72, up: 0.1 }));
        radioAt(D, -0.3, 0.13, -2.1, 0.1);
      },
      cues: [
        async (D, say) => {
          D.act('you', 'throw');
          await D.wait(0.48);
          D.toss('slip', [2.8, 0.05, 1.55], 0.42, { arc: 0.35, spin: [9, 2, 0] });
          D.sfx('whoosh');
          await D.wait(0.42);
          D.sfx('can');
          D.toss('can', [3.3, 0.06, 2.15], 0.5, { arc: 0.22, spin: [2, 0, 7.8] });
          D.mood('you', 'joy');
          D.mood('tonton', 'joy');
          D.act('you', 'cheer');
          D.act('tonton', 'clap');
          const p = say({ shot: null });
          await D.wait(1.5);
          D.sky('cloudy', 4);
          D.s.leaves.kT = 0.5;
          D.music('tense');
          D.cam(
            D.free([2.6, 1.0, 5.2], [1.6, 2.4, -2], 44, {
              to: [
                [2.9, 1.1, 5.4],
                [4.2, 3.0, -2],
              ],
              sec: 6,
            }),
            0.9,
          );
          D.mood('you', 'surprised');
          D.mood('tonton', 'surprised');
          const up = D.V(1.4, 4.5, -3);
          D.look('you', up);
          D.look('tonton', up);
          await p;
        },
        async (D, say) => {
          await say({ shot: D.on3('radio', { w: 0.92, h: 0.95, up: 0.12, dy: 0.14, dx: 0.05, ang: 0.2 }) });
        },
        async (D, say) => {
          D.s.drop('kite');
          D.on({ tonton: [2.92, 1.12, -0.5] });
          D.give('kite', 'tonton', { hand: 'R', x: -0.28, y: 0.98, z: 0.16, off: [0, 0.1, 0.03] });
          D.A('you').look = D.A('tonton');
          await say({ shot: D.full('tonton', { w: 1.45, h: 1.45, abs: -0.15 }), mood: 'joy', act: null });
        },
        async (D, say) => {
          D.s.W.doorT = 1;
          D.sfx('door');
          D.on({ mama: [0.05, -1.98, 0.55, { mood: 'worried' }] });
          D.look('mama', 'you');
          D.face('you', 'mama', false);
          D.look('you', 'mama');
          await say({ shot: D.full('mama', { w: 1.7, h: 1.9, abs: 0.35 }), act: 'wave' });
        },
      ],
      hold(D) {
        D.face('you', 0.15);
        D.look('you', 'mama');
        D.face('tonton', -0.45);
        D.look('tonton', 'you');
        D.cam(D.two('you', 'tonton', { pad: 0.72, h: 1.5, y: 0.72, up: 0.06 }), 0.5);
      },
      ways: [
        {
          like: /home|uwi|bahay|mama|bye|sorry|go back|inside|loob/,
          bond: { mama: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            D.look('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.45 }), act: 'wave' });
          },
          cues: [
            async (D, say) => {
              D.to('mama', -0.22, -1.62, { v: brisk, face: 0.6 });
              const w = D.to('you', 0.52, -1.36, { v: run, face: -0.75 });
              D.cam(D.free([-0.5, 1.1, 2.9], [0.35, 0.9, -1.4], 36), 0.6);
              D.act('tonton', 'wave');
              await say({ shot: null });
              await w;
            },
            async (D, say) => {
              D.look('you', 'mama');
              D.act('mama', 'pat', { with: 'you' });
              await say({ shot: D.two('you', 'mama', { pad: 0.74, h: 1.6, y: 0.95 }), act: null });
            },
          ],
        },
        {
          like: /kite|fly|saranggola|play|laro|five|minute|sandali|stay/,
          bond: { tonton: 1, mama: -1 },
          you: { act: 'cheer', mood: 'joy' },
          cues: [
            async (D, say) => {
              const k = D.s.thing('kite');
              D.s.drop('kite');
              D.to('you', 2.55, 1.5, { v: brisk, face: 0.7 });
              const a = k.position.clone(),
                b = D.V(3.5, 3.2, -0.3);
              D.each(1.6, (u) => {
                k.position.lerpVectors(a, b, u * u * (3 - 2 * u));
                k.rotation.set(-0.3, 0.2, 0.25 * S(u * 12));
              });
              D.s.W.doorT = 1;
              D.sky('gusty', 2.5);
              D.s.leaves.kT = 0.9;
              D.cam(D.free([2.4, 0.7, 5.2], [3.0, 1.9, 0], 46), 0.4);
              await say({ c: '#1a74c9' });
              kiteLine(D);
            },
            async (D, say) => {
              D.A('you').holdR = null;
              D.act('you', 'tug', { hold: true });
              D.mood('you', 'afraid');
              D.look('you', D.s.thing('kite').position);
              const k = D.s.thing('kite');
              let t = 0;
              D.s.free.kite = (dt) => {
                t += dt;
                k.position.x = D.X + 3.5 + 0.3 * S(t * 2.3);
                k.position.y = 3.25 + 0.25 * S(t * 3.1);
                k.rotation.z = 0.5 * S(t * 4.4);
              };
              await say({
                shot: D.free([1.6, 0.75, 4.3], [2.9, 1.7, 0.4], 44, {
                  to: [
                    [1.9, 0.7, 4.0],
                    [2.9, 1.8, 0.4],
                  ],
                  sec: 5,
                }),
              });
            },
          ],
        },
      ],
    },
    kite: {
      near: 'tonton',
      set(D) {
        D.s.place('yard');
        D.sky('gusty');
        D.music('tense');
        D.s.leaves.kT = D.s.leaves.k = 0.9;
        D.on({ you: [2.35, 1.62, 0.55, { mood: 'afraid' }], tonton: [1.7, 1.45, 0.75, { mood: 'worried' }] });
        const k = D.put('kite', 3.15, 3.1, -0.3, 0.2);
        kiteLine(D);
        D.act('you', 'tug', { hold: true });
        D.A('you').look = k;
        D.A('tonton').look = k;
        D.cam(D.free([1.2, 0.65, 4.9], [2.9, 2.4, 0.2], 48));
      },
      cues: [
        async (D, say) => {
          const k = D.s.thing('kite'),
            a = k.position.clone(),
            b = D.V(3.42, 4.28, 0.36);
          const p = D.each(1.9, (u) => {
            const e = u * u * (3 - 2 * u);
            k.position.lerpVectors(a, b, e);
            k.position.x += 0.35 * S(u * 9) * (1 - u);
            k.rotation.set(0.1, 0.1, 0.9 * S(u * 8) * (1 - u) - 0.5 * u);
          });
          D.sfx('flap');
          D.cam(
            D.free([1.5, 0.75, 4.6], [3.2, 3.5, 0.2], 46, {
              to: [
                [1.7, 0.9, 4.2],
                [3.4, 3.9, 0.2],
              ],
              sec: 3,
            }),
            0.5,
          );
          const q = say({ shot: null });
          await p;
          D.sfx('zap');
          D.s.env.flash();
          D.act('you', 'stumble');
          await q;
        },
        async (D, say) => {
          const f = D.put('frond', 5.55, 3.75, -1.0, 0.4, 0, 0.5);
          D.s.gust = 0.5;
          D.cam(D.free([4.3, 0.9, 4.6], [5.55, 3.15, -1.2], 48));
          await say({ sec: 0.85, c: '#8a5a2b' });
          f.visible = true;
          const a = f.position.clone(),
            b = D.V(2.75, 0.05, 2.15);
          D.each(0.85, (u) => {
            f.position.lerpVectors(a, b, u);
            f.position.y = a.y + (b.y - a.y) * u * u;
            f.rotation.set(0.3 * S(u * 7), 0.4 + u * 1.2, 0.5 * (1 - u));
          }).then(() => {
            D.sfx('thud');
            D.shake(1.1);
            for (const c of ['you', 'tonton']) {
              D.mood(c, 'surprised');
              D.act(c, 'wobble');
            }
          });
          D.cam(D.free([2.1, 1.75, 5.6], [2.2, 0.72, 1.6], 36), 0.25);
          await D.wait(0.9);
        },
        { shot: undefined },
        async (D, say) => {
          D.s.gust = 0;
          D.face('tonton', 0.9);
          D.A('tonton').look = D.A('you');
          await say({ shot: D.cu('tonton', { abs: 0.15, w: 1.0 }), act: 'point', ao: { at: [3.3, 2.4, 0.4] } });
        },
        async (D, say) => {
          D.look('you', D.s.thing('kite').position);
          D.sfx('zap');
          await say({ shot: D.free([2.0, 0.55, 3.5], [2.55, 1.7, 1.2], 44), mood: 'afraid', act: null });
        },
      ],
      hold(D) {
        D.cam(D.free([1.3, 0.75, 5.4], [2.6, 1.95, 0.6], 48), 0.6);
      },
      ways: [
        {
          like: /let go|let it go|bitaw|drop|leave|iwan|home|uwi|run|takbo|safe|away|layo/,
          bond: { tonton: 1, mama: 1 },
          async go(D) {
            D.A('you').release('tug');
            delete D.s.free.line;
            const st = D.s.thing('string').children[0],
              h = D.A('you').handPos('R'),
              k = D.s.thing('kite').position;
            D.each(0.8, (u) => {
              const e = h.clone();
              e.y = Math.max(0.04, h.y * (1 - u * u));
              e.x += u * 0.4;
              st.userData.span(e, k, 0.12 + u * 0.5);
            });
          },
          you: async (D, say) => {
            D.face('you', 'tonton');
            D.look('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.75, h: 1.4 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.hands('you', 'tonton');
              D.s.W.doorT = 1;
              D.on({ mama: [-0.25, -1.62, 0.6, { mood: 'worried' }] });
              D.handsEnd();
              D.to('you', 0.42, -1.36, { v: run, face: -0.8 });
              D.wait(0.5).then(() => D.to('tonton', 1.06, -1.15, { v: run, face: -0.7 }));
              D.cam(D.free([-0.2, 1.1, 4.0], [0.55, 0.85, -1.1], 36), 0.5);
              await say({ shot: null });
              await D.until(() => !D.A('you').moving && !D.A('tonton').moving, 4);
            },
            async (D, say) => {
              D.look('you', 'mama');
              D.look('tonton', 'mama');
              await say({ shot: D.group(['you', 'mama', 'tonton'], { pad: 0.66, h: 1.6, y: 0.9 }), act: 'heart' });
              D.act('mama', 'pat', { with: 'you' });
              await D.wait(0.6);
            },
          ],
        },
        {
          like: /pull|hila|tug|free|get it|kunin|climb|akyat|stick|tanggal|kable|kawad|wire/,
          bond: { tonton: 0 },
          you: { mood: 'sure', act: null },
          cues: [
            async (D, say) => {
              D.A('you').release('tug');
              D.act('you', 'tug', { hold: true });
              D.sfx('zap');
              D.s.env.flash();
              D.on({ kuya: [-0.9, 1.9, 1.4, { mood: 'afraid', open: false }] });
              const w = D.to('kuya', 1.62, 2.02, { v: 3.2, face: 'you', open: 1.2 });
              D.to('tonton', 2.55, 0.92, { v: run }).then(() => D.to('tonton', 3.15, 1.15, { v: run, face: 'you' }));
              D.cam(D.free([1.5, 1.0, 5.6], [2.05, 1.0, 1.6], 37), 0.3);
              await w;
              D.look('you', 'kuya');
              await say({ shot: D.cu('kuya', { abs: 0.2, w: 1.1 }), act: 'open' });
            },
            async (D, say) => {
              D.A('you').release('tug');
              delete D.s.free.line;
              D.s.thing('string').visible = false;
              D.mood('you', 'worried');
              D.s.W.doorT = 1;
              D.on({ mama: [-0.28, -1.62, 0.6, { mood: 'worried' }] });
              D.to('you', 0.38, -1.38, { v: run, face: -0.7 });
              D.wait(0.45).then(() => D.to('tonton', 0.92, -1.15, { v: run, face: -0.6 }));
              D.wait(0.95).then(() => D.to('kuya', 1.52, -1.3, { v: 2.8, face: -0.6 }));
              D.cam(D.free([0.3, 1.15, 4.8], [0.62, 0.92, -1.2], 36), 0.6);
              await say({ shot: null });
              await D.until(() => !D.A('you').moving, 4);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ packing
    gobag: {
      near: 'mama',
      ...kulogBag.acts,
      set(D) {
        D.s.place('sala');
        D.sky('sunny', 0, 'day');
        D.music('play');
        kulogBag.lay(D);
        D.on({ you: [-0.4, -0.52, 0.25], mama: [0.42, -0.58, -0.25], migo: [-0.98, -0.18, 0.75] });
        D.cam(D.wide(0, -0.2, { w: 1.75, h: 1.65, y: 0.88, up: 0.14 }));
        D.look('you', D.s.thing('bag').position);
        D.look('migo', D.s.thing('bag').position);
      },
      cues: [
        async (D, say) => {
          D.act('mama', 'pat', {});
          await say({ shot: D.wide(0, -0.2, { w: 1.6, h: 1.5, y: 0.9, up: 0.14 }), act: 'talkR' });
        },
        { act: 'talkB', shot: undefined },
        async (D, say) => {
          D.look('you', D.V(0, 0.65, 0.2));
          await say({ shot: D.cu('you', { abs: 0.1, w: 0.95 }) });
        },
      ],
    },
    quickbag: {
      near: 'mama',
      ...kulogBag.acts,
      set(D) {
        D.s.place('sala');
        D.sky('gusty', 0, 'grey');
        D.music('tense');
        D.s.leaves.kT = 0;
        kulogBag.lay(D);
        D.on({ you: [-0.4, -0.52, 0.25], mama: [0.42, -0.58, -0.25, { mood: 'worried' }], papa: [1.45, -0.9, -0.9] });
        D.act('papa', 'reach', { at: [1.5, 1.3, -2.1], hold: true });
        D.cam(D.wide(0.1, -0.2, { w: 1.9, h: 1.7, y: 0.88, up: 0.14 }));
      },
      cues: [
        { act: 'talkB' },
        async (D, say) => {
          await say({ shot: D.wide(0, -0.2, { w: 1.5, h: 1.45, y: 0.9, up: 0.16 }), act: 'talkR' });
        },
      ],
    },
    // ------------------------------------------------ 2:00 PM, helping at home
    yard: {
      near: 'papa',
      set(D) {
        D.s.place('yard');
        D.sky('sunny');
        D.music('tense');
        D.s.W.loose.visible = false;
        D.put('pot', -0.62, 0, -0.78);
        D.put('pot2', 1.2, 0, -1.72);
        D.put('bike', -1.95, 0, -1.72, 0.06, 0.1);
        D.put('ball', 0.3, 0, 0.18);
        D.put('truck', -1.12, 0, -0.3, 0.7);
        D.put('ladder', 2.34, 0, -1.4, 0, -0.262);
        radioAt(D, -0.42, 0.13, -2.1, 0.15);
        D.on({ you: [0.46, -0.46, 0.35], migo: [0.92, -0.24, 0.1], papa: [1.72, -0.95, -0.5] });
        D.give('rope', 'papa', { hand: 'L', off: [0, -0.06, 0.04], rx: 1.2 });
        D.cam(D.on3('radio', { w: 1.15, h: 1.05, up: 0.1, dy: 0.18, dx: 0.02, ang: -0.12 }));
        D.s.W.doorT = D.s.W.doorK = 1;
        D.s.W.glow.visible = false;
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.sky('cloudy', 2.5);
          D.s.leaves.kT = 0.55;
          D.s.gust = 0.25;
          const up = D.V(-3.2, 3.8, -1.6);
          D.look('you', up);
          D.look('migo', up);
          D.look('papa', up);
          await say({
            shot: D.free([-0.2, 0.9, 4.6], [-2.4, 2.2, -1.6], 46, {
              to: [
                [-0.8, 1.0, 4.3],
                [-2.9, 3.0, -1.6],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          D.s.gust = 0;
          await say({
            shot: D.full('papa', { w: 1.55, h: 1.95, abs: 0.05, dx: 0.12 }),
            act: 'point',
            ao: { at: [2.0, 2.7, -2.2] },
          });
        },
        { act: 'hop', mood: 'joy' },
      ],
      hold(D) {
        D.look('you', 'papa');
        D.look('papa', 'you');
        D.cam(D.group(['you', 'migo', 'papa'], { pad: 0.66, h: 1.75, y: 0.92 }), 0.6);
      },
      ways: [
        {
          like: /bring|pot|plant|toy|bike|laruan|halaman|loose|inside|carry|buhat|pasok|ligpit/,
          bond: { papa: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'migo');
            await say({ shot: D.two('you', 'migo', { pad: 0.72, h: 1.3, y: 0.62 }), act: 'wave' });
          },
          cues: [
            async (D, say) => {
              D.cam(D.free([0.25, 1.35, 4.9], [0.12, 0.74, -1.1], 37), 0.5);
              const p = say({ shot: null });
              D.to('migo', 0.36, 0.06, { v: brisk, face: -0.4 }).then(async () => {
                await D.act('migo', 'pick', { dur: 0.7 });
                D.give('ball', 'migo', { both: true, gap: 0.1, off: [0, -0.1, 0.05] });
                D.to('migo', 0.22, -1.95, { v: brisk });
              });
              await D.to('you', -0.42, -0.62, { v: run, face: -0.9 });
              await D.act('you', 'pick', { dur: 0.7 });
              D.give('pot', 'you', { both: true, gap: 0.12, y: 0.5, off: [0, -0.12, 0.06] });
              D.sfx('pick');
              await D.to('you', -0.1, -1.98, { v: 1.35 });
              D.hide('pot', 'ball', 'truck', 'pot2', 'bike');
              D.off('you', 'migo');
              D.sfx('tap');
              await D.wait(0.5);
              D.on({ you: [-0.06, -1.95, 0.2, { mood: 'joy' }], migo: [0.36, -2.0, 0.1, { mood: 'joy' }] });
              D.to('you', 0.42, -0.62, { v: brisk, face: 'papa' });
              D.to('migo', 0.96, -0.44, { v: brisk, face: 'papa' });
              await p;
              await D.wait(0.5);
            },
            async (D, say) => {
              D.mood('papa', 'grin');
              D.face('papa', -0.55);
              await say({ shot: D.group(['you', 'migo', 'papa'], { pad: 0.62, h: 1.75, y: 0.9 }), act: 'yay' });
              D.act('migo', 'cheer');
              D.act('you', 'clap');
            },
          ],
        },
        {
          like: /climb|ladder|hagdan|akyat|roof|bubong|up there/,
          bond: { papa: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.cu('you'), act: 'yay' });
            await p;
          },
          cues: [
            async (D, say) => {
              D.cam(D.free([2.9, 1.25, 3.0], [2.05, 1.02, -1.3], 38));
              await D.to('you', 2.34, -1.02, { v: run, face: PI, open: false });
              D.act('you', 'reach', { at: [2.47, 1.3, -1.75], both: true, at2: D.V(2.21, 1.2, -1.72), hold: true });
              await D.each(0.9, (u) => {
                D.A('you').pos.y = 0.62 * u;
                D.A('you').pos.z = -1.02 - 0.12 * u;
              });
              D.s.gust = 1.1;
              D.s.leaves.kT = 1;
              D.sfx('whoosh2');
              D.act('you', 'stumble', { dur: 1.6 });
              D.mood('you', 'afraid');
              D.mood('papa', 'afraid');
              D.to('papa', 1.62, -0.98, { v: 2.4, face: 'you', open: 1.2 });
              await D.wait(0.9);
              D.A('you').release();
              await D.each(0.5, (u) => {
                D.A('you').pos.y = 0.62 * (1 - u);
                D.A('you').pos.z = -1.14 + 0.32 * u;
              });
              D.s.gust = 0;
              D.face('you', -0.7);
              D.look('you', 'papa');
              D.mood('you', 'worried');
              await say({ shot: D.two('papa', 'you', { pad: 0.85, h: 1.8, y: 0.92, ang: 0.1 }), act: 'shake' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 8:00 PM
    evening: {
      near: 'migo',
      set(D) {
        D.s.place('sala');
        D.sky('night', 0, 'lit');
        D.music('storm');
        D.s.W.table.position.set(0.55, 0, -0.95);
        D.s.W.chairs[1].position.set(1.75, 0, -0.6);
        D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
        radioAt(D, 0.46, 0.612, -0.92, -0.2);
        D.put('bag', -0.78, 0, -0.18, 0.35);
        D.put('truck', 0.3, 0.02, 0.52, 0.4);
        D.on({
          you: [-0.26, 0.1, 0.35],
          migo: [0.28, 0.22, -0.1, { low: ['sit', { h: 0.02 }] }],
          lola: [-1.74, -0.86, 0.75, { low: ['sit', { h: 0.4 }] }],
          mama: [0.98, -0.42, -0.45],
          papa: [1.45, 0.05, -0.65],
        });
        flashes(D, 7);
        D.cam(D.wide(0.2, 0, { w: 2.5, h: 1.9, y: 0.98, up: 0.05 }));
      },
      cues: [
        { act: 'talkR', shot: undefined },
        async (D, say) => {
          const p = say({ shot: D.on3('radio', { w: 1.05, h: 0.9, up: 0.22, ang: 0.28 }) });
          await D.wait(3.2);
          D.cam(D.wide(0.35, -0.1, { w: 2.2, h: 1.8, y: 0.95, up: 0.05 }));
          D.eyes(D.V(0.46, 0.75, -0.92));
          D.mood('mama', 'worried');
          await p;
        },
        async (D, say) => {
          D.s.env.flash();
          D.sfx('thunder');
          D.s.gust = 0.5;
          const w = D.V(-1.0, 1.7, -2.4);
          D.eyes(w);
          await say({
            shot: D.free([-0.55, 1.35, 1.3], [-1.02, 1.55, -2.2], 38, {
              to: [
                [-0.75, 1.42, 0.35],
                [-1.05, 1.6, -2.2],
              ],
              sec: 5,
            }),
          });
          D.cam(D.wide(0.15, 0.05, { w: 1.9, h: 1.7, y: 0.92, up: 0.04 }));
          await D.wait(0.5);
        },
        async (D, say) => {
          U.power.value = 0;
          D.sky('night', 0, 'dark');
          D.s.light.a = null;
          D.s.env.lampA.intensity = 0;
          D.music('hush');
          for (const c of ['you', 'migo', 'mama', 'papa', 'lola']) D.mood(c, 'surprised');
          await say({ shot: null, c: '#1b2a4a' });
        },
        { shot: null },
        async (D, say) => {
          const m = D.A('migo');
          m.low(null);
          D.s.hide('truck');
          await D.to('migo', 0.16, 0.16, { v: run, face: 'you' });
          D.face('you', 'migo');
          D.mood('you', 'worried');
          if ((D.run.bond.migo ?? 1) >= 2) D.act('migo', 'hug', { with: 'you', dur: 4 });
          else D.act('migo', 'shiver', { dur: 3 });
          D.music('storm');
          await say({ shot: D.two('you', 'migo', { pad: 0.78, h: 1.3, y: 0.66 }), act: null });
        },
        async (D, say) => {
          await D.to('you', -0.52, 0.02, { v: brisk, face: -0.9 });
          D.s.thing('bag').userData.openT = 1;
          D.act('you', 'pick', { dur: 2.6 });
          D.look('you', D.s.thing('bag').position);
          await say({ shot: D.free([-0.2, 0.95, 2.9], [-0.55, 0.55, -0.1], 32), act: null });
          D.mood('you', 'sad');
          D.look('you', 'migo');
          D.face('you', 'migo');
        },
      ],
      hold(D) {
        D.cam(D.two('you', 'migo', { pad: 0.85, h: 1.35, y: 0.68 }), 0.5);
        D.look('you', 'migo');
      },
      way: (c) => c.light,
      ways: {
        flash: {
          like: /flash ?light|torch|go bag|\bbag\b|ilaw/,
          bond: { migo: 1 },
          async go(D) {
            D.s.thing('bag').userData.openT = 1;
            D.look('you', D.s.thing('bag').position);
            await D.act('you', 'pick', { dur: 0.9 });
            D.give('flashlight', 'you', { hand: 'R', y: 0.6, z: 0.22 });
            D.used('flashlight', 'Lit up the room in the brownout.');
          },
          you: { act: null, mood: 'happy' },
          cues: [
            async (D, say) => {
              D.torch('flashlight', [-0.15, 2.3, -2.1]);
              D.glow('a', { p: [-0.05, 1.5, 0.75], c: '#ffe8b8', i: 4.6, d: 6.5 });
              D.music('soft');
              await say({ shot: D.free([0.1, 0.95, 4.3], [-0.05, 1.1, -0.2], 34), c: '#ffc400' });
            },
            async (D, say) => {
              D.eyes(D.V(-0.15, 2.1, -2.1));
              for (const c of ['migo', 'mama', 'papa', 'lola']) D.mood(c, 'happy');
              await say({ shot: D.wide(0.1, 0, { w: 2.5, h: 1.9, y: 1.0, up: 0.03 }) });
            },
            async (D, say) => {
              D.look('migo', 'you');
              await say({ shot: D.two('you', 'migo', { pad: 0.8, h: 1.35, y: 0.68 }), mood: 'joy', act: 'cheer' });
            },
          ],
        },
        candle: {
          like: /candle|kandila|match|posporo|sindi/,
          bond: { migo: 0 },
          async go(D) {
            const w = D.to('you', -0.58, -1.62, { v: brisk, face: PI, open: false });
            D.cam(D.free([0.35, 1.35, 1.2], [-0.45, 1.08, -1.9], 36), 0.5);
            await w;
            D.put('candle', -0.66, 0.992, -2.1);
            D.act('you', 'reach', { at: [-0.66, 1.12, -2.08], dur: 1.2 });
            await D.wait(0.5);
            D.sfx('match');
            D.s.thing('candle').userData.lit(true);
            D.glow('b', { p: [-0.66, 1.25, -1.8], c: '#ffa64a', i: 3.6, d: 4.5, flick: 1 });
          },
          you: async (D, say) => {
            D.face('you', 0.5);
            await say({ shot: null, act: null });
          },
          cues: [
            async (D, say) => {
              D.sfx('whoosh');
              D.s.gust = 0.8;
              D.mood('you', 'surprised');
              D.to('you', -1.18, -1.5, { v: brisk, face: 1.15 });
              D.look('you', D.s.thing('candle').position);
              await say({
                shot: D.free([-0.1, 1.22, -0.1], [-0.72, 1.16, -2.0], 38, {
                  to: [
                    [-0.22, 1.2, -0.45],
                    [-0.72, 1.16, -2.0],
                  ],
                  sec: 5,
                }),
              });
            },
            async (D, say) => {
              D.cam(D.free([0.25, 1.3, 1.5], [-0.75, 1.02, -1.7], 36), 0.4);
              D.to('you', -1.25, -1.15, { v: brisk, face: 0.9 });
              await D.to('mama', -0.48, -1.42, { v: run, face: PI, open: false });
              D.act('mama', 'bow', { dur: 1.3 });
              D.sfx('blow');
              await D.wait(0.5);
              D.s.thing('candle').userData.lit(false);
              D.s.light.b = null;
              D.face('mama', -0.35);
              await say({ shot: D.two('you', 'mama', { pad: 0.85, h: 1.55, y: 0.95 }), act: 'shake' });
            },
            async (D, say) => {
              D.to('mama', 0.1, -1.45, { v: brisk, face: 0.2 }).then(() => {
                D.give('flashlight', 'mama', { hand: 'R', z: 0.22 });
                D.torch('flashlight', [0.2, 2.3, -2.1]);
                D.glow('a', { p: [0, 1.5, 0.4], c: '#ffe8b8', i: 4.4, d: 6.5 });
                D.sfx('click');
              });
              await say({ shot: D.wide(-0.2, -0.6, { w: 2.3, h: 1.8, y: 1.0, up: 0.04 }) });
            },
          ],
        },
        phone: {
          like: /phone|cellphone|cell|selpon|\bcp\b|screen|mobile/,
          bond: { mama: 0 },
          async go(D) {
            D.give('phone', 'mama', { hand: 'R', z: 0.24 });
            D.s.thing('phone').userData.lit(true);
            D.glow('b', { on: 'mama', c: '#cfe8ff', i: 2.4, d: 4.5, y: 0.1 });
            D.look('you', 'mama');
            await D.to('you', 0.42, -0.44, { v: brisk, face: 'mama' });
          },
          you: async (D, say) => {
            await say({ shot: D.two('you', 'mama', { pad: 0.85, h: 1.55, y: 0.92 }), act: 'talkR' });
          },
          cues: [
            async (D, say) => {
              D.s.hold(D.A('you'), 'phone', { hand: 'R', y: 0.62, z: 0.24 });
              D.glow('b', { on: 'you', c: '#cfe8ff', i: 3.0, d: 5, y: 0.15 });
              await say({ shot: D.cu('mama', { w: 1.05 }), act: 'talkL' });
            },
            async (D, say) => {
              D.to('papa', 0.55, -1.42, { v: brisk, face: 0.1 }).then(() => {
                D.give('flashlight', 'papa', { hand: 'R', z: 0.24 });
                D.torch('flashlight', [0.3, 2.3, -2.1]);
                D.glow('a', { p: [0.1, 1.5, 0.4], c: '#ffe8b8', i: 4.4, d: 6.5 });
                D.sfx('click');
              });
              await say({ shot: D.wide(0.35, -0.5, { w: 2.4, h: 1.85, y: 1.0, up: 0.04 }) });
            },
          ],
        },
      },
    },
    // ------------------------------------------------ 10:30 PM
    bang: {
      near: 'migo',
      set(D, s) {
        D.s.place('sala');
        U.power.value = 0;
        D.sky('night', 0, 'dark');
        D.music('storm');
        D.s.W.table.position.set(0.55, 0, -0.95);
        D.s.W.chairs[1].position.set(1.75, 0, -0.6);
        torchOnTable(D, 0.45, -0.85);
        D.on({
          you: [-0.36, 0.14, 0.35, { low: ['sit', { h: 0.02 }] }],
          migo: [0.14, 0.24, -0.1, { low: ['sit', { h: 0.02 }] }],
          mama: [0.72, -0.36, -0.35],
          papa: [1.28, -0.28, -0.6],
        });
        D.put('bag', -0.95, 0, -0.25, 0.4);
        if (has(s, 'powerbank')) {
          D.give('phone', 'mama', { hand: 'R', z: 0.26, y: 0.84 });
          D.s.thing('phone').userData.lit(true);
        }
        if (has(s, 'toy')) D.give('toy', 'migo', { both: true, gap: 0.07, y: 0.3, z: 0.17, off: [0, -0.05, 0] });
        flashes(D, 5);
        D.cam(D.wide(0.25, 0, { w: 2.2, h: 1.75, y: 0.82, up: 0.06 }));
      },
      cues: [
        async (D, say) => {
          D.used('powerbank', 'Kept Mama’s phone charged for the barangay’s text alerts.');
          D.look('mama', 'you');
          await say({ shot: D.cu('mama', { w: 1.05, h: 0.95, dy: -0.12 }), act: null });
        },
        async (D, say) => {
          D.s.gust = 0.8;
          D.s.W.curt.forEach((c) => (c.visible = true));
          D.eyes(D.V(-1, 1.8, -2.4));
          await say({
            shot: D.free([0.0, 1.0, 3.7], [-0.45, 1.15, -1.4], 36, {
              to: [
                [-0.2, 1.05, 3.0],
                [-0.6, 1.25, -1.6],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          D.s.env.flash();
          D.s.rattle = 1;
          const t0 = D.s.W.lampG;
          D.each(1.2, (u) => {
            t0.position.x = 0.04 * S(u * 40) * (1 - u);
          });
          for (const c of ['you', 'migo', 'mama', 'papa']) {
            D.mood(c, 'surprised');
          }
          D.act('you', 'cheeks');
          D.A('mama').holdR || D.act('mama', 'open');
          D.act('papa', 'open');
          await say({ shot: D.wide(0.2, 0, { w: 2.3, h: 1.8, y: 0.85, up: 0.05, push: 0.16 }), sec: 1.5 });
        },
        async (D, say) => {
          D.eyes(D.V(-2.6, 1.6, -1.6));
          await say({ shot: D.group(['you', 'migo'], { pad: 0.9, h: 1.25, y: 0.52 }) });
        },
        async (D, say) => {
          const m = D.A('migo');
          m.low(null);
          D.A('you').low(null);
          if (D.s.holds.some((h) => h.id === 'toy')) D.s.hide('toy');
          await D.wait(0.5);
          await D.to('migo', -0.3, -0.52, { v: run, face: 0.2 });
          D.look('migo', 'you');
          D.face('you', 'migo', false);
          D.look('you', 'migo');
          await say({
            shot: D.free([0.25, 1.0, 2.5], [-0.42, 0.85, -0.9], 36),
            act: 'point',
            ao: { at: [-1.0, 1.4, -2.1] },
          });
        },
      ],
      hold(D) {
        D.face('you', 0.25);
        D.look('you', 'migo');
        D.cam(D.free([0.3, 1.1, 3.6], [-0.4, 0.88, -0.6], 35), 0.5);
      },
      ways: [
        {
          like: /room|kwarto|kuwarto|away|layo|middle|gitna|hide|safe|lola|inside|stay/,
          bond: { migo: 1, lola: 1 },
          you: async (D, say) => {
            D.to('migo', -0.02, -0.4, { v: 1.2, face: -0.8 });
            await D.to('you', -0.62, -0.24, { v: brisk, face: 0.9 });
            D.look('migo', 'you');
            await say({ shot: D.two('you', 'migo', { pad: 0.78, h: 1.3, y: 0.66 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.hands('you', 'migo');
              D.to('you', -2.1, -0.88, { v: 1.2 });
              D.to('migo', -1.75, -0.8, { v: 1.2 });
              D.cam(D.free([-0.2, 1.1, 3.0], [-1.5, 0.85, -0.9], 36), 0.5);
              await D.wait(1.5);
              D.handsEnd();
              const toy = has(D.run, 'toy');
              D.jump('room', 'night', 'dark', {
                you: [-0.24, 0.3, 0.35, { low: ['sit', { h: 0.02 }] }],
                migo: [0.22, 0.42, -0.1, { low: ['sit', { h: 0.02 }] }],
                lola: [0.62, 0.0, -0.45, { low: ['sit', { h: 0.13 }] }],
              });
              U.power.value = 0;
              D.put('flashlight', -0.62, 0.05, 0.15, 0, -PI / 2);
              D.s.thing('flashlight').userData.lit(true);
              D.glow('a', { p: [-0.15, 1.35, 0.75], c: '#ffe2a8', i: 4.6, d: 5.5 });
              if (toy) {
                D.give('toy', 'migo', { both: true, gap: 0.07, y: 0.3, z: 0.17, off: [0, -0.05, 0] });
                D.used('toy', 'Kept Migo company in the small room.');
              }
              D.music('soft');
              await say({ shot: D.group(['you', 'migo', 'lola'], { pad: 0.8, h: 1.35, y: 0.5 }) });
            },
            async (D, say) => {
              D.mood('migo', 'happy');
              D.mood('you', 'happy');
              await say({ shot: D.cu('lola', { abs: -0.1, w: 1.05 }), act: 'talkL' });
              D.cam(D.group(['you', 'migo', 'lola'], { pad: 0.8, h: 1.35, y: 0.5 }), 0.6);
            },
          ],
        },
        {
          like: /peek|look|window|silip|tingin|bintana|see|check/,
          bond: { migo: 0, mama: -1 },
          you: { act: 'nod', mood: 'surprised' },
          cues: [
            async (D, say) => {
              D.hands('you', 'migo');
              D.to('you', -1.15, -1.62, { v: brisk, face: PI, open: false });
              await D.to('migo', -0.68, -1.6, { v: brisk, face: PI, open: false });
              D.handsEnd();
              D.cam(D.free([-0.9, 1.15, 0.9], [-0.95, 1.3, -2.2], 40), 0.4);
              await D.wait(0.5);
              const y = D.put('yero', 1.6, 1.9, -4.2, 0.4, 0.3, 0.2);
              const a = y.position.clone(),
                b = D.V(-2.2, 1.35, -2.75);
              D.s.env.flash();
              D.sfx('whoosh2');
              await D.each(0.75, (u) => {
                y.position.lerpVectors(a, b, u);
                y.rotation.set(0.3 + u * 5, 0.4 + u * 2, 0.2 + u * 6);
              });
              D.sfx('bang');
              D.shake(1.4);
              D.ui.burst(T('BANG!'), { a: 5 });
              for (const c of ['you', 'migo']) {
                D.mood(c, 'afraid');
                D.act(c, 'stumble');
              }
              await D.wait(0.5);
              await D.to('mama', -0.35, -0.85, { v: 3, face: -1.0 });
              D.to('you', -1.02, -0.72, { v: run, face: 0.5 });
              D.to('migo', -0.66, -0.42, { v: run, face: 0.2 });
              await say({ shot: D.group(['you', 'migo', 'mama'], { pad: 0.72, h: 1.6, y: 0.88 }), act: 'open' });
            },
            async (D, say) => {
              D.jump('yard', 'morning', null, {});
              D.s.W.debris.visible = true;
              D.s.W.loose.visible = false;
              D.music('soft');
              sheetDown(D);
              D.on({
                you: [-1.42, -0.62, -1.1, { mood: 'surprised' }],
                papa: [-0.78, -0.8, -1.2, { mood: 'worried' }],
              });
              D.eyes(D.V(-2.35, 0.4, -0.9));
              await say({
                shot: D.free([-1.2, 1.15, 3.9], [-1.62, 0.78, -0.8], 34, {
                  to: [
                    [-1.35, 1.1, 3.5],
                    [-1.68, 0.76, -0.8],
                  ],
                  sec: 6,
                }),
              });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Sunday, 1:00 AM
    eye: {
      near: 'lola',
      set(D) {
        D.s.place('yard');
        U.power.value = 0;
        D.sky('eye');
        D.music('hush');
        D.s.W.loose.visible = false;
        D.s.W.debris.visible = true;
        D.s.W.debris.children[0].children.at(-1) && 0;
        D.cam(
          D.free([-1.9, 0.9, 5.6], [-1.2, 2.2, -2.2], 46, {
            to: [
              [0.6, 1.1, 5.4],
              [0.2, 2.5, -2.2],
            ],
            sec: 9,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.jump('sala', 'eye', 'hush', {
            you: [-0.92, -1.52, PI, { open: false }],
            lola: [-1.74, -0.8, 0.75, { low: ['sit', { h: 0.4 }], mood: 'sleepy' }],
            migo: [1.02, -0.02, -0.5, { low: ['sit', { h: 0.02 }], mood: 'sleepy' }],
            mama: [1.5, -0.2, -0.6, { low: ['sit', { h: 0.02 }], mood: 'sleepy' }],
          });
          D.s.W.chairs[0].position.set(-2.3, 0, 0.9);
          D.s.W.chairs[1].position.set(2.35, 0, 0.6);
          U.power.value = 0;
          D.s.W.table.position.set(0.75, 0, -1.3);
          torchOnTable(D, 1.02, -1.25);
          D.s.light.a.i = 2.6;
          radioAt(D, 0.56, 0.612, -1.16, -0.2);
          D.look('you', D.V(-1.2, 3.2, -7));
          D.cam(
            D.free([-0.5, 1.3, 1.0], [-1.0, 1.45, -2.2], 38, {
              to: [
                [-0.7, 1.35, 0.3],
                [-1.05, 1.6, -2.2],
              ],
              sec: 5,
            }),
          );
          await D.wait(1.2);
          await say({ shot: null, act: null });
          D.face('you', 0.4);
          D.look('you', null);
        },
        async (D, say) => {
          D.sfx('vibe');
          D.give('phone', 'you', { hand: 'R', y: 0.64, z: 0.22, rx: -0.5 });
          D.s.thing('phone').userData.lit(true);
          D.glow('b', { on: 'you', c: '#cfe8ff', i: 2.2, d: 3.5 });
          await say({
            shot: D.cu('you', { abs: 0.2, w: 1.15, h: 1.0, dy: -0.14 }),
            sound: null,
            sec: 1.0,
            c: '#1a74c9',
          });
        },
        async (D, say) => {
          D.look('you', D.s.thing('phone').position);
          D.mood('you', 'surprised');
          await say({ shot: null });
        },
      ],
      async hold(D) {
        D.s.hide('phone');
        D.s.light.b = null;
        D.to('you', 0.22, -0.72, { v: 1.3, face: 0.25 });
        D.look('you', D.V(1.5, 1.2, -2.2));
        D.cam(D.free([0.55, 1.35, 4.2], [0.72, 0.8, -0.9], 35), 0.6);
      },
      ways: [
        {
          like: /stay|wait|radio|radyo|balita|kinig|listen|hintay|antay|inside|loob|pagasa|check/,
          bond: { tonton: 1, mama: 1 },
          you: { act: 'talkR' },
          cues: [
            async (D, say) => {
              await D.to('you', 0.12, -0.92, { v: brisk, face: 0.85 });
              D.look('you', D.s.thing('radio').position);
              D.act('you', 'reach', { at: [0.5, 0.72, -1.1], dur: 1.4 });
              D.sfx('static');
              for (const c of ['mama', 'migo', 'lola']) D.mood(c, 'surprised');
              const p = say({ shot: D.on3('radio', { w: 0.95, h: 0.85, up: 0.16 }) });
              await D.wait(3.0);
              D.cam(D.free([0.35, 1.2, 4.0], [0.72, 0.78, -0.8], 33));
              D.mood('you', 'surprised');
              await p;
            },
            async (D, say) => {
              D.sky('night', 0.8, 'dark');
              D.s.gust = 1.0;
              D.music('storm');
              D.s.env.flash();
              D.eyes(D.V(-1, 1.7, -2.4));
              await say({ shot: D.free([-0.1, 1.25, 1.8], [-0.95, 1.5, -2.2], 40), c: '#1a74c9' });
            },
            async (D, say) => {
              D.A('mama').low(null);
              D.A('migo').low(null);
              D.to('migo', 0.56, -0.5, { v: brisk, face: 'you' });
              D.to('mama', 1.05, -0.62, { v: 1.2, face: -0.5 });
              D.face('you', 0.3);
              D.mood('you', 'proud');
              D.mood('mama', 'happy');
              D.look('you', 'migo');
              await say({ shot: D.wide(0.56, -0.5, { w: 1.9, h: 1.65, y: 0.86, up: 0.05 }) });
            },
          ],
        },
        {
          like: /outside|labas|go|run|see|look|tingin|takbo|door|pinto/,
          bond: { papa: -1 },
          async go(D) {
            D.mood('you', 'joy');
          },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'hop' });
            await D.wait(0.8);
            D.s.W.doorT = 1;
            D.sfx('door');
            D.to('you', 1.5, -2.6, { v: run });
            await p;
          },
          cues: [
            async (D, say) => {
              D.jump('yard', 'eye', null, { you: [0.0, -1.9, 0.1, { mood: 'surprised' }] });
              U.power.value = 0;
              D.s.W.loose.visible = false;
              D.s.W.debris.visible = true;
              D.s.W.doorT = D.s.W.doorK = 1;
              D.music('hush');
              D.look('you', D.V(1, 5, 4));
              D.to('you', 0.05, -0.15, { v: 0.9, face: 0.2 });
              await say({
                shot: D.free([0.9, 1.0, 4.9], [0.1, 1.3, -1.6], 42, {
                  to: [
                    [0.7, 0.9, 4.0],
                    [0.1, 1.2, -1.6],
                  ],
                  sec: 5,
                }),
              });
            },
            async (D, say) => {
              D.sky('night', 1.2);
              D.s.gust = -1.5;
              D.s.leaves.kT = 1;
              D.music('storm');
              D.s.env.flash();
              D.mood('you', 'afraid');
              D.act('you', 'stumble', { dur: 2.4 });
              await say({ c: '#1a74c9', shot: null, shake: 1.2, sec: 1.4 });
            },
            async (D, say) => {
              flashes(D, 4);
              D.act('you', 'shiver', { hold: true });
              D.mood('you', 'afraid');
              D.look('you', null);
              await say({ shot: D.free([-0.8, 0.7, 4.1], [-0.6, 1.6, -1.4], 46) });
            },
            async (D, say) => {
              D.on({ papa: [0.0, -2.05, 0.1, { mood: 'afraid' }] });
              D.face('you', 0.6);
              const w = D.to('papa', 0.34, -0.55, { v: 3.2, face: 'you', open: 1.3 });
              D.cam(D.free([0.9, 1.0, 3.6], [0.2, 0.95, -0.7], 37), 0.3);
              await w;
              D.A('you').release();
              D.look('you', 'papa');
              await say({ shot: D.two('you', 'papa', { pad: 0.95, h: 1.8, y: 0.92 }), act: 'open' });
            },
            async (D, say) => {
              D.arms('papa', 'you');
              await D.wait(0.5);
              const w = D.to('papa', 0.0, -2.05, { v: 1.7 });
              const p = say({ shot: D.free([0.6, 1.0, 3.9], [0.1, 1.0, -1.4], 36) });
              await w;
              D.armsEnd('papa', 'you');
              D.off('papa', 'you');
              D.s.W.doorT = 0;
              D.sfx('slam');
              await p;
              D.jump('sala', 'night', 'dark', {
                you: [-0.15, 0.1, 0.35, { mood: 'worried' }],
                papa: [0.42, -0.1, -0.35, { mood: 'worried' }],
                migo: [-0.62, 0.15, 0.6, { mood: 'worried' }],
              });
              U.power.value = 0;
              torchOnTable(D, 0.1, -0.4);
              D.act('you', 'hug', { with: 'papa', hold: true });
              D.cam(D.group(['you', 'papa', 'migo'], { pad: 0.7, h: 1.7, y: 0.88 }));
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Sunday, 7:00 AM
    after: {
      near: 'migo',
      set(D, s) {
        D.s.place('yard');
        D.sky('morning');
        D.music('soft');
        const W = D.s.W;
        W.loose.visible = false;
        W.debris.visible = true;
        W.wireUp.visible = false;
        W.wireDown.visible = W.spark.visible = true;
        W.doorT = W.doorK = 1;
        if (s.log.some((l) => /plant pots/.test(l.label) && l.kind === 'good') || s.path === 'B') {
          D.put('pot', -0.98, 0.0, -1.95);
          D.put('pot2', 1.02, 0.0, -1.95);
        } else D.put('pot2', 1.3, 0.1, -0.62, 0.6, 0, 1.45);
        radioAt(D, 0.46, 0.13, -2.1, -0.15);
        D.on({
          you: [-0.18, -0.62, 0.25],
          migo: [0.3, -0.42, 0.0],
          mama: [0.72, -1.15, -0.2],
          lola: [-0.82, -1.12, 0.3],
          papa: [-1.55, -0.15, 0.6],
          dog: [1.62, 1.72, 1.35],
        });
        sheetDown(D);
        D.act('papa', 'pick', { hold: true });
        D.A('dog').lowT = D.A('dog').low = 0.35;
        if (has(s, 'water')) D.give('water', 'mama', { hand: 'R', y: 0.86, z: 0.26, off: [0, -0.07, 0.02] });
        D.cam(
          D.free([0.4, 1.5, 7.6], [0.1, 1.7, -2], 42, {
            to: [
              [0.2, 1.2, 5.2],
              [0.1, 1.15, -2],
            ],
            sec: 8,
          }),
        );
      },
      cues: [
        async (D, say) => {
          D.sfx('rooster');
          await D.wait(0.8);
          await say({ shot: null });
        },
        async (D, say) => {
          if (has(D.run, 'water')) D.used('water', 'Clean water to drink when the tap ran dry.');
          await say({ act: has(D.run, 'water') ? null : 'talkB' });
        },
        async (D, say) => {
          const p = say({
            shot: D.free([-1.6, 1.3, 5.0], [-0.8, 0.5, 0.4], 40, {
              to: [
                [2.0, 1.2, 5.0],
                [3.2, 1.6, 0.6],
              ],
              sec: 5.5,
            }),
          });
          await D.wait(3.4);
          D.sfx('zap');
          D.cam(D.free([1.2, 1.0, 5.3], [2.95, 1.25, 0.9], 44), 0.9);
          await p;
        },
        async (D, say) => {
          D.face('migo', 0.9);
          const g = D.A('dog');
          D.look('migo', g);
          D.look('you', g);
          D.sfx('whine');
          D.cam(D.free([1.15, 0.62, 4.1], [1.92, 0.34, 1.4], 36));
          await D.wait(1.9);
          await say({
            shot: D.two('you', 'migo', { pad: 0.74, h: 1.3, y: 0.66 }),
            act: 'point',
            ao: { at: [1.9, 0.5, 1.6] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'dog');
        D.look('migo', 'dog');
        D.cam(D.group(['you', 'migo', 'dog'], { pad: 0.62, h: 1.5, y: 0.62, up: 0.16, max: 3.2 }), 0.7);
      },
      ways: [
        {
          like: /papa|tell|sabihin|sumbong|report|barangay|call|tawag|far|layo|stay away|grown/,
          bond: { papa: 1, migo: 1 },
          async go(D) {
            D.A('papa').release();
          },
          you: async (D, say) => {
            D.to('you', -0.98, -0.3, { v: run, face: 'papa' });
            D.cam(D.free([-0.9, 1.1, 3.9], [-1.15, 0.9, -0.2], 34), 0.4);
            await D.wait(0.8);
            D.face('papa', 'you');
            await say({ shot: null, act: 'point', ao: { at: [2.3, 0.6, 1.4] } });
          },
          cues: [
            async (D, say) => {
              D.give('phone', 'papa', { hand: 'L', x: 0.21, y: 1.24, z: 0.08 });
              await say({ shot: D.two('you', 'papa', { pad: 0.9, h: 1.8, y: 0.95 }), act: 'nod' });
            },
            async (D, say) => {
              D.on({ neighbor: [-0.85, 2.35, 1.1, { mood: 'happy' }] });
              const d = D.A('dog');
              D.look('neighbor', d);
              D.act('neighbor', 'wave');
              D.look('dog', 'neighbor');
              d.lowT = 0;
              D.cam(D.group(['neighbor', 'dog'], { pad: 0.75, h: 1.75, y: 0.8, ang: 0.22, up: 0.08, max: 3.6 }));
              await D.wait(0.7);
              d.go(D.X - 0.28, 2.55, 2.0);
              D.sfx('bark');
              await say({ shot: null });
              D.act('neighbor', 'pat', {});
              d.sitT = 1;
              D.mood('migo', 'joy');
            },
          ],
        },
        {
          like: /stick|push|tulak|kahoy|patpat|move|save|dog|aso|touch|hawak|kawad|kable|wire|iligtas/,
          bond: { papa: -1 },
          async go(D) {
            D.give('stick', 'you', { hand: 'R', y: 0.48, z: 0.2, rx: 0.1 });
            D.sfx('pick');
          },
          you: { act: null, mood: 'sure' },
          cues: [
            async (D, say) => {
              const w = D.to('you', 1.28, 0.92, { v: 1.3, face: 0.95 });
              D.cam(D.free([0.7, 0.9, 4.6], [1.6, 0.7, 1.1], 36), 0.5);
              await D.wait(0.9);
              D.A('papa').release();
              D.mood('papa', 'afraid');
              D.to('papa', 0.78, 0.72, { v: 3.4, face: 'you', open: 1.5 });
              await w;
              D.sfx('zap');
              D.act('papa', 'reach', { at: [1.15, 0.75, 0.95], dur: 2.2 });
              D.mood('you', 'afraid');
              D.face('you', 0.2);
              D.look('you', 'papa');
              await say({ shot: D.two('papa', 'you', { pad: 1.0, h: 1.8, y: 0.92 }), act: null });
            },
            async (D, say) => {
              D.s.drop('stick');
              D.toss('stick', [1.05, 0.02, 1.25], 0.35, { arc: 0.02 });
              D.sfx('tap');
              D.to('you', 0.35, 0.3, { v: 1.3, face: 0.4 });
              D.to('papa', -0.18, 0.18, { v: 1.3, face: 0.4 }).then(() =>
                D.give('phone', 'papa', { hand: 'L', x: 0.21, y: 1.24, z: 0.08 }),
              );
              D.on({ neighbor: [-1.05, 2.45, 1.1, { mood: 'happy' }] });
              D.act('neighbor', 'wave');
              const d = D.A('dog');
              d.lowT = 0;
              D.look('dog', 'neighbor');
              D.look('neighbor', d);
              await D.wait(0.6);
              d.go(D.X - 0.48, 2.65, 2.0);
              D.sfx('bark');
              await say({
                shot: D.group(['neighbor', 'dog', 'you'], {
                  pad: 0.7,
                  h: 1.75,
                  y: 0.82,
                  ang: 0.22,
                  up: 0.08,
                  max: 3.4,
                }),
              });
              d.sitT = 1;
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    D.s.place('yard');
    D.sky('morning');
    const W = D.s.W;
    W.debris.visible = false;
    W.wireUp.visible = true;
    W.doorT = W.doorK = 1;
    D.music('warm');
    const good = k === 'hero' || k === 'safe';
    const m = good ? 'grin' : 'worried';
    D.on({
      you: [-0.18, 0.22, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [0.26, 0.4, -0.1, { mood: good ? 'joy' : 'worried' }],
      mama: [k === 'lucky' ? 1.02 : 0.6, -0.12, -0.35, { mood: m }],
      papa: [-0.66, -0.12, 0.35, { mood: m }],
      lola: [k === 'lucky' ? 0.62 : 1.02, -0.02, -0.5, { mood: m }],
      dog: [-0.86, 0.52, 0.5],
    });
    D.A('dog').sitT = D.A('dog').sit = 1;
    D.put('bag', 0.8, 0, 0.62, -0.2);
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['you', 'migo', 'mama', 'papa', 'lola'], { pad: 0.62, h: 1.75, y: 0.9 }));
    if (good) {
      let t = 0;
      D.s.free.joy = (dt) => {
        t -= dt;
        if (t < 0) {
          t = 2.2;
          const c = ['migo', 'papa', 'mama', 'lola'][Math.floor(Math.random() * 4)];
          D.act(c, c === 'migo' ? 'cheer' : 'clap');
        }
      };
    }
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['you', 'migo', 'mama', 'papa', 'lola'], { pad: 0.62, h: 1.75, y: 0.9 }), 0.8);
    await D.wait(1.2);
  },
};
