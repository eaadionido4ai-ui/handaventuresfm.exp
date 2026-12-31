// How The Big Shake is acted out at home. Every line of stories/story-quake-home.js has a place here, in order.
// Distances are in meters from the middle of each set. Nobody is ever shown hurt: a cut is a stumble and a kind word.
import { run, brisk, radioAt, cheerNow, toYou, PI } from './acts.js';
import { U } from './mat.js';
import { homeShake, yardShake } from './sets-more.js';
const SEAT = ['sit', { h: 0.435 }],
  FLOOR = ['sit', { h: 0.02 }],
  DESK = ['duck', { deep: true, grip: true }],
  DESKR = ['duck', { deep: true, grip: 'R' }],
  DOWN = ['duck', {}];
const KIDS = ['you', 'migo'];
const rock = (D, k) => {
  const W = D.s.W;
  if (W.shake != null) W.shake = k;
  D.s.cam.rum = 0.42 * k;
  if (!k) {
    delete D.s.free.rumble;
    return;
  }
  let t = 2.6;
  D.s.free.rumble = (dt) => {
    t -= dt;
    if (t < 0) {
      t = 2.8;
      D.sfx('rumble', 0.7);
    }
  };
};
const up = (D, ...l) => {
  for (const c of l) D.A(c).low(null);
};
const mood = (D, m, ...l) => {
  for (const c of l) D.mood(c, m);
};
const home = (D, sky, light, cab = 'up', after = false) => {
  const W = D.s.place('sala'),
    q = homeShake(W);
  D.sky(sky, 0, light);
  q.cabAt(cab);
  q.after(after);
  return W;
};
const front = (D, sky) => {
  const W = D.s.place('yard');
  yardShake(W);
  D.sky(sky);
  return W;
};
const lamp = (D) => D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
const stand = (s) => (s.flags.strap ? 'strap' : 'up'),
  after = (s) => (s.flags.strap ? 'strap' : 'down');
// Saturday, around Mama's map
const MAP = [0.1, 0.727, 0.17],
  overMap = (D, o = {}) => D.free([0.1, 2.42, 1.42], [0.1, 0.73, 0.15], 40, o);
const planning = (D, s) => {
  const W = home(D, 'sunny', 'day', stand(s)),
    q = W.q;
  q.meal.visible = false;
  q.chairs[2].visible = q.chairs[3].visible = false;
  D.on({
    lola: [-0.96, 0.14, PI / 2 - 0.34, { low: SEAT }],
    mama: [-0.2, -0.66, 0.1],
    you: [0.5, -0.64, -0.1],
    migo: [1.18, 0.14, -PI / 2 + 0.34, { low: SEAT }],
  });
  D.put('map', ...MAP);
  D.s.thing('map').userData.star(false);
  D.put('marker', 0.44, 0.74, 0.3, 0.9);
  const m = D.V(...MAP);
  for (const c of ['mama', 'you', 'migo', 'lola']) D.look(c, m);
  return W;
};
// the family at dinner
const DINNER = {
  lola: [-0.96, 0.12, PI / 2 - 0.3, { low: SEAT }],
  papa: [1.18, 0.12, -PI / 2 + 0.3, { low: SEAT }],
  you: [-0.24, -0.56, 0.06, { low: SEAT }],
  migo: [0.44, -0.56, -0.06, { low: SEAT }],
  mama: [-1.16, -0.62, 0.55],
};
// in the dark, after the shaking
const dark = (D, s) => {
  const W = home(D, 'clear', 'dark', after(s), true);
  U.power.value = 0;
  W.q.chairs[2].visible = W.q.chairs[3].visible = false;
  D.glow('b', { p: [0.4, 1.7, 3.6], c: '#9fb4ff', i: 1.7, d: 8 });
  return W;
};
const beam = (D, at, hand = 'R') => {
  D.give('flashlight', 'you', { hand });
  D.torch('flashlight', at);
};
const W0 = (D) => {
  D.s.W.rocker.visible = false;
}; // Lola's chair would hide Papa at the window
// the open lot across the street
const LOT = {
  you: [1.3, 7.3, 0.18, { low: FLOOR }],
  migo: [1.82, 7.52, -0.05, { low: FLOOR }],
  mama: [2.42, 7.18, -0.4, { low: FLOOR }],
  lola: [0.62, 7.06, 0.32, { low: ['sit', { h: 0.27 }] }],
  papa: [-0.02, 6.8, 0.35],
};
const ALLFIVE = { pad: 0.62, h: 1.85, y: 0.95, max: 3.0 };
const night = (D) => {
  const W = front(D, 'clear');
  U.power.value = 0;
  W.doorT = W.doorK = 1;
  W.q.people('night');
  D.put('banig', 1.55, 0.004, 7.46, 0.04);
  D.put('banig#2', 2.62, 0.004, 7.26, -0.1);
  D.put('stool', 0.62, 0, 7.06);
  D.put('flashlight', 1.62, 0.03, 8.12, 0, -PI / 2);
  D.s.thing('flashlight').userData.lit(true);
  D.glow('a', { p: [1.5, 1.35, 8.7], c: '#ffe2a8', i: 6.5, d: 7 });
  return W;
};
const step = (D) => {
  D.s.free.step = () => {
    for (const c of D.s.cast)
      if (c.H) {
        const x = c.pos.x - D.X;
        c.pos.y = c.pos.z < -1.9 && Math.abs(x) < 0.66 ? 0.13 : 0;
      }
  };
};

export { rock, up, mood, home, lamp, DINNER, KIDS, DESK, DESKR, DOWN };
export default {
  cover(D) {
    const W = home(D, 'clear', 'lit');
    lamp(D);
    W.q.chairs[2].visible = W.q.chairs[3].visible = false;
    D.on({
      you: [-0.2, 1.46, 0.1, { mood: 'sure' }],
      migo: [0.26, 1.72, -0.08, { mood: 'worried' }],
      papa: [-0.84, 0.98, 0.35, { mood: 'worried' }],
      mama: [0.8, 1.02, -0.25, { mood: 'worried' }],
      lola: [1.26, 1.22, -0.4, { mood: 'worried' }],
    });
    W.shake = W.q.sw = 0.5;
    const u = D.V(0, 2.1, -0.4);
    for (const c of ['lola', 'mama', 'papa']) D.look(c, u);
    D.look('migo', 'you');
    D.look('you', 'cam');
    D.cam(D.wide(0.02, 1.3, { w: 2.65, h: 1.75, y: 0.82, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Saturday, 10:00 AM
    h_strap: {
      near: 'papa',
      set(D) {
        const W = home(D, 'sunny', 'day');
        D.music('play');
        W.q.meal.visible = W.q.chairs[0].visible = W.rocker.visible = false;
        W.q.tools.visible = true;
        D.on({ papa: [-1.52, -1.22, 0.3], migo: [-2.02, -0.52, -0.1, { low: FLOOR }], you: [-0.92, -0.42, -0.75] });
        D.give('drill', 'papa', { hand: 'R', z: 0.24, y: 0.86 });
        D.give('strap', 'papa', { hand: 'L', x: 0.24, y: 0.98, z: 0.22 });
        D.look('papa', 'you');
        D.look('you', 'papa');
        D.look('migo', W.q.blocks[7].getWorldPosition(D.V(0, 0, 0)));
        D.cam(
          D.free([-0.5, 1.65, 6.4], [-0.9, 1.1, -0.8], 40, {
            to: [
              [-1.35, 1.4, 4.5],
              [-1.62, 1.0, -1.0],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          await say({
            shot: D.free([-0.95, 1.3, 3.35], [-1.92, 1.08, -1.4], 41),
            act: 'point',
            ao: { at: [-2.3, 1.6, -1.8], dur: 3 },
          });
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.mood('migo', 'joy');
          await say({ shot: D.free([-1.62, 0.92, 2.5], [-2.1, 0.56, -0.7], 36), act: 'cheer' });
        },
        async (D, say) => {
          D.look('you', D.V(-2.3, 1.5, -1.8));
          const p = say({ shot: D.cu('you', { abs: -0.15, w: 1.0 }), act: 'think' });
          await D.wait(1.9);
          D.cam(D.free([-1.25, 1.2, 3.6], [-2.18, 0.98, -1.3], 39), 0.8);
          await p;
          await D.wait(0.5);
        },
      ],
      hold(D) {
        D.look('you', 'papa');
        D.look('papa', 'you');
        D.cam(D.free([-1.05, 1.3, 4.3], [-1.55, 0.92, -0.9], 39), 0.6);
      },
      ways: [
        {
          like: /strap|kabit|tali|fix|ayos|ayusin|\bnow\b|ngayon|help|tulong|wall|pader|papa|drill|safe|hold|hawak|cabinet|aparador/,
          bond: { papa: 1 },
          you: async (D, say) => {
            D.look('you', 'papa');
            await say({
              shot: D.two('papa', 'you', { pad: 0.85, h: 1.85, y: 0.95 }),
              act: 'point',
              ao: { at: [-2.0, 0.6, -0.5] },
            });
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              up(D, 'migo');
              D.A('migo').pos.set(D.X - 0.62, 0, -0.62);
              D.face('migo', -0.95);
              D.A('papa').pos.set(D.X - 1.38, 0, -1.8);
              D.face('papa', -1.45, false);
              D.A('you').pos.set(D.X - 2.02, 0, -1.24);
              D.face('you', -2.5, false);
              D.s.hide('strap');
              q.cabAt('strap');
              D.act('papa', 'reach', { at: [-1.76, 1.5, -2.02], hold: true, lean: 0.06 });
              D.act('you', 'reach', { at: [-2.16, 1.04, -1.7], both: true, at2: D.V(-2.36, 1.02, -1.7), hold: true });
              const h = D.V(-2.2, 1.5, -1.9);
              for (const c of ['papa', 'you', 'migo']) D.look(c, h);
              const p = say({ shot: D.free([-1.3, 1.4, 2.7], [-1.8, 1.1, -1.7], 41) });
              D.sfx('drill');
              await D.wait(1.25);
              D.sfx('drill');
              D.cam(D.free([-1.42, 1.52, 0.75], [-1.7, 1.42, -2.0], 38), 0.7);
              await D.wait(1.3);
              D.sfx('drill', 0.8);
              await p;
            },
            async (D, say) => {
              const P = D.A('papa'),
                Y = D.A('you');
              P.release();
              Y.release();
              P.pos.set(D.X - 1.46, 0, -1.02);
              Y.pos.set(D.X - 0.92, 0, -0.62);
              D.face('papa', 0.35);
              D.face('you', 'papa');
              D.look('papa', 'you');
              D.look('you', 'papa');
              mood(D, 'proud', 'you');
              D.look('migo', 'you');
              D.A('migo').pos.set(D.X - 0.42, 0, -0.3);
              D.face('migo', -0.7);
              await say({ shot: D.free([-0.7, 1.35, 3.7], [-1.42, 1.02, -1.0], 40), act: 'nod' });
            },
          ],
        },
        {
          like: /tower|tore|ibang araw|next time|play|laro|build|block|later|mamaya|another day|bukas|tomorrow|migo|taller|gawa/,
          bond: { migo: 1, papa: -1 },
          you: async (D, say) => {
            D.to('you', -1.52, -0.28, { v: brisk, face: -0.55 });
            D.look('you', 'migo');
            D.look('migo', 'you');
            await say({ shot: D.free([-1.35, 1.1, 3.1], [-1.8, 0.72, -0.5], 37), act: 'yay' });
          },
          cues: [
            async (D, say) => {
              D.A('you').low(...FLOOR);
              D.look('papa', 'you');
              await say({ shot: D.full('papa', { w: 1.55, h: 1.9, abs: 0.15 }), act: 'shrug' });
            },
            async (D, say) => {
              D.face('papa', D.V(-1.3, 0, -0.98), false);
              D.cam(D.free([-0.55, 1.25, 2.9], [-1.4, 0.8, -1.0], 38));
              D.act('papa', 'pick', { dur: 2.0 });
              await D.wait(0.6);
              D.s.drop('strap');
              const t = D.toss('strap', [-1.3, 0.24, -0.98], 0.35, { arc: 0.06, spin: [1.5, 0, 0] });
              D.sfx('tap');
              const p = say({ shot: null });
              await t;
              await D.wait(1.2);
              D.look('you', 'papa');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 11:00 AM
    h_meet: {
      near: 'mama',
      set(D, s) {
        planning(D, s);
        D.music('soft');
        D.give('marker', 'mama', { hand: 'R', x: -0.16, y: 0.9, z: 0.3, rx: 1.1 });
        D.cam(
          D.free([0.1, 1.7, 6.0], [0.1, 1.05, -0.3], 38, {
            to: [
              [0.1, 1.55, 4.9],
              [0.1, 0.92, -0.2],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(1.8);
          D.act('mama', 'reach', { at: [0.02, 0.78, 0.06], dur: 3.5 });
          D.cam(overMap(D));
          D.sfx('cloth', 0.6);
          await p;
          await D.wait(0.5);
        },
        async (D, say) => {
          D.look('mama', 'you');
          D.look('you', 'mama');
          D.look('migo', 'mama');
          D.look('lola', 'mama');
          await say({ shot: D.full('mama', { w: 1.55, h: 1.5, y: 1.05, abs: 0.05 }), act: 'talkL' });
        },
        async (D, say) => {
          D.look('lola', 'you');
          D.look('you', 'lola');
          await say({ shot: D.cu('lola', { abs: 0.45, w: 1.15 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', 'mama');
        D.cam(D.free([0.1, 1.45, 4.7], [0.1, 0.92, -0.2], 38), 0.6);
      },
      ways: [
        {
          like: /\blot\b|open|field|grass|damo|across|bakante|malawak|space|away|nothing above|walang|tapat/,
          bond: { mama: 1, lola: 1 },
          you: async (D, say) => {
            D.look('you', D.V(...MAP));
            await say({
              shot: D.two('mama', 'you', { pad: 0.8, h: 1.35, y: 1.02 }),
              act: 'point',
              ao: { at: [0.25, 0.75, 0.3] },
            });
          },
          cues: [
            async (D, say) => {
              D.look('you', 'mama');
              D.look('migo', 'mama');
              await say({ shot: D.free([0.1, 1.4, 4.5], [0.1, 0.95, -0.2], 38), act: 'open' });
            },
            async (D, say) => {
              D.give('marker', 'you', { hand: 'R', x: -0.14, y: 0.76, z: 0.26, rx: 1.1 });
              D.look('you', D.V(...MAP));
              D.act('you', 'reach', { at: [0.42, 0.76, 0.28], dur: 2.4 });
              D.mood('you', 'happy');
              const p = say({ shot: overMap(D) });
              await D.wait(1.0);
              D.sfx('cloth');
              D.s.thing('map').userData.star(true);
              D.sfx('twinkle');
              await p;
              await D.wait(0.3);
              D.jump('yard', 'sunny', null, {});
              yardShake(D.s.W).calm();
              D.s.W.loose.visible = true;
              D.cam(
                D.free([0.9, 6.4, 15.6], [1.35, 0.2, 5.6], 40, {
                  to: [
                    [1.1, 5.4, 14.6],
                    [1.5, 0.2, 6.0],
                  ],
                  sec: 3,
                }),
              );
              D.sfx('twinkle');
              await D.wait(2.8);
            },
          ],
        },
        {
          like: /post|poste|light|ilaw|bright|maliwanag|lamp|wire|electric|kuryente/,
          bond: { mama: -1 },
          you: async (D, say) => {
            D.look('you', D.V(...MAP));
            await say({
              shot: D.two('mama', 'you', { pad: 0.8, h: 1.35, y: 1.02 }),
              act: 'point',
              ao: { at: [0.18, 0.75, 0.0] },
            });
          },
          cues: [
            async (D, say) => {
              D.jump('yard', 'sunny', null, {});
              await say({
                shot: D.free([2.7, 0.75, 5.0], [4.0, 3.15, 0.35], 50, {
                  to: [
                    [3.0, 0.7, 4.4],
                    [4.15, 3.75, 0.35],
                  ],
                  sec: 4,
                }),
              });
            },
            async (D, say, s) => {
              D.jump('sala', 'sunny', 'day', {});
              planning(D, s);
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.mood('you', 'worried');
              await say({ shot: D.free([0.1, 1.4, 4.5], [0.1, 0.95, -0.2], 38), act: 'heart' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:20 PM
    h_shake: {
      tone: 'tense',
      near: 'migo',
      still: 2.4,
      set(D, s) {
        home(D, 'clear', 'lit', stand(s));
        D.music('hush');
        lamp(D);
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
          const p = say({ shot: D.free([0.05, 1.3, 3.9], [0.02, 1.62, -0.5], 47) });
          mood(D, 'afraid', 'you', 'migo');
          mood(D, 'worried', 'papa', 'mama', 'lola');
          await D.wait(2.3);
          D.cam(D.free([0.1, 1.42, 2.2], [0.1, 0.76, 0.08], 40));
          D.sfx('can');
          await D.wait(1.7);
          D.sfx('can');
          D.cam(D.group(['you', 'migo'], { pad: 0.95, h: 1.5, y: 0.98 }));
          await p;
        },
        async (D, say) => {
          D.sfx('creak');
          await say({ shot: D.free([-0.95, 1.42, 3.0], [-2.2, 1.14, -1.8], 43) });
        },
        async (D, say) => {
          const q = D.s.W.q;
          D.cam(D.free([-0.8, 1.38, 3.3], [-2.12, 0.92, -1.3], 45));
          D.sfx('creak');
          await D.wait(0.35);
          const f = D.each(0.85, (u) => q.fall(u));
          await D.wait(0.66);
          await say({ c: '#c4661a' });
          await f;
          q.cabAt('down');
        },
        async (D, say) => {
          const at = D.V(-2.2, 0.3, -0.7);
          for (const c of ['you', 'migo', 'lola', 'papa', 'mama']) D.look(c, at);
          mood(D, 'afraid', 'you', 'migo');
          const p = say({ shot: D.free([-0.85, 1.22, 2.9], [-2.12, 0.4, -0.5], 43) });
          await D.wait(2.4);
          D.cam(D.cu('migo', { abs: -0.15, w: 1.1 }));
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
          bond: { migo: 1, lola: 1 },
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
              await D.wait(2.5);
              D.cam(D.free([0.1, 0.55, 3.9], [0.1, 0.44, 0.1], 36), 0.9);
              await p;
            },
            async (D, say) => {
              D.look('mama', 'lola');
              D.look('lola', 'mama');
              await say({ shot: D.free([-1.05, 1.05, 4.1], [-1.16, 0.7, 0.3], 36), act: null });
            },
            async (D, say) => {
              const p = say({ shot: D.free([0.05, 1.4, 5.6], [0.05, 0.92, -0.2], 39) });
              await D.wait(1.9);
              rock(D, 0.35);
              await D.wait(1.4);
              rock(D, 0);
              D.music('soft');
              D.A('lola').release();
              D.eyes(D.V(0, 2.1, -0.4));
              await p;
            },
          ],
        },
        {
          like: /run|takbo|door|pinto|outside|labas|exit|get out|escape/,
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
              const q = D.s.W.q,
                f = q.frame;
              D.A('papa').pos.set(D.X + 2.05, 0, 0.0);
              D.A('you').pos.set(D.X + 1.18, 0, -1.14);
              D.A('migo').pos.set(D.X + 0.6, 0, -1.02);
              for (const c of KIDS) {
                D.act(c, 'stumble', { dur: 3.2 });
                D.mood(c, 'afraid');
                D.face(c, 0.5, false);
              }
              D.cam(D.free([1.18, 1.4, 2.0], [0.96, 1.02, -1.5], 43));
              const p = say({ shot: null });
              await D.wait(1.2);
              const a = f.position.clone();
              D.sfx('whoosh2');
              await D.each(0.55, (u) => {
                f.position.set(a.x + 0.1 * u, a.y + (0.03 - a.y) * u * u, a.z + (-1.62 - a.z) * u);
                f.rotation.set(-1.45 * u, 0, 0.35 * u);
              });
              D.sfx('crash');
              D.shake(0.6);
              for (const c of KIDS) D.look(c, D.V(0.9, 0.05, -1.6));
              await D.wait(0.8);
              D.cam(D.free([1.18, 1.3, 0.75], [0.95, 0.32, -1.5], 44), 0.6);
              await p;
            },
            async (D, say) => {
              D.A('papa').pos.set(D.X + 2.0, 0, -0.55);
              D.to('papa', 1.76, -0.86, { v: 1.6, face: -0.7, open: false });
              D.look('papa', 'you');
              for (const c of KIDS) {
                D.look(c, 'papa');
                D.face(c, 0.9, false);
              }
              await say({ shot: D.free([1.22, 1.5, 3.0], [1.26, 1.0, -1.0], 41), act: 'open' });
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
              await D.wait(2.2);
              rock(D, 0.35);
              await D.wait(1.2);
              rock(D, 0);
              D.music('soft');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:22 PM, in the dark
    h_glass: {
      aside: [[/\b(sweep|walis|broom|clean|linis)\b/, 'Good idea, but later. Let’s get everyone out first.']],
      near: 'migo',
      set(D, s) {
        dark(D, s);
        D.music('soft');
        D.on({
          you: [-0.34, 1.62, 0.1, { mood: 'worried' }],
          migo: [0.14, 1.84, -0.05, { mood: 'worried' }],
          papa: [0.86, 1.52, -0.3, { mood: 'worried' }],
          mama: [-1.02, 1.42, 0.35, { mood: 'worried' }],
          lola: [-1.5, 1.16, 0.45, { mood: 'worried' }],
        });
        D.wear(KIDS, { bare: true });
        D.put('slippers', -0.62, 0, 2.16, 0.15);
        D.put('slippers#2', -0.28, 0, 2.3, -0.12);
        D.s.thing('slippers#2').userData.paint('#e4473a', '#2b3a55');
        D.put('stool', -0.98, 0, 2.02);
        D.put('flashlight', -0.98, 0.33, 2.02, 0.5);
        D.look('papa', 'you');
        D.cam(
          D.free([0, 1.55, 7.2], [0, 1.05, 0.2], 39, {
            to: [
              [0, 1.4, 6.2],
              [0, 0.92, 0.6],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.eyes('papa');
          await say({ shot: D.full('papa', { w: 1.6, h: 1.9, abs: 0.05 }), act: 'open' });
        },
        async (D, say) => {
          D.sfx('can');
          const p = say({
            shot: D.free([0.35, 1.15, 3.35], [0.3, 0.02, 1.05], 40, {
              to: [
                [0.7, 1.1, 3.2],
                [0.72, 0.02, 1.0],
              ],
              sec: 4,
            }),
          });
          D.eyes(D.V(0.3, 0, 1.1));
          mood(D, 'surprised', ...KIDS);
          await D.wait(1.6);
          D.sfx('can');
          await p;
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.cu('migo', { abs: 0, w: 1.1 }), act: 'shiver' });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.look('migo', 'you');
        D.cam(D.free([-0.18, 1.0, 5.7], [-0.18, 0.56, 1.8], 38), 0.6);
      },
      ways: [
        {
          like: /slipper|tsinelas|shoe|sapatos|flash|ilaw|light|wait|hintay|careful|ingat|slow|dahan/,
          bond: { migo: 1, mama: 1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'open' });
            await D.wait(1.5);
            D.act('you', 'pick', { dur: 1.3 });
            await D.wait(0.5);
            beam(D, [0.35, 0, 1.1]);
            D.sfx('click');
            await D.wait(0.5);
            D.wear(KIDS, { slip: true });
            D.hide('slippers', 'slippers#2');
            D.sfx('tap');
            D.act('migo', 'hop');
            D.mood('migo', 'happy');
            await p;
          },
          cues: [
            async (D, say) => {
              const P = {
                you: [1.62, 0.86],
                migo: [1.46, 1.36],
                mama: [1.62, 1.9],
                lola: [-1.7, 1.1],
                papa: [-1.3, 1.5],
              };
              for (const c in P) {
                D.A(c).pos.set(D.X + P[c][0], 0, P[c][1]);
                D.face(c, 2.6, false);
              }
              D.torch('flashlight', [1.1, 0, -0.78]);
              D.s.light.torch.i = 6;
              D.look('you', D.V(1.1, 0, -0.8));
              D.look('migo', D.V(1.1, 0, -0.8));
              const p = say({ shot: D.free([1.72, 1.05, 0.62], [1.02, 0.02, -0.86], 44) });
              await D.wait(2.0);
              D.cam(D.free([0.1, 2.05, 2.7], [1.22, 0.42, -0.55], 45), 0.8);
              D.to('you', 1.72, -0.62, { v: 0.6, face: 2.5, open: false });
              D.to('migo', 1.66, -0.02, { v: 0.6, face: 2.5, open: false });
              D.to('mama', 1.6, 0.7, { v: 0.65, face: 2.6, open: false });
              await p;
            },
            async (D, say) => {
              D.A('mama').go(D.X + 1.46, 0.6, 1);
              D.face('you', 0.1);
              D.face('migo', 0.0);
              D.face('mama', 0.1);
              D.look('you', 'mama');
              D.look('mama', 'you');
              mood(D, 'proud', 'you');
              D.A('you').pos.set(D.X + 1.02, 0, 1.22);
              D.A('migo').pos.set(D.X + 1.46, 0, 1.44);
              D.A('mama').pos.set(D.X + 0.46, 0, 1.12);
              D.A('lola').pos.set(D.X - 0.1, 0, 1.1);
              D.A('papa').pos.set(D.X + 2.0, 0, 1.55);
              for (const c of ['you', 'migo', 'mama', 'lola', 'papa']) {
                const a = D.A(c);
                a.go(a.pos.x, a.pos.z, 9);
              }
              D.torch('flashlight', [0.9, 0, 2.6]);
              D.glow('a', { p: [0.8, 1.2, 3.0], c: '#ffe2a8', i: 3.2, d: 5 });
              await say({ shot: D.group(['mama', 'you', 'migo'], { pad: 0.72, h: 1.75, y: 0.9 }), act: 'clap' });
            },
          ],
        },
        {
          like: /run|takbo|bare|yapak|paa|\bnow\b|door|pinto|fast|bilis|go out|labas/,
          bond: { mama: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: null });
            await D.wait(0.8);
            D.cam(D.free([0.3, 1.05, 5.7], [0.34, 0.62, 1.6], 38), 0.6);
            D.to('you', 0.46, 1.42, { v: 1.8, face: 0.4 });
            D.to('migo', -0.18, 1.92, { v: 1.0, face: 0.6 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.act('you', 'stumble', { dur: 1.6 });
              D.mood('you', 'afraid');
              D.look('migo', 'you');
              await say({ shot: D.free([0.45, 1.0, 4.9], [0.4, 0.62, 1.4], 37), c: '#e23d28' });
            },
            async (D, say) => {
              D.mood('you', 'sad');
              D.act('you', 'knee', { dur: 2.0 });
              const p = say({ shot: null });
              await D.to('papa', 0.8, 1.36, { v: run, face: 'you' });
              D.arms('papa', 'you');
              D.sfx('cloth');
              D.cam(D.free([0.7, 1.3, 5.5], [0.72, 0.98, 1.5], 37), 0.5);
              await D.to('papa', 0.52, 1.6, { v: 0.9, face: 1.15, open: false });
              await p;
            },
            async (D, say) => {
              D.A('mama').pos.set(D.X + 1.42, 0, 1.62);
              D.face('mama', -0.85, false);
              D.look('mama', 'you');
              D.look('you', 'papa');
              D.look('papa', 'you');
              D.look('migo', 'you');
              await say({ shot: D.free([0.88, 1.32, 5.2], [0.92, 1.02, 1.6], 38), act: 'heart' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:24 PM, by the kitchen
    h_gas: {
      tone: 'tense',
      near: 'migo',
      set(D, s) {
        const W = dark(D, s);
        D.music('hush');
        W.doorT = W.doorK = 1;
        W.q.chairs[1].visible = false;
        W.q.gas.set(0.34, true);
        D.glow('b', { p: [1.2, 1.7, 1.6], c: '#a9bcff', i: 2.6, d: 7 });
        D.on({
          you: [1.3, -1.12, 0.75, { mood: 'worried' }],
          migo: [0.64, -1.22, 0.45, { mood: 'worried' }],
          papa: [-0.12, -1.06, 0.6, { mood: 'worried' }],
        });
        D.wear(KIDS, { slip: true });
        D.look('you', D.V(1.97, 0.5, -1.6));
        D.look('migo', 'you');
        D.cam(
          D.free([0.6, 1.5, 3.6], [1.05, 0.88, -1.2], 43, {
            to: [
              [0.85, 1.4, 2.9],
              [1.25, 0.8, -1.3],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(2.6);
          D.cam(D.free([1.55, 0.95, 0.5], [1.93, 0.46, -1.6], 40), 0.7);
          await p;
        },
        async (D, say) => {
          D.act('you', 'wipe', { dur: 2.4 });
          await say({ shot: D.cu('you', { abs: 0.04, w: 1.15 }), act: null });
        },
        async (D, say) => {
          D.look('you', 'migo');
          D.look('migo', D.V(0.9, 1.26, -2.15));
          await say({
            shot: D.free([0.88, 1.36, 1.7], [0.86, 0.98, -1.5], 41),
            act: 'point',
            ao: { at: [0.9, 1.26, -2.15] },
          });
        },
      ],
      hold(D) {
        D.look('migo', 'you');
        D.look('you', D.V(0.9, 1.26, -2.15));
        D.cam(D.free([1.05, 1.42, 2.6], [1.16, 0.86, -1.35], 43), 0.5);
      },
      ways: [
        {
          sure: /\b(gas|leak|don.?t touch|wag|huwag)\b/,
          like: /tell|papa|sabihin|smell|amoy|gas|touch|no light|outside|labas|leave|out\b/,
          bond: { papa: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', -0.75);
            D.look('you', 'papa');
            D.look('papa', 'you');
            D.look('migo', 'you');
            await say({ shot: D.cu('you', { abs: 0.0, w: 1.2, h: 0.95 }), act: 'open' });
          },
          cues: [
            async (D, say) => {
              D.to('papa', 0.1, -1.02, { v: 1.4, face: 1.0 });
              await say({ shot: D.free([0.62, 1.5, 2.8], [0.66, 1.02, -1.1], 42), act: 'open' });
              D.to('migo', 1.46, -2.8, { v: 1.9 });
              await D.wait(0.3);
              D.to('you', 1.52, -2.7, { v: 1.9 });
              await D.wait(0.7);
            },
            async (D, say) => {
              const q = D.s.W.q,
                P = D.A('papa'),
                c = D.s.W.curt[1],
                x = c.position.x,
                k = c.scale.x;
              D.off(...KIDS);
              W0(D);
              P.pos.set(D.X + 1.58, 0, -1.96);
              D.face('papa', 1.05, false);
              D.act('papa', 'crouch', { hold: true });
              D.act('papa', 'reach', { at: [1.92, 0.6, -1.62], hold: true, lean: 0.12 });
              D.look('papa', D.V(1.95, 0.55, -1.6));
              q.gas.set(0.14, true);
              const p = say({ shot: D.free([1.3, 1.1, 0.85], [1.76, 0.64, -1.75], 41) });
              await D.wait(0.5);
              D.sfx('creak');
              await D.each(0.9, (u) => {
                q.knob.rotation.y = -5 * u;
              });
              q.gas.set(0);
              await D.wait(0.7);
              P.release();
              P.pos.set(D.X - 0.3, 0, -1.4);
              D.face('papa', -1.75, false);
              D.look('papa', D.V(-1.0, 1.5, -2.2));
              D.cam(D.free([-0.55, 1.5, 2.5], [-0.62, 1.18, -1.6], 41));
              D.act('papa', 'reach', { at: [-0.62, 1.5, -1.96], dur: 1.7 });
              await D.wait(0.35);
              D.sfx('door');
              D.each(0.7, (u) => {
                c.position.x = x + 0.17 * u;
                c.scale.x = k * (1 - 0.45 * u);
              });
              await D.wait(1.5);
              D.look('papa', D.V(1.5, 1, -2.2));
              D.to('papa', 1.45, -1.5, { v: 2.4 });
              await D.wait(0.6);
              await p;
              c.scale.x = k;
              c.position.x = x;
            },
          ],
        },
        {
          like: /light|ilaw|switch|turn on|buksan|bukas|try|see better/,
          bond: { papa: -1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: 0.04, w: 1.15 }), act: 'nod' });
          },
          cues: [
            async (D, say) => {
              D.music('hush');
              D.A('migo').pos.set(D.X - 0.55, 0, -1.1);
              D.face('migo', 1.2);
              const Y = D.A('you');
              Y.pos.set(D.X + 1.36, 0, -1.86);
              D.face('you', -1.42, false);
              D.look('you', D.V(0.72, 1.3, -1.8));
              D.look('migo', 'you');
              D.act('you', 'point', { at: [0.86, 1.1, -1.72], hold: true });
              await say({
                shot: D.free([0.1, 1.36, -0.2], [1.14, 0.98, -2.0], 46, {
                  to: [
                    [0.18, 1.36, -0.35],
                    [1.1, 1.02, -2.0],
                  ],
                  sec: 3,
                }),
              });
              await D.wait(0.4);
            },
            async (D, say) => {
              D.A('papa').pos.set(D.X - 0.1, 0, -1.1);
              D.to('papa', 0.58, -1.42, { v: 2.8, face: 1.35, open: false });
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.mood('you', 'afraid');
              await say({ shot: D.free([0.82, 1.48, 2.2], [0.86, 1.04, -1.6], 42), act: null });
            },
            async (D, say) => {
              const q = D.s.W.q,
                P = D.A('papa'),
                Y = D.A('you');
              Y.release();
              D.hands('papa', 'you');
              D.to('you', 1.1, -1.46, { v: 1.4, face: -0.5 });
              const p = say({ shot: null });
              await D.wait(2.0);
              D.handsEnd();
              W0(D);
              D.to('you', 1.4, -2.8, { v: 1.8 });
              D.A('migo').pos.set(D.X + 1.36, 0, -2.3);
              D.to('migo', 1.3, -3.4, { v: 1.8 });
              P.pos.set(D.X + 1.62, 0, -1.98);
              D.face('papa', 1.05, false);
              D.act('papa', 'crouch', { hold: true });
              D.act('papa', 'reach', { at: [1.92, 0.6, -1.62], hold: true, lean: 0.12 });
              D.look('papa', D.V(1.95, 0.55, -1.6));
              q.gas.set(0.14, true);
              D.cam(D.free([1.3, 1.1, 0.85], [1.76, 0.64, -1.75], 41));
              D.sfx('creak');
              await D.each(0.9, (u) => {
                q.knob.rotation.y = -5 * u;
              });
              q.gas.set(0);
              await p;
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:00 PM, on the open lot
    h_rumor: {
      near: 'mama',
      set(D, s) {
        night(D);
        D.music('soft');
        const p = s.flags.plan;
        D.on({ ...LOT, papa: p ? LOT.papa : [-3.6, 4.7, 1.0] });
        mood(D, p ? 'neutral' : 'worried', 'you', 'migo', 'mama', 'lola', 'papa');
        radioAt(D, 3.1, 0.02, 7.62, -0.35);
        D.cam(
          D.free([1.28, 2.0, 17.6], [1.28, 1.3, 5.2], 42, {
            to: [
              [1.28, 1.6, 15.4],
              [1.28, 1.05, 6.2],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say, s) => {
          const p = say({ shot: null });
          if (!s.flags.plan) {
            D.eyes('papa');
            D.to('papa', -0.02, 6.8, { v: 2.2, face: 0.35 });
            await D.wait(2.6);
            D.mood('papa', 'happy');
            D.act('papa', 'heart');
            mood(D, 'happy', 'you', 'migo', 'lola');
          }
          await p;
        },
        async (D, say) => {
          D.eyes(D.s.thing('radio').position);
          await say({ shot: D.on3('radio', { w: 0.95, h: 0.9, up: 0.2, dy: 0.05 }) });
        },
        async (D, say) => {
          D.give('phone', 'you', { both: true, gap: 0.06, y: 0.31, z: 0.31, rx: -0.6 });
          D.s.thing('phone').userData.lit(true);
          D.look('you', D.s.thing('phone').position);
          await say({ shot: D.cu('you', { abs: 0.05, w: 1.15, dy: -0.12 }), sec: 1.1 });
        },
        async (D, say) => {
          D.mood('you', 'afraid');
          D.look('migo', 'you');
          await say({ shot: null });
        },
      ],
      hold(D) {
        D.look('you', D.s.thing('phone').position);
        D.look('mama', 'you');
        D.cam(D.group(['you', 'migo', 'mama'], { pad: 0.74, h: 1.25, y: 0.56 }), 0.6);
      },
      ways: [
        {
          like: /check|phivolcs|true|totoo|\bask\b|tanong|mama|real|fake|verify|first|wait|hintay/,
          bond: { mama: 1 },
          you: async (D, say) => {
            D.look('you', 'mama');
            D.look('mama', 'you');
            await say({ shot: D.group(['you', 'migo', 'mama'], { pad: 0.74, h: 1.2, y: 0.56 }), act: 'talkL' });
          },
          cues: [
            async (D, say) => {
              await say({ shot: D.cu('mama', { abs: -0.15, w: 1.1 }), act: 'shake' });
            },
            async (D, say) => {
              D.look('you', D.s.thing('phone').position);
              D.mood('you', 'happy');
              D.cam(D.cu('you', { abs: 0.05, w: 1.1, dy: -0.12 }));
              D.sfx('vibe', 0.5);
              await D.wait(1.5);
              D.sfx('note');
              D.jump('field', 'clear', null, { tonton: [-0.3, 1.2, 0.15, { mood: 'worried' }] });
              U.power.value = 0;
              D.s.W.people('families');
              D.glow('a', { p: [-0.1, 1.2, 2.9], c: '#ffe2a8', i: 4.5, d: 6 });
              D.give('phone', 'tonton', { both: true, gap: 0.06, y: 0.74, z: 0.24, rx: -0.5 });
              D.s.thing('phone').userData.lit(true);
              D.look('tonton', D.s.thing('phone').position);
              const p = say({ shot: D.full('tonton', { w: 1.5, h: 1.5, abs: 0.1 }) });
              await D.wait(2.0);
              D.act('tonton', 'nod');
              D.mood('tonton', 'happy');
              await D.wait(1.0);
              D.s.thing('phone').userData.lit(false);
              D.look('tonton', 'cam');
              await p;
            },
          ],
        },
        {
          like: /send|share|post|forward|ipasa|ipadala|everyone|lahat|spread|warn|sabihin sa/,
          bond: { mama: -1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: 0.05, w: 1.15, dy: -0.1 }), act: 'nod' });
            D.sfx('note');
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              D.music('tense');
              q.people('panic');
              q.bags.visible = true;
              D.look('you', D.V(4.8, 1, 6.2));
              D.look('migo', D.V(4.8, 1, 6.2));
              mood(D, 'worried', 'you', 'migo', 'mama', 'lola');
              await say({
                shot: D.free([4.2, 1.45, 11.4], [5.0, 0.95, 6.1], 40, {
                  to: [
                    [-1.2, 1.45, 11.4],
                    [-1.9, 0.95, 6.0],
                  ],
                  sec: 5.5,
                }),
              });
            },
            async (D, say) => {
              D.s.hide('phone');
              D.on({ tanod: [4.3, 7.6, -0.7, { mood: 'worried' }] });
              D.give('mega', 'tanod', { hand: 'R', x: -0.1, y: 1.24, z: 0.3 });
              D.to('tanod', 3.05, 7.15, { v: 1.8, face: -0.25 });
              await D.wait(0.6);
              D.s.hide('radio');
              D.eyes('tanod');
              D.mood('you', 'sad');
              await say({
                shot: D.group(['you', 'migo', 'mama', 'tanod'], { pad: 0.7, h: 1.85, y: 0.92, max: 2.8 }),
                act: 'talkL',
              });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Sunday, 6:30 AM
    h_crack: {
      near: 'migo',
      set(D) {
        const W = front(D, 'morning');
        D.music('soft');
        W.q.people('day');
        D.put('banig', 1.55, 0.004, 7.46, 0.04);
        D.put('banig#2', 2.62, 0.004, 7.26, -0.1);
        D.on({
          you: [1.36, 7.3, 0.1, { mood: 'sleepy', low: FLOOR }],
          migo: [1.86, 7.5, -0.05, { mood: 'sleepy', low: FLOOR }],
          mama: [2.62, 7.12, -0.3, { mood: 'happy', low: FLOOR }],
          lola: [0.55, 6.75, 0.25],
          papa: [-0.15, 6.35, 0.4],
        });
        D.cam(D.free([1.4, 1.45, 13.4], [1.4, 0.95, 6.6], 37));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(1.0);
          D.act('migo', 'yay');
          await D.wait(1.5);
          D.cam(
            D.free([-0.5, 1.55, 5.0], [-0.6, 1.45, -2.4], 46, {
              to: [
                [1.0, 1.5, 4.5],
                [0.95, 1.55, -2.4],
              ],
              sec: 4,
            }),
          );
          await p;
        },
        async (D, say) => {
          up(D, ...KIDS);
          D.A('you').pos.set(D.X - 0.1, 0, 5.05);
          D.A('migo').pos.set(D.X + 0.4, 0, 5.22);
          D.A('papa').pos.set(D.X + 3.1, 0, 6.2);
          D.A('lola').pos.set(D.X + 3.7, 0, 6.5);
          D.face('papa', -0.4);
          D.face('lola', -0.6);
          D.face('you', 0.15);
          D.face('migo', -0.5);
          mood(D, 'worried', ...KIDS);
          D.look('migo', 'you');
          D.look('you', 'migo');
          const p = say({
            shot: D.two('you', 'migo', { pad: 0.95, h: 1.65, y: 0.8 }),
            act: 'point',
            ao: { at: [0.05, 1.0, -2.3] },
          });
          await p;
        },
        async (D, say) => {
          D.look('you', D.V(0.1, 1.2, -2.4));
          const p = say({ shot: D.cu('you', { abs: 0.05, w: 1.1 }), act: 'think' });
          await D.wait(2.2);
          D.cam(D.free([0.55, 1.35, 2.4], [0.2, 1.45, -2.4], 42), 0.7);
          await p;
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.look('migo', 'you');
        D.cam(D.two('you', 'migo', { pad: 0.95, h: 1.65, y: 0.8 }), 0.5);
      },
      ways: [
        {
          like: /wait|hintay|antay|not yet|check|engineer|safe|outside|labas|later|mamaya|stay|\bno\b|dangerous|delikado|barangay/,
          bond: { papa: 1, migo: 1 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              D.on({
                engineer: [-1.35, -1.3, -2.75, { mood: 'neutral' }],
                papa: [-0.62, -1.02, -2.55, { mood: 'worried' }],
              });
              D.face('engineer', -2.5, false);
              D.face('papa', -2.4, false);
              D.give('clip', 'engineer', { hand: 'L', x: 0.12, y: 1.0, z: 0.22, rx: -0.5 });
              D.look('engineer', D.V(-1.9, 1.6, -2.4));
              D.look('papa', D.V(-1.9, 1.6, -2.4));
              const p = say({ shot: D.free([0.75, 1.45, 3.3], [-1.05, 1.12, -1.6], 43) });
              D.act('engineer', 'point', { at: [-1.95, 1.7, -2.4], dur: 2.2 });
              await D.wait(2.4);
              D.A('engineer').yawT = -0.6;
              D.A('papa').yawT = -0.9;
              D.look('engineer', 'papa');
              D.look('papa', 'engineer');
              D.act('engineer', 'talkR');
              await D.wait(0.8);
              D.act('papa', 'nod');
              D.mood('papa', 'happy');
              await p;
            },
            async (D, say) => {
              D.s.hide('clip');
              D.A('papa').pos.set(D.X + 1.0, 0, 4.86);
              D.A('engineer').pos.set(D.X + 1.62, 0, 4.7);
              D.face('papa', -0.35);
              D.face('engineer', -0.45);
              D.give('truck', 'engineer', { both: true, gap: 0.13, y: 0.92, z: 0.3 });
              D.eyes('papa', 'you', 'migo');
              D.look('engineer', 'migo');
              D.look('papa', 'migo');
              const p = say({
                shot: D.group(['you', 'migo', 'papa', 'engineer'], { pad: 0.66, h: 1.85, y: 0.94, max: 2.8 }),
                act: 'talkB',
              });
              await D.wait(2.6);
              D.music('warm');
              D.look('migo', 'engineer');
              mood(D, 'joy', ...KIDS);
              D.act('migo', 'cheer');
              D.A('engineer').go(D.X + 1.4, 5.16, 1);
              await p;
              D.give('truck', 'migo', { both: true, gap: 0.1 });
              await D.wait(0.8);
            },
          ],
        },
        {
          like: /run|takbo|\bget\b|kunin|truck|fast|bilis|inside|loob|quick|go in|pasok/,
          bond: { migo: 1, papa: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: null });
            await D.wait(1.2);
            D.to('you', 0.1, 1.6, { v: 2.9 });
            await p;
          },
          cues: [
            async (D, say) => {
              step(D);
              D.s.W.doorT = 1;
              D.sfx('door');
              const Y = D.A('you');
              Y.pos.set(D.X + 0.06, 0, -0.9);
              D.to('you', 0.02, -2.12, { v: 1.7 });
              D.A('migo').go(D.X + 0.4, 4.6, 1);
              await say({ shot: D.free([0.75, 1.3, 2.6], [0.05, 1.05, -2.2], 42) });
            },
            async (D, say) => {
              rock(D, 1);
              D.mood('you', 'afraid');
              D.face('you', 0.1);
              await say({ shot: null, c: '#8a5a2b', sec: 1.1 });
            },
            async (D, say) => {
              const q = D.s.W.q;
              D.music('tense');
              D.act('you', 'cover', { dur: 1.4 });
              D.to('you', 0.42, 0.35, { v: 2.9 });
              await D.wait(0.35);
              q.puff.set(0.8, true);
              const f = D.each(1.05, (u) => q.drop(u));
              const p = say({ shot: D.free([0.95, 1.15, 4.6], [0.18, 1.0, -1.8], 45) });
              await D.wait(0.75);
              D.sfx('crash');
              D.shake(1.0);
              await f;
              await D.wait(1.0);
              q.puff.set(0);
              await p;
              rock(D, 0);
            },
            async (D, say) => {
              D.A('papa').pos.set(D.X + 1.7, 0, 2.6);
              D.to('papa', 0.98, 1.1, { v: 2.8, face: 'you' });
              D.A('you').pos.set(D.X + 0.42, 0, 1.02);
              D.A('you').path = null;
              D.look('you', 'papa');
              D.mood('you', 'sad');
              D.look('papa', 'you');
              await D.wait(0.4);
              await say({ shot: D.two('you', 'papa', { pad: 0.9, h: 1.9, y: 0.96 }), act: 'open' });
              D.music('soft');
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = front(D, 'morning');
    D.music('warm');
    W.q.people('day');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried';
    D.put('banig', 1.0, 0.004, 5.9, 0.04);
    D.on({
      you: [0.78, 6.6, 0.1, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [1.24, 6.8, -0.1, { mood: good ? 'joy' : 'worried' }],
      papa: [0.16, 6.14, 0.35, { mood: m }],
      mama: [1.66, 6.14, -0.35, { mood: m }],
      lola: [2.16, 6.44, -0.5, { mood: m }],
    });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['papa', 'you', 'migo', 'mama', 'lola'], ALLFIVE));
    if (good) cheerNow(D, ['migo', 'mama', 'papa', 'lola']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['papa', 'you', 'migo', 'mama', 'lola'], ALLFIVE), 0.8);
    await D.wait(1.2);
  },
};
