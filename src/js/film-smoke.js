// How Smoke at Night is acted out. Every line of stories/story-fire.js has a place here, in order.
import { U } from './mat.js';
import { run, brisk, drive, cheerNow, S, toYou } from './acts.js';
const CRAWL = ['crawl', {}],
  FLAT = ['crawl', { flat: true }];
const bedroom = (D, k = 0.9) => {
  const W = D.s.place('room');
  D.sky('clear', 0, 'smoke');
  U.power.value = 0;
  W.bedroom(true);
  W.ring = true;
  W.smoke.set(k, true);
  let t = 1.2;
  D.s.free.ring = (dt) => {
    t -= dt;
    if (t < 0) {
      t = 2.4;
      D.sfx('alarm', 0.45);
    }
  };
  D.glow('a', { p: [0.2, 0.75, 2.4], c: '#9fb4ff', i: 1.9, d: 6 });
  return W;
};
// the street at night, with the house next door on fire
const street = (D, k = 1) => {
  const W = D.s.place('yard');
  D.sky('clear');
  U.power.value = 0;
  W.loose.visible = false;
  D.blaze(k, true);
  let t = 0;
  D.s.free.fire = (dt) => {
    t += dt;
    const f = 0.86 + 0.1 * S(t * 11) * S(t * 5.3) + 0.05 * S(t * 23);
    D.glow('a', { p: [5.4, 2.3, 1.4], c: '#ff8a3a', i: 15 * f * (D.s.W.fire?.big.kV ?? 0), d: 15 });
  };
  D.s.free.fire(0);
  return W;
};
const meet = {
  // by the mango tree, across the street
  you: [-2.72, 6.05, 0.2],
  migo: [-2.24, 6.25, -0.1],
  mama: [-1.72, 5.8, -0.4],
  papa: [-3.42, 5.8, 0.5],
  lola: [-1.12, 6.05, -0.6],
};
const TREE = { pad: 0.62, h: 1.8, y: 0.92 };
const truckIn = (D, sec = 2.8) => {
  const t = D.put('ftruck', 17, 0, 2.35);
  t.userData.on = true;
  let k = 0;
  D.s.free.lights = (dt) => {
    k += dt;
    D.glow('b', {
      p: [Math.min(9, t.position.x - 2.4), 2.2, 2.9],
      c: S(k * 9) > 0 ? '#ff5a3a' : '#5a9cff',
      i: 5,
      d: 9,
    });
  };
  return drive(D, 'ftruck', 1.0, sec);
};
const truckHere = (D) => {
  D.put('ftruck', 1.0, 0, 2.35).userData.on = true;
  let k = 0;
  D.s.free.lights = (dt) => {
    k += dt;
    D.glow('b', { p: [-0.9, 2.2, 3.6], c: S(k * 9) > 0 ? '#ff5a3a' : '#5a9cff', i: 3.2, d: 8 });
  };
};
const hose = (D) => {
  // one firefighter sprays the fire
  D.on({ firefighter2: [5.05, 0.6, 2.35, { open: false }] });
  D.give('nozzle', 'firefighter2', { both: true, gap: 0.05, y: 0.98, z: 0.36, off: [0, 0.02, 0.04] });
  D.put('hose', 0, 0, 0).userData.lay([
    [D.X + 3.6, 0.7, 1.75],
    [D.X + 3.85, 0.1, 1.55],
    [D.X + 4.2, 0.04, 1.75],
    [D.X + 4.62, 0.04, 1.45],
    [D.X + 4.72, 0.35, 0.98],
    [D.X + 5.02, 0.94, 0.66],
  ]);
  const j = D.put('jet', 0, 0, 0);
  let t = 0;
  D.s.free.jet = (dt) => {
    t += dt;
    const p = D.s.thing('nozzle').position;
    j.userData.span(
      { x: p.x + 0.16, y: p.y + 0.03, z: p.z - 0.14 },
      { x: D.X + 7.3 + 0.5 * S(t * 0.9), y: 2.15 + 0.35 * S(t * 1.3), z: -2.5 },
      1.3,
    );
  };
  D.sfx('spray');
  let n = 1.6;
  D.s.free.spray = (dt) => {
    n -= dt;
    if (n < 0) {
      n = 1.9;
      D.sfx('spray', 0.5);
    }
  };
};
const noHose = (D) => {
  delete D.s.free.jet;
  delete D.s.free.spray;
  D.s.hide('jet');
};
const carry = (D) => {
  const c = D.A('firefighter'),
    b = D.A('bantay');
  c.holdR = { tag: 'dog', x: -0.12, y: 0.84, z: 0.3 };
  c.holdL = { tag: 'dog', x: 0.14, y: 0.88, z: 0.3 };
  b.root.visible = true;
  b.sitT = b.sit = 0.5;
  D.s.free.dog = () => {
    b.path = null;
    b.yaw = b.yawT = c.yaw + 0.9;
    b.pos.set(c.pos.x + S(c.yaw) * 0.32, 0.7, c.pos.z + Math.cos(c.yaw) * 0.32);
  };
  D.s.free.dog();
};

export default {
  cover(D) {
    street(D, 1);
    D.s.free.fire(0);
    D.on({
      you: [-0.34, 0.15, 0.2, { mood: 'sure' }],
      migo: [0.14, 0.34, 0.1, { mood: 'worried' }],
      mama: [0.6, -0.15, 0.4, { mood: 'worried' }],
      papa: [-0.94, -0.15, 0.4, { mood: 'worried' }],
      lola: [1.14, -0.05, 0.5, { mood: 'worried' }],
    });
    D.s.W.doorT = D.s.W.doorK = 1;
    const f = D.V(7, 2.2, -1.5);
    for (const c of ['papa', 'mama', 'lola', 'migo']) D.look(c, f);
    D.look('you', 'cam');
    D.s.W.gush.set(0.5, true);
    D.cam(D.wide(0.08, 0, { w: 2.75, h: 1.75, y: 0.8, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Friday, 7:00 PM
    r_cord: {
      near: 'papa',
      set(D) {
        const W = D.s.place('sala');
        D.sky('clear', 0, 'lit');
        D.music('play');
        W.octo.visible = W.tvOn.visible = true;
        W.table.visible = false;
        W.chairs[0].position.set(-2.4, 0, 0.6);
        W.chairs[1].visible = false;
        D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
        D.on({
          you: [0.36, 0.12, 0.3],
          migo: [-0.3, -0.1, 2.9, { low: ['sit', { h: 0.02 }], open: false }],
          lola: [-1.74, -0.86, 0.95, { low: ['sit', { h: 0.4 }] }],
          papa: [1.18, 0.1, -0.5],
          mama: [-0.95, 0.15, 0.4],
        });
        D.give('phone', 'mama', { hand: 'R', z: 0.26, y: 0.84 });
        D.s.thing('phone').userData.lit(true);
        D.look('mama', D.s.thing('phone').position);
        D.give('cooker', 'papa', { both: true, gap: 0.14, off: [0, -0.08, 0.1] });
        D.look('papa', 'you');
        D.cam(
          D.free([0.1, 1.45, 7.0], [0.12, 1.15, -0.6], 39, {
            to: [
              [0.1, 1.3, 5.8],
              [0.15, 1.0, -0.5],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.look('you', 'papa');
          D.face('you', 'papa');
          const p = say({ shot: D.two('you', 'papa', { pad: 0.8, h: 1.85, y: 0.95 }), act: null });
          await D.wait(2.2);
          D.give('cooker', 'you', { both: true, gap: 0.13, off: [0, -0.1, 0.08] });
          D.sfx('pick');
          await p;
          D.to('papa', 2.05, 0.55, { v: 1.6, face: -0.7 });
        },
        async (D, say) => {
          const w = D.to('you', 1.36, -0.92, { v: brisk, face: -2.4, open: false });
          D.cam(D.free([1.25, 1.25, 2.1], [0.95, 0.35, -1.5], 36));
          await D.wait(0.9);
          D.cam(D.free([1.32, 0.78, -0.35], [0.92, 0.06, -1.52], 34), 0.8);
          await say({ shot: null });
          await w;
        },
        async (D, say) => {
          D.put('cooker', 1.56, 0, -1.02, 0.2);
          D.face('you', -0.75);
          D.look('you', D.V(0.95, 0.1, -1.48));
          await say({ shot: D.free([0.75, 0.95, 2.0], [1.22, 0.78, -1.0], 32) });
        },
      ],
      hold(D) {
        D.put('plug', 1.21, 0.07, -1.38, -0.3);
        D.cam(D.free([0.95, 1.15, 2.7], [1.1, 0.62, -1.2], 36), 0.5);
      },
      ways: [
        {
          sure: /\b(unplug|bunutin|bunot|tanggalin|hugutin)\b/,
          like: /tell|papa|sabihin|full|puno|warm|init|mainit|hot|danger|delikado|stop|unplug|tanggal|remove|take out|turn off|pull out/,
          bond: { papa: 1 },
          you: async (D, say) => {
            D.A('papa').go(D.X + 0.62, -0.62, 2.2);
            await D.until(() => !D.A('papa').moving, 3);
            D.face('papa', 'you');
            D.face('you', -0.6);
            D.look('you', 'papa');
            await say({
              shot: D.two('papa', 'you', { pad: 0.85, h: 1.85, y: 0.95 }),
              act: 'point',
              ao: { at: [0.95, 0.1, -1.4] },
            });
          },
          cues: [
            async (D, say) => {
              D.mood('you', 'proud');
              D.s.hide('plug');
              const p = say({ act: 'yay' });
              await D.wait(3.0);
              D.give('cooker', 'papa', { both: true, gap: 0.14, off: [0, -0.08, 0.1] });
              D.sfx('pick');
              await p;
              D.to('papa', 1.88, -0.92, { v: brisk, face: 1.3, open: false });
              D.cam(D.free([0.55, 1.35, 3.0], [1.95, 0.98, -0.9], 38), 0.7);
              await D.wait(1.2);
              D.put('cooker', 2.46, 0.85, -0.62, -0.9);
              D.sfx('tap');
              D.act('papa', 'reach', { at: [2.4, 1.0, -0.65], dur: 0.9 });
              await D.wait(0.9);
              D.face('papa', 'you');
              D.mood('papa', 'happy');
              await D.wait(0.4);
            },
          ],
        },
        {
          like: /squeeze|plug|saksak|more|one more|isa pa|fit|kasya|in it|push/,
          bond: { papa: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.free([1.05, 0.95, 1.7], [1.12, 0.6, -1.2], 34), act: null });
            D.act('you', 'pick', { dur: 2.2 });
            await D.wait(0.8);
            D.s.hide('plug');
            D.sfx('click');
            await p;
          },
          cues: [
            async (D, say) => {
              D.put('spark', 1.1, 0.11, -1.4);
              D.glow('b', { p: [1.1, 0.35, -1.1], c: '#ffe36b', i: 7, d: 3, flick: 1 });
              D.act('you', 'stumble', { dur: 1.2 });
              D.mood('you', 'afraid');
              D.shake(0.4);
              await say({ shot: D.free([1.35, 0.85, 0.4], [1.08, 0.16, -1.42], 34), c: '#ffb400', sound: 'zap' });
            },
            async (D, say) => {
              D.to('you', 1.42, -0.42, { v: run, face: -0.9 });
              const p = say({ shot: null });
              await D.wait(1.0);
              D.s.hide('spark');
              D.s.light.b = null;
              D.s.W.tvOn.visible = false;
              await p;
            },
            async (D, say) => {
              await D.to('papa', 0.56, -0.5, { v: run, face: 0.7 });
              D.look('you', 'papa');
              await say({ shot: D.two('papa', 'you', { pad: 0.85, h: 1.85, y: 0.92 }), act: 'open' });
            },
            async (D, say) => {
              const p = say({ shot: D.free([0.4, 1.3, 3.3], [1.45, 0.85, -1.0], 38) });
              D.face('papa', 1.9, false);
              D.act('papa', 'pick', { dur: 1.4 });
              await D.wait(0.9);
              D.s.W.octo.visible = false;
              D.sfx('click');
              D.put('cooker', 2.46, 0.85, -0.62, -0.9);
              D.s.W.tvOn.visible = false;
              await D.to('papa', 1.86, -0.92, { v: brisk, face: 1.3, open: false });
              D.act('papa', 'reach', { at: [2.4, 1.0, -0.65], dur: 1.2 });
              D.mood('you', 'sad');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Saturday, 2:00 AM
    r_alarm: {
      tone: 'tense',
      near: 'migo',
      still: 2.2,
      set(D) {
        const W = bedroom(D, 0.35);
        D.music('hush');
        W.sink = -0.45;
        W.smoke.u.drop.value = -0.45;
        D.on({
          you: [-1.02, -0.02, 0.7, { low: ['sit', { h: 0.68 }], mood: 'sleepy' }],
          migo: [0.22, 0.3, 0.0, { low: ['sit', { h: 0.03 }], mood: 'sleepy' }],
        });
        D.cam(D.free([0.7, 1.62, -0.35], [0.9, 2.02, -1.7], 36));
      },
      cues: [
        async (D, say) => {
          D.s.W.smoke.set(0.9);
          await say({ shot: null, c: '#e23d28', y: 0.62 });
        },
        async (D, say) => {
          D.music('tense');
          D.s.W.sink = -0.36;
          D.mood('you', 'sleepy');
          D.act('you', 'wipe', { dur: 1.6 });
          const p = say({ shot: D.free([-0.35, 1.15, 3.0], [-0.98, 0.95, -0.2], 35) });
          await D.wait(2.0);
          D.mood('you', 'surprised');
          D.look('you', D.V(0.9, 2.1, -1.7));
          await p;
        },
        async (D, say) => {
          D.mood('migo', 'afraid');
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.free([0.0, 0.85, 2.9], [0.2, 0.52, 0.2], 35), act: 'shiver' });
        },
      ],
      hold(D) {
        const y = D.A('you');
        if (y.pose === 'sit') {
          y.low(null);
          y.pos.set(D.X - 0.55, 0, 0.34);
          D.face('you', 0.5);
        }
        D.look('you', 'migo');
        D.mood('you', 'worried');
        D.s.W.sink = -0.16;
        D.cam(D.group(['you', 'migo'], { pad: 0.85, h: 1.35, y: 0.62 }), 0.5);
      },
      ways: [
        {
          like: /crawl|low|gapang|baba|down|door|pinto|get out|labas|wake|knees|yuko/,
          bond: { migo: 1 },
          you: async (D, say) => {
            await say({ shot: null, act: 'shake' });
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.sink = 0.1;
              for (const [c, x, z, r] of [
                ['you', -0.1, 0.55, 1.2],
                ['migo', -0.72, 0.78, 1.2],
              ]) {
                const a = D.A(c);
                a.low(...CRAWL);
                a.pos.x = D.X + x;
                a.pos.z = z;
                a.yawT = r;
              }
              await D.wait(0.5);
              D.to('you', 0.42, 0.22, { v: 0.36 });
              D.to('migo', -0.18, 0.5, { v: 0.36 });
              await say({ shot: D.group(['migo', 'you'], { pad: 1.02, h: 1.0, y: 0.5, dx: 0.22, up: 0.05 }) });
            },
            async (D, say) => {
              D.look('you', D.V(0.91, 0.8, -1.7));
              D.look('migo', D.V(0.91, 0.8, -1.7));
              await say({ shot: D.free([1.25, 0.95, 1.9], [0.9, 0.88, -1.7], 36), act: null });
            },
          ],
        },
        {
          like: /hide|tago|under|ilalim|bed|kama/,
          bond: { migo: 1, papa: -1 },
          you: { act: null },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              for (const [c, x, z, r] of [
                ['you', -1.6, -0.5, 0.12],
                ['migo', -0.98, -0.42, -0.05],
              ]) {
                const a = D.A(c);
                a.pos.set(D.X + x, 0, z);
                a.yaw = a.yawT = r;
                a.low(...FLAT, true);
                D.mood(c, 'afraid');
              }
              D.look('you', 'cam');
              D.look('migo', 'cam');
              W.sink = 0.16;
              D.glow('a', { p: [-0.9, 0.5, 1.9], c: '#9fb4ff', i: 1.5, d: 4 });
              await say({
                shot: D.free([-1.0, 0.5, 3.7], [-1.26, 0.48, -0.4], 43, {
                  to: [
                    [-1.1, 0.46, 3.2],
                    [-1.27, 0.45, -0.4],
                  ],
                  sec: 5,
                }),
              });
            },
            async (D, say) => {
              const W = D.s.W;
              W.doorT = 1;
              D.sfx('door');
              D.on({ papa: [0.88, -1.15, -0.6, { mood: 'afraid', low: ['crawl', {}] }] });
              D.s.W.sink = 0.02;
              D.look('you', 'papa');
              D.look('migo', 'papa');
              D.look('papa', D.V(-1.2, 0.4, -0.4));
              await say({ shot: D.free([0.15, 0.78, 2.5], [0.66, 0.6, -0.9], 37), act: null });
            },
            async (D, say) => {
              D.to('papa', -0.16, -0.26, { v: 0.9, face: -0.9 });
              await D.wait(0.9);
              for (const [c, x, z] of [
                ['you', -0.86, 0.66],
                ['migo', -0.34, 0.86],
              ]) {
                const a = D.A(c);
                a.low(...CRAWL);
                a.go(D.X + x, z, 0.9);
              }
              D.act('papa', 'reach', { at: [-0.9, 0.4, 0.4], dur: 2 });
              await say({ shot: D.free([0.15, 0.8, 3.7], [-0.55, 0.55, 0.2], 37) });
              D.face('you', 0.7);
              D.face('migo', 0.3);
              D.look('you', 'papa');
              D.look('migo', 'papa');
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:01 AM
    r_door: {
      tone: 'tense',
      frame: (D) => D.free([1.15, 0.95, 2.9], [0.52, 0.66, -0.8], 37),
      aside: [[/\b(window|bintana)\b/, 'That could be another way out. But what about this door?']],
      near: 'migo',
      set(D) {
        const W = bedroom(D, 1);
        D.music('tense');
        W.sink = 0.04;
        W.smoke.u.drop.value = 0.04;
        W.hall.material.color.set('#3a2a2c');
        D.on({
          you: [0.18, 0.3, 2.3, { low: CRAWL, mood: 'worried', open: false }],
          migo: [-0.46, 0.66, 2.1, { low: CRAWL, mood: 'worried', open: false }],
        });
        D.cam(D.free([0.15, 0.95, 4.2], [0.4, 0.74, -0.6], 37));
      },
      cues: [
        async (D, say) => {
          D.to('you', 0.74, -0.82, { v: 0.55, face: 1.9, open: false });
          D.to('migo', 0.02, -0.46, { v: 0.55, face: 1.6, open: false });
          await say({ shot: null });
        },
        async (D, say) => {
          D.A('you').yawT = 1.05;
          D.look('you', D.V(1.2, 0.9, -1.2));
          await say({ shot: D.free([0.95, 0.7, 2.5], [0.92, 0.58, -0.7], 33) });
        },
      ],
      hold(D) {
        D.cam(D.free([1.15, 0.95, 2.9], [0.52, 0.66, -0.8], 37), 0.5);
      },
      ways: [
        {
          like: /touch|hawak|feel|kapain|kinapa|salat|back of|hand|kamay|check|hot|first|init/,
          bond: { migo: 1 },
          you: async (D, say) => {
            const y = D.A('you');
            y.low(null);
            y.pos.set(D.X + 0.4, 0, -1.28);
            y.yawT = 1.45;
            D.act('you', 'crouch', { hold: true });
            D.act('you', 'reach', { at: [0.86, 0.74, -1.62], hold: true });
            D.look('you', D.V(0.95, 0.8, -1.6));
            D.A('migo').go(D.X - 0.15, -0.3, 1);
            D.A('migo').go(D.X - 0.75, -0.1, 1);
            await say({ shot: D.free([0.72, 0.88, 1.5], [0.66, 0.7, -1.4], 34), act: null });
          },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                p = say({ shot: null });
              await D.wait(1.7);
              D.A('you').release();
              W.doorT = 0.75;
              D.sfx('creak');
              W.puff.set(0.5);
              D.A('you').low(...CRAWL);
              D.A('you').pos.set(D.X - 0.22, 0, -0.72);
              D.A('you').yawT = 1.8;
              D.cam(D.free([1.15, 0.92, 2.2], [0.86, 0.8, -1.5], 38), 0.6);
              await p;
            },
            async (D, say) => {
              D.on({ papa: [0.9, -2.18, 0, { low: CRAWL, mood: 'worried' }] });
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('migo', 'papa');
              D.act('papa', 'wave', { dur: 2.4 });
              D.mood('you', 'sure');
              await say({ shot: D.free([1.05, 0.76, 1.9], [0.9, 0.62, -1.9], 34), act: null });
              await D.wait(0.4);
            },
          ],
        },
        {
          like: /pull|hila|open|buksan|fast|bilis|quick|yank|out|run/,
          bond: { migo: 0 },
          you: async (D, say) => {
            const y = D.A('you');
            y.low(null);
            y.pos.set(D.X + 0.62, 0, -1.1);
            y.yawT = 1.9;
            D.act('you', 'reach', { at: [1.18, 0.86, -1.6], hold: true });
            D.A('migo').go(D.X - 0.2, -0.2, 1);
            await say({ shot: D.free([1.35, 1.0, 1.9], [0.74, 0.76, -1.3], 38), act: null });
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.doorT = 1.05;
              D.sfx('slam');
              D.A('you').release();
              W.puff.set(1, true);
              D.shake(0.5);
              D.act('you', 'stumble', { dur: 2 });
              D.mood('you', 'afraid');
              D.to('you', 0.36, -0.62, { v: 1.6, face: 1.6, open: false });
              await say({ shot: null });
            },
            async (D, say) => {
              D.act('you', 'cough', { dur: 2.6 });
              D.act('migo', 'cough', { dur: 2.6 });
              await say({ shot: D.group(['migo', 'you'], { pad: 0.95, h: 1.4, y: 0.62 }), c: '#5b6f94' });
            },
            async (D, say) => {
              const W = D.s.W;
              W.puff.set(0.5);
              D.A('you').low(...CRAWL);
              D.on({ papa: [0.9, -2.18, 0, { low: CRAWL, mood: 'worried' }] });
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('migo', 'papa');
              D.act('papa', 'wave', { dur: 3 });
              D.A('you').pos.set(D.X + 0.02, 0, -0.92);
              D.A('you').path = null;
              D.A('you').yawT = 1.75;
              D.A('migo').pos.set(D.X - 0.55, 0, -0.45);
              D.A('migo').low(...CRAWL);
              D.A('migo').yawT = 1.6;
              D.cam(D.free([1.3, 0.9, 2.3], [0.72, 0.62, -1.6], 40));
              D.to('you', 0.16, -0.95, { v: 0.35 });
              await say({ shot: null });
              await D.wait(0.3);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:03 AM, outside
    r_out: {
      tone: 'tense',
      near: 'papa',
      set(D) {
        const W = street(D);
        D.music('storm');
        W.doorT = W.doorK = 1;
        W.gush.set(0.45, true);
        D.on({
          you: [-0.02, -1.62, 0.2, { mood: 'worried' }],
          migo: [0.22, -2.16, 0.2, { mood: 'afraid' }],
          mama: [0.05, -2.75, 0.2, { mood: 'worried' }],
          lola: [0.12, -3.35, 0.1, { mood: 'worried' }],
          papa: [0.12, -4.05, 0.1, { mood: 'worried' }],
        });
        D.cam(D.free([1.4, 1.35, 8.6], [1.0, 1.55, -1], 42));
      },
      cues: [
        async (D, say) => {
          for (const [c, x, z, r, v] of [
            ['you', 0.12, 0.1, 0.5, 2.0],
            ['migo', 0.58, 0.22, 0.3, 2.0],
            ['mama', 1.02, -0.3, 0.2, 2.0],
            ['lola', -0.98, -0.02, 0.6, 1.7],
            ['papa', -0.5, -0.26, 0.6, 2.1],
          ])
            D.to(c, x, z, { v, face: r });
          const p = say({ shot: null });
          await D.wait(3.3);
          D.eyes(D.V(8, 2.4, -2));
          D.cam(
            D.free([3.4, 1.45, 7.4], [6.2, 2.0, -2.4], 46, {
              to: [
                [3.8, 1.45, 7.0],
                [7.4, 2.2, -2.6],
              ],
              sec: 4,
            }),
            0.8,
          );
          await p;
        },
        async (D, say) => {
          D.eyes('papa');
          await say({
            shot: D.full('papa', { w: 1.6, h: 1.9, abs: 0.15 }),
            act: 'point',
            ao: { at: [-4.4, 1.2, 5.6] },
          });
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.cu('migo', { w: 1.1 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', D.V(0, 1.0, -2.3));
        D.cam(D.group(['papa', 'you', 'migo'], { pad: 0.7, h: 1.8, y: 0.92 }), 0.5);
      },
      ways: [
        {
          sure: /\b(firefighters?|firem[ae]n|bumbero|911)\b/,
          like: /meeting|tree|mango|puno|tell|papa|sabihin|firefighter|bumbero|stay out|across/,
          bond: { papa: 1, migo: 1 },
          you: async (D, say) => {
            for (const [c, x, z] of [
              ['papa', -2.4, 3.0],
              ['mama', -1.2, 3.2],
              ['lola', -1.9, 2.4],
            ])
              D.to(c, x, z, { v: 1.9 });
            D.face('you', 'papa');
            D.look('you', 'papa');
            D.on(meet);
            D.s.W.gush.set(0);
            D.look('you', 'papa');
            D.look('migo', 'papa');
            D.look('papa', 'you');
            await say({ shot: D.group(['papa', 'you', 'migo'], TREE), act: 'open' });
          },
          cues: [
            async (D, say) => {
              await say({ shot: D.two('papa', 'you', { pad: 0.85, h: 1.85, y: 0.95 }), act: 'nod' });
              D.act('papa', 'hug', { with: 'you', dur: 2.4 });
              await D.wait(0.7);
            },
          ],
        },
        {
          like: /run|back|balik|inside|loob|pasok|get|kunin|bantay|dog|aso|save|rescue|kitchen/,
          bond: { papa: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.cu('you', { abs: -0.5, w: 1.05 }), act: null });
            await D.wait(0.8);
            D.to('you', 0.05, -1.35, { v: 2.8, face: 2.9, open: false });
            await p;
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.gush.set(1, true);
              D.mood('you', 'afraid');
              D.act('you', 'stumble', { dur: 2.5 });
              D.sfx('whoosh2');
              D.A('migo').go(D.X + 0.95, 0.35, 1.5);
              D.to('you', 0.2, -0.78, { v: 1.2, face: 0.2 });
              await say({ shot: D.free([0.6, 1.1, 3.6], [0.16, 0.95, -1.6], 38) });
            },
            async (D, say) => {
              D.act('you', 'cough', { dur: 2.4 });
              await say({ shot: null, c: '#5b6f94' });
            },
            async (D, say) => {
              D.to('papa', -0.18, -0.45, { v: 2.8, face: 'you' });
              await say({ shot: D.group(['papa', 'you'], { pad: 0.9, h: 1.85, y: 0.95 }), act: 'open' });
            },
            async (D, say) => {
              D.arms('papa', 'you');
              D.to('papa', -0.6, 1.2, { v: 1.8, face: 0.1 });
              const p = say({ shot: D.free([0.1, 1.25, 6.8], [-0.3, 1.05, -0.2], 38) });
              await D.wait(2.2);
              D.armsEnd('papa', 'you');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:04 AM, by the mango tree
    r_call: {
      tone: 'tense',
      near: 'mama',
      set(D) {
        street(D);
        D.music('storm');
        D.on(meet);
        for (const c of ['you', 'mama', 'papa', 'lola']) D.mood(c, 'worried');
        D.mood('migo', 'afraid');
        D.act('mama', 'look');
        D.cam(D.group(['papa', 'you', 'migo', 'mama', 'lola'], { pad: 0.7, h: 1.9, y: 1.0, max: 2.9 }));
      },
      cues: [
        async (D, say) => {
          await say({ shot: D.full('mama', { w: 1.6, h: 1.85, abs: -0.1 }), act: 'shrug' });
        },
        async (D, say) => {
          D.cam(D.free([-1.9, 1.15, 11.0], [-2.1, 0.95, 5.9], 36));
          D.on({ neighbor: [0.9, 6.3, -1.2, { mood: 'worried' }] });
          D.give('phone', 'neighbor', { hand: 'R', z: 0.3 });
          D.s.thing('phone').userData.lit(true);
          D.to('lola', -0.72, 5.35, { v: 0.9, face: -0.7 });
          D.to('mama', -1.22, 5.25, { v: 1.2, face: -0.6 });
          await D.to('neighbor', -1.6, 6.24, { v: 1.9, face: -0.9 });
          D.eyes('neighbor');
          D.face('you', 0.9);
          await say({ shot: D.group(['you', 'migo', 'neighbor'], { pad: 0.7, h: 1.8, y: 0.92 }), act: null });
        },
        async (D, say) => {
          D.give('phone', 'you', { both: true, gap: 0.06, y: 0.66, z: 0.22, rx: -0.5 });
          D.s.thing('phone').userData.lit(true);
          D.look('you', D.s.thing('phone').position);
          await say({ shot: D.cu('you', { abs: 0.1, w: 1.05, h: 0.9, dy: -0.1 }) });
        },
      ],
      hold(D) {
        D.cam(D.group(['you', 'migo', 'neighbor'], { pad: 0.7, h: 1.75, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /911|call|tawag|fire|sunog|help|tulong|emergency|hotline|bumbero/,
          bond: { mama: 1 },
          you: async (D, say) => {
            D.give('phone', 'you', { hand: 'R', x: -0.235, y: 0.96, z: 0.05 });
            D.look('you', D.V(6, 1.6, -2));
            D.face('you', 0.4);
            await say({ shot: D.cu('you', { abs: 0.1, w: 1.1, h: 0.95 }), act: null });
          },
          cues: [
            async (D, say) => {
              truckIn(D, 2.3);
              D.eyes(D.V(6, 1.2, 2.3));
              await say({ shot: D.free([1.5, 1.5, 12.2], [2.5, 1.45, 2.2], 42), c: '#e23d28' });
            },
            async (D, say) => {
              for (const c of ['you', 'migo', 'mama', 'papa', 'lola', 'neighbor']) D.mood(c, 'happy');
              const p = say({ shot: null });
              await D.wait(2.1);
              D.act('migo', 'cheer');
              D.act('mama', 'heart');
              D.cam(D.group(['papa', 'you', 'migo', 'neighbor'], TREE));
              await p;
              await D.wait(0.6);
            },
          ],
        },
        {
          like: /video|film|post|record|facebook|tiktok|upload|picture|photo|online/,
          bond: { mama: -1 },
          you: async (D, say) => {
            D.give('phone', 'you', { both: true, gap: 0.05, y: 0.92, z: 0.3, off: [0, 0.05, 0] });
            D.look('you', D.s.thing('phone').position);
            D.face('you', 0.5);
            await say({ shot: D.cu('you', { abs: 0.0, w: 1.15, h: 0.95 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.to('mama', -2.06, 5.62, { v: run, face: 'you' });
              D.to('migo', -1.52, 6.4, { v: 1.5, face: -0.8 });
              await D.wait(0.4);
              D.look('you', 'mama');
              D.mood('you', 'sad');
              await say({ shot: D.two('you', 'mama', { pad: 0.85, h: 1.8, y: 0.95 }), act: 'open' });
            },
            async (D, say) => {
              D.give('phone', 'neighbor', { hand: 'R', x: -0.2, y: 1.2, z: 0.06 });
              D.look('neighbor', D.V(6, 1.6, -2));
              D.face('neighbor', 0.3);
              const p = say({ shot: D.group(['you', 'neighbor'], { pad: 0.85, h: 1.8, y: 0.95 }) });
              await D.wait(1.8);
              D.sfx('siren');
              truckIn(D, 3.0);
              D.eyes(D.V(6, 1.2, 2.3));
              D.cam(D.free([1.5, 1.5, 12.2], [2.5, 1.45, 2.2], 42), 0.8);
              await p;
              await D.wait(1.0);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:15 AM
    r_fire: {
      tone: 'tense',
      near: 'migo',
      set(D) {
        const W = street(D, 0.9);
        D.music('tense');
        W.crowd(true);
        truckHere(D);
        hose(D);
        D.on({ ...meet, firefighter: [2.9, 3.8, -1.3, { open: false }] });
        D.eyes(D.V(6, 1.6, -1));
        D.cam(
          D.free([4.5, 1.5, 8.8], [5.7, 1.65, -0.6], 42, {
            to: [
              [4.9, 1.45, 7.4],
              [6.2, 1.8, -1.4],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.A('firefighter').pos.set(D.X - 0.3, 0, 5.0);
          D.to('mama', -1.02, 5.3, { v: 1.6, face: -0.6 });
          D.to('lola', -0.5, 5.45, { v: 0.9, face: -0.7 });
          await D.to('firefighter', -1.58, 6.12, { v: 2.2, face: -0.8 });
          D.eyes('firefighter');
          await say({
            shot: D.group(['papa', 'you', 'migo', 'firefighter'], { pad: 0.62, h: 1.9, y: 0.98 }),
            act: 'talkB',
          });
        },
        async (D, say) => {
          D.look('firefighter', 'papa');
          D.look('papa', 'firefighter');
          const p = say({
            shot: D.full('papa', { w: 1.6, h: 1.9, abs: 0.1 }),
            act: 'point',
            ao: { at: [0, 1.0, -2.3] },
          });
          await D.wait(2.2);
          D.act('firefighter', 'nod');
          D.to('firefighter', 0.2, 3.2, { v: 2.6 });
          await p;
        },
        async (D, say) => {
          D.look('migo', D.V(4, 1.2, 2.3));
          D.look('you', 'migo');
          await say({ shot: D.two('you', 'migo', { pad: 0.8, h: 1.35, y: 0.66 }), act: 'hop' });
        },
      ],
      hold(D) {
        D.look('migo', 'you');
        D.cam(D.two('you', 'migo', { pad: 0.82, h: 1.4, y: 0.68 }), 0.5);
      },
      ways: [
        {
          like: /stay|dito|here|back|family|layo|far|space|let them|work|wait/,
          bond: { migo: 2 },
          you: async (D, say) => {
            D.hands('you', 'migo');
            await say({ shot: D.two('you', 'migo', { pad: 0.78, h: 1.35, y: 0.66 }), act: 'shake' });
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              D.blaze(0.12);
              const p = say({ shot: D.free([4.9, 1.45, 7.6], [6.2, 1.8, -1.4], 42) });
              await D.wait(2.4);
              noHose(D);
              D.blaze(0);
              D.s.W.gush.set(0.45, true);
              const f = D.A('firefighter');
              f.pos.set(D.X, 0, -2.0);
              f.yaw = f.yawT = 0;
              carry(D);
              D.music('soft');
              D.to('firefighter', 0.04, -0.98, { v: 0.42 });
              D.cam(D.free([0.4, 1.14, 1.3], [0.02, 1.04, -1.9], 47));
              await D.wait(3.4);
              for (const c of ['you', 'migo', 'mama', 'papa', 'lola']) D.mood(c, 'joy');
              D.eyes(D.V(0, 1.2, 0));
              D.cam(D.group(['papa', 'you', 'migo', 'mama'], TREE));
              D.act('migo', 'hop');
              await p;
              await D.wait(0.5);
            },
            async (D, say) => {
              D.s.W.gush.set(0.2);
              const f = D.A('firefighter');
              f.pos.set(D.X - 1.3, 0, 4.9);
              await D.to('firefighter', -1.52, 6.12, { v: 1.8, face: -0.55 });
              D.eyes('bantay');
              for (const c of ['you', 'migo', 'mama', 'papa', 'lola']) D.mood(c, 'joy');
              await say({ shot: D.group(['you', 'migo', 'firefighter'], { pad: 0.7, h: 1.9, y: 0.95 }), act: null });
            },
            async (D, say) => {
              const b = D.A('bantay'),
                f = D.A('firefighter');
              delete D.s.free.dog;
              f.holdR = f.holdL = null;
              b.pos.y = 0;
              b.sitT = 0;
              b.pos.x = D.X - 1.8;
              b.pos.z = 6.7;
              b.go(D.X - 1.92, 6.78, 1.5);
              D.act('bantay', 'bark', { n: 3 });
              D.music('warm');
              D.face('migo', 'bantay');
              D.act('migo', 'crouch', { hold: true });
              D.look('bantay', 'migo');
              D.act('you', 'clap');
              await say({ shot: D.free([-2.1, 0.85, 10.0], [-2.18, 0.6, 6.4], 34), act: null });
              await D.wait(0.6);
            },
          ],
        },
        {
          like: /closer|lapit|watch|hose|truck|go see|tingin|cool|panood/,
          bond: { migo: 1 },
          you: async (D, say) => {
            const p = say({ shot: D.two('you', 'migo', { pad: 0.8, h: 1.35, y: 0.66 }), act: 'hop' });
            await D.wait(1.2);
            D.cam(D.free([-1.55, 1.2, 11.2], [-1.75, 0.84, 6.2], 38));
            D.to('you', 1.4, 6.35, { v: 2.5 });
            D.to('migo', 1.1, 6.55, { v: 2.3 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.A('you').pos.set(D.X + 3.1, 0, 3.9);
              D.A('migo').pos.set(D.X + 2.6, 0, 4.1);
              D.to('you', 3.72, 3.05, { v: 1.6, face: 0.9 });
              D.to('migo', 3.26, 3.25, { v: 1.6, face: 0.9 });
              const f = D.A('firefighter');
              f.pos.set(D.X + 5.2, 0, 2.4);
              D.cam(D.free([3.7, 1.25, 8.8], [4.05, 1.02, 2.6], 38));
              await D.wait(0.7);
              D.to('firefighter', 4.48, 2.75, { v: 2, face: -0.9 });
              D.mood('you', 'surprised');
              D.mood('migo', 'surprised');
              D.look('you', 'firefighter');
              D.look('migo', 'firefighter');
              await say({ shot: null, act: 'open' });
            },
            async (D, say) => {
              D.on({ you: meet.you, migo: meet.migo });
              D.mood('you', 'sad');
              const p = say({ shot: D.group(['papa', 'you', 'migo', 'mama'], TREE) });
              await D.wait(2.1);
              D.blaze(0);
              noHose(D);
              const f = D.A('firefighter');
              f.pos.set(D.X - 1.2, 0, 4.8);
              carry(D);
              D.music('warm');
              D.to('mama', -1.02, 5.3, { v: 1.6, face: -0.6 });
              D.to('firefighter', -1.52, 6.12, { v: 1.6, face: -0.55 });
              D.eyes('bantay');
              for (const c of ['you', 'migo', 'mama', 'papa', 'lola']) D.mood(c, 'joy');
              D.cam(D.group(['you', 'migo', 'firefighter'], { pad: 0.75, h: 1.9, y: 0.95 }), 0.7);
              await p;
              await D.wait(0.8);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 8:00 AM
    r_after: {
      near: 'lola',
      set(D) {
        const W = D.s.place('yard');
        D.sky('morning');
        D.music('soft');
        W.loose.visible = false;
        W.burn(true);
        W.doorT = W.doorK = 1;
        D.on({
          you: [-0.05, -1.92, 0.15, { low: ['sit', { h: 0.15 }], mood: 'sad' }],
          bantay: [0.52, -1.35, 0.1],
          lola: [-1.55, -0.95, 0.8],
          mama: [-2.15, -0.55, 0.7],
          papa: [2.9, -0.9, 0.9],
        });
        D.A('bantay').sitT = D.A('bantay').sit = 1;
        D.act('papa', 'look', { dur: 4 });
        D.cam(
          D.free([5.2, 1.6, 8.6], [6.4, 1.7, -2], 46, {
            to: [
              [2.2, 1.4, 7.4],
              [1.5, 1.25, -2],
            ],
            sec: 6.5,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.look('bantay', 'you');
          await say({ shot: D.free([0.45, 0.85, 1.9], [0.06, 0.62, -1.7], 34) });
        },
        async (D, say) => {
          D.mood('lola', 'tender');
          await D.to('lola', -0.66, -1.3, { v: 0.9, face: 0.8 });
          D.look('lola', 'you');
          D.look('you', 'lola');
          await say({ shot: D.free([-0.1, 1.15, 2.9], [-0.32, 0.8, -1.5], 36), act: null });
        },
      ],
      hold(D) {
        D.cam(D.free([0.0, 1.1, 3.1], [-0.24, 0.74, -1.5], 36), 0.5);
      },
      ways: [
        {
          like: /tell|sabihin|share|talk|feel|scared|takot|lola|mama|say/,
          bond: { lola: 1, mama: 1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: -0.1, w: 1.05 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.act('lola', 'pat', { with: 'you', dur: 3 });
              await say({ shot: D.free([-0.1, 1.15, 2.9], [-0.32, 0.82, -1.5], 36), act: null });
            },
            async (D, say) => {
              D.A('mama').pos.set(D.X + 1.5, 0, -0.9);
              await D.to('mama', 0.72, -1.46, { v: 1.4, face: -0.4 });
              D.A('bantay').go(D.X + 0.3, -0.95, 1);
              D.give('plan', 'mama', { both: true, gap: 0.15, y: 1.0, z: 0.3, off: [0, 0.02, 0], rx: -0.15 });
              D.look('you', D.s.thing('plan').position);
              D.mood('you', 'happy');
              D.music('warm');
              D.A('bantay').sitT = 1;
              await say({ shot: D.group(['lola', 'you', 'mama'], { pad: 0.7, h: 1.75, y: 0.9 }), act: null });
            },
          ],
        },
        {
          like: /keep|myself|inside|secret|sarili|tago|hide|nothing|wala|quiet/,
          bond: { lola: 0 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: 0.1, w: 1.05 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.jump('room', 'clear', 'hush', {
                you: [-1.02, 0.02, 0.6, { low: ['sit', { h: 0.68 }], mood: 'sad' }],
                bantay: [-0.25, 0.3, 0.1],
              });
              U.power.value = 0;
              D.s.W.bedroom(true);
              D.A('bantay').lowT = D.A('bantay').low = 1;
              D.glow('a', { p: [-0.6, 1.5, 1.6], c: '#9fb4ff', i: 1.6, d: 5 });
              await say({
                shot: D.free([0.05, 1.15, 3.4], [-0.82, 0.92, -0.3], 36, {
                  to: [
                    [-0.15, 1.1, 2.9],
                    [-0.9, 0.95, -0.3],
                  ],
                  sec: 5,
                }),
              });
            },
            async (D, say) => {
              D.s.W.doorT = 1;
              D.on({ lola: [0.62, -1.15, -0.8, { mood: 'tender' }] });
              D.look('lola', 'you');
              D.look('you', 'lola');
              await D.to('lola', -0.22, 0.02, { v: 0.9, face: -0.9 });
              await say({ shot: D.two('you', 'lola', { pad: 0.85, h: 1.5, y: 0.95 }), act: 'heart' });
              D.mood('you', 'tender');
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = D.s.place('yard');
    D.sky('morning');
    W.loose.visible = false;
    W.burn(true);
    W.doorT = W.doorK = 1;
    D.music('warm');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried',
      ff = k === 'hero' || k === 'back';
    D.on({
      you: [-0.18, 0.22, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [0.26, 0.4, -0.1, { mood: good ? 'joy' : 'worried' }],
      mama: [k === 'lucky' ? 1.04 : 0.6, -0.12, -0.35, { mood: m }],
      lola: [k === 'lucky' ? 0.64 : 1.04, 0.02, -0.5, { mood: m }],
      papa: ff ? [-1.2, -0.12, 0.4, { mood: m }] : [-0.7, -0.08, 0.35, { mood: m }],
      bantay: [0.62, 0.72, 0.0],
    });
    D.A('bantay').sitT = D.A('bantay').sit = 1;
    if (ff) D.on({ firefighter: [-0.74, 0.04, 0.4, { mood: m }] });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['papa', 'you', 'migo', 'mama', 'lola'], { pad: 0.6, h: 1.8, y: 0.9 }));
    if (good) cheerNow(D, ['migo', 'papa', 'mama', 'lola']);
  },
  endCue: async (D, say, s, l) => {
    const all = ['papa', 'you', 'migo', 'mama', 'lola'];
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(all, { pad: 0.6, h: 1.8, y: 0.9 }), 0.8);
    await D.wait(1.2);
  },
};
