// How The Big Shake is acted out. Every line of stories/story-quake.js has a place here, in order.
import { run, brisk, radioAt, cheerNow, S, PI, toYou } from './acts.js';
const L = -PI / 2 + 0.22,
  SIT = ['sit', { h: 0.37 }],
  DESK = ['duck', { deep: true, grip: true }],
  DOWN = ['duck', {}];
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
const lesson = (D, light = 'day') => {
  const W = D.s.place('classroom');
  D.sky('sunny', 0, light);
  return W;
};
const up = (D, ...l) => {
  for (const c of l) D.A(c).low(null);
};
const boxFalls = (D) => {
  const W = D.s.W,
    b = W.box,
    a = b.position.clone(),
    q = [2.5, 0.02, -1.16];
  return D.each(0.62, (u) => {
    b.position.set(a.x + (q[0] - a.x) * u, a.y + (q[1] - a.y) * u * u, a.z + (q[2] - a.z) * u);
    b.rotation.set(1.1 * S(u * PI), 0.08 + 0.47 * u, 0.5 * S(u * PI));
  }).then(() => W.boxAt('fallen'));
};

export default {
  cover(D) {
    const W = lesson(D);
    W.kids('chair');
    D.on({
      you: [-0.18, 1.32, 0.15, { mood: 'sure' }],
      tonton: [0.56, 1.22, -0.2, { mood: 'worried' }],
      teacher: [-0.92, 0.72, 0.4, { mood: 'worried' }],
      migo: [0.2, 1.62, -0.1, { mood: 'worried' }],
    });
    W.shake = W.swing = 0.5;
    const u = D.V(0.3, 2.8, 0);
    for (const c of ['tonton', 'teacher', 'migo']) D.look(c, u);
    D.look('you', 'cam');
    D.cam(D.wide(-0.1, 1.2, { w: 2.6, h: 1.75, y: 0.82, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Monday, 9:00 AM
    q_class: {
      near: 'teacher',
      set(D) {
        const W = lesson(D);
        D.music('play');
        W.kids('chair');
        D.on({ you: [0.54, 0.42, L, { low: SIT }], tonton: [1.7, 0.42, L, { low: SIT }], teacher: [-1.55, -0.5, 0.9] });
        D.look('you', 'teacher');
        D.look('tonton', 'teacher');
        D.cam(
          D.free([0.9, 1.75, 8.2], [0.75, 1.3, -0.8], 40, {
            to: [
              [0.6, 1.4, 6.2],
              [0.72, 1.02, -0.4],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          await say({ shot: D.full('teacher', { w: 1.7, h: 1.9, abs: 0.15 }), act: 'open' });
        },
        async (D, say) => {
          const p = say({ shot: D.cu('you', { abs: -0.35, w: 1.0 }), act: 'think' });
          await D.wait(1.2);
          D.look('you', D.V(-1.47, 2.36, -2.5));
          D.cam(D.free([-0.7, 1.75, 1.0], [-1.4, 2.3, -2.5], 34), 0.5);
          await D.wait(1.5);
          D.look('you', D.V(3.1, 0.9, -0.9));
          D.cam(D.free([2.35, 1.45, 1.5], [3.02, 0.82, -1.0], 38), 0.6);
          await D.wait(1.6);
          D.look('you', D.V(2.6, 2, -2.2));
          D.cam(D.free([1.5, 1.45, 1.6], [2.58, 1.92, -2.2], 34), 0.7);
          await p;
          await D.wait(0.7);
        },
      ],
      hold(D) {
        D.look('you', 'teacher');
        D.cam(D.group(['you', 'tonton'], { pad: 0.8, h: 1.5, y: 0.78, up: 0.05, ang: -0.12 }), 0.6);
      },
      ways: [
        {
          like: /box|kahon|cabinet|heavy|mabigat|point|turo|top|high|taas|fall/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            up(D, 'you');
            D.A('you').pos.set(D.X + 0.52, 0, 0.92);
            D.face('you', 0.5);
            D.look('you', D.V(2.6, 2, -2.2));
            await say({
              shot: D.free([0.05, 1.15, 4.3], [1.05, 1.12, -0.4], 38),
              act: 'point',
              ao: { at: [2.6, 2.1, -2.2] },
            });
          },
          cues: [
            async (D, say) => {
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              await say({ shot: D.full('teacher', { w: 1.5, h: 1.8, abs: 0.15 }), act: 'clap' });
            },
            async (D, say) => {
              const W = D.s.W,
                T = D.A('teacher');
              T.pos.set(D.X + 2.3, 0, -0.55);
              D.to('teacher', 2.22, -1.5, { v: brisk, face: 2.7, open: false });
              D.cam(D.free([2.75, 1.45, 2.3], [2.35, 1.1, -1.9], 38));
              D.look('you', D.V(2.5, 1.2, -2));
              const p = say({ shot: null });
              await D.wait(0.8);
              D.act('teacher', 'reach', { at: [2.42, 1.95, -2.0], both: true, at2: D.V(2.72, 1.95, -2.0), dur: 2.0 });
              await D.wait(0.5);
              const b = W.box,
                a = b.position.clone();
              D.sfx('pick');
              await D.each(0.9, (u) => {
                const e = u * u * (3 - 2 * u);
                b.position.set(a.x - 0.1 * e, a.y - 0.95 * e, a.z + 0.34 * e);
              });
              D.act('teacher', 'pick', { dur: 1.6 });
              const c = b.position.clone();
              await D.each(0.8, (u) => {
                const e = u * u;
                b.position.set(c.x + (2.62 - c.x) * e, c.y * (1 - e), c.z + (-1.64 - c.z) * e);
              });
              W.boxAt('floor');
              D.sfx('tap');
              D.face('teacher', 0.1);
              D.look('teacher', 'you');
              D.mood('teacher', 'happy');
              D.mood('you', 'proud');
              await p;
              await D.wait(0.5);
            },
          ],
        },
        {
          like: /fine|okay|ok lang|nothing|wala|good|maayos|safe/,
          bond: { teacher: 0 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: -0.3, w: 1.0 }), act: 'nod' });
          },
          cues: [
            async (D, say) => {
              const p = say({
                shot: D.full('teacher', { w: 1.7, h: 1.9, abs: 0.2 }),
                act: 'point',
                ao: { at: [2.6, 2.1, -2.2] },
              });
              await D.wait(1.7);
              D.look('you', D.V(2.6, 2, -2.2));
              D.look('tonton', D.V(2.6, 2, -2.2));
              D.mood('you', 'surprised');
              D.cam(D.free([1.4, 1.35, 2.0], [2.55, 1.78, -2.2], 36), 0.6);
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:30 AM
    q_shake: {
      tone: 'tense',
      near: 'teacher',
      still: 2.3,
      set(D, s) {
        const W = lesson(D);
        D.music('hush');
        W.kids('chair');
        W.boxAt(s.flags.boxMoved ? 'floor' : 'top');
        D.on({ you: [0.54, 0.42, L, { low: SIT }], tonton: [1.7, 0.42, L, { low: SIT }], teacher: [-1.45, -0.3, 0.9] });
        D.act('teacher', 'talkB', { hold: true });
        D.look('you', 'teacher');
        D.look('tonton', 'teacher');
        D.cam(D.free([0.8, 1.45, 6.6], [0.78, 1.08, -0.4], 38));
      },
      cues: [
        async (D, say) => {
          rock(D, 1);
          D.A('teacher').release();
          for (const c of ['you', 'tonton', 'teacher']) {
            D.mood(c, 'surprised');
          }
          D.act('teacher', 'wobble', { hold: true });
          await say({ shot: null, c: '#8a5a2b', sec: 1.3 });
        },
        async (D, say) => {
          D.music('tense');
          const p = say({ shot: D.free([0.2, 1.45, 3.9], [0.2, 2.25, -1.0], 44) });
          for (const c of ['you', 'tonton']) {
            D.mood(c, 'afraid');
            D.act(c, 'wobble', { dur: 4 });
          }
          await D.wait(2.4);
          D.cam(D.group(['you', 'tonton'], { pad: 0.85, h: 1.6, y: 0.82, up: 0.05 }));
          await p;
        },
        async (D, say) => {
          D.cam(D.free([3.0, 1.55, 2.5], [2.52, 0.95, -1.7], 42));
          const b = boxFalls(D);
          D.sfx('whoosh2');
          await D.wait(0.55);
          await say({ c: '#c4661a' });
          await b;
        },
        async (D, say) => {
          D.look('tonton', D.V(2.5, 0.2, -1.1));
          D.look('you', D.V(2.5, 0.2, -1.1));
          const p = say({ shot: null });
          await D.wait(2.0);
          D.cam(D.free([2.2, 1.05, 4.1], [1.95, 0.72, -0.2], 38));
          await p;
        },
        async (D, say) => {
          up(D, 'tonton');
          D.A('tonton').pos.set(D.X + 1.72, 0, 0.98);
          D.face('tonton', -0.6);
          D.act('tonton', 'wobble', { dur: 2 });
          D.look('you', 'tonton');
          await say({ shot: D.cu('tonton', { w: 1.15 }), act: 'point', ao: { at: [-2.3, 1.0, -2.4] } });
        },
        async (D, say) => {
          const T = D.A('teacher');
          T.release();
          T.low('duck', {});
          D.look('you', 'teacher');
          await say({ shot: D.free([-0.9, 1.05, 3.5], [-1.42, 0.72, -0.3], 38), act: null });
        },
      ],
      hold(D) {
        rock(D, 0.55);
        up(D, 'you');
        const y = D.A('you');
        if (y.pos.z < 0.7) y.pos.set(D.X + 0.56, 0, 0.98);
        D.face('you', -0.1);
        D.act('you', 'wobble', { dur: 2.5 });
        D.cam(D.group(['you', 'tonton'], { pad: 0.8, h: 1.55, y: 0.76, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /duck|cover|hold|kapit|under|ilalim|silong|desk|mesa|table|yuko|dapa|tago|hide|head|ulo/,
          bond: { teacher: 1, tonton: 1 },
          async go(D) {
            rock(D, 1);
          },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'point', ao: { at: [0.2, 0.3, 0.5] } });
            await D.wait(1.2);
            D.to('you', 0.06, 0.86, { v: run });
            D.to('tonton', 1.2, 0.86, { v: run });
            await p;
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.kids('duck');
              for (const [c, x, r] of [
                ['you', 0.02, 0.35],
                ['tonton', 1.16, -0.25],
              ]) {
                const a = D.A(c);
                a.go(a.pos.x, a.pos.z, 9);
                a.pos.set(D.X + x, 0, 0.2);
                a.yaw = a.yawT = r;
                a.low(...DESK);
                D.mood(c, 'worried');
              }
              D.look('you', 'tonton');
              D.look('tonton', 'you');
              W.chairs[0].visible = false;
              W.chairs[1].position.x = 2.1;
              const p = say({ shot: D.free([0.55, 0.62, 6.3], [0.58, 0.46, 0.2], 34) });
              await D.wait(2.6);
              D.cam(D.free([0.34, 0.5, 4.3], [0.06, 0.42, 0.3], 34), 0.9);
              await p;
            },
            async (D, say) => {
              D.s.W.after(true);
              D.shake(0.8);
              await say({ shot: D.free([2.1, 1.15, 2.3], [2.95, 0.62, -1.0], 42), c: '#c4661a' });
            },
            async (D, say) => {
              const p = say({ shot: D.free([0.5, 1.45, 5.6], [0.75, 1.0, -0.4], 40) });
              await D.wait(2.2);
              rock(D, 0.35);
              await D.wait(1.5);
              rock(D, 0);
              D.music('soft');
              await p;
            },
            async (D, say) => {
              const T = D.A('teacher');
              T.low(null);
              T.pos.set(D.X - 0.86, 0, 0.62);
              T.yaw = T.yawT = 0.8;
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.mood('you', 'happy');
              await say({ shot: D.group(['teacher', 'you'], { pad: 0.85, h: 1.8, y: 0.82 }), act: 'open' });
            },
          ],
        },
        {
          like: /run|takbo|door|pinto|outside|labas|exit|get out|escape|window|bintana/,
          bond: { tonton: 1, teacher: -1 },
          async go(D) {
            rock(D, 1);
          },
          you: async (D, say) => {
            D.to('you', -0.55, 0.95, { v: run, face: -1.2, open: false });
            D.to('tonton', 0.35, 1.15, { v: run, face: -1.2, open: false });
            await say({ shot: D.group(['you', 'tonton'], { pad: 0.85, h: 1.5, y: 0.75 }), act: null });
          },
          cues: [
            async (D, say) => {
              for (const c of ['you', 'tonton']) {
                D.act(c, 'stumble', { dur: 3.5 });
                D.mood(c, 'afraid');
              }
              D.s.W.swing = 1.5;
              const u = D.V(0.2, 2.5, 1.9);
              D.look('you', u);
              D.look('tonton', u);
              await say({ shot: D.free([-0.2, 0.55, 4.6], [-0.05, 1.55, 1.2], 46) });
            },
            async (D, say) => {
              await say({ shot: D.free([-0.7, 1.05, 3.6], [-1.45, 0.72, -0.3], 37), act: null });
            },
            async (D, say) => {
              const W = D.s.W;
              W.kids('duck');
              for (const [c, x, z, r] of [
                ['you', -1.66, -1.78, 0.15],
                ['tonton', -1.08, -1.62, -0.15],
              ]) {
                const a = D.A(c);
                a.release();
                a.go(a.pos.x, a.pos.z, 9);
                a.pos.set(D.X + x, 0, z);
                a.yaw = a.yawT = r;
                a.low(...DOWN);
                D.mood(c, 'worried');
              }
              const T = D.A('teacher');
              T.pos.set(D.X - 2.36, 0, -1.2);
              T.yaw = T.yawT = 0.6;
              const p = say({ shot: D.group(['teacher', 'you', 'tonton'], { pad: 0.8, h: 1.45, y: 0.58, up: 0.1 }) });
              D.sfx('crash');
              W.after(true);
              await D.wait(2.6);
              rock(D, 0.3);
              await D.wait(1.0);
              rock(D, 0);
              D.music('soft');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:31 AM
    q_out: {
      near: 'teacher',
      set(D, s) {
        const W = lesson(D, 'grey');
        D.music('soft');
        W.kids('duck');
        W.after(true);
        W.boxAt(s.flags.boxMoved ? 'floor' : 'fallen');
        W.dustK = 0.5;
        D.on({
          you: [0.02, 0.2, 0.3, { low: DESK }],
          tonton: [1.16, 0.2, -0.2, { low: DESK }],
          teacher: [-1.2, -0.2, 0.7, { mood: 'worried' }],
        });
        W.chairs[0].visible = false;
        W.chairs[1].position.x = 2.1;
        D.put('sbag', 0.62, 0, 1.06, -0.3);
        D.cam(
          D.free([2.3, 1.1, 3.6], [2.3, 0.5, -0.9], 40, {
            to: [
              [1.0, 1.15, 5.8],
              [0.75, 0.8, -0.1],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(2.4);
          up(D, 'you', 'tonton');
          D.A('you').pos.z = 0.95;
          D.A('tonton').pos.z = 0.98;
          D.act('you', 'look');
          D.mood('you', 'worried');
          D.mood('tonton', 'worried');
          await p;
        },
        async (D, say) => {
          const u = D.V(0.45, 2.4, -2.4);
          D.eyes(u);
          await say({ shot: D.free([0.55, 1.75, 0.8], [0.45, 2.22, -2.4], 36) });
        },
        async (D, say) => {
          D.look('teacher', 'you');
          D.look('you', 'teacher');
          D.look('tonton', 'teacher');
          await say({ shot: D.full('teacher', { w: 1.7, h: 1.9, abs: 0.15 }), act: 'cover', ease: 0 });
        },
      ],
      hold(D) {
        D.A('teacher').release();
        D.cam(D.group(['you', 'tonton'], { pad: 0.8, h: 1.55, y: 0.76, up: 0.05 }), 0.5);
      },
      ways: [
        {
          like: /line|pila|walk|lakad|quiet|tahimik|follow|sunod|teacher|titser|class|calm|go out/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.78 }), act: 'nod' });
          },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              W.kids('cover');
              W.doorT = 1;
              D.sfx('door');
              D.A('you').pos.set(D.X - 0.1, 0, -0.34);
              D.A('tonton').pos.set(D.X + 0.62, 0, -0.36);
              D.act('you', 'cover', { hold: true });
              D.act('tonton', 'cover', { hold: true });
              D.A('teacher').pos.set(D.X - 1.72, 0, -0.82);
              D.face('teacher', 0.7);
              D.to('you', -0.92, -0.78, { v: 0.6, face: -1.2, open: false });
              D.to('tonton', -0.26, -0.66, { v: 0.6, face: -1.2, open: false });
              await say({ shot: D.free([-0.6, 1.3, 4.6], [-0.75, 0.95, -0.9], 38), act: 'talkR' });
            },
          ],
        },
        {
          like: /bag|phone|grab|kunin|things|gamit|stuff|back/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            D.to('you', 0.4, 1.16, { v: run, face: 0.9 });
            const p = say({ shot: D.cu('you', { w: 1.05 }), act: null });
            await D.wait(0.7);
            D.act('you', 'pick', { dur: 1.0 });
            await D.wait(0.4);
            D.give('sbag', 'you', { both: true, gap: 0.14, off: [0, -0.16, 0.08] });
            D.sfx('pick');
            await p;
          },
          cues: [
            async (D, say) => {
              await D.to('teacher', -0.48, 1.02, { v: brisk, face: 'you' });
              D.look('you', 'teacher');
              await say({ shot: D.two('teacher', 'you', { pad: 0.85, h: 1.8, y: 0.92 }), act: 'open' });
            },
            async (D, say) => {
              const W = D.s.W;
              D.s.drop('sbag');
              D.toss('sbag', [0.62, 0, 1.2], 0.3, { arc: 0.02 });
              D.sfx('tap');
              W.kids('cover');
              W.doorT = 1;
              D.A('tonton').pos.set(D.X - 0.5, 0, -0.42);
              D.face('tonton', -1.2, false);
              D.act('tonton', 'cover', { hold: true });
              D.act('you', 'cover', { hold: true });
              D.cam(D.free([-0.2, 1.3, 4.9], [-0.25, 0.95, -0.6], 38), 0.4);
              D.A('you').pos.set(D.X + 0.55, 0, -0.36);
              D.to('you', 0.12, -0.38, { v: 0.8, face: -1.2, open: false });
              D.A('teacher').pos.set(D.X - 1.6, 0, -0.3);
              D.to('teacher', -1.22, -0.36, { v: brisk, face: 0.6 });
              await say({ shot: null });
              await D.wait(0.4);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:40 AM, on the field
    q_field: {
      near: 'tonton',
      set(D) {
        outside(D);
        D.s.W.people('class');
        D.on({ you: [-0.3, 1.3, 0.2], tonton: [0.36, 1.1, -0.1], teacher: [1.05, 0.5, -0.4] });
        D.cam(
          D.free([0.4, 1.6, 9.6], [0, 2.1, -2], 42, {
            to: [
              [0.2, 1.25, 7.2],
              [0.1, 1.05, 0.2],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          D.to('you', -0.3, 0.55, { v: 0.7, face: 0.25 });
          D.to('tonton', 0.36, 0.42, { v: 0.7, face: -0.1 });
          const p = say({ shot: null });
          await D.wait(2.0);
          D.act('tonton', 'wipe');
          D.act('you', 'wipe');
          await p;
        },
        async (D, say) => {
          D.face('tonton', 'you');
          D.look('you', 'tonton');
          await say({
            shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.76 }),
            act: 'point',
            ao: { at: [-1.4, 0.9, -5.4] },
          });
        },
        async (D, say) => {
          D.look('teacher', 'you');
          D.look('you', 'teacher');
          D.look('tonton', 'teacher');
          await say({ shot: D.full('teacher', { w: 1.6, h: 1.85, abs: -0.15 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.cam(D.group(['you', 'tonton', 'teacher'], { pad: 0.66, h: 1.75, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /stay|field|bakuran|manatili|klase|guro|open|class|teacher|titser|dito|here|together|\bno\b|safe/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.78, h: 1.45, y: 0.76 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              await say({ shot: D.group(['you', 'tonton', 'teacher'], { pad: 0.66, h: 1.75, y: 0.88 }), act: 'heart' });
            },
          ],
        },
        {
          like: /shade|lilim|wall|pader|building|bilding|gusali|cool|hot|init|silong/,
          bond: { tonton: 1, teacher: -1 },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              const a = D.A('you'),
                b = D.A('tonton');
              a.pos.set(D.X - 1.05, 0, -3.8);
              b.pos.set(D.X - 0.35, 0, -3.7);
              D.to('you', -1.1, -5.25, { v: brisk, face: 0.2 });
              D.to('tonton', -0.42, -5.2, { v: brisk, face: -0.1 });
              D.A('teacher').pos.set(D.X + 1.2, 0, -1.2);
              D.cam(D.free([-0.2, 1.35, 0.6], [-0.65, 1.25, -5.2], 42));
              await D.wait(1.3);
              D.mood('tonton', 'happy');
              D.to('teacher', 0.42, -3.6, { v: 2.4, face: -2.4, open: false });
              await D.wait(0.5);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.mood('you', 'surprised');
              await say({ shot: D.free([0.1, 1.4, -0.2], [-0.35, 1.05, -4.6], 38), act: 'wave' });
            },
            async (D, say) => {
              D.A('teacher').pos.set(D.X + 1.0, 0, -0.6);
              D.A('you').pos.set(D.X - 0.6, 0, -1.8);
              D.A('tonton').pos.set(D.X + 0.1, 0, -2.0);
              D.A('teacher').go(D.X + 1.0, 0.3, 1);
              D.face('teacher', -0.5);
              D.to('you', -0.3, 0.55, { v: run, face: 0.3 });
              D.to('tonton', 0.36, 0.42, { v: run, face: 0.1 });
              await say({ shot: D.group(['you', 'tonton', 'teacher'], { pad: 0.7, h: 1.75, y: 0.88 }) });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:50 AM
    q_after: {
      tone: 'tense',
      near: 'tonton',
      still: 2.3,
      set(D) {
        outside(D);
        D.music('hush');
        D.s.W.people('tense');
        D.on({ you: [-0.3, 0.55, 0.3], tonton: [0.36, 0.42, -0.2], teacher: [1.12, -0.05, -0.4] });
        D.cam(D.group(['you', 'tonton', 'teacher'], { pad: 0.8, h: 1.9, y: 0.95 }));
      },
      cues: [
        async (D, say) => {
          rock(D, 1);
          for (const c of ['you', 'tonton', 'teacher']) {
            D.mood(c, 'surprised');
            D.act(c, 'wobble', { dur: 3.5 });
          }
          await say({ shot: null, c: '#8a5a2b', sec: 1.3 });
        },
        async (D, say) => {
          D.music('tense');
          const p = say({ shot: D.free([0.5, 1.0, 4.4], [-0.6, 2.2, -5], 46) });
          await D.wait(1.9);
          D.cam(D.group(['you', 'tonton'], { pad: 0.85, h: 1.55, y: 0.78 }));
          await p;
        },
        async (D, say) => {
          D.look('you', 'tonton');
          await say({ shot: D.cu('tonton', { w: 1.1 }), act: 'point', ao: { at: [-1.4, 1.4, -6] } });
        },
      ],
      hold(D) {
        rock(D, 0.5);
        D.cam(D.two('you', 'tonton', { pad: 0.82, h: 1.5, y: 0.76 }), 0.5);
      },
      ways: [
        {
          like: /drop|duck|cover|down|head|ulo|yuko|dapa|stay|open|crouch/,
          bond: { tonton: 1, teacher: 1 },
          async go(D) {
            rock(D, 1);
          },
          you: { act: 'open' },
          cues: [
            async (D, say) => {
              D.s.W.people('classDown');
              D.A('tonton').pos.x += 0.14;
              for (const c of ['you', 'tonton', 'teacher']) {
                D.A(c).release();
                D.A(c).low(...DOWN);
                D.mood(c, 'worried');
              }
              const p = say({ shot: D.free([0.2, 0.85, 5.6], [0.25, 0.48, 0.1], 37) });
              await D.wait(2.5);
              rock(D, 0.3);
              await D.wait(1.4);
              rock(D, 0);
              D.music('soft');
              await p;
            },
            async (D, say) => {
              up(D, 'teacher', 'you', 'tonton');
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.mood('you', 'happy');
              D.mood('tonton', 'happy');
              D.s.W.people('class');
              await say({ shot: D.group(['you', 'tonton', 'teacher'], { pad: 0.66, h: 1.75, y: 0.88 }), act: 'clap' });
            },
          ],
        },
        {
          like: /run|takbo|inside|loob|building|bilding|classroom|klasrum|room|back in|bumalik/,
          bond: { teacher: -1 },
          async go(D) {
            rock(D, 1);
          },
          you: async (D, say) => {
            const p = say({ shot: null, act: null });
            await D.wait(1.6);
            D.cam(D.free([0.35, 1.25, 5.8], [0.06, 0.92, 0.2], 37));
            D.to('you', 0.1, -2.4, { v: 2.6 });
            D.to('tonton', 0.48, -1.6, { v: 2.0 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.A('tonton').pos.set(D.X + 1.2, 0, -0.4);
              D.A('tonton').go(D.X + 1.2, -0.35, 1);
              D.A('you').pos.set(D.X - 1.05, 0, -3.9);
              D.to('you', -1.1, -6.35, { v: 2.1, face: 2.9, open: false });
              D.cam(D.free([0.1, 1.15, -1.2], [-0.95, 1.45, -5.8], 46));
              D.s.W.pot.visible = true;
              let t = 0;
              D.s.free.pot = (dt) => {
                t += dt;
                D.s.W.pot.rotation.z = 0.1 * S(t * 22);
              };
              await say({ shot: null });
            },
            async (D, say) => {
              delete D.s.free.pot;
              const W = D.s.W,
                p = W.pot,
                a = p.position.clone();
              D.sfx('whoosh2');
              await D.each(0.62, (u) => {
                p.position.set(a.x + 0.1 * u, a.y * (1 - u * u) + 0.05 * u, a.z + 0.62 * u);
                p.rotation.set(1.9 * u, 0, 0.7 * u);
              });
              p.visible = false;
              W.shards.position.set(a.x + 0.1, 0, a.z + 0.62);
              W.shards.visible = true;
              D.A('you').go(D.A('you').pos.x, D.A('you').pos.z, 9);
              D.mood('you', 'afraid');
              D.act('you', 'stumble', { dur: 1.6 });
              D.shake(0.8);
              await say({ c: '#c4661a', shot: null });
            },
            async (D, say) => {
              D.face('you', 0.25);
              D.look('you', D.s.W.shards.position.clone().setX(D.X - 1.3));
              const p = say({ shot: D.free([-0.5, 1.0, -2.4], [-1.2, 0.68, -5.9], 38) });
              await D.wait(2.0);
              rock(D, 0);
              await p;
            },
            async (D, say) => {
              D.A('teacher').pos.set(D.X + 0.5, 0, -2.6);
              D.to('teacher', -0.42, -5.05, { v: 2.6, face: -2.2, open: false });
              D.look('you', 'teacher');
              await D.wait(0.7);
              await say({ shot: D.free([0.5, 1.3, -1.4], [-0.75, 1.0, -5.5], 38), act: 'open' });
            },
            async (D, say) => {
              D.music('soft');
              const T = D.A('teacher'),
                Y = D.A('you');
              T.pos.set(D.X + 0.1, 0, -2.0);
              Y.pos.set(D.X - 0.5, 0, -2.0);
              D.A('tonton').go(D.X + 0.9, 0.5, 2);
              D.hands('you', 'teacher');
              D.to('you', -0.42, 0.4, { v: 1.1, face: 0.3 });
              D.to('teacher', 0.16, 0.34, { v: 1.1, face: -0.2 });
              D.mood('you', 'sad');
              const p = say({ shot: D.free([0.1, 1.25, 6.0], [0.15, 0.92, 0.1], 37) });
              await D.wait(2.4);
              D.handsEnd();
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:00 AM
    q_migo: {
      near: 'teacher',
      set(D) {
        outside(D);
        D.s.W.people('class', 'small');
        D.on({
          you: [-0.3, 0.55, 0.1],
          tonton: [0.36, 0.42, -0.2],
          teacher: [1.2, -0.1, -0.7],
          migo: [-6.05, 0.62, 0.9],
        });
        D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
        D.look('teacher', D.V(2, 0.9, -1));
        D.cam(
          D.free([-1.8, 1.7, 9.8], [-2.4, 1.3, -1.5], 44, {
            to: [
              [-0.2, 1.4, 8.0],
              [-0.3, 1.1, -0.8],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          D.act('teacher', 'point', { at: [1.9, 0.9, -1.0], dur: 3 });
          await say({ shot: null });
        },
        async (D, say) => {
          D.look('you', 'migo');
          D.face('you', -0.8);
          const p = say({ shot: D.cu('you', { abs: -0.1, w: 1.0 }), act: 'look' });
          await D.wait(2.2);
          D.cam(D.free([-3.2, 1.25, 5.4], [-6.35, 0.85, 0.2], 40));
          await p;
        },
        async (D, say) => {
          D.face('tonton', 'you');
          D.look('you', 'tonton');
          await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.45, y: 0.76 }), act: 'talkR' });
        },
      ],
      hold(D) {
        D.cam(D.group(['you', 'tonton', 'teacher'], { pad: 0.66, h: 1.75, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /tell|teacher|titser|ma'am|maam|ask|sabihin|tanong|tungkol|stay|worried|joy/,
          bond: { teacher: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'teacher');
            D.look('you', 'teacher');
            D.look('teacher', 'you');
            D.face('teacher', 'you');
            await say({ shot: D.group(['you', 'teacher'], { pad: 0.66, h: 1.8, y: 0.92 }), act: 'talkB' });
          },
          cues: [
            { act: 'nod' },
            async (D, say) => {
              D.to('teacher', -2.6, -0.6, { v: 1.5 });
              D.cam(D.two('you', 'tonton', { pad: 0.85, h: 1.5, y: 0.76 }), 0.5);
              await D.wait(1.9);
              D.A('teacher').go(D.X + 0.98, 0.12, 2.6);
              const p = say({ shot: null });
              await D.until(() => !D.A('teacher').moving, 4);
              D.face('teacher', 'you');
              await p;
            },
            async (D, say) => {
              D.mood('you', 'joy');
              D.look('you', 'teacher');
              const p = say({ shot: D.group(['you', 'teacher'], { pad: 0.66, h: 1.8, y: 0.92 }), act: 'heart' });
              await D.wait(1.4);
              D.look('migo', 'cam');
              D.mood('migo', 'joy');
              D.act('migo', 'wave', { dur: 3 });
              D.cam(D.free([-4.4, 1.0, 4.6], [-6.15, 0.72, 0.4], 36));
              await p;
            },
          ],
        },
        {
          like: /sneak|takas|alis|tawid|find|look for|brother|kapatid|hanap|run|takbo|across|migo|go to|puntahan/,
          bond: { migo: 1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: null });
            await D.wait(0.5);
            D.to('you', -3.2, 0.9, { v: 2.8 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.face('teacher', 0.0);
              D.act('teacher', 'look');
              D.look('tonton', 'teacher');
              D.mood('tonton', 'worried');
              await say({ shot: D.group(['tonton', 'teacher'], { pad: 0.8, h: 1.85, y: 0.95 }), act: 'open' });
            },
            async (D, say) => {
              D.A('you').pos.set(D.X - 5.42, 0, 0.82);
              D.face('you', 'migo');
              D.act('you', 'hug', { with: 'migo', dur: 2.2 });
              D.mood('migo', 'joy');
              D.A('teacher').pos.set(D.X - 2.9, 0, 0.5);
              D.to('teacher', -4.62, 0.55, { v: 1.9, face: 'you', open: false });
              D.s.hide('clip');
              const p = say({ shot: D.free([-4.4, 1.25, 6.0], [-5.35, 0.92, 0.4], 37) });
              await D.wait(1.9);
              D.A('you').release();
              D.face('you', 0.6);
              D.look('you', 'teacher');
              D.mood('you', 'sad');
              D.mood('teacher', 'worried');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 11:00 AM, at the gate
    q_pickup: {
      near: 'teacher',
      set(D) {
        outside(D);
        const W = D.s.W;
        W.people('parents');
        W.cracks.visible = true;
        D.put('stool', 5.55, 0, 0.55);
        radioAt(D, 5.55, 0.3, 0.55, 0.3);
        D.on({ you: [6.95, 0.75, 0.1], migo: [6.42, 0.92, 0.1], teacher: [5.95, -0.15, 0.4] });
        D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
        D.cam(D.on3('radio', { w: 1.1, h: 1.0, up: 0.14, dy: 0.06 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.4);
          D.cam(
            D.free([4.6, 1.4, 5.8], [4.0, 1.9, -4.5], 44, {
              to: [
                [6.6, 1.4, 6.2],
                [6.6, 1.5, -2],
              ],
              sec: 5,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.look('you', D.V(7.6, 1.2, -4.6));
          D.look('migo', D.V(7.6, 1.2, -4.6));
          await say({ shot: D.free([7.2, 1.45, 6.6], [7.1, 1.35, -2.4], 40) });
        },
        async (D, say) => {
          D.on({ neighbor: [7.75, -3.2, 0, { mood: 'happy' }] });
          D.look('neighbor', 'you');
          await D.to('neighbor', 7.72, 0.35, { v: 1.7, face: 'you' });
          D.look('you', 'neighbor');
          D.look('migo', 'neighbor');
          await say({ shot: D.group(['migo', 'you', 'neighbor'], { pad: 0.66, h: 1.75, y: 0.9 }), act: 'open' });
        },
      ],
      hold(D) {
        D.cam(D.group(['migo', 'you', 'neighbor'], { pad: 0.7, h: 1.75, y: 0.9 }), 0.5);
      },
      ways: [
        {
          like: /ask|tanong|paalam|teacher|titser|ma'am|maam|joy|first|wait|hintay|tell|mama/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.face('you', 'teacher');
            D.look('you', 'teacher');
            D.look('teacher', 'you');
            await say({ shot: D.group(['teacher', 'you', 'neighbor'], { pad: 0.6, h: 1.8, y: 0.92 }), act: 'talkB' });
          },
          cues: [
            async (D, say) => {
              D.look('teacher', D.s.thing('clip').position);
              const p = say({ shot: D.full('teacher', { w: 1.5, h: 1.8, abs: 0.2 }), act: null });
              await D.wait(2.0);
              D.look('teacher', 'you');
              await p;
            },
            async (D, say) => {
              D.to('neighbor', 8.75, -0.6, { v: 1.2, face: -0.8 });
              D.on({ mama: [7.6, -3.4, 0, { mood: 'worried' }] });
              D.look('you', 'mama');
              D.look('migo', 'mama');
              D.mood('you', 'joy');
              D.mood('migo', 'joy');
              D.cam(D.free([7.1, 1.35, 6.0], [7.1, 1.05, -1.2], 38), 0.5);
              await D.to('mama', 7.32, 0.28, { v: 2.7, face: 'you' });
              D.music('warm');
              D.act('mama', 'hug', { with: 'you', hold: true });
              D.act('migo', 'hug', { with: 'mama', hold: true });
              D.act('you', 'hug', { with: 'mama', hold: true });
              await say({ shot: D.group(['migo', 'you', 'mama'], { pad: 0.72, h: 1.65, y: 0.86 }) });
            },
            async (D, say) => {
              D.mood('mama', 'moved');
              await say({ shot: D.cu('mama', { w: 1.15, h: 1.0 }), act: null });
            },
          ],
        },
        {
          like: /go with|tita|bing|sama|okay|let's go|home|uwi|right away/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'nod' });
            await D.wait(1.0);
            D.to('you', 7.45, -1.2, { v: 1.1 });
            D.to('migo', 7.0, -0.9, { v: 1.1 });
            D.to('neighbor', 8.0, -1.4, { v: 1.1 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.s.hide('clip');
              D.to('teacher', 6.55, -0.25, { v: 2.8, face: 1.6, open: false });
              for (const c of ['you', 'migo', 'neighbor']) {
                const a = D.A(c);
                a.go(a.pos.x, a.pos.z, 9);
                D.look(c, 'teacher');
                D.mood(c, 'surprised');
              }
              D.face('you', -0.7);
              D.face('migo', -0.6);
              D.face('neighbor', -0.6);
              await say({
                shot: D.group(['teacher', 'migo', 'you', 'neighbor'], { pad: 0.6, h: 1.85, y: 0.95, max: 2.6 }),
                act: 'open',
              });
            },
            async (D, say) => {
              D.give('phone', 'teacher', { hand: 'R', x: -0.2, y: 1.22, z: 0.06 });
              D.face('teacher', 0.4);
              const p = say({ shot: null });
              await D.wait(2.3);
              D.s.hide('phone');
              D.on({ mama: [7.5, -4.2, 0] });
              D.to('mama', 7.75, -0.55, { v: 2.0, face: -0.6 });
              D.A('neighbor').go(D.X + 8.6, -0.9, 1.4);
              D.look('you', 'mama');
              D.look('migo', 'mama');
              D.mood('you', 'joy');
              D.mood('migo', 'joy');
              D.mood('teacher', 'happy');
              await p;
              await D.wait(0.6);
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    outside(D);
    D.music('warm');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried';
    D.s.W.people('class');
    D.on({
      you: [-0.22, 0.6, 0.1, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [0.24, 0.8, -0.1, { mood: good ? 'joy' : 'worried' }],
      teacher: [-0.86, 0.22, 0.4, { mood: m }],
      mama: [0.66, 0.16, -0.35, { mood: m }],
      tonton: [1.14, 0.46, -0.5, { mood: good ? 'joy' : 'worried' }],
    });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['teacher', 'you', 'migo', 'mama', 'tonton'], { pad: 0.6, h: 1.75, y: 0.9 }));
    if (good) cheerNow(D, ['migo', 'tonton', 'mama', 'teacher']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['teacher', 'you', 'migo', 'mama', 'tonton'], { pad: 0.6, h: 1.75, y: 0.9 }), 0.8);
    await D.wait(1.2);
  },
};
function outside(D) {
  D.s.place('field');
  D.sky('sunny');
  D.music('play');
}
