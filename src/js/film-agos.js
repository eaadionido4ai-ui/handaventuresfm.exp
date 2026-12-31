// How Bagyong Agos is acted out. Every line of stories/story-flood.js has a place here, in order.
import { run, brisk, radioAt, packing, flashes, ride, drive, cheerNow, S, PI, toYou } from './acts.js';
const HOME = [
  ['you', 0.02, -0.62],
  ['migo', 0.46, -0.42],
  ['papa', -0.66, -0.8],
  ['mama', 1.02, -0.92],
  ['lola', -1.28, -0.4],
];
const ALL = ['you', 'migo', 'mama', 'papa', 'lola'],
  GEAR = { cape: true, boots: true },
  BOOTS = { boots: true };
const bag = packing({
  papers: [-0.5, -0.13, 0.15],
  candle: [-0.29, -0.13, 0],
  water: [0.3, -0.13, 0],
  clothes: [0.5, -0.12, -0.1],
  medicine: [-0.46, 0.14, 0.2],
  console: [-0.21, 0.17, 0.1],
  whistle: [0.2, 0.19, 0.4],
  flashlight: [0.45, 0.16, -0.7],
});
const rainSala = (D, sky = 'rainy', light = 'grey') => {
  D.s.place('sala');
  D.sky(sky, 0, light);
  D.s.W.brown.visible = true;
};
const street = (D, sky, n) => {
  D.s.place('yard');
  D.sky(sky);
  D.flood(n);
  D.s.W.loose.visible = false;
};
// everyone on the benches of the rescue truck
const AB = [
  ['you', -0.3, 0.3],
  ['tonton', -0.28, -0.42],
  ['migo', 0.22, 0.34],
  ['lola', 0.74, 0.28],
  ['mama', 1.28, 0.26],
  ['papa', 1.3, -0.42],
];
const aboard = (D) => {
  const m = {};
  for (const [id] of AB) m[id] = [0, 0, 0, { y: 0.7, low: ['sit', { h: 0.32 }], mood: 'happy' }];
  D.on(m);
  ride(D, AB, 'rtruck');
  D.on({ tanod: [0, 0, 0, { y: 0.7, mood: 'happy' }] });
  const f = D.s.free.ride;
  D.s.free.ride = (dt) => {
    f(dt);
    const p = D.s.thing('rtruck').position,
      c = D.A('tanod');
    c.pos.x = p.x + 1.86;
    c.pos.z = p.z - 0.05;
  };
  D.s.free.ride(0);
};
export default {
  cover(D) {
    street(D, 'rainy', 2);
    D.wear(ALL, GEAR);
    D.on({
      you: [-0.36, 0.22, 0.12, { mood: 'sure' }],
      migo: [0.13, 0.36, -0.05, { mood: 'worried' }],
      mama: [0.6, -0.1, -0.3, { mood: 'worried' }],
      papa: [-0.94, -0.1, 0.32, { mood: 'sure' }],
      lola: [1.13, 0.0, -0.45, { mood: 'worried' }],
    });
    const w = D.V(2.2, 0.3, 4);
    for (const c of ['papa', 'mama', 'lola', 'migo']) D.look(c, w);
    D.look('you', 'cam');
    D.cam(D.wide(0.08, 0, { w: 2.75, h: 1.75, y: 0.8, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Sunday, 2:00 PM
    f_rain: {
      near: 'migo',
      set(D) {
        rainSala(D);
        D.music('soft');
        D.s.W.table.position.set(0.98, 0, -0.8);
        D.s.W.chairs[1].position.set(2.0, 0, -0.1);
        D.s.W.chairs[0].position.set(-2.1, 0, 0.75);
        radioAt(D, 0.72, 0.612, -0.74, -0.25);
        D.on({
          you: [-0.72, -1.56, PI, { open: false }],
          migo: [-1.22, -1.58, PI, { open: false }],
          lola: [-1.74, -0.6, 0.9, { low: ['sit', { h: 0.4 }] }],
        });
        D.s.W.rocker.position.set(-1.75, 0, -0.69);
        D.cam(D.on3('radio', { w: 0.86, h: 0.8, up: 0.16, ang: -0.1, push: 0.08 }));
      },
      cues: [
        async (D, say) => {
          D.sfx('static');
          const p = say({ shot: null });
          await D.wait(3.2);
          D.cam(
            D.free([-0.35, 1.35, 2.2], [-0.95, 1.05, -2.0], 36, {
              to: [
                [-0.5, 1.35, 1.5],
                [-0.98, 1.15, -2.2],
              ],
              sec: 6,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.jump('yard', 'rainy', null, {});
          D.s.W.loose.visible = false;
          D.flood(1);
          await say({
            shot: D.free([3.2, 0.7, 6.2], [1.6, 0.75, 0], 44, {
              to: [
                [1.4, 0.85, 5.9],
                [0.5, 0.85, -0.6],
              ],
              sec: 6,
            }),
          });
        },
        async (D, say) => {
          D.s.W.doorT = 1;
          D.sfx('door');
          D.on({ migo: [0.18, -1.96, 0.15, { mood: 'joy' }], you: [-0.24, -1.98, 0.1] });
          await D.wait(0.35);
          D.to('migo', 0.36, -1.28, { v: brisk, face: 0.5, open: false });
          D.to('you', -0.2, -1.4, { v: brisk, face: 0.35 });
          D.look('you', D.V(1.6, 0.2, 2));
          await say({ shot: D.group(['you', 'migo'], { pad: 0.8, h: 1.45, y: 0.7 }), act: 'hop', mood: 'joy' });
          D.act('migo', 'point', { at: [1.4, 0.4, 2.2] });
        },
        async (D, say) => {
          await say({ shot: D.cu('you', { abs: 0.22, w: 0.95 }) });
        },
      ],
      hold(D) {
        D.look('migo', 'you');
        D.look('you', 'migo');
        D.cam(D.two('you', 'migo', { pad: 0.82, h: 1.4, y: 0.68 }), 0.5);
      },
      ways: [
        {
          like: /inside|loob|stay|dirty|marumi|\bno\b|huwag|safe|not play|don't play|keep|out of/,
          bond: { mama: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'migo');
            await say({ shot: D.two('you', 'migo', { pad: 0.78, h: 1.35, y: 0.68 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.mood('migo', 'happy');
              D.on({ mama: [0.0, -2.05, 0.2, { mood: 'happy' }] });
              D.to('you', -0.46, -1.22, { v: brisk, face: 0.85 });
              D.to('migo', 0.58, -1.1, { v: brisk, face: -0.75 });
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.look('migo', 'mama');
              D.cam(D.free([0.15, 1.45, 3.1], [0.05, 0.98, -1.5], 36), 0.5);
              await D.to('mama', 0.05, -1.7, { v: 1.0, face: -0.1 });
              await say({ shot: null, act: 'heart' });
            },
          ],
        },
        {
          like: /play|laro|water|swim|langoy|splash|few minutes|puddle|tubig|sige/,
          bond: { migo: 1, mama: -1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { w: 0.95 }), act: 'hop' });
          },
          cues: [
            async (D, say) => {
              D.to('you', 0.6, 1.75, { v: run, face: 0.1 });
              D.to('migo', 1.32, 1.95, { v: run, face: -0.3 });
              D.cam(D.free([0.9, 0.85, 6.1], [0.95, 0.6, 1.0], 36), 0.7);
              await D.wait(1.5);
              for (const c of ['you', 'migo']) {
                D.A(c).pos.y = -0.04;
                D.mood(c, 'joy');
                D.act(c, 'hop');
              }
              D.sfx('splash2');
              for (let i = 0; i < 4; i++) D.s.rings.add(D.X + 0.6 + i * 0.22, 0.07, 1.9 + 0.1 * S(i * 4), 0.5);
              const p = say({ shot: null });
              await D.wait(1.2);
              D.act('migo', 'cheer');
              D.act('you', 'dance', { dur: 1.6 });
              D.sfx('splash');
              await p;
            },
            async (D, say) => {
              D.A('you').release();
              D.mood('you', 'ouch');
              D.act('you', 'stumble', { dur: 1.3 });
              await say({ shot: D.cu('you', { w: 1.0 }), c: '#e23d28' });
            },
            async (D, say) => {
              D.act('you', 'knee', { hold: true });
              D.look('you', D.V(0.6, 0.1, 2));
              D.mood('migo', 'worried');
              D.look('migo', 'you');
              await say({ shot: D.two('you', 'migo', { pad: 0.85, h: 1.35, y: 0.55 }) });
            },
            async (D, say) => {
              D.s.W.doorT = 1;
              D.on({ mama: [0.0, -1.95, 0.3, { mood: 'worried' }] });
              D.look('mama', 'you');
              D.A('you').release();
              D.look('you', 'mama');
              D.look('migo', 'mama');
              await say({ shot: D.free([-1.3, 1.2, 2.2], [-0.02, 1.1, -2.0], 36), act: 'open' });
              D.A('you').pos.y = D.A('migo').pos.y = 0;
              D.to('you', 0.16, -1.18, { v: run, face: 0.5 });
              D.to('migo', 0.62, -1.02, { v: run, face: -0.3 });
              D.cam(D.free([0.6, 1.1, 4.6], [0.28, 0.82, -1.2], 36), 0.5);
              await D.wait(1.3);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 4:00 PM
    f_moveup: {
      near: 'papa',
      set(D) {
        rainSala(D);
        D.music('tense');
        const W = D.s.W;
        W.tvOn.visible = true;
        W.table.position.set(1.55, 0, -0.35);
        W.chairs[0].position.set(-1.0, 0, -1.2);
        W.chairs[1].position.set(-2.2, 0, 0.4);
        radioAt(D, 1.25, 0.612, -0.3, -0.25);
        D.put('papers', 1.62, 0.612, -0.2, 0.2);
        D.put('medicine', 1.86, 0.612, -0.24);
        D.on({
          you: [0.28, -0.35, 3.0, { low: ['sit', { h: 0.02 }], open: false }],
          migo: [-0.2, -0.22, 2.9, { low: ['sit', { h: 0.02 }], open: false }],
          papa: [1.6, -1.05, -0.2],
        });
        D.act('papa', 'reach', { at: [2.4, 1.5, -1.0], hold: true });
        D.cam(D.on3('radio', { w: 0.9, h: 0.85, up: 0.16, ang: -0.15, push: 0.08 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.1);
          D.cam(D.free([-0.7, 1.15, 3.9], [0.1, 0.72, -1.2], 34));
          await p;
        },
        async (D, say) => {
          D.jump('yard', 'rainy', null, {});
          D.s.W.loose.visible = false;
          D.flood(1);
          D.s.W.flood.u.uShore.value = 0.1;
          D.s.W.flood.y = D.s.W.flood.yT = 0.075;
          let t = 0;
          D.s.free.rise = (dt) => {
            t += dt;
            D.s.W.flood.u.uShore.value = 0.1 - t * 0.16;
          };
          await say({
            shot: D.free([-1.6, 0.42, 4.9], [0.2, 0.55, -1.2], 46, {
              to: [
                [-0.4, 0.42, 4.6],
                [0.4, 0.55, -1.6],
              ],
              sec: 5,
            }),
          });
        },
        async (D, say) => {
          this_moveup(D);
          D.act('papa', 'reach', { at: [2.4, 1.5, -1.0], dur: 1.2 });
          await say({ shot: D.full('papa', { w: 1.6, h: 1.95, abs: -0.1 }), act: 'talkB' });
        },
      ],
      hold(D) {
        D.A('you').low(null);
        D.to('you', 0.62, -0.42, { v: brisk, face: 'papa' });
        D.look('you', 'papa');
        D.face('papa', 'you');
        D.look('papa', 'you');
        D.cam(D.free([0.55, 1.3, 4.6], [1.05, 0.92, -0.7], 35), 0.5);
      },
      ways: [
        {
          like: /help|tulong|carry|buhat|paper|medicine|gamot|shelf|food|high|taas|move|lipat|akyat/,
          bond: { papa: 1 },
          you: { act: 'yay' },
          cues: [
            async (D, say) => {
              await D.to('you', 1.16, 0.12, { v: brisk, face: 0.9 });
              D.act('you', 'reach', { at: [1.6, 0.7, -0.2], dur: 0.8 });
              await D.wait(0.4);
              D.give('papers', 'you', { both: true, gap: 0.07, off: [0, -0.06, 0.04] });
              D.sfx('pick');
              D.cam(D.free([0.35, 1.35, 4.4], [1.75, 1.02, -0.6], 36), 0.6);
              await D.to('papa', 2.06, -0.62, { v: brisk, face: 'you' });
              await D.to('you', 1.48, 0.2, { v: brisk, face: 'papa' });
              D.look('papa', 'you');
              D.give('papers', 'papa', { hand: 'R', y: 1.1, z: 0.3, off: [0, -0.08, 0.03] });
              await D.wait(0.5);
              D.face('papa', 1.5, false);
              D.act('papa', 'reach', { at: [2.55, 1.6, -0.85], dur: 1.2 });
              await D.wait(0.4);
              D.s.drop('papers');
              D.toss('papers', [2.62, 1.49, -0.82], 0.4, { arc: 0.05 });
              D.toss('medicine', [2.62, 1.49, -1.22], 0.5, { arc: 0.25 });
              D.sfx('tap');
              await D.wait(0.6);
              D.face('papa', 'you');
              D.mood('you', 'proud');
              await say({ shot: D.two('you', 'papa', { pad: 0.85, h: 1.8, y: 0.95, ang: -0.25 }), act: 'yay' });
            },
          ],
        },
        {
          like: /tv|watch|nood|show|later|mamaya|finish/,
          bond: { papa: -1 },
          async go(D) {
            D.A('you').low('sit', { h: 0.02 });
          },
          you: async (D, say) => {
            D.face('you', 2.6, false);
            D.look('you', D.V(0.36, 0.7, -2));
            await say({ shot: D.free([-0.5, 0.95, 2.6], [0.52, 0.55, -0.8], 34), act: null });
          },
          cues: [
            async (D, say) => {
              D.A('you').low(null);
              D.face('papa', 'you');
              D.face('you', 'papa');
              await say({ shot: D.two('you', 'papa', { pad: 0.95, h: 1.85, y: 0.95 }), act: 'talkB' });
            },
            async (D, say) => {
              const w = D.s.W;
              w.wet.visible = true;
              w.wet.material.opacity = 0;
              D.each(2.5, (u) => {
                w.wet.material.opacity = 0.62 * u;
              });
              D.sfx('splash');
              D.put('papers', 0.95, 0.03, 0.35, 0.4, -PI / 2);
              D.mood('you', 'sad');
              await D.to('you', 0.62, 0.22, { v: brisk, face: 1.2 });
              D.act('you', 'pick', { dur: 0.9 });
              await D.wait(0.5);
              D.give('papers', 'you', { both: true, gap: 0.07, off: [0, -0.06, 0.04] });
              D.look('you', D.s.thing('papers').position);
              D.s.water = 0.02;
              D.to('papa', 1.35, -0.25, { v: brisk, face: 'you' });
              await say({ shot: D.free([0.15, 1.1, 4.0], [0.95, 0.8, -0.1], 34) });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 5:00 PM
    f_bag: {
      near: 'mama',
      ...bag.acts,
      set(D) {
        rainSala(D);
        D.music('tense');
        bag.lay(D);
        D.on({
          you: [-0.4, -0.52, 0.25],
          mama: [0.42, -0.58, -0.25],
          migo: [-0.98, -0.18, 0.75],
          papa: [1.6, -1.05, 1.2],
        });
        D.act('papa', 'reach', { at: [2.55, 1.5, -1.0], hold: true });
        D.look('you', 'mama');
        D.cam(D.wide(0.05, -0.2, { w: 1.8, h: 1.65, y: 0.88, up: 0.14 }));
      },
      cues: [
        { act: 'talkB', shot: null },
        async (D, say) => {
          await say({ shot: D.wide(0, -0.2, { w: 1.5, h: 1.45, y: 0.9, up: 0.16 }), act: 'talkR' });
        },
        async (D, say) => {
          D.look('you', D.V(0, 0.65, 0.2));
          await say({ shot: D.cu('you', { abs: 0.1, w: 0.95 }) });
        },
      ],
    },
    // ------------------------------------------------ 6:30 PM
    f_evac: {
      near: 'lola',
      set(D) {
        rainSala(D, 'dusk', 'lit');
        D.music('storm');
        const W = D.s.W;
        W.table.position.set(-0.42, 0, -1.62);
        W.chairs[0].position.set(-2.3, 0, 0.9);
        W.chairs[1].position.set(2.3, 0, 0.5);
        D.glow('a', { p: [0, 1.75, -0.3], c: '#ffdca0', i: 3.2, d: 7 });
        radioAt(D, -0.52, 0.612, -1.52, 0.1);
        D.put('bag', 0.02, 0, 0.35, 0.2);
        D.wear(['you', 'migo', 'mama', 'papa'], GEAR);
        D.on({
          you: [0.1, -0.4, 0.1],
          migo: [0.5, -0.16, -0.1],
          mama: [0.86, -0.62, -0.4],
          papa: [2.15, -0.5, -0.9],
          lola: [-1.74, -0.86, 0.75, { low: ['sit', { h: 0.4 }] }],
        });
        D.eyes(D.V(-0.52, 0.75, -1.52));
        flashes(D, 8);
        D.cam(D.on3('radio', { w: 0.95, h: 0.9, up: 0.18, ang: -0.12 }));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.0);
          D.cam(D.wide(0.75, -0.3, { w: 2.3, h: 1.9, y: 0.96, up: 0.05, ang: 0.1 }));
          for (const c of ['mama', 'papa', 'you']) D.mood(c, 'worried');
          await p;
        },
        async (D, say) => {
          let t = 0;
          D.s.free.siren = (dt) => {
            t += dt;
            D.glow('b', { p: [-0.9, 1.5, -1.5], c: '#ffb01f', i: 2.6 * Math.max(0, S(t * 7)), d: 5 });
          };
          D.eyes(D.V(1.5, 1.2, -2.2));
          for (const c of ['you', 'migo', 'mama']) D.mood(c, 'surprised');
          await say({ shot: D.group(['you', 'migo', 'mama'], { pad: 0.66, h: 1.6, y: 0.9 }), c: '#1a74c9' });
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 1;
          D.sfx('door');
          D.on({ tanod: [1.5, -2.75, 0] });
          D.give('mega', 'tanod', { hand: 'R', x: -0.13, y: 1.27, z: 0.3 });
          await D.to('tanod', 1.5, -2.02, { v: 1.3, face: -0.2 });
          D.eyes('tanod');
          await say({ shot: D.free([1.02, 1.3, 1.4], [1.46, 1.16, -2.0], 34), act: null, sound: null });
        },
        async (D, say) => {
          D.s.hide('mega');
          D.eyes('lola');
          D.face('you', 'lola');
          D.mood('lola', 'worried');
          await say({ shot: D.full('lola', { w: 1.5, h: 1.45, abs: 0.35 }), act: 'shake' });
        },
      ],
      hold(D) {
        D.to('you', -1.06, -0.5, { v: brisk, face: 'lola' });
        D.look('you', 'lola');
        D.look('lola', 'you');
        D.cam(D.free([-0.75, 1.15, 3.5], [-1.28, 0.78, -0.7], 35), 0.5);
      },
      ways: [
        {
          like: /help|tulong|lola|walk|go|carry|bag|evacuat|ready|together|sama|tara|lakad|alis/,
          bond: { lola: 2 },
          you: async (D, say) => {
            await say({ shot: null, act: 'talkB' });
          },
          cues: [
            async (D, say) => {
              D.mood('lola', 'tender');
              await say({ shot: D.two('lola', 'you', { pad: 0.78, h: 1.35, y: 0.78 }), act: 'nod' });
              D.A('lola').low(null);
              D.wear('lola', GEAR);
              D.A('lola').pos.set(D.X - 1.44, 0, -0.44);
              D.A('you').pos.set(D.X - 0.86, 0, -0.42);
              D.give('bag', 'you', { hand: 'L', y: 0.34, off: [0.02, -0.34, 0.02] });
              D.sfx('cloth');
              D.hands('lola', 'you');
              D.to('you', -0.08, -0.46, { v: 0.95, face: 0.5 });
              D.to('lola', -0.62, -0.44, { v: 0.95, face: 0.5 });
              D.eyes('lola');
              D.cam(
                D.free([-0.3, 1.25, 4.1], [-0.4, 0.86, -0.6], 37, {
                  to: [
                    [-0.3, 1.25, 4.1],
                    [-0.12, 0.86, -0.6],
                  ],
                  sec: 1.8,
                }),
              );
              await D.wait(1.9);
              D.handsEnd();
            },
          ],
        },
        {
          like: /stay|home|bahay|dito|knee|deep|later|fine|hintay/,
          bond: { lola: 0, papa: -1 },
          you: { act: 'hug', ao: { with: 'lola' } },
          cues: [
            async (D, say) => {
              D.A('you').release();
              await D.to('papa', -0.36, -0.42, { v: brisk, face: 'you' });
              D.look('you', 'papa');
              await say({ shot: D.group(['lola', 'you', 'papa'], { pad: 0.7, h: 1.75, y: 0.92 }), act: 'talkB' });
            },
            async (D, say) => {
              const l = D.A('lola');
              l.low(null);
              D.wear('lola', GEAR);
              l.pos.set(D.X - 1.36, 0, -0.5);
              D.to('tanod', -0.92, -0.55, { v: brisk, face: -0.8 });
              D.give('bag', 'you', { hand: 'L', y: 0.34, off: [0.02, -0.34, 0.02] });
              D.to('you', 0.92, -0.1, { v: brisk, face: -0.6 });
              D.to('migo', 1.3, -0.42, { v: brisk, face: -0.6 });
              await D.wait(1.0);
              D.hands('lola', 'papa');
              D.to('papa', 0.28, -0.8, { v: 0.9, face: 0.5 });
              D.to('lola', -0.24, -0.66, { v: 0.9, face: 0.5 });
              D.mood('lola', 'happy');
              await say({ shot: D.group(['tanod', 'lola', 'papa', 'you'], { pad: 0.55, h: 1.8, y: 0.9, max: 2.4 }) });
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 7:00 PM
    f_walk: {
      tone: 'tense',
      near: 'tonton',
      set(D) {
        street(D, 'dusk', 2);
        D.music('storm');
        const W = D.s.W;
        W.doorT = W.doorK = 1;
        W.glow.visible = true;
        D.wear([...ALL, 'tonton'], GEAR);
        D.on({
          you: [-0.1, -0.55, 0.2],
          migo: [0.34, -0.36, 0.0],
          mama: [0.74, -0.98, -0.2],
          papa: [-0.62, -0.98, 0.3],
          lola: [-1.1, -0.52, 0.4],
          tanod: [-1.75, 0.2, 0.8],
        });
        D.give('bag', 'papa', { hand: 'L', y: 0.5, off: [0.03, -0.34, 0.02] });
        D.hands('you', 'migo');
        flashes(D, 7);
        D.cam(
          D.free([0.2, 1.3, 8.6], [0.05, 1.15, -0.6], 40, {
            to: [
              [0.1, 1.15, 6.8],
              [0.0, 0.95, -0.6],
            ],
            sec: 8,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(2.6);
          D.cam(
            D.free([-2.2, 0.5, 4.6], [1.6, 0.35, 0.8], 44, {
              to: [
                [-1.4, 0.5, 4.6],
                [2.2, 0.35, 0.8],
              ],
              sec: 4,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.on({ tonton: [4.2, 1.55, -1.4] });
          D.handsEnd('you', 'migo');
          D.eyes('tonton');
          D.to('tonton', 1.62, 0.72, { v: 1.6, face: 'you' });
          D.cam(D.free([1.0, 1.1, 6.2], [1.15, 0.8, 0.2], 37), 0.4);
          await D.wait(1.0);
          await say({ act: 'wave', shot: null });
          D.act('tonton', 'point', { at: [5.2, 0.8, 2.2] });
        },
        async (D, say) => {
          D.eyes('tanod');
          await say({ shot: D.full('tanod', { w: 1.6, h: 1.7, abs: 0.2, y: 0.95 }), act: 'open' });
        },
      ],
      hold(D) {
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.face('you', 'tonton');
        D.cam(D.group(['you', 'migo', 'tonton'], { pad: 0.62, h: 1.55, y: 0.8, up: 0.05 }), 0.6);
      },
      ways: [
        {
          like: /wait|hintay|truck|family|tanod|stay|together|rescue|safe/,
          bond: { tonton: 1, papa: 1 },
          you: async (D, say) => {
            await say({ shot: D.two('you', 'tonton', { pad: 0.8, h: 1.5, y: 0.76 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              const t = D.put('rtruck', 12.5, 0, 2.35);
              t.userData.on = true;
              D.cam(D.free([0.7, 1.35, 8.6], [1.35, 1.0, 0.4], 38), 0.5);
              D.eyes(t.position);
              drive(D, 'rtruck', 2.55, 2.7);
              await say({ c: '#1a74c9' });
              for (const c of [...ALL, 'tonton']) D.mood(c, 'happy');
              D.act('migo', 'cheer');
              await D.wait(1.4);
            },
            async (D, say) => {
              const p = say({
                shot: D.free([2.4, 1.75, 8.6], [2.95, 1.4, 1.6], 38, {
                  to: [
                    [-0.5, 1.65, 8.8],
                    [0.15, 1.35, 1.6],
                  ],
                  sec: 6.4,
                }),
              });
              D.s.hide('bag');
              aboard(D);
              await D.wait(1.0);
              drive(D, 'rtruck', -0.35, 5.4, { out: true });
              await p;
              await D.wait(1.8);
            },
          ],
        },
        {
          like: /shortcut|short cut|fast|bilis|faster|tonton|lot|water|tubig|baha|lusong|daan|run|takbo/,
          bond: { tonton: 1, papa: -1 },
          you: { act: 'yay', mood: 'sure' },
          cues: [
            async (D, say) => {
              D.to('you', 3.35, 1.45, { v: 1.7, face: 0.4 });
              D.to('tonton', 4.05, 1.75, { v: 1.9, face: 0.2 });
              D.cam(D.group(['you', 'tonton'], { pad: 0.78, h: 1.6, y: 0.78, up: 0.06 }), 0.8);
              await D.wait(1.4);
              D.flood(3, 2.2);
              D.sfx('splash2');
              const p = say({ shot: null });
              await D.wait(1.0);
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'afraid');
                D.act(c, 'stumble', { dur: 3.4 });
              }
              D.shake(0.5);
              await p;
            },
            async (D, say) => {
              D.to('tanod', 2.3, 1.35, { v: 2.8, face: 'you', open: 1.2 });
              D.look('you', 'tanod');
              await say({ shot: D.free([2.3, 1.2, 6.2], [2.85, 1.0, 1.2], 37), act: 'open' });
            },
            async (D, say) => {
              D.flood(2, 2);
              D.hands('tanod', 'you');
              D.to('tanod', 1.62, 0.22, { v: 1.4, face: -0.3 });
              D.to('you', 1.1, 0.08, { v: 1.6, face: 0.1 });
              D.to('tonton', 2.14, -0.02, { v: 1.7, face: -0.2 });
              D.eyes('you');
              D.cam(D.free([1.55, 1.25, 7.4], [1.32, 0.95, -0.2], 38), 0.8);
              const p = say({ shot: null });
              await D.wait(1.6);
              D.handsEnd();
              const t = D.put('rtruck', 12.5, 0, 2.35);
              t.userData.on = true;
              D.sfx('honk');
              await drive(D, 'rtruck', 2.55, 2.3);
              D.cam(
                D.free([2.4, 1.75, 8.6], [2.95, 1.4, 1.6], 38, {
                  to: [
                    [-0.3, 1.65, 8.8],
                    [0.35, 1.35, 1.6],
                  ],
                  sec: 5.6,
                }),
              );
              D.s.hide('bag');
              aboard(D);
              for (const c of ['you', 'tonton']) D.mood(c, 'worried');
              await D.wait(0.8);
              drive(D, 'rtruck', -0.15, 4.8, { out: true });
              await p;
              await D.wait(1.8);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ 9:00 PM, at the school
    f_center: {
      aside: [
        [
          /\b(buy|new one|new truck|new toy|bili|bibili|bibilhan|bagong)\b/,
          'Really, {sib}? Thank you. But I’m still sad now.',
        ],
      ],
      near: 'migo',
      set(D) {
        center(D);
        D.cam(
          D.free([0.2, 1.7, 8.8], [0, 1.75, -1], 42, {
            to: [
              [0.1, 1.35, 6.6],
              [0, 1.0, -0.6],
            ],
            sec: 7,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          D.eyes('mama', 'you', 'migo', 'tonton');
          await say({ shot: D.full('mama', { w: 1.6, h: 1.75, abs: -0.1 }), act: 'talkB' });
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.cu('migo', { w: 1.0 }), act: 'open', mood: 'sad' });
        },
        async (D, say) => {
          await D.to('tonton', -0.92, 0.95, { v: brisk, face: 'you' });
          D.look('you', 'tonton');
          await say({ shot: D.two('tonton', 'you', { pad: 0.8, h: 1.45, y: 0.74 }), act: 'talkR' });
        },
      ],
      hold(D) {
        D.cam(D.group(['tonton', 'you', 'migo'], { pad: 0.66, h: 1.5, y: 0.74 }), 0.5);
      },
      ways: [
        {
          like: /stay|comfort|draw|drawing|drowing|guhit|patahan|hug|yakap|no|can't|wait|center|here|dito|samahan|tabi/,
          bond: { migo: 2, mama: 1 },
          you: async (D, say) => {
            D.face('you', 'migo');
            D.look('you', 'migo');
            await say({
              shot: D.two('you', 'migo', { pad: 0.76, h: 1.3, y: 0.68 }),
              act: 'hug',
              ao: { with: 'migo', dur: 3 },
            });
          },
          cues: [
            async (D, say) => {
              D.A('you').release();
              for (const [c, x, z, r] of [
                ['you', -0.26, 0.42, 0.45],
                ['migo', 0.3, 0.46, -0.45],
              ]) {
                const a = D.A(c);
                a.pos.set(D.X + x, 0, z);
                a.yaw = a.yawT = r;
                a.low('sit', { h: 0.02 }, true);
              }
              D.put('crayons', 0.02, 0.03, 0.8);
              D.put('drawing', 0.02, 0.035, 0.62, 0, -PI / 2);
              D.look('you', D.s.thing('drawing').position);
              D.act('you', 'reach', { at: [0.0, 0.08, 0.66], dur: 2.2 });
              D.mood('migo', 'happy');
              D.music('warm');
              await say({ shot: D.wide(0.02, 0.45, { w: 1.35, h: 1.15, y: 0.5, up: 0.2 }), act: null });
            },
            async (D, say) => {
              D.give('drawing', 'migo', { both: true, gap: 0.11, y: 0.42, z: 0.24, off: [0, 0.02, 0], rx: -0.25 });
              D.mood('migo', 'joy');
              D.to('mama', 0.82, 0.22, { v: 1.2, face: -0.9 });
              D.look('mama', 'you');
              await say({ shot: D.group(['you', 'migo', 'mama'], { pad: 0.72, h: 1.65, y: 0.8 }), act: 'heart' });
            },
          ],
        },
        {
          like: /sneak|go back|balik|get|kunin|run|takbo|quick|home|uwi|alis|takas|truck|toy|laruan|tonton/,
          bond: { tonton: 1, mama: -1 },
          you: async (D, say) => {
            await say({ shot: D.two('tonton', 'you', { pad: 0.76, h: 1.4, y: 0.74 }), act: 'shh' });
            D.to('you', -4.4, 1.9, { v: run });
            D.to('tonton', -4.9, 1.6, { v: run });
            await D.wait(0.9);
          },
          cues: [
            async (D, say) => {
              D.jump('yard', 'night', null, {
                you: [2.5, 1.35, -1.3, { open: false, mood: 'worried' }],
                tonton: [3.2, 1.65, -1.3, { open: false, mood: 'worried' }],
              });
              D.s.W.loose.visible = false;
              D.flood(2);
              D.music('tense');
              D.wear(['you', 'tonton'], { cape: true, boots: true });
              D.to('you', 0.35, 1.35, { v: 0.85, face: 0.2 });
              D.to('tonton', 1.1, 1.65, { v: 0.85, face: -0.1 });
              await say({
                shot: D.free([1.6, 1.0, 6.8], [1.5, 0.85, 0.6], 38, {
                  to: [
                    [0.9, 0.95, 6.2],
                    [0.9, 0.8, 0.6],
                  ],
                  sec: 5,
                }),
              });
            },
            async (D, say) => {
              D.flood(3, 0.5);
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'afraid');
                D.act(c, 'stumble', { dur: 3 });
              }
              for (let i = 0; i < 5; i++) D.s.rings.add(D.X + 0.2 + i * 0.25, 0.44, 1.5 + 0.2 * S(i * 3), 0.8);
              await say({ shot: D.free([0.8, 0.95, 5.0], [0.72, 0.75, 1.0], 37), c: '#1a74c9' });
            },
            async (D, say) => {
              flashes(D, 5);
              await say({ shot: null });
            },
            async (D, say) => {
              D.on({ tanod: [-2.5, 0.6, 1.2, { mood: 'worried' }] });
              D.give('flashlight', 'tanod', { hand: 'R', z: 0.26 });
              const v = D.V(0.4, 0.9, 1.4);
              D.torch('flashlight', () => v);
              D.glow('a', { p: [0.2, 1.9, 3.4], c: '#ffe8b8', i: 1.7, d: 5 });
              D.s.light.torch.i = 5;
              D.to('tanod', -0.55, 1.05, { v: 1.8, face: 'you' });
              D.look('you', 'tanod');
              D.look('tonton', 'tanod');
              await say({ shot: D.group(['tanod', 'you', 'tonton'], { pad: 0.7, h: 1.5, y: 0.98 }), act: 'open' });
            },
            async (D, say) => {
              center(D, true);
              D.on({
                you: [-0.3, 0.95, 0.3, { mood: 'sad' }],
                tonton: [-0.86, 0.8, 0.4, { mood: 'sad' }],
                tanod: [-1.42, 0.3, 0.6],
                migo: [0.3, 0.55, -0.5, { mood: 'worried' }],
                mama: [0.88, 0.1, -0.6, { mood: 'worried' }],
              });
              D.wear(['you', 'tonton'], {});
              D.music('soft');
              D.look('mama', 'you');
              D.look('migo', 'you');
              await say({ shot: D.group(['tanod', 'tonton', 'you', 'mama'], { pad: 0.66, h: 1.75, y: 0.9, max: 3 }) });
            },
            async (D, say) => {
              await D.to('mama', 0.22, 0.62, { v: run, face: 'you' });
              D.face('you', 'mama');
              D.act('mama', 'hug', { with: 'you', dur: 3.5 });
              await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.65, y: 0.9 }), act: null });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Tuesday, 9:00 AM
    f_home: {
      near: 'papa',
      set(D) {
        D.s.place('yard');
        D.sky('sunny');
        D.music('play');
        const W = D.s.W;
        W.loose.visible = false;
        W.debris.visible = true;
        W.mud(true);
        D.on({
          you: [0.1, 2.45, PI, { open: false }],
          migo: [0.62, 2.65, PI, { open: false }],
          papa: [-0.5, 2.85, PI, { open: false }],
          mama: [1.15, 2.95, PI, { open: false }],
          lola: [-1.05, 2.65, PI, { open: false }],
        });
        D.give('radio', 'papa', { hand: 'L', x: 0.3, y: 0.52, off: [0.02, -0.28, 0.02], ry: PI / 2 });
        D.s.thing('radio').userData.on = true;
        D.cam(
          D.free([0.2, 1.5, 8.8], [0.1, 1.35, -1], 42, {
            to: [
              [0.1, 1.3, 7.6],
              [0.0, 1.05, -1.6],
            ],
            sec: 8,
          }),
        );
      },
      cues: [
        async (D, say) => {
          for (const [c, x, z] of HOME) D.to(c, x, z, { v: c === 'lola' ? 0.9 : 1.0, face: 0.2 * -Math.sign(x) });
          await say({ shot: null });
        },
        async (D, say) => {
          const p = say({
            shot: D.free([-2.3, 0.95, 2.9], [-1.5, 0.42, -2.2], 36, {
              to: [
                [1.3, 0.95, 3.1],
                [1.0, 0.55, -2.3],
              ],
              sec: 5.5,
            }),
          });
          D.eyes(D.V(1.4, 0.4, -2.3));
          for (const c of ['papa', 'mama', 'lola']) D.mood(c, 'worried');
          await p;
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.two('you', 'migo', { pad: 0.8, h: 1.35, y: 0.66 }), act: 'hop' });
        },
      ],
      hold(D) {
        D.look('you', D.V(0, 1.0, -2.3));
        D.cam(D.group(['papa', 'you', 'migo'], { pad: 0.7, h: 1.75, y: 0.92 }), 0.5);
      },
      ways: [
        {
          like: /wait|hintay|papa|check|electric|kuryente|outside|labas|safe|boots|bota/,
          bond: { papa: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'migo');
            await say({ shot: D.two('you', 'migo', { pad: 0.76, h: 1.3, y: 0.66 }), act: 'shake' });
          },
          cues: [
            async (D, say) => {
              D.wear(ALL, BOOTS);
              D.s.hide('radio');
              D.face('papa', 0.5);
              D.eyes('papa');
              await say({ shot: D.group(['papa', 'you', 'migo'], { pad: 0.66, h: 1.75, y: 0.92 }), act: 'yay' });
            },
          ],
        },
        {
          like: /run|takbo|race|inside|loob|pasok|light|ilaw|switch|barefoot|paa|room/,
          bond: { papa: -1 },
          you: async (D, say) => {
            D.s.W.doorT = 1;
            D.to('you', 0.02, -2.3, { v: 3 });
            D.to('migo', 0.14, -1.9, { v: 2.6 });
            await say({ shot: D.free([0.9, 1.0, 3.9], [0.15, 0.85, -1.6], 37), act: null });
          },
          cues: [
            async (D, say) => {
              D.jump('sala', 'sunny', 'grey', { you: [0.82, -1.52, PI, { open: false }], migo: [1.42, -1.62, -0.6] });
              const W = D.s.W;
              W.mudG.visible = true;
              W.doorT = W.doorK = 1;
              W.table.position.set(-0.9, 0, -0.2);
              W.chairs[0].position.set(-1.9, 0, 0.3);
              W.chairs[0].rotation.set(0, 0.5, 1.4);
              W.chairs[0].position.y = 0.2;
              W.chairs[1].position.set(2.2, 0, 0.7);
              D.act('you', 'reach', { at: [0.92, 1.16, -2.08], hold: true });
              D.cam(D.free([0.1, 1.2, 2.5], [0.95, 1.0, -1.9], 35));
              await D.wait(0.8);
              D.on({ papa: [1.5, -2.5, 0, { mood: 'afraid', open: false }] });
              D.sfx('gasp');
              D.to('papa', 1.22, -1.28, { v: 2.6, face: 'you', open: 1.4 });
              D.to('migo', 1.95, -1.15, { v: run, face: -0.7 });
              await D.wait(0.4);
              D.A('you').release();
              D.mood('you', 'surprised');
              D.face('you', 0.6);
              D.look('you', 'papa');
              await say({ shot: D.free([0.5, 1.3, 2.9], [1.12, 1.0, -1.5], 36), act: 'open' });
            },
            async (D, say) => {
              D.jump('yard', 'sunny', null, {
                you: [-0.02, -0.62, 0.2, { mood: 'worried' }],
                migo: [0.46, -0.42, -0.1],
                papa: [-0.66, -0.8, 0.4],
                mama: [1.02, -0.92, -0.3],
                lola: [-1.28, -0.4, 0.5],
              });
              const W = D.s.W;
              W.loose.visible = false;
              W.debris.visible = true;
              W.mud(true);
              D.wear(ALL, BOOTS);
              D.look('papa', 'you');
              await say({ shot: D.wide(-0.1, -0.5, { w: 2.5, h: 1.8, y: 0.88, up: 0.04 }) });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Tuesday, 11:00 AM, only if you played in the water
    f_scratch: {
      near: 'mama',
      set(D) {
        D.s.place('yard');
        D.sky('sunny');
        D.music('soft');
        const W = D.s.W;
        W.loose.visible = false;
        W.debris.visible = true;
        W.mud(true);
        W.doorT = W.doorK = 1;
        D.wear(['mama', 'papa', 'migo'], BOOTS);
        D.on({
          you: [-0.05, -1.92, 0.1, { low: ['sit', { h: 0.15 }], mood: 'worried' }],
          mama: [1.55, -0.55, 0.6],
          migo: [2.05, -0.1, -0.4],
        });
        D.act('mama', 'pick', { hold: true });
        sore(D);
        D.cam(
          D.free([0.35, 0.75, 2.2], [-0.03, 0.42, -1.6], 34, {
            to: [
              [0.25, 0.62, 1.3],
              [-0.05, 0.32, -1.6],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        { shot: null },
        async (D, say) => {
          const f = D.s.thing('sore').position;
          D.look('you', f.clone());
          await say({ shot: D.free([0.75, 0.85, 1.1], [-0.02, 0.58, -1.75], 34), act: null });
        },
      ],
      hold(D) {
        D.A('mama').release();
        D.face('mama', -0.9);
        D.cam(D.free([0.7, 1.05, 3.6], [0.55, 0.72, -1.3], 36), 0.6);
      },
      ways: [
        {
          like: /tell|mama|sabihin|sumbong|honest|scratch|doctor|doktor|totoo|hugas|linis|gamot/,
          bond: { mama: 2 },
          you: async (D, say) => {
            D.to('mama', 0.72, -1.15, { v: run, face: 'you' });
            D.look('you', 'mama');
            await D.wait(0.5);
            await say({ shot: D.two('you', 'mama', { pad: 0.85, h: 1.65, y: 0.82 }), act: 'talkR' });
          },
          cues: [
            async (D, say) => {
              D.act('mama', 'pat', { with: 'you' });
              await say({ shot: null, act: null });
            },
            async (D, say) => {
              clinic(D);
              D.mood('you', 'happy');
              await say({ shot: D.group(['mama', 'you', 'doctor'], { pad: 0.66, h: 1.7, y: 0.9 }) });
            },
          ],
        },
        {
          like: /secret|hide|tago|lihim|quiet|nothing|wala|don't tell|not tell/,
          bond: { mama: -1 },
          you: async (D, say) => {
            await say({ shot: D.cu('you', { abs: 0.2, w: 1.0 }), act: null });
            D.mood('you', 'sad');
            D.look('you', D.V(-2, 0.4, 1));
            await D.wait(0.5);
          },
          cues: [
            async (D, say) => {
              D.jump('room', 'sunny', 'day', {
                you: [-1.02, 0.12, 0.5, { low: ['sit', { h: 0.68 }], mood: 'sleepy' }],
              });
              D.s.W.bedroom(true);
              D.act('you', 'shiver', { hold: true });
              await say({ shot: D.free([0.1, 1.05, 3.1], [-0.95, 0.78, -0.3], 35) });
            },
            async (D, say) => {
              D.on({ mama: [-0.05, 0.2, -1.1, { mood: 'worried' }] });
              D.A('you').release();
              D.look('you', 'mama');
              D.act('mama', 'pat', { with: 'you' });
              await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.65, y: 0.86 }), act: null });
            },
            async (D, say) => {
              clinic(D);
              D.mood('you', 'tender');
              D.mood('mama', 'tender');
              await say({ shot: D.group(['mama', 'you', 'doctor'], { pad: 0.66, h: 1.7, y: 0.9 }) });
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    D.s.place('yard');
    D.sky('sunny');
    const W = D.s.W;
    W.loose.visible = false;
    W.mud(true);
    W.doorT = W.doorK = 1;
    D.music('warm');
    D.wear(ALL, BOOTS);
    const good = k === 'hero' || k === 'safe',
      m = good ? 'grin' : 'worried';
    D.on({
      you: [-0.18, 0.22, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [0.26, 0.4, -0.1, { mood: good ? 'joy' : 'worried' }],
      mama: [k === 'lucky' ? 1.02 : 0.6, -0.12, -0.35, { mood: m }],
      papa: [k === 'back' ? -1.18 : -0.66, -0.12, 0.35, { mood: m }],
      lola: [k === 'lucky' ? 0.62 : 1.02, -0.02, -0.5, { mood: m }],
    });
    if (k === 'back') D.on({ tanod: [-0.72, 0.06, 0.4, { mood: 'worried' }] });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(
      D.group(k === 'back' ? ['tanod', 'you', 'migo', 'mama', 'papa'] : ['you', 'migo', 'mama', 'papa', 'lola'], {
        pad: 0.62,
        h: 1.75,
        y: 0.9,
      }),
    );
    if (good) cheerNow(D, ['migo', 'papa', 'mama', 'lola']);
  },
  endCue: async (D, say, s, l) => {
    const b = D.A('tanod').root.visible;
    await D.wait(0.6);
    await say(toYou(D, l.who));
    D.cam(
      D.group(b ? ['papa', 'you', 'migo', 'mama', 'tanod'] : ['you', 'migo', 'mama', 'papa', 'lola'], {
        pad: 0.62,
        h: 1.75,
        y: 0.9,
      }),
      0.8,
    );
    await D.wait(1.2);
  },
};
function this_moveup(D) {
  D.s.place('sala');
  D.s.water = null;
  delete D.s.free.rise;
  D.sky('rainy', 0, 'grey');
  const W = D.s.W;
  W.brown.visible = W.tvOn.visible = true;
  W.table.position.set(1.55, 0, -0.35);
  W.chairs[0].position.set(-1.0, 0, -1.2);
  W.chairs[1].position.set(-2.2, 0, 0.4);
  radioAt(D, 1.25, 0.612, -0.3, -0.25);
  D.put('papers', 1.62, 0.612, -0.2, 0.2);
  D.put('medicine', 1.86, 0.612, -0.24);
  D.on({
    you: [0.28, -0.35, 3.0, { low: ['sit', { h: 0.02 }], open: false }],
    migo: [-0.2, -0.22, 2.9, { low: ['sit', { h: 0.02 }], open: false }],
    papa: [1.6, -1.05, -0.2],
  });
}
function center(D, jump) {
  const W = jump ? (D.jump('field', 'night', 'court', {}), D.s.W) : D.s.place('field');
  W.rainZ = -6;
  W.court.visible = W.evac.visible = true;
  W.flag.visible = false;
  W.people('families');
  D.sky('night', 0, 'court');
  D.glow('a', { p: [0, 3.2, 2.2], c: '#fff0cc', i: 4.5, d: 9 });
  if (jump) return;
  D.music('soft');
  D.on({
    you: [-0.32, 0.92, 0.25],
    migo: [0.24, 1.02, -0.2],
    mama: [0.86, 0.42, -0.4],
    papa: [-1.36, -0.1, 0.5],
    lola: [0.02, -0.02, 0.1, { low: ['sit', { h: 0.04 }] }],
    tonton: [-1.75, 1.1, 0.9],
  });
  D.put('bag', 0.62, 0.02, -0.05, -0.3);
  D.act('lola', 'heart', { dur: 3 });
}
function sore(D) {
  const f = D.put('sore', 0, 0, 0);
  D.s.free.sore = () => {
    const c = D.A('you'),
      g = c.lR.foot;
    g.updateWorldMatrix(true, false);
    f.position.set(0.0, 0.026, 0.085).applyMatrix4(g.matrixWorld);
    f.quaternion.setFromRotationMatrix(g.matrixWorld);
  };
}
function clinic(D) {
  D.jump('room', 'sunny', 'day', {
    mama: [-0.46, -0.3, 0.6],
    you: [0.1, -0.1, 0.35, { low: ['sit', { h: 0.3 }] }],
    doctor: [0.72, 0.02, -0.75, { mood: 'happy' }],
  });
  const W = D.s.W;
  W.blank.visible = true;
  D.put('stool', 0.1, 0, -0.12);
  D.put('firstaid', 1.46, 0, 0.35, -0.5);
  D.give('medicine', 'doctor', { hand: 'R', y: 0.92, z: 0.3, off: [0, -0.05, 0.02] });
  D.look('you', 'doctor');
  D.look('doctor', 'you');
  D.look('mama', 'doctor');
}
