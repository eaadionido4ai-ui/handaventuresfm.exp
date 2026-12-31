// How Lockdown at School is acted out. Every line of stories/story-lockdown.js has a place here, in order.
// Calm on purpose: no shaking, no sudden music, and nothing shown or heard of any danger. The camera stays with the class.
import { run, brisk, cheerNow, PI, toYou } from './acts.js';
const SIT = ['sit', { h: 0.02 }],
  A = -0.72; // the corner is seen from the left
const CORNER = {
  you: [2.34, 1.28, -0.75, { low: SIT }],
  tonton: [2.72, 1.7, -1.0, { low: SIT }],
  teacher: [2.02, 0.66, -0.55, { low: SIT }],
};
const shut = (D, now) => {
  const W = D.s.W;
  W.lit(false);
  W.shutT = 1;
  if (now) W.shut = 1;
  W.doorT = 0;
  D.sky('sunny', now ? 0 : 1.2, 'hush');
};
const corner = (D) => {
  const W = D.s.place('classroom');
  shut(D, true);
  D.music('hush');
  W.kids('corner');
  D.on(CORNER);
  D.put('sbag', 1.52, 0, 1.62, -0.5);
  for (const c of ['you', 'teacher', 'tonton']) D.mood(c, 'worried');
};
const ALLIN = { pad: 0.95, h: 1.35, y: 0.52, ang: A, up: 0.12 },
  PAIR = { pad: 0.82, h: 1.15, y: 0.52, ang: A, up: 0.06 };
const DOOR = (D, o) => D.free([-0.95, 1.2, 1.5], [-2.3, 1.02, -2.5], 38, o);
const court = (D) => {
  const W = D.s.place('field');
  W.court.visible = true;
  W.people('court');
  D.sky('sunny');
  D.music('soft');
  return W;
};

export default {
  cover(D) {
    const W = D.s.place('classroom');
    shut(D, true);
    W.kids('corner');
    D.on({
      you: [1.72, 1.55, -0.62, { low: SIT, mood: 'sure' }],
      tonton: [2.3, 1.8, -0.9, { low: SIT, mood: 'worried' }],
      teacher: [1.62, 0.78, -0.55, { low: SIT, mood: 'tender' }],
    });
    D.act('you', 'shh', { hold: true });
    D.look('you', 'cam');
    D.look('tonton', 'you');
    D.look('teacher', 'you');
    D.glow('a', { p: [0.6, 1.5, 3.2], c: '#ffe8c8', i: 3.0, d: 6 });
    D.cam(D.group(['you', 'tonton', 'teacher'], { pad: 1.05, h: 1.25, y: 0.5, ang: -0.66, up: 0.1, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Wednesday, 10:00 AM
    l_alert: {
      tone: 'quiet',
      aside: [
        [
          /\b(lock|barricade|block the door|kandado|isara|close the door)\b/,
          'I will lock the door. What should you do?',
        ],
      ],
      near: 'teacher',
      set(D) {
        const W = D.s.place('classroom');
        D.sky('sunny', 0, 'day');
        D.music('play');
        W.kids('chair');
        W.chairs[0].visible = W.chairs[1].visible = false;
        D.put('pot', 0.1, 0.665, 0.4);
        D.s.thing('pot').scale.setScalar(0.62);
        D.put('crayons', -0.22, 0.668, 0.46);
        D.put('papers', 1.08, 0.668, 0.4, 0.2);
        D.on({ you: [0.02, 0.98, 0.35], tonton: [0.82, 0.96, -0.5], teacher: [-1.5, -0.4, 0.9] });
        D.act('you', 'reach', { at: [0.08, 0.86, 0.56], dur: 3 });
        D.look('you', D.s.thing('pot').position);
        D.look('tonton', D.s.thing('pot').position);
        D.cam(
          D.free([0.75, 1.5, 7.0], [0.55, 1.08, -0.2], 38, {
            to: [
              [0.55, 1.3, 5.6],
              [0.45, 0.95, 0.1],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.music('hush');
          const u = D.V(0.45, 2.4, -2.4);
          for (const c of ['you', 'tonton', 'teacher']) {
            D.look(c, u);
            D.mood(c, 'surprised');
          }
          const p = say({ shot: D.free([0.55, 1.75, 0.8], [0.45, 2.22, -2.4], 36) });
          await D.wait(3.4);
          D.cam(D.two('you', 'tonton', { pad: 0.85, h: 1.55, y: 0.78 }));
          await p;
        },
        async (D, say) => {
          D.mood('teacher', 'sure');
          D.look('teacher', 'you');
          D.look('you', 'teacher');
          D.look('tonton', 'teacher');
          await say({
            shot: D.full('teacher', { w: 1.6, h: 1.85, abs: 0.15 }),
            act: 'point',
            ao: { at: [2.7, 0.9, 1.2] },
          });
        },
        async (D, say) => {
          D.look('tonton', D.V(1.2, 1.6, -2.4));
          D.look('you', 'tonton');
          await say({
            shot: D.two('you', 'tonton', { pad: 0.82, h: 1.5, y: 0.78 }),
            act: 'point',
            ao: { at: [1.2, 1.5, -2.4] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.cam(D.two('you', 'tonton', { pad: 0.82, h: 1.5, y: 0.78 }), 0.5);
      },
      ways: [
        {
          like: /corner|sulok|quiet|tahimik|sund|sunod|kinig|guro|maam|follow|teacher|titser|class|go with|sit|hide|tago/,
          bond: { teacher: 1, tonton: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.78, h: 1.4, y: 0.8 }), act: 'shh' });
            D.hands('you', 'tonton');
            D.to('tonton', 2.2, 1.25, { v: 1.0 });
            D.to('you', 1.6, 1.28, { v: 1.0 });
            await D.wait(0.9);
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              const T = D.A('teacher'),
                W = D.s.W;
              D.off('you', 'tonton');
              W.kids(null);
              T.pos.set(D.X - 1.85, 0, -1.35);
              D.to('teacher', -2.02, -1.85, { v: 1.0, face: 2.6, open: false });
              D.cam(DOOR(D));
              const p = say({ shot: null });
              await D.wait(0.8);
              D.act('teacher', 'reach', { at: [-2.02, 0.98, -2.42], dur: 1.0 });
              await D.wait(0.4);
              D.sfx('lock');
              await D.wait(0.7);
              D.cam(D.free([0.6, 1.35, 4.6], [0.2, 1.4, -1.6], 40), 0.9);
              D.to('teacher', -0.4, -1.45, { v: 1.4, face: 2.9, open: false });
              await D.wait(0.7);
              D.sfx('click');
              shut(D);
              D.sfx('cloth');
              await p;
              await D.wait(0.8);
            },
            async (D, say) => {
              corner(D);
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              await say({ shot: D.group(['teacher', 'you', 'tonton'], ALLIN), act: null });
            },
          ],
        },
        {
          like: /window|bintana|peek|silip|look|tingin|see|what's happening|curtain/,
          bond: { tonton: 1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: D.cu('you', { abs: 0.1, w: 1.15 }), act: 'nod' });
            await D.wait(1.1);
            D.cam(D.free([-0.75, 1.3, 5.6], [-0.62, 0.98, 0.4], 38));
            D.to('you', -1.15, 0.92, { v: brisk, face: -2.6, open: false });
            await p;
          },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                Y = D.A('you');
              W.kids('corner');
              D.s.hide('pot');
              D.off('tonton');
              Y.pos.set(D.X + 0.26, 0, -1.94);
              Y.path = null;
              Y.yaw = Y.yawT = 2.6;
              D.look('you', D.V(0.6, 1.5, -4));
              D.A('teacher').pos.set(D.X - 1.5, 0, -1.72);
              D.to('teacher', -0.42, -1.8, { v: 1.8, face: 1.0, open: false });
              D.cam(D.free([0.1, 1.28, 1.15], [-0.06, 1.05, -1.9], 42));
              await D.wait(1.0);
              D.face('you', -0.5);
              D.look('you', 'teacher');
              D.mood('you', 'surprised');
              await say({ shot: null, act: 'shh' });
            },
            async (D, say) => {
              const p = say({ shot: D.free([0.9, 1.35, 4.8], [0.7, 1.15, -0.8], 40) });
              D.off('you');
              D.A('teacher').pos.set(D.X - 1.9, 0, -1.7);
              D.to('teacher', -0.5, -1.62, { v: 1.2 });
              D.sfx('lock');
              await D.wait(0.8);
              D.sfx('click');
              shut(D);
              D.sfx('cloth');
              await D.wait(1.5);
              corner(D);
              D.look('you', 'teacher');
              D.look('teacher', 'you');
              D.mood('you', 'sad');
              D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN));
              await p;
              await D.wait(0.5);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:02 AM
    l_phone: {
      tone: 'quiet',
      frame: (D) => D.group(['teacher', 'you', 'tonton'], ALLIN),
      near: 'teacher',
      set(D) {
        corner(D);
        D.look('tonton', 'teacher');
        D.look('teacher', D.V(-2.3, 1, -2.4));
        D.cam(
          D.free([-1.4, 1.35, 5.4], [1.9, 0.75, 0.4], 38, {
            to: [
              [-0.7, 1.1, 4.6],
              [2.2, 0.6, 1.0],
            ],
            sec: 7,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.look('you', D.s.thing('sbag').position);
          D.mood('you', 'surprised');
          await say({ shot: D.free([0.35, 0.8, 3.25], [1.84, 0.42, 1.48], 36), c: '#5b6f94', y: 0.26 });
        },
        async (D, say) => {
          D.act('you', 'reach', { at: [1.62, 0.4, 1.62], dur: 1.2 });
          await D.wait(0.6);
          D.give('phone', 'you', { both: true, gap: 0.05, y: 0.42, z: 0.24, rx: -0.6 });
          D.s.thing('phone').userData.lit(true);
          D.glow('b', { on: 'you', c: '#cfe8ff', i: 0.13, d: 1.6 });
          D.look('you', D.s.thing('phone').position);
          await say({ shot: D.cu('you', { abs: A, w: 1.2, h: 1.0, dy: -0.14 }) });
        },
        async (D, say) => {
          await say({ shot: null, act: null });
        },
      ],
      hold(D) {
        D.cam(D.group(['you', 'teacher'], ALLIN), 0.5);
      },
      ways: [
        {
          like: /silent|silence|ignore|turn off|patay|off|put away|tago|mute|quiet/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: A, w: 1.2, h: 1.0, dy: -0.12 }), act: null });
            D.s.thing('phone').userData.lit(false);
            D.s.light.b = null;
            D.sfx('click', 0.4);
            D.toss('phone', [1.52, 0.34, 1.62], 0.45, { arc: 0.08 }).then(() => D.s.hide('phone'));
            await D.wait(0.5);
          },
          cues: [
            async (D, say) => {
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.mood('teacher', 'tender');
              await say({ shot: D.group(['teacher', 'you'], ALLIN), act: 'nod' });
            },
          ],
        },
        {
          like: /text|chat|message|reply|post|tell everyone|group|send|type|online/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: A, w: 1.2, h: 1.0, dy: -0.12 }), act: null });
          },
          cues: [
            async (D, say) => {
              let n = 0.5;
              D.s.free.ping = (dt) => {
                n -= dt;
                if (n < 0) {
                  n = 0.75;
                  D.sfx('vibe', 0.5);
                }
              };
              const p = say({ shot: D.cu('you', { abs: A + 0.5, w: 0.98, h: 0.86, dy: -0.15, push: 0.1 }) });
              await D.wait(2.0);
              D.mood('you', 'worried');
              await p;
              delete D.s.free.ping;
            },
            async (D, say) => {
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              const p = say({ shot: D.group(['teacher', 'you'], ALLIN), act: 'shake' });
              await D.wait(1.5);
              D.s.hide('phone');
              D.s.light.b = null;
              D.mood('you', 'sad');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:10 AM
    l_calm: {
      tone: 'quiet',
      frame: (D) => D.group(['teacher', 'you', 'tonton'], ALLIN),
      near: 'teacher',
      set(D) {
        corner(D);
        D.mood('tonton', 'sad');
        D.look('you', 'tonton');
        D.look('tonton', null);
        D.cam(D.two('you', 'tonton', PAIR));
      },
      cues: [
        async (D, say) => {
          await say({ shot: D.cu('tonton', { abs: A, w: 1.15 }), act: 'shiver' });
        },
        async (D, say) => {
          D.act('tonton', 'wipe', { dur: 2.4 });
          D.A('tonton').face.tearT = 1;
          D.look('teacher', 'tonton');
          await say({ shot: D.two('you', 'tonton', PAIR) });
        },
      ],
      hold(D) {
        D.cam(D.two('you', 'tonton', PAIR), 0.5);
      },
      ways: [
        {
          like: /breath|shh|hush|hinga|hold|hand|hawak|kamay|calm|comfort|hug|yakap|okay|together|here for/,
          bond: { tonton: 2 },
          you: async (D, say) => {
            D.look('tonton', 'you');
            D.act('you', 'breathe', { dur: 5 });
            D.act('tonton', 'breathe', { dur: 5, hold: false });
            await say({ shot: D.two('you', 'tonton', PAIR), act: null });
            await D.wait(0.8);
          },
          cues: [
            async (D, say) => {
              D.A('tonton').face.tearT = 0;
              D.mood('tonton', 'tender');
              await say({ shot: D.cu('tonton', { abs: A, w: 1.15 }), act: 'nod' });
            },
            async (D, say) => {
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.mood('you', 'happy');
              await say({ shot: D.group(['teacher', 'you', 'tonton'], ALLIN), act: 'heart' });
            },
          ],
        },
        {
          sure: /\b(stop (being|crying)|shut up|annoying|iyakin|(?<!not )a baby|you baby|mag baby|tigil)\b/,
          like: /baby|stop cry|iyakin|shut up|annoying|stop it|tigil/,
          bond: { tonton: -1 },
          you: async (D, say) => {
            D.look('tonton', 'you');
            await say({ shot: D.two('you', 'tonton', PAIR), act: null });
          },
          cues: [
            async (D, say) => {
              D.mood('tonton', 'lost');
              D.act('tonton', 'shiver', { dur: 3 });
              D.look('tonton', D.V(2, 0.1, 2.2));
              await say({ shot: D.cu('tonton', { abs: A, w: 1.15 }) });
            },
            async (D, say) => {
              const T = D.A('teacher');
              T.low('crawl', {});
              await D.wait(0.3);
              D.to('teacher', 2.02, 1.72, { v: 0.6, face: 0.9, open: false });
              D.cam(D.group(['you', 'tonton'], { ...ALLIN, pad: 1.2 }));
              await D.wait(1.5);
              T.low(...SIT);
              D.look('teacher', 'tonton');
              D.look('tonton', 'teacher');
              D.act('tonton', 'breathe', { dur: 4.4 });
              D.act('teacher', 'breathe', { dur: 4.4 });
              D.A('tonton').face.tearT = 0;
              D.mood('tonton', 'tender');
              D.mood('teacher', 'tender');
              D.mood('you', 'sad');
              await say({ shot: null });
              await D.wait(0.8);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:20 AM
    l_knock: {
      tone: 'quiet',
      frame: (D) => D.group(['teacher', 'you', 'tonton'], ALLIN),
      aside: [[/\b(who|sino)\b/, 'We can’t be sure who it is. What should we do?']],
      near: 'teacher',
      still: 2.2,
      set(D) {
        corner(D);
        D.look('you', 'tonton');
        D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN));
      },
      cues: [
        async (D, say) => {
          const d = D.V(-2.3, 1.0, -2.4);
          for (const c of ['you', 'teacher', 'tonton']) D.look(c, d);
          await say({ shot: DOOR(D), c: '#5b6f94', y: 0.64, shake: 0 });
        },
        async (D, say) => {
          await say({
            shot: DOOR(D, {
              to: [
                [-1.15, 1.18, 1.0],
                [-2.32, 1.02, -2.5],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          await say({ shot: D.cu('you', { abs: A, w: 1.15 }) });
        },
      ],
      hold(D) {
        D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN), 0.5);
      },
      ways: [
        {
          like: /quiet|tahimik|nahimik|teacher|titser|ma'am|maam|joy|decide|stay|wait|don't open|not open|no/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            D.look('you', 'teacher');
            D.look('teacher', 'you');
            await say({ shot: D.group(['teacher', 'you'], ALLIN), act: null });
          },
          cues: [
            async (D, say) => {
              await say({ shot: null, act: 'shake' });
            },
            async (D, say) => {
              D.look('teacher', D.V(-2.3, 1, -2.4));
              const p = say({ shot: DOOR(D) });
              await D.wait(2.0);
              D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN), 0.9);
              for (const c of ['you', 'tonton', 'teacher']) D.mood(c, 'tender');
              await p;
              await D.wait(0.5);
            },
          ],
        },
        {
          like: /unlock|open|buksan|let him|papasok|pasuk|door|pinto|jun|help him/,
          bond: { teacher: -1 },
          you: async (D, say) => {
            D.A('you').low(null);
            const p = say({ shot: D.cu('you', { abs: A, w: 1.2 }), act: null });
            await D.wait(0.9);
            D.to('you', 1.0, 0.9, { v: 1.5 });
            await p;
          },
          cues: [
            async (D, say) => {
              const Y = D.A('you');
              Y.pos.set(D.X - 1.05, 0, -0.9);
              D.to('you', -1.52, -1.96, { v: 1.5, face: -1.75, open: false });
              D.cam(D.free([-1.05, 1.15, 1.5], [-1.76, 0.95, -2.2], 38));
              const p = say({ shot: null });
              await D.wait(0.9);
              D.act('you', 'reach', { at: [-2.0, 0.95, -2.38], hold: true });
              D.look('you', D.V(-2.1, 1.0, -2.3));
              await p;
            },
            async (D, say) => {
              const T = D.A('teacher');
              T.low(null);
              T.pos.set(D.X + 0.1, 0, -1.78);
              T.yaw = T.yawT = -1.3;
              D.to('teacher', -0.86, -1.74, { v: 1.9, face: -0.75, open: false });
              D.cam(D.free([-0.85, 1.25, 1.9], [-1.2, 1.02, -1.9], 38));
              await D.wait(0.4);
              D.A('you').release();
              D.face('you', 0.75, false);
              D.look('you', 'teacher');
              D.mood('you', 'surprised');
              await say({ shot: null, act: 'open' });
            },
            async (D, say) => {
              D.A('you').release();
              D.hands('you', 'teacher');
              D.face('you', 0.7);
              D.face('teacher', -0.5);
              D.mood('teacher', 'tender');
              D.mood('you', 'sad');
              await say({ shot: D.two('you', 'teacher', { pad: 0.9, h: 1.8, y: 0.95 }) });
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:45 AM
    l_police: {
      tone: 'quiet',
      frame: (D) => D.group(['teacher', 'you', 'tonton'], ALLIN),
      near: 'teacher',
      still: 2.0,
      set(D) {
        corner(D);
        D.cam(DOOR(D));
      },
      cues: [
        async (D, say) => {
          for (const c of ['you', 'tonton', 'teacher']) D.look(c, D.V(-2.3, 1, -2.4));
          await say({ shot: null, c: '#5b6f94', sound: 'lock', y: 0.64 });
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 0.9;
          D.sfx('door');
          D.music('soft');
          D.on({ police: [-2.36, -3.1, 0.2], police2: [-2.36, -3.6, 0.2] });
          D.to('police', -1.34, -1.22, { v: 1.1, face: 0.5 });
          await D.wait(0.9);
          D.to('police2', -2.16, -1.66, { v: 1.0, face: 0.5 });
          await say({ shot: D.free([-0.75, 1.35, 3.1], [-1.72, 1.1, -1.7], 38) });
        },
        async (D, say) => {
          D.look('police', 'you');
          D.look('police2', 'you');
          await say({ shot: D.two('police', 'police2', { pad: 0.78, h: 1.9, y: 1.02, ang: 0.15 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', 'police');
        D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN), 0.5);
      },
      ways: [
        {
          like: /still|stay|hands|kamay|open|calm|listen|show|visible|don't move/,
          bond: { teacher: 1 },
          you: async (D, say) => {
            for (const c of ['you', 'tonton', 'teacher']) D.act(c, 'open', { hold: true });
            await say({ shot: D.group(['teacher', 'you', 'tonton'], ALLIN), act: null });
          },
          cues: [
            async (D, say) => {
              D.mood('police', 'happy');
              D.to('police', -0.98, 0.1, { v: 0.9, face: 0.6 });
              await say({ shot: D.full('police', { w: 1.5, h: 1.85, abs: 0.25 }), act: 'nod' });
              for (const c of ['you', 'tonton', 'teacher']) {
                D.A(c).release();
                D.mood(c, 'happy');
              }
              D.s.W.lit(true);
              D.sky('sunny', 1.0, 'day');
              D.sfx('click');
              D.cam(D.group(['teacher', 'you', 'tonton'], ALLIN), 0.8);
              await D.wait(1.2);
            },
          ],
        },
        {
          like: /run|takbo|jump|saved|officers|yakap|hug|go to|thank/,
          bond: { teacher: 0 },
          you: async (D, say) => {
            const Y = D.A('you');
            Y.low(null);
            const p = say({ shot: D.cu('you', { abs: A, w: 1.2 }), act: 'yay' });
            await D.wait(0.9);
            D.to('you', 1.25, 0.95, { v: run });
            await p;
          },
          cues: [
            async (D, say) => {
              D.A('you').go(D.X + 1.0, 0.92, 1.2);
              D.look('police', 'you');
              D.look('you', 'police');
              D.mood('you', 'surprised');
              await say({ shot: D.two('police', 'police2', { pad: 0.78, h: 1.9, y: 1.02, ang: 0.15 }), act: 'open' });
            },
            async (D, say) => {
              const Y = D.A('you');
              D.act('you', 'open', { dur: 2.2 });
              D.cam(D.free([-0.1, 1.15, 4.8], [1.35, 0.7, 0.9], 37));
              const p = say({ shot: null });
              await D.wait(1.7);
              D.to('you', 2.2, 1.28, { v: 1.4, face: -0.75 });
              await D.until(() => !Y.moving, 2.5);
              Y.low(...SIT);
              await p;
            },
            async (D, say) => {
              D.look('teacher', 'you');
              D.look('you', 'teacher');
              D.mood('teacher', 'tender');
              await say({ shot: D.group(['teacher', 'you', 'tonton'], ALLIN), act: null });
              D.mood('you', 'tender');
              D.s.W.lit(true);
              D.sky('sunny', 1.0, 'day');
              D.sfx('click');
              await D.wait(1.2);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 11:30 AM, at the covered court
    l_reunite: {
      near: 'teacher',
      set(D) {
        court(D);
        D.on({ you: [-0.3, 1.6, 0.2], tonton: [0.36, 1.4, -0.1], teacher: [1.05, 0.7, -0.4] });
        D.give('clip', 'teacher', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
        D.cam(
          D.free([0.4, 1.7, 9.8], [0.1, 2.3, -1.5], 44, {
            to: [
              [0.2, 1.35, 7.6],
              [0.1, 1.2, 0.2],
            ],
            sec: 7,
          }),
        );
      },
      cues: [
        async (D, say) => {
          for (const [c, x, z, f] of [
            ['you', -0.3, 0.75, 0.2],
            ['tonton', 0.36, 0.62, -0.1],
          ])
            D.to(c, x, z, { v: 0.6, face: f });
          await say({ shot: null });
        },
        async (D, say) => {
          D.s.W.people('court', 'parents');
          D.eyes(D.V(7.6, 1.2, -4));
          const p = say({ shot: null });
          await D.wait(1.8);
          D.cam(
            D.free([7.45, 1.5, 2.3], [7.62, 1.42, -4.4], 42, {
              to: [
                [7.5, 1.45, 1.5],
                [7.62, 1.36, -4.4],
              ],
              sec: 5,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.look('you', 'tonton');
          D.mood('tonton', 'joy');
          await say({
            shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.76 }),
            act: 'point',
            ao: { at: [5, 1.1, -2.6] },
          });
        },
      ],
      hold(D) {
        D.cam(D.group(['you', 'tonton', 'teacher'], { pad: 0.66, h: 1.75, y: 0.88 }), 0.5);
      },
      ways: [
        {
          like: /wait|hintay|check|teacher|titser|ma'am|maam|joy|mama|stay|court|list/,
          bond: { teacher: 1, tonton: 1 },
          you: async (D, say) => {
            D.face('you', 'tonton');
            await say({ shot: D.two('you', 'tonton', { pad: 0.78, h: 1.45, y: 0.76 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.on({ mama: [4.4, 0.3, -1.2, { mood: 'worried' }] });
              D.to('mama', 1.95, 0.42, { v: 1.5, face: -0.8 });
              D.look('teacher', D.s.thing('clip').position);
              const p = say({ shot: D.free([1.6, 1.4, 5.4], [1.45, 1.05, 0.2], 37) });
              await D.wait(2.0);
              D.look('teacher', 'mama');
              D.act('teacher', 'nod');
              await p;
            },
            async (D, say) => {
              D.look('you', 'mama');
              D.mood('you', 'joy');
              D.mood('mama', 'joy');
              D.look('tonton', 'mama');
              D.to('teacher', 1.3, -0.25, { v: 1.2, face: -0.4 });
              D.to('tonton', -0.92, 0.35, { v: 1.4, face: 0.6 });
              D.cam(D.free([0.45, 1.3, 6.0], [0.42, 1.0, 0.7], 37));
              await D.to('mama', 0.3, 1.0, { v: run, face: -1.0 });
              D.music('warm');
              D.face('you', 0.9);
              D.act('mama', 'hug', { with: 'you', hold: true });
              D.act('you', 'hug', { with: 'mama', hold: true });
              D.mood('mama', 'moved');
              await say({ shot: D.two('you', 'mama', { pad: 0.85, h: 1.65, y: 0.88 }), act: null });
            },
          ],
        },
        {
          like: /slip|sneak|gate|labas|go out|tonton|kuya|okay|let's go|run/,
          bond: { tonton: 1, teacher: -1 },
          you: async (D, say) => {
            const p = say({ shot: null, act: 'nod' });
            await D.wait(0.9);
            D.to('tonton', 3.0, 0.75, { v: 2.2 });
            D.to('you', 2.4, 0.85, { v: 2.2 });
            await p;
          },
          cues: [
            async (D, say) => {
              D.A('you').pos.set(D.X + 3.3, 0, 0.8);
              D.A('tonton').pos.set(D.X + 3.9, 0, 0.7);
              D.to('you', 4.02, 0.72, { v: 1.4, face: -0.7 });
              D.to('tonton', 4.56, 0.6, { v: 1.4, face: -0.7 });
              D.A('teacher').pos.set(D.X + 1.9, 0, 0.55);
              D.to('teacher', 3.18, 0.58, { v: 2.4, face: 0.8 });
              D.cam(D.free([3.7, 1.35, 6.6], [3.88, 1.02, 0.6], 38));
              await D.wait(0.8);
              D.look('you', 'teacher');
              D.look('tonton', 'teacher');
              D.mood('you', 'surprised');
              D.mood('tonton', 'surprised');
              await say({ shot: null, act: 'open' });
            },
            async (D, say) => {
              D.A('you').pos.set(D.X + 1.2, 0, 0.2);
              D.A('tonton').pos.set(D.X + 1.7, 0, 0.0);
              D.to('you', -0.3, 0.75, { v: 1.4, face: 0.4 });
              D.to('tonton', 0.3, 0.55, { v: 1.4, face: 0.2 });
              D.A('teacher').pos.set(D.X + 2.1, 0, -0.1);
              D.to('teacher', 0.96, 0.45, { v: 1.4, face: -0.4 });
              const p = say({ shot: D.free([0.5, 1.35, 6.6], [0.45, 0.98, 0.2], 38) });
              await D.wait(1.8);
              D.on({ mama: [3.6, 0.1, -1.2, { mood: 'happy' }] });
              D.to('mama', 1.62, 0.75, { v: 1.8, face: -0.9 });
              D.look('you', 'mama');
              D.mood('you', 'joy');
              D.cam(D.group(['you', 'tonton', 'teacher', 'mama'], { pad: 0.6, h: 1.8, y: 0.9 }), 0.8);
              await p;
              await D.wait(0.6);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 8:00 PM, at home
    l_feel: {
      near: 'migo',
      set(D) {
        const W = D.s.place('sala');
        D.sky('clear', 0, 'lit');
        D.music('soft');
        W.table.position.set(1.7, 0, -0.9);
        W.chairs[0].position.set(-2.3, 0, 0.7);
        W.chairs[1].position.set(2.4, 0, 0.1);
        D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
        D.on({
          you: [-0.3, 0.22, 0.2, { low: SIT, mood: 'sad' }],
          migo: [1.15, -0.35, -0.7],
          mama: [-1.25, -0.55, 0.7],
          papa: [0.75, -0.95, -0.3],
        });
        D.put('truck', 0.2, 0.02, 0.6, 0.5);
        D.look('papa', 'mama');
        D.look('mama', 'papa');
        D.cam(
          D.free([-0.1, 1.35, 6.2], [-0.05, 1.02, -0.5], 38, {
            to: [
              [-0.25, 1.05, 4.4],
              [-0.22, 0.72, 0],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          await D.to('migo', 0.22, 0.1, { v: 1.1, face: 'you' });
          D.pose('migo', ...SIT);
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.two('you', 'migo', { pad: 0.85, h: 1.15, y: 0.52 }), act: null });
        },
      ],
      hold(D) {
        D.cam(D.two('you', 'migo', { pad: 0.9, h: 1.2, y: 0.52 }), 0.5);
      },
      ways: [
        {
          like: /tell|sabihin|share|talk|mama|papa|feel|scared|takot/,
          bond: { mama: 1, papa: 1, migo: 1 },
          you: async (D, say) => {
            D.to('mama', -0.86, -0.05, { v: 1.2, face: 0.8 });
            D.to('papa', 0.62, -0.45, { v: 1.2, face: -0.5 });
            D.look('you', 'mama');
            D.look('mama', 'you');
            D.look('papa', 'you');
            await say({ shot: D.cu('you', { w: 1.1 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.mood('mama', 'tender');
              D.pose('mama', ...SIT);
              D.act('mama', 'heart', { dur: 3 });
              await say({ shot: D.group(['mama', 'you', 'migo'], { pad: 0.8, h: 1.5, y: 0.66 }), act: null });
            },
            async (D, say) => {
              D.mood('papa', 'tender');
              D.look('you', 'papa');
              D.mood('you', 'tender');
              D.music('warm');
              await say({
                shot: D.group(['mama', 'you', 'migo', 'papa'], { pad: 0.62, h: 1.8, y: 0.8 }),
                act: 'heart',
              });
            },
          ],
        },
        {
          like: /video|watch|online|youtube|search|look it up|phone|facebook|tiktok/,
          bond: { mama: 0 },
          you: async (D, say) => {
            D.give('phone', 'you', { both: true, gap: 0.05, y: 0.42, z: 0.24, rx: -0.6 });
            D.s.thing('phone').userData.lit(true);
            D.glow('b', { on: 'you', c: '#cfe8ff', i: 0.15, d: 1.6 });
            D.look('you', D.s.thing('phone').position);
            await say({ shot: D.cu('you', { w: 1.2, h: 1.0, dy: -0.12 }), act: null });
            D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 1.2, d: 7 });
            await D.wait(1.0);
          },
          cues: [
            async (D, say) => {
              await D.to('mama', -0.88, -0.02, { v: 1.2, face: 0.8 });
              D.pose('mama', ...SIT);
              D.look('mama', 'you');
              D.look('you', 'mama');
              const p = say({ shot: D.group(['mama', 'you', 'migo'], { pad: 0.8, h: 1.45, y: 0.62 }), act: null });
              await D.wait(3.0);
              D.s.thing('phone').userData.lit(false);
              D.s.hide('phone');
              D.s.light.b = null;
              D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
              D.mood('mama', 'tender');
              D.mood('you', 'tender');
              D.act('mama', 'hug', { with: 'you', dur: 2.5 });
              await p;
              await D.wait(0.6);
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = court(D);
    D.music('warm');
    W.people('court');
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried',
      P = k === 'door';
    D.on({
      you: [-0.2, 0.8, 0.1, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      tonton: [P ? -0.7 : 0.3, 0.66, P ? 0.2 : -0.1, { mood: good ? 'joy' : 'worried' }],
      teacher: [P ? -1.16 : -0.86, 0.3, 0.4, { mood: m }],
      mama: [P ? 0.98 : 0.86, 0.26, -0.4, { mood: m }],
    });
    if (P) D.on({ police: [0.42, 0.3, -0.35, { mood: 'neutral' }] });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(['teacher', 'you', 'tonton', 'mama'], { pad: 0.62, h: 1.8, y: 0.9 }));
    if (good) cheerNow(D, ['tonton', 'mama', 'teacher']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(D.group(['teacher', 'you', 'tonton', 'mama'], { pad: 0.62, h: 1.8, y: 0.9 }), 0.8);
    await D.wait(1.2);
  },
};
void PI;
