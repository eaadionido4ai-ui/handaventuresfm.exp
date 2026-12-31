// The street at the foot of a hill, and the hill that moves. Four spots along x:
// the canal (-18), the house and the street (0), the ground behind the house (12), and the road above the creek (31).
import * as T from 'three';
import { toon, smooth, lerp, clamp, damp } from './mat.js';
import { Block, rng } from './kit.js';
import { at } from './geo.js';
import { AT, part, put, hills, gable } from './sets.js';
import { Flood } from './water.js';
import { Puffs } from './fire.js';
import { crowd } from './crowd.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos;
const mixc = (() => {
  const a = new T.Color(),
    b = new T.Color();
  return (k, c1, c2, t) => k.copy(a.set(c1)).lerp(b.set(c2), clamp(t));
})();
export const SPOT = { canal: -18, home: 0, back: 12, creek: 31 };
const foot = (x) => {
  let f = lerp(-1.75, -4.8, smooth(-12, -8, x));
  f = lerp(f, -2.75, smooth(6.5, 9, x));
  f = lerp(f, -4.75, smooth(17, 22, x));
  return f;
};
const rise = (x) => lerp(0.34, 0.66, smooth(-12, -7, x));
const bump = (x, z) => 0.22 * S(x * 0.7 + z * 0.4) + 0.14 * S(z * 1.1 - x * 0.3) + 0.1 * S(x * 1.9 + z * 1.5);
export const hillY = (x, z) => {
  const t = foot(x) - z;
  let y = 0;
  if (t > 0) {
    const r = rise(x);
    y = Math.min(15.5 + 1.6 * S(x * 0.16), r * t + 0.012 * t * t) + bump(x, z) * smooth(0, 2.5, t);
  }
  if (x > 19 && x < 47) {
    const k = smooth(19, 22, x) * (1 - smooth(44, 47, x)),
      c = smooth(-0.7, -1.45, z) * (1 - smooth(-4.0, -4.75, z));
    y = lerp(y, -1.2, k * c);
  }
  return y;
};
const PATH = { x: 8.6, z0: -21, z1: -2.2 }; // where the mud goes
export function slope(scene) {
  const X = AT.slope,
    W = { x: X, r: 22, g: new T.Group() };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(501);
  {
    const x0 = -44,
      x1 = 58,
      z0 = -34,
      z1 = 1.32,
      nx = 170,
      nz = 76,
      g = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-PI / 2);
    g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.attributes.position,
      c = new Float32Array(p.count * 3),
      k = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        y = hillY(x, z);
      p.setY(i, y);
      mixc(k, '#8cc15f', '#5f9d48', 0.45 + 0.4 * S(x * 0.6 + z * 0.8) + smooth(0, 9, y) * 0.35);
      if (y < -0.25) mixc(k, '#a58a63', '#8d7450', 0.5 + 0.5 * S(x * 2.1));
      c.set([k.r, k.g, k.b], i * 3);
    }
    g.computeVertexNormals();
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    const q = g.toNonIndexed();
    q.deleteAttribute('uv');
    b.gr.push(q);
  }
  {
    const g = new T.PlaneGeometry(102, 3.05, 90, 3).rotateX(-PI / 2);
    g.translate(7, 0.01, 2.82);
    b.ground(g, '#a9a3a6', { j: 0 });
    for (let x = -40; x < 56; x += 1.9) {
      const q = new T.PlaneGeometry(0.9, 0.1).rotateX(-PI / 2);
      q.translate(x, 0.016, 2.82);
      b.ground(q, '#f3ead2', { j: 0 });
    }
    for (const z of [1.3, 4.34]) {
      const q = new T.BoxGeometry(102, 0.09, 0.12);
      q.translate(7, 0.012, z);
      b.ground(q, '#cfc6b8', { j: 0 });
    }
    const f = new T.PlaneGeometry(102, 10, 12, 6).rotateX(-PI / 2);
    f.translate(7, 0, 9.4);
    b.ground(f, '#7db355', { j: 0 });
  }
  {
    const r = b.r;
    for (let i = 0; i < 190; i++) {
      const x = -34 + r() * 76,
        z = r() < 0.65 ? -4.0 + r() * 5.0 : 4.6 + r() * 4,
        y = hillY(x, z);
      if (
        (x > -4.6 && x < 0.2 && z > -4.4 && z < -0.6) ||
        (x > 4.9 && x < 9.4 && z > -4.2 && z < -0.4) ||
        y < -0.2 ||
        (Math.abs(x + 18) < 8 && z > -1.5 && z < -0.4)
      )
        continue;
      for (let k = 0; k < 3; k++) {
        const q = new T.ConeGeometry(0.022, 0.13 + r() * 0.12, 3);
        q.scale(1, 1, 0.4);
        q.translate(0, 0.06, 0);
        at(q, x + (k - 1) * 0.045, y, z, 0, r() * 3, (k - 1) * 0.35);
        b.sway(q, ['#5d9c43', '#6fb04c', '#87bd55'][k], (px, py) => (py - y) * 3);
      }
    }
  }
  // the family's house, and the same house seen from behind
  const hx = -2.2,
    hz = -1.0;
  gable(b, { x: hx, z: hz, w: 4.4, h: 2.4, d: 3.2, c: '#f9e3b4', c2: '#c98a55', rf: '#6f9c86', rh: 1.08 });
  b.box(hx, 0, hz + 0.24, 1.25, 0.13, 0.5, '#cbbca6');
  b.box(hx, 0.13, hz + 0.015, 0.98, 1.86, 0.06, '#fffaf0');
  b.box(hx, 0.13, hz + 0.03, 0.8, 1.74, 0.06, '#3b2a24', { flat: true });
  for (const s of [-1, 1])
    b.window(hx + s * 1.4, 1.36, hz + 0.04, 0.94, 0.9, {
      nx: 2,
      ny: 2,
      c: '#fffaf0',
      day: '#a9d8ea',
      night: '#ffd27a',
      from: 0.3,
    });
  b.lamp(hx + 0.72, hz + 0.04, 2.12, 0.42);
  for (const [x, c, f] of [
    [hx - 1.4, '#c8593f', '#ffd44f'],
    [hx + 1.4, '#4f86b8', '#f0559a'],
  ])
    b.pot(x, 0, hz + 0.24, 1.2, { c, fl: f });
  for (const [x, z, w, c, c2, rf] of [
    [-9.2, -1.5, 4.0, '#bfe0d2', '#5fa596', '#c7685a'],
    [-26, -2.2, 4.2, '#f3b9a0', '#c9745c', '#7f95ab'],
  ]) {
    gable(b, { x, z, w, h: 2.25, d: 2.9, c, c2, rf, rh: 0.95 });
    b.door(x, 0.02, z + 0.02, 0.78, 1.66, '#a65a3c');
    for (const s of [-1, 1])
      b.window(x + s * 1.25, 1.3, z + 0.04, 0.8, 0.8, { nx: 2, ny: 2, c: '#fffaf0', from: 0.45 });
  }
  b.post(2.35, 0.55, 4.7);
  b.post(-14.5, 0.55, 4.7);
  b.post(21.5, 0.55, 4.7);
  b.post(38.5, 0.55, 4.7);
  for (const z of [0.4, 0.7]) {
    b.wire([-14.5, 4.25, z], [2.35, 4.22, z], 0.5);
    b.wire([-40, 4.25, z], [-14.5, 4.25, z], 0.6);
    b.wire([21.5, 4.25, z], [38.5, 4.25, z], 0.5);
    b.wire([38.5, 4.25, z], [56, 4.25, z], 0.5);
  }
  W.backWall = new T.Group();
  {
    const c = new Block(502);
    gable(c, { x: 7.05, z: -0.75, w: 3.9, h: 2.4, d: 1.8, c: '#f9e3b4', c2: '#c98a55', rf: '#6f9c86', rh: 1.0 });
    c.window(7.55, 1.36, -0.71, 0.92, 0.86, {
      nx: 2,
      ny: 2,
      c: '#fffaf0',
      day: '#a9d8ea',
      night: '#ffd27a',
      from: 0.3,
    });
    c.box(6.3, 0.0, -0.7, 0.84, 1.8, 0.06, '#fffaf0');
    c.box(6.3, 0.0, -0.68, 0.7, 1.7, 0.06, '#8a5436');
    c.cyl(8.65, 0, -0.42, 0.22, 0.25, 0.62, '#2f7fd0', { n: 20 });
    c.cyl(8.65, 0.56, -0.42, 0.245, 0.245, 0.03, '#23516b', { n: 20, flat: true });
    W.backWall.add(part(c));
  }
  W.g.add(W.backWall);
  // trees on the hill, but none where it will slide
  const tree = (c, x, z, k, r, i, y = hillY(x, z)) => {
    c.cyl(x, y - 0.3, z, 0.1 * k, 0.07 * k, 1.5 * k + 0.3, '#7c5a44', { n: 6 });
    const q = ['#3f8f4a', '#57a44a', '#2f8446', '#4d9d4a'];
    c.leaf(x, y + 1.75 * k, z, 0.72 * k, q[i % 4], { d: 2, sw: 0.8 });
    c.leaf(x + 0.38 * k, y + 1.45 * k, z + 0.16, 0.5 * k, q[(i + 1) % 4], { d: 1, sw: 0.8 });
    c.leaf(x - 0.4 * k, y + 1.5 * k, z + 0.1, 0.48 * k, q[(i + 2) % 4], { d: 1, sw: 0.8 });
    void r;
  };
  {
    const r = rng(77);
    let n = 0;
    for (let i = 0; i < 240 && n < 92; i++) {
      const x = -38 + r() * 92,
        z = -5.6 - r() * 22;
      if (Math.abs(x - PATH.x) < 5.4 || hillY(x, z) < 0.8 || (x < -8 && x > -30 && z > -9)) continue;
      tree(b, x, z, 0.95 + r() * 0.75, r, i);
      n++;
    }
  }
  W.g.add(b.build({}));
  W.g.add(put(hills(-70, 80, -46, { seed: 4 }), 0, 4, 0));
  // the front door
  W.door = new T.Group();
  put(W.door, hx - 0.39, 0.13, hz + 0.075);
  {
    const d = new Block(3);
    d.box(0.39, 0, 0, 0.78, 1.73, 0.05, '#9a5f3a');
    for (const k of [0.24, 0.68]) d.box(0.39, 1.73 * k - 0.24, 0.028, 0.54, 0.5, 0.02, '#7d4a2c', { flat: true });
    d.ball(0.7, 0.84, 0.05, 0.026, '#f0cd62');
    W.door.add(part(d));
  }
  W.g.add(W.door);
  {
    const m = new T.Mesh(new T.PlaneGeometry(0.8, 1.74), new T.MeshBasicMaterial({ color: '#ffcf86' }));
    m.position.set(hx, 1.0, hz + 0.066);
    W.glow = m;
    W.g.add(m);
  }
  W.hx = hx;
  W.hz = hz;
  // the warning signs behind the house: a crack, a tree and a fence that lean
  const B = SPOT.back;
  W.crack = new T.Group();
  {
    const pts = [
        [-3.0, 0.35],
        [-2.2, 0.16],
        [-1.5, 0.3],
        [-0.7, 0.05],
        [0.0, 0.2],
        [0.8, -0.08],
        [1.5, 0.1],
        [2.4, -0.15],
        [3.2, 0.0],
      ],
      pos = [],
      ix = [];
    const w = [0.01, 0.07, 0.1, 0.14, 0.15, 0.13, 0.1, 0.07, 0.01];
    pts.forEach(([x, z], i) => {
      pos.push(B + x, 0.018, -1.25 + z - w[i], B + x, 0.018, -1.25 + z + w[i]);
      if (i) {
        const j = i * 2;
        ix.push(j - 2, j - 1, j, j - 1, j + 1, j);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    W.crack.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: '#2b1c12', side: T.DoubleSide })));
    const c = new Block(503);
    for (let i = 1; i < pts.length; i++)
      for (let k = 0; k < 3; k++) {
        const t = (k + 0.5) / 3,
          x = B + lerp(pts[i - 1][0], pts[i][0], t),
          z = -1.25 + lerp(pts[i - 1][1], pts[i][1], t);
        for (const s of [-1, 1])
          c.ball(x, 0.0, z + s * (0.1 + lerp(w[i - 1], w[i], t)), 0.07 + 0.03 * S(i * 7 + k), '#8a6a44', {
            s: [1.3, 0.5, 0.9],
            n: 8,
          });
      }
    for (const [dx, dz, l, a] of [
      [-0.6, -0.35, 0.7, -0.9],
      [1.0, 0.3, 0.6, 0.8],
      [0.2, 0.42, 0.45, 1.2],
    ]) {
      const g2 = new T.BoxGeometry(l, 0.004, 0.035);
      at(g2, B + dx, 0.018, -1.25 + dz, 0, a, 0);
      c.add(g2, '#2b1c12', { flat: true });
    }
    W.crack.add(part(c));
  }
  W.g.add(W.crack);
  W.lean = new T.Group();
  {
    const c = new Block(504);
    c.tube(
      [
        [0, -0.1, 0],
        [0.02, 0.8, 0],
        [0.0, 1.6, 0],
        [0.04, 2.3, 0],
      ],
      0.13,
      '#7c5a44',
      { k: 9, n: 10 },
    );
    for (let i = 0; i < 9; i++) {
      const a = i * 0.7,
        q = i ? 0.55 : 0;
      c.leaf(
        C(a) * q,
        2.55 + 0.22 * S(i * 2.1),
        S(a) * q * 0.8,
        0.46 + 0.1 * S(i),
        ['#3f8f4a', '#57a44a', '#2f8446'][i % 3],
        { d: 2, sw: 0.8 },
      );
    }
    W.lean.add(part(c));
  }
  W.g.add(W.lean);
  W.fence = [];
  for (let i = 0; i < 9; i++) {
    const c = new Block(505 + i);
    c.box(0, 0, 0, 0.09, 0.95, 0.09, '#a77a52');
    for (const y of [0.34, 0.7]) c.box(0.37, y, 0, 0.78, 0.085, 0.035, '#b98a5e');
    const q = part(c);
    W.g.add(q);
    W.fence.push(q);
  }
  W.tilt = (k) => {
    put(W.lean, B + 1.75, 0, -2.25);
    W.lean.rotation.z = -0.4 * k;
    W.lean.rotation.x = 0.1 * k;
    W.fence.forEach((q, i) => {
      put(q, B - 3.1 + i * 0.75, 0, -2.45);
      q.rotation.set(0.42 * k * smooth(1, 4, i), 0, -0.1 * k * S(i * 1.7));
    });
  };
  W.tape = new T.Group();
  {
    const c = new Block(515);
    for (const x of [-2.9, -0.9, 1.1, 3.1]) {
      c.cyl(B + x, 0, -0.35, 0.028, 0.028, 0.82, '#e4473a', { n: 8 });
    }
    for (let i = 0; i < 12; i++) {
      const x = B - 2.9 + i * 0.5;
      c.box(
        x + 0.25,
        0.64 - 0.05 * S((((i % 4) + 0.5) / 4) * PI),
        -0.35,
        0.5,
        0.05,
        0.016,
        i % 2 ? '#ffc93c' : '#e4473a',
        { flat: true },
      );
    }
    W.tape.add(part(c));
  }
  W.g.add(W.tape);
  // the part of the hill that slides: bare ground, and a heap of mud with trees and rocks in it
  const scarU = { uZ: { value: -99 } };
  {
    const g = new T.PlaneGeometry(8.4, 23.5, 26, 60).rotateX(-PI / 2),
      p = g.attributes.position,
      c = new Float32Array(p.count * 3),
      k = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / 4.2,
        z = p.getZ(i) - 13.2,
        w = 4.2 * (0.72 + 0.28 * S(((z + 25) / 24) * PI)) * (1 + 0.06 * S(z * 1.7)),
        x = PATH.x + u * w,
        dip = 1 - u * u;
      p.setXYZ(i, x, hillY(x, z) - 0.2 + 0.52 * Math.pow(Math.max(0, dip), 0.45) + 0.07 * S(z * 2.3 + x) * dip, z);
      mixc(k, '#8a6240', '#a87a50', 0.5 + 0.5 * S(x * 1.9 + z * 1.1));
      c.set([k.r, k.g, k.b], i * 3);
    }
    g.computeVertexNormals();
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    W.scar = new T.Mesh(
      g,
      toon({
        vc: true,
        rim: 0.2,
        side: T.DoubleSide,
        hook: {
          key: 'scar',
          uniforms: scarU,
          vpars: 'varying vec3 vP;\n',
          vmain: 'vP = position;\n',
          fpars: 'varying vec3 vP; uniform float uZ;\n',
          fcolor: 'if (vP.z > uZ + 0.35*sin(vP.x*2.7) + 0.2*sin(vP.x*6.1)) discard;\n',
        },
      }),
    );
    W.scar.receiveShadow = true;
    W.g.add(W.scar);
  }
  const lump = (w, h, d, seed, col = ['#7a5434', '#a0744a']) => {
    const g = new T.SphereGeometry(1, 54, 26, 0, PI * 2, 0, PI / 2),
      p = g.attributes.position,
      c = new Float32Array(p.count * 3),
      k = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        n =
          1 +
          0.13 * S(x * 5 + seed) * C(z * 4 + seed * 2) +
          0.08 * S(x * 11 + z * 9 + seed) +
          0.05 * S(z * 17 - x * 13);
      p.setXYZ(
        i,
        x * w * n,
        Math.pow(y, 0.75) * h * (0.86 + 0.22 * S(x * 6 + z * 5 + seed) + 0.12 * S(x * 14 - z * 11)),
        z * d * n,
      );
      mixc(k, col[0], col[1], 0.45 + 0.55 * S(x * 7 + z * 8 + seed));
      c.set([k.r, k.g, k.b], i * 3);
    }
    g.computeVertexNormals();
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    g.deleteAttribute('uv');
    const m = new T.Mesh(g, toon({ vc: true, rim: 0.25, side: T.DoubleSide }));
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  const rocks = (c, l) => {
    for (const [x, y, z, r, k] of l) {
      const g = new T.IcosahedronGeometry(r, 1),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const n = 1 + 0.16 * S(((p.getX(i) * 9) / r) * 0.3 + k) * C(((p.getZ(i) * 7) / r) * 0.3);
        p.setXYZ(i, p.getX(i) * n, p.getY(i) * n * 0.82, p.getZ(i) * n);
      }
      g.computeVertexNormals();
      g.translate(x, y, z);
      c.add(g, ['#8d8794', '#a29aa0', '#7b7580'][k % 3], { lo: 0.8 });
    }
  };
  W.mass = new T.Group();
  {
    W.mass.add(
      put(lump(3.9, 1.7, 3.3, 1), 0, -0.25, 0),
      put(lump(2.5, 1.3, 2.4, 4), -1.9, -0.25, 1.9),
      put(lump(2.6, 1.1, 2.3, 7), 2.0, -0.25, 1.7),
    );
    const c = new Block(520);
    rocks(c, [
      [-2.4, 0.85, 2.5, 0.42, 0],
      [1.2, 1.2, 1.9, 0.36, 1],
      [2.9, 0.65, 2.8, 0.46, 2],
      [-0.4, 1.35, 1.6, 0.28, 3],
      [0.6, 0.62, 3.6, 0.38, 4],
      [-3.3, 0.35, 1.8, 0.33, 5],
      [3.6, 0.35, 0.9, 0.3, 1],
    ]);
    W.mass.add(part(c));
    const tr = (x, y, z, rx, rz, s) => {
      const c2 = new Block(521 + x * 7);
      c2.cyl(0, 0, 0, 0.13, 0.08, 2.0, '#7c5a44', { n: 7 });
      for (let i = 0; i < 5; i++)
        c2.leaf(
          0.36 * C(i * 1.3),
          2.1 + 0.26 * S(i * 2),
          0.36 * S(i * 1.3),
          0.46,
          ['#3f8f4a', '#57a44a', '#2f8446'][i % 3],
          { d: 1, sw: 0.6 },
        );
      const q = put(part(c2), x, y, z);
      q.rotation.set(rx, 0.4 * x, rz);
      q.scale.setScalar(s);
      W.mass.add(q);
      return q;
    };
    W.loose = [
      tr(-1.4, 0.9, 0.4, 0.9, 0.5, 1.15),
      tr(1.3, 1.1, -0.2, 0.75, -0.7, 1.2),
      tr(0.2, 0.9, 2.4, 1.25, 0.2, 1.0),
      tr(-2.7, 0.5, 2.0, 1.0, 0.9, 0.95),
      tr(2.8, 0.5, 1.6, 1.1, -0.9, 1.0),
    ];
  }
  W.g.add(W.mass);
  W.still = [];
  {
    const r = rng(12);
    for (let i = 0; i < 15; i++) {
      const c = new Block(560 + i),
        x = PATH.x - 3.4 + r() * 6.8,
        z = -7 - r() * 14;
      tree(c, 0, 0, 0.95 + r() * 0.6, r, i, 0);
      const q = put(part(c), x, hillY(x, z), z);
      q.userData = { x, z, a: (r() - 0.5) * 1.4 };
      W.g.add(q);
      W.still.push(q);
    }
  } // trees standing on it before it slides
  W.spill = new T.Group();
  {
    const m = lump(5.0, 0.52, 3.9, 11);
    put(m, PATH.x - 0.2, -0.06, 1.0);
    W.spill.add(m, put(lump(2.2, 0.34, 1.7, 14), PATH.x - 4.4, -0.05, 2.3));
    const c = new Block(530);
    rocks(c, [
      [PATH.x - 4.9, 0.18, 2.9, 0.26, 1],
      [PATH.x - 3.1, 0.45, 2.2, 0.38, 0],
      [PATH.x - 1.2, 0.55, 2.9, 0.34, 2],
      [PATH.x + 0.9, 0.55, 2.4, 0.44, 4],
      [PATH.x + 3.2, 0.4, 3.0, 0.3, 5],
      [PATH.x - 2.1, 0.3, 4.1, 0.24, 3],
    ]);
    for (let i = 0; i < 9; i++)
      c.box(
        PATH.x - 4 + i * 0.9,
        0.42 + 0.1 * S(i * 3),
        1.6 + 1.0 * S(i * 2.3),
        0.9,
        0.05,
        0.1,
        i % 2 ? '#a77a52' : '#8a5f42',
        { ry: i * 1.3, rz: 0.3 * S(i) },
      );
    {
      const q = bikeBits(c, PATH.x - 2.55, 0.36, 3.25);
      void q;
    }
    W.spill.add(part(c));
  }
  W.g.add(W.spill);
  W.dust = new Puffs(
    [{ p: [PATH.x, 0.6, -1.5], v: [-0.25, 0.55, 0.5], s: [0.9, 3.0], life: 4.2, n: 26, w: [4.0, 0.5, 1.2] }],
    { c1: '#7a6450', c2: '#b39a7c', seed: 3 },
  );
  W.g.add(W.dust.o);
  // 0: still up there. 1: all the way down.
  W.slide = (u) => {
    const on = u > 0,
      e = clamp(u);
    W.slid = u;
    W.scar.visible = on;
    W.mass.visible = on;
    if (!on) {
      W.still.forEach((q) => {
        q.visible = true;
        q.rotation.set(0, 0, 0);
        q.position.set(q.userData.x, hillY(q.userData.x, q.userData.z), q.userData.z);
      });
      W.spill.visible = false;
      return;
    }
    const z = lerp(PATH.z0, PATH.z1, e),
      y = hillY(PATH.x, z);
    scarU.uZ.value = z + 1.5;
    W.mass.position.set(PATH.x + 0.1 * S(u * 60) * (1 - e), y - 0.45 * (1 - e), z);
    W.mass.rotation.x = lerp(0.52, 0.04, smooth(0.7, 1, e));
    W.mass.scale.set(lerp(0.86, 1.08, e), lerp(1.0, 0.82, smooth(0.8, 1, e)), lerp(0.9, 1.12, e));
    W.still.forEach((q) => {
      const d = q.userData,
        k = smooth(d.z - 3.5, d.z - 0.5, z);
      q.visible = k < 0.98;
      q.rotation.set(1.1 * k, 0, d.a * k);
      q.position.y = hillY(d.x, d.z) - 1.2 * k;
    });
    W.spill.visible = e > 0.86;
    W.spill.scale.set(1, smooth(0.86, 1, e), lerp(0.55, 1, smooth(0.86, 1, e)));
    W.spill.position.z = lerp(-1.4, 0, smooth(0.86, 1, e));
  };
  // a few rocks that keep rolling
  W.roll = [];
  for (let i = 0; i < 5; i++) {
    const c = new Block(540 + i);
    rocks(c, [[0, 0, 0, 0.13 + 0.035 * i, i]]);
    const q = part(c);
    q.visible = false;
    W.g.add(q);
    W.roll.push(q);
  }
  W.rocksT = -1;
  W.rockfall = () => {
    W.rocksT = 0;
  };
  // the road above the creek
  const K = SPOT.creek;
  W.stones = new T.Group();
  {
    const c = new Block(550),
      r = c.r,
      l = [];
    for (let i = 0; i < 74; i++) l.push([K - 9 + r() * 19, -1.18 + r() * 0.05, -3.9 + r() * 2.4, 0.09 + r() * 0.19, i]);
    rocks(c, l);
    for (let i = 0; i < 8; i++) c.box(K - 9 + i * 2.6, -0.05, -0.52, 0.1, 0.56, 0.1, '#fffaf0', { flat: true });
    for (let i = 0; i < 24; i++)
      c.leaf(
        K - 9.6 + i * 0.85,
        -0.42 - 0.2 * S(i * 3),
        -1.12 - 0.12 * S(i),
        0.2 + 0.06 * S(i * 5),
        ['#57a44a', '#4d9d4a', '#6fb04c'][i % 3],
        { d: 1, sw: 0.4 },
      );
    W.stones.add(part(c));
  }
  W.g.add(W.stones);
  {
    const g = new T.PlaneGeometry(22, 0.62, 60, 3).rotateX(-PI / 2),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++)
      p.setZ(i, p.getZ(i) * (1 + 0.35 * S(p.getX(i) * 1.3)) + 0.28 * S(p.getX(i) * 0.7));
    W.trickle = new T.Mesh(g, toon({ color: '#6f8f96', transparent: true, opacity: 0.85, rim: 1.4 }));
    put(W.trickle, K + 0.5, -1.1, -3.0);
    W.g.add(W.trickle);
  }
  W.mudf = new Flood(26, 3.5);
  W.mudf.o.position.set(K, -1.15, -2.95);
  W.g.add(W.mudf.o);
  W.mudf.set(3);
  W.mudf.y = W.mudf.yT = 0.62;
  W.mudf.u.uFlow.value = 3.2;
  W.mudf.d.forEach((d, i) => {
    d.o.visible = i === 12;
  });
  W.front = new T.Group();
  {
    W.front.add(
      put(lump(1.9, 0.85, 1.5, 21), 0, 0, 0),
      put(lump(1.2, 0.95, 1.2, 25), 0.9, 0, 0.3),
      put(lump(1.2, 0.8, 1.1, 27), 0.6, 0, -0.6),
    );
    const c = new Block(551);
    rocks(c, [
      [1.6, 0.35, 0.2, 0.3, 0],
      [1.1, 0.75, -0.5, 0.26, 1],
      [0.4, 0.8, 0.6, 0.28, 2],
    ]);
    for (const [x, y, z, a] of [
      [0.8, 0.7, 0.1, 0.5],
      [-0.6, 0.75, -0.2, -0.7],
      [0.1, 0.8, 0.5, 1.4],
    ]) {
      const g = new T.CylinderGeometry(0.075, 0.09, 1.9, 8).rotateZ(PI / 2);
      at(g, x, y, z, 0, a, 0.2);
      c.add(g, '#7c5a44');
    }
    W.front.add(part(c));
  }
  W.g.add(W.front);
  W.rush = (u) => {
    const on = u > 0;
    W.mudf.o.visible = W.front.visible = on;
    if (!on) return;
    const x = K - 15 + 30 * u;
    W.front.position.set(x, -1.0 + 0.05 * S(u * 90), -2.95);
    W.mudf.o.position.x = Math.min(K, x - 12.6);
    W.isRush = u;
  };
  // the canal, full or clean, and the small trees to plant
  const E = SPOT.canal;
  {
    const c = new Block(570);
    for (const z of [-0.62, -1.3]) c.box(E, -0.3, z, 16, 0.42, 0.1, '#c9c2b6');
    c.box(E, -0.32, -0.96, 16, 0.04, 0.62, '#a59d90', { flat: true });
    W.g.add(part(c));
    const g = new T.PlaneGeometry(16, 0.58, 40, 2).rotateX(-PI / 2);
    W.canal = new T.Mesh(
      g,
      toon({
        color: '#7fb9c9',
        transparent: true,
        opacity: 0.9,
        rim: 1.4,
        hook: {
          key: 'canal',
          vpars: 'varying vec3 vP;\n',
          vmain: 'vP = position; transformed.y += 0.008*sin(position.x*7.0-uTime*5.0);\n',
          fpars: 'varying vec3 vP;\n',
          fcolor: 'diffuseColor.rgb += 0.16*smoothstep(0.75,1.0,sin(vP.x*3.1-uTime*3.6+3.0*sin(vP.z*8.0)));\n',
        },
      }),
    );
    put(W.canal, E, -0.02, -0.96);
    W.g.add(W.canal);
    W.trash = new T.Group();
    const t = new Block(571),
      r = t.r;
    for (let i = 0; i < 46; i++) {
      const x = E - 1.6 + r() * 2.9,
        z = -1.18 + r() * 0.44,
        y = 0.0 + r() * 0.16;
      if (i % 3 === 0) {
        const q = new T.CylinderGeometry(0.036, 0.036, 0.17, 10).rotateZ(PI / 2);
        at(q, x, y + 0.03, z, 0, r() * 3, 0.2);
        t.add(q, ['#9bdcf5', '#dff1f8', '#7fc4e0'][i % 3]);
      } else if (i % 3 === 1) {
        const q = new T.PlaneGeometry(0.16, 0.1, 2, 1).rotateX(-PI / 2);
        at(q, x, y + 0.05, z, 0.3, r() * 6, 0.2);
        t.add(q, ['#c79a3e', '#9aa544', '#8a5f42'][i % 3], { flat: true });
      } else
        t.box(x, y, z, 0.11, 0.05, 0.08, ['#e4473a', '#ffc93c', '#fffaf0', '#2f7fd0'][i % 4], {
          ry: r() * 3,
          flat: true,
        });
    }
    W.trash.add(part(t));
    W.g.add(W.trash);
    W.sprouts = [];
    for (let i = 0; i < 9; i++) {
      const q = sprout(580 + i),
        x = E - 4.6 + i * 1.15,
        z = -2.35 - (i % 3) * 0.75;
      put(q, x, hillY(x, z), z);
      W.g.add(q);
      W.sprouts.push(q);
    }
    W.wetS = new T.Mesh(
      new T.CircleGeometry(1, 30).rotateX(-PI / 2),
      new T.MeshBasicMaterial({ color: '#4a3422', transparent: true, opacity: 0.55, depthWrite: false }),
    );
    W.wetS.scale.set(2.2, 1, 0.62);
    put(W.wetS, E, 0.014, -0.16);
    W.g.add(W.wetS);
  }
  // people
  W.K = {};
  const vest = '#ff7a1a',
    P = {
      flee: [
        [-3.6, 1.95, 0.5, { seed: 41, adult: true, girl: true, mood: 'worried' }],
        [-4.4, 2.6, 0.6, { seed: 14, mood: 'worried' }],
      ],
      road: [
        [K - 3.4, 1.35, 0.9, { seed: 42, adult: true, girl: false, mood: 'worried' }],
        [K - 4.2, 1.9, 1.0, { seed: 45, adult: true, girl: true, mood: 'worried' }],
        [K - 4.9, 1.4, 1.0, { seed: 12, mood: 'worried' }],
        [K - 5.6, 2.1, 1.0, { seed: 44, adult: true, girl: false }],
      ],
      crew: [
        [PATH.x + 3.4, 4.5, -0.9, { seed: 42, adult: true, girl: false, top: vest }],
        [PATH.x - 1.3, 4.65, -2.6, { seed: 47, adult: true, girl: false, top: vest }],
        [PATH.x + 1.0, 4.7, 2.8, { seed: 45, adult: true, girl: true, top: vest }],
      ],
      plant: [
        [E - 5.2, -1.95, 0.7, { seed: 41, adult: true, girl: true, pose: 'duck' }],
        [E + 4.4, -2.0, -0.7, { seed: 44, adult: true, girl: false }],
        [E + 5.6, -2.4, -0.8, { seed: 8 }],
        [E - 6.4, -2.6, 0.9, { seed: 42, adult: true, girl: false }],
      ],
    };
  W.people = (k) => {
    for (const n in W.K) W.K[n].visible = false;
    if (!k) return;
    for (const q of [].concat(k)) {
      W.K[q] ??= (() => {
        const g = crowd(P[q]);
        if (q === 'crew')
          g.children.forEach((d) => {
            const h = new T.Mesh(
              new T.SphereGeometry(0.235, 20, 10, 0, 6.3, 0, PI / 2),
              toon({ color: '#ffd44f', rim: 0.9 }),
            );
            h.position.y = 1.43;
            h.scale.set(0.96, 0.72, 1.04);
            d.add(h);
          });
        g.children.forEach((d) => {
          d.position.y = hillY(d.position.x, d.position.z);
        });
        W.g.add(g);
        return g;
      })();
      W.K[q].visible = true;
    }
  };
  W.rope = new T.Group();
  {
    const c = new Block(590);
    for (const z of [1.55, 2.75, 3.95]) c.cyl(2.72, 0, z, 0.03, 0.03, 0.88, '#e4473a', { n: 8 });
    for (let i = 0; i < 6; i++)
      c.box(
        2.72,
        0.7 - 0.05 * S((((i % 3) + 0.5) / 3) * PI),
        1.75 + i * 0.4,
        0.016,
        0.052,
        0.4,
        i % 2 ? '#ffc93c' : '#e4473a',
        { flat: true },
      );
    W.rope.add(part(c));
  }
  W.g.add(W.rope);
  W.update = (dt, t, st) => {
    W.doorK = damp(W.doorK, W.doorT, 5, dt);
    W.door.rotation.y = -W.doorK * 1.75;
    W.dust.update(dt);
    if (W.mudf.o.visible) W.mudf.update(dt, t, st?.env.cur.rain ?? 1);
    if (W.mudf.o.visible) {
      W.mudf.p.position.y = 0.62 + 0.02 * S(t * 7);
    }
    for (const k in W.K) if (W.K[k].visible) W.K[k].userData.move(t);
    if (W.rocksT >= 0) {
      W.rocksT += dt;
      W.roll.forEach((q, i) => {
        const u = clamp((W.rocksT - i * 0.32) / 1.7),
          z = lerp(-7.5, 1.3 + 0.35 * i, 1 - (1 - u) * (1 - u) * 0.98),
          x = PATH.x - 4.3 + 0.55 * i + 0.3 * S(i * 5 + u * 4);
        q.visible = u > 0;
        q.position.set(x, Math.max(hillY(x, z), 0) + 0.16 + 0.55 * Math.abs(S(u * 11 + i)) * (1 - u), z);
        q.rotation.set(u * 16, 0, u * 7);
      });
    }
    if (!W.free)
      for (const c of st?.cast ?? [])
        if (c.H) {
          const x = c.pos.x - X,
            z = c.pos.z;
          c.pos.y =
            z < hz + 0.5 && Math.abs(x - hx) < 0.68
              ? 0.13
              : z < foot(x) + 0.4 || x < -9 || (x > 19 && x < 47 && z < -0.6)
                ? hillY(x, z)
                : 0;
        }
  };
  W.behind = (v) => {
    W.backWall.visible = W.lean.visible = !!v;
    W.fence.forEach((q) => {
      q.visible = !!v;
    });
    if (!v) W.crack.visible = W.tape.visible = false;
  };
  W.reset = () => {
    W.behind(false);
    W.doorT = W.doorK = 0;
    W.glow.visible = false;
    W.free = false;
    W.tilt(0);
    W.crack.visible = W.tape.visible = W.rope.visible = false;
    W.slide(0);
    W.rush(0);
    W.dust.set(0, true);
    W.rocksT = -1;
    W.roll.forEach((q) => {
      q.visible = false;
    });
    W.trash.visible = true;
    W.wetS.visible = false;
    W.sprouts.forEach((q, i) => {
      q.visible = i % 2 === 0;
    });
    W.people(null);
  };
  W.reset();
  return W;
}
function bikeBits(c, x, y, z) {
  for (const s of [-1, 1]) {
    const g = new T.TorusGeometry(0.19, 0.02, 7, 24);
    at(g, x + s * 0.3, y + 0.06 * s, z, 0.9, 0, 0.3);
    c.add(g, '#2d2932');
  }
  c.tube(
    [
      [x - 0.3, y, z],
      [x - 0.05, y + 0.16, z + 0.02],
      [x + 0.3, y + 0.1, z],
    ],
    0.018,
    '#2f7fd0',
    { k: 6 },
  );
}
export function sprout(seed = 1) {
  const c = new Block(seed);
  c.ball(0, 0, 0, 0.13, '#8a6240', { s: [1.1, 0.42, 1.1], n: 12 });
  c.tube(
    [
      [0, 0.02, 0],
      [0.012, 0.18, 0],
      [0, 0.34, 0],
    ],
    0.011,
    '#7c5a44',
    { k: 5, n: 6 },
  );
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05,
      g = new T.SphereGeometry(0.055, 8, 6);
    g.scale(1.25, 0.35, 0.75);
    g.translate(0.065, 0, 0);
    at(g, 0, 0.2 + 0.03 * i, 0, 0, a, 0.5);
    c.sway(g, ['#6fb04c', '#87bd55', '#57a44a'][i % 3], (px, py) => py * 1.2);
  }
  return part(c);
}
