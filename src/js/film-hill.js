// How The Moving Hill is acted out. Every line of stories/story-landslide.js has a place here, in order.
// Distances are in meters from the middle of each set. The mud is only ever seen from a safe place, and nobody is near it when it comes down.
import { run, radioAt, flashes, cheerNow, toYou, cut, calm, TY, TZ, S, PI } from './acts.js';
import { up, mood } from './film-shake-home.js';
const FLOOR = ['sit', { h: 0.02 }],
  R = PI / 2,
  ALL = ['you', 'migo', 'papa', 'mama', 'lola'],
  KIDS = ['you', 'migo'],
  GEAR = { cape: true, boots: true },
  BOOTS = { boots: true };
const hill = (D, sky) => {
  const W = D.s.place('slope');
  D.sky(sky);
  return W;
};
// behind the house, where the signs are
const back = (D, sky = 'cloudy') => {
  const W = hill(D, sky);
  W.behind(true);
  W.crack.visible = true;
  W.tilt(1);
  return W;
};
const CRACK = (D, o) => D.free([11.9, 1.75, 2.1], [12.2, 0.0, -1.3], 46, o);
// around Papa's map
const MAP = [0.02, TY + 0.004, TZ + 0.02],
  OVER = (D) => D.free([0.02, 2.42, 1.42], [0.02, TY, TZ + 0.04], 38);
const table = (D) => {
  const W = D.s.W;
  W.table.position.set(0, 0, TZ);
  W.chairs[0].position.set(-1.7, 0, 0.2);
  W.chairs[1].position.set(1.7, 0, 0.2);
  const m = D.put('maphill', ...MAP, 0.02);
  m.userData.way(0);
  D.on({ papa: [0.38, -0.58, -0.15], you: [-0.32, -0.54, 0.15], migo: [-0.94, -0.1, 0.9], lola: [1.02, -0.3, -0.8] });
  D.off('tanod');
  D.hide('mega');
  const v = D.V(...MAP);
  for (const c of ['papa', 'you', 'migo', 'lola']) D.look(c, v);
  return m;
};
const draw = (D, sec) => {
  const m = D.s.thing('maphill').userData;
  return D.each(sec, (u) => m.way(u));
};
const lamp = (D) => D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.0, d: 7 });
// the children's room at night
const bed = (D, light = 'hush') => {
  const W = D.s.place('room');
  D.sky('night', 0, light);
  W.bedroom(true);
  calm(D);
  return W;
};
const inBed = (D, m) =>
  D.on({
    you: [-1.02, -0.02, 0.7, { low: ['sit', { h: 0.68 }], mood: m }],
    migo: [0.22, 0.3, 0.0, { low: ['sit', { h: 0.03 }], mood: m }],
  });
// the road at night, above the creek
const wet = (D) => {
  D.wear([...ALL, 'tonton', 'tanod'], GEAR);
};
const road = (D) => {
  const W = hill(D, 'night');
  W.people('road');
  W.behind(false);
  D.a.bed({ water: 0.35 });
  flashes(D, 8);
  wet(D);
  return W;
};
const off = (D) => {
  D.s.light.torch = null;
  D.s.drop('flashlight');
  D.hide('flashlight');
};
const CREEK = (D, o) => D.free([31.4, 2.6, 4.6], [31.4, -0.35, -2.6], 44, o);
const rush = (D, sec = 4.2) => {
  D.a.bed({ water: 1.3 });
  return D.each(sec, (u) => D.s.W.rush(0.02 + 0.98 * u));
};
// the hill comes down, seen from the side
const SLIDE = (D, o) => D.free([13.4, 3.2, 17.5], [8.9, 4.6, -8.0], 47, o);
const HIGH = {
  you: [16.34, -4.22, -0.1],
  migo: [16.76, -4.1, -0.2],
  papa: [17.16, -4.62, -0.3],
  mama: [15.88, -4.62, 0.2],
  lola: [17.62, -4.28, -0.4],
}; // about one meter above the road
const high = (D, m, back = false) => {
  const p = {};
  for (const c in HIGH) p[c] = [HIGH[c][0], HIGH[c][1], back ? -2.2 : HIGH[c][2], { mood: m, open: false }];
  D.on(p);
  D.look('mama', 'you');
};
const slide = (D, sec) => {
  const W = D.s.W;
  W.dust.set(0.45);
  D.sfx('slide');
  D.shake(0.5);
  return D.each(sec, (u) => W.slide(Math.max(0.01, u * u * (3 - 2 * u))));
};
// the street after it, in the morning
const after = (D, sky = 'morning') => {
  const W = hill(D, sky);
  W.slide(1);
  W.rope.visible = true;
  W.people('crew');
  return W;
};
const canal = (D, clean) => {
  const W = hill(D, 'sunny');
  W.people('plant');
  W.trash.visible = !clean;
  return W;
};
const oneBoot = (D) => {
  const c = D.A('you');
  D.wear('you', { bare: true });
  D.wear('you', BOOTS);
  const [a, b] = c.gear.boots[0],
    f = c.gear.feet[0];
  a.visible = b.visible = false;
  f[0].visible = false;
  f[1].visible = true;
  D.s.thing('boot').userData.paint(c.name === 'ate' ? '#e23d28' : '#2b59c3');
};

export default {
  cover(D) {
    const W = back(D, 'rainy');
    W.tape.visible = false;
    const x = 11.6;
    D.wear(ALL, { boots: true });
    D.on({
      you: [x - 0.32, 0.55, 0.1, { mood: 'sure' }],
      migo: [x + 0.16, 0.7, -0.05, { mood: 'worried' }],
      papa: [x - 0.94, 0.25, 0.32, { mood: 'worried' }],
      mama: [x + 0.64, 0.25, -0.3, { mood: 'worried' }],
      lola: [x + 1.18, 0.35, -0.45, { mood: 'worried' }],
    });
    const w = D.V(14, 2.6, -3);
    for (const c of ['papa', 'mama', 'lola']) D.look(c, w);
    D.look('you', 'cam');
    D.look('migo', 'you');
    D.cam(D.wide(x + 0.1, 0.2, { w: 2.85, h: 1.95, y: 0.95, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Monday, 4:30 PM
    m_crack: {
      near: 'migo',
      set(D) {
        back(D, 'cloudy');
        D.music('play');
        D.wear(KIDS, BOOTS);
        D.put('ball', 10.62, 0.75, 0.72);
        D.on({
          you: [10.2, 0.62, 0.9, { mood: 'joy', open: false }],
          migo: [11.36, 0.62, -0.9, { mood: 'joy', open: false }],
        });
        D.look('you', D.s.thing('ball').position);
        D.look('migo', D.s.thing('ball').position);
        let k = 0,
          a = false;
        D.s.free.play = (dt) => {
          k -= dt;
          if (k > 0) return;
          k = 1.15;
          a = !a;
          D.act(a ? 'you' : 'migo', 'throw', { dur: 0.5 });
          D.toss('ball', [a ? 11.12 : 10.46, 0.55, 0.72], 0.6, { arc: 0.22, spin: [0, 0, a ? -5 : 5] });
        };
        D.cam(
          D.free([10.5, 1.75, 8.2], [10.78, 1.1, -0.4], 42, {
            to: [
              [10.7, 1.55, 6.8],
              [10.8, 0.9, -0.4],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          await say({ shot: null });
        },
        async (D, say) => {
          delete D.s.free.play;
          D.music('soft');
          D.toss('ball', [11.3, 0.115, 0.05], 0.5, { arc: 0.1 });
          D.to('migo', 11.72, -0.35, { v: run, face: 0.3 });
          await D.wait(0.7);
          D.look('migo', D.V(12.4, 0, -1.3));
          D.look('you', 'migo');
          D.mood('migo', 'surprised');
          const p = say({
            shot: D.free([11.5, 1.35, 3.6], [11.75, 0.72, -0.6], 41),
            act: 'point',
            ao: { at: [12.4, 0.1, -1.25], hold: true },
          });
          await D.wait(1.9);
          D.cam(CRACK(D));
          await p;
          D.A('migo').release();
        },
        async (D, say) => {
          D.mood('you', 'worried');
          D.eyes(D.V(13.7, 1.8, -2.3));
          await say({
            shot: D.free([12.1, 1.55, 4.6], [12.4, 0.75, -2.0], 46, {
              to: [
                [13.5, 1.55, 5.0],
                [14.05, 1.35, -2.2],
              ],
              sec: 3.5,
            }),
          });
        },
        async (D, say) => {
          D.on({ you: [11.05, 0.05, 0.35, { mood: 'worried' }] });
          D.look('you', D.V(13.7, 1.8, -2.3));
          await say({ shot: D.cu('you', { abs: 0.12, w: 1.05 }), act: 'think' });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.look('migo', 'you');
        D.cam(D.free([11.4, 1.35, 4.6], [11.42, 0.8, -0.3], 42), 0.6);
      },
      ways: [
        {
          like: /\btell\b|papa|\bkeep away|\baway\b|lumayo|layo|sabihin|isumbong|sumbong|don.t go|huwag|\bwag\b|careful|ingat|delikado|barangay/,
          bond: { papa: 1, migo: 1 },
          you: async (D, say) => {
            D.hands('you', 'migo');
            await say({ shot: null, act: 'shake' });
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              D.on({
                papa: [9.4, -0.05, 0.9, { open: false, mood: 'worried' }],
                you: [10.92, 0.1, -0.6, { mood: 'worried' }],
                migo: [11.42, 0.2, -0.7, { mood: 'worried' }],
              });
              D.to('papa', 10.3, -0.05, { v: 1.8, face: 0.7 });
              D.look('papa', D.V(12.4, 0.2, -1.3));
              D.look('you', 'papa');
              D.look('migo', 'papa');
              await D.wait(0.5);
              const p = say({
                shot: D.group(['papa', 'you', 'migo'], { pad: 0.7, h: 1.8, y: 0.92 }),
                act: 'point',
                ao: { at: [13.6, 1.6, -2.2], dur: 2.2 },
              });
              await D.wait(2.7);
              D.give('phone', 'papa', { hand: 'R', x: -0.12, y: 1.2, z: 0.18, rx: -0.2 });
              D.look('papa', 'you');
              await p;
            },
            async (D, say) => {
              D.s.hide('phone');
              const W = D.s.W;
              W.tape.visible = true;
              D.on({
                tanod: [12.7, 0.1, -0.3, { mood: 'sure' }],
                papa: [10.55, 0.25, 0.7, { mood: 'worried' }],
                you: [11.1, 0.55, 0.6, { mood: 'neutral' }],
                migo: [11.58, 0.66, 0.5, { mood: 'neutral' }],
              });
              D.eyes('tanod');
              D.look('tanod', D.V(13.1, 0.6, -0.3));
              D.act('tanod', 'tug', { at: [13.1, 0.7, -0.3], dur: 4 });
              await say({ shot: D.free([12.0, 1.65, 6.8], [12.0, 0.95, -0.6], 42) });
            },
          ],
        },
        {
          like: /\bjump|\bgame|talon|tumalon|lundag|laro|\brace|play|\bfun\b|hop\b|sayaw|karera/,
          bond: { migo: 1, papa: -1 },
          you: { act: 'hop' },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                y = D.A('you');
              D.off('migo');
              D.on({
                migo: [11.1, -0.15, 0.6, { mood: 'joy' }],
                you: [11.7, 0.35, PI - 0.4, { open: false, mood: 'joy' }],
              });
              D.look('migo', 'you');
              D.cam(D.free([12.2, 1.7, 4.6], [12.0, 0.62, -0.9], 43));
              const p = say({ shot: null });
              await D.to('you', 12.0, -0.72, { v: run });
              y.yawT = PI - 0.15;
              W.free = true;
              const a = y.pos.clone(),
                b = D.V(12.1, 0, -1.92);
              D.act('you', 'hop');
              await D.each(0.62, (u) => {
                y.pos.lerpVectors(a, b, u);
                y.pos.y = 0.42 * 4 * u * (1 - u);
              });
              D.sfx('thud');
              D.shake(0.6);
              D.each(0.5, (u) => {
                y.pos.y = -0.1 * u;
              });
              y.yawT = 0.3;
              D.mood('you', 'afraid');
              D.mood('migo', 'afraid');
              D.act('you', 'stumble', { dur: 2.6 });
              D.cam(D.free([12.35, 1.35, 2.9], [12.15, 0.4, -1.7], 43), 0.6);
              await p;
            },
            async (D, say) => {
              D.on({ papa: [9.8, -0.15, 1.0, { open: false, mood: 'afraid' }] });
              const y = D.A('you');
              y.release();
              D.look('you', 'papa');
              D.to('papa', 11.25, -0.38, { v: 2.8, face: 0.8 });
              D.look('papa', 'you');
              D.off('migo');
              await D.wait(0.5);
              await say({ shot: D.free([11.5, 1.45, 4.6], [11.72, 0.95, -0.9], 42), act: 'open' });
            },
            async (D, say) => {
              const y = D.A('you');
              y.pos.y = 0;
              D.s.W.free = false;
              D.on({
                papa: [10.95, 0.3, 0.3, { mood: 'worried' }],
                you: [11.45, 0.42, -0.4, { mood: 'worried' }],
                migo: [11.92, 0.5, -0.6, { mood: 'worried' }],
              });
              D.hands('papa', 'you');
              D.look('you', 'papa');
              D.look('migo', 'papa');
              const p = say({ shot: D.group(['papa', 'you', 'migo'], { pad: 0.7, h: 1.8, y: 0.92 }) });
              await D.wait(1.5);
              D.handsEnd();
              D.give('phone', 'papa', { hand: 'R', x: -0.12, y: 1.2, z: 0.18, rx: -0.2 });
              D.look('papa', D.V(13.4, 1.6, -2.2));
              D.act('papa', 'talkL');
              await p;
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Monday, 6:00 PM
    m_way: {
      near: 'papa',
      set(D) {
        const W = D.s.place('sala');
        D.sky('rainy', 0, 'lit');
        lamp(D);
        calm(D);
        W.table.position.set(-1.45, 0, -0.75);
        W.chairs[0].position.set(-2.3, 0, -0.3);
        W.chairs[1].position.set(-1.9, 0, 0.5);
        W.doorT = W.doorK = 1;
        D.music('hush');
        D.put('bag', -0.3, 0, -1.55, 0.2);
        D.wear('tanod', { cape: true });
        D.on({
          tanod: [1.48, -2.02, -0.25, { mood: 'worried' }],
          papa: [0.62, -1.22, 0.9, { open: false, mood: 'worried' }],
          you: [0.08, -0.78, 0.9, { open: false }],
          migo: [-0.42, -0.56, 0.9, { open: false }],
          lola: [-1.0, -0.62, 0.8, { open: false, mood: 'worried' }],
        });
        D.eyes('tanod');
        D.look('tanod', 'papa');
        D.cam(D.free([0.72, 1.45, 3.9], [0.95, 1.08, -1.6], 40));
      },
      cues: [
        async (D, say) => {
          await say({ shot: null, act: 'open' });
        },
        async (D, say) => {
          D.s.W.doorT = 0;
          D.music('soft');
          table(D);
          D.act('papa', 'reach', { at: [0.18, TY + 0.06, TZ + 0.02], dur: 2.2 });
          D.sfx('page');
          const p = say({ shot: D.free([0.02, 1.78, 3.5], [0.02, 0.92, -0.2], 38) });
          await D.wait(1.9);
          D.cam(OVER(D), 0.7);
          await p;
        },
        async (D, say) => {
          const p = say({ shot: D.free([0.05, 1.45, 3.4], [0.08, 0.98, -0.2], 38), act: 'talkB' });
          await D.wait(2.3);
          D.act('papa', 'reach', { at: [-0.05, TY + 0.06, TZ - 0.06], dur: 1.8 });
          D.cam(OVER(D), 0.6);
          await D.wait(2.6);
          D.look('papa', 'you');
          D.look('you', 'papa');
          D.cam(D.two('you', 'papa', { pad: 0.8, h: 1.6, y: 0.92 }), 0.6);
          await p;
        },
      ],
      hold(D) {
        D.look('you', D.V(...MAP));
        D.look('papa', 'you');
        D.cam(D.free([0.02, 1.62, 3.3], [0.02, 0.92, -0.2], 38), 0.6);
      },
      ways: [
        {
          sure: /\b(?:far from|malayo)\b/,
          like: /\blong\b|main road|\bfar\b|highway|mahaba|malayo|\bmain\b|pangunahin|kalsada|\bsafe|ligtas|\bnot the creek/,
          bond: { papa: 2 },
          you: async (D, say) => {
            D.act('you', 'reach', { at: [0.18, TY + 0.05, TZ + 0.1], dur: 1.8 });
            await say({ shot: D.two('you', 'papa', { pad: 0.8, h: 1.6, y: 0.92 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('lola', 'papa');
              await say({ shot: D.two('you', 'papa', { pad: 0.8, h: 1.6, y: 0.92 }), act: 'yay' });
            },
            async (D, say) => {
              D.look('you', D.V(...MAP));
              D.give('marker', 'you', { hand: 'R', y: 0.74, z: 0.3 });
              D.act('you', 'reach', { at: [0.14, TY + 0.05, TZ + 0.06], dur: 2.4 });
              D.sfx('cloth', 0.5);
              D.cam(OVER(D), 0.4);
              draw(D, 1.9);
              const p = say({ shot: null });
              await D.wait(2.7);
              D.s.hide('marker');
              D.off('papa', 'migo', 'lola');
              D.on({ you: [0.55, -1.3, 0.9, { open: false, mood: 'happy' }] });
              D.look('you', null);
              D.give('bag', 'you', { hand: 'R', y: 0.34, off: [-0.02, -0.34, 0.02] });
              D.cam(D.free([0.95, 1.35, 3.0], [0.98, 0.8, -1.6], 41));
              await D.to('you', 0.86, -1.62, { v: 1.1, face: 0.4 });
              D.s.drop('bag');
              D.put('bag', 1.08, 0, -1.78, 0.15);
              D.sfx('tap');
              await p;
            },
          ],
        },
        {
          like: /\bshort|faster|\bfast\b|\bcreek\b|maikli|mabilis|bilis|\bsapa\b|malapit|shortcut|\bnear/,
          bond: { papa: 0, lola: -1 },
          you: async (D, say) => {
            D.act('you', 'reach', { at: [-0.1, TY + 0.05, TZ - 0.06], dur: 1.8 });
            await say({ shot: D.two('you', 'papa', { pad: 0.8, h: 1.6, y: 0.92 }), act: null });
          },
          cues: [
            async (D, say) => {
              D.look('lola', 'you');
              D.look('you', 'lola');
              D.look('papa', 'lola');
              await say({ shot: D.cu('lola', { abs: -0.25, w: 1.25, h: 1.05 }), act: 'shake' });
            },
            async (D, say) => {
              D.look('papa', D.V(...MAP));
              D.look('you', D.V(...MAP));
              D.give('marker', 'papa', { hand: 'R', y: 0.94, z: 0.34 });
              D.act('papa', 'reach', { at: [0.14, TY + 0.05, TZ + 0.06], dur: 2.4 });
              D.sfx('cloth', 0.5);
              D.cam(OVER(D), 0.4);
              draw(D, 1.9);
              await say({ shot: null });
              D.s.hide('marker');
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Monday, 9:00 PM
    m_night: {
      tone: 'tense',
      near: 'migo',
      still: 1.4,
      set(D) {
        bed(D);
        D.music('hush');
        flashes(D, 8);
        inBed(D, 'sleepy');
        D.put('stool', -0.28, 0, -1.2);
        radioAt(D, -0.28, 0.3, -1.2, 0.1);
        D.glow('b', { p: [0.4, 1.8, 1.6], c: '#a9bcff', i: 1.7, d: 6 });
        D.cam(
          D.free([-0.75, 1.5, 4.4], [-0.45, 0.98, -0.6], 44, {
            to: [
              [-0.45, 1.25, 3.7],
              [-0.4, 0.72, -0.2],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          await say({ shot: null });
        },
        async (D, say) => {
          D.sfx('static');
          const p = say({ shot: D.on3('radio', { w: 0.9, h: 0.85, up: 0.18, ang: -0.12 }) });
          await D.wait(3.2);
          D.look('you', D.s.thing('radio').position);
          D.look('migo', D.s.thing('radio').position);
          D.cam(D.free([-0.45, 1.25, 3.9], [-0.4, 0.72, -0.2], 43));
          await p;
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 1;
          D.sfx('door');
          D.on({ mama: [0.92, -1.72, -0.4, { mood: 'worried' }] });
          D.glow('a', { p: [0.7, 1.9, -0.6], c: '#ffdca0', i: 3.4, d: 6 });
          D.to('mama', 0.58, -0.92, { v: 1.6, face: -0.4 });
          D.look('mama', 'you');
          D.look('you', 'mama');
          D.look('migo', 'mama');
          mood(D, 'surprised', ...KIDS);
          await say({ shot: D.free([0.1, 1.45, 3.3], [0.42, 1.0, -1.0], 42), act: 'open' });
        },
        async (D, say) => {
          D.mood('migo', 'sleepy');
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.mood('you', 'neutral');
          await say({ shot: D.free([0.15, 0.95, 3.1], [0.16, 0.52, 0.2], 38), act: 'cheeks' });
        },
      ],
      hold(D) {
        const y = D.A('you');
        y.low(null);
        y.pos.set(D.X - 0.42, 0, 0.42);
        D.face('you', 0.5);
        D.look('you', 'migo');
        D.look('mama', 'you');
        D.cam(D.free([0.05, 1.3, 3.9], [0.12, 0.78, -0.4], 43), 0.5);
      },
      ways: [
        {
          sure: /\bleave (?:now|tonight|right away|at once)\b/,
          like: /get up|leave|go now|\btonight|\bnow\b|bangon|gumising|gising|\balis|umalis|\btara\b|lumikas|ngayon|let.s go|wake/,
          bond: { mama: 1, migo: 1 },
          you: async (D, say) => {
            await say({ shot: null, act: 'open' });
          },
          cues: [
            async (D, say) => {
              cut(D, 'sala', 'night', 'lit', {});
              const W = D.s.W;
              lamp(D);
              W.table.position.set(-1.5, 0, -0.6);
              W.chairs[0].position.set(-2.3, 0, -0.2);
              W.chairs[1].position.set(-1.9, 0, 0.6);
              D.wear(ALL, GEAR);
              D.put('bag', 1.02, 0, -1.72, 0.15);
              D.music('tense');
              D.on({
                mama: [1.38, -1.62, 0.2, { mood: 'sure' }],
                papa: [0.72, -1.2, 0.7, { open: false, mood: 'sure' }],
                you: [0.02, -0.52, 0.5],
                migo: [-0.46, -0.36, 0.5],
                lola: [-0.9, -0.8, 0.6, { mood: 'worried' }],
              });
              D.eyes('mama');
              const p = say({ shot: D.free([0.35, 1.5, 4.6], [0.42, 1.02, -0.8], 42) });
              await D.wait(1.5);
              D.act('mama', 'reach', { at: [1.5, 1.0, -2.3], dur: 1.0 });
              await D.wait(0.5);
              W.doorT = 1;
              D.sfx('door');
              await D.wait(0.4);
              D.act('papa', 'pick', { dur: 0.8 });
              await D.wait(0.5);
              D.give('bag', 'papa', { hand: 'R', y: 0.5, off: [-0.03, -0.34, 0.02] });
              await p;
            },
            async (D, say) => {
              D.on({ mama: [0.42, -0.62, -0.6, { mood: 'happy' }] });
              D.off('lola');
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.look('migo', 'mama');
              await say({ shot: D.group(['migo', 'you', 'mama'], { pad: 0.7, h: 1.75, y: 0.9 }), act: 'heart' });
            },
          ],
        },
        {
          sure: /\bleave\b.*\bmorning\b/,
          like: /\bsleep|\bmorning|tulog|matulog|umaga|bukas|later|mamaya|antok|\bstay\b|\brest\b/,
          bond: { mama: -1 },
          you: async (D, say) => {
            D.mood('you', 'sleepy');
            await say({ shot: null, act: 'cheeks' });
          },
          cues: [
            async (D, say) => {
              D.off('mama');
              D.s.W.doorT = 0;
              D.s.light.a = null;
              D.s.env.lampA.intensity = 0;
              D.s.hide('radio');
              D.hide('stool');
              inBed(D, 'sleepy');
              D.music('hush');
              D.cam(D.free([-0.45, 1.35, 4.1], [-0.4, 0.75, -0.2], 43));
              const p = say({ shot: null });
              await D.wait(1.7);
              D.sfx('crack');
              D.shake(1.4);
              mood(D, 'afraid', ...KIDS);
              for (const c of KIDS) D.act(c, 'wobble', { dur: 1.6 });
              D.look('you', D.V(0.9, 1.6, -1.8));
              D.look('migo', 'you');
              await D.wait(1.1);
              D.sfx('rumble', 0.6);
              await p;
            },
            async (D, say) => {
              cut(D, 'sala', 'night', 'hush', {});
              const W = D.s.W;
              W.table.position.set(-1.5, 0, -0.6);
              W.chairs[0].position.set(-2.3, 0, -0.2);
              W.chairs[1].position.set(-1.9, 0, 0.6);
              D.music('storm');
              D.wear(ALL, { cape: true });
              D.glow('a', { p: [0.7, 1.9, 0.2], c: '#a9bcff', i: 3.0, d: 7 });
              D.on({
                papa: [1.3, -1.82, PI - 0.3, { open: false, mood: 'afraid' }],
                you: [0.42, -0.98, 0.9, { open: false, mood: 'afraid' }],
                migo: [-0.02, -0.72, 0.9, { open: false, mood: 'afraid' }],
                mama: [0.02, -1.42, 0.9, { open: false, mood: 'afraid' }],
              });
              D.act('papa', 'tug', { at: [1.55, 0.95, -2.3], hold: true });
              let t = 0;
              D.s.cam.rum = 0.12;
              D.s.free.jam = (dt) => {
                t += dt;
                W.doorK = 0.03 * Math.abs(S(t * 6));
              };
              D.eyes('papa', 'you', 'migo', 'mama');
              D.sfx('thud', 0.6);
              await say({ shot: D.free([0.7, 1.45, 3.1], [0.82, 1.02, -1.6], 42), act: null });
            },
            async (D, say) => {
              delete D.s.free.jam;
              D.s.cam.rum = 0;
              cut(D, 'slope', 'night', null, {});
              const W = D.s.W;
              flashes(D, 7);
              D.wear(ALL, { cape: true });
              D.on({ papa: [-2.15, -0.92, 0.1, { mood: 'afraid' }] });
              W.doorT = 1;
              W.glow.visible = true;
              D.sfx('crash', 0.5);
              D.shake(0.6);
              const p = say({ shot: D.free([-0.9, 1.65, 7.2], [-1.45, 1.05, 0.0], 42) });
              D.to('papa', -2.9, 0.75, { v: 2.2, face: 0.8 });
              for (const [c, x, z, w] of [
                ['you', -0.95, 1.25, 0.5],
                ['migo', -1.45, 1.45, 0.95],
                ['mama', -0.35, 0.85, 1.4],
                ['lola', -1.95, 1.0, 1.9],
              ])
                D.wait(w).then(() => {
                  D.on({ [c]: [-2.15, -0.92, 0.3, { mood: 'afraid' }] });
                  D.to(c, x, z, { v: c === 'lola' ? 1.6 : 2.2, face: 0.2 });
                });
              await p;
              await D.wait(0.6);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:00 PM
    m_creek: {
      tone: 'tense',
      near: 'tonton',
      still: 1.2,
      set(D) {
        road(D);
        D.music('storm');
        const l = {
            you: [29.1, 1.55],
            migo: [28.6, 1.75],
            papa: [27.9, 2.15],
            lola: [27.4, 1.95],
            mama: [26.8, 1.65],
            tonton: [29.7, 1.35],
            tanod: [30.6, 2.2],
          },
          m = {};
        for (const c in l) m[c] = [l[c][0], l[c][1], R, { open: false, mood: 'worried' }];
        D.on(m);
        D.hands('papa', 'lola');
        D.give('flashlight', 'tanod', { hand: 'R', z: 0.26 });
        D.torch('flashlight', () => {
          const p = D.A('tanod').pos;
          return D.V(p.x - D.X + 2.4, 0.1, 1.9);
        });
        for (const c in l) {
          D.A(c).lookAt(null);
          D.to(c, l[c][0] + 1.5, l[c][1], { v: 0.7 });
        }
        D.glow('a', { p: [30.6, 2.6, 4.4], c: '#ffe8b8', i: 2.6, d: 8 });
        D.cam(
          D.free([29.3, 1.85, 8.6], [29.6, 1.05, 0.6], 43, {
            to: [
              [31.0, 1.9, 8.0],
              [31.0, 0.95, 0.4],
            ],
            sec: 5.5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.6);
          D.cam(CREEK(D), 1.0);
          await p;
          await D.wait(0.5);
        },
        async (D, say) => {
          D.handsEnd();
          off(D);
          D.off('papa', 'mama', 'lola', 'migo');
          D.on({
            tonton: [31.35, 0.1, PI - 0.3, { open: false, mood: 'surprised' }],
            you: [30.75, 0.45, 2.3, { open: false, mood: 'worried' }],
          });
          D.A('tonton').lookAt(null);
          const p = say({
            shot: D.free([30.9, 1.95, 3.7], [31.25, 0.3, -1.6], 45),
            act: 'point',
            ao: { at: [31.8, -0.9, -2.9], hold: true },
          });
          await D.wait(2.4);
          D.cam(
            D.free([31.2, 2.3, 2.2], [31.6, -0.75, -2.9], 44, {
              to: [
                [31.8, 2.3, 2.2],
                [32.4, -0.75, -2.9],
              ],
              sec: 4,
            }),
          );
          await p;
          D.A('tonton').release();
        },
        async (D, say) => {
          D.on({ tonton: [31.3, 0.62, -0.5, { mood: 'happy' }], you: [30.72, 0.82, 0.55, { mood: 'worried' }] });
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          await say({
            shot: D.two('you', 'tonton', { pad: 0.85, h: 1.5, y: 0.78 }),
            act: 'point',
            ao: { at: [31.9, -0.6, -2.6] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.free([31.0, 1.6, 5.2], [31.02, 0.72, 0.3], 42), 0.5);
      },
      ways: [
        {
          like: /tanod|\btell\b|\bstay\b|\baway\b|block|sabihin|isumbong|lumayo|\blayo\b|huwag|\bwag\b|move back|umatras|\batras\b|barado|nakabara|harang/,
          bond: { tanod: 1, tonton: 1 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              D.on({ tanod: [29.9, 0.95, 0.9, { open: false, mood: 'worried' }] });
              D.to('tanod', 30.12, 0.9, { v: 1.4, face: 0.7 });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              await say({ shot: D.group(['tanod', 'you', 'tonton'], { pad: 0.7, h: 1.85, y: 0.95 }), act: 'open' });
            },
            async (D, say) => {
              mood(D, 'afraid', 'you', 'tonton');
              D.eyes(D.V(33, -0.4, -3));
              for (const [c, x] of [
                ['tanod', 30.1],
                ['you', 30.75],
                ['tonton', 31.35],
              ]) {
                D.A(c).yawT = 0.1;
                D.to(c, x, 2.3, { v: 1.1, face: 0.2 });
              }
              const p = say({ shot: D.free([30.7, 1.75, 7.4], [30.75, 0.85, 0.8], 42) });
              await D.wait(1.7);
              D.sfx('roar', 0.8);
              D.shake(0.5);
              D.cam(D.free([30.6, 2.9, 4.2], [31.0, -0.5, -2.8], 47));
              rush(D, 4.2);
              await p;
              await D.wait(1.6);
            },
          ],
        },
        {
          like: /\bclimb|\bdown\b|\blook\b|\bbaba\b|bumaba|tingnan|silip|\bsee\b|\bquick\b|explore|\bstones?\b|\bbato|sapa/,
          bond: { tonton: 1, tanod: -1 },
          you: { act: 'nod' },
          cues: [
            async (D, say) => {
              D.on({
                you: [31.05, -2.35, 2.6, { open: false, mood: 'surprised' }],
                tonton: [31.7, -2.45, 3.5, { open: false, mood: 'joy' }],
              });
              for (const c of ['you', 'tonton']) D.A(c).lookAt(null);
              D.act('you', 'crouch', { dur: 1.8 });
              const p = say({ shot: D.free([31.3, 2.45, 1.7], [31.4, -0.8, -2.5], 45) });
              await D.wait(2.7);
              D.sfx('rumble', 0.9);
              D.shake(0.9);
              D.s.cam.rum = 0.18;
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'afraid');
                D.A(c).yawT = c === 'you' ? 0.3 : -0.3;
                D.act(c, 'wobble', { dur: 2.4 });
              }
              await p;
            },
            async (D, say) => {
              D.on({ tanod: [30.35, -0.3, 1.7, { open: false, mood: 'afraid' }] });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              await say({
                shot: D.free([31.6, 2.7, 3.6], [30.95, -0.15, -1.5], 45),
                act: 'reach',
                ao: { at: [30.95, -0.2, -1.6], hold: true },
              });
            },
            async (D, say) => {
              D.s.cam.rum = 0;
              D.A('tanod').release();
              D.on({
                tanod: [30.15, 0.95, 0.6, { mood: 'afraid' }],
                you: [30.8, 0.55, 0.2, { mood: 'afraid' }],
                tonton: [31.4, 0.62, -0.2, { mood: 'afraid' }],
              });
              D.hands('tanod', 'you');
              for (const [c, x] of [
                ['tanod', 30.1],
                ['you', 30.75],
                ['tonton', 31.35],
              ])
                D.to(c, x, 2.25, { v: 1.4, face: 0.2 });
              const p = say({ shot: D.free([30.7, 1.75, 7.2], [30.75, 0.85, 0.8], 42) });
              await D.wait(1.6);
              D.handsEnd();
              D.sfx('roar', 0.8);
              D.shake(0.6);
              D.cam(D.free([30.6, 2.9, 4.2], [31.0, -0.5, -2.8], 47));
              rush(D, 3.8);
              await p;
              await D.wait(1.6);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 10:10 PM
    m_slide: {
      tone: 'tense',
      near: 'papa',
      still: 1.0,
      set(D) {
        const W = hill(D, 'night');
        wet(D);
        D.music('storm');
        flashes(D, 9);
        D.glow('a', { p: [13.4, 2.8, 5.0], c: '#ffe8b8', i: 2.8, d: 8 });
        D.glow('b', { p: [9.4, 8.0, 3.5], c: '#c3d0ff', i: 9.0, d: 26 });
        D.on({
          you: [12.95, 2.1, -0.2, { mood: 'worried' }],
          migo: [13.42, 2.3, -0.2, { mood: 'worried' }],
          papa: [12.35, 1.75, 0.2, { mood: 'worried' }],
          mama: [13.95, 1.8, -0.4, { mood: 'worried' }],
          lola: [14.45, 2.05, -0.5, { mood: 'worried' }],
        });
        W.slide(0);
        D.cam(D.free([12.9, 1.75, 8.8], [12.95, 1.05, 1.6], 42));
      },
      cues: [
        async (D, say) => {
          D.eyes(D.V(8.6, 7, -14));
          mood(D, 'surprised', ...ALL);
          D.shake(0.8);
          await say({ shot: null, c: '#8a5a2b', sec: 1.5 });
        },
        async (D, say) => {
          const W = D.s.W;
          D.sfx('crack', 0.7);
          D.each(4.5, (u) => {
            W.still.forEach((q, i) => {
              const k = Math.max(0, Math.min(1, (u - 0.08 * (i % 7)) * 2.2));
              if (q.userData.z < -13) {
                q.rotation.x = 1.15 * k * k;
                q.rotation.z = q.userData.a * k * k;
              }
            });
          });
          await say({
            shot: D.free([12.6, 2.6, 7.4], [9.4, 7.0, -13], 50, {
              to: [
                [12.2, 2.6, 6.4],
                [8.9, 7.4, -13],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          D.s.cam.rum = 0.22;
          mood(D, 'afraid', ...ALL);
          for (const c of KIDS) D.act(c, 'wobble', { dur: 2 });
          await say({ shot: D.free([12.9, 1.65, 7.6], [12.95, 1.05, 1.6], 42), c: '#8a5a2b', sec: 1.5 });
        },
        async (D, say) => {
          D.look('papa', 'you');
          D.look('you', 'papa');
          D.look('migo', 'papa');
          await say({ shot: D.group(['papa', 'you', 'migo'], { pad: 0.7, h: 1.85, y: 0.95 }), act: 'open' });
        },
      ],
      hold(D) {
        D.s.cam.rum = 0.14;
        D.look('you', D.V(8.6, 6, -10));
        D.look('papa', 'you');
        D.cam(D.free([13.3, 1.75, 8.0], [13.25, 1.0, 1.6], 43), 0.5);
      },
      ways: [
        {
          like: /\bside\b|sideways|out of the way|\btabi\b|gilid|umiwas|\biwas\b|high ground|mataas|\bthis way|away from|tumabi|lumayo|head|ulo|curl/,
          bond: { papa: 2, migo: 1 },
          you: { act: 'point' },
          cues: [
            async (D, say) => {
              D.hands('you', 'migo');
              const T = {
                you: [16.3, -2.6],
                migo: [16.8, -2.5],
                papa: [15.6, -2.4],
                mama: [17.3, -2.7],
                lola: [17.8, -2.6],
              };
              for (const c in T) {
                D.A(c).lookAt(null);
                D.to(c, T[c][0], T[c][1], { v: c === 'lola' ? 2.2 : 2.6, face: 2.6, open: false });
              }
              D.cam(
                D.free([14.6, 1.95, 8.4], [14.4, 1.05, 0.6], 43, {
                  to: [
                    [16.6, 2.1, 6.0],
                    [16.5, 1.15, -2.4],
                  ],
                  sec: 3.4,
                }),
              );
              await say({ shot: null });
              D.handsEnd();
            },
            async (D, say) => {
              high(D, 'afraid', true);
              D.eyes(D.V(8.6, 2, -6));
              D.s.cam.rum = 0.3;
              slide(D, 4.6).then(() => {
                D.s.cam.rum = 0;
                D.s.W.dust.set(0.12);
                D.sfx('thud');
                D.shake(0.8);
              });
              const p = say({
                shot: SLIDE(D, {
                  to: [
                    [13.0, 2.9, 15.5],
                    [8.8, 2.2, -4.0],
                  ],
                  sec: 5,
                }),
              });
              await D.wait(5.6);
              await p;
              await D.wait(0.6);
            },
            async (D, say) => {
              D.s.cam.rum = 0;
              high(D, 'worried');
              D.music('soft');
              D.look('mama', 'you');
              D.eyes('mama', 'you', 'migo', 'papa', 'lola');
              const p = say({ shot: D.free([16.75, 2.7, 2.6], [16.75, 1.92, -4.4], 42), act: 'talkL' });
              await D.wait(3.4);
              mood(D, 'tender', ...ALL);
              D.act('papa', 'hug', { with: 'migo', dur: 2.4 });
              await p;
            },
          ],
        },
        {
          like: /\bdown\b|straight|\brun\b.*road|diretso|pababa|\bkalsada|\btakbo|tumakbo|front|unahan|harap/,
          bond: { papa: -1 },
          async go(D) {
            D.s.cam.rum = 0.22;
          },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              const y = D.A('you'),
                m = D.A('migo');
              D.off('mama', 'lola');
              for (const [a, x, z] of [
                [y, 13.0, 2.3],
                [m, 13.45, 2.5],
              ]) {
                a.pos.set(D.X + x, 0, z);
                a.lookAt(null);
              }
              D.to('you', 9.6, 3.3, { v: 2.0, face: 0.4 });
              D.to('migo', 10.1, 3.6, { v: 2.0, face: 0.4 });
              D.sfx('rumble', 1);
              const p = say({
                shot: D.free([12.4, 1.75, 9.0], [12.2, 1.05, 2.4], 43, {
                  to: [
                    [10.2, 1.75, 9.0],
                    [10.1, 1.05, 2.6],
                  ],
                  sec: 3.2,
                }),
              });
              await D.wait(2.3);
              mood(D, 'afraid', ...KIDS);
              await p;
            },
            async (D, say) => {
              D.on({ papa: [12.2, 2.9, -1.0, { open: false, mood: 'afraid' }] });
              D.to('papa', 11.0, 3.1, { v: 2.8, face: -0.9, open: false });
              D.look('papa', 'you');
              for (const c of KIDS) {
                D.A(c).path = null;
                D.face(c, 0.9, false);
                D.look(c, 'papa');
              }
              await D.wait(0.4);
              await say({ shot: D.free([10.5, 1.65, 8.4], [10.45, 1.05, 3.2], 42), act: 'wave' });
            },
            async (D, say) => {
              high(D, 'afraid', true);
              D.eyes(D.V(8.6, 2, -6));
              D.hands('papa', 'migo');
              D.s.cam.rum = 0.3;
              const p = say({ shot: D.free([16.5, 2.6, 2.6], [16.6, 1.85, -4.4], 43) });
              await D.wait(1.7);
              D.handsEnd();
              D.cam(
                SLIDE(D, {
                  to: [
                    [13.0, 2.9, 15.5],
                    [8.8, 2.2, -4.0],
                  ],
                  sec: 4.6,
                }),
              );
              await slide(D, 4.2);
              D.s.cam.rum = 0;
              D.s.W.dust.set(0.12);
              D.sfx('thud');
              D.shake(0.8);
              await p;
              await D.wait(0.8);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Tuesday, 7:00 AM
    m_road: {
      near: 'tonton',
      set(D) {
        after(D);
        D.music('hush');
        D.on({
          you: [0.7, 2.55, 0.9, { open: false, mood: 'worried' }],
          tonton: [1.42, 2.85, 0.8, { open: false, mood: 'worried' }],
          migo: [0.12, 2.95, 0.9, { open: false, mood: 'worried' }],
          papa: [-0.55, 2.35, 0.9, { open: false, mood: 'worried' }],
          tanod: [2.15, 1.05, -0.4, { mood: 'worried' }],
        });
        D.wear(['you', 'migo', 'tonton', 'papa'], BOOTS);
        const v = D.V(8, 0.8, 0.5);
        for (const c of ['you', 'tonton', 'migo', 'papa']) D.look(c, v);
        D.cam(
          D.free([4.6, 3.1, 13.6], [5.6, 3.3, -3], 46, {
            to: [
              [4.2, 2.6, 12.4],
              [5.0, 0.75, -1],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          await say({ shot: null });
        },
        async (D, say) => {
          D.on({ tonton: [2.1, 2.75, 0.5, { mood: 'sad' }] });
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          const p = say({
            shot: D.free([1.6, 1.45, 7.2], [1.55, 0.88, 2.4], 42),
            act: 'point',
            ao: { at: [6.0, 0.5, 3.2], hold: true },
          });
          await D.wait(1.8);
          D.cam(D.free([4.4, 1.5, 7.4], [6.05, 0.35, 3.0], 42));
          await D.wait(1.6);
          D.cam(D.free([1.6, 1.45, 7.2], [1.55, 0.88, 2.4], 42));
          await p;
          D.A('tonton').release();
        },
        async (D, say) => {
          D.look('you', D.V(5, 0.6, 0.6));
          const p = say({ shot: D.cu('you', { abs: 0.25, w: 1.1 }), act: 'think' });
          await D.wait(1.6);
          D.s.W.rockfall();
          D.sfx('can', 0.4);
          D.cam(D.free([2.9, 1.9, 7.2], [4.9, 0.55, -0.6], 46));
          await D.wait(1.0);
          D.sfx('thud', 0.4);
          await p;
          await D.wait(1.0);
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.free([1.45, 1.5, 7.0], [1.45, 0.88, 2.6], 42), 0.5);
      },
      ways: [
        {
          like: /\brope\b|\bstay\b|\bwait\b|rescue|\bno\b|behind|lubid|hintay|huwag|\bwag\b|\bdito\b|\baway\b|lumayo|safe|ligtas|again/,
          bond: { tonton: 1, tanod: 1 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              D.s.W.rockfall();
              D.sfx('can', 0.5);
              D.eyes(D.V(5, 0.4, 0.8), 'you', 'tonton', 'migo', 'papa');
              mood(D, 'surprised', 'you', 'tonton', 'migo');
              const p = say({ shot: D.free([2.7, 1.9, 7.6], [4.7, 0.6, -0.4], 46) });
              await D.wait(1.0);
              D.sfx('thud', 0.5);
              await D.wait(0.8);
              D.sfx('thud', 0.6);
              D.shake(0.3);
              await p;
            },
            async (D, say) => {
              D.on({ tanod: [1.3, 1.75, 0.2, { mood: 'happy' }] });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              mood(D, 'happy', 'you', 'tonton');
              D.face('you', 0.5);
              D.face('tonton', -0.5);
              await say({ shot: D.free([1.35, 1.55, 6.4], [1.38, 0.98, 2.0], 42), act: 'heart' });
            },
          ],
        },
        {
          like: /\bclimb|\bbike\b|\blook for|\bfind\b|\bmud\b|hanap|hahanapin|akyat|umakyat|putik|bisikleta|kunin|help him/,
          bond: { tonton: 1, tanod: -1 },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              const W = D.s.W,
                y = D.A('you');
              W.free = true;
              D.off('migo', 'papa', 'tanod');
              D.on({
                you: [3.55, 2.7, 0.5, { mood: 'sure', y: 0.1 }],
                tonton: [2.95, 3.05, 0.6, { mood: 'worried', y: 0 }],
              });
              D.look('tonton', 'you');
              D.cam(D.free([3.2, 1.7, 7.8], [3.3, 0.52, 2.7], 42));
              const p = say({ shot: null });
              D.act('you', 'crouch', { dur: 1.0 });
              await D.wait(0.8);
              D.sfx('thud', 0.6);
              D.each(0.7, (u) => {
                y.pos.y = 0.1 - 0.2 * u;
              });
              D.mood('you', 'afraid');
              D.mood('tonton', 'afraid');
              D.act('you', 'stumble', { dur: 2.4 });
              D.cam(D.free([3.5, 1.45, 6.3], [3.5, 0.3, 2.7], 42), 0.6);
              await p;
            },
            async (D, say) => {
              D.A('you').release();
              D.on({ tanod: [1.7, 2.0, 1.0, { open: false, mood: 'afraid' }] });
              D.to('tanod', 2.55, 2.3, { v: 2.6, face: 1.0, open: false });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              await D.wait(0.4);
              D.A('tonton').pos.set(D.X + 3.98, 0.05, 3.1);
              D.face('tonton', -0.7);
              await say({ shot: D.free([3.2, 1.65, 7.6], [3.22, 0.82, 2.6], 43), act: 'open' });
            },
            async (D, say) => {
              D.off('tonton');
              D.s.W.free = true;
              D.put('boot', 3.1, 0.15, 2.74, 0.5, 0.15, -0.2);
              oneBoot(D);
              D.on({ tanod: [2.05, 2.55, 0.5, { mood: 'worried' }], you: [2.55, 2.72, 0.35, { mood: 'sad' }] });
              D.hands('tanod', 'you');
              D.look('you', D.s.thing('boot').position);
              D.look('tanod', 'you');
              const p = say({ shot: D.free([2.6, 1.45, 7.2], [2.55, 0.66, 2.7], 42) });
              await D.wait(2.0);
              D.cam(D.free([3.1, 1.3, 5.2], [3.14, 0.22, 2.72], 34));
              await p;
              await D.wait(0.5);
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Saturday, 9:00 AM
    m_plant: {
      near: 'lola',
      set(D) {
        canal(D, false);
        D.music('play');
        const E = -18;
        D.on({
          neighbor: [E - 1.15, 0.35, 0.5, { mood: 'happy' }],
          you: [E - 0.3, 0.62, -0.3],
          tonton: [E + 0.25, 0.8, -0.4],
          lola: [E + 0.88, 0.45, -0.5, { mood: 'happy' }],
          papa: [E - 1.85, 0.4, 0.7, { mood: 'happy' }],
        });
        D.give('clip', 'neighbor', { hand: 'L', x: 0.1, y: 0.98, z: 0.22, rx: -0.5 });
        D.eyes('neighbor');
        D.look('neighbor', D.V(E + 0.5, 1.2, -4));
        D.act('neighbor', 'point', { at: [E + 1.6, 1.8, -5], dur: 5 });
        D.cam(
          D.free([E - 0.3, 1.85, 8.8], [E - 0.35, 1.35, -1.2], 43, {
            to: [
              [E - 0.3, 1.6, 7.4],
              [E - 0.35, 1.05, -0.8],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          await say({ shot: null });
        },
        async (D, say) => {
          D.off('neighbor', 'papa');
          D.hide('clip');
          D.put('sapling', -16.92, 0.62, 0.62);
          D.give('sapling', 'lola', { both: true, gap: 0.07, y: 0.72, z: 0.26, off: [0, -0.02, 0] });
          D.look('lola', 'you');
          D.look('you', 'lola');
          D.look('tonton', 'lola');
          await say({ shot: D.group(['you', 'tonton', 'lola'], { pad: 0.7, h: 1.65, y: 0.85 }), act: null });
        },
        async (D, say) => {
          const v = D.V(-18.2, 0.05, -0.95);
          D.look('you', v);
          D.look('tonton', v);
          D.look('lola', v);
          D.off('you', 'tonton', 'lola');
          D.hide('sapling');
          await say({
            shot: D.free([-17.6, 1.55, 1.7], [-18.2, 0.0, -0.95], 44, {
              to: [
                [-18.3, 1.5, 1.6],
                [-18.7, 0.0, -0.95],
              ],
              sec: 4,
            }),
          });
        },
        async (D, say) => {
          D.on({ you: [-18.42, 0.1, 0.45, { mood: 'neutral' }], tonton: [-17.8, 0.16, -0.45, { mood: 'sleepy' }] });
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          await say({ shot: D.two('you', 'tonton', { pad: 0.85, h: 1.5, y: 0.78 }), act: 'shrug' });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.cam(D.free([-18.1, 1.55, 4.9], [-18.12, 0.72, -0.4], 42), 0.5);
      },
      ways: [
        {
          sure: /\b(?:alisin|tanggalin|linisin|remove|clean|clear|pick up|take out|pull out)\b.*\b(?:basura|trash|kanal|canal)\b/,
          like: /\bclean|\bclear\b|\bplant|\btree|linis|linisin|tanim|magtanim|\bpuno\b|together|sabay|sama-sama|magkasama|\bhelp|tulong|remove|alisin/,
          bond: { lola: 1, tonton: 1 },
          you: { act: 'open' },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              D.on({
                you: [-18.45, -0.28, PI - 0.3, { open: false, mood: 'sure' }],
                tonton: [-17.75, -0.28, PI + 0.3, { open: false, mood: 'happy' }],
              });
              for (const c of ['you', 'tonton']) {
                D.A(c).lookAt(null);
                D.act(c, 'pick', { dur: 1.6 });
              }
              D.cam(D.free([-18.1, 1.95, 4.0], [-18.1, 0.35, -0.9], 43));
              const p = say({ shot: null });
              D.sfx('cloth', 0.6);
              await D.wait(1.5);
              W.trash.visible = false;
              D.sfx('splash2', 0.4);
              D.a.bed({ water: 0.5 });
              await D.wait(1.4);
              W.sprouts.forEach((q) => {
                q.visible = true;
              });
              D.on({
                you: [-18.48, -1.95, 0.55, { open: false, low: FLOOR, mood: 'happy' }],
                tonton: [-17.36, -1.95, -0.55, { open: false, low: FLOOR, mood: 'happy' }],
              });
              const g = D.s.W.g ? D.put('sapling', -17.92, 0.1, -1.72) : null;
              void g;
              const v = D.V(-17.92, 0.35, -1.72);
              D.look('you', v);
              D.look('tonton', v);
              D.act('you', 'reach', { at: [-18.02, 0.22, -1.7], both: true, dur: 2.4 });
              D.act('tonton', 'reach', { at: [-17.84, 0.2, -1.7], dur: 2.0 });
              D.cam(D.free([-17.9, 1.55, 3.0], [-17.92, 0.45, -1.9], 42));
              await p;
            },
            async (D, say) => {
              D.A('tonton').pos.x = D.X - 17.5;
              D.on({ lola: [-16.86, -1.9, -0.7, { open: false, mood: 'happy' }] });
              up(D, 'you', 'tonton');
              D.look('lola', D.V(-17.92, 0.5, -1.8));
              D.look('you', 'lola');
              D.look('tonton', 'lola');
              await say({ shot: D.free([-17.6, 1.85, 3.2], [-17.62, 0.98, -1.9], 42), act: 'heart' });
            },
          ],
        },
        {
          like: /\bplay|\bpush|\btrash|laro|maglaro|itulak|\btulak|basura|\btired|pagod|\bback in|ibalik|later|mamaya/,
          bond: { tonton: 1, lola: -1 },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              const W = D.s.W;
              D.off('you', 'tonton');
              W.wetS.visible = false;
              const p = say({ shot: D.free([-17.5, 1.75, 2.2], [-18.1, 0.0, -0.7], 45) });
              await D.wait(1.4);
              W.wetS.visible = true;
              D.sfx('splash2', 0.5);
              D.a.bed({ water: 0.6 });
              await p;
            },
            async (D, say) => {
              D.on({
                lola: [-17.35, 0.3, -0.7, { mood: 'worried' }],
                you: [-18.05, 0.55, 0.5, { mood: 'worried' }],
                tonton: [-18.6, 0.62, 0.6, { mood: 'worried' }],
              });
              D.look('lola', D.V(-18.1, 0.05, -0.3));
              D.look('you', 'lola');
              D.look('tonton', 'lola');
              await say({
                shot: D.group(['tonton', 'you', 'lola'], { pad: 0.7, h: 1.65, y: 0.85 }),
                act: 'point',
                ao: { at: [-18.0, 0.1, -0.5] },
              });
            },
            async (D, say) => {
              const W = D.s.W;
              D.off('lola');
              D.on({
                you: [-18.45, -0.28, PI - 0.3, { open: false, mood: 'sure' }],
                tonton: [-17.75, -0.28, PI + 0.3, { open: false, mood: 'sure' }],
              });
              for (const c of ['you', 'tonton']) {
                D.A(c).lookAt(null);
                D.act(c, 'pick', { dur: 1.6 });
              }
              const p = say({ shot: D.free([-18.1, 1.95, 4.0], [-18.1, 0.35, -0.9], 43) });
              D.sfx('cloth', 0.6);
              await D.wait(1.6);
              W.trash.visible = false;
              W.wetS.visible = false;
              D.sfx('splash2', 0.4);
              D.a.bed({ water: 0.5 });
              for (const c of ['you', 'tonton']) {
                D.face(c, c === 'you' ? 0.4 : -0.4, false);
                D.mood(c, 'happy');
                D.act(c, 'wipe');
              }
              await p;
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = canal(D, true),
      good = k === 'hero' || k === 'safe',
      h = k === 'hero',
      m = good ? 'grin' : 'worried',
      x = -18.0;
    W.sprouts.forEach((q) => {
      q.visible = true;
    });
    D.music('warm');
    D.a.bed({ water: 0.3 });
    const left = { hero: 'tanod', safe: 'papa', lucky: 'lola', sleep: 'mama' }[k],
      rest = ['papa', 'mama', 'lola'].filter((c) => c !== left),
      p = {
        you: [x - 0.1, 0.7, 0.05, { mood: h ? 'proud' : good ? 'happy' : 'worried' }],
        migo: [x + 0.36, 0.84, -0.1, { mood: good ? 'joy' : 'worried' }],
      };
    p[left] = [x - 0.66, 0.4, 0.35, { mood: m }];
    p[rest[0]] = [x + 0.86, 0.36, -0.35, { mood: m }];
    p[rest[1]] = [x + 1.38, 0.55, -0.5, { mood: m }];
    if (rest[2]) p[rest[2]] = [x - 1.24, 0.3, 0.45, { mood: m }];
    D.on(p);
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(D.group(Object.keys(p), { pad: 0.62, h: 1.8, y: 0.92, max: 3.2 }));
    if (good) cheerNow(D, ['migo', 'mama', 'papa', 'lola']);
  },
  endCue: async (D, say, s, l) => {
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(
      D.group(
        D.s.cast.filter((c) => c.H && c.root.visible),
        { pad: 0.62, h: 1.8, y: 0.92, max: 3.2 },
      ),
      0.8,
    );
    await D.wait(1.2);
  },
};
