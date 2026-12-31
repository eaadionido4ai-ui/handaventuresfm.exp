// How Bagyong Kulog is acted out by the sea. Every line of stories/story-typhoon-sea.js has a place here, in order.
// Distances are in meters from the middle of each set. Nobody is shown caught by the water: it comes to the road and over the floor, and a grown-up leads everyone out.
import { run, radioAt, flashes, ride, cheerNow, toYou, cut, calm, TY, TZ, PI } from './acts.js';
import { home, up, mood } from './film-shake-home.js';
import { U } from './mat.js';
const FLOOR = ['sit', { h: 0.02 }],
  STOOL = ['sit', { h: 0.28 }],
  R = PI / 2,
  STEP = 0.08;
const ALL = ['you', 'migo', 'mama', 'papa', 'lola'],
  CAPE = { cape: true };
const coast = (D, sky, tide = 'rough') => {
  const W = D.s.place('shore');
  D.sky(sky);
  W.boats('up');
  W.wall.visible = true;
  W.tide(tide);
  D.s.leaves.kT = D.s.leaves.k = 0.6;
  D.a.bed({ sea: tide === 'calm' ? 0.7 : 1.1 });
  return W;
};
const inside = (D, sky, light) => {
  const W = D.s.place('sala');
  D.sky(sky, 0, light);
  calm(D);
  return W;
};
const night = (D, lit) => {
  const W = D.s.place('classroom');
  D.sky('night', 0, lit ? 'lit' : 'hush');
  W.lit(lit);
  calm(D);
  return W;
};
const heavy = (D) => {
  D.s.leaves.kT = D.s.leaves.k = 1;
};
// everyone on the benches of the rescue truck, with or without Papa
const AB = [
    ['you', 0.38, 0.32],
    ['migo', -0.06, 0.34],
    ['lola', -0.54, 0.3],
    ['mama', 1.6, 0.28],
  ],
  PA = ['papa', 0.98, 0.28]; // the empty seat is Papa's
const aboard = (D, x, all) => {
  const t = D.put('rtruck', x, 0, 2.35),
    l = all ? [...AB, PA] : AB,
    m = {};
  D.s.W.free = true;
  t.userData.on = true;
  for (const [id] of l) m[id] = [0, 0, 0, { y: 0.7, low: ['sit', { h: 0.32 }] }];
  D.on(m);
  ride(D, l, 'rtruck');
  D.s.free.ride(0);
  return t;
};
// the rope from the house to the truck
const rope = (D) => {
  const t = D.put('hose', 0, 0, 0);
  t.userData.lay(
    [
      [-5.0, 0.95, -0.55],
      [-3.9, 0.76, 0.35],
      [-2.5, 0.72, 0.72],
      [-1.1, 0.8, 1.35],
      [0.9, 0.98, 1.62],
    ].map(([x, y, z]) => [D.X + x, y, z]),
  );
};
const hold = (D, l) => {
  for (const [c, y] of l) D.A(c).holdL = { tag: 'rope', x: 0.1, y, z: 0.3 };
};
const drop = (D, ...l) => {
  for (const c of l) D.A(c).holdL = null;
};
// the corner of the classroom where two families sleep
const camp = (D) => {
  D.put('banig', 0.1, 0, 1.66, 0.03);
  D.put('banig#2', 1.44, 0, 1.52, -0.05);
  D.put('bag', -0.92, 0, 1.18, 0.4);
};
const torch = (D, x, y, z, i = 4.6) => {
  D.put('flashlight', x, y, z, 0, -PI / 2);
  D.s.thing('flashlight').userData.lit(true);
  D.glow('a', { p: [x, y + 1.15, z + 0.35], c: '#ffe2a8', i, d: 7 });
};
const DOORWAY = (D, o) => D.free([-0.95, 1.2, 1.5], [-2.3, 1.02, -2.5], 40, o);
const doze = (D, ...l) => {
  for (const c of l) {
    D.mood(c, 'sleepy');
    D.look(c, null);
  }
};
// the long hallway of the school, one step above the field
const hall = (D, m) => {
  cut(D, 'field', 'night', null, {});
  U.power.value = 0;
  D.on(m);
  D.s.free.step = () => {
    for (const c of D.s.cast) if (c.H && c.pos.z < -5.86) c.pos.y = STEP;
  };
  D.s.free.step();
  D.music('tense');
};
const beam = (D, who, at, i = 2.0) => {
  D.give('flashlight', who, { hand: 'R', z: 0.26 });
  D.torch('flashlight', at);
  D.glow('a', { on: who, c: '#ffe8b8', i, d: 5.5, y: 0.5 });
};
// going up the stairs of the school
const climb = (D, l, v = 0.72) => {
  for (const [c, x, z] of l) {
    const a = D.A(c);
    a.lookAt(null);
    D.to(c, a.pos.x - D.X + x, z ?? a.pos.z, { v });
  }
};
// dry and safe on the second floor
const upper = (D, m) => {
  cut(D, 'classroom', 'night', 'hush', {});
  const W = D.s.W;
  W.lit(false);
  W.kids('corner');
  D.a.bed({});
  D.put('banig', 0.05, 0, 1.4, 0.03);
  torch(D, 0.92, 0.02, 1.62, 4.4);
  D.on(m);
  D.music('soft');
};
function clinic(D) {
  cut(D, 'room', 'sunny', 'day', {
    mama: [-0.46, -0.3, 0.6, { mood: 'worried' }],
    you: [0.1, -0.1, 0.35, { low: ['sit', { h: 0.3 }], mood: 'sad' }],
    doctor: [0.72, 0.02, -0.75, { mood: 'tender' }],
  });
  D.s.W.blank.visible = true;
  D.put('stool', 0.1, 0, -0.12);
  D.put('firstaid', 1.46, 0, 0.35, -0.5);
  D.give('medicine', 'doctor', { hand: 'R', y: 0.92, z: 0.3, off: [0, -0.05, 0.02] });
  D.look('you', 'doctor');
  D.look('doctor', 'you');
  D.look('mama', 'doctor');
}
// the big wave behind the wall: it stands up, falls and splashes over
const wave = (D, sec, x = 1.2) => D.each(sec, (u) => D.s.W.surge(u, x)).then(() => D.s.W.surge(0));
// packing on the table: things hop into the bag
const PACK = {
  water: [-0.48, -0.12, 0],
  crackers: [-0.44, 0.15, 0.2],
  medicine: [0.3, 0.16, 0.1],
  flashlight: [0.46, -0.1, -0.6],
  papers: [0.1, 0.2, 0.1],
};

export default {
  cover(D) {
    const W = coast(D, 'gusty');
    W.boats('beach');
    D.on({
      you: [-0.34, 0.45, 0.1, { mood: 'sure' }],
      migo: [0.14, 0.6, -0.05, { mood: 'worried' }],
      mama: [0.62, 0.1, -0.3, { mood: 'worried' }],
      papa: [-0.96, 0.1, 0.32, { mood: 'worried' }],
      lola: [1.16, 0.22, -0.45, { mood: 'worried' }],
    });
    D.wear(ALL, {});
    const w = D.V(-3.2, 2.6, -3);
    for (const c of ['papa', 'mama', 'lola']) D.look(c, w);
    D.look('you', 'cam');
    D.look('migo', 'you');
    let t = 1.0;
    D.s.free.waves = (dt) => {
      t += dt;
      W.surge((t % 5.2) / 3.4, 0.6, 7.0, 2.9);
    };
    W.surge(0.35, 0.6, 7.0, 2.9);
    D.cam(D.wide(0.08, 0.2, { w: 2.85, h: 1.95, y: 0.92, push: 0.03 }));
  },
  scenes: {
    // ------------------------------------------------ Wednesday, 4:00 PM
    d_word: {
      near: 'migo',
      set(D) {
        const W = coast(D, 'sunny', 'calm');
        W.boats('beach');
        W.doorT = W.doorK = 1;
        D.music('soft');
        D.put('stool', -3.05, 0, 0.12);
        radioAt(D, -3.05, 0.3, 0.12, 0.12);
        D.put('stool#2', -1.42, 0, 0.18);
        D.on({
          you: [-2.58, 0.62, -0.35],
          migo: [-3.6, 0.62, 0.35],
          mama: [-2.18, -0.1, -0.55],
          papa: [-3.82, -0.12, 0.55],
          lola: [-1.42, 0.22, -0.75, { low: STOOL }],
        });
        for (const c of ALL) D.look(c, D.V(-3.05, 0.42, 0.12));
        D.cam(D.free([-2.4, 1.55, 7.2], [-2.35, 1.15, -0.6], 43));
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          D.sky('cloudy', 5);
          D.s.leaves.kT = 0.6;
          D.s.W.tide('grey', 5);
          await D.wait(1.2);
          D.cam(
            D.free([-0.5, 1.6, 4.4], [1.2, 1.55, -9], 50, {
              to: [
                [-1.0, 1.6, 4.8],
                [0.6, 1.55, -9],
              ],
              sec: 5,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.sfx('static');
          const p = say({ shot: D.on3('radio', { w: 0.95, h: 0.9, up: 0.14, ang: 0.1 }) });
          await D.wait(3.4);
          D.look('mama', 'papa');
          D.look('papa', 'mama');
          mood(D, 'worried', 'mama', 'papa', 'lola');
          D.cam(D.free([-2.55, 1.45, 6.4], [-2.6, 0.92, -0.1], 42));
          await p;
        },
        async (D, say) => {
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.A('migo').pos.set(D.X - 3.36, 0, 0.72);
          await say({ shot: D.two('migo', 'you', { pad: 0.85, h: 1.35, y: 0.68 }), act: 'shrug' });
        },
        async (D, say) => {
          D.look('you', D.V(1.5, 0.6, -9));
          await say({ shot: D.cu('you', { abs: 0.1, w: 1.05 }), act: 'think' });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.look('mama', 'you');
        D.cam(D.group(['migo', 'you', 'mama'], { pad: 0.7, h: 1.7, y: 0.88 }), 0.6);
      },
      ways: [
        {
          like: /\bask|tanong|mama|\bma\b|surge|daluyong|what is|what's|ano|reach|abot|aabot|mean|house|bahay|\bmaps?\b|mapa/,
          bond: { mama: 1, migo: 1 },
          you: async (D, say) => {
            D.face('you', 'mama');
            D.look('you', 'mama');
            D.look('mama', 'you');
            await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.65, y: 0.9 }), act: 'open' });
          },
          cues: [
            async (D, say) => {
              D.face('mama', 'you');
              const p = say({ shot: null, act: 'talkB' });
              await D.wait(3.2);
              D.look('mama', D.V(1.0, 0.8, -9));
              D.act('mama', 'point', { at: [1.5, 1.2, -5], dur: 2.4 });
              D.cam(D.free([-1.75, 1.45, 4.4], [-1.35, 1.05, -2.0], 44));
              await D.wait(2.0);
              D.look('mama', 'you');
              await p;
            },
            mapLine,
          ],
        },
        {
          like: /wave|alon|\bgame|laro|just|\blang\b|nothing|wala|every day|araw|play|ignore|normal/,
          bond: { migo: 1, lola: -1 },
          you: { act: 'shrug', shot: null },
          cues: [
            async (D, say) => {
              D.look('lola', 'you');
              D.look('you', 'lola');
              D.look('migo', 'lola');
              await say({ shot: D.cu('lola', { abs: -0.15, w: 1.2, h: 1.0 }), act: 'shake' });
            },
            mapLine,
          ],
        },
      ],
    },
    // ------------------------------------------------ Thursday, 8:00 AM
    d_wall: {
      near: 'tonton',
      set(D) {
        const W = coast(D, 'gusty');
        W.people('pull');
        W.doorT = W.doorK = 1;
        D.music('tense');
        D.on({
          papa: [4.3, 0.98, -0.35, { mood: 'sure' }],
          you: [-0.62, 0.62, 0.75, { open: false }],
          tonton: [0.05, 0.8, 0.2, { mood: 'joy' }],
          mama: [-4.7, -0.1, 0.75, { open: false, mood: 'worried' }],
        });
        D.act('papa', 'tug', { hold: true });
        D.look('you', D.V(4.5, 0.7, 0.2));
        D.cam(
          D.free([4.0, 1.6, 8.2], [4.1, 0.98, 0.0], 44, {
            to: [
              [4.5, 1.5, 7.6],
              [4.5, 0.92, 0.0],
            ],
            sec: 6,
          }),
        );
      },
      cues: [
        async (D, say) => {
          D.sfx('whoosh2', 0.6);
          await say({ shot: null });
        },
        async (D, say) => {
          D.look('tonton', 'you');
          D.look('you', 'tonton');
          D.give('phone', 'tonton', { hand: 'L', y: 0.8, z: 0.24, rx: -0.3 });
          const p = say({
            shot: D.two('you', 'tonton', { pad: 0.85, h: 1.5, y: 0.78 }),
            act: 'point',
            ao: { at: [1.2, 1.4, -2.6] },
          });
          await D.wait(1.5);
          wave(D, 2.3);
          D.eyes(D.V(1.2, 1.2, -2.8), 'you', 'tonton');
          D.cam(D.free([0.55, 1.6, 4.0], [0.85, 1.15, -2.4], 46));
          await D.wait(1.35);
          D.s.W.splash.burst(1.2, 0.9, -2.3);
          D.sfx('splash2', 0.7);
          await p;
        },
        async (D, say) => {
          D.look('you', 'mama');
          D.face('you', -1.2, false);
          D.look('tonton', 'mama');
          D.look('mama', 'you');
          await say({ shot: D.full('mama', { w: 1.7, h: 1.85, abs: 0.35 }), act: 'wave' });
        },
      ],
      hold(D) {
        D.face('you', 0.1);
        D.look('you', 'tonton');
        D.look('tonton', 'you');
        D.cam(D.two('you', 'tonton', { pad: 0.85, h: 1.5, y: 0.78 }), 0.5);
      },
      ways: [
        {
          like: /pack|help|\bbag\b|impake|empake|tulong|tulungan|\bstay\b|\baway\b|lumayo|\blayo\b|mama|\bhome\b|\buwi\b|not safe|delikado|mapanganib|\bno\b/,
          bond: { mama: 2 },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              cut(D, 'sala', 'gusty', 'day', {});
              const W = D.s.W;
              W.table.position.set(0, 0, TZ);
              W.chairs[0].position.x = -1.7;
              W.chairs[1].position.x = 1.6;
              D.put('bag', 0, TY, TZ - 0.08, 0);
              D.s.thing('bag').userData.openT = 1;
              const u = { flashlight: 0.03 };
              for (const id in PACK) {
                const [x, z, r] = PACK[id];
                D.put(id, x, TY + (u[id] ?? 0), TZ + z, r);
              }
              D.on({
                you: [-0.4, -0.52, 0.25, { mood: 'happy' }],
                mama: [0.42, -0.58, -0.25, { mood: 'happy' }],
                tonton: [-1.02, -0.2, 0.8, { mood: 'happy' }],
              });
              D.music('play');
              const b = D.s.thing('bag').position;
              for (const c of ['you', 'mama', 'tonton']) D.look(c, b);
              const p = say({ shot: D.wide(0, -0.1, { w: 1.62, h: 1.45, y: 0.86, up: 0.26 }) });
              await D.wait(0.7);
              for (const [id, w] of [
                ['water', 'you'],
                ['crackers', 'tonton'],
                ['medicine', 'mama'],
                ['flashlight', 'mama'],
                ['papers', 'mama'],
              ]) {
                const [x] = PACK[id];
                D.act(w, 'reach', { at: [x * 0.8, TY + 0.12, TZ + 0.05], dur: 0.6 });
                await D.wait(0.18);
                D.sfx('pick', 0.5);
                D.toss(id, [0, TY + 0.3, TZ - 0.09], 0.34, { arc: 0.16 }).then(() => D.s.hide(id));
                await D.wait(0.52);
              }
              D.s.thing('bag').userData.openT = 0;
              D.sfx('zip');
              await p;
            },
            async (D, say) => {
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.act('you', 'yay');
              await say({ shot: D.two('you', 'mama', { pad: 0.8, h: 1.45, y: 0.95 }), act: 'clap' });
            },
          ],
        },
        {
          like: /video|\bgo with|wall|seawall|watch|\bphone|kunan|panoorin|manood|\bnood|silip|\bwaves?\b|\balon|\bone\b|\bisa\b|sama|\btara\b|\bthere\b|\bdoon\b/,
          bond: { tonton: 1, mama: -1 },
          you: async (D, say) => {
            await say({ shot: null, act: 'yay' });
          },
          cues: [
            async (D, say) => {
              D.s.drop('phone');
              D.on({
                you: [0.8, -1.3, PI, { open: false, mood: 'happy' }],
                tonton: [1.42, -1.18, PI, { open: false, mood: 'joy' }],
              });
              D.give('phone', 'tonton', { hand: 'R', y: 1.02, z: 0.26, rx: 0.1 });
              for (const c of ['you', 'tonton']) D.A(c).lookAt(null);
              D.cam(D.free([1.1, 1.55, 3.6], [1.12, 1.15, -2.2], 46));
              const w = wave(D, 2.2, 1.1);
              D.a.bed({ sea: 1.5 });
              await D.wait(1.25);
              D.s.W.splash.burst(1.1, 1.0, -2.2);
              D.s.W.splash.burst(0.7, 0.8, -1.9);
              D.shake(0.6);
              await say({ shot: null });
              void w;
            },
            async (D, say) => {
              D.s.hide('phone');
              for (const c of ['you', 'tonton']) {
                D.mood(c, 'surprised');
                D.A(c).yawT = c === 'you' ? 0.25 : -0.25;
                D.act(c, 'shiver', { dur: 4 });
              }
              D.a.bed({ sea: 1.1 });
              const p = say({ shot: D.two('you', 'tonton', { pad: 0.85, h: 1.55, y: 0.8 }) });
              await D.wait(1.0);
              mood(D, 'worried', 'you', 'tonton');
              D.look('you', 'tonton');
              D.look('tonton', 'you');
              await p;
            },
            async (D, say) => {
              D.A('papa').release();
              D.on({ papa: [3.6, 0.8, -1.0, { open: false, mood: 'afraid' }] });
              D.to('papa', 2.42, 0.2, { v: 2.6, face: -0.75 });
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('tonton', 'papa');
              D.to('you', 0.98, 0.1, { v: run, face: 0.6 });
              D.to('tonton', 1.62, 0.28, { v: run, face: 0.4 });
              await D.wait(0.5);
              await say({ shot: D.free([1.75, 1.45, 5.3], [1.72, 1.02, 0.2], 42), act: 'open' });
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Thursday, 3:00 PM
    d_leave: {
      near: 'migo',
      still: 1.4,
      set(D) {
        const W = inside(D, 'gusty', 'grey');
        W.table.position.set(-1.45, 0, -0.75);
        W.chairs[0].position.set(-2.3, 0, -0.3);
        W.chairs[1].position.set(-0.65, 0, -1.3);
        radioAt(D, -1.55, TY, -0.72, 0.3);
        D.put('bag', 0.3, 0, -0.02, 0.3);
        D.music('hush');
        D.on({
          you: [0.02, -0.52, 0.2],
          migo: [0.56, -0.36, -0.1],
          mama: [-0.52, -0.78, 0.3],
          papa: [-1.06, -0.3, 0.5],
          lola: [-1.74, 0.3, 0.8, { low: ['sit', { h: 0.4 }] }],
        });
        D.cam(D.free([0.35, 1.45, 5.0], [0.35, 1.02, -0.8], 42));
      },
      cues: [
        async (D, say) => {
          const d = D.V(1.5, 1.2, -2.5);
          D.eyes(d);
          mood(D, 'surprised', 'you', 'migo');
          await say({ shot: null, c: '#8a5a2b', sec: 1.4 });
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 1;
          D.sfx('door');
          D.wear('tanod', CAPE);
          D.on({ tanod: [1.5, -2.75, 0, { mood: 'worried' }] });
          D.give('mega', 'tanod', { hand: 'R', x: -0.13, y: 1.27, z: 0.3 });
          await D.to('tanod', 1.5, -2.02, { v: 1.3, face: -0.2 });
          D.eyes('tanod');
          await say({ shot: D.free([1.02, 1.35, 1.6], [1.4, 1.16, -2.0], 36), act: null, sound: null });
        },
        async (D, say) => {
          cut(D, 'shore', 'gusty', null, { you: [-5.1, -0.52, 0.55, { open: false, mood: 'neutral' }] });
          const W = D.s.W;
          W.boats('up');
          W.wall.visible = true;
          W.tide('rough');
          W.doorT = W.doorK = 1;
          D.a.bed({ sea: 1.0 });
          D.s.leaves.kT = D.s.leaves.k = 0.7;
          D.look('you', D.V(2, 0.6, 2));
          D.cam(
            D.free([-6.4, 1.75, 5.2], [-3.6, 0.95, 0.4], 46, {
              to: [
                [-5.2, 1.7, 5.4],
                [-2.2, 0.85, 0.4],
              ],
              sec: 5,
            }),
          );
          await say({ shot: null });
        },
        async (D, say) => {
          D.on({ migo: [-4.52, -0.12, -0.2, { mood: 'neutral' }], you: [-5.02, -0.18, 0.35] });
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({ shot: D.two('you', 'migo', { pad: 0.85, h: 1.4, y: 0.7 }), act: 'shrug' });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.cam(D.free([-4.4, 1.4, 4.6], [-4.55, 0.9, -0.4], 42), 0.5);
      },
      ways: [
        {
          sure: /\b(?:leave (?:now|early|today|right away|at once)|let's leave|we (?:should|must|have to) leave)\b/,
          like: /leave|go now|\bnow\b|\balis|umalis|\btara\b|lumikas|likas|evacuate|school|eskuwela|paaralan|truck|\btrak|ngayon na|\bna tayo/,
          bond: { tanod: 1, papa: 1 },
          async go(D, s) {
            void s;
          },
          you: { act: 'shake' },
          cues: [
            async (D, say) => {
              cut(D, 'yard', 'gusty', null, {});
              const W = home(D, 'gusty', 'grey', 'strap');
              W.q.table.visible = false;
              for (const c of W.q.chairs) c.visible = false;
              D.music('tense');
              D.on({
                papa: [1.58, -1.86, 0.9, { open: false, mood: 'sure' }],
                lola: [0.72, -0.8, 0.9, { mood: 'worried' }],
              });
              D.act('papa', 'crouch', { hold: true });
              D.look('lola', 'papa');
              D.look('papa', D.V(1.95, 0.5, -1.9));
              D.cam(D.free([1.05, 1.35, 2.9], [1.5, 0.46, -1.7], 42));
              const p = say({ shot: null });
              D.sfx('click', 0.8);
              await D.wait(2.5);
              cut(D, 'shore', 'rainy', null, {});
              const V = D.s.W;
              V.boats('up');
              V.wall.visible = true;
              V.tide('rough');
              heavy(D);
              D.a.bed({ sea: 1.0 });
              D.wear([...ALL, 'tanod'], CAPE);
              D.on({
                papa: [-4.55, 0.62, R, { open: false }],
                lola: [-5.1, 0.8, R, { open: false }],
                mama: [-3.8, 0.5, R, { open: false }],
                you: [-3.15, 0.92, R, { open: false }],
                migo: [-2.62, 0.7, R, { open: false }],
              });
              D.give('bag', 'mama', { hand: 'L', y: 0.5, off: [0.03, -0.34, 0.02] });
              D.hands('papa', 'lola');
              D.hands('you', 'migo');
              const t = D.put('rtruck', 1.7, 0, 2.55);
              t.userData.on = true;
              for (const c of ALL) D.to(c, D.A(c).pos.x - D.X + 3.2, D.A(c).pos.z, { v: 0.85 });
              D.cam(
                D.free([-2.6, 1.65, 7.6], [-2.4, 0.98, 0.7], 42, {
                  to: [
                    [-1.2, 1.6, 7.6],
                    [-0.9, 0.98, 0.7],
                  ],
                  sec: 4.5,
                }),
              );
              await p;
              await D.wait(0.8);
              D.handsEnd();
            },
            async (D, say) => {
              for (const c of ALL) {
                const a = D.A(c);
                a.path = null;
              }
              D.off('lola', 'papa', 'mama');
              D.hide('bag');
              D.on({
                you: [-0.72, 0.72, 0.55, { mood: 'happy' }],
                migo: [-1.22, 0.86, 0.65, { mood: 'happy' }],
                tanod: [-0.05, 0.42, -0.45, { mood: 'happy' }],
              });
              D.look('tanod', 'you');
              D.look('you', 'tanod');
              D.look('migo', 'tanod');
              D.s.hide('rtruck');
              await say({ shot: D.group(['migo', 'you', 'tanod'], { pad: 0.72, h: 1.8, y: 0.92 }), act: 'yay' });
            },
          ],
        },
        {
          like: /\bwait\b|hintay|\bstay\b|\bhome\b|\bbahay\b|later|mamaya|when the water|pag ?dating|kapag|little|sandali|not yet|hindi pa|\bmuna\b/,
          bond: { tanod: -1 },
          you: { act: 'think' },
          cues: [
            async (D, say) => {
              cut(D, 'shore', 'dusk', null, {});
              const W = D.s.W;
              W.boats('up');
              W.wall.visible = true;
              W.tide('road');
              W.doorT = W.doorK = 1;
              W.glow.visible = true;
              heavy(D);
              flashes(D, 7);
              D.music('storm');
              D.a.bed({ sea: 1.3, water: 0.6 });
              D.wear([...ALL, 'tanod'], CAPE);
              D.on({ papa: [-5.6, -0.62, 0.3, { mood: 'afraid' }], mama: [-5.02, -0.6, 0.2, { mood: 'afraid' }] });
              const p = say({
                shot: D.free([-2.4, 1.85, 6.8], [-3.7, 0.85, 0.2], 44, {
                  to: [
                    [-3.6, 1.55, 5.6],
                    [-4.7, 0.75, -0.2],
                  ],
                  sec: 5,
                }),
              });
              await D.wait(0.7);
              W.tide('knee', 3.0);
              await p;
            },
            async (D, say) => {
              D.s.water = D.s.W.sea?.yT ?? 0.2;
              rope(D);
              D.on({
                tanod: [-2.55, 0.42, -0.8, { open: false, mood: 'afraid' }],
                you: [-3.55, 0.05, R - 0.4, { open: false, mood: 'afraid' }],
                migo: [-4.05, 0.0, R - 0.4, { open: false, mood: 'afraid' }],
                papa: [-5.1, -0.45, 0.7, { mood: 'afraid' }],
                mama: [-4.55, -0.25, 0.9, { mood: 'afraid' }],
                lola: [-5.62, -0.6, 0.6, { mood: 'afraid' }],
              });
              hold(D, [
                ['you', 0.68],
                ['migo', 0.62],
              ]);
              D.eyes('tanod');
              D.look('tanod', 'you');
              await say({ shot: D.free([-2.7, 1.45, 5.4], [-3.05, 1.0, 0.1], 41), act: 'open' });
            },
            async (D, say) => {
              const p0 = {
                  tanod: [-1.35, 1.05, 0.85],
                  you: [-2.1, 0.62, 0.68],
                  migo: [-2.68, 0.48, 0.6],
                  mama: [-3.3, 0.42, 0.9],
                  lola: [-3.95, 0.12, 0.8],
                  papa: [-4.55, 0.0, 0.92],
                },
                m = {};
              for (const c in p0) m[c] = [p0[c][0], p0[c][1], R, { open: false, mood: 'worried' }];
              D.on(m);
              hold(
                D,
                Object.entries(p0).map(([c, v]) => [c, v[2]]),
              );
              const t = D.put('rtruck', 3.7, 0, 2.55);
              t.userData.on = true;
              for (const c in p0) {
                D.A(c).lookAt(null);
                D.to(c, p0[c][0] + 1.7, p0[c][1] + 0.42, { v: 0.42 });
              }
              await say({
                shot: D.free([-0.9, 1.75, 8.0], [-1.0, 0.98, 0.9], 42, {
                  to: [
                    [0.1, 1.7, 7.8],
                    [0.0, 0.98, 0.9],
                  ],
                  sec: 5,
                }),
              });
              drop(D, ...Object.keys(p0));
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Thursday, 4:30 PM
    d_papa: {
      near: 'papa',
      still: 1.2,
      set(D, s) {
        coast(D, 'rainy', s.flags.wait ? 'road' : 'rough');
        heavy(D);
        D.music('soft');
        D.wear([...ALL, 'tanod'], CAPE);
        aboard(D, 0.2, false);
        mood(D, 'worried', 'you', 'migo', 'mama', 'lola');
        D.on({
          papa: [3.15, 1.42, -0.95, { open: false, mood: 'worried' }],
          tanod: [-2.35, 1.3, 0.6, { mood: 'neutral' }],
        });
        D.eyes('papa', 'you', 'mama', 'migo', 'lola');
        D.look('papa', 'mama');
        D.cam(
          D.free([0.2, 1.75, 9.4], [0.35, 1.35, 1.8], 40, {
            to: [
              [1.9, 1.7, 8.8],
              [2.05, 1.25, 1.6],
            ],
            sec: 5,
          }),
        );
      },
      cues: [
        async (D, say) => {
          await say({ shot: null });
        },
        async (D, say) => {
          D.act('papa', 'point', { at: [4.4, 0.7, 0.3], dur: 2.0 });
          await say({ shot: D.free([3.35, 1.45, 5.6], [3.45, 1.05, 0.8], 40), act: null });
        },
        async (D, say) => {
          await say({ shot: D.free([1.6, 1.95, 5.8], [1.62, 1.62, 2.4], 34), act: 'open' });
        },
        async (D, say) => {
          D.look('you', 'papa');
          await say({ shot: D.free([0.5, 1.75, 5.2], [0.5, 1.42, 2.6], 30), act: null });
        },
      ],
      hold(D) {
        D.look('papa', 'you');
        D.look('you', 'papa');
        D.cam(D.free([2.0, 1.7, 8.2], [2.05, 1.25, 1.8], 40), 0.6);
      },
      ways: [
        {
          like: /come with|\bcome\b|please|people|sumama|sama|\bpa\b.*(tara|halika)|halika|papa.*(come|sama)|matter|mahalaga|\btao\b|only.*papa|iisa|tara na/,
          bond: { papa: 2, mama: 1 },
          you: async (D, say) => {
            await say({
              shot: D.free([1.0, 1.75, 6.8], [1.18, 1.36, 2.1], 38),
              act: 'reach',
              ao: { at: [2.7, 1.3, 1.9], dur: 3 },
            });
          },
          cues: [
            async (D, say) => {
              const p = D.A('papa');
              D.look('papa', D.V(4.4, 0.6, 0.3));
              D.face('papa', 0.8, false);
              const w = say({ shot: D.free([3.2, 1.45, 5.4], [3.3, 1.02, 0.9], 41) });
              await D.wait(1.7);
              D.look('papa', 'you');
              D.face('papa', -1.1, false);
              D.mood('papa', 'tender');
              await D.wait(1.4);
              D.cam(D.free([2.05, 1.65, 7.6], [2.15, 1.2, 2.0], 40));
              D.to('papa', 2.62, 2.3, { v: 1.2, face: -R, open: false });
              await w;
              void p;
            },
            async (D, say) => {
              aboard(D, 0.2, true);
              D.music('warm');
              mood(D, 'happy', ...ALL);
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('mama', 'papa');
              D.look('migo', 'papa');
              D.act('migo', 'cheer');
              await say({ shot: D.free([1.0, 1.9, 6.4], [1.02, 1.54, 2.2], 36), act: 'heart' });
            },
          ],
        },
        {
          like: /\bstay\b|\bokay\b|\bboat|bangka|guard|bantay|bantayan|take care|maiwan|iwan|\bleave\b|\bsige\b|alagaan|protect/,
          bond: { papa: 0, mama: -1 },
          you: async (D, say) => {
            await say({ shot: D.free([0.5, 1.75, 5.2], [0.5, 1.42, 2.6], 31), act: 'nod' });
          },
          cues: [
            async (D, say) => {
              D.on({ tanod: [2.45, 1.2, 0.75, { mood: 'worried' }] });
              D.look('tanod', 'papa');
              D.look('papa', 'tanod');
              D.face('papa', -0.6);
              await say({ shot: D.two('tanod', 'papa', { pad: 0.85, h: 1.85, y: 0.96 }), act: 'shake' });
            },
            async (D, say) => {
              D.off('tanod');
              D.act('mama', 'reach', { at: [2.6, 1.25, 2.3], hold: true });
              D.look('mama', 'papa');
              D.look('papa', 'mama');
              D.cam(D.free([1.95, 1.75, 7.6], [2.0, 1.28, 2.0], 40));
              const p = say({ shot: null });
              await D.to('papa', 2.66, 2.28, { v: 1.3, face: -R, open: false });
              D.act('papa', 'reach', { at: [2.0, 1.35, 2.4], dur: 1.2 });
              await D.wait(1.0);
              aboard(D, 0.2, true);
              mood(D, 'tender', 'papa', 'mama');
              mood(D, 'happy', 'you', 'migo', 'lola');
              D.eyes('papa', 'you', 'mama', 'migo');
              D.look('papa', 'mama');
              D.cam(D.free([1.2, 1.9, 6.4], [1.24, 1.54, 2.2], 36));
              await p;
              await D.wait(0.6);
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Thursday, 8:00 PM
    d_hall: {
      near: 'mama',
      set(D) {
        const W = night(D, true);
        W.kids('night');
        D.music('soft');
        camp(D);
        D.on({
          you: [-0.18, 1.62, 0.15, { low: FLOOR }],
          migo: [0.3, 1.72, -0.1, { low: FLOOR }],
          mama: [-0.72, 1.4, 0.35, { low: FLOOR }],
          lola: [0.72, 1.34, -0.3, { low: FLOOR }],
          papa: [-1.3, 1.22, 0.5, { low: FLOOR }],
          tonton: [1.46, 1.62, -0.35, { low: FLOOR }],
        });
        doze(D, 'mama', 'papa', 'lola', 'migo');
        D.cam(
          D.free([0.35, 1.7, 8.6], [0.45, 0.98, 0.2], 42, {
            to: [
              [0.15, 1.35, 6.6],
              [0.15, 0.72, 1.0],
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
          D.s.gust = 0.6;
          D.s.W.lit(false);
          D.sky('night', 0, 'hush');
          torch(D, 1.02, 0.02, 1.92, 4.2);
          D.look('you', D.V(1.2, 1.6, -2.4));
          D.mood('you', 'surprised');
          D.mood('tonton', 'surprised');
          await say({ shot: D.free([0.45, 1.5, 1.0], [0.45, 1.38, -2.5], 56) });
          D.s.gust = 0;
        },
        async (D, say) => {
          D.s.W.doorT = 1;
          D.mood('you', 'worried');
          const p = say({ shot: D.free([0.15, 1.15, 4.9], [-0.1, 0.62, 1.4], 40) });
          await D.wait(1.6);
          D.look('you', D.V(-2.3, 1.1, -2.4));
          D.cam(
            DOORWAY(D, {
              to: [
                [-1.35, 1.2, 0.6],
                [-2.34, 1.04, -2.5],
              ],
              sec: 4,
            }),
          );
          await p;
        },
        async (D, say) => {
          D.look('you', 'mama');
          await say({ shot: D.two('mama', 'you', { pad: 0.8, h: 1.25, y: 0.52, up: 0.08 }), act: 'think', of: 'you' });
        },
      ],
      hold(D) {
        D.look('you', 'mama');
        D.cam(D.free([-0.35, 1.15, 5.0], [-0.42, 0.58, 1.5], 40), 0.5);
      },
      ways: [
        {
          like: /\bwake\b|mama|\bma\b|\bask\b|gising|gisingin|together|kasama|samahan|magpasama|pasama|come with|grown/,
          bond: { mama: 1 },
          you: async (D, say) => {
            D.act('you', 'pat', { with: 'mama' });
            const p = say({ shot: D.two('mama', 'you', { pad: 0.8, h: 1.25, y: 0.52, up: 0.08 }), act: null });
            await D.wait(1.4);
            D.mood('mama', 'neutral');
            D.look('mama', 'you');
            await p;
          },
          cues: [
            async (D, say) => {
              await say({ shot: D.cu('mama', { abs: 0.25, w: 1.15, h: 0.95 }), act: 'nod' });
            },
            async (D, say) => {
              hall(D, {
                mama: [-0.05, -6.62, -R, { open: false, mood: 'neutral' }],
                you: [0.45, -6.28, -R, { open: false, mood: 'neutral' }],
              });
              beam(D, 'mama', () => {
                const m = D.A('mama').pos;
                return D.V(m.x - D.X - 2.0, 0.15, -6.5);
              });
              D.hands('mama', 'you');
              for (const c of ['mama', 'you']) {
                D.A(c).lookAt(null);
                D.to(c, D.A(c).pos.x - D.X - 2.6, D.A(c).pos.z, { v: 0.5 });
              }
              D.music('soft');
              await say({
                shot: D.free([0.5, 1.4, -1.6], [-0.15, 1.0, -6.4], 44, {
                  to: [
                    [-1.2, 1.35, -1.8],
                    [-1.75, 0.98, -6.4],
                  ],
                  sec: 6,
                }),
              });
              D.handsEnd();
            },
          ],
        },
        {
          like: /myself|\balone\b|by yourself|\bsleep|tulog|matulog|mag-isa|mag isa|\bako lang|\bdark\b|\bdilim|quietly|tahimik|let her/,
          bond: { mama: -1 },
          you: async (D, say) => {
            up(D, 'you');
            D.to('you', -1.55, 0.4, { v: 1.3, face: -0.5 });
            await say({ shot: D.free([-0.55, 1.35, 4.6], [-0.85, 0.85, 0.8], 41), act: null });
          },
          cues: [
            async (D, say) => {
              hall(D, { you: [0.45, -6.4, -R, { open: false, mood: 'worried' }] });
              D.glow('a', { on: 'you', c: '#a9bcff', i: 1.5, d: 4.5, y: 0.7 });
              const y = D.A('you');
              y.lookAt(null);
              D.to('you', -1.0, -6.4, { v: 0.7, face: 0.2 });
              const p = say({
                shot: D.free([0.5, 1.35, -1.8], [0.1, 0.98, -6.4], 44, {
                  to: [
                    [-0.8, 1.35, -1.8],
                    [-0.95, 0.98, -6.4],
                  ],
                  sec: 3,
                }),
              });
              await D.wait(3.0);
              D.mood('you', 'afraid');
              D.look('you', D.V(1.5, 1.2, -6.8));
              await D.wait(0.9);
              D.look('you', D.V(-3.2, 1.2, -6.8));
              await p;
            },
            async (D, say) => {
              D.on({ mama: [-3.4, -6.45, R, { open: false, mood: 'afraid' }] });
              beam(
                D,
                'mama',
                () => {
                  const m = D.A('you').pos;
                  return D.V(m.x - D.X, 0.5, -6.3);
                },
                2.2,
              );
              D.look('mama', 'you');
              D.face('you', -1.0, false);
              D.look('you', 'mama');
              D.to('mama', -1.92, -6.42, { v: 2.0, face: 1.0, open: false });
              await D.wait(0.7);
              await say({ shot: D.free([-1.35, 1.4, -2.4], [-1.42, 1.06, -6.4], 43), act: null });
            },
            async (D, say) => {
              D.A('mama').path = null;
              D.A('mama').pos.set(D.X - 1.56, STEP, -6.36);
              D.A('you').pos.set(D.X - 1.02, STEP, -6.34);
              D.mood('mama', 'tender');
              D.mood('you', 'sad');
              D.act('mama', 'hug', { with: 'you', dur: 2.2 });
              const p = say({ shot: D.two('mama', 'you', { pad: 0.85, h: 1.7, y: 0.98 }) });
              await D.wait(2.5);
              D.mood('you', 'tender');
              D.hands('mama', 'you');
              for (const c of ['mama', 'you']) {
                D.A(c).lookAt(null);
                D.to(c, D.A(c).pos.x - D.X - 1.4, D.A(c).pos.z, { v: 0.6 });
              }
              D.cam(D.free([-1.9, 1.4, -2.0], [-1.95, 1.0, -6.4], 44));
              await p;
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Thursday, 11:00 PM
    d_water: {
      tone: 'tense',
      near: 'lola',
      still: 1.6,
      set(D) {
        const W = night(D, false);
        W.kids(null);
        W.chairs[0].visible = false;
        D.music('storm');
        flashes(D, 7);
        camp(D);
        torch(D, 1.02, 0.02, 1.95, 3.4);
        D.on({
          you: [-0.18, 1.62, 0.15, { low: FLOOR, mood: 'sleepy' }],
          migo: [0.3, 1.72, -0.1, { low: FLOOR, mood: 'sleepy' }],
          mama: [-0.72, 1.4, 0.35, { low: FLOOR, mood: 'sleepy' }],
          lola: [0.72, 1.34, -0.3, { low: FLOOR, mood: 'sleepy' }],
          papa: [-1.3, 1.22, 0.5, { low: FLOOR, mood: 'sleepy' }],
        });
        D.cam(D.free([0.0, 1.05, 4.6], [-0.15, 0.52, 1.5], 38));
      },
      cues: [
        async (D, say) => {
          D.flood(1, 3.5);
          D.sfx('splash2', 0.35);
          const p = say({ shot: null });
          await D.wait(0.8);
          D.mood('you', 'surprised');
          D.look('you', D.V(-2.3, 0.1, -2.3));
          D.act('you', 'shiver', { dur: 1.6 });
          await D.wait(1.2);
          D.cam(D.free([-1.05, 0.95, 1.2], [-2.25, 0.3, -2.4], 46));
          await p;
        },
        async (D, say) => {
          mood(D, 'surprised', 'migo', 'mama', 'papa', 'lola');
          D.eyes(D.V(-2.3, 0.1, -2.3), 'migo', 'mama', 'papa', 'lola');
          await say({ shot: D.cu('you', { abs: 0.1, w: 1.15, h: 0.95 }), act: null });
        },
        async (D, say) => {
          const W = D.s.W;
          W.doorT = 1;
          D.sfx('door');
          up(D, ...ALL);
          D.A('you').pos.z = 1.35;
          D.on({ tanod: [-2.3, -2.95, 0.3, { open: false, mood: 'worried' }] });
          D.give('flashlight', 'tanod', { hand: 'R', z: 0.26 });
          D.glow('a', { p: [-1.4, 1.9, 0.4], c: '#ffe2a8', i: 4.6, d: 8 });
          D.eyes('tanod');
          D.to('tanod', -1.92, -1.55, { v: 1.7, face: 0.55 });
          await D.wait(0.5);
          await say({ shot: D.free([-0.95, 1.35, 1.0], [-1.86, 1.08, -1.6], 46), act: 'wave' });
        },
        async (D, say) => {
          mood(D, 'worried', ...ALL);
          D.look('migo', 'you');
          D.look('you', 'migo');
          D.put('truck', 0.62, 0.05, 1.98, 0.5);
          await say({
            shot: D.two('you', 'migo', { pad: 0.85, h: 1.4, y: 0.7 }),
            act: 'tug',
            ao: { with: 'you', dur: 1.6 },
          });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.look('lola', 'you');
        D.cam(D.group(['you', 'migo', 'lola'], { pad: 0.72, h: 1.6, y: 0.8 }), 0.5);
      },
      ways: [
        {
          like: /\bup\b|second floor|upstairs|stairs|lola|hand|leave|climb|akyat|hagdan|itaas|\btaas\b|kamay|iwan|\balis|pangalawa|ikalawang/,
          bond: { lola: 2, migo: 1 },
          you: async (D, say) => {
            D.hands('you', 'lola');
            await say({ shot: D.group(['you', 'migo', 'lola'], { pad: 0.72, h: 1.65, y: 0.84 }), act: null });
            D.handsEnd();
          },
          cues: [
            async (D, say) => {
              cut(D, 'stair', 'night', null, {});
              D.flood(1);
              D.music('storm');
              D.glow('a', { p: [1.6, 3.0, 2.2], c: '#ffe2a8', i: 5.2, d: 9 });
              D.on({
                papa: [0.85, -0.35, R, { open: false, mood: 'worried' }],
                migo: [0.3, -0.1, R, { open: false, mood: 'worried' }],
                you: [-0.3, 0.12, R, { open: false, mood: 'worried' }],
                lola: [-0.82, -0.22, R, { open: false, mood: 'worried' }],
                mama: [-1.55, 0.05, R, { open: false, mood: 'worried' }],
              });
              D.hands('you', 'lola');
              climb(
                D,
                [
                  ['papa', 3.0],
                  ['migo', 3.0],
                  ['you', 3.0],
                  ['lola', 3.0],
                  ['mama', 3.0],
                ],
                0.66,
              );
              await say({
                shot: D.free([0.35, 1.65, 6.6], [0.45, 1.15, -0.3], 44, {
                  to: [
                    [1.9, 2.35, 6.4],
                    [2.0, 1.85, -0.3],
                  ],
                  sec: 5.5,
                }),
              });
              D.handsEnd();
            },
            async (D, say) => {
              upper(D, {
                you: [-0.18, 1.36, 0.25, { low: FLOOR, mood: 'happy' }],
                lola: [0.34, 1.28, -0.25, { low: FLOOR, mood: 'happy' }],
                migo: [-0.68, 1.44, 0.4, { low: FLOOR, mood: 'neutral' }],
                mama: [-1.18, 1.05, 0.5, { low: FLOOR, mood: 'neutral' }],
                papa: [1.3, 0.98, -0.5, { low: FLOOR, mood: 'neutral' }],
              });
              D.look('lola', 'you');
              D.look('you', 'lola');
              await say({
                shot: D.group(['migo', 'you', 'lola'], { pad: 0.72, h: 1.25, y: 0.52, up: 0.08 }),
                act: 'heart',
              });
            },
          ],
        },
        {
          like: /\bsave\b|\bbags?\b|blanket|kumot|things|gamit|\btoy|laruan|\btruck\b|\btrak|first|\bmuna\b|kunin|kuhanin|buhat|ligpit/,
          bond: { lola: -1, papa: -1 },
          you: async (D, say) => {
            await say({ shot: null, act: 'open' });
          },
          cues: [
            async (D, say) => {
              D.handsEnd();
              D.off('lola', 'mama', 'papa');
              D.on({ you: [-0.62, 1.3, 0.35, { mood: 'worried' }], migo: [0.62, 0.86, -0.4, { mood: 'afraid' }] });
              D.look('you', D.s.thing('bag').position);
              D.flood(3, 6);
              D.cam(D.free([-0.05, 1.45, 6.2], [-0.12, 0.4, 1.0], 42));
              const p = say({ shot: null });
              await D.act('you', 'pick', { dur: 0.9 });
              D.give('bag', 'you', { hand: 'L', y: 0.5, off: [0.03, -0.34, 0.02] });
              await D.wait(0.4);
              D.to('you', 0.02, 1.42, { v: 1.1, face: 0.5 });
              D.look('you', D.V(0.6, 0.2, 1.9));
              await D.wait(0.9);
              await D.act('you', 'pick', { dur: 0.9 });
              D.give('clothes', 'you', { hand: 'R', y: 0.62, z: 0.26 });
              D.mood('you', 'afraid');
              D.look('you', D.V(0.2, 0.2, 1.3));
              D.act('migo', 'shiver', { dur: 2 });
              await p;
            },
            async (D, say) => {
              D.on({ papa: [-1.9, 0.2, 0.9, { open: false, mood: 'afraid' }] });
              D.to('papa', -0.72, 0.98, { v: 2.0, face: 0.8 });
              D.look('papa', 'you');
              D.look('you', 'papa');
              D.look('migo', 'papa');
              D.face('you', -0.5);
              await D.wait(0.5);
              await say({ shot: D.free([-0.25, 1.5, 6.0], [-0.22, 0.82, 0.9], 41), act: 'open' });
            },
            async (D, say) => {
              cut(D, 'stair', 'night', null, {});
              D.flood(2);
              D.music('storm');
              D.glow('a', { p: [1.6, 3.0, 2.2], c: '#ffe2a8', i: 5.2, d: 9 });
              D.on({
                papa: [0.72, -0.32, R, { open: false, mood: 'worried' }],
                you: [0.15, -0.05, R, { open: false, mood: 'afraid' }],
                migo: [1.35, 0.0, R, { open: false, mood: 'worried' }],
              });
              D.hands('papa', 'you');
              climb(
                D,
                [
                  ['papa', 2.7],
                  ['you', 2.7],
                  ['migo', 2.7],
                ],
                0.62,
              );
              await say({
                shot: D.free([0.6, 1.65, 6.2], [0.7, 1.15, -0.3], 43, {
                  to: [
                    [2.0, 2.35, 6.0],
                    [2.1, 1.9, -0.3],
                  ],
                  sec: 5,
                }),
              });
              D.handsEnd();
            },
          ],
        },
      ],
    },
    // ------------------------------------------------ Friday, 10:00 AM
    d_well: {
      near: 'migo',
      set(D) {
        const W = coast(D, 'morning', 'calm');
        D.s.leaves.kT = D.s.leaves.k = 0;
        W.boats('mess');
        W.weed.visible = true;
        W.well.visible = true;
        W.doorT = W.doorK = 1;
        D.music('play');
        D.on({
          papa: [-1.55, 1.25, -R, { open: false }],
          lola: [-0.95, 1.05, -R, { open: false }],
          mama: [-0.4, 1.45, -R, { open: false }],
          you: [0.22, 1.05, -R, { open: false }],
          migo: [0.72, 1.35, -R, { open: false }],
        });
        D.give('bag', 'mama', { hand: 'L', y: 0.5, off: [0.03, -0.34, 0.02] });
        for (const c of ALL) {
          D.A(c).lookAt(null);
          D.to(c, D.A(c).pos.x - D.X - 2.2, D.A(c).pos.z - 0.2, { v: 0.85, face: 0.2 });
        }
        D.cam(
          D.free([-0.6, 2.6, 6.6], [-1.0, 0.0, 0.2], 46, {
            to: [
              [-1.6, 2.45, 7.4],
              [-2.2, 0.35, -0.2],
            ],
            sec: 4,
          }),
        );
      },
      cues: [
        async (D, say) => {
          const p = say({ shot: null });
          await D.wait(3.6);
          D.cam(D.free([-3.2, 1.65, 8.4], [-3.5, 1.0, -0.6], 42), 1.4);
          await p;
        },
        async (D, say) => {
          for (const c of ALL) D.A(c).path = null;
          D.on({
            papa: [-0.35, 0.95, 0.5, { mood: 'joy' }],
            you: [-0.95, 1.1, 0.6, { mood: 'happy' }],
            migo: [-1.45, 1.25, 0.7, { mood: 'joy' }],
          });
          const b = D.V(-0.9, 0.3, -0.6);
          D.look('you', b);
          D.look('migo', b);
          await say({ shot: D.free([-0.75, 1.55, 6.2], [-0.7, 0.9, 0.0], 42), act: 'yay' });
        },
        async (D, say) => {
          D.on({ migo: [0.92, 0.95, 0.2, { mood: 'worried' }], you: [0.42, 1.05, 0.25] });
          D.off('papa');
          D.look('migo', 'you');
          D.look('you', 'migo');
          await say({
            shot: D.free([1.0, 1.35, 4.9], [1.02, 0.78, 0.4], 42),
            act: 'point',
            ao: { at: [1.55, 0.6, 0.42] },
          });
        },
      ],
      hold(D) {
        D.look('you', 'migo');
        D.cam(D.free([0.95, 1.35, 5.2], [0.95, 0.8, 0.4], 42), 0.5);
      },
      ways: [
        {
          like: /bottle|\bbote|go bag|\bbag\b|not from|clean water|malinis|huwag|\bwag\b|binaon|baon|\bdrink this|salt|maalat|germ|mikrobyo/,
          bond: { migo: 1, mama: 1 },
          async go(D) {
            D.give('water', 'you', { hand: 'R', y: 0.66, z: 0.24, off: [0, -0.05, 0] });
          },
          you: { act: 'shake', shot: null },
          cues: [
            async (D, say) => {
              const p = say({ shot: D.two('you', 'migo', { pad: 0.8, h: 1.35, y: 0.68 }) });
              await D.wait(0.8);
              D.s.drop('water');
              D.give('water', 'migo', { hand: 'R', x: -0.04, y: 0.8, z: 0.17, off: [0, -0.04, 0], rx: -1.0 });
              D.mood('migo', 'happy');
              D.sfx('gulp', 0.6);
              await D.wait(1.3);
              D.give('water', 'migo', { hand: 'R', y: 0.55, z: 0.22 });
              D.mood('migo', 'joy');
              D.act('you', 'clap');
              await p;
            },
            async (D, say) => {
              D.on({ mama: [0.02, 0.72, 0.6, { mood: 'happy' }] });
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.look('migo', 'mama');
              await say({ shot: D.group(['mama', 'you', 'migo'], { pad: 0.7, h: 1.75, y: 0.9 }), act: 'heart' });
            },
          ],
        },
        {
          like: /\bwell\b|\bbalon|poso|looks? clean|\bclear\b|malinaw|mukhang|\bdrink it|inumin|uminom|\binom|\bokay\b|\bsip\b|sumalok/,
          bond: { mama: -1 },
          you: { act: 'yay', shot: null },
          cues: [
            async (D, say) => {
              D.A('you').pos.set(D.X + 1.05, 0, 0.78);
              D.face('you', 0.5);
              D.A('migo').pos.set(D.X + 0.52, 0, 1.0);
              D.face('migo', 0.5);
              D.look('migo', 'you');
              D.give('mug', 'you', { hand: 'R', x: -0.03, y: 0.86, z: 0.17, off: [0, -0.02, 0] });
              D.look('you', null);
              D.mood('you', 'neutral');
              const p = say({ shot: D.cu('you', { abs: 0.2, w: 1.25, h: 1.0 }) });
              D.sfx('gulp', 0.6);
              await D.wait(1.4);
              D.give('mug', 'you', { hand: 'R', y: 0.58, z: 0.26 });
              D.mood('you', 'surprised');
              D.act('you', 'shiver', { dur: 1.2 });
              D.sfx('blow', 0.6);
              await D.wait(0.8);
              D.mood('you', 'sad');
              D.act('you', 'shake');
              await p;
            },
            async (D, say) => {
              D.on({ mama: [-0.35, 0.8, 0.9, { open: false, mood: 'worried' }] });
              D.to('mama', 0.1, 0.85, { v: run, face: 0.9 });
              D.s.hide('mug');
              D.look('mama', 'you');
              D.look('you', 'mama');
              D.face('you', -0.5);
              D.look('migo', 'mama');
              await say({ shot: D.group(['mama', 'migo', 'you'], { pad: 0.72, h: 1.75, y: 0.9 }), act: 'open' });
            },
            async (D, say) => {
              clinic(D);
              D.music('soft');
              D.act('you', 'heart', { dur: 3 });
              await say({ shot: D.group(['mama', 'you', 'doctor'], { pad: 0.66, h: 1.7, y: 0.9 }) });
            },
          ],
        },
      ],
    },
  },
  ending(D, s, k) {
    const W = coast(D, 'sunny', 'calm'),
      good = k === 'hero' || k === 'safe',
      w = k === 'wait',
      m = good ? 'grin' : 'worried',
      x = -2.55;
    D.s.leaves.kT = D.s.leaves.k = 0;
    W.doorT = W.doorK = 1;
    W.boats(good ? 'up' : 'mess');
    W.weed.visible = true;
    D.music('warm');
    D.on({
      you: [x - 0.1, 0.92, 0.05, { mood: k === 'hero' ? 'proud' : good ? 'happy' : 'worried' }],
      migo: [x + 0.36, 1.06, -0.1, { mood: good ? 'joy' : 'worried' }],
      mama: [k === 'lucky' ? x - 0.66 : x + 0.86, 0.58, k === 'lucky' ? 0.35 : -0.35, { mood: m }],
      lola: [k === 'lucky' ? x + 0.88 : x + 1.38, 0.78, -0.5, { mood: m }],
      papa: [k === 'lucky' ? x + 1.42 : w ? x - 1.3 : x - 0.66, w ? 0.5 : 0.6, k === 'lucky' ? -0.4 : 0.4, { mood: m }],
    });
    if (w) D.on({ tanod: [x - 0.7, 0.8, 0.4, { mood: 'worried' }] });
    D.eyes('you');
    D.look('you', 'cam');
    D.cam(
      D.group(w ? ['papa', 'tanod', 'you', 'migo', 'mama', 'lola'] : ['papa', 'you', 'migo', 'mama', 'lola'], {
        pad: 0.62,
        h: 1.8,
        y: 0.92,
        max: 3.2,
      }),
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
// Mama shows where the house is on the map of the barangay
async function mapLine(D, say) {
  cut(D, 'sala', 'cloudy', 'day', {});
  const W = D.s.W;
  W.table.position.set(0, 0, TZ);
  W.chairs[0].position.x = -1.7;
  W.chairs[1].position.x = 1.6;
  const p0 = [0.02, TY + 0.004, TZ + 0.02],
    m = D.put('mapsea', ...p0, 0.02);
  m.userData.ring(false);
  D.music('soft');
  D.on({
    mama: [0.34, -0.56, -0.15, { mood: 'worried' }],
    you: [-0.32, -0.54, 0.15, { mood: 'worried' }],
    migo: [-0.92, -0.1, 0.9, { mood: 'worried' }],
    lola: [0.98, -0.3, -0.8, { mood: 'worried' }],
  });
  const v = D.V(...p0);
  D.eyes(v);
  D.act('mama', 'reach', { at: [0.16, TY + 0.06, TZ + 0.06], hold: true });
  const p = say({ shot: D.free([0.02, 1.78, 3.4], [0.02, 0.92, -0.2], 38) });
  await D.wait(1.3);
  m.userData.ring(true);
  D.sfx('pop', 0.6);
  D.cam(D.free([0.02, 2.3, 1.32], [0.02, TY, TZ + 0.04], 38), 0.7);
  await D.wait(2.6);
  D.look('mama', 'you');
  D.look('you', 'mama');
  D.cam(D.free([0.02, 1.45, 3.7], [0.02, 0.95, -0.2], 38), 0.6);
  await p;
}
