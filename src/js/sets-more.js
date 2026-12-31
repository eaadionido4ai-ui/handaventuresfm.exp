// What the two newer settings add to the places: an earthquake at home, and a fire at school.
// Each part is made the first time its story plays, and every other story leaves it hidden.
import * as T from 'three';
import { damp, clamp, lerp } from './mat.js';
import { Block, rng } from './kit.js';
import { part, put, quiet } from './sets.js';
import { sign } from './cars.js';
import { Puffs, Flames } from './fire.js';
import { crowd, doll } from './crowd.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos;
// a jagged line in plaster
const crack = (b, x, y, z, l, seed, o = {}) => {
  const r = rng(seed),
    w = o.r ?? 0.01,
    k = o.k ?? 1;
  let px = x,
    py = y,
    a = o.a ?? -1.2;
  for (let i = 0; i < l; i++) {
    const n = (0.1 + r() * 0.11) * k,
      qx = px + C(a) * n,
      qy = py + S(a) * n;
    b.tube(
      [
        [px, py, z],
        [(px + qx) / 2 + 0.01 * k, (py + qy) / 2, z],
        [qx, qy, z],
      ],
      w * (1 - (i / l) * 0.6),
      o.c ?? '#5d5048',
      { k: 4, n: 3, flat: true },
    );
    if (i % 3 === 1) {
      const d = a + (r() < 0.5 ? 0.9 : -0.9);
      b.tube(
        [
          [qx, qy, z],
          [qx + C(d) * 0.06 * k, qy + S(d) * 0.06 * k, z],
          [qx + C(d) * 0.13 * k, qy + S(d) * 0.12 * k, z],
        ],
        w * 0.65,
        o.c ?? '#5d5048',
        { k: 4, n: 3, flat: true },
      );
    }
    px = qx;
    py = qy;
    a += (r() - 0.5) * 1.1;
  }
};
const dustOf = (w, h, z0, z1) => {
  const n = 120,
    g = new T.BufferGeometry(),
    a = new Float32Array(n * 3),
    r = rng(6),
    v = [];
  for (let i = 0; i < n; i++) {
    a.set([(r() - 0.5) * w, r() * h, lerp(z0, z1, r())], i * 3);
    v.push(0.5 + r() * 0.9);
  }
  g.setAttribute('position', new T.BufferAttribute(a, 3));
  const p = new T.Points(
    g,
    new T.PointsMaterial({ color: '#fff6e0', size: 0.028, transparent: true, opacity: 0, depthWrite: false }),
  );
  p.frustumCulled = false;
  p.visible = false;
  let k = 0;
  return {
    o: p,
    off() {
      k = 0;
      p.visible = false;
    },
    set(v) {
      k = v;
    },
    update(dt, q) {
      k = damp(k, q > 0.2 ? 0.75 : 0, 1.2, dt);
      p.visible = k > 0.02;
      p.material.opacity = k;
      if (!p.visible) return;
      const t = g.attributes.position;
      for (let i = 0; i < n; i++) {
        let y = t.getY(i) - dt * v[i];
        if (y < 0) y += h;
        t.setY(i, y);
      }
      t.needsUpdate = true;
    },
  };
};
// hide the added part whenever another story takes the place, and move it only while it is seen
const hook = (W, q, reset, update, shakes = false) => {
  const r0 = W.reset,
    u0 = W.update;
  W.reset = () => {
    r0();
    q.g.visible = false;
    if (shakes) W.shake = undefined;
  };
  W.update = (dt, t, st) => {
    u0(dt, t, st);
    if (q.g.visible) update(dt, t, st);
  };
  q.on = () => {
    q.g.visible = true;
    if (shakes) W.shake = 0;
    reset();
    return q;
  };
};

// ==================== the sala in The Big Shake at home =====================
export function homeShake(W) {
  if (W.q) return W.q.on();
  const zb = -2.2,
    q = (W.q = { g: new T.Group() });
  W.g.add(q.g);
  const add = (o, x = 0, y = 0, z = 0, ry = 0) => {
    put(o, x, y, z, ry);
    q.g.add(o);
    return o;
  };
  // the tall cabinet. It turns around its front bottom edge when it falls.
  q.cab = new T.Group();
  {
    const c = new Block(91),
      z = -0.21;
    c.box(0, 0.05, z, 0.74, 1.78, 0.42, '#96592f', { lo: 0.86 });
    c.box(0, 0, z, 0.68, 0.06, 0.38, '#5c3a26');
    c.box(0, 1.83, z, 0.82, 0.055, 0.48, '#b9774a');
    c.box(0, 0.775, 0.008, 0.7, 0.05, 0.02, '#a8693f', { flat: true });
    for (const s of [-1, 1]) {
      c.box(s * 0.18, 0.12, 0.006, 0.33, 0.62, 0.02, '#c98a55', { flat: true });
      c.box(s * 0.18, 0.19, 0.018, 0.24, 0.48, 0.012, '#b9774a', { flat: true });
      c.ball(s * 0.045, 0.46, 0.032, 0.019, '#f0cd62');
      c.box(s * 0.18, 0.86, 0.006, 0.33, 0.92, 0.02, '#c98a55', { flat: true });
      c.box(s * 0.18, 0.92, 0.018, 0.25, 0.8, 0.008, '#bfe0ee', { flat: true });
      c.box(s * 0.18, 1.3, 0.024, 0.25, 0.018, 0.01, '#96592f', { flat: true });
      c.ball(s * 0.045, 1.22, 0.036, 0.019, '#f0cd62');
      for (let i = 0; i < 3; i++) {
        c.cyl(s * 0.18 + (i - 1) * 0.072, 1.375, 0.024, 0.052, 0.052, 0.006, i % 2 ? '#fffdf6' : '#f3dba8', {
          rx: PI / 2,
          n: 18,
        });
        c.cyl(s * 0.18 + (i - 1) * 0.07, 0.945, 0.028, 0.026, 0.03, 0.1, ['#e4473a', '#2a9d8f', '#ffc93c'][i], {
          n: 12,
        });
      }
    }
    q.cab.add(part(c));
  }
  add(q.cab, -2.36, 0, zb + 0.44);
  q.basket = new T.Group();
  {
    const c = new Block(92);
    c.cyl(0, 0, 0, 0.15, 0.19, 0.17, '#c98a4c', { n: 20 });
    c.cyl(0, 0.15, 0, 0.198, 0.198, 0.03, '#a86f3a', { n: 20 });
    c.ball(-0.05, 0.18, 0.02, 0.085, '#e4473a');
    c.ball(0.07, 0.18, -0.03, 0.085, '#2a9d8f');
    c.ball(0.03, 0.19, 0.08, 0.075, '#fff0cf');
    q.basket.add(part(c));
  }
  q.g.add(q.basket);
  q.strap = new T.Group();
  {
    const c = new Block(93),
      x = -2.36,
      y = 1.7,
      y2 = '#ffc93c';
    void y;
    c.box(x, 1.5, zb + 0.476, 0.8, 0.062, 0.012, y2, { flat: true });
    for (const s of [-1, 1]) {
      c.box(x + s * 0.4, 1.5, zb + 0.24, 0.012, 0.062, 0.48, y2, { flat: true });
      c.box(x + s * 0.425, 1.455, zb + 0.014, 0.075, 0.152, 0.022, '#c9d1d8', { r: 0.006 });
      for (const v of [1.485, 1.578]) c.ball(x + s * 0.425, v, zb + 0.028, 0.013, '#6b7682');
    }
    c.box(x, 1.488, zb + 0.486, 0.085, 0.086, 0.014, '#9aa5af', { r: 0.005 });
    q.strap.add(part(c));
  }
  q.g.add(q.strap);
  // toy blocks: a tower, and what is left of it
  q.blocks = [];
  {
    const cs = [
      '#e4473a',
      '#2f7fd0',
      '#ffc93c',
      '#3fbf7a',
      '#8262b0',
      '#f2793a',
      '#5fb7e8',
      '#e8577e',
      '#fff0cf',
      '#2a9d8f',
    ];
    for (let i = 0; i < 10; i++) {
      const c = new Block(100 + i);
      c.box(0, -0.055, 0, 0.11, 0.11, 0.11, cs[i], { r: 0.014 });
      const o = part(c);
      q.blocks.push(o);
      q.g.add(o);
    }
  }
  q.tower = (k) =>
    q.blocks.forEach((b, i) => {
      b.visible = true;
      const x = -2.4,
        z = -0.74;
      if (k === 'down') {
        const a = i * 2.4;
        b.position.set(x + 0.1 + C(a) * (0.3 + 0.06 * (i % 4)), 0.055, z + 0.95 + S(a) * 0.34);
        b.rotation.set(0, a, ((i % 4) * PI) / 2);
      } else {
        const n = k ?? 8;
        if (i >= n) b.position.set(x + 0.34 + 0.15 * (i - n), 0.055, z + 0.2 + 0.03 * i);
        else if (i < 2) b.position.set(x + (i ? 0.062 : -0.062), 0.055, z);
        else b.position.set(x + 0.012 * S(i * 2), 0.055 + 0.112 * (i - 1), z);
        b.rotation.set(0, 0.22 * S(i * 3), 0);
      }
    });
  // the dinner table, strong enough to hide under, its chairs and the food
  q.table = new T.Group();
  {
    const c = new Block(94);
    c.box(0, 0.66, 0, 1.54, 0.06, 0.84, '#b9774a', { r: 0.02 });
    c.box(0, 0.585, 0, 1.38, 0.075, 0.68, '#9a5f3a');
    for (const x of [-0.65, 0.65])
      for (const z of [-0.31, 0.31]) c.box(x, 0, z, 0.088, 0.6, 0.088, '#9a5f3a', { r: 0.012 });
    c.box(0, 0.72, 0, 0.92, 0.005, 0.4, '#fff0cf', { flat: true });
    c.box(0, 0.723, 0, 0.8, 0.004, 0.3, '#2a9d8f', { flat: true });
    c.box(0, 0.725, 0, 0.74, 0.004, 0.25, '#fff0cf', { flat: true });
    q.table.add(part(c));
  }
  add(q.table);
  q.meal = new T.Group();
  {
    const c = new Block(95);
    for (const [x, z, k] of [
      [-0.56, 0.04, 0],
      [0.56, 0.04, 1],
      [-0.32, -0.27, 2],
      [0.32, -0.27, 0],
      [-0.02, 0.29, 1],
    ]) {
      c.cyl(x, 0, z, 0.075, 0.108, 0.018, '#fffdf6', { n: 24 });
      c.ball(x - 0.03, 0.03, z, 0.052, '#ffffff', { s: [1, 0.72, 1] });
      c.ball(x + 0.046, 0.024, z + 0.008, 0.032, ['#8a4a26', '#a85a2a', '#7c4a2a'][k], { s: [1.1, 0.7, 1] });
      c.ball(x + 0.03, 0.026, z - 0.044, 0.02, '#58b351', { s: [1.2, 0.7, 1] });
    }
    for (const [x, z] of [
      [-0.4, 0.2],
      [0.4, 0.21],
      [-0.13, -0.32],
      [0.52, -0.25],
    ]) {
      c.cyl(x, 0, z, 0.03, 0.036, 0.095, '#a9d8ea', { n: 14 });
      c.cyl(x, 0.092, z, 0.037, 0.037, 0.006, '#dff1f8', { n: 14 });
    }
    c.cyl(0.02, 0, 0.0, 0.1, 0.155, 0.085, '#2f7fd0', { n: 26 });
    c.cyl(0.02, 0.074, 0.0, 0.142, 0.142, 0.012, '#d98a3a', { n: 24 });
    for (let i = 0; i < 6; i++)
      c.ball(0.02 + 0.08 * C(i * 1.05), 0.088, 0.08 * S(i * 1.05), 0.026, i % 2 ? '#58b351' : '#a85a2a', {
        s: [1, 0.6, 1],
      });
    q.meal.add(part(c));
  }
  add(q.meal);
  const chair = (k) => {
    const c = new Block(6);
    c.box(0, 0.385, 0, 0.42, 0.05, 0.4, k, { r: 0.015 });
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) c.box(x * 0.175, 0, z * 0.165, 0.048, 0.39, 0.048, '#8a5436');
      c.box(x * 0.175, 0.43, -0.175, 0.046, 0.5, 0.042, '#8a5436');
    }
    for (const y of [0.6, 0.78]) c.box(0, y, -0.175, 0.33, 0.095, 0.026, k);
    return part(c);
  };
  q.chairs = ['#8262b0', '#2a9d8f', '#ffc93c', '#e4473a'].map((k) => add(chair(k)));
  q.tools = new T.Group();
  {
    const c = new Block(989);
    c.box(0, 0, 0, 0.42, 0.16, 0.22, '#e4473a', { lo: 0.86 });
    c.box(0, 0.15, 0, 0.37, 0.014, 0.17, '#7a1f18', { flat: true });
    for (const s of [-1, 1]) c.box(s * 0.205, 0.1, 0, 0.012, 0.15, 0.05, '#8b95a1', { flat: true });
    c.tube(
      [
        [-0.205, 0.245, 0],
        [0, 0.262, 0],
        [0.205, 0.245, 0],
      ],
      0.012,
      '#2d2932',
      { k: 6, n: 8 },
    );
    c.box(-0.09, 0.158, 0.03, 0.16, 0.022, 0.03, '#ffc93c', { flat: true, ry: 0.2 });
    c.box(0.07, 0.158, -0.03, 0.18, 0.018, 0.026, '#c9d1d8', { flat: true, ry: -0.3 });
    q.tools.add(part(c));
  }
  add(q.tools, -1.3, 0, -0.98, 0.2);
  // plates and glasses, after they fall
  q.broken = new T.Group();
  {
    const c = new Block(96),
      r = rng(12),
      spot = [
        [1.05, -0.62, 0.34],
        [0.74, -1.22, 0.3],
        [1.42, -1.18, 0.26],
        [1.05, 0.95, 0.3],
        [-0.35, 0.98, 0.32],
        [0.35, 1.18, 0.26],
      ];
    for (const [x, z, w] of spot)
      for (let i = 0; i < 13; i++) {
        const a = r() * 6.28,
          d = Math.sqrt(r()) * w,
          k = r(),
          g = k < 0.55 ? '#fffdf6' : k < 0.82 ? '#9fd4ec' : '#dff1f8',
          s = 0.03 + r() * 0.045;
        const q0 = new T.CylinderGeometry(s, s * 0.92, 0.012 + r() * 0.01, 3 + Math.floor(r() * 2));
        q0.rotateX((r() - 0.5) * 0.7);
        q0.rotateY(r() * 6);
        q0.translate(x + C(a) * d, 0.012, z + S(a) * d);
        c.add(q0, g, { flat: true, j: 0.03 });
      }
    for (const [x, z, y] of [
      [0.98, -0.72, 1],
      [-0.3, 1.06, 2],
    ]) {
      const h = new T.CylinderGeometry(0.108, 0.075, 0.018, 24, 1, false, y, 3.6);
      h.translate(x, 0.014, z);
      c.add(h, '#fffdf6', { flat: true });
    }
    q.broken.add(part(c));
  }
  add(q.broken);
  // a picture that comes off the wall
  q.frame = new T.Group();
  {
    const c = new Block(97);
    c.box(0, -0.13, 0, 0.23, 0.27, 0.026, '#8a5436', { r: 0.005 });
    c.box(0, -0.105, 0.014, 0.18, 0.22, 0.006, '#ffe9b8', { flat: true });
    for (const [x, k, t] of [
      [-0.04, '#a76f48', '#3e8a55'],
      [0.04, '#c58a5f', '#fffdf6'],
    ]) {
      c.ball(x, 0.03, 0.02, 0.028, k, { s: [1, 1, 0.3] });
      c.box(x, -0.08, 0.019, 0.062, 0.085, 0.005, t, { flat: true });
    }
    q.frame.add(part(c));
  }
  q.g.add(q.frame);
  q.pic = (k) => {
    if (k === 'down') {
      q.frame.position.set(0.72, 0.03, -1.52);
      q.frame.rotation.set(-1.45, 0, 0.35);
    } else {
      q.frame.position.set(0.815, 1.68, zb + 0.022);
      q.frame.rotation.set(0, 0, 0);
    }
  };
  // the light switch by the door, and the gas tank beside the stove
  {
    const c = new Block(98);
    c.box(0.9, 1.18, zb + 0.022, 0.115, 0.165, 0.02, '#fffdf6', { r: 0.006 });
    for (const s of [-1, 1]) c.box(0.9 + s * 0.024, 1.225, zb + 0.036, 0.03, 0.07, 0.014, '#c9d1d8', { r: 0.004 });
    const o = part(c);
    quiet(o);
    q.g.add(o);
  }
  q.tank = new T.Group();
  {
    const c = new Block(99),
      m = '#c9d1d8';
    c.cyl(0, 0.02, 0, 0.135, 0.135, 0.03, '#8b95a1', { n: 24 });
    c.ball(0, 0.15, 0, 0.158, m, { n: 26, m: 16, s: [1, 0.72, 1] });
    c.cyl(0, 0.14, 0, 0.158, 0.158, 0.24, m, { n: 28 });
    c.ball(0, 0.38, 0, 0.158, m, { n: 26, m: 16, s: [1, 0.72, 1] });
    c.cyl(0, 0.22, 0, 0.161, 0.161, 0.075, '#e4473a', { n: 28 });
    for (let i = 0; i < 3; i++) {
      const a = i * 2.09 + 0.5;
      c.box(C(a) * 0.092, 0.46, S(a) * 0.092, 0.03, 0.125, 0.012, '#8b95a1', { ry: PI / 2 - a });
    }
    {
      const t = new T.TorusGeometry(0.095, 0.011, 8, 26).rotateX(PI / 2);
      t.translate(0, 0.585, 0);
      c.add(t, '#8b95a1');
    }
    c.cyl(0, 0.48, 0, 0.022, 0.018, 0.075, '#f0cd62', { n: 12 });
    q.tank.add(part(c));
    const k = new Block(990);
    k.cyl(0, 0, 0, 0.04, 0.04, 0.022, '#e4473a', { n: 8 });
    k.box(0, 0.02, 0, 0.07, 0.01, 0.014, '#a61b1b');
    q.knob = part(k);
    q.knob.position.set(0, 0.555, 0);
    q.tank.add(q.knob);
    const s = sign('LPG', 0.15, 0.062, '#e4473a', '#fffaf0', { s: 0.8 });
    s.position.set(-0.02, 0.258, 0.1635);
    q.tank.add(s);
  }
  add(q.tank, 2.0, 0, -1.6);
  q.hose = new T.Group();
  {
    const c = new Block(980);
    c.tube(
      [
        [2.0, 0.545, -1.6],
        [2.08, 0.7, -1.62],
        [2.18, 0.82, -1.64],
        [2.26, 0.9, -1.64],
        [2.32, 0.905, -1.62],
      ],
      0.014,
      '#f2793a',
      { k: 7, n: 18 },
    );
    q.hose.add(part(c));
  }
  q.g.add(q.hose);
  q.loose = new T.Group();
  {
    const c = new Block(981);
    c.tube(
      [
        [1.93, 0.52, -1.54],
        [2.05, 0.62, -1.48],
        [2.17, 0.74, -1.54],
        [2.26, 0.9, -1.62],
        [2.32, 0.905, -1.62],
      ],
      0.014,
      '#f2793a',
      { k: 7, n: 18 },
    );
    q.loose.add(part(c));
  }
  q.g.add(q.loose);
  q.gas = new Puffs(
    [{ p: [1.95, 0.58, -1.5], v: [-0.12, 0.13, 0.05], s: [0.07, 0.3], life: 4.6, n: 14, w: [0.05, 0.03, 0.05] }],
    { c1: '#93a36c', c2: '#c3cfa4', seed: 5 },
  );
  q.g.add(q.gas.o);
  // cracks and bits of plaster
  {
    const c = new Block(982);
    crack(c, -0.36, 2.1, zb + 0.012, 10, 4, { a: 0.75 });
    crack(c, 1.04, 1.98, zb + 0.012, 9, 7, { a: 2.3 });
    crack(c, 2.05, 2.55, zb + 0.012, 9, 12, { a: -1.2 });
    crack(c, -1.66, 1.0, zb + 0.012, 7, 15, { a: -1.9 });
    for (const [x, z, k] of [
      [0.3, 0.52, 0.09],
      [0.52, 0.6, 0.06],
      [2.0, 0.3, 0.07],
      [-0.95, 0.24, 0.09],
      [-1.2, 0.36, 0.06],
    ])
      c.box(x, 0, zb + z, k, 0.026, k * 0.7, '#f3e6c8', { ry: x * 3 });
    q.cracks = part(c);
    q.g.add(q.cracks);
  }
  q.dust = dustOf(5.4, 2.7, -2.0, 2.4);
  q.g.add(q.dust.o);
  q.cabAt = (k) => {
    q.is = k;
    q.strap.visible = k === 'strap';
    q.cab.rotation.set(k === 'down' ? 1.475 : 0, 0, 0);
    q.cab.position.set(-2.36, k === 'down' ? 0.035 : 0, zb + 0.44);
    if (k === 'down') {
      q.basket.position.set(-2.12, 0.16, 0.55);
      q.basket.rotation.set(0.3, 0.6, 1.45);
      q.tower('down');
    } else {
      q.basket.position.set(-2.36, 1.886, zb + 0.24);
      q.basket.rotation.set(0, 0, 0);
      q.tower();
    }
  };
  // falling, from 0 to 1. The strapped cabinet never gets here.
  q.fall = (u) => {
    const e = Math.min(1, u * u * 1.12),
      b = u > 0.9 ? 0.05 * S((u - 0.9) * 31.4) : 0;
    q.cab.rotation.x = 1.475 * e - b;
    q.cab.position.y = 0.035 * e;
    const v = clamp((u - 0.12) / 0.88);
    q.basket.position.set(-2.36 + 0.24 * v, 1.886 + 0.16 * v - 1.886 * v * v, zb + 0.24 + 2.51 * v);
    q.basket.rotation.set(2.2 * v, 0.6 * v, 1.45 * v);
    if (u > 0.8) {
      const w = clamp((u - 0.8) / 0.2);
      if (!q.hit) {
        q.hit = q.blocks.map((o) => [o.position.clone(), o.rotation.clone()]);
        q.tower('down');
        q.hit = q.hit.map(([a, r], i) => [a, r, q.blocks[i].position.clone(), q.blocks[i].rotation.clone()]);
      }
      q.blocks.forEach((o, i) => {
        const [a, r, a2, r2] = q.hit[i];
        o.position.lerpVectors(a, a2, w);
        o.position.y += 0.16 * S(w * PI);
        o.rotation.set(lerp(r.x, r2.x, w), lerp(r.y, r2.y, w), lerp(r.z, r2.z, w));
      });
    } else q.hit = null;
  };
  q.lay = (eating) => {
    q.meal.visible = eating;
  }; // the table is set, or not
  q.after = (v) => {
    q.broken.visible = q.cracks.visible = !!v;
    q.meal.visible = !v;
    q.pic(v ? 'down' : 'up');
    q.hose.visible = !v;
    q.loose.visible = !!v;
    q.tank.rotation.z = v ? 0.1 : 0;
    q.tank.position.x = v ? 1.965 : 2.0;
    if (v) {
      q.chairs[1].position.set(1.5, 0.185, 0.36);
      q.chairs[1].rotation.set(0, -1.9, 1.46);
    }
  };
  hook(
    W,
    q,
    () => {
      W.table.visible = false;
      for (const c of W.chairs) c.visible = false;
      W.fan.visible = W.tv.visible = false;
      put(W.rocker, -1.0, 0, -1.42, 0.3);
      W.rocker.visible = true;
      q.tools.visible = false;
      put(q.table, 0.1, 0, 0.1);
      q.meal.position.set(0.1, 0.726, 0.1);
      q.meal.rotation.set(0, 0, 0);
      [
        [-0.96, 0.12, PI / 2 - 0.12],
        [1.18, 0.12, -PI / 2 + 0.12],
        [-0.24, -0.56, 0.04],
        [0.44, -0.56, -0.04],
      ].forEach(([x, z, r], i) => {
        q.chairs[i].visible = true;
        q.chairs[i].rotation.set(0, 0, 0);
        put(q.chairs[i], x, 0, z, r);
      });
      q.hit = null;
      q.cabAt('up');
      q.after(false);
      q.gas.set(0, true);
      q.knob.rotation.y = 0;
      q.dust.off();
      q.sw = 0;
    },
    (dt, t) => {
      const k = W.shake ?? 0;
      q.sw = damp(q.sw ?? 0, k, k > (q.sw ?? 0) ? 3 : 0.5, dt);
      const a = q.sw * 0.46 * S(t * 3.5),
        l = W.lampG,
        h = 2.7;
      l.rotation.set(0, 0, a);
      l.position.set(h * S(a), h * (1 - C(a)), 0);
      q.table.position.x = 0.1 + k * 0.01 * S(t * 45);
      q.table.rotation.y = k * 0.008 * S(t * 37);
      q.meal.position.set(
        0.1 + k * 0.016 * S(t * 51),
        0.726 + k * 0.008 * Math.abs(S(t * 57)),
        0.1 + k * 0.01 * S(t * 43),
      );
      if (q.is === 'up') q.cab.rotation.x = k * (0.02 + 0.02 * S(t * 11));
      else if (q.is === 'strap') q.cab.rotation.x = k * 0.01 * (1 + S(t * 29));
      if (q.is !== 'down' && !q.hit) q.basket.position.x = -2.36 + k * 0.012 * S(t * 47);
      W.rocker.rotation.x = k * 0.14 * S(t * 4.2);
      q.gas.update(dt);
      q.dust.update(dt, k);
    },
    true,
  );
  const r1 = W.reset;
  W.reset = () => {
    r1();
    W.fan.visible = true;
    for (const c of W.chairs) c.visible = true;
    W.rocker.visible = true;
    W.lampG.position.set(0, 0, 0);
    W.rocker.rotation.x = 0;
  };
  return q.on();
}

// ==================== the house front and the open lot =====================
export function yardShake(W) {
  if (W.q) return W.q.on();
  const q = (W.q = { g: new T.Group() }),
    zf = -2.4;
  W.g.add(q.g);
  q.cracks = new T.Group();
  {
    const c = new Block(110),
      o = { r: 0.019, k: 1.45, c: '#6b4f38' };
    crack(c, 0.52, 1.96, zf + 0.012, 10, 3, { ...o, a: 0.85 });
    crack(c, -0.98, 0.86, zf + 0.012, 5, 8, { ...o, a: -1.5 });
    crack(c, -2.02, 2.36, zf + 0.012, 9, 21, { ...o, a: -1.15 });
    crack(c, 0.98, 0.84, zf + 0.012, 6, 5, { ...o, a: -0.7 });
    crack(c, 2.22, 2.2, zf + 0.012, 9, 13, { ...o, a: -1.9 });
    crack(c, -0.52, 1.98, zf + 0.012, 8, 30, { ...o, a: 2.1 });
    for (const [x, y, w, h, a] of [
      [0.8, 2.18, 0.34, 0.2, 0.3],
      [-1.88, 0.62, 0.3, 0.24, 0.1],
      [2.05, 0.98, 0.26, 0.34, 0.2],
    ]) {
      const s = new T.Shape();
      for (let i = 0; i < 9; i++) {
        const b = (i / 9) * PI * 2,
          k = 0.42 + 0.14 * S(i * 2.7);
        s[i ? 'lineTo' : 'moveTo'](C(b) * w * k * 1.1, S(b) * h * k * 1.1);
      }
      s.closePath();
      const g = new T.ShapeGeometry(s);
      g.rotateZ(a);
      g.translate(x, y, zf + (y < 0.7 ? 0.034 : 0.01));
      c.add(g, '#b98a63', { flat: true, j: 0 });
    }
    for (let i = 0; i < 26; i++) {
      const r = c.r,
        x = [-1.9, 0.9, 2.05][i % 3] + (r() - 0.5) * 0.7,
        k = 0.05 + r() * 0.1;
      c.box(x, 0, zf + 0.42 + r() * 0.42, k, k * 0.5, k * 0.8, i % 4 ? '#f3dcb0' : '#d8a06a', {
        ry: r() * 3,
        rz: (r() - 0.5) * 0.4,
      });
    }
    q.cracks.add(part(c));
  }
  q.g.add(q.cracks);
  // one window lost its glass
  q.pane = new T.Group();
  {
    const c = new Block(111),
      x = 1.42,
      y = 1.36,
      z = zf + 0.062;
    const s = new T.PlaneGeometry(0.94, 0.88);
    s.translate(x, y, z);
    c.add(s, '#2b2f3d', { flat: true, j: 0 });
    const tri = (a, b, d) => {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute([...a, z + 0.004, ...b, z + 0.004, ...d, z + 0.004], 3));
      g.computeVertexNormals();
      c.add(g, '#a9d8ea', { flat: true, j: 0 });
    };
    tri([x - 0.47, y - 0.44], [x - 0.08, y - 0.44], [x - 0.4, y - 0.02]);
    tri([x + 0.47, y - 0.44], [x + 0.47, y + 0.06], [x + 0.16, y - 0.44]);
    tri([x - 0.47, y + 0.44], [x - 0.47, y + 0.1], [x - 0.14, y + 0.44]);
    tri([x + 0.47, y + 0.44], [x + 0.1, y + 0.44], [x + 0.47, y + 0.22]);
    for (const [px, py, w, h] of [
      [0, 0, 0.016, 0.88],
      [0, 0, 0.94, 0.016],
    ])
      c.box(x + px, y + py - h / 2, z + 0.012, w, h, 0.02, '#fffaf0', { flat: true });
    q.pane.add(part(c));
  }
  q.g.add(q.pane);
  // pieces that drop in an aftershock
  q.chunks = [];
  {
    const r = rng(5);
    for (let i = 0; i < 11; i++) {
      const c = new Block(120 + i),
        k = 0.1 + r() * 0.13;
      c.box(0, -k * 0.35, 0, k * 1.5, k * 0.7, k, i % 3 ? '#f3dcb0' : '#d8a06a', { r: 0.012 });
      const o = part(c);
      o.userData = {
        a: [-0.62 + r() * 1.35, 2.02 + r() * 0.36, zf + 0.1],
        b: [-0.7 + r() * 1.5, k * 0.35, zf + 0.42 + r() * 0.55],
        t: r() * 0.3,
        s: 3 + r() * 5,
      };
      q.chunks.push(o);
      q.g.add(o);
    }
  }
  q.drop = (u) => {
    for (const o of q.chunks) {
      const { a, b, t, s } = o.userData,
        v = clamp((u - t) / (1 - 0.3)),
        e = Math.min(1, v * v * 1.05);
      o.visible = v > 0;
      o.position.set(lerp(a[0], b[0], v), lerp(a[1], b[1], e), lerp(a[2], b[2], v));
      o.rotation.set(s * e, s * 0.6 * e, 0.3 * s * e);
    }
  };
  q.chunksAt = (v) => {
    if (v) q.drop(1);
    else for (const o of q.chunks) o.visible = false;
  };
  q.puff = new Puffs(
    [{ p: [0.1, 0.35, zf + 0.7], v: [0.06, 0.26, 0.3], s: [0.22, 0.95], life: 2.6, n: 16, w: [0.75, 0.2, 0.2] }],
    { c1: '#cdb48c', c2: '#efe2c4', seed: 3 },
  );
  q.g.add(q.puff.o);
  // the star from Mama's map, drawn on the grass to show the place
  q.star = new T.Group();
  {
    const s = new T.Shape(),
      o = new T.Shape();
    for (let i = 0; i < 10; i++) {
      const a = PI / 2 + (i * PI) / 5,
        r = i % 2 ? 0.62 : 1.45;
      s[i ? 'lineTo' : 'moveTo'](C(a) * r, S(a) * r);
      o[i ? 'lineTo' : 'moveTo'](C(a) * r * 1.13, S(a) * r * 1.13);
    }
    for (const [g, k, y] of [
      [o, '#fffdf6', 0.02],
      [s, '#e23d28', 0.028],
    ]) {
      const m = new T.Mesh(
        new T.ShapeGeometry(g).rotateX(-PI / 2),
        new T.MeshBasicMaterial({ color: k, toneMapped: false }),
      );
      m.position.y = y;
      m.renderOrder = 1;
      q.star.add(m);
    }
  }
  put(q.star, 1.6, 0, 7.2);
  q.g.add(q.star);
  q.calm = () => {
    q.cracks.visible = q.pane.visible = false;
    q.star.visible = true;
    return q;
  }; // before the earthquake
  // the neighbors on the open lot across the street
  const K = {},
    P = {
      night: [
        [4.35, 6.0, -0.7, { seed: 31, adult: true, girl: true, mood: 'worried' }],
        [4.85, 6.35, -0.9, { seed: 22, s: 0.85, mood: 'worried' }],
        [5.55, 5.8, -0.8, { seed: 33, adult: true, girl: false }],
        [6.2, 6.5, -1.0, { seed: 11, pose: 'sit' }],
        [-1.35, 5.95, 0.8, { seed: 35, adult: true, girl: true }],
        [-1.9, 6.35, 0.9, { seed: 25, s: 0.82 }],
        [-2.5, 5.7, 0.8, { seed: 37, adult: true, girl: false }],
        [2.6, 5.35, -0.1, { seed: 17, pose: 'sit' }],
      ],
      panic: [
        [4.35, 6.0, 0.5, { seed: 31, adult: true, girl: true, mood: 'worried' }],
        [4.85, 6.35, -1.6, { seed: 22, s: 0.85, mood: 'worried' }],
        [5.55, 5.8, 1.1, { seed: 33, adult: true, girl: false, mood: 'worried' }],
        [6.2, 6.5, 0.2, { seed: 11, mood: 'worried' }],
        [-1.35, 5.95, -0.6, { seed: 35, adult: true, girl: true, mood: 'worried' }],
        [-1.9, 6.35, 0.2, { seed: 25, s: 0.82, mood: 'worried' }],
        [-2.5, 5.7, -0.9, { seed: 37, adult: true, girl: false, mood: 'worried' }],
        [2.6, 5.35, 0.9, { seed: 17, mood: 'worried' }],
      ],
      day: [
        [5.1, 6.2, -0.9, { seed: 31, adult: true, girl: true }],
        [5.6, 6.6, -1.1, { seed: 22, s: 0.85 }],
        [-2.2, 6.1, 0.9, { seed: 37, adult: true, girl: false }],
        [-2.7, 6.6, 0.9, { seed: 25, s: 0.82 }],
      ],
    };
  q.people = (n) => {
    for (const k in K) K[k].visible = k === n;
    if (n && !K[n]) {
      K[n] = crowd(P[n]);
      q.g.add(K[n]);
    }
  };
  q.bags = new T.Group();
  {
    const c = new Block(112);
    for (const [x, z, k] of [
      [4.62, 6.25, '#e4473a'],
      [5.25, 6.05, '#2f7fd0'],
      [-1.62, 6.3, '#8262b0'],
      [-2.15, 5.95, '#ffc93c'],
    ]) {
      c.box(x, 0, z, 0.4, 0.28, 0.22, k, { r: 0.07 });
      c.tube(
        [
          [x - 0.1, 0.27, z],
          [x, 0.38, z],
          [x + 0.1, 0.27, z],
        ],
        0.012,
        '#2d2932',
        { k: 5, n: 8 },
      );
    }
    q.bags.add(part(c));
  }
  q.g.add(q.bags);
  hook(
    W,
    q,
    () => {
      q.cracks.visible = q.pane.visible = true;
      q.star.visible = false;
      q.chunksAt(false);
      q.people(null);
      q.bags.visible = false;
      q.puff.set(0, true);
      W.loose.visible = false;
    },
    (dt, t) => {
      q.puff.update(dt);
      for (const k in K) if (K[k].visible) K[k].userData.move(t, k === 'panic' ? 3 : 1);
      const s = W.shake ?? 0;
      W.g.position.y = s ? 0.006 * s * S(t * 41) : 0;
      W.wireUp.rotation.x = s * 0.02 * S(t * 9);
    },
    true,
  );
  const r1 = W.reset;
  W.reset = () => {
    r1();
    W.g.position.y = 0;
    W.wireUp.rotation.x = 0;
  };
  return q.on();
}

// ==================== a fire at school: the building and the field =====================
export const RAMP = { x0: -2.02, x1: -1.07, z0: -5.9, z1: -4.9, y: 0.08 };
export const floorAt = (x, z) =>
  z < -5.86 && x < 4.2 && x > -9.6
    ? RAMP.y
    : x > RAMP.x0 - 0.1 && x < RAMP.x1 + 0.1 && z < RAMP.z1
      ? RAMP.y * clamp((RAMP.z1 - z) / 0.96)
      : 0;
class Parade {
  // classmates who walk one behind the other along a path of [x, z] points
  constructor(list, pts) {
    this.o = new T.Group();
    this.d = list.map((o) => {
      const m = doll(o);
      this.o.add(m);
      return m;
    });
    this.pts = pts;
    this.L = [0];
    for (let i = 1; i < pts.length; i++)
      this.L.push(this.L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.t = 0;
    this.v = 0.9;
    this.gap = 0.62;
    this.from = 0;
    this.o.visible = false;
  }
  start(o = {}) {
    this.t = o.at ?? 0;
    this.v = o.v ?? 0.9;
    this.gap = o.gap ?? 0.62;
    this.floor = o.floor;
    this.o.visible = true;
    this.place(0);
    return this;
  }
  at(s) {
    const n = this.pts.length,
      e = this.L[n - 1],
      u = clamp(s, 0, e);
    let i = 1;
    while (i < n - 1 && this.L[i] < u) i++;
    const a = this.pts[i - 1],
      b = this.pts[i],
      k = (u - this.L[i - 1]) / Math.max(1e-6, this.L[i] - this.L[i - 1]);
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[0] - a[0], b[1] - a[1])];
  }
  place(dt) {
    const e = this.L[this.L.length - 1];
    this.d.forEach((m, i) => {
      const s = this.t * this.v + (this.d.length - 1 - i) * this.gap - (this.d.length - 1) * this.gap,
        q = clamp(s, 0, e - i * this.gap),
        go = s > 0 && s < e - i * this.gap,
        [x, z, r] = this.at(q),
        p = this.t * 6.4 + i * 1.7;
      m.visible = s > 0;
      const y = this.floor ? floorAt(x, z) : 0;
      m.position.set(x, y + (go ? 0.022 * Math.abs(S(p)) : 0), z);
      m.rotation.z = go ? 0.045 * S(p) : 0;
      m.userData.r =
        m.userData.r == null || !dt
          ? r
          : m.userData.r + Math.atan2(S(r - m.userData.r), C(r - m.userData.r)) * Math.min(1, dt * 6);
      m.rotation.y = m.userData.r;
    });
  }
  update(dt) {
    if (!this.o.visible) return;
    this.t += dt;
    this.place(dt);
  }
}
export function fieldFire(W) {
  if (W.q) return W.q.on();
  const q = (W.q = { g: new T.Group() }),
    zf = -7.2,
    zc = -5.9,
    DX = -8.8,
    CX = -5.45;
  W.g.add(q.g);
  // a railing along the hallway: the ways out are the open end on the left, and the ramp
  {
    const c = new Block(130),
      run = (a, b) => {
        c.box((a + b) / 2, 0.7, zc + 0.02, b - a, 0.065, 0.1, '#fffaf0', { flat: true });
        c.box((a + b) / 2, 0.16, zc + 0.02, b - a, 0.045, 0.055, '#2f8f6b', { flat: true });
        const n = Math.round((b - a) / 0.27);
        for (let i = 0; i <= n; i++)
          c.box(a + ((b - a) * i) / n, 0.08, zc + 0.02, 0.045, 0.63, 0.045, '#2f8f6b', { flat: true });
      };
    run(-7.62, RAMP.x0 - 0.06);
    run(RAMP.x1 + 0.06, 3.88);
    q.g.add(part(c));
  }
  {
    const s = sign('STOREROOM', 0.98, 0.17, '#fffaf0', '#1f6f52', { s: 0.8 });
    s.position.set(DX, 1.93, zf + 0.09);
    const g = sign('GRADE 5', 0.72, 0.17, '#fffaf0', '#1f6f52', { s: 0.8 });
    g.position.set(CX, 1.93, zf + 0.09);
    q.g.add(s, g);
  }
  // two doors that open. Behind one is the fire; behind the other, the classroom.
  const door = (x, back) => {
    const g = new T.Group(),
      b = new T.Mesh(new T.PlaneGeometry(0.8, 1.72), back);
    b.position.set(x, 0.88, zf + 0.085);
    const c = new Block(3);
    c.box(0.4, 0, 0, 0.8, 1.72, 0.045, '#a65a3c');
    for (const k of [0.28, 0.7]) c.box(0.4, 1.72 * k - 0.24, 0.026, 0.53, 0.48, 0.018, '#8a4830', { flat: true });
    c.ball(0.69, 0.81, 0.045, 0.024, '#e8c25a');
    g.add(part(c));
    put(g, x - 0.4, 0.02, zf + 0.112);
    q.g.add(b, g);
    return { g, b, k: 0, t: 0 };
  };
  q.sd = door(
    DX,
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 }, k: { value: 1 } },
      vertexShader:
        'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader:
        'varying vec2 v; uniform float t; uniform float k; void main(){ float f=0.80+0.12*sin(t*9.0)*sin(t*4.3)+0.05*sin(t*21.0); float g=smoothstep(0.75,0.0,v.y)*f*(1.0-0.5*abs(v.x-0.5)); vec3 c=mix(vec3(0.050,0.035,0.045),vec3(0.95,0.33,0.06),g*0.85*k); gl_FragColor=vec4(c,1.0);\n#include <colorspace_fragment>\n}',
    }),
  );
  q.cd = door(CX, new T.MeshBasicMaterial({ color: '#e9cf9c' }));
  // smoke: under the door, then through the left end of the hallway, then above the roof
  q.seep = new Puffs(
    [{ p: [DX, 0.13, zf + 0.17], v: [0.06, 0.055, 0.17], s: [0.07, 0.36], life: 4.0, n: 22, w: [0.34, 0.02, 0.02] }],
    { c1: '#6f6a74', c2: '#b3adb5', seed: 4 },
  );
  q.burst = new Puffs(
    [{ p: [DX, 1.05, zf + 0.2], v: [0.12, 0.16, 0.62], s: [0.24, 0.92], life: 3.0, n: 22, w: [0.28, 0.55, 0.05] }],
    { c1: '#2f2b34', c2: '#77717c', glow: '#5a2408', seed: 6 },
  );
  q.thick = new Puffs(
    [{ p: [-8.35, 1.3, -6.5], v: [0.13, 0.015, 0.03], s: [0.5, 0.95], life: 8, n: 54, w: [1.35, 0.72, 0.42] }],
    { c1: '#3a363f', c2: '#7f7984', glow: '#2a1006', seed: 8 },
  );
  q.thin = new Puffs(
    [{ p: [-6.0, 1.72, -6.5], v: [0.17, 0, 0.02], s: [0.3, 0.62], life: 7, n: 26, w: [1.3, 0.16, 0.36] }],
    { c1: '#6f6974', c2: '#a49ea7', seed: 9 },
  );
  q.plume = new Puffs(
    [{ p: [-8.3, 2.2, -5.6], v: [0.16, 0.92, 0.1], s: [0.55, 2.5], life: 6.5, n: 34, w: [1.1, 0.2, 0.2] }],
    { c1: '#2f2b34', c2: '#77717c', glow: '#4a1e08', seed: 10 },
  );
  q.near = new Puffs(
    [{ p: [-2.9, 1.15, -6.35], v: [0.34, 0.1, 0.22], s: [0.36, 1.05], life: 4.6, n: 34, w: [0.9, 0.55, 0.3] }],
    { c1: '#37333d', c2: '#7f7984', seed: 12 },
  );
  const SMOKES = ['seep', 'burst', 'thick', 'thin', 'plume', 'near'];
  for (const p of SMOKES) q.g.add(q[p].o);
  q.fl = new Flames([
    [-7.68, 0.9, zf + 0.1, 0.62, 0.8],
    [-7.18, 0.9, zf + 0.1, 0.7, 0.95],
    [-6.76, 0.9, zf + 0.1, 0.5, 0.66],
  ]);
  q.g.add(q.fl.o);
  {
    const m = new T.MeshBasicMaterial({ color: '#ff8a3a', transparent: true, opacity: 0.6, depthWrite: false });
    q.hot = new T.Mesh(new T.PlaneGeometry(1.58, 0.88), m);
    q.hot.position.set(-7.28, 1.34, zf + 0.062);
    q.g.add(q.hot);
  }
  q.fire = (k, now) => {
    q.fl.set(k, now);
    q.hot.visible = k > 0;
    q.fk = k;
  };
  // boxes for the school program, left on the ramp
  q.boxes = [
    [-1.76, -5.22, 0.44, 0.34, 0.36, 0.1],
    [-1.3, -5.26, 0.42, 0.32, 0.36, -0.12],
    [-1.55, -5.3, 0.46, 0.3, 0.34, 0.3],
    [-1.72, -4.76, 0.4, 0.3, 0.34, -0.25],
    [-1.26, -4.72, 0.36, 0.28, 0.32, 0.35],
  ].map(([x, z, w, h, d, r], i) => {
    const c = new Block(140 + i);
    c.box(0, 0, 0, w, h, d, '#d9a860', { lo: 0.9 });
    c.box(0, h + 0.001, 0, w, 0.006, 0.085, '#f3dba8', { flat: true });
    c.box(0, h * 0.3, d / 2 + 0.001, 0.085, h * 0.7, 0.004, '#f3dba8', { flat: true });
    const o = part(c);
    o.userData = { x, z, r, y: i === 2 ? 0.33 : floorAt(x, z) + 0.01, w, h };
    q.g.add(o);
    return o;
  });
  q.boxAt = (k) =>
    q.boxes.forEach((o, i) => {
      const u = o.userData;
      o.visible = k !== 'none';
      if (k === 'aside') {
        o.position.set(-3.15 - 0.46 * (i % 3), i > 2 ? 0.33 : 0, -4.62 + 0.05 * (i % 2));
        o.rotation.set(0, 0.14 * S(i * 2), 0);
      } else {
        o.position.set(u.x, u.y, u.z);
        o.rotation.set(0, u.r, 0);
      }
    });
  // the mat for practicing stop, drop and roll
  q.mat = new T.Group();
  {
    const c = new Block(150);
    c.box(0, 0, 0, 2.9, 0.055, 1.9, '#2f7fd0', { r: 0.02 });
    for (const x of [-0.48, 0.48]) c.box(x, 0.0555, 0, 0.022, 0.002, 1.88, '#256aa6', { flat: true });
    for (const s of [-1, 1]) c.box(0, 0.0555, s * 0.87, 2.86, 0.002, 0.05, '#ffc93c', { flat: true });
    q.mat.add(part(c));
  }
  q.g.add(q.mat);
  const K = {},
    P = {
      hall: [
        [-4.7, -6.62, 1.35, { seed: 3, mood: 'worried' }],
        [-4.22, -6.45, 1.35, { seed: 4, mood: 'worried' }],
        [-3.76, -6.62, 1.35, { seed: 8, mood: 'worried' }],
        [-3.3, -6.45, 1.35, { seed: 11, mood: 'worried' }],
      ],
      count: [
        [2.3, -0.42, 0.25, { seed: 3, mood: 'worried' }],
        [2.85, -0.62, 0.15, { seed: 4, mood: 'worried' }],
        [3.45, -0.7, 0, { seed: 8, mood: 'worried' }],
        [4.05, -0.66, -0.1, { seed: 11, mood: 'worried' }],
        [5.35, -0.3, -0.4, { seed: 14, mood: 'worried' }],
        [5.85, -0.02, -0.5, { seed: 17, mood: 'worried' }],
      ],
      lesson: [
        [-1.75, -0.85, 0.35, { seed: 3 }],
        [-1.15, -1.15, 0.25, { seed: 4 }],
        [-0.5, -1.3, 0.12, { seed: 8 }],
        [0.2, -1.35, 0, { seed: 11 }],
        [2.55, -1.15, -0.4, { seed: 14 }],
      ],
    };
  q.people = (n) => {
    for (const k in K) K[k].visible = k === n;
    if (n && !K[n]) {
      K[n] = crowd(P[n]);
      K[n].position.y = n === 'hall' ? 0.08 : 0;
      q.g.add(K[n]);
    }
  };
  q.out = new Parade(
    [
      { seed: 3, mood: 'worried' },
      { seed: 4, mood: 'worried' },
      { seed: 8, mood: 'worried' },
      { seed: 11, mood: 'worried' },
    ],
    [
      [-4.6, -6.5],
      [-1.75, -6.5],
      [-1.55, -5.95],
      [-1.55, -4.7],
      [-0.9, -3.2],
      [1.6, -1.6],
    ],
  );
  q.g.add(q.out.o);
  hook(
    W,
    q,
    () => {
      W.ramp.visible = true;
      q.boxAt('none');
      q.sd.k = q.sd.t = q.cd.k = q.cd.t = 0;
      for (const p of SMOKES) q[p].set(0, true);
      q.fire(0, true);
      q.people(null);
      q.out.o.visible = false;
      q.mat.visible = false;
    },
    (dt, t) => {
      for (const d of [q.sd, q.cd]) {
        d.k = damp(d.k, d.t, 5, dt);
        d.g.rotation.y = -d.k * 1.75;
        d.b.visible = d.k > 0.01;
      }
      q.sd.b.material.uniforms.t.value = t;
      for (const p of SMOKES) q[p].update(dt);
      q.fl.update(dt);
      if (q.fk) q.hot.material.opacity = q.fk * (0.62 + 0.16 * S(t * 9) * S(t * 4.3));
      for (const k in K) if (K[k].visible) K[k].userData.move(t);
      q.out.update(dt);
    },
  );
  return q.on();
}

// ==================== a fire at school: inside the classroom =====================
export function roomFire(W) {
  if (W.q) return W.q.on();
  const q = (W.q = { g: new T.Group() }),
    zb = -2.5;
  W.g.add(q.g);
  q.bell = new T.Group();
  {
    const c = new Block(160);
    c.box(0, -0.055, -0.012, 0.13, 0.11, 0.05, '#8b95a1', { r: 0.01 });
    c.cyl(0, 0, 0.018, 0.085, 0.14, 0.06, '#d8301f', { rx: -PI / 2, n: 30 });
    c.cyl(0, 0, 0.012, 0.142, 0.142, 0.012, '#a61b1b', { rx: PI / 2, n: 30 });
    c.ball(0, 0, 0.082, 0.02, '#f0cd62');
    q.bell.add(part(c));
    const l = sign('FIRE', 0.2, 0.08, '#d8301f', '#fffaf0', { s: 0.82 });
    l.position.set(0.3, 0, 0.004);
    q.bell.add(l);
  }
  put(q.bell, -2.4, 2.36, zb + 0.03);
  q.g.add(q.bell);
  q.haze = new Puffs(
    [{ p: [0.3, 1.62, -3.35], v: [0.3, 0.05, 0], s: [0.38, 0.95], life: 7, n: 30, w: [2.2, 0.42, 0.16] }],
    { c1: '#5b5661', c2: '#9a949d', seed: 5 },
  );
  q.puff = new Puffs(
    [
      { p: [-2.36, 1.55, -2.72], v: [0.1, 0.05, 0.46], s: [0.24, 0.92], life: 4.2, n: 24, w: [0.3, 0.34, 0.08] },
      { p: [-1.6, 2.42, -1.2], v: [0.2, 0, 0.1], s: [0.32, 0.8], life: 7, n: 24, w: [1.1, 0.14, 0.9] },
    ],
    { c1: '#4b4650', c2: '#8a848d', glow: '#241008', seed: 7 },
  );
  q.g.add(q.haze.o, q.puff.o);
  q.line = new Parade(
    [
      { seed: 4, mood: 'worried' },
      { seed: 3, mood: 'worried' },
      { seed: 8, mood: 'worried' },
      { seed: 14, mood: 'worried' },
    ],
    [
      [2.2, -1.86],
      [-1.5, -1.86],
      [-2.28, -2.25],
      [-2.36, -3.2],
      [4.0, -3.2],
    ],
  );
  q.g.add(q.line.o);
  q.ring = false;
  hook(
    W,
    q,
    () => {
      q.ring = false;
      q.haze.set(0, true);
      q.puff.set(0, true);
      q.line.o.visible = false;
      q.bell.rotation.z = 0;
    },
    (dt, t) => {
      q.bell.rotation.z = q.ring ? 0.09 * S(t * 70) : 0;
      q.bell.position.x = -2.4 + (q.ring ? 0.006 * S(t * 83) : 0);
      q.haze.update(dt);
      q.puff.update(dt);
      q.line.update(dt);
    },
  );
  return q.on();
}
