// How Smoke at School is acted out. Every line of stories/story-fire-school.js has a place here, in order.
// Distances are in meters from the middle of each set. Nobody is ever shown hurt or on fire; the last scene is practice on a mat.
// Isay stays in her wheelchair and rolls by herself.
import { brisk, drive, cheerNow, toYou, S, PI } from './acts.js';
import { fieldFire, roomFire, floorAt } from './sets-more.js';
const L = -PI / 2 + 0.22,
  SIT = ['sit', { h: 0.37 }],
  CRAWL = ['crawl', {}],
  FLAT = ['crawl', { flat: true }];
const up = (D, ...l) => {
  for (const c of l) D.A(c).low(null);
};
const mood = (D, m, ...l) => {
  for (const c of l) D.mood(c, m);
};
// the hallway is one step up from the field, and the ramp joins them
const steps = (D) => {
  D.s.free.step = () => {
    for (const c of D.s.cast) if (c.H && !c.fly) c.pos.y = floorAt(c.pos.x - D.X, c.pos.z);
  };
  D.s.free.step();
};
const outside = (D, s, sky = 'sunny') => {
  const W = D.s.place('field'),
    q = fieldFire(W);
  D.sky(sky);
  q.boxAt(s?.flags.clear ? 'aside' : 'ramp');
  return q;
};
const inside = (D, light = 'day') => {
  const W = D.s.place('classroom');
  roomFire(W);
  D.sky('sunny', 0, light);
  return W;
};
const ringing = (D, v = 0.4) => {
  let t = 1.6;
  D.s.free.bell = (dt) => {
    t -= dt;
    if (t < 0) {
      t = 2.6;
      D.sfx('firebell', v);
    }
  };
};
const burning = (q, k = 1) => {
  q.fire(k, true);
  q.thick.set(k, true);
  q.thin.set(0.7 * k, true);
  q.plume.set(0.85 * k, true);
};
// carry a box: the arms hold it, and it goes where the person goes
const lift = (D, who, i) => {
  const c = D.A(who),
    b = D.s.W.q.boxes[i],
    u = b.userData,
    y = c.H.shY - c.H.al * 1.1;
  c.holdR = { tag: 'box', x: -u.w * 0.42, y, z: 0.3 };
  c.holdL = { tag: 'box', x: u.w * 0.42, y, z: 0.3 };
  D.s.free['box' + i] = () => {
    b.position.set(c.pos.x - D.X + S(c.yaw) * 0.36, c.pos.y + y - u.h * 0.45, c.pos.z + Math.cos(c.yaw) * 0.36);
    b.rotation.y = c.yaw;
  };
};
const drop = (D, who, i) => {
  const c = D.A(who);
  c.holdR = c.holdL = null;
  delete D.s.free['box' + i];
};
const RAMPVIEW = (D, o) => D.free([-0.85, 1.62, -0.6], [-1.55, 0.72, -5.2], 42, o);
// a fire truck on the field
const lights = (D) => {
  let k = 0;
  D.s.free.lights = (dt) => {
    k += dt;
    const t = D.s.thing('ftruck');
    D.glow('b', {
      p: [t.position.x - D.X - 1.8, 2.3, t.position.z + 0.9],
      c: S(k * 9) > 0 ? '#ff5a3a' : '#5a9cff',
      i: 4,
      d: 8,
    });
  };
};
const truck = (D, x, on = true) => {
  const t = D.put('ftruck', x, 0, -3.35);
  t.userData.on = on;
  if (on) lights(D);
  return t;
};
const CLASS = { you: [3.02, 1.1, 0.2], isay: [3.72, 0.92, -0.05], teacher: [4.52, 0.56, -0.35] },
  COUNT = { pad: 0.72, h: 1.85, y: 0.92 };
const clipOf = (D) => D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
// stop, drop, cover the face and roll. x0 and x1 are places on the mat; the head points away from the audience, so that the whole body is seen.
const rollOver = async (D, id, x0, x1, z, n = 2, sec = 3.0) => {
  const c = D.A(id),
    t = c.H.tl,
    k = c.H.al + c.H.fl < c.H.hr * 1.6;
  c.release();
  c.path = null;
  c.fly = true;
  c.yaw = c.yawT = PI;
  c.pos.set(D.X + x0, 0.055, z);
  c.low(...FLAT);
  D.look(id, null);
  c.holdR = { tag: 'face', x: -0.115, y: k ? 0.17 : 0.2, z: t * (k ? 1.8 : 1.62) };
  c.holdL = { tag: 'face', x: 0.115, y: k ? 0.17 : 0.2, z: t * (k ? 1.8 : 1.62) };
  await D.wait(0.85);
  D.sfx('cloth', 0.7);
  await D.each(sec, (u) => {
    const e = u * u * (3 - 2 * u);
    if (c.turned) {
      c.pos.sub(c.turned);
      c.turned = null;
    }
    c.roll = -(n * PI * 2 * e || 1e-4);
    c.pos.x = D.X + x0 + (x1 - x0) * e;
    c.pos.y = 0.055;
  });
  if (c.turned) {
    c.pos.sub(c.turned);
    c.turned = null;
  }
  c.roll = 0;
  c.pos.y = 0;
  c.fly = false;
  c.holdR = c.holdL = null;
};
const MAT = (D) => D.free([0.25, 3.7, 6.1], [0.25, 0.16, 1.55], 36);
const FRIDAY = {
  firefighter: [1.62, -0.1, -0.35],
  you: [-0.42, 0.1, 0.25],
  tonton: [0.42, 0.02, -0.05],
  isay: [-1.12, 0.02, 0.35],
  teacher: [2.42, -0.45, -0.45],
};

export default {
  cover(D) {
    const q = outside(D, null);
    q.boxAt('none');
    burning(q, 1);
    D.s.W.pole.visible = D.s.W.flag.visible = false;
    D.on({
      you: [-5.86, -1.55, 0.1, { mood: 'sure' }],
      tonton: [-6.5, -1.75, 0.3, { mood: 'worried' }],
      isay: [-5.22, -1.62, -0.15, { mood: 'worried' }],
      teacher: [-4.62, -2.15, -0.35, { mood: 'worried' }],
    });
    D.look('you', 'cam');
    const f = D.V(-8.2, 2.4, -6.4);
    for (const c of ['tonton', 'isay', 'teacher']) D.look(c, f);
    D.cam(D.wide(-5.72, -1.6, { w: 2.65, h: 1.75, y: 0.86, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Wednesday, 8:00 AM
    f_ramp: {
      near: 'isay',
      set(D) {
        const q = outside(D, null);
        D.music('play');
        q.boxAt('ramp');
        steps(D);
        D.on({ tonton: [-0.86, -4.02, -0.55], isay: [-2.42, -3.92, 0.45], you: [-0.36, -3.7, -0.55] });
        D.look('you', D.V(-1.5, 0.3, -5));
        D.look('isay', D.V(-1.5, 0.3, -5));
        D.look('tonton', D.V(-1.5, 0.3, -5));
        D.cam(
          D.free([-1.0, 2.9, 4.6], [-1.5, 1.25, -5.6], 42, {
            to: [
              [-1.35, 2.05, 2.6],
              [-1.5, 0.72, -4.7],
            ],
            sec: 5.5,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.look('tonton', 'you');
          D.mood('tonton', 'joy');
          const p = say({ shot: D.free([-1.45, 1.35, 0.9], [-1.55, 0.72, -4.2], 38), act: 'yay' });
          D.to('tonton', -1.52, -3.72, { v: 1.3, face: 3.1, open: false });
          await D.wait(1.5);
          const c = D.A('tonton');
          c.path = null;
          c.fly = true;
          c.pos.set(D.X - 1.52, 0, -3.72);
          D.sfx('whoosh');
          await D.each(0.8, (u) => {
            c.pos.z = -3.72 - 2.1 * u;
            c.pos.y = 0.08 * u + 2.9 * u * (1 - u);
          });
          D.sfx('tap');
          c.fly = false;
          D.face('tonton', 0.05, false);
          D.act('tonton', 'cheer');
          await p;
        },
        async (D, say) => {
          D.look('isay', 'you');
          D.look('you', 'isay');
          await say({ shot: D.cu('isay', { abs: 0.18, w: 1.2, h: 0.95 }), act: 'shrug' });
        },
      ],
      hold(D) {
        D.look('isay', 'you');
        D.look('you', 'isay');
        D.cam(D.free([-1.42, 1.75, 2.6], [-1.42, 0.74, -4.4], 41), 0.6);
      },
      ways: [
        {
          like: /move|clear|lipat|alis|tulong|help|box|kahon|carry|buhat|clean|away|ayos|\boff\b/,
          bond: { isay: 2 },
          you: async (D, say) => {
            D.look('you', 'isay');
            await say({ shot: D.cu('you', { abs: -0.1, w: 1.15 }), act: 'point', ao: { at: [-1.5, 0.4, -4.9] } });
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              D.off('isay');
              D.on({
                you: [-1.62, -4.12, -1.35, { mood: 'happy', open: false }],
                tonton: [-0.86, -4.22, -1.35, { mood: 'happy', open: false }],
                teacher: [-1.36, -4.72, -1.35, { mood: 'happy', open: false }],
              });
              lift(D, 'you', 3);
              lift(D, 'tonton', 4);
              lift(D, 'teacher', 2);
              q.boxes[0].visible = q.boxes[1].visible = false;
              D.to('you', -3.46, -3.72, { v: 0.85, face: 0.5 });
              D.to('tonton', -2.72, -3.86, { v: 0.85, face: -0.3 });
              D.to('teacher', -3.02, -4.42, { v: 0.8, face: 0.1 });
              const p = say({
                shot: D.free([-2.05, 1.7, 1.0], [-2.05, 0.82, -4.2], 41, {
                  to: [
                    [-2.7, 1.6, 0.9],
                    [-2.85, 0.8, -4.1],
                  ],
                  sec: 3,
                }),
              });
              await p;
              for (const [c, i] of [
                ['you', 3],
                ['tonton', 4],
                ['teacher', 2],
              ])
                drop(D, c, i);
              q.boxAt('aside');
              D.sfx('tap');
            },
            async (D, say) => {
              D.s.W.q.boxAt('aside');
              D.on({
                isay: [-1.55, -6.2, 0, { mood: 'joy' }],
                you: [-0.62, -4.05, -0.55, { mood: 'proud' }],
                tonton: [-2.62, -3.95, 0.45, { mood: 'happy' }],
              });
              D.off('teacher');
              D.look('you', 'isay');
              D.look('tonton', 'isay');
              D.to('isay', -1.55, -3.95, { v: 1.1, face: 0.25 });
              D.sfx('whoosh', 0.5);
              await D.wait(0.5);
              await say({ shot: D.free([-1.45, 1.35, 0.8], [-1.55, 0.72, -4.6], 40), act: 'wave' });
            },
          ],
        },
        {
          like: /jump|talon|talun|lundag|leave|iwan|hop|skip|over|race|tara|\bmy turn\b/,
          bond: { tonton: 1, isay: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.free([-1.3, 1.4, 0.9], [-1.35, 0.76, -4.3], 40), act: 'yay' });
            await D.wait(0.9);
            const c = D.A('you');
            c.fly = true;
            const x = c.pos.x,
              z = c.pos.z;
            D.face('you', -2.4, false);
            D.A('tonton').pos.set(D.X - 2.35, 0.08, -6.35);
            D.sfx('whoosh');
            await D.each(0.75, (u) => {
              c.pos.x = x + (D.X - 1.45 - x) * u;
              c.pos.z = z + (-5.75 - z) * u;
              c.pos.y = 0.08 * u + 2.9 * u * (1 - u);
            });
            c.fly = false;
            D.sfx('tap');
            D.face('you', 0.05, false);
            await p;
          },
          cues: [
            async (D, say) => {
              D.look('isay', 'you');
              D.look('you', 'isay');
              D.look('tonton', 'isay');
              await say({ shot: D.cu('isay', { abs: 0.18, w: 1.2, h: 0.95 }), act: 'open' });
            },
            async (D, say) => {
              D.off('isay');
              D.on({ teacher: [-0.05, -6.5, -1.0, { mood: 'worried', open: false }] });
              D.to('teacher', -0.62, -6.46, { v: 1.4, face: -0.75 });
              D.look('teacher', 'you');
              mood(D, 'surprised', 'you', 'tonton');
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.face('you', 0.6);
              await say({ shot: D.free([-1.25, 1.95, -0.9], [-1.28, 1.02, -6.1], 43), act: 'open' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:10 AM, in the hallway
    f_smell: {
      tone: 'tense',
      near: 'isay',
      set(D, s) {
        const q = outside(D, s);
        D.music('hush');
        steps(D);
        q.seep.set(0.35, true);
        D.on({ you: [-5.55, -6.42, -1.45, { open: false }], isay: [-5.05, -6.72, -1.45, { open: false }] });
        D.to('you', -7.1, -6.42, { v: 0.75 });
        D.to('isay', -6.62, -6.7, { v: 0.75 });
        D.cam(D.free([-9.3, 1.3, -6.2], [-6.4, 0.86, -6.55], 45));
      },
      cues: [
        async (D, say) => {
          D.A('you').pos.x = D.X - 5.75;
          D.A('isay').pos.x = D.X - 5.25;
          D.to('you', -7.25, -6.38, { v: 0.62, face: -1.3, open: false });
          D.to('isay', -6.76, -6.7, { v: 0.62, face: -1.3, open: false });
          const p = say({ shot: null });
          await D.wait(2.6);
          mood(D, 'worried', 'you', 'isay');
          D.act('you', 'wipe');
          D.look('you', D.V(-8.8, 0.8, -7.0));
          D.look('isay', D.V(-8.8, 0.8, -7.0));
          await p;
        },
        async (D, say) => {
          const q = D.s.W.q;
          q.seep.set(1);
          mood(D, 'surprised', 'you', 'isay');
          await say({
            shot: D.free([-7.55, 1.05, -5.05], [-8.72, 0.62, -7.1], 45, {
              to: [
                [-7.9, 0.95, -5.45],
                [-8.78, 0.46, -7.1],
              ],
              sec: 4,
            }),
          });
        },
        async (D, say) => {
          const q = D.s.W.q;
          q.seep.set(1, true);
          D.look('isay', 'you');
          D.look('you', 'isay');
          D.face('you', -0.5);
          D.face('isay', -0.7);
          await say({ shot: D.free([-7.35, 1.55, -3.3], [-7.02, 0.98, -6.5], 40), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', D.V(-8.8, 0.7, -7.0));
        D.cam(D.free([-7.72, 1.66, -1.9], [-7.86, 0.9, -6.7], 46), 0.6);
      },
      ways: [
        {
          sure: /\b(tell|sabihin|report|closed|don.?t open|wag buksan|huwag buksan)\b|(?<!\b(?:huwag|wag|don't|dont|hindi) )\b(close|shut|isara|sarhan|isarado)\b/,
          like: /tell|teacher|titser|ma'am|maam|joy|sabihin|closed|sarado|grown|report|help|tulong|call|tawag/,
          bond: { teacher: 1, isay: 1 },
          you: async (D, say) => {
            D.look('you', 'isay');
            await say({ shot: D.free([-7.35, 1.55, -3.3], [-7.05, 0.98, -6.5], 39), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              q.cd.t = 1;
              D.on({
                teacher: [-5.02, -6.55, -1.0, { mood: 'surprised' }],
                you: [-6.35, -6.3, 1.3, { mood: 'worried', open: false }],
                isay: [-6.95, -6.55, 1.3, { mood: 'worried', open: false }],
              });
              D.to('you', -5.72, -6.32, { v: 1.8, face: 1.0 });
              D.to('isay', -6.3, -6.52, { v: 1.8, face: 1.0 });
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('isay', 'teacher');
              await D.wait(0.5);
              await say({ shot: D.free([-5.38, 1.72, -2.1], [-5.4, 1.06, -6.4], 42), act: 'heart' });
              D.to('teacher', -4.0, -6.5, { v: 2.8 });
              await D.wait(0.8);
            },
          ],
        },
        {
          like: /open|buksan|look|tingin|silip|\bsee\b|check|inside|peek|loob/,
          bond: { isay: -1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.free([-7.85, 1.64, -2.2], [-8.12, 0.9, -6.7], 45), act: null });
            await D.wait(0.4);
            D.to('you', -8.42, -6.5, { v: 1.3, face: -2.4, open: false });
            await p;
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q,
                Y = D.A('you');
              Y.pos.set(D.X - 8.36, 0.08, -6.52);
              D.face('you', -2.5, false);
              D.act('you', 'reach', { at: [-8.55, 0.85, -7.02], dur: 1.0 });
              const p = say({ shot: D.free([-7.1, 1.42, -3.7], [-8.42, 0.92, -6.8], 42) });
              await D.wait(0.7);
              q.sd.t = 0.72;
              D.sfx('creak');
              await D.wait(0.45);
              q.burst.set(1, true);
              q.seep.set(0);
              D.sfx('whoosh2');
              D.shake(0.5);
              D.mood('you', 'afraid');
              D.act('you', 'stumble', { dur: 2.2 });
              D.to('you', -7.72, -5.98, { v: 1.8, face: 0.3 });
              await p;
            },
            async (D, say) => {
              D.act('you', 'cough', { dur: 2.8 });
              await say({ shot: D.free([-7.15, 1.35, -3.1], [-7.78, 0.84, -6.1], 40), c: '#5b6f94' });
            },
            async (D, say) => {
              D.on({ teacher: [-5.2, -6.45, -1.4, { mood: 'afraid', open: false }] });
              D.to('teacher', -7.02, -6.35, { v: 2.8, face: -1.2, open: false });
              D.A('isay').pos.set(D.X - 6.15, 0.08, -6.7);
              D.look('you', 'teacher');
              await D.wait(0.4);
              await say({ shot: D.free([-6.95, 1.62, -2.6], [-7.35, 1.05, -6.3], 42), act: 'open' });
            },
            async (D, say) => {
              const q = D.s.W.q,
                T = D.A('teacher');
              T.pos.set(D.X - 7.98, 0.08, -6.55);
              D.face('teacher', -2.3, false);
              D.look('teacher', D.V(-8.8, 0.9, -7.1));
              D.A('you').pos.set(D.X - 6.75, 0.08, -6.25);
              D.A('you').path = null;
              D.face('you', -0.6);
              D.act('teacher', 'reach', { at: [-8.4, 0.95, -6.85], dur: 1.1 });
              const p = say({ shot: D.free([-7.8, 1.58, -2.7], [-8.3, 0.98, -6.8], 43) });
              await D.wait(0.7);
              q.sd.t = 0;
              D.sfx('slam');
              q.burst.set(0);
              q.seep.set(0.8);
              await D.wait(1.0);
              D.look('teacher', D.V(-4, 1, -6.4));
              D.to('teacher', -4.6, -6.45, { v: 3.0 });
              D.cam(D.free([-6.4, 1.62, -2.6], [-6.3, 1.0, -6.4], 42), 0.8);
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:12 AM, in the classroom
    f_bell: {
      near: 'tonton',
      set(D) {
        const W = inside(D);
        D.music('hush');
        W.kids('chair');
        D.on({
          tonton: [1.7, 0.42, L, { low: SIT }],
          isay: [-1.1, 0.62, 0.35],
          you: [-0.62, 1.22, 0.15],
          teacher: [-1.66, -0.72, 0.55, { mood: 'worried' }],
        });
        D.put('drawing', 1.02, 0.672, 0.46, 0, -PI / 2, 0.12);
        D.put('crayons', 1.3, 0.668, 0.42, 0.4);
        D.act('tonton', 'reach', { at: [1.06, 0.7, 0.46], hold: true, lean: 0.22 });
        D.look('tonton', D.V(1.02, 0.67, 0.46));
        D.cam(D.free([-1.55, 1.95, 0.9], [-2.28, 2.24, -2.5], 38));
      },
      cues: [
        async (D, say) => {
          D.s.W.q.ring = true;
          ringing(D);
          mood(D, 'surprised', 'you', 'isay');
          await say({ shot: null, c: '#e23d28', y: 0.62 });
        },
        async (D, say) => {
          D.music('tense');
          const b = D.V(-2.4, 2.36, -2.5);
          for (const c of ['you', 'isay', 'teacher']) D.look(c, b);
          await say({
            shot: D.free([0.25, 1.7, 7.6], [0.1, 1.1, -0.6], 42, {
              to: [
                [0.1, 1.5, 6.4],
                [0.05, 0.98, -0.4],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          D.A('tonton').release();
          D.look('tonton', 'you');
          await say({ shot: D.free([1.15, 1.28, 2.9], [1.42, 0.92, 0.4], 36), act: 'shrug' });
        },
        async (D, say) => {
          D.eyes('teacher');
          D.s.W.doorT = 1;
          D.sfx('door');
          await say({
            shot: D.full('teacher', { w: 1.6, h: 1.9, abs: 0.1 }),
            act: 'point',
            ao: { at: [-2.3, 1.0, -2.4] },
          });
        },
      ],
      hold(D) {
        const y = D.A('you');
        if (y.pos.x < D.X + 0.3) y.pos.set(D.X + 0.62, 0, 1.06);
        D.face('you', 0.5);
        up(D, 'tonton');
        D.A('tonton').pos.set(D.X + 1.24, 0, 1.12);
        D.face('tonton', -0.4);
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.two('you', 'tonton', { pad: 0.86, h: 1.55, y: 0.78, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /line|pila|leave|iwan|walk|lakad|\bnow\b|teacher|titser|door|pinto|follow|sunod|go out|labas/,
          bond: { teacher: 1, tonton: 1 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                q = W.q;
              W.kids(null);
              q.line.start({ at: 5.4, v: 0.5, gap: 0.7 });
              D.A('teacher').pos.set(D.X - 1.52, 0, -1.1);
              D.face('teacher', 0.6);
              D.on({
                isay: [-0.35, -1.36, -1.35, { open: false }],
                you: [0.62, -0.42, -1.3, { open: false }],
                tonton: [1.24, -0.46, -1.3, { open: false }],
              });
              D.to('isay', -0.95, -1.38, { v: 0.4 });
              D.to('you', -0.12, -0.62, { v: 0.5, face: -1.2, open: false });
              D.to('tonton', 0.52, -0.58, { v: 0.5, face: -1.2, open: false });
              for (const c of ['you', 'tonton', 'isay']) D.look(c, 'teacher');
              D.look('teacher', 'you');
              await say({ shot: D.free([-0.55, 1.55, 4.6], [-0.7, 0.98, -1.2], 42), act: 'talkR' });
            },
          ],
        },
        {
          like: /pack|bag|drawing|drowing|gamit|things|wait|finish|kunin|save|tapos/,
          bond: { teacher: -1, tonton: 1 },
          you: async (D, say) => {
            D.to('you', 0.7, 1.24, { v: brisk, face: 0.2 });
            D.A('tonton').go(D.X + 1.34, 1.1, 1);
            const p = say({ shot: null, act: null });
            await D.wait(0.8);
            D.put('sbag', 0.74, 0, 1.56, 0.2);
            D.act('you', 'pick', { dur: 1.4 });
            await D.wait(0.5);
            D.give('sbag', 'you', { both: true, gap: 0.14, off: [0, -0.16, 0.08] });
            D.sfx('zip');
            D.give('drawing', 'tonton', { hand: 'L', x: 0.18, y: 0.72, z: 0.24, rx: -0.3 });
            await p;
          },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                q = W.q;
              W.kids(null);
              q.line.start({ at: 0.6, v: 0.62, gap: 0.62 });
              q.haze.set(0.7);
              D.A('teacher').pos.set(D.X - 1.35, 0, -1.1);
              D.on({ isay: [-1.75, -1.52, -2.2, { open: false }] });
              D.to('isay', -2.3, -2.4, { v: 0.6 });
              const p = say({ shot: D.free([0.1, 1.75, 5.4], [-0.55, 1.0, -1.3], 42) });
              await D.wait(2.4);
              D.look('you', D.V(0.8, 1.6, -2.6));
              D.look('tonton', D.V(0.8, 1.6, -2.6));
              mood(D, 'worried', 'you', 'tonton');
              D.cam(D.free([0.55, 1.55, 3.6], [0.85, 1.35, -1.6], 44), 0.8);
              await p;
            },
            async (D, say) => {
              D.A('teacher').pos.set(D.X - 0.9, 0, 0.55);
              D.to('teacher', 0.1, 1.22, { v: 2.6, face: 'you' });
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.mood('you', 'surprised');
              await D.wait(0.3);
              await say({ shot: D.group(['teacher', 'you', 'tonton'], { pad: 0.7, h: 1.8, y: 0.92 }), act: 'open' });
              D.s.drop('sbag');
              D.toss('sbag', [1.0, 0, 1.6], 0.3, { arc: 0.02 });
              D.sfx('tap');
              await D.wait(0.5);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:13 AM
    f_last: {
      tone: 'tense',
      near: 'teacher',
      set(D) {
        const W = inside(D, 'grey');
        D.music('tense');
        W.doorT = W.doorK = 1;
        W.q.ring = true;
        ringing(D, 0.25);
        W.q.haze.set(0.25, true);
        W.q.line.start({ at: 2.6, v: 0.5, gap: 0.66 });
        D.on({ tonton: [-1.25, -1.62, -1.6, { open: false }], you: [-0.3, -1.2, -1.3, { open: false }] });
        D.to('tonton', -2.3, -2.3, { v: 0.5 });
        D.to('you', -0.72, -1.22, { v: 0.4, face: -0.4 });
        D.cam(
          D.free([0.35, 1.7, 5.6], [-0.75, 1.0, -1.4], 43, {
            to: [
              [-0.1, 1.55, 4.5],
              [-0.95, 0.96, -1.5],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(1.6);
          D.to('tonton', -2.36, -3.1, { v: 0.7 });
          await p;
          D.off('tonton');
        },
        async (D, say) => {
          D.s.W.q.haze.set(1);
          D.look('you', D.V(0.6, 1.6, -2.6));
          D.mood('you', 'worried');
          D.face('you', 0.6);
          await say({
            shot: D.free([-0.55, 1.5, 2.0], [0.3, 1.55, -2.5], 46, {
              to: [
                [-0.35, 1.5, 1.4],
                [0.55, 1.58, -2.5],
              ],
              sec: 4,
            }),
          });
        },
        async (D, say) => {
          D.off('tonton');
          D.face('you', -0.5);
          D.look('you', D.V(-2.3, 1.0, -2.2));
          const p = say({ shot: D.cu('you', { abs: -0.1, w: 1.1 }), act: 'think' });
          await D.wait(1.8);
          D.cam(D.free([-0.45, 1.35, 1.6], [-1.72, 1.0, -2.2], 44), 0.8);
          await p;
          await D.wait(0.4);
        },
      ],
      hold(D) {
        D.off('tonton');
        D.look('you', D.V(-2.3, 1.0, -2.2));
        D.cam(D.free([-0.55, 1.38, 2.0], [-1.45, 0.92, -1.9], 45), 0.5);
      },
      ways: [
        {
          sure: /(?<!\b(?:huwag|wag|don't|dont|do not|not|hindi) (?:na |munang |itong |mo )?)\b(close|shut|isara|sarado|sarhan)\b/,
          like: /close|shut|sara|isara|slow the smoke/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.to('you', -2.36, -2.42, { v: 1.3, face: 0.3 });
            await say({ shot: D.free([-0.75, 1.35, 1.7], [-2.02, 0.98, -2.3], 43), act: 'nod' });
            D.A('you').go(D.X - 2.36, -2.95, 1.2);
            await D.wait(0.55);
            D.face('you', 0.1);
            D.s.W.doorT = 0;
            D.sfx('door');
            await D.wait(1.0);
          },
          cues: [
            async (D, say, s) => {
              D.jump('field', 'sunny', null, {});
              const q = outside(D, s);
              steps(D);
              q.thin.set(0.4, true);
              q.thick.set(0.7, true);
              D.on({
                teacher: [-4.55, -6.5, -1.0, { mood: 'happy' }],
                you: [-5.18, -6.3, 0.95, { mood: 'proud' }],
                tonton: [-3.92, -6.62, -0.9, { mood: 'happy' }],
              });
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'you');
              await say({ shot: D.free([-4.84, 1.7, -1.9], [-4.86, 1.06, -6.4], 42), act: 'clap' });
            },
          ],
        },
        {
          sure: /(?<!don't |dont |not |never )\b(leave it open|keep it open)\b|(?<!\b(?:huwag|wag|hindi) )\biwan\w*(?: (?:na|lang|itong|ito|ang|pinto|pintong))* (?:na)?(?:ka)?bukas|\b(?:huwag|wag) (?:na |munang |itong |mo )?(?:isara|sarhan)\b/,
          like: /leave|iwan|run|takbo|follow|sunod|open|bukas|catch up|hurry|bilis|habol|habul/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.free([-0.55, 1.38, 2.0], [-1.75, 0.95, -2.0], 44), act: null });
            await D.wait(0.2);
            D.to('you', -2.36, -3.2, { v: 2.6 });
            await p;
            D.off('you');
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              D.off('you');
              q.puff.set(1, true);
              D.sfx('whoosh2');
              await say({
                shot: D.free([-0.55, 1.55, 3.2], [-1.75, 1.2, -2.2], 45, {
                  to: [
                    [-0.2, 1.6, 4.2],
                    [-1.35, 1.15, -1.8],
                  ],
                  sec: 4,
                }),
              });
            },
            async (D, say, s) => {
              D.jump('field', 'sunny', null, {});
              const q = outside(D, s);
              steps(D);
              q.cd.k = q.cd.t = 1;
              q.thin.set(0.7, true);
              q.thick.set(0.8, true);
              D.on({
                teacher: [-4.55, -6.5, -1.0, { mood: 'worried' }],
                you: [-5.18, -6.3, 0.95, { mood: 'worried' }],
                tonton: [-3.92, -6.62, -0.9, { mood: 'worried' }],
              });
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'you');
              await say({ shot: D.free([-4.84, 1.7, -1.9], [-4.86, 1.06, -6.4], 42), act: 'open' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:14 AM, two ways out
    f_way: {
      tone: 'tense',
      near: 'tonton',
      set(D, s) {
        const q = outside(D, s);
        D.music('tense');
        steps(D);
        burning(q);
        ringing(D, 0.2);
        q.people('hall');
        D.on({
          you: [-5.3, -6.32, -1.2, { mood: 'worried', open: false }],
          tonton: [-5.92, -6.52, -1.3, { mood: 'worried', open: false }],
        });
        D.look('you', D.V(-8, 1.1, -6.5));
        D.look('tonton', D.V(-8, 1.1, -6.5));
        D.cam(
          D.free([-5.9, 2.5, 4.6], [-6.35, 1.75, -6.5], 47, {
            to: [
              [-6.1, 2.0, 1.4],
              [-6.45, 1.3, -6.5],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say, s) => {
          const q = D.s.W.q;
          if (s.flags.clear) {
            D.on({ isay: [-1.55, -6.35, 0, { mood: 'sure' }] });
            D.to('isay', -1.55, -3.3, { v: 0.95, face: 0.3 });
            await say({ shot: RAMPVIEW(D) });
          } else {
            D.on({ isay: [-1.05, -6.62, -0.2, { mood: 'worried' }], teacher: [-1.62, -6.1, 0, { mood: 'worried' }] });
            q.boxes[2].visible = q.boxes[0].visible = q.boxes[1].visible = true;
            D.act('teacher', 'reach', {
              at: [-1.74, 0.5, -5.35],
              both: true,
              at2: D.V(-1.36, 0.5, -5.35),
              hold: true,
              lean: 0.5,
            });
            const p = say({ shot: RAMPVIEW(D) });
            await D.wait(2.1);
            D.sfx('clank');
            const B = q.boxes.map((b) => b.position.clone());
            D.A('teacher').go(D.X - 1.6, -5.35, 0.7);
            await D.each(1.6, (u) =>
              q.boxes.forEach((b, i) => {
                const e = 1 - (1 - u) * (1 - u),
                  out = i % 2 ? 1.25 : -1.15;
                b.position.set(B[i].x + out * e, Math.max(0, B[i].y * (1 - e)), B[i].z + 0.75 * e);
                b.rotation.y += 0.02;
              }),
            );
            D.A('teacher').release();
            D.A('teacher').go(D.X - 2.35, -4.3, 1.5);
            await D.wait(0.5);
            D.to('isay', -1.55, -5.95, { v: 1.0 });
            await p;
          }
        },
        async (D, say) => {
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          D.face('tonton', -0.4);
          D.face('you', -0.7);
          await say({
            shot: D.free([-5.6, 1.62, -2.9], [-5.72, 1.02, -6.45], 40),
            act: 'point',
            ao: { at: [-8.5, 1.0, -6.5] },
          });
        },
      ],
      hold(D) {
        D.look('you', D.V(-8, 1.1, -6.5));
        D.cam(D.free([-5.4, 1.7, -1.7], [-5.58, 1.02, -6.45], 45), 0.5);
      },
      ways: [
        {
          sure: /\b(ramp|rampa|other way|ibang daan|turn around)\b/,
          like: /ramp|other|turn|ikot|iba|kabila|around|right side|teacher|titser|follow|not through|crawl|gapang|low/,
          bond: { isay: 1, tonton: 1 },
          you: async (D, say) => {
            D.look('you', 'tonton');
            await say({
              shot: D.free([-5.6, 1.62, -2.9], [-5.62, 1.02, -6.4], 40),
              act: 'point',
              ao: { at: [-1.6, 0.9, -5.6] },
            });
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              D.music('soft');
              q.people(null);
              q.boxAt(D.run.flags.clear ? 'aside' : 'none');
              D.off('teacher', 'isay');
              q.out.start({ at: 5.6, v: 0.85, gap: 0.8, floor: true });
              D.on({
                you: [-3.65, -6.45, 1.5, { mood: 'worried', open: false }],
                tonton: [-4.35, -6.52, 1.5, { mood: 'worried', open: false }],
              });
              const go = async (c, w) => {
                await D.wait(w);
                await D.to(c, -1.62, -6.38, { v: 1.0 });
                await D.to(c, -1.55, -4.75, { v: 0.9 });
                D.to(c, -0.9, -2.9, { v: 1.1 });
              };
              D.mute(go('you', 0));
              D.mute(go('tonton', 0.2));
              await say({ shot: D.free([-0.75, 1.95, 0.8], [-1.75, 0.8, -5.6], 44) });
              await D.wait(1.6);
            },
            async (D, say) => {
              D.s.W.q.out.o.visible = false;
              D.s.W.people('class');
              D.on({
                isay: [0.52, 0.62, -0.3, { mood: 'joy' }],
                you: [-0.95, -0.55, 0.9, { mood: 'happy' }],
                tonton: [-1.62, -0.75, 0.9, { mood: 'happy' }],
              });
              D.to('you', -0.18, 0.52, { v: 1.3, face: 0.6 });
              D.to('tonton', -0.82, 0.38, { v: 1.3, face: 0.6 });
              D.look('you', 'isay');
              D.look('tonton', 'isay');
              D.look('isay', 'you');
              await say({ shot: D.free([-0.15, 1.35, 6.2], [-0.12, 0.92, 0.2], 38), act: 'wave' });
            },
          ],
        },
        {
          like: /run|takbo|through|smoke|usok|breath|hininga|fast|bilis|usual|left/,
          bond: { tonton: 1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.free([-5.4, 1.7, -1.7], [-5.58, 1.02, -6.45], 45), act: null });
            await D.wait(0.9);
            D.cam(D.free([-6.55, 1.7, -1.7], [-6.8, 1.02, -6.45], 45), 0.8);
            D.to('you', -7.35, -6.4, { v: 2.2 });
            D.to('tonton', -7.0, -6.68, { v: 2.0 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.A('you').pos.x = D.X - 7.05;
              D.A('tonton').pos.x = D.X - 6.62;
              for (const c of ['you', 'tonton']) {
                const a = D.A(c);
                a.path = null;
                D.act(c, 'cough', { dur: 3.4 });
                D.mood(c, 'afraid');
                D.face(c, 0.4);
                D.look(c, null);
              }
              await say({ shot: D.free([-5.45, 1.25, -4.3], [-6.82, 0.95, -6.45], 40), c: '#5b6f94' });
            },
            async (D, say) => {
              D.s.W.q.people(null);
              const p = say({ shot: null });
              await D.wait(1.8);
              for (const [c, x, z] of [
                ['you', -6.95, -6.28],
                ['tonton', -6.55, -6.76],
              ]) {
                const a = D.A(c);
                a.release();
                a.pos.x = D.X + x;
                a.pos.z = z;
                a.yaw = a.yawT = 1.35;
                a.low(...CRAWL);
                D.mood(c, 'worried');
              }
              D.s.W.q.thick.u.drop.value = -0.22;
              D.cam(D.free([-3.55, 0.74, -6.14], [-6.6, 0.44, -6.52], 38), 0.5);
              await D.wait(0.8);
              D.to('you', -6.45, -6.28, { v: 0.32 });
              D.to('tonton', -6.05, -6.74, { v: 0.32 });
              await p;
            },
            async (D, say) => {
              D.s.W.q.people(null);
              D.on({ teacher: [-4.52, -6.4, -0.8, { mood: 'worried', open: false }] });
              D.act('teacher', 'knee', { hold: true });
              D.act('teacher', 'wave', { hold: true });
              D.A('you').pos.x = D.X - 6.05;
              D.A('tonton').pos.x = D.X - 5.72;
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.to('you', -5.42, -6.24, { v: 0.42 });
              D.to('tonton', -5.2, -6.72, { v: 0.42 });
              await say({ shot: D.free([-4.86, 2.95, -3.5], [-5.08, 0.52, -6.45], 43), act: null });
              D.s.W.q.thick.u.drop.value = 0;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:20 AM, on the field
    f_count: {
      tone: 'tense',
      near: 'teacher',
      set(D, s) {
        const q = outside(D, s);
        D.music('tense');
        burning(q, 0.9);
        q.people('count');
        steps(D);
        D.on(CLASS);
        mood(D, 'worried', 'you', 'isay', 'teacher');
        clipOf(D);
        const f = D.V(-3, 1.6, -4);
        D.look('you', f);
        D.look('isay', f);
        D.s.W.pole.visible = D.s.W.flag.visible = false;
        truck(D, 9.6);
        D.cam(D.free([1.6, 1.9, 9.4], [0.6, 1.75, -4.4], 48));
      },
      cues: [
        async (D, say) => {
          D.sfx('siren');
          drive(D, 'ftruck', -6.6, 3.6);
          D.cam(
            D.free([1.6, 1.9, 9.4], [0.6, 1.75, -4.4], 48, {
              to: [
                [-1.6, 1.9, 8.4],
                [-5.2, 1.6, -4.6],
              ],
              sec: 2.9,
            }),
          );
          const p = say({ shot: null });
          await D.wait(3.3);
          D.look('teacher', D.s.thing('clip').position);
          D.act('teacher', 'talkR');
          D.cam(D.free([3.8, 1.55, 7.6], [3.85, 1.0, 0.1], 41), 1.0);
          await p;
        },
        async (D, say) => {
          D.look('teacher', D.V(2.4, 0.9, -0.4));
          D.look('you', 'teacher');
          D.look('isay', 'teacher');
          const p = say({
            shot: D.full('teacher', { w: 1.55, h: 1.85, abs: -0.1 }),
            act: 'point',
            ao: { at: [2.4, 1.0, -0.5] },
          });
          await D.wait(2.6);
          D.look('teacher', 'you');
          D.mood('teacher', 'afraid');
          await p;
        },
        async (D, say) => {
          const p = say({ shot: D.cu('you', { abs: 0.05, w: 1.1 }), act: 'cheeks' });
          await D.wait(2.4);
          D.look('you', D.V(-6, 1.2, -6));
          D.cam(D.free([-3.4, 2.15, 5.0], [-6.7, 1.75, -6.6], 44), 0.8);
          await p;
        },
      ],
      hold(D) {
        D.look('you', 'teacher');
        D.look('teacher', 'you');
        D.cam(D.group(['you', 'isay', 'teacher'], COUNT), 0.6);
      },
      ways: [
        {
          sure: /\b(tell|sabihin|report|ask)\b|^(it's |si |that's |its )?tonton\b/,
          like: /tell|teacher|titser|ma'am|maam|joy|sabihin|firefighter|bumbero|missing|nawawala|report|grown/,
          bond: { teacher: 1, tonton: 1 },
          you: async (D, say) => {
            await say({ shot: D.group(['you', 'isay', 'teacher'], COUNT), act: 'point', ao: { at: [-3, 1.1, -5] } });
          },
          cues: [
            async (D, say) => {
              await say({ shot: D.full('teacher', { w: 1.6, h: 1.9, abs: -0.05 }), act: 'heart' });
              D.to('teacher', 2.2, -1.5, { v: 2.4 });
              await D.wait(0.5);
            },
            async (D, say) => {
              const q = D.s.W.q;
              q.near.set(0.45, true);
              q.boxAt(D.run.flags.clear ? 'aside' : 'none');
              D.on({
                firefighter: [-2.0, -6.3, 0.9, { mood: 'calm' }],
                tonton: [-1.42, -6.1, 0.6, { mood: 'worried' }],
              });
              D.hands('firefighter', 'tonton');
              D.to('firefighter', -1.95, -3.35, { v: 0.95, face: 0.35 });
              D.to('tonton', -1.36, -3.2, { v: 0.95, face: 0.2 });
              const p = say({ shot: D.free([-0.75, 1.75, 1.2], [-1.62, 1.0, -5.0], 42) });
              await D.wait(2.2);
              D.act('tonton', 'cough');
              await D.wait(1.8);
              D.music('soft');
              D.look('firefighter', 'tonton');
              D.mood('tonton', 'happy');
              D.look('tonton', D.V(3, 0.9, 1));
              D.act('tonton', 'wave');
              await p;
              await D.wait(0.5);
              D.handsEnd();
            },
          ],
        },
        {
          like: /run|takbo|back|balik|inside|loob|find|hanap|save|get him|myself|rescue|ligtas|look for/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.cu('you', { abs: 0.05, w: 1.1 }), act: null });
            await D.wait(1.0);
            D.to('you', 0.4, -1.2, { v: 2.9 });
            D.cam(D.free([2.6, 1.6, 6.6], [2.0, 1.0, -0.4], 42), 0.5);
            await p;
          },
          cues: [
            async (D, say) => {
              const q = D.s.W.q;
              q.near.set(1, true);
              q.boxAt(D.run.flags.clear ? 'aside' : 'none');
              D.A('you').pos.set(D.X - 0.1, 0, -3.1);
              D.to('you', -1.35, -4.55, { v: 2.0, face: 0.4 });
              D.sfx('whoosh2');
              const p = say({ shot: D.free([-0.45, 1.55, 0.6], [-1.65, 1.05, -5.2], 43) });
              await D.wait(1.4);
              D.mood('you', 'afraid');
              D.act('you', 'stumble', { dur: 1.6 });
              await p;
            },
            async (D, say) => {
              D.act('you', 'cough', { dur: 2.6 });
              D.look('you', null);
              await say({ shot: D.free([-0.75, 1.25, -1.5], [-1.38, 0.86, -4.5], 38), c: '#5b6f94' });
            },
            async (D, say) => {
              D.on({ firefighter: [0.55, -3.1, -1.6, { mood: 'worried', open: false }] });
              D.to('firefighter', -0.52, -3.85, { v: 2.2, face: -1.0, open: false });
              D.look('firefighter', 'you');
              D.look('you', 'firefighter');
              await D.wait(0.5);
              await say({ shot: D.free([-0.55, 1.62, 0.9], [-0.92, 1.05, -4.0], 40), act: 'open' });
            },
            async (D, say) => {
              const q = D.s.W.q;
              q.near.set(0.3, true);
              D.off('firefighter');
              D.on({
                ...CLASS,
                tonton: [0.55, -0.55, 1.0, { mood: 'worried' }],
                firefighter: [0.0, -0.85, 1.0, { mood: 'calm' }],
              });
              D.mood('you', 'sad');
              D.look('you', D.V(-2, 1.0, -3));
              D.look('isay', D.V(-2, 1.0, -3));
              D.look('teacher', 'you');
              const p = say({ shot: D.group(['you', 'isay', 'teacher'], COUNT) });
              await D.wait(2.0);
              D.hands('firefighter', 'tonton');
              D.to('tonton', 2.32, 0.92, { v: 1.3, face: 0.6 });
              D.to('firefighter', 1.72, 0.62, { v: 1.3, face: 0.7 });
              D.cam(D.free([2.4, 1.55, 8.0], [2.45, 1.0, 0.5], 42), 0.7);
              await D.wait(1.4);
              D.music('soft');
              D.eyes('tonton', 'you', 'isay', 'teacher');
              mood(D, 'happy', 'you', 'isay', 'teacher', 'tonton');
              D.act('isay', 'cheer');
              await p;
              await D.wait(0.6);
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Friday, 9:00 AM
    f_roll: {
      near: 'firefighter',
      set(D) {
        const q = outside(D, null);
        q.boxAt('none');
        D.music('play');
        q.people('lesson');
        q.mat.visible = true;
        q.mat.position.set(0.3, 0, 1.75);
        truck(D, 3.2, false);
        D.on(FRIDAY);
        for (const c of ['you', 'tonton', 'isay', 'teacher']) D.look(c, 'firefighter');
        D.cam(
          D.free([0.7, 2.2, 10.4], [0.6, 1.25, -1.2], 43, {
            to: [
              [0.5, 1.75, 8.4],
              [0.5, 1.0, 0],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.look('firefighter', 'you');
          await say({ shot: D.full('firefighter', { w: 1.6, h: 1.95, abs: -0.05 }), act: 'talkB' });
        },
        async (D, say) => {
          D.look('you', 'tonton');
          D.look('isay', 'tonton');
          D.look('firefighter', 'tonton');
          D.look('tonton', 'firefighter');
          await say({ shot: D.full('tonton', { w: 1.45, h: 1.55, abs: 0 }), act: 'cheer' });
        },
      ],
      hold(D) {
        D.look('you', 'firefighter');
        D.look('firefighter', 'you');
        D.cam(D.free([0.45, 1.65, 7.4], [0.45, 0.98, 0], 41), 0.6);
      },
      ways: [
        {
          sure: /\b(roll|gulong|gumulong|stop.*drop)\b/,
          like: /stop|drop|roll|gulong|dapa|higa|cover|tigil|takpan/,
          bond: { tonton: 1, teacher: 1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: 0.05, w: 1.2, h: 0.95 }), act: 'talkB' });
          },
          cues: [
            async (D, say) => {
              D.eyes('you');
              const p = say({ shot: MAT(D) });
              D.A('tonton').pos.set(D.X + 0.62, 0, -0.2);
              await rollOver(D, 'you', -0.32, 0.86, 1.98, 2, 3.4);
              await p;
              const Y = D.A('you');
              Y.low(null, {}, true);
              Y.pos.set(D.X + 0.42, 0, 1.3);
              Y.yaw = Y.yawT = 0;
              D.mood('you', 'joy');
            },
            async (D, say) => {
              D.look('you', 'firefighter');
              D.look('firefighter', 'you');
              D.A('firefighter').pos.set(D.X + 1.3, 0, 0.35);
              D.face('firefighter', -0.35);
              D.act('tonton', 'cheer');
              D.act('isay', 'clap');
              D.act('teacher', 'clap');
              await say({ shot: D.free([0.55, 1.62, 7.0], [0.62, 0.98, 0.5], 40), act: 'clap' });
            },
          ],
        },
        {
          like: /run|takbo|faucet|gripo|water|tubig|race|fast|bilis|agree/,
          bond: { tonton: 1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'yay' });
            await D.wait(1.0);
            D.cam(D.free([-0.55, 1.65, 7.6], [-0.95, 0.98, 0.4], 42), 0.7);
            D.to('you', -1.75, 0.9, { v: 2.0 });
            D.to('tonton', -0.95, 1.0, { v: 2.0 });
            await p;
          },
          cues: [
            async (D, say) => {
              for (const [c, x] of [
                ['you', -1.1],
                ['tonton', -0.5],
              ]) {
                const a = D.A(c);
                a.path = null;
                a.pos.set(D.X + x, 0, 0.92);
                D.face(c, 0.9);
                D.mood(c, 'surprised');
                D.look(c, 'firefighter');
              }
              D.A('isay').pos.set(D.X - 1.75, 0, 0.1);
              D.to('firefighter', 0.42, 0.52, { v: 2.0, face: -0.7 });
              D.look('firefighter', 'you');
              await say({ shot: D.free([-0.25, 1.6, 7.2], [-0.32, 0.98, 0.6], 40), act: 'open' });
            },
            async (D, say) => {
              for (const [c, x] of [
                ['you', -1.3],
                ['tonton', -0.72],
              ]) {
                D.A(c).pos.set(D.X + x, 0, 0.45);
                D.face(c, 0.4);
              }
              D.eyes('firefighter');
              const p = say({ shot: MAT(D) });
              await rollOver(D, 'firefighter', -0.3, 0.8, 2.05, 1, 2.8);
              await p;
              const F = D.A('firefighter');
              F.low(null, {}, true);
              F.yaw = F.yawT = 0;
              F.pos.z = 1.2;
              mood(D, 'happy', 'you', 'tonton', 'isay');
              D.act('tonton', 'clap');
              await D.wait(0.8);
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const q = outside(D, null);
    q.boxAt('none');
    q.people('lesson');
    D.music('warm');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried';
    truck(D, 3.0, false);
    D.on({
      you: [-0.12, 0.72, 0.08, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      tonton: [0.46, 0.6, -0.15, { mood: good ? 'joy' : 'worried' }],
      isay: [-0.78, 0.62, 0.22, { mood: good ? 'joy' : 'worried' }],
      teacher: [-1.36, 0.2, 0.42, { mood: m }],
      firefighter: [1.1, 0.18, -0.38, { mood: m }],
    });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['teacher', 'isay', 'you', 'tonton', 'firefighter'], { pad: 0.62, h: 1.85, y: 0.92, max: 3.0 }));
    if (good) cheerNow(D, ['isay', 'tonton', 'teacher', 'firefighter']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['teacher', 'isay', 'you', 'tonton', 'firefighter'], { pad: 0.62, h: 1.85, y: 0.92, max: 3.0 }), 0.8);
    await D.wait(1.2);
  },
};
