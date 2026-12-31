// How Bagyong Kulog is acted out at school. Every line of stories/story-typhoon-school.js has a place here, in order.
// Distances are in meters from the middle of each set. Isay stays in her wheelchair and rolls by herself; nobody pushes her unless she asks.
import { run, brisk, radioAt, flashes, cheerNow, toYou, S, PI } from './acts.js';
const L = -PI / 2 + 0.22,
  SIT = ['sit', { h: 0.37 }],
  FLOOR = ['sit', { h: 0.02 }],
  STEP = 0.08;
const up = (D, ...l) => {
  for (const c of l) D.A(c).low(null);
};
const mood = (D, m, ...l) => {
  for (const c of l) D.mood(c, m);
};
const room = (D, sky, light, power = true) => {
  const W = D.s.place('classroom');
  D.sky(sky, 0, light);
  W.lit(power);
  return W;
};
const yard = (D, sky) => {
  const W = D.s.place('field');
  D.sky(sky);
  return W;
};
// the ground floor corridor is one step up from the field
const steps = (D) => {
  D.s.free.step = () => {
    for (const c of D.s.cast)
      if (c.H) c.pos.y = c.pos.z < -5.86 && c.pos.x < D.X + 4.2 && c.pos.x > D.X - 9.6 ? STEP : 0;
  };
};
const onCard = (D, w = 0.28) => D.on3('card', { w, h: w * 0.9, fov: 36, up: 0.95, ang: -0.22 }); // stays under the ceiling lamps
const seats = (D, W) => {
  W.kids('few');
  W.chairs[2].visible = false;
  D.on({
    you: [0.54, 0.42, L, { low: SIT }],
    tonton: [1.7, 0.42, L, { low: SIT }],
    isay: [-0.12, -1.1, L],
    teacher: [-1.55, -0.5, 0.9],
  });
  for (const c of ['you', 'tonton', 'isay']) D.look(c, 'teacher');
};
const card = (D, k) => {
  D.put('card', 0.14, 0.672, 0.47, -0.22).userData.show(k);
};
const speaker = (D) => D.free([0.55, 1.75, 0.8], [0.45, 2.22, -2.4], 36);
const DARKDOOR = (D) => D.free([-1.62, 1.28, 0.55], [-2.34, 1.04, -2.5], 44);
const DOOR = (D, o) => D.free([-0.95, 1.2, 1.5], [-2.3, 1.02, -2.5], 38, o);
const torch = (D, x, y, z, i = 4.6) => {
  D.put('flashlight', x, y, z, 0, -PI / 2);
  D.s.thing('flashlight').userData.lit(true);
  D.glow('a', { p: [x, y + 1.15, z + 0.35], c: '#ffe2a8', i, d: 7 });
};
const LOW = { pad: 0.85, h: 1.2, y: 0.5, up: 0.08 };
// the place where the five of them wait out the storm, away from the windows
const camp = (D, p) => {
  D.put('banig', 0.3, 0, 1.72, 0.03);
  D.put('banig#2', -1.12, 0, 1.62, -0.06);
  D.on(p);
};
const NIGHT = {
  you: [0.1, 1.44, 0.12, { low: FLOOR }],
  migo: [-0.34, 1.62, 0.22, { low: FLOOR }],
  tonton: [0.8, 1.56, -0.3, { low: FLOOR }],
  isay: [1.4, 1.12, -0.45],
};
const gate = (D, ...l) => {
  D.on({ mama: [7.42, -4.45, -0.4, { mood: 'joy' }], papa: [8.06, -4.62, -0.4, { mood: 'joy' }] });
  for (const c of l) {
    D.mood(c, 'joy');
    D.look(c, 'mama');
  }
};

export default {
  cover(D) {
    const W = room(D, 'rainy', 'grey');
    W.kids(null);
    W.chairs[0].visible = false;
    D.on({
      you: [-0.2, 1.42, 0.1, { mood: 'sure' }],
      migo: [0.24, 1.66, -0.05, { mood: 'worried' }],
      isay: [0.86, 1.3, -0.28, { mood: 'happy' }],
      tonton: [-0.84, 1.26, 0.3, { mood: 'worried' }],
      teacher: [0.58, 0.6, -0.1, { mood: 'worried' }],
    });
    D.hands('you', 'migo');
    const u = D.V(-2.6, 2.3, 2.2);
    for (const c of ['tonton', 'teacher']) D.look(c, u);
    D.look('you', 'cam');
    D.look('isay', 'cam');
    D.look('migo', 'you');
    D.cam(D.wide(0.02, 1.2, { w: 2.55, h: 1.75, y: 0.8, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Thursday, 9:00 AM
    k_card: {
      near: 'teacher',
      set(D) {
        const W = room(D, 'cloudy', 'day');
        D.music('play');
        seats(D, W);
        radioAt(D, -2.56, 0.692, 0.98, 1.25);
        D.cam(D.on3('radio', { w: 0.9, h: 0.85, up: 0.14, ang: 1.15, push: 0.08 }));
      },
      cues: [
        async (D, say) => {
          D.sfx('static');
          const p = say({ shot: null });
          await D.wait(3.2);
          D.cam(
            D.free([0.9, 1.75, 8.2], [0.7, 1.02, -0.8], 40, {
              to: [
                [0.65, 1.4, 6.4],
                [0.68, 0.84, -0.4],
              ],
              sec: 6,
            }),
          );
          await p;
        },
        async (D, say) => {
          await say({
            shot: D.free([0.8, 1.45, 5.0], [0.68, 1.06, -2.5], 42, {
              to: [
                [0.74, 1.45, 4.3],
                [0.68, 1.12, -2.5],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
          card(D, 'blank');
          const p = say({ shot: D.full('teacher', { w: 1.7, h: 1.9, abs: 0.15 }), act: 'talkR' });
          await D.wait(3.4);
          D.look('you', D.V(0.14, 0.68, 0.47));
          D.cam(onCard(D, 0.34));
          D.sfx('tap', 0.5);
          await p;
        },
        async (D, say) => {
          await say({ shot: D.cu('you', { abs: -0.3, w: 1.0 }), act: 'think' });
        },
      ],
      hold(D) {
        D.look('you', 'teacher');
        D.cam(D.group(['you', 'tonton'], { pad: 0.8, h: 1.5, y: 0.78, up: 0.05, ang: -0.12 }), 0.6);
      },
      ways: [
        {
          like: /fill|write|sulat|sagut|number|numero|phone|ask|tanong|help|tulong|teacher|titser|ma'am|maam|name|pangalan/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.look('teacher', 'you');
            D.look('you', 'teacher');
            await say({ shot: D.cu('you', { abs: -0.3, w: 1.15, h: 0.95 }), act: 'wave' });
          },
          cues: [
            async (D, say) => {
              const w = D.to('teacher', -0.66, 0.96, { v: 1.7, face: 'you', open: false });
              D.cam(D.free([-0.35, 1.35, 5.6], [-0.05, 0.98, 0.5], 38), 0.5);
              await w;
              await say({ shot: D.two('teacher', 'you', { pad: 0.8, h: 1.75, y: 0.9 }), act: 'open' });
            },
            async (D, say) => {
              D.look('you', D.V(0.14, 0.68, 0.47));
              D.look('teacher', D.V(0.14, 0.68, 0.47));
              D.act('you', 'reach', { at: [0.2, 0.72, 0.48], dur: 3.2 });
              D.mood('you', 'proud');
              const p = say({ shot: D.two('teacher', 'you', { pad: 0.8, h: 1.6, y: 0.86 }) });
              await D.wait(1.5);
              D.sfx('cloth', 0.6);
              D.s.thing('card').userData.show('full');
              D.cam(onCard(D));
              await p;
              await D.wait(0.5);
            },
          ],
        },
        {
          like: /draw|drowing|guhit|doodle|skip|blank|cyclone|later|mamaya|bored|\bpass\b|no need/,
          bond: { isay: 1, teacher: -1 },
          you: async (D, say) => {
            D.look('you', D.V(0.14, 0.68, 0.47));
            D.act('you', 'reach', { at: [0.2, 0.72, 0.48], dur: 3.2 });
            const p = say({ shot: D.cu('you', { abs: -0.3, w: 1.1 }), act: null });
            await D.wait(1.6);
            D.sfx('cloth', 0.6);
            D.s.thing('card').userData.show('fun');
            await p;
          },
          cues: [
            async (D, say) => {
              D.cam(onCard(D));
              await D.wait(1.5);
              D.look('isay', D.V(0.14, 0.68, 0.47));
              await say({ shot: D.cu('isay', { abs: 0.05, w: 1.15 }), act: 'laugh' });
            },
            async (D, say) => {
              const w = D.to('teacher', -0.66, 0.96, { v: 1.9, face: 'you', open: false });
              D.cam(D.free([-0.35, 1.35, 5.6], [-0.05, 0.98, 0.5], 38), 0.4);
              await w;
              D.look('you', 'teacher');
              D.mood('you', 'surprised');
              await say({ shot: D.two('teacher', 'you', { pad: 0.8, h: 1.75, y: 0.9 }), act: 'heart' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 1:00 PM
    k_noclass: {
      near: 'teacher',
      set(D) {
        const W = room(D, 'rainy', 'grey');
        D.music('soft');
        seats(D, W);
        D.cam(D.free([0.8, 1.55, 6.8], [0.7, 0.9, -0.6], 40));
      },
      cues: [
        async (D, say) => {
          D.eyes(D.V(0.45, 2.4, -2.4));
          const p = say({ shot: speaker(D) });
          await D.wait(3.6);
          mood(D, 'surprised', 'you', 'tonton', 'isay');
          D.cam(D.free([0.65, 1.4, 6.4], [0.68, 0.84, -0.4], 40));
          await p;
        },
        async (D, say) => {
          up(D, 'tonton');
          D.A('tonton').pos.set(D.X + 1.72, 0, 0.98);
          D.face('tonton', -0.35);
          D.look('you', 'tonton');
          await say({ shot: D.full('tonton', { w: 1.35, h: 1.5, abs: -0.05 }), act: 'cheer' });
        },
        async (D, say) => {
          D.look('you', 'teacher');
          D.look('tonton', 'teacher');
          D.look('isay', 'teacher');
          D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
          await say({ shot: D.full('teacher', { w: 1.6, h: 1.85, abs: 0.15 }), act: 'talkR' });
        },
      ],
      hold(D) {
        up(D, 'you');
        const y = D.A('you');
        if (y.pos.z < 0.7) y.pos.set(D.X + 0.62, 0, 0.98);
        D.face('you', 0.25);
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.two('you', 'tonton', { pad: 0.78, h: 1.5, y: 0.76, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /stay|wait|hintay|antay|room|klasrum|sit|upo|\bcall|listen|teacher|titser|dito|here|name/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.78, h: 1.45, y: 0.78 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.look('teacher', D.s.thing('clip').position);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.mood('tonton', 'neutral');
              const p = say({ shot: D.full('teacher', { w: 1.5, h: 1.8, abs: 0.2 }), act: 'nod' });
              await D.wait(1.2);
              D.look('teacher', 'you');
              await p;
            },
          ],
        },
        {
          like: /run|takbo|rain|ulan|play|laro|field|outside|labas|flagpole|\bout\b|race|splash/,
          bond: { tonton: 1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'yay' });
            await D.wait(1.1);
            D.s.W.doorT = 1;
            D.sfx('door');
            D.cam(D.free([-0.1, 1.35, 6.2], [0.2, 0.95, 0.4], 40), 0.4);
            D.to('you', -1.7, 1.25, { v: run });
            D.to('tonton', -0.8, 1.35, { v: run });
            D.look('teacher', 'you');
            D.mood('teacher', 'surprised');
            await p;
          },
          cues: [
            async (D, say) => {
              D.jump('field', 'rainy', null, {
                you: [-2.2, -2.5, -1.3, { mood: 'joy', open: false }],
                tonton: [-1.5, -2.0, -1.3, { mood: 'joy', open: false }],
              });
              D.music('play');
              D.cam(D.free([-2.4, 1.25, 5.8], [-3.5, 0.98, -2.4], 44));
              const w = D.to('you', -4.45, -1.75, { v: run, face: 0.35 });
              D.to('tonton', -3.7, -1.45, { v: run, face: -0.15 });
              const p = say({ shot: null });
              await w;
              D.sfx('splash2', 0.7);
              D.act('you', 'spin');
              D.act('tonton', 'hop');
              await D.wait(1.0);
              D.sky('dusk', 2.0);
              D.music('tense');
              D.s.leaves.kT = 0.8;
              await D.wait(1.0);
              for (const c of ['you', 'tonton']) {
                D.A(c).acts.length = 0;
                D.mood(c, 'surprised');
                D.look(c, D.V(-5.4, 5.2, -2.5));
              }
              D.cam(D.free([-3.1, 0.62, 2.6], [-4.25, 1.55, -2.8], 48), 0.7);
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 1:10 PM, if the children ran out into the rain
    k_tree: {
      tone: 'tense',
      near: 'tonton',
      still: 0.8,
      set(D) {
        yard(D, 'dusk');
        D.music('tense');
        D.s.leaves.kT = D.s.leaves.k = 0.8;
        D.on({ you: [-6.75, -1.35, 0.15, { mood: 'worried' }], tonton: [-6.05, -1.55, -0.1, { mood: 'worried' }] });
        flashes(D, 5);
        D.cam(D.free([-5.65, 0.8, 4.5], [-5.95, 1.95, -3.6], 50));
      },
      cues: [
        async (D, say) => {
          D.s.env.flash();
          await D.wait(0.25);
          for (const c of ['you', 'tonton']) {
            D.mood(c, 'afraid');
            D.act(c, 'cover', { dur: 2.2 });
          }
          await say({ shot: null, c: '#5a54c9', sec: 1.3 });
        },
        async (D, say) => {
          const p = say({ shot: D.free([-5.6, 1.05, 4.9], [-6.45, 1.22, -2.2], 44) });
          await D.wait(0.9);
          D.s.env.flash();
          D.sfx('thunder', 0.8);
          for (const c of ['you', 'tonton']) D.act(c, 'shiver', { dur: 2.4 });
          await p;
        },
        async (D, say) => {
          D.look('you', 'tonton');
          await say({ shot: D.cu('tonton', { abs: -0.15, w: 1.15 }), act: 'point', ao: { at: [-11.4, 1.7, -3.4] } });
        },
        async (D, say) => {
          D.look('you', D.V(-11.4, 2.2, -3.4));
          const p = say({ shot: D.cu('you', { abs: 0.1, w: 1.05 }), act: 'think' });
          await D.wait(1.5);
          D.cam(D.free([-7.3, 1.15, 2.6], [-11.2, 1.95, -3.6], 46), 0.5);
          await D.wait(1.7);
          D.look('you', D.V(-6.9, 1.3, -6));
          D.cam(D.free([-6.5, 1.25, 3.4], [-6.8, 1.12, -6.0], 46), 0.6);
          await p;
          await D.wait(0.4);
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.two('you', 'tonton', { pad: 0.85, h: 1.55, y: 0.78 }), 0.5);
      },
      ways: [
        {
          like: /inside|loob|school|eskuwela|building|bilding|back|balik|classroom|klasrum|corridor|room|not the tree|pasok/,
          bond: { tonton: 1, teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.78 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              steps(D);
              for (const [c, x] of [
                ['you', -6.75],
                ['tonton', -6.15],
              ]) {
                D.A(c).pos.set(D.X + x, 0, -3.1);
                D.A(c).yaw = D.A(c).yawT = PI;
              }
              D.cam(D.free([-6.2, 1.35, 1.0], [-6.95, 1.1, -5.6], 44));
              D.to('you', -7.35, -6.42, { v: run, face: 0.35 });
              D.to('tonton', -6.68, -6.36, { v: run, face: 0.1 });
              await say({ shot: null });
              D.act('tonton', 'wipe');
            },
            async (D, say) => {
              D.on({ teacher: [-8.75, -6.45, 1.3, { y: STEP, mood: 'worried', open: false }] });
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              await D.to('teacher', -8.02, -6.42, { v: brisk, face: 'you' });
              D.act('you', 'shiver', { dur: 2.5 });
              await say({ shot: D.group(['teacher', 'you', 'tonton'], { pad: 0.7, h: 1.85, y: 1.0 }), act: 'heart' });
            },
          ],
        },
        {
          like: /tree|puno|under|ilalim|wait|leaves|hide|tago|silong/,
          bond: { tonton: 1, teacher: -1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({
              shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.78 }),
              act: 'point',
              ao: { at: [-11.4, 1.7, -3.4] },
            });
          },
          cues: [
            async (D, say) => {
              D.on({
                you: [-9.6, -2.0, -1.4, { mood: 'worried', open: false }],
                tonton: [-9.0, -1.8, -1.4, { mood: 'worried', open: false }],
              });
              D.cam(D.free([-9.3, 1.15, 4.2], [-10.6, 1.45, -2.6], 46));
              D.to('tonton', -10.42, -2.1, { v: run, face: 0.0 });
              await D.to('you', -11.05, -2.2, { v: run, face: 0.25 });
              D.s.gust = 0.5;
              D.look('you', D.V(-10.0, 3.4, -2.6));
              D.look('tonton', D.V(-10.0, 3.4, -2.6));
              D.put('branch', -9.75, 3.35, -2.7, 0.4, 0, 0.35);
              await D.wait(0.5);
              await say({ c: '#8a5a2b', sec: 0.8, shot: null });
              D.toss('branch', [-9.5, 0.02, -1.65], 0.5, { arc: 0, spin: [0.1, 1.5, -0.35] }).then(() => {
                D.sfx('thud');
                D.shake(1.2);
                for (const c of ['you', 'tonton']) {
                  D.mood(c, 'afraid');
                  D.act(c, 'stumble');
                }
              });
              await D.wait(0.6);
            },
            async (D, say) => {
              D.look('you', D.s.thing('branch').position);
              D.look('tonton', D.s.thing('branch').position);
              await say({ shot: D.free([-9.6, 1.05, 3.0], [-10.15, 0.66, -1.9], 42) });
            },
            async (D, say) => {
              D.s.gust = 0;
              D.on({ teacher: [-7.4, -4.6, -0.9, { mood: 'afraid' }] });
              const w = D.to('teacher', -8.5, -3.2, { v: 2.6, face: 'you', open: 1.3 });
              D.cam(D.free([-9.15, 1.45, 4.4], [-9.3, 0.98, -2.8], 42));
              await D.wait(0.4);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              const p = say({ shot: null, act: 'wave' });
              await D.wait(1.0);
              D.to('tonton', -9.28, -3.35, { v: run, face: 'teacher', open: 1.2 });
              D.to('you', -9.86, -3.05, { v: run, face: 'teacher', open: 1.2 });
              await p;
              await w;
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 2:30 PM, if the children waited in the room
    k_court: {
      near: 'isay',
      set(D) {
        const W = room(D, 'gusty', 'grey');
        D.music('soft');
        W.kids(null);
        W.chairs[0].visible = false;
        W.doorT = W.doorK = 1;
        D.on({
          you: [0.26, 1.32, 0.1],
          tonton: [0.94, 1.18, -0.3],
          isay: [-0.52, 1.24, 0.35],
          teacher: [-1.46, -1.92, -2.2],
          neighbor: [-2.36, -3.02, 0.25, { mood: 'happy' }],
        });
        D.wear('neighbor', { cape: true });
        D.look('teacher', 'neighbor');
        D.look('neighbor', 'teacher');
        D.cam(DOOR(D));
      },
      cues: [
        async (D, say) => {
          D.act('neighbor', 'wave');
          const p = say({ shot: null });
          await D.wait(1.3);
          D.act('teacher', 'wave');
          D.to('neighbor', -0.6, -3.25, { v: 1.2 });
          await D.wait(1.0);
          D.sfx('whoosh2');
          D.s.gust = 0.35;
          D.cam(D.free([0.5, 1.45, 6.6], [0.25, 1.15, -0.4], 40));
          for (const c of ['you', 'tonton', 'isay']) {
            D.look(c, D.V(1.3, 1.6, -2.4));
            D.mood(c, 'surprised');
          }
          await p;
          D.s.gust = 0;
          D.s.W.doorT = 0;
          D.off('neighbor');
        },
        async (D, say) => {
          D.give('ball', 'tonton', { both: true, gap: 0.1 });
          D.look('you', 'tonton');
          D.look('isay', 'tonton');
          await say({ shot: D.full('tonton', { w: 1.3, h: 1.45, abs: -0.05 }), act: null });
        },
        async (D, say) => {
          D.look('you', 'isay');
          D.look('tonton', 'isay');
          const p = say({
            shot: D.cu('isay', { abs: 0.15, w: 1.2, h: 0.95 }),
            act: 'point',
            ao: { at: [1.2, 1.5, -2.4] },
          });
          await D.wait(2.6);
          D.sfx('whoosh2');
          D.s.gust = 0.4;
          D.cam(D.free([0.8, 1.52, 0.72], [1.12, 1.6, -3], 46));
          await p;
          D.s.gust = 0;
        },
      ],
      hold(D) {
        D.look('you', 'isay');
        D.cam(D.group(['isay', 'you', 'tonton'], { pad: 0.72, h: 1.55, y: 0.74, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /stay|classroom|klasrum|room|inside|loob|isay|game|word|away|layo|dito|here|safe/,
          bond: { isay: 1, teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'isay');
            await say({ shot: D.two('isay', 'you', { pad: 0.78, h: 1.45, y: 0.74 }), act: 'nod' });
          },
          cues: [
            async (D, say) => {
              D.s.drop('ball');
              D.put('ball', 1.62, 0, 1.3);
              D.on({
                you: [0.24, 1.6, -0.15, { low: FLOOR, mood: 'happy' }],
                tonton: [0.92, 1.44, -0.55, { low: FLOOR, mood: 'happy' }],
                isay: [-0.46, 1.36, 0.45, { mood: 'happy' }],
              });
              D.put('banig', 0.52, 0, 1.6, 0.04);
              D.music('play');
              D.look('you', 'isay');
              D.look('tonton', 'isay');
              await say({
                shot: D.group(['isay', 'you', 'tonton'], { pad: 0.76, h: 1.35, y: 0.58, up: 0.09 }),
                act: 'yay',
              });
              D.act('tonton', 'laugh');
              await D.wait(0.8);
            },
          ],
        },
        {
          like: /court|ball|bola|play|laro|basketball|gym|go with tonton|\bout\b/,
          bond: { tonton: 1, teacher: -1 },
          you: { act: 'cheer', mood: 'joy' },
          cues: [
            async (D, say) => {
              D.jump('field', 'rainy', null, {
                you: [-0.62, 0.95, 0.75, { mood: 'joy' }],
                tonton: [0.62, 0.75, -0.75, { mood: 'joy' }],
              });
              const W = D.s.W;
              W.court.visible = true;
              W.flag.visible = false;
              W.rainZ = -6.4;
              D.glow('a', { p: [0.3, 3.0, 1.6], c: '#fff0cc', i: 5.5, d: 8 });
              D.music('play');
              D.put('ball', 0.5, 0.75, 0.8);
              D.look('you', D.s.thing('ball').position);
              D.look('tonton', D.s.thing('ball').position);
              D.cam(D.free([0.2, 1.65, 8.6], [0, 1.65, -1.2], 42));
              D.act('tonton', 'throw');
              D.toss('ball', [-0.45, 0.8, 1.05], 0.55, { arc: 0.3, spin: [5, 0, 0] });
              await D.wait(0.6);
              D.act('you', 'throw');
              D.toss('ball', [0.45, 0.8, 0.85], 0.55, { arc: 0.3, spin: [-5, 0, 0] });
              await D.wait(0.6);
              D.sky('dusk', 1.0);
              D.music('tense');
              D.s.leaves.kT = 1;
              D.s.gust = 0.6;
              D.toss('ball', [5.4, 0.12, -1.6], 1.5, { arc: 0.35, spin: [2, 0, -22] });
              await say({ shot: null, c: '#1a74c9' });
            },
            async (D, say) => {
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'afraid');
                D.act(c, 'wobble', { dur: 2.2 });
              }
              const p = say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.6, y: 0.84 }) });
              await D.wait(2.2);
              const y = D.put('yero', 1.0, 4.55, -0.9, 0.3);
              let t = 0;
              D.s.free.flap = (dt) => {
                t += dt;
                y.rotation.set(0.35 * Math.abs(S(t * 9)), 0.3, 0.25 * S(t * 7));
                y.position.y = 4.55 - 0.12 * Math.abs(S(t * 9));
              };
              D.sfx('bang');
              D.shake(1.5);
              for (const c of ['you', 'tonton']) {
                D.look(c, D.V(1.0, 4.4, -0.9));
                D.act(c, 'cover', { dur: 3 });
              }
              D.cam(D.free([-0.3, 0.75, 3.9], [0.55, 3.25, -1.0], 54), 0.35);
              await D.wait(1.0);
              D.sfx('bang', 0.7);
              D.shake(0.9);
              await p;
            },
            async (D, say) => {
              delete D.s.free.flap;
              D.s.hide('yero');
              D.s.gust = 0.2;
              D.on({ teacher: [-4.0, -0.3, 1.2, { mood: 'afraid', open: false }] });
              const w = D.to('teacher', -1.62, 0.62, { v: 2.8, face: 'you', open: 1.2 });
              D.cam(D.free([-0.5, 1.45, 7.8], [-0.52, 1.05, 0.6], 40));
              await D.wait(0.7);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              await say({ shot: null, act: 'open' });
              await w;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 4:00 PM
    k_dark: {
      near: 'migo',
      set(D, s) {
        const W = room(D, 'dusk', 'grey');
        D.music('soft');
        W.kids(null);
        W.chairs[0].visible = false;
        D.on({
          you: [0.2, 1.34, 0.05],
          tonton: [0.92, 1.12, -0.3],
          isay: [1.52, 1.34, -0.5],
          teacher: [-0.62, 0.98, 0.5],
        });
        D.look('teacher', 'you');
        D.look('you', 'teacher');
        if (s.flags.wet) D.give('clothes', 'teacher', { both: true });
        D.cam(D.group(['teacher', 'you', 'tonton'], { pad: 0.72, h: 1.8, y: 0.92 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: D.two('teacher', 'you', { pad: 0.78, h: 1.75, y: 0.92 }), act: null });
          await D.wait(2.2);
          D.act('you', 'reach', { at: [-0.1, 0.8, 1.3], both: true, dur: 1.2 });
          await D.wait(0.4);
          D.give('clothes', 'you', { both: true });
          D.sfx('cloth');
          await p;
          D.s.hide('clothes');
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 1;
          D.sfx('door');
          W.kids('small');
          D.on({ migo: [-2.05, -1.55, 0.7, { mood: 'sad' }] });
          D.look('teacher', 'migo');
          D.look('you', 'migo');
          D.look('tonton', 'migo');
          D.look('isay', 'migo');
          D.to('migo', -1.24, 0.7, { v: 1.9 }).then(() => D.to('migo', -0.24, 1.52, { v: 1.7, face: 'you' }));
          D.cam(D.free([-0.35, 1.4, 6.6], [-0.75, 1.0, 0.1], 41));
          const p = say({ shot: null });
          await D.wait(2.6);
          D.cam(D.free([0.75, 1.3, 6.2], [0.85, 0.82, 1.0], 40), 0.8);
          await p;
          await D.until(() => !D.A('migo').moving, 4);
          W.doorT = 0;
        },
        async (D, say) => {
          D.s.W.lit(false);
          D.sky('dusk', 0, 'hush');
          D.music('tense');
          mood(D, 'surprised', 'you', 'migo', 'tonton', 'isay', 'teacher');
          await say({ shot: D.free([0.35, 1.45, 6.6], [0.3, 1.35, 0.2], 42) });
        },
        async (D, say) => {
          flashes(D, 6);
          D.s.env.flash();
          D.sfx('whoosh2');
          D.s.gust = 0.4;
          const p = say({ shot: D.free([0.45, 1.5, 1.0], [0.45, 1.38, -2.5], 56) });
          await D.wait(1.8);
          D.sfx('whoosh2', 0.8);
          await p;
          D.s.gust = 0;
        },
        async (D, say) => {
          D.look('you', 'migo');
          D.mood('you', 'worried');
          await say({ shot: D.cu('migo', { abs: 0.1, w: 1.2 }), act: 'cheeks', mood: 'afraid' });
        },
      ],
      hold(D) {
        D.face('you', 'migo');
        D.look('you', 'migo');
        D.look('migo', 'you');
        D.cam(D.two('migo', 'you', { pad: 0.82, h: 1.45, y: 0.72, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /sit|upo|breath|hinga|calm|hug|yakap|hold|hawak|beside|tabi|story|kuwento|sing|kanta|comfort|okay|slow/,
          bond: { migo: 2, teacher: 1 },
          you: async (D, say) => {
            D.put('banig', 0.06, 0, 1.62, 0.03);
            for (const [c, x, z, r] of [
              ['you', 0.22, 1.5, -0.25],
              ['migo', -0.22, 1.6, 0.25],
            ]) {
              const a = D.A(c);
              a.release();
              a.path = null;
              a.pos.set(D.X + x, 0, z);
              a.yaw = a.yawT = r;
              a.low(...FLOOR);
            }
            D.look('you', 'migo');
            D.look('migo', 'you');
            D.mood('migo', 'sad');
            await say({ shot: D.group(['migo', 'you'], LOW), act: 'breathe' });
          },
          cues: [
            async (D, say) => {
              D.music('soft');
              D.act('you', 'breathe');
              await say({ shot: D.group(['migo', 'you'], LOW), act: 'breathe', mood: 'neutral' });
              D.mood('migo', 'happy');
              D.act('migo', 'hug', { with: 'you', dur: 2 });
              await D.wait(0.9);
            },
            async (D, say) => {
              mood(D, 'tender', 'teacher', 'isay', 'tonton');
              D.look('teacher', 'you');
              D.act('isay', 'breathe');
              D.act('tonton', 'breathe');
              D.act('you', 'breathe');
              D.act('migo', 'breathe');
              await say({ shot: D.free([0.35, 1.4, 7.0], [0.3, 0.88, 0.9], 41), act: 'open' });
              D.act('teacher', 'breathe');
              await D.wait(0.8);
            },
          ],
        },
        {
          like: /window|bintana|watch|nood|look|tingin|lightning|kidlat|storm|\bshow\b|\bsee\b/,
          bond: { migo: -1, teacher: -1 },
          you: async (D, say) => {
            D.hands('you', 'migo');
            await say({ shot: null, act: null });
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.chairs[3].visible = W.chairs[2].visible = false;
              D.off('tonton', 'isay', 'teacher');
              W.kids(null);
              D.on({
                you: [0.98, -1.93, 2.5, { open: false, mood: 'happy' }],
                migo: [1.42, -1.9, 3.5, { open: false, mood: 'worried' }],
              });
              D.look('you', D.V(1.3, 1.5, -5));
              D.look('migo', D.V(1.2, 1.5, -5));
              D.cam(D.free([0.85, 1.25, 1.5], [1.18, 1.05, -2.1], 40));
              await D.wait(0.9);
              D.s.env.flash();
              D.sfx('thunder', 0.7);
              await D.wait(1.0);
              D.s.env.flash();
              await say({ shot: null });
            },
            async (D, say) => {
              D.mood('you', 'afraid');
              D.mood('migo', 'sad');
              D.A('migo').face.tearT = 1;
              D.act('you', 'stumble', { dur: 1.2 });
              D.face('you', 0.35);
              D.look('you', 'migo');
              D.A('migo').pos.set(D.X + 1.4, 0, -1.62);
              D.face('migo', -0.9);
              D.act('migo', 'hug', { with: 'you', hold: true });
              await say({ shot: D.free([1.05, 1.42, 0.7], [1.14, 0.9, -1.9], 38) });
            },
            async (D, say) => {
              D.on({ teacher: [-1.7, -1.88, 1.4, { mood: 'afraid', open: false }] });
              const w = D.to('teacher', 0.22, -1.84, { v: 2.6, face: 'you', open: 1.3 });
              D.cam(D.free([0.65, 1.35, 2.4], [0.72, 1.02, -1.8], 42));
              await D.wait(0.5);
              D.look('you', 'teacher');
              D.look('migo', 'teacher');
              await say({ shot: null, act: 'wave' });
              await w;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 5:30 PM
    k_road: {
      near: 'teacher',
      set(D) {
        const W = room(D, 'dusk', 'hush', false);
        D.music('hush');
        W.kids(null);
        W.chairs[0].visible = false;
        torch(D, 0.22, 0.672, 0.36, 3.6);
        radioAt(D, -0.16, 0.668, 0.46, 0.12);
        D.on({
          you: [0.3, 1.42, 0.0, { mood: 'worried' }],
          migo: [-0.14, 1.58, 0.1, { mood: 'worried' }],
          teacher: [0.94, 1.04, -0.45],
          isay: [-0.88, 1.28, 0.55, { mood: 'worried' }],
          tonton: [1.52, 1.48, -0.6, { mood: 'worried' }],
        });
        for (const c of ['you', 'migo', 'isay', 'tonton', 'teacher']) D.look(c, D.V(-0.16, 0.8, 0.5));
        flashes(D, 8);
        D.cam(D.free([-0.22, 1.66, 1.95], [-0.15, 0.8, 0.46], 34));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.0);
          D.cam(D.free([0.3, 1.45, 7.2], [0.3, 0.95, 1.0], 41));
          await p;
        },
        async (D, say, s) => {
          D.give('phone', 'teacher', { hand: 'R', x: -0.16, y: 0.98, z: 0.24, rx: -0.6 });
          D.s.thing('phone').userData.lit(true);
          D.look('you', 'teacher');
          D.look('migo', 'teacher');
          await say({
            shot: D.group(['migo', 'you', 'teacher'], { pad: 0.7, h: 1.75, y: 0.88 }),
            act: s.flags.card ? 'nod' : 'talkL',
          });
        },
        async (D, say) => {
          D.look('teacher', D.s.thing('phone').position);
          await say({ shot: D.on3('phone', { w: 0.44, h: 0.4, up: 0.85, ang: 0.35 }), c: '#5b6f94' });
        },
        async (D, say) => {
          const p = say({ shot: D.cu('teacher', { abs: 0.12, w: 1.1, h: 0.98, dy: -0.1 }) });
          await D.wait(3.0);
          D.mood('you', 'sad');
          D.mood('migo', 'sad');
          D.cam(D.two('migo', 'you', { pad: 0.8, h: 1.4, y: 0.72 }), 0.4);
          await p;
        },
        async (D, say) => {
          const p = say({ shot: D.cu('you', { abs: 0.05, w: 1.05 }), act: 'think' });
          await D.wait(1.7);
          D.look('you', D.V(-2.3, 1.1, -2.4));
          D.cam(DARKDOOR(D));
          await D.wait(1.5);
          await p;
        },
      ],
      hold(D) {
        D.look('you', 'teacher');
        D.look('teacher', 'you');
        D.look('migo', 'you');
        D.cam(D.group(['migo', 'you', 'teacher'], { pad: 0.72, h: 1.75, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /stay|school|eskuwela|dito|teacher|titser|ma'am|maam|tell|wait|hintay|tonight|okay|safe/,
          bond: { teacher: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'teacher');
            D.act('you', 'pat', { with: 'migo' });
            await say({ shot: D.group(['migo', 'you', 'teacher'], { pad: 0.66, h: 1.7, y: 0.88 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.s.hide('phone');
              D.music('soft');
              D.look('teacher', 'you');
              D.face('teacher', 'you');
              D.mood('migo', 'happy');
              D.act('migo', 'hug', { with: 'you', hold: true });
              await say({ shot: D.group(['migo', 'you', 'teacher'], { pad: 0.72, h: 1.75, y: 0.88 }), act: 'heart' });
              await D.wait(0.4);
            },
          ],
        },
        {
          like: /walk|lakad|home|uwi|run|takbo|slip|sneak|takas|leave|alis|bahay|by ourselves|\bout\b/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            D.s.hide('phone');
            D.look('teacher', D.s.thing('radio').position);
            D.face('teacher', -1.0);
            D.face('you', 'migo');
            const p = say({ shot: D.two('migo', 'you', { pad: 0.82, h: 1.4, y: 0.74 }), act: 'shh' });
            await p;
            D.hands('you', 'migo');
            D.to('migo', -1.3, 2.22, { v: 1.2 });
            D.to('you', -0.84, 2.18, { v: 1.2 });
            D.cam(D.free([-0.3, 1.4, 7.4], [-0.5, 0.9, 1.4], 41), 0.4);
            await D.wait(1.2);
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              D.jump('field', 'night', null, {
                you: [7.1, -2.9, 1.15, { mood: 'afraid', open: false }],
                migo: [6.62, -2.72, 1.15, { mood: 'sad', open: false }],
              });
              D.music('tense');
              D.s.leaves.kT = D.s.leaves.k = 1;
              D.s.gust = 0.5;
              flashes(D, 5);
              D.hands('you', 'migo');
              D.act('you', 'wobble', { hold: true });
              D.act('migo', 'wobble', { hold: true });
              D.look('you', D.V(9.5, 1.2, -4));
              D.look('migo', D.V(9.5, 1.2, -4));
              D.sfx('whoosh2');
              D.cam(
                D.free([7.5, 1.3, 3.6], [7.35, 1.25, -4.0], 44, {
                  to: [
                    [7.35, 1.2, 2.4],
                    [7.15, 1.05, -3.4],
                  ],
                  sec: 5,
                }),
              );
              await say({ shot: null });
            },
            { shot: null, c: '#1a74c9' },
            async (D, say) => {
              D.put('yero', 11.6, 1.5, -6.4, 0.3);
              D.cam(D.free([7.4, 1.25, 2.4], [7.7, 1.35, -5], 48));
              D.sfx('whoosh2');
              D.toss('yero', [3.9, 2.4, -6.9], 2.1, { arc: 0.35, spin: [6, 4, 11] }).then(() => {
                D.s.hide('yero');
                D.sfx('crash', 0.7);
                D.shake(0.7);
              });
              for (const c of ['you', 'migo']) D.mood(c, 'afraid');
              await D.wait(0.3);
              await say({ shot: null });
            },
            async (D, say) => {
              D.on({ tanod: [10.6, -2.5, -1.4, { mood: 'afraid', open: false }] });
              const w = D.to('tanod', 7.98, -2.75, { v: 3.0, face: 'you', open: false });
              D.cam(D.free([7.4, 1.35, 3.0], [7.35, 1.02, -2.9], 42), 0.3);
              await w;
              for (const c of ['you', 'migo']) {
                D.A(c).release();
                D.look(c, 'tanod');
              }
              await say({ shot: D.group(['migo', 'you', 'tanod'], { pad: 0.72, h: 1.95, y: 1.0 }), act: 'open' });
            },
            async (D, say) => {
              D.jump('classroom', 'night', 'hush', {
                you: [0.02, 1.36, 0.5, { mood: 'sad' }],
                migo: [-0.42, 1.54, 0.4, { mood: 'sad' }],
                tanod: [-1.1, 0.98, 0.7, { mood: 'worried' }],
                teacher: [0.74, 1.02, -0.8, { mood: 'worried' }],
              });
              D.s.leaves.kT = D.s.leaves.k = 0;
              D.s.W.lit(false);
              D.s.W.kids(null);
              D.s.W.chairs[0].visible = false;
              torch(D, 0.22, 0.672, 0.36, 3.6);
              D.music('soft');
              D.look('you', 'teacher');
              D.look('migo', 'teacher');
              D.look('teacher', 'you');
              D.look('tanod', 'teacher');
              const p = say({ shot: D.group(['tanod', 'migo', 'you', 'teacher'], { pad: 0.62, h: 1.9, y: 0.95 }) });
              await D.wait(0.8);
              D.to('teacher', 0.5, 1.22, { v: 1.0, face: 'you' }).then(() =>
                D.act('teacher', 'hug', { with: 'you', hold: true }),
              );
              await p;
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 8:30 PM
    k_night: {
      near: 'isay',
      set(D) {
        const W = room(D, 'night', 'dark', false);
        D.music('soft');
        W.kids('night');
        W.chairs[0].visible = false;
        camp(D, { ...NIGHT, teacher: [-1.26, 0.98, 0.5, { mood: 'tender' }] });
        D.put('crackers', 0.44, 0.02, 1.98, 0.3);
        torch(D, 0.44, 0.03, 1.3, 5.0);
        flashes(D, 9);
        D.look('migo', D.s.thing('crackers').position);
        D.look('tonton', D.s.thing('crackers').position);
        D.cam(D.free([0.3, 1.35, 7.0], [0.22, 0.72, 1.0], 41));
      },
      cues: [
        async (D, say) => {
          D.act('you', 'reach', { at: [0.44, 0.1, 1.95], dur: 1.6 });
          const p = say({ shot: null });
          D.act('tonton', 'reach', { at: [0.5, 0.1, 1.95], dur: 1.6 });
          await D.wait(2.1);
          D.cam(D.free([-0.8, 1.35, 4.9], [-1.1, 0.8, 1.0], 38));
          D.sfx('cloth', 0.6);
          D.act('teacher', 'pick', { dur: 2.4 });
          await p;
        },
        async (D, say) => {
          for (const c of ['you', 'migo', 'tonton']) D.look(c, 'isay');
          const p = say({ shot: D.cu('isay', { abs: -0.05, w: 1.2, h: 0.95 }), act: 'talkB', mood: 'grin' });
          await p;
          D.sfx('whoosh2', 0.6);
          mood(D, 'joy', 'you', 'migo', 'tonton');
          D.act('tonton', 'laugh');
          D.act('migo', 'laugh');
          D.cam(D.group(['migo', 'you', 'tonton', 'isay'], { pad: 0.7, h: 1.35, y: 0.58, up: 0.08 }), 0.4);
          await D.wait(1.1);
        },
        async (D, say) => {
          D.look('you', D.V(-2.3, 1.1, -2.4));
          const p = say({ shot: D.cu('you', { abs: 0.05, w: 1.1 }), act: 'think' });
          await D.wait(1.8);
          D.cam(DARKDOOR(D));
          D.sfx('whoosh2', 0.5);
          await p;
          await D.wait(0.3);
        },
      ],
      hold(D) {
        D.look('you', 'teacher');
        D.cam(D.group(['migo', 'you', 'tonton'], { pad: 0.85, h: 1.3, y: 0.56, up: 0.09 }), 0.5);
      },
      ways: [
        {
          like: /tell|sabihin|teacher|titser|ma'am|maam|buddy|kasama|sama|kaibigan|together|\bask\b|with|samahan|someone/,
          bond: { teacher: 1, tonton: 1 },
          you: async (D, say) => {
            up(D, 'you');
            D.A('you').pos.set(D.X - 0.6, 0, 1.44);
            D.A('teacher').pos.set(D.X - 1.26, 0, 1.46);
            D.face('you', 'teacher', false);
            D.look('you', 'teacher');
            D.look('teacher', 'you');
            D.face('teacher', 'you');
            await say({ shot: D.two('teacher', 'you', { pad: 0.8, h: 1.75, y: 0.9 }), act: 'talkR' });
          },
          cues: [
            async (D, say) => {
              up(D, 'tonton');
              D.A('tonton').pos.set(D.X + 0.3, 0, 1.3);
              D.face('tonton', -0.9);
              D.look('tonton', 'teacher');
              await say({ shot: D.group(['teacher', 'you', 'tonton'], { pad: 0.7, h: 1.75, y: 0.9 }), act: 'nod' });
            },
            async (D, say) => {
              const W = D.s.W;
              W.doorT = 1;
              D.sfx('door');
              D.off('isay');
              D.A('migo').root.visible = false;
              D.s.light.a = null;
              D.on({
                teacher: [-0.72, -1.9, -1.4, { open: false }],
                you: [-0.16, -1.96, -1.4, { open: false }],
                tonton: [0.36, -1.92, -1.4, { open: false }],
              });
              W.chairs[2].visible = W.chairs[3].visible = false;
              D.give('flashlight', 'teacher', { hand: 'R', x: -0.14, y: 0.92, z: 0.26 });
              D.torch('flashlight', [-2.5, 0.5, -2.3]);
              D.glow('b', { on: 'teacher', c: '#ffe2a8', i: 2.4, d: 5 });
              D.cam(D.free([-0.75, 1.35, 1.9], [-1.05, 1.0, -2.0], 43));
              D.to('teacher', -1.92, -1.98, { v: 0.8 });
              D.to('you', -1.36, -1.98, { v: 0.8 });
              D.to('tonton', -0.84, -1.94, { v: 0.8 });
              const p = say({ shot: null });
              await D.wait(2.4);
              D.s.light = {};
              D.s.hide('flashlight');
              W.doorT = 0;
              W.kids('night');
              camp(D, { ...NIGHT, teacher: [-1.1, 1.02, 0.6, { mood: 'happy' }] });
              torch(D, 0.44, 0.03, 1.3, 5.0);
              mood(D, 'happy', 'you', 'migo', 'tonton', 'isay');
              D.look('you', 'teacher');
              D.cam(D.free([0.2, 1.35, 7.0], [0.1, 0.76, 1.0], 41));
              await p;
              await D.wait(0.5);
            },
          ],
        },
        {
          like: /myself|alone|mag isa|magisa|isa lang|sneak|quick|go out|\brun\b|labas|by my|bilis/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            up(D, 'you');
            D.A('you').pos.set(D.X - 0.1, 0, 1.24);
            D.face('you', -0.5);
            D.look('you', D.V(-2.3, 1.1, -2.4));
            await say({ shot: D.cu('you', { abs: -0.1, w: 1.15 }), act: 'shh' });
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.chairs[2].visible = false;
              D.off('teacher');
              D.on({ you: [-1.55, -1.86, -1.4, { open: false, mood: 'worried' }] });
              D.glow('b', { p: [-0.9, 1.6, -0.4], c: '#ffe2a8', i: 2.6, d: 5 });
              D.cam(DOOR(D));
              D.to('you', -1.98, -1.98, { v: 0.9, face: -2.6, open: false });
              await D.wait(0.6);
              W.doorT = 1;
              D.sfx('door');
              await say({ shot: null });
            },
            async (D, say) => {
              D.s.leaves.kT = D.s.leaves.k = 1;
              D.act('you', 'wobble', { dur: 1.6 });
              D.mood('you', 'afraid');
              await say({ shot: null, c: '#1a74c9', shake: 0.9 });
            },
            async (D, say) => {
              D.sfx('splash2', 0.7);
              D.act('you', 'stumble', { dur: 0.9 });
              const p = say({ shot: D.free([-0.95, 0.95, 1.2], [-1.9, 0.62, -2.0], 42) });
              await D.wait(0.5);
              const Y = D.A('you');
              Y.acts.length = 0;
              Y.pos.set(D.X - 1.72, 0, -1.72);
              Y.yawT = 0.5;
              Y.low(...FLOOR);
              D.sfx('thud', 0.6);
              D.shake(0.6);
              await p;
            },
            async (D, say) => {
              D.s.W.doorT = 0;
              D.s.leaves.kT = 0;
              D.on({ teacher: [0.1, -1.84, -1.4, { mood: 'worried', open: false }] });
              D.sfx('door');
              await D.to('teacher', -0.98, -1.7, { v: 2.0, face: 'you', open: false });
              D.look('you', 'teacher');
              D.mood('you', 'sad');
              D.act('teacher', 'reach', { at: [-1.45, 0.55, -1.6], both: true, dur: 1.4 });
              await D.wait(0.5);
              up(D, 'you');
              await say({ shot: D.group(['you', 'teacher'], { pad: 0.8, h: 1.75, y: 0.88 }), act: 'heart' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Friday, 7:00 AM
    k_field: {
      near: 'tonton',
      set(D) {
        const W = yard(D, 'morning');
        W.mess.visible = W.ramp.visible = true;
        D.music('play');
        D.put('stool', 1.42, STEP, -6.12);
        radioAt(D, 1.42, STEP + 0.3, -6.12, 0.1);
        D.on({
          you: [-0.86, -6.15, 0.15, { y: STEP }],
          tonton: [-0.18, -6.1, -0.1, { y: STEP }],
          isay: [-1.52, -6.05, 0.3, { y: STEP }],
          migo: [0.36, -6.22, -0.2, { y: STEP }],
          teacher: [2.05, -3.0, -0.7],
        });
        steps(D);
        D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
        D.cam(D.on3('radio', { w: 0.95, h: 0.9, up: 0.16, ang: -0.42, dy: 0.06 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(2.8);
          mood(D, 'joy', 'you', 'migo', 'tonton', 'isay');
          D.act('migo', 'cheer');
          D.act('tonton', 'yay');
          D.cam(D.free([-0.55, 1.55, 0.4], [-0.6, 0.95, -6.1], 40));
          await p;
        },
        async (D, say) => {
          await say({
            shot: D.free([-3.3, 2.3, 6.4], [-3.4, 0.4, -1.5], 46, {
              to: [
                [0.8, 2.4, 6.4],
                [0.5, 0.38, -2.2],
              ],
              sec: 5.6,
            }),
          });
        },
        async (D, say) => {
          D.look('you', 'tonton');
          await say({ shot: D.cu('tonton', { abs: -0.05, w: 1.15 }), act: 'point', ao: { at: [0.3, 0.1, -1.4] } });
        },
        async (D, say) => {
          D.look('teacher', 'you');
          for (const c of ['you', 'tonton', 'migo', 'isay']) D.look(c, 'teacher');
          await say({ shot: D.full('teacher', { w: 1.6, h: 1.85, abs: -0.2 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.group(['isay', 'you', 'tonton', 'migo'], { pad: 0.62, h: 1.6, y: 0.84 }), 0.5);
      },
      ways: [
        {
          like: /wait|hintay|antay|stay|check|teacher|titser|finish|safe|dito|here|listen/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.84 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.put('nail', 1.42, 0.02, -2.42, 0.5);
              D.look('teacher', 'you');
              const p = say({
                shot: D.full('teacher', { w: 1.6, h: 1.85, abs: -0.2 }),
                act: 'point',
                ao: { at: [1.42, 0.1, -2.42] },
              });
              await D.wait(2.0);
              D.cam(D.on3('nail', { w: 0.62, h: 0.55, up: 0.7 }), 0.4);
              await p;
            },
            async (D, say) => {
              gate(D, 'you', 'migo');
              D.music('warm');
              D.act('mama', 'wave', { dur: 3 });
              const p = say({ shot: D.cu('you', { abs: 0.2, w: 1.1 }), act: 'open' });
              await D.wait(1.9);
              D.cam(D.group(['mama', 'papa'], { pad: 0.8, h: 1.95, y: 1.02, ang: -0.2 }));
              D.to('mama', 7.02, -3.2, { v: 1.1 });
              D.to('papa', 7.68, -3.4, { v: 1.1 });
              await p;
              await D.wait(0.5);
            },
          ],
        },
        {
          like: /jump|talon|swim|langoy|puddle|play|laro|splash|water|tubig|\brun\b/,
          bond: { tonton: 1, teacher: -1 },
          you: { act: 'cheer', mood: 'joy' },
          cues: [
            async (D, say) => {
              D.on({ you: [-0.5, -3.6, 0.1, { mood: 'joy' }], tonton: [0.55, -3.5, 0.1, { mood: 'joy' }] });
              D.off('teacher');
              D.s.hide('clip');
              D.cam(D.free([0.3, 1.25, 4.4], [0.1, 0.8, -1.6], 42));
              D.to('tonton', 0.74, -1.62, { v: run, face: -0.2 });
              await D.to('you', -0.16, -1.46, { v: run, face: 0.2 });
              for (const c of ['you', 'tonton']) {
                D.act(c, 'hop');
                const p = D.A(c).pos;
                for (const r of [0.3, 0.55, 0.8]) D.s.rings.add(p.x, 0.04, p.z, r);
              }
              await D.wait(0.25);
              await say({ shot: null, c: '#1a74c9' });
              for (const c of ['you', 'tonton']) {
                const p = D.A(c).pos;
                D.s.rings.add(p.x, 0.04, p.z, 0.6);
              }
            },
            async (D, say) => {
              D.put('nail', 0.06, 0.03, -1.22, 0.5);
              D.look('you', D.V(0.06, 0.05, -1.22));
              D.look('tonton', D.V(0.06, 0.05, -1.22));
              D.mood('you', 'surprised');
              D.mood('tonton', 'surprised');
              const p = say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.74 }) });
              await D.wait(1.6);
              D.cam(D.on3('nail', { w: 0.62, h: 0.55, up: 0.75 }), 0.4);
              await p;
            },
            async (D, say) => {
              D.on({ teacher: [2.9, -2.4, -1.0, { mood: 'afraid', open: false }] });
              const w = D.to('teacher', 1.56, -1.36, { v: 2.8, face: 'you', open: 1.2 });
              D.cam(D.free([0.76, 1.42, 5.7], [0.74, 1.0, -1.5], 42), 0.3);
              await D.wait(0.4);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              await say({ shot: null, act: 'open' });
              await w;
            },
            async (D, say) => {
              D.s.hide('nail');
              D.on({
                you: [-0.62, -5.35, 0.15, { mood: 'neutral' }],
                tonton: [0.12, -5.3, -0.15, { mood: 'neutral' }],
                teacher: [-1.36, -5.42, 0.7, { mood: 'tender' }],
              });
              D.off('isay', 'migo');
              D.on({ migo: [0.72, -5.5, -0.2], isay: [-2.0, -5.1, 0.5] });
              D.give('water', 'teacher', { hand: 'R', x: -0.12, y: 0.86, z: 0.3, rx: 1.2 });
              D.act('you', 'wipe');
              D.sfx('splash', 0.6);
              const p = say({ shot: D.group(['teacher', 'you', 'tonton'], { pad: 0.72, h: 1.8, y: 0.92 }) });
              await D.wait(3.0);
              D.s.hide('water');
              gate(D, 'you', 'migo');
              D.music('warm');
              D.act('mama', 'wave', { dur: 3 });
              D.cam(D.group(['mama', 'papa'], { pad: 0.8, h: 1.95, y: 1.02, ang: -0.2 }));
              D.to('mama', 7.02, -3.2, { v: 1.1 });
              D.to('papa', 7.68, -3.4, { v: 1.1 });
              await p;
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = yard(D, 'morning');
    W.mess.visible = W.ramp.visible = true;
    D.music('warm');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried';
    D.on({
      you: [-0.08, 1.62, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [0.36, 1.82, -0.1, { mood: good ? 'joy' : 'worried' }],
      mama: [0.8, 1.2, -0.35, { mood: m }],
      papa: [-0.58, 1.1, 0.25, { mood: m }],
      teacher: [-1.18, 1.36, 0.45, { mood: m }],
    });
    D.on({
      isay: [-2.35, 0.62, 0.5, { mood: good ? 'joy' : 'neutral' }],
      tonton: [1.72, 0.8, -0.4, { mood: good ? 'joy' : 'neutral' }],
    });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['teacher', 'papa', 'you', 'migo', 'mama'], { pad: 0.6, h: 1.95, y: 0.96 }));
    if (good) cheerNow(D, ['migo', 'mama', 'papa', 'teacher']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['teacher', 'papa', 'you', 'migo', 'mama'], { pad: 0.6, h: 1.95, y: 0.96 }), 0.8);
    await D.wait(1.2);
  },
};
