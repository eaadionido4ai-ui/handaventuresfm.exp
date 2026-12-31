// How The Big Shake is acted out by the sea. Every line of stories/story-quake-sea.js has a place here, in order.
// Distances are in meters from the middle of each set. The waves are only ever seen from the hill, and nobody is near them.
import { run, brisk, radioAt, cheerNow, toYou, S, PI } from './acts.js';
import { rock, up, mood, home, DINNER, KIDS, DESK, DESKR, DOWN } from './film-shake-home.js';
const FLOOR = ['sit', { h: 0.02 }],
  R = PI / 2,
  BACK = PI;
const beach = (D, sky = 'sunny', tide = 'calm') => {
  const W = D.s.place('shore');
  D.sky(sky);
  W.tide(tide);
  D.a.bed({ sea: tide === 'out' ? 0.25 : 0.8 });
  return W;
};
const top = (D, sky = 'sunny', tide = 'calm') => {
  const W = D.s.place('hill');
  D.sky(sky);
  W.tide(tide);
  D.a.bed({ sea: 0.35 });
  return W;
};
const FIVE = ['you', 'migo', 'papa', 'mama', 'lola'],
  ALL = [...FIVE, 'tonton'];
// looking down at the sea from the fence, with everybody's back to us
const VIEW = {
  you: [0.06, -0.66, BACK, { open: false }],
  migo: [-0.42, -0.62, BACK, { open: false }],
  papa: [0.7, -0.58, BACK, { open: false }],
  mama: [-1.02, -0.56, BACK, { open: false }],
  lola: [1.24, -0.56, BACK, { open: false }],
  tonton: [-1.52, -0.6, BACK, { open: false }],
};
const OVER = (D, o) => D.free([0.15, 2.35, 3.9], [0.15, -1.2, -9], 46, o);
const SEAVIEW = (D, o) => D.free([0.4, 1.7, -0.9], [1.0, -6.0, -21], 52, o);
const face = (D) => {
  const p = { you: 0.1, migo: 0.25, papa: -0.3, mama: 0.45, lola: -0.45, tonton: 0.55 };
  for (const c of ALL) if (D.A(c).root.visible) D.A(c).yawT = p[c];
};
// going up the path, from the left to the right
const climb = (D, l, v = 0.85, d = 6) => {
  for (const c of l) {
    const a = D.A(c);
    D.to(c, a.pos.x - D.X + d, a.pos.z, { v });
  }
};
const PATHV = (D, x, o = {}) =>
  D.free(
    [x, -0.25 + (x + 4) * 0.3 + 1.35, 6.4],
    [x + 0.2, (x + 4) * 0.3 + 0.7, -0.2],
    o.fov ?? 40,
    o.to
      ? {
          to: [
            [o.to, -0.25 + (o.to + 4) * 0.3 + 1.35, 6.4],
            [o.to + 0.2, (o.to + 4) * 0.3 + 0.7, -0.2],
          ],
          sec: o.sec ?? 6,
        }
      : {},
  );
// two people on the path, which is lower than the top of the hill
const duo = (D, a, b, o) => D.two(a, b, { ...o, y: o.y + ((D.A(a).pos.x + D.A(b).pos.x) / 2 - D.X + 4) * 0.3 });
const sign = (D) => D.free([2.1, 1.35, 2.45], [2.52, 1.3, -0.32], 38);

export default {
  cover(D) {
    const W = beach(D, 'sunny', 'out');
    for (const f of W.fish) f.visible = true;
    D.on({
      you: [-0.3, 0.42, 0.08, { mood: 'sure' }],
      migo: [0.18, 0.56, -0.05, { mood: 'worried' }],
      papa: [0.86, 0.1, -0.3, { mood: 'worried' }],
      mama: [-0.92, 0.1, 0.3, { mood: 'worried' }],
      lola: [-1.44, 0.22, 0.45, { mood: 'worried' }],
    });
    D.act('papa', 'point', { at: [6, 2.2, -1], hold: true });
    for (const c of ['mama', 'lola', 'migo']) D.look(c, D.V(4, 1.6, 0));
    D.look('you', 'cam');
    D.cam(D.wide(0.2, 0.2, { w: 2.9, h: 1.95, y: 0.92, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Saturday, 4:00 PM
    t_sign: {
      near: 'migo',
      set(D) {
        const W = beach(D);
        W.castle.visible = true;
        D.music('play');
        D.on({
          you: [0.52, -1.72, -0.55, { low: FLOOR, mood: 'happy' }],
          migo: [-0.6, -1.66, 0.55, { low: FLOOR, mood: 'joy' }],
          papa: [1.95, -0.42, -0.7, { mood: 'happy' }],
        });
        D.look('you', D.V(-0.05, 0.1, -1.9));
        D.look('migo', D.V(-0.05, 0.1, -1.9));
        D.act('you', 'reach', { at: [0.06, 0.16, -1.8], hold: true });
        D.cam(
          D.free([1.2, 1.5, 5.6], [0.35, 0.75, -2.2], 42, {
            to: [
              [0.35, 1.05, 3.1],
              [0.05, 0.45, -1.9],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.A('you').release();
          up(D, 'migo');
          D.to('migo', 0.42, -0.62, { v: brisk, face: 0.7 });
          D.act('migo', 'point', { at: [2.55, 1.4, -0.3], hold: true });
          D.look('migo', D.V(2.55, 1.4, -0.3));
          D.look('you', D.V(2.55, 1.4, -0.3));
          const p = say({ shot: D.cu('migo', { abs: 0.35, w: 1.1 }), act: null });
          await D.wait(1.9);
          D.cam(sign(D), 0.6);
          await p;
          D.A('migo').release();
        },
        async (D, say) => {
          up(D, 'you');
          D.to('you', 0.98, -0.3, { v: brisk, face: 0.8 });
          D.to('papa', 1.86, -0.35, { v: 1.0, face: -0.5 });
          D.look('papa', 'you');
          D.look('you', 'papa');
          D.look('migo', 'papa');
          const p = say({
            shot: D.free([1.9, 1.35, 4.6], [2.08, 1.08, -0.3], 36),
            act: 'point',
            ao: { at: [2.55, 1.45, -0.28] },
          });
          await p;
        },
        async (D, say) => {
          D.act('papa', 'point', { at: [14, 4, -4] });
          await say({ shot: D.free([1.45, 1.45, 6.6], [1.62, 1.1, -0.4], 38), act: null });
        },
      ],
      hold(D) {
        D.look('you', 'papa');
        D.look('papa', 'you');
        D.look('migo', 'you');
        D.cam(D.group(['migo', 'you', 'papa'], { pad: 0.8, h: 1.75, y: 0.9 }), 0.6);
      },
      ways: [
        {
          like: /\bwalk|path|\bway\b|learn|\bsign\b|hill|follow|go with|come|lakad|daan|landas|sama|\btara\b|burol|sundan|alam|akyat|\bturo/,
          bond: { papa: 1, migo: 1 },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              D.jump('hill', 'sunny', null, {
                papa: [-12.6, 0.12, R, { open: false, mood: 'happy' }],
                you: [-13.5, 0.22, R, { open: false, mood: 'happy' }],
                migo: [-14.3, 0.0, R, { open: false, mood: 'joy' }],
              });
              D.a.bed({ sea: 0.3 });
              for (const c of ['papa', 'you', 'migo']) D.A(c).lookAt(null);
              climb(D, ['papa', 'you', 'migo'], 0.95, 7);
              await say({ shot: PATHV(D, -12.4, { to: -9.0, sec: 6.5 }) });
            },
            async (D, say) => {
              D.jump('hill', 'sunny', null, {
                papa: [0.72, -0.3, -0.35, { mood: 'happy' }],
                you: [0.02, 0.0, 0.25, { mood: 'proud' }],
                migo: [-0.52, 0.1, 0.35, { mood: 'joy' }],
              });
              D.look('papa', 'you');
              D.look('you', 'papa');
              const p = say({ shot: D.free([0.4, 1.9, 4.7], [0.1, 0.85, -0.6], 40), act: 'open' });
              await D.wait(2.0);
              D.act('migo', 'cheer');
              D.act('you', 'nod');
              await p;
            },
          ],
        },
        {
          like: /castle|play|\bsand\b|later|tomorrow|another|build|laro|kastilyo|buhangin|mamaya|bukas|saka na|gawa/,
          bond: { papa: -1, migo: 1 },
          you: async (D, say) => {
            await say({ shot: D.two('you', 'migo', { pad: 0.85, h: 1.35, y: 0.62 }), act: 'shrug' });
          },
          cues: [
            async (D, say) => {
              D.look('papa', 'you');
              await say({ shot: D.cu('papa', { abs: -0.35, w: 1.1 }), act: 'nod' });
            },
            async (D, say) => {
              D.sky('morning', 3);
              D.on({
                you: [0.52, -1.72, -0.55, { low: FLOOR, mood: 'happy' }],
                migo: [-0.6, -1.66, 0.55, { low: FLOOR, mood: 'joy' }],
                papa: [1.72, -0.7, -0.7, { mood: 'tender' }],
              });
              D.look('papa', D.V(2.55, 1.4, -0.3));
              for (const c of KIDS) {
                D.look(c, D.V(-0.05, 0.1, -1.9));
                D.act(c, 'reach', { at: [-0.02, 0.15, -1.82], hold: true });
              }
              await say({ shot: D.free([0.45, 1.25, 4.6], [0.42, 0.66, -1.6], 40) });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Sunday, 7:10 AM
    t_shake: {
      tone: 'tense',
      near: 'migo',
      still: 2.0,
      set(D) {
        home(D, 'sunny', 'day', 'strap');
        D.music('hush');
        D.on(DINNER);
        D.wear(KIDS, { bare: true });
        mood(D, 'happy', 'you', 'migo', 'lola', 'papa', 'mama');
        D.look('you', 'lola');
        D.look('migo', 'papa');
        D.look('papa', 'migo');
        D.look('lola', 'you');
        D.look('mama', 'lola');
        D.act('papa', 'talkB', { hold: true });
        D.cam(D.free([0.05, 1.5, 6.3], [0.05, 1.0, -0.3], 38));
      },
      cues: [
        async (D, say) => {
          rock(D, 1);
          D.A('papa').release();
          for (const c of ['you', 'migo', 'lola', 'papa', 'mama']) {
            D.mood(c, 'surprised');
            D.look(c, D.V(0, 2.1, -0.4));
          }
          D.act('mama', 'wobble', { hold: true });
          await say({ shot: null, c: '#8a5a2b', sec: 1.3 });
        },
        async (D, say) => {
          D.music('tense');
          mood(D, 'afraid', 'you', 'migo');
          mood(D, 'worried', 'papa', 'mama', 'lola');
          const p = say({ shot: D.free([0.05, 1.3, 3.9], [0.02, 1.5, -0.5], 47) });
          await D.wait(2.5);
          D.cam(D.group(['you', 'migo'], { pad: 0.95, h: 1.5, y: 0.98 }));
          await p;
        },
        async (D, say) => {
          const p = say({ shot: D.free([0.1, 1.42, 2.2], [0.1, 0.76, 0.08], 40) });
          D.sfx('can');
          await D.wait(1.2);
          D.sfx('can');
          D.sfx('crash', 0.5);
          await D.wait(1.0);
          D.cam(D.free([-0.2, 1.25, 4.6], [0.0, 0.95, -0.3], 42));
          await p;
        },
        async (D, say) => {
          up(D, 'migo');
          D.look('you', 'migo');
          D.act('migo', 'wobble', { dur: 2 });
          await say({
            shot: D.cu('migo', { abs: 0.05, w: 1.2, up: 0.34, dy: -0.02 }),
            act: 'point',
            ao: { at: [1.5, 1.0, -2.2] },
          });
        },
      ],
      hold(D) {
        rock(D, 0.55);
        up(D, ...KIDS);
        D.act('you', 'wobble', { dur: 2.5 });
        D.look('you', 'migo');
        D.look('migo', 'you');
        D.cam(D.group(['you', 'migo'], { pad: 0.95, h: 1.6, y: 0.9 }), 0.5);
      },
      ways: [
        {
          like: /duck|cover|hold|kapit|under|ilalim|silong|table|mesa|yuko|dapa|tago|hide|head|ulo|protect/,
          bond: { migo: 1, mama: 1 },
          async go(D) {
            rock(D, 1);
          },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'point', ao: { at: [0.1, 0.4, 0.2] } });
            await D.wait(1.5);
            D.A('you').low('duck', {});
            D.A('migo').low('duck', {});
            await p;
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              q.chairs[2].visible = q.chairs[3].visible = false;
              for (const [c, x, r, p] of [
                ['you', 0.44, 0.1, DESK],
                ['migo', -0.24, -0.1, DESKR],
              ]) {
                const a = D.A(c);
                a.release();
                a.pos.set(D.X + x, 0, 0.12);
                a.yaw = a.yawT = r;
                a.low(...p);
                D.mood(c, 'worried');
              }
              D.look('you', 'migo');
              D.look('migo', 'you');
              const P = D.A('papa'),
                M = D.A('mama');
              P.low(...DOWN);
              P.pos.set(D.X + 1.24, 0, 0.36);
              P.yawT = -0.3;
              M.release();
              M.low(...DOWN);
              M.pos.set(D.X - 1.46, 0, 0.66);
              M.yaw = M.yawT = 0.75;
              const L = D.A('lola');
              L.yawT = 0.62;
              q.chairs[0].rotation.y = 0.62;
              D.act('lola', 'cover', { hold: true });
              const p = say({ shot: D.free([0.1, 0.66, 5.6], [0.1, 0.52, 0.1], 37) });
              await D.wait(2.0);
              D.cam(D.free([0.1, 0.55, 3.9], [0.1, 0.44, 0.1], 36), 0.9);
              await D.wait(1.6);
              rock(D, 0.35);
              await D.wait(1.2);
              rock(D, 0);
              await p;
            },
            async (D, say) => {
              rock(D, 0);
              D.music('soft');
              up(D, 'mama', 'papa');
              D.A('lola').release();
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.look('migo', 'mama');
              D.eyes('mama', 'papa', 'lola');
              await say({ shot: D.free([-0.55, 1.2, 5.0], [-0.55, 0.78, 0.2], 40), act: 'open' });
            },
          ],
        },
        {
          like: /\brun\b|takbo|beach|door|pinto|outside|labas|exit|get out|escape|dalampasigan|tabing/,
          bond: { migo: 1, papa: -1 },
          async go(D) {
            rock(D, 1);
          },
          you: async (D, say) => {
            const q = D.s.W.q;
            up(D, 'papa');
            q.chairs[1].visible = false;
            D.A('papa').pos.set(D.X + 1.8, 0, 0.3);
            D.face('papa', -1.2, false);
            D.look('papa', 'you');
            for (const [c, x, z] of [
              ['you', 1.1, -1.0],
              ['migo', 0.54, -1.06],
            ]) {
              D.A(c).release();
              D.to(c, x, z, { v: run, face: 1.0, open: false });
            }
            await say({ shot: D.free([0.75, 1.55, 3.6], [0.62, 0.98, -0.9], 40), act: null });
          },
          cues: [
            async (D, say) => {
              D.A('papa').pos.set(D.X + 2.05, 0, 0.0);
              D.A('you').pos.set(D.X + 1.18, 0, -1.14);
              D.A('migo').pos.set(D.X + 0.6, 0, -1.02);
              for (const c of KIDS) {
                D.act(c, 'stumble', { dur: 2.2 });
                D.mood(c, 'afraid');
                D.face(c, 0.5, false);
              }
              D.cam(D.free([1.18, 1.4, 2.4], [0.96, 0.9, -1.5], 43));
              const p = say({ shot: null });
              await D.wait(1.5);
              D.sfx('thud');
              D.shake(0.5);
              for (const c of KIDS) {
                D.A(c).release();
                D.A(c).low('duck', {});
              }
              await p;
            },
            async (D, say) => {
              D.A('papa').pos.set(D.X + 2.0, 0, -0.55);
              D.to('papa', 1.76, -0.86, { v: 1.6, face: -0.7, open: false });
              D.look('papa', 'you');
              for (const c of KIDS) D.look(c, 'papa');
              await say({ shot: D.free([1.22, 1.5, 3.0], [1.26, 0.9, -1.0], 41), act: 'open' });
            },
            async (D, say) => {
              const P = D.A('papa');
              P.release();
              P.path = null;
              P.low(...DOWN);
              P.pos.set(D.X + 2.02, 0, -1.3);
              P.yaw = P.yawT = -0.3;
              for (const [c, x, z, r] of [
                ['you', 1.4, -1.4, 0.1],
                ['migo', 0.84, -1.42, 0.12],
              ]) {
                const a = D.A(c);
                a.release();
                a.path = null;
                a.pos.set(D.X + x, 0, z);
                a.yaw = a.yawT = r;
                a.low(...DOWN);
                D.mood(c, 'worried');
                D.look(c, null);
              }
              const p = say({ shot: D.free([1.44, 1.1, 3.9], [1.44, 0.5, -1.3], 39) });
              await D.wait(1.5);
              rock(D, 0.35);
              await D.wait(1.0);
              rock(D, 0);
              D.music('soft');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:12 AM
    t_sea: {
      tone: 'tense',
      near: 'migo',
      set(D) {
        const W = beach(D, 'sunny', 'out');
        W.doorT = W.doorK = 1;
        for (const f of W.fish) f.visible = true;
        D.music('hush');
        D.on({
          papa: [-4.55, -0.15, 0.9, { mood: 'worried' }],
          mama: [-5.3, 0.05, 0.9, { mood: 'worried' }],
          lola: [-5.95, 0.0, 0.9, { mood: 'worried' }],
          you: [-3.55, 0.05, 1.0, { mood: 'worried' }],
          migo: [-4.05, 0.42, 1.0, { mood: 'worried' }],
        });
        D.cam(D.free([-3.0, 1.45, 6.4], [-3.9, 1.0, -0.4], 42));
      },
      cues: [
        async (D, say) => {
          const f = D.V(1.5, 0.1, -9);
          for (const [c, x, z] of [
            ['you', -0.72, -0.35],
            ['migo', -1.2, -0.05],
            ['papa', -1.86, -0.4],
            ['mama', -2.45, -0.2],
            ['lola', -3.02, 0.02],
          ])
            D.to(c, x, z, { v: c === 'lola' ? 1.25 : brisk, face: 0.9 });
          const p = say({ shot: null });
          await D.wait(1.7);
          D.eyes(f);
          mood(D, 'surprised', ...FIVE);
          D.cam(
            D.free([0.35, 2.45, 4.2], [0.75, -0.15, -7.5], 50, {
              to: [
                [0.75, 1.75, 1.1],
                [0.95, -0.35, -7.5],
              ],
              sec: 5,
            }),
          );
          D.sfx('gasp');
          await p;
          await D.wait(0.8);
        },
        async (D, say) => {
          D.on({ tonton: [1.55, -3.3, 0.1, { mood: 'joy' }] });
          D.give('pail', 'tonton', { hand: 'L', y: 0.3, off: [0.02, -0.21, 0.02] });
          D.look('tonton', 'you');
          D.act('tonton', 'point', { at: [1.8, 0, -7] });
          const p = say({ shot: D.free([1.15, 1.35, 0.6], [1.6, 0.42, -4.2], 42), act: null });
          await D.wait(1.8);
          D.act('tonton', 'wave');
          await p;
        },
        async (D, say) => {
          D.look('you', D.V(1.5, 0.1, -9));
          D.mood('you', 'worried');
          await say({ shot: D.cu('you', { abs: 0.15, w: 1.05 }) });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.face('you', 0.5);
        D.look('migo', 'you');
        D.cam(D.free([0.55, 1.65, 4.7], [0.3, 0.5, -1.6], 42), 0.6);
      },
      ways: [
        {
          like: /tsunami|\bhill\b|\bhigh\b|\brun\b|shout|\bup\b|\bwarn|climb|burol|\btaas|mataas|akyat|takbo|sigaw|lumikas|babala|\balis|umalis|leave/,
          bond: { papa: 1, tonton: 1 },
          you: async (D, say) => {
            D.sfx('gasp');
            D.music('tense');
            await say({ shot: D.cu('you', { abs: 0.05, w: 1.25, h: 1.0 }), act: 'open', mood: 'shock' });
          },
          cues: [
            async (D, say) => {
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.act('mama', 'hug', { with: 'lola', dur: 2 });
              await say({
                shot: D.group(['mama', 'papa', 'migo', 'you'], { pad: 0.66, h: 1.75, y: 0.9, max: 3 }),
                act: 'point',
                ao: { at: [9, 2.6, -1] },
              });
            },
            async (D, say) => {
              D.mood('tonton', 'afraid');
              D.act('tonton', 'open');
              D.toss('pail', [1.78, -0.17, -3.05], 0.4, { arc: 0.12, spin: [0, 0, 1.3] });
              D.cam(D.free([0.55, 1.55, 3.4], [0.75, 0.42, -2.0], 42));
              await D.wait(0.35);
              D.to('tonton', -0.12, -0.55, { v: 2.8, face: -0.8 });
              D.look('you', 'tonton');
              await say({ shot: null });
            },
          ],
        },
        {
          like: /\bfish|isda|help tonton|\bget\b|pulot|\bkuha|kunin|\bsand\b|buhangin|\bbeach|\bdown\b|\bbaba\b|bumaba|catch|huli|\bdagat\b/,
          bond: { tonton: 1, papa: -1 },
          you: async (D, say) => {
            D.to('you', 0.95, -3.2, { v: run, face: 0.4 });
            await say({ shot: D.free([0.9, 1.5, 2.2], [0.75, 0.4, -2.6], 44), act: null });
          },
          cues: [
            async (D, say) => {
              const y = D.A('you');
              y.path = null;
              y.pos.set(D.X + 0.95, 0, -3.2);
              D.face('you', 0.4);
              D.act('you', 'pick', { dur: 1.0 });
              await D.wait(0.5);
              D.give('fishy', 'you', { both: true, gap: 0.08, y: 0.6, off: [0, 0.02, 0.05], ry: R });
              D.mood('you', 'joy');
              D.cam(D.two('you', 'tonton', { pad: 0.85, h: 1.3, y: 0.62 }));
              const p = say({ shot: null });
              await D.wait(1.9);
              D.sfx('roar', 0.7);
              D.music('tense');
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'surprised');
                D.A(c).yawT = 2.6;
                D.A(c).lookAt(null);
              }
              D.s.W.tide('out', 7, { y: -2.1, r: 0.9 });
              D.cam(D.free([1.2, 1.75, 0.4], [1.25, -0.3, -9], 46), 0.8);
              await p;
              await D.wait(0.7);
            },
            async (D, say) => {
              D.on({ tanod: [-1.05, 0.62, 0.9, { mood: 'afraid' }] });
              D.give('mega', 'tanod', { hand: 'R', x: -0.13, y: 1.27, z: 0.3 });
              D.look('tanod', 'you');
              for (const c of ['you', 'tonton']) {
                D.A(c).yawT = -0.5;
                D.look(c, 'tanod');
                D.mood(c, 'afraid');
              }
              await say({ shot: D.free([-0.35, 1.45, 3.6], [-0.85, 1.08, 0.2], 40), act: null });
            },
            async (D, say) => {
              D.toss('fishy', [1.15, -0.15, -2.95], 0.35, { arc: 0.1 });
              D.toss('pail', [1.78, -0.17, -3.05], 0.4, { arc: 0.12, spin: [0, 0, 1.3] });
              D.s.hide('mega');
              D.on({ tanod: [0.95, 0.35, -0.4, { mood: 'afraid' }] });
              D.act('tanod', 'point', { at: [9, 2.6, -1], hold: true });
              D.cam(D.free([-0.75, 1.55, 5.6], [-0.7, 0.75, -0.9], 42));
              D.to('you', -0.62, -0.42, { v: 2.9, face: -0.6 });
              D.to('tonton', -0.08, -0.62, { v: 2.8, face: -0.6 });
              D.eyes('you', 'papa', 'mama', 'lola', 'migo');
              mood(D, 'worried', 'papa', 'mama', 'lola', 'migo');
              await say({ shot: null });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:13 AM
    t_toy: {
      tone: 'tense',
      near: 'migo',
      set(D) {
        const W = home(D, 'sunny', 'day', 'strap', true);
        W.doorT = W.doorK = 1;
        W.rocker.visible = false;
        W.q.table.visible = false;
        for (const c of W.q.chairs) c.visible = false;
        D.music('tense');
        D.put('bag', 1.0, 0.66, -2.05, 0.05);
        D.on({
          papa: [2.02, -0.92, -0.65, { mood: 'worried' }],
          lola: [1.52, -0.74, 0.35, { mood: 'worried' }],
          mama: [2.62, -0.45, -0.9, { mood: 'worried' }],
          you: [0.12, -0.8, 0.45, { mood: 'worried' }],
          migo: [-0.4, -0.62, 0.55, { mood: 'worried' }],
        });
        D.hands('lola', 'papa');
        D.cam(D.two('lola', 'papa', { pad: 0.95, h: 1.85, y: 0.95 }));
      },
      cues: [
        async (D, say) => {
          D.look('papa', 'lola');
          D.look('lola', 'papa');
          await say({ shot: null, act: null });
        },
        async (D, say) => {
          await say({ shot: D.on3('bag', { w: 1.0, h: 0.95, dy: 0.18, up: 0.12, ang: -0.15 }) });
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.act('migo', 'tug', { with: 'you', dur: 1.5 });
          await say({
            shot: D.two('you', 'migo', { pad: 0.85, h: 1.35, y: 0.7 }),
            act: 'point',
            ao: { at: [-2.6, 1.0, -1.5] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.cam(D.free([0.35, 1.3, 3.9], [0.45, 0.85, -1.0], 40), 0.5);
      },
      ways: [
        {
          like: /\bbag\b|leave|go now|no time|let's go|\balis|umalis|\btara\b|iwan|labas|\bonly\b|hayaan|wala.*oras|go bag/,
          bond: { migo: 1, mama: 1 },
          you: { act: 'shake', shot: null },
          cues: [
            async (D, say) => {
              D.handsEnd();
              D.off('papa', 'lola');
              D.cam(D.free([0.75, 1.35, 3.9], [0.78, 0.8, -1.3], 40));
              D.to('migo', 0.42, -1.1, { v: brisk, face: 0.8 });
              await D.to('you', 0.86, -1.52, { v: run, face: 0.2, open: false });
              D.act('you', 'reach', { at: [1.0, 0.9, -2.0], dur: 0.6 });
              await D.wait(0.3);
              D.give('bag', 'you', { hand: 'R', y: 0.34, off: [-0.02, -0.34, 0.02] });
              D.sfx('pick');
              const p = say({ shot: null });
              D.A('you').yawT = 0.15;
              await D.to('migo', 0.36, -1.36, { v: brisk, face: 0.15 });
              D.hands('you', 'migo');
              await p;
            },
            async (D, say) => {
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.look('migo', 'mama');
              D.A('mama').pos.set(D.X + 1.62, 0, -1.2);
              D.face('mama', 'you');
              await say({ shot: D.group(['migo', 'you', 'mama'], { pad: 0.72, h: 1.7, y: 0.88 }), act: 'heart' });
            },
          ],
        },
        {
          like: /\bboat|\btoy\b|bangka|laruan|bedroom|kuwarto|kwarto|run back|get it|kunin|hanap|balik|look for/,
          bond: { migo: 1, papa: -1 },
          you: async (D, say) => {
            D.handsEnd();
            D.to('you', -2.0, -1.2, { v: run });
            await say({ shot: D.free([-0.4, 1.35, 3.6], [-0.35, 0.9, -1.0], 41), act: null });
          },
          cues: [
            async (D, say) => {
              D.jump('room', 'sunny', 'day', {
                you: [-0.34, 0.12, -0.9, { open: false, low: ['duck', {}], mood: 'worried' }],
              });
              D.s.W.bedroom(true);
              D.s.W.doorT = D.s.W.doorK = 1;
              D.look('you', D.V(-1.3, 0.2, -0.6));
              const p = say({ shot: D.free([0.75, 0.95, 3.3], [-0.45, 0.5, -0.6], 42) });
              await D.wait(2.2);
              up(D, 'you');
              D.cam(D.free([0.7, 1.25, 3.4], [0.45, 0.8, -1.0], 42), 0.6);
              D.to('you', 0.3, -1.02, { v: run, face: 1.9, open: false });
              D.look('you', D.V(1.2, 0.3, -1.5));
              D.sfx('creak');
              await p;
            },
            async (D, say) => {
              D.on({ papa: [0.98, -1.62, -0.2, { mood: 'afraid' }] });
              D.look('papa', 'you');
              D.A('you').yawT = 0.9;
              D.look('you', 'papa');
              await say({ shot: D.free([0.35, 1.4, 2.5], [0.74, 1.02, -1.3], 42), act: 'open' });
            },
            async (D, say) => {
              D.hands('papa', 'you');
              D.to('papa', 1.02, -2.3, { v: 1.4 });
              D.to('you', 0.8, -1.9, { v: 1.4 });
              await say({ shot: D.free([0.25, 1.25, 2.6], [0.8, 0.9, -1.7], 42) });
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:14 AM
    t_wait: {
      tone: 'tense',
      near: 'lola',
      set(D) {
        const W = top(D, 'sunny', 'out');
        W.free = false;
        D.music('tense');
        D.on({
          you: [-11.6, 0.28, R, { open: false, mood: 'sure' }],
          migo: [-12.2, -0.05, R, { open: false, mood: 'worried' }],
          tonton: [-10.9, -0.1, R, { open: false, mood: 'worried' }],
          mama: [-13.0, 0.25, R, { open: false, mood: 'worried' }],
          papa: [-14.1, 0.28, R, { open: false, mood: 'worried' }],
          lola: [-14.65, -0.05, R, { open: false, mood: 'worried' }],
        });
        D.give('bag', 'mama', { hand: 'L', y: 0.5, off: [0.03, -0.34, 0.02] });
        for (const c of ALL) D.A(c).lookAt(null);
        climb(D, ALL, 0.8, 3.0);
        D.cam(PATHV(D, -12.6, { to: -9.6, sec: 6 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(1.6);
          D.act('you', 'point', { at: [-6.5, 0.9, -0.5] });
          await p;
        },
        async (D, say) => {
          D.A('tonton').path = D.A('you').path = null;
          D.A('tonton').yawT = -0.5;
          D.look('tonton', 'you');
          D.A('you').yawT = 0.7;
          D.look('you', 'tonton');
          await say({ shot: duo(D, 'you', 'tonton', { pad: 0.95, h: 1.5, y: 0.78 }), act: 'shrug' });
        },
        async (D, say) => {
          const l = D.A('lola'),
            p = D.A('papa');
          for (const c of [l, p]) {
            c.path = null;
          }
          l.yawT = 0.55;
          D.look('lola', 'you');
          D.look('papa', 'lola');
          await say({ shot: duo(D, 'lola', 'papa', { pad: 0.95, h: 1.85, y: 0.92 }), act: 'heart', mood: 'tender' });
        },
      ],
      hold(D) {
        for (const c of ['migo', 'mama']) D.A(c).path = null;
        const x = D.A('you').pos.x - D.X;
        D.look('you', 'lola');
        D.cam(PATHV(D, x - 1.1, { fov: 42 }), 0.6);
      },
      ways: [
        {
          like: /keep|climb|go on|don't stop|do not stop|\bup\b|help lola|akyat|tuloy|wag.*(tigil|hinto)|babala|warning|tulong|tulungan|shaking was/,
          bond: { lola: 2, papa: 1 },
          you: { act: 'open' },
          cues: [
            async (D, say) => {
              const a = D.A('lola').pos.x - D.X;
              await D.to('you', a - 0.52, 0.3, { v: run });
              const y = D.A('you'),
                l = D.A('lola'),
                p = D.A('papa');
              p.pos.x = l.pos.x + 0.52;
              p.pos.z = 0.05;
              for (const c of [y, l, p]) {
                c.yawT = R;
                c.lookAt(null);
                c.low(null);
              }
              D.hands('lola', 'papa');
              D.act('you', 'pat', { with: 'lola' });
              for (const c of [y, l, p])
                D.to(c.id === 'ate' || c.id === 'kuyaYou' ? 'you' : c.id, c.pos.x - D.X + 3.2, c.pos.z, { v: 0.62 });
              climb(D, ['migo', 'tonton', 'mama'], 0.7, 3);
              const x = l.pos.x - D.X;
              await say({ shot: PATHV(D, x + 0.5, { to: x + 2.6, sec: 5 }) });
              D.handsEnd();
            },
            async (D, say) => {
              D.sfx('clang');
              D.on({
                you: [-5.6, 0.32, 0.3, { mood: 'sure' }],
                lola: [-6.15, 0.05, 0.5, { mood: 'tender' }],
                papa: [-6.75, 0.3, 0.6],
                migo: [-5.05, 0.0, -0.3],
                tonton: [-4.55, 0.3, -0.5],
                mama: [-7.4, 0.05, 0.7],
              });
              for (const c of ALL) D.look(c, D.V(-14, -5, -12));
              await say({ shot: D.free([-6.3, 1.6, 6.0], [-5.8, 0.35, -0.6], 42) });
            },
          ],
        },
        {
          like: /\bwait\b|\btext|hintay|\bsiren|\bstop\b|tigil|hinto|huminto|phone|cellphone|message|mensahe|sirena|nothing/,
          bond: { papa: -1 },
          you: { act: 'think' },
          cues: [
            async (D, say) => {
              D.give('phone', 'you', { hand: 'R', y: 0.64, z: 0.22, rx: -0.5 });
              D.s.thing('phone').userData.lit?.(true);
              const y = D.A('you');
              y.yawT = 0.2;
              D.look('you', D.s.thing('phone').position);
              D.A('tonton').yawT = -0.6;
              D.look('tonton', 'you');
              await say({ shot: D.cu('you', { abs: 0.15, w: 1.2, h: 1.0, dy: -0.12 }) });
            },
            async (D, say) => {
              D.s.hide('phone');
              const x = D.A('you').pos.x - D.X;
              D.on({ tanod: [x - 3.9, 0.45, R, { open: false, mood: 'afraid' }] });
              D.to('tanod', x - 1.0, 0.42, { v: 3.0, face: 0.8, open: false });
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              D.cam(D.free([x - 0.9, (x + 3.1) * 0.3 + 1.45, 5.2], [x - 0.6, (x + 3.4) * 0.3 + 0.85, 0], 42));
              await D.wait(0.7);
              await say({ shot: null, act: 'point', ao: { at: [-3.0, 1.6, 0] } });
            },
            async (D, say) => {
              const l = D.A('lola'),
                p = D.A('papa'),
                t = D.A('tanod');
              const x = l.pos.x - D.X;
              t.path = null;
              p.pos.set(D.X + x - 0.55, 0, 0.3);
              t.pos.set(D.X + x + 0.55, 0, 0.05);
              for (const c of [l, p, t]) {
                c.release?.();
                c.yawT = R;
                c.lookAt(null);
              }
              D.hands('lola', 'tanod');
              for (const c of ['lola', 'papa', 'tanod']) D.to(c, D.A(c).pos.x - D.X + 3.4, D.A(c).pos.z, { v: 0.72 });
              climb(D, ['you', 'migo', 'tonton', 'mama'], 0.85, 3.6);
              await say({ shot: PATHV(D, x + 0.9, { to: x + 3.2, sec: 5 }) });
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:25 AM
    t_wave: {
      tone: 'tense',
      near: 'migo',
      still: 1.2,
      set(D) {
        const W = top(D, 'sunny', 'out');
        W.people('look');
        W.safe.visible = false;
        D.music('storm');
        D.on(VIEW);
        mood(D, 'worried', ...ALL);
        D.cam(OVER(D));
      },
      cues: [
        async (D, say) => {
          const W = D.s.W;
          W.tide('one', 7.5);
          D.a.bed({ sea: 1.2 });
          await say({ shot: SEAVIEW(D), c: '#1a74c9', sec: 1.9 });
        },
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(4.4);
          D.cam(OVER(D));
          await p;
          await D.wait(0.5);
        },
        async (D, say) => {
          face(D);
          mood(D, 'worried', ...ALL);
          D.look('mama', 'you');
          D.look('papa', 'lola');
          const p = say({
            shot: D.group(['tonton', 'mama', 'migo', 'you', 'papa', 'lola'], { pad: 0.6, h: 1.8, y: 0.92, max: 3.3 }),
          });
          await D.wait(2.2);
          D.s.W.tide('back', 6);
          D.a.bed({ sea: 0.6 });
          D.cam(SEAVIEW(D));
          await p;
          await D.wait(1.0);
        },
        async (D, say) => {
          D.mood('migo', 'happy');
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.act('migo', 'tug', { with: 'you', dur: 1.2 });
          await say({
            shot: D.two('you', 'migo', { pad: 0.82, h: 1.35, y: 0.68 }),
            act: 'point',
            ao: { at: [1.5, -2, -8] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.cam(D.group(['migo', 'you', 'papa'], { pad: 0.7, h: 1.7, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /stay|\bwait\b|\bhere\b|on the hill|more wave|another wave|hintay|\bdito\b|manatili|\bmuna\b|mas marami|baka|not yet|hindi pa/,
          bond: { migo: 1, mama: 1 },
          you: async (D, say) => {
            D.face('you', 'migo');
            await say({ shot: null, act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.on(VIEW);
              D.sfx('roar');
              D.a.bed({ sea: 1.3 });
              D.s.W.tide('two', 5.0);
              mood(D, 'surprised', ...ALL);
              D.cam(SEAVIEW(D));
              const p = say({ shot: null });
              await D.wait(3.9);
              D.cam(OVER(D));
              await p;
              await D.wait(0.4);
            },
            async (D, say) => {
              face(D);
              D.look('mama', 'you');
              D.look('you', 'mama');
              mood(D, 'worried', ...ALL);
              D.act('papa', 'hug', { with: 'lola', dur: 3 });
              await say({
                shot: D.group(['mama', 'migo', 'you', 'papa'], { pad: 0.64, h: 1.8, y: 0.92 }),
                act: 'heart',
              });
            },
          ],
        },
        {
          like: /go down|\bdown\b|house|\bcheck\b|\bhome\b|quick look|\bbahay\b|\buwi\b|umuwi|silip|bumaba|\bbaba\b|babalik|tingnan|titingnan/,
          bond: { papa: -1 },
          you: async (D, say) => {
            D.to('you', -3.6, 0.15, { v: brisk });
            await say({
              shot: D.free([-1.0, 1.5, 5.8], [-0.9, 0.88, -0.3], 42, {
                to: [
                  [-3.0, 1.45, 5.8],
                  [-3.0, 0.8, -0.3],
                ],
                sec: 3,
              }),
              act: null,
            });
          },
          cues: [
            async (D, say) => {
              const y = D.A('you');
              y.path = null;
              y.pos.set(D.X - 3.8, 0, 0.12);
              y.yaw = y.yawT = -R;
              y.lookAt(null);
              D.to('you', -6.4, 0.12, { v: 0.95 });
              await say({ shot: D.free([-5.0, 1.1, 6.0], [-5.0, 0.2, -0.3], 42) });
            },
            async (D, say) => {
              D.sfx('roar');
              D.a.bed({ sea: 1.3 });
              D.s.W.tide('two', 5.0);
              D.A('you').path = null;
              D.A('you').yawT = -2.4;
              D.mood('you', 'afraid');
              await say({ shot: D.cu('you', { abs: -0.7, w: 1.25, h: 1.0 }), c: '#1a74c9', sound: null });
            },
            async (D, say) => {
              D.cam(SEAVIEW(D));
              const p = say({ shot: null });
              await D.wait(2.9);
              D.cam(D.free([-4.2, 1.35, 6.0], [-4.1, 0.55, -0.3], 42));
              D.to('you', -2.0, 0.05, { v: 2.9, face: 0.5 });
              D.to('papa', -1.35, 0.12, { v: 2.2, face: -0.8 });
              await p;
            },
            async (D, say) => {
              const y = D.A('you'),
                p = D.A('papa');
              y.path = p.path = null;
              y.pos.set(D.X - 1.95, 0, 0.05);
              p.pos.set(D.X - 1.32, 0, 0.1);
              D.face('papa', 'you');
              D.face('you', 'papa');
              D.look('papa', 'you');
              D.look('you', 'papa');
              await say({ shot: D.two('you', 'papa', { pad: 0.9, h: 1.8, y: 0.92 }), act: 'open' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 12:30 PM
    t_clear: {
      near: 'tonton',
      set(D) {
        const W = top(D, 'sunny', 'calm');
        W.sea.set({ y: -9.2, f: -29.5, mud: 0.25 });
        W.people('rest');
        D.music('soft');
        D.put('banig', 0.05, 0.004, 0.42, 0.03);
        radioAt(D, 0.86, 0.0, 0.86, -0.35);
        D.put('crackers', 0.05, 0.02, 0.78, 0.3);
        D.put('water', 0.3, 0.02, 0.66);
        D.on({
          you: [-0.26, 0.34, 0.15, { low: FLOOR, mood: 'neutral' }],
          migo: [0.32, 0.3, -0.15, { low: FLOOR, mood: 'neutral' }],
          mama: [0.92, 0.1, -0.4, { low: FLOOR, mood: 'happy' }],
          papa: [1.52, -0.22, -0.4, { mood: 'neutral' }],
          lola: [2.02, 0.2, -0.6, { low: ['sit', { h: 0.27 }], mood: 'neutral' }],
          tonton: [-0.92, 0.4, 0.5, { low: FLOOR, mood: 'neutral' }],
        });
        D.put('stool', 2.02, 0, 0.2);
        D.act('migo', 'reach', { at: [0.05, 0.1, 0.76], dur: 2 });
        D.cam(D.free([0.15, 1.75, 6.6], [0.1, 0.66, 0.0], 42));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(1.6);
          D.act('mama', 'reach', { at: [0.2, 0.2, 0.6], dur: 1.6 });
          D.act('tonton', 'pat', {});
          await p;
        },
        async (D, say) => {
          D.sfx('static');
          D.eyes(D.s.thing('radio').position);
          const p = say({ shot: D.on3('radio', { w: 0.95, h: 0.9, up: 0.22, ang: -0.1 }) });
          await D.wait(3.2);
          D.cam(D.group(['tonton', 'you', 'migo', 'mama', 'papa'], { pad: 0.55, h: 1.7, y: 0.8, max: 3 }));
          mood(D, 'happy', ...ALL);
          D.act('migo', 'cheer');
          await p;
        },
        async (D, say) => {
          up(D, 'tonton', 'you', 'migo');
          D.to('tonton', -0.92, 0.72, { v: brisk, face: 'you' });
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          await say({ shot: D.two('tonton', 'you', { pad: 0.9, h: 1.45, y: 0.74 }), act: 'hop' });
        },
      ],
      hold(D) {
        up(D, 'you');
        D.face('you', 'tonton');
        D.cam(D.group(['tonton', 'you', 'migo'], { pad: 0.7, h: 1.45, y: 0.74 }), 0.5);
      },
      ways: [
        {
          like: /\bstay|grown|\bwalk\b|go home|\baway\b|matatanda|matanda|umuwi|\buwi\b|lumayo|\blayo\b|not the beach|huwag sa|\bwag sa|family|pamilya|sumabay|sasabay/,
          bond: { tonton: 1, mama: 1 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              D.jump('hill', 'sunny', null, {});
              const W = D.s.W;
              W.tide('calm');
              const L = -R;
              D.on({
                tanod: [-8.3, 0.12, L, { open: false }],
                papa: [-6.9, 0.28, L, { open: false }],
                lola: [-6.35, 0.02, L, { open: false }],
                you: [-5.4, 0.25, L, { open: false }],
                migo: [-4.9, -0.02, L, { open: false }],
                tonton: [-4.4, 0.28, L, { open: false }],
                mama: [-3.7, 0.05, L, { open: false }],
              });
              mood(D, 'happy', ...ALL, 'tanod');
              for (const c of [...ALL, 'tanod']) {
                D.A(c).lookAt(null);
                D.to(c, D.A(c).pos.x - D.X - 4.6, D.A(c).pos.z, { v: 0.68 });
              }
              D.hands('papa', 'lola');
              await say({ shot: PATHV(D, -6.4, { to: -9.4, sec: 7 }) });
              D.handsEnd();
            },
            async (D, say) => {
              D.jump('hill', 'sunny', null, {
                tanod: [-8.4, 0.05, 0.55, { mood: 'happy' }],
                you: [-7.65, 0.22, -0.35, { mood: 'proud' }],
                tonton: [-7.1, 0.02, -0.45, { mood: 'happy' }],
                migo: [-6.6, 0.25, -0.5, { mood: 'happy' }],
              });
              D.look('tanod', 'you');
              for (const c of ['you', 'tonton', 'migo']) D.look(c, 'tanod');
              await say({ shot: D.free([-7.85, 0.45, 5.6], [-7.85, -0.24, 0], 40), act: 'heart' });
            },
          ],
        },
        {
          like: /\brace|\bbeach|\bpail|\brun\b|karera|unahan|takbo|dalampasigan|balde|timba|tabing-dagat|tabing dagat/,
          bond: { tonton: 1, papa: -1 },
          you: { act: 'hop' },
          cues: [
            async (D, say) => {
              D.jump('shore', 'sunny', null, {
                you: [-0.2, 0.95, -0.4, { mood: 'surprised', open: false }],
                tonton: [0.42, 0.8, -0.4, { mood: 'surprised', open: false }],
              });
              const W = D.s.W;
              W.boats('mess');
              W.wreck.visible = true;
              W.tide('calm', 0, { mud: 0.3 });
              D.a.bed({ sea: 0.7 });
              D.A('you').yaw = D.A('you').yawT = 2.8;
              D.A('tonton').yaw = D.A('tonton').yawT = 3.3;
              const p = say({ shot: D.free([0.2, 2.1, 4.8], [0.9, 0.2, -2.0], 46) });
              await D.wait(2.4);
              for (const c of ['you', 'tonton']) {
                D.A(c).yawT = 0.3;
                D.mood(c, 'worried');
                D.look(c, D.V(1.0, 0, 0.5));
              }
              await p;
            },
            async (D, say) => {
              D.on({ tanod: [-2.7, 1.0, 1.1, { mood: 'afraid' }] });
              D.to('tanod', -1.1, 0.95, { v: 2.4, face: 0.7 });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              D.A('you').yawT = -0.6;
              D.A('tonton').yawT = -0.6;
              await say({ shot: D.free([-0.35, 1.45, 5.6], [-0.35, 0.95, 0.6], 41), act: 'open' });
            },
            async (D, say) => {
              D.hands('tanod', 'you');
              const T = -R;
              for (const c of ['tanod', 'you', 'tonton']) {
                D.A(c).yawT = T;
                D.A(c).lookAt(null);
              }
              D.on({ mama: [-4.6, 0.75, 1.0, { mood: 'worried' }], papa: [-5.2, 0.6, 1.0, { mood: 'worried' }] });
              D.to('tanod', -3.3, 0.85, { v: 1.0 });
              D.to('you', -2.6, 0.95, { v: 1.0 });
              D.to('tonton', -2.0, 0.8, { v: 1.0 });
              await say({ shot: D.free([-2.4, 1.5, 6.4], [-2.6, 0.9, 0.4], 42) });
              D.handsEnd();
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = beach(D, 'sunny', 'calm');
    W.doorT = W.doorK = 1;
    W.boats(k === 'hero' || k === 'safe' ? 'up' : 'mess');
    W.weed.visible = true;
    D.music('warm');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried',
      x = -2.55;
    D.on({
      you: [x - 0.1, 0.92, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [x + 0.36, 1.06, -0.1, { mood: good ? 'joy' : 'worried' }],
      papa: [x - 0.66, 0.6, 0.35, { mood: m }],
      mama: [x + 0.86, 0.58, -0.35, { mood: m }],
      lola: [x + 1.38, 0.78, -0.5, { mood: m }],
    });
    if (k === 'beach')
      D.on({ tanod: [x - 0.7, 0.8, 0.4, { mood: 'worried' }], papa: [x - 1.3, 0.5, 0.45, { mood: 'worried' }] });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(
      D.group(
        k === 'beach' ? ['papa', 'tanod', 'you', 'migo', 'mama', 'lola'] : ['papa', 'you', 'migo', 'mama', 'lola'],
        { pad: 0.62, h: 1.8, y: 0.92, max: 3.2 },
      ),
    );
    if (good) cheerNow(D, ['migo', 'mama', 'papa', 'lola']);
  },
  endCue: async (D, say, s, l) => {
    const b = D.A('tanod').root.visible;
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(
      D.group(b ? ['papa', 'tanod', 'you', 'migo', 'mama', 'lola'] : ['papa', 'you', 'migo', 'mama', 'lola'], {
        pad: 0.62,
        h: 1.8,
        y: 0.92,
        max: 3.2,
      }),
      0.8,
    );
    await D.wait(1.2);
  },
};
void S;
