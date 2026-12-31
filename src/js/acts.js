// Bits of staging that more than one story uses.
export const run = 2.5,
  brisk = 1.5,
  S = Math.sin,
  PI = Math.PI;
export const TY = 0.612,
  TZ = 0.12; // the table top in the sala
export const radioAt = (D, x, y, z, ry = 0) => D.put('radio', x, y, z, ry);
export function packing(SPOT) {
  // things on the table hop into the go bag, and back out. SPOT: [x, z, turn]
  const up = (id) => (id === 'flashlight' ? 0.03 : id === 'whistle' ? 0.01 : 0);
  return {
    lay(D) {
      const W = D.s.W,
        t = W.table;
      t.visible = true;
      t.position.set(0, 0, TZ);
      W.chairs[0].position.x = -1.7;
      W.chairs[1].position.x = 1.6;
      D.put('bag', 0, TY, TZ - 0.06, 0);
      D.s.thing('bag').userData.openT = 1;
      for (const id in SPOT) {
        const [x, z, r] = SPOT[id];
        D.put(id, x, TY + up(id), TZ + z, r);
      }
      if (SPOT.whistle) D.s.thing('whistle').rotation.x = -0.9;
    },
    acts: {
      toggle(D, s, id, on) {
        const p = D.s.thing(id),
          [x, z] = SPOT[id] ?? [0, 0];
        p.visible = true;
        const a = D.A('you');
        a.acts.length = 0;
        a.act('reach', { at: D.V(on ? x * 0.7 : 0, TY + 0.12, TZ + 0.05), dur: 0.7 });
        D.mood('you', 'happy');
        if (on) {
          D.toss(id, [0, TY + 0.3, TZ - 0.07], 0.34, { arc: 0.16 }).then(() => {
            if (D.ui.picks?.includes(id) || !D.ui.asking) p.visible = false;
          });
        } else {
          p.position.set(D.X, TY + 0.34, TZ - 0.07);
          D.toss(id, [x, TY + up(id), TZ + z], 0.34, { arc: 0.16 });
        }
        D.look('you', p.position.clone());
        D.look('mama', p.position.clone());
      },
      async packed(D, s) {
        for (const id of s.bag) D.s.hide(id);
        const b = D.s.thing('bag').userData;
        b.openT = 0;
        D.sfx('zip');
        D.look('you', 'mama');
        await D.wait(0.5);
        D.act('you', 'pat', {});
        await D.wait(0.3);
      },
      after: async (D, say, s) => {
        D.look('mama', 'you');
        await say({
          shot: D.two('you', 'mama', { pad: 0.7, h: 1.35, y: 0.95 }),
          act: s.log.at(-1).kind === 'good' ? 'clap' : 'shake',
        });
      },
      hold(D) {
        D.look('you', D.V(0, 0.65, 0.25));
        D.look('mama', 'you');
        D.cam(D.wide(0, 0.0, { w: 1.48, h: 1.28, y: 0.86, up: 0.3, push: 0 }), 0.6);
      },
    },
  };
}
// the flashlight stands on the table and lights the ceiling
export const torchOnTable = (D, x = 0.1, z = -0.55) => {
  D.put('flashlight', x, 0.7, z, 0, -PI / 2);
  D.s.thing('flashlight').userData.lit(true);
  D.glow('a', { p: [x, 1.75, z + 0.25], c: '#ffe2a8', i: 5.2, d: 6.5 });
};
export const flashes = (D, every = 6) => {
  let t = 2;
  D.s.free.storm = (dt) => {
    t -= dt;
    if (t < 0) {
      t = every * (0.6 + Math.random());
      D.s.env.flash();
      setTimeout(() => D.dead || D.sfx('thunder'), 500);
    }
  };
};
export const ride = (D, list, truck) => {
  D.s.free.ride = () => {
    const p = D.s.thing(truck).position;
    for (const [id, dx, dz] of list) {
      const c = D.A(id);
      c.pos.x = p.x + dx;
      c.pos.z = p.z + dz;
    }
  };
}; // people sitting in a truck
export const drive = (D, id, x, sec, o = {}) => {
  const p = D.s.thing(id),
    a = p.position.x,
    b = D.X + x;
  return D.each(sec, (u) => {
    const e = o.out ? u * u : 1 - (1 - u) * (1 - u);
    p.position.x = a + (b - a) * e;
    p.position.y = 0.012 * S(u * 40) * (1 - u);
  });
};
export const cheerNow = (D, l) => {
  let t = 0;
  D.s.free.joy = (dt) => {
    t -= dt;
    if (t < 0) {
      t = 2.2;
      const c = l[Math.floor(Math.random() * l.length)];
      D.act(c, c === 'migo' ? 'cheer' : 'clap');
    }
  };
};
// the last line of a story is said to the player's own character, so both are in the picture
export const toYou = (D, who) => {
  const a = D.A(who),
    y = D.A('you'),
    lo = Math.min(a.pos.x, y.pos.x) - 0.01,
    hi = Math.max(a.pos.x, y.pos.x) + 0.01;
  D.look('you', who); // the helmet's brim would hide a face that looks straight down
  return {
    act: 'talkB',
    to: 'you',
    ...(who === 'firefighter' ? { look: D.V(0.05, 1.22, 1.5) } : {}),
    shot: D.group(
      D.s.cast.filter((c) => c.H && c.root.visible && c.pos.x >= lo && c.pos.x <= hi),
      { pad: 0.8, h: 1.75, y: 0.9 },
    ),
  };
};
// a cut to another place inside one line: the caption stays on the screen, and no leaves fly indoors
export const cut = (D, ...a) => {
  const q = D.ui.quiet;
  D.ui.quiet = () => {};
  D.jump(...a);
  D.ui.quiet = q;
  if (!['shore', 'slope', 'yard'].includes(a[0])) calm(D);
};
export const calm = (D) => {
  D.s.leaves.kT = D.s.leaves.k = 0;
};
