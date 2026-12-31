// The school: one classroom, and the field with the building, the gate and the covered court.
import * as T from 'three';
import { toon, lerp, damp } from './mat.js';
import { Block, rng } from './kit.js';
import { canvasTex } from './cast.js';
import { AT, put, part, decal, hills, grass, frame, glass, quiet, curtain, outside } from './sets.js';
import { sign } from './cars.js';
import { crowd } from './crowd.js';
import { Flood } from './water.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos;
const crack = (b, x, y, z, l, seed = 1, o = {}) => {
  const r = rng(seed);
  let px = x,
    py = y,
    a = o.a ?? -1.2;
  for (let i = 0; i < l; i++) {
    const n = 0.09 + r() * 0.1,
      qx = px + C(a) * n,
      qy = py + S(a) * n;
    b.tube(
      [
        [px, py, z],
        [(px + qx) / 2 + 0.008, (py + qy) / 2, z],
        [qx, qy, z],
      ],
      0.0075 * (1 - (i / l) * 0.6),
      '#5d5048',
      { k: 4, n: 3, flat: true },
    );
    if (i % 3 === 1) {
      const d = a + (r() < 0.5 ? 0.9 : -0.9);
      b.tube(
        [
          [qx, qy, z],
          [qx + C(d) * 0.05, qy + S(d) * 0.05, z],
          [qx + C(d) * 0.11, qy + S(d) * 0.1, z],
        ],
        0.005,
        '#5d5048',
        { k: 4, n: 3, flat: true },
      );
    }
    px = qx;
    py = qy;
    a += (r() - 0.5) * 1.1;
  }
};

// ==================== the classroom =====================
export function classroom(scene) {
  const X = AT.classroom,
    W = { x: X, r: 8, g: new T.Group(), rainZ: -7.6 };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(71),
    w = 3.3,
    h = 2.9,
    zb = -2.5,
    door = [-2.8, -1.92, 0, 1.98],
    wins = [
      [-1.02, 0.28],
      [0.62, 1.92],
    ];
  b.planks(-w, w, zb, 6.0, 0.24, ['#c9a273', '#c19a6b', '#d2ad80', '#bb9262']);
  b.wall('back', zb, -w, w, h, '#fdf0cf', {
    low: 0.94,
    lowC: '#86c2dc',
    holes: [door, ...wins.map(([a, c]) => [a, c, 1.02, 2.14])],
  });
  b.wall('left', -w, zb, 6.0, h, '#f8e8c2', { low: 0.94, lowC: '#7bb8d3' });
  b.wall('right', w, zb, 6.0, h, '#f8e8c2', { low: 0.94, lowC: '#7bb8d3' });
  {
    const c = new T.PlaneGeometry(w * 2, 8.6, 8, 10).rotateX(PI / 2);
    c.translate(0, h, 1.7);
    b.add(c, '#efe6d2', { flat: true, j: 0 });
    for (let i = 0; i < 4; i++) b.box(0, h - 0.1, zb + 0.7 + i * 1.9, w * 2, 0.1, 0.12, '#d8c9a8', { flat: true });
  }
  frame(b, -2.36, 0.99, zb, 0.88, 1.98, '#fffaf0', 1, 1);
  b.box(-2.36, -0.005, zb, 0.94, 0.02, 0.2, '#8a7a66');
  for (const [a, c] of wins) frame(b, (a + c) / 2, 1.58, zb, c - a, 1.12, '#fffaf0', 3, 2);
  // the blackboard, with today's lesson
  b.box(-w + 0.03, 0.92, -0.62, 0.05, 1.16, 2.72, '#a8693f');
  b.box(-w + 0.085, 0.9, -0.62, 0.09, 0.035, 2.6, '#c98a4c');
  for (let i = 0; i < 3; i++)
    b.box(-w + 0.1, 0.935, -1.2 + i * 0.16, 0.02, 0.018, 0.08, ['#fffdf6', '#ffd44f', '#8fd0f5'][i], { flat: true });
  {
    const m = decal(2.56, 1.02, 1024, 408, (g, WW, H) => {
      g.fillStyle = '#2f5f4c';
      g.fillRect(0, 0, WW, H);
      const r = rng(3);
      for (let i = 0; i < 26; i++) {
        g.strokeStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`;
        g.lineWidth = 14 + r() * 40;
        g.beginPath();
        g.moveTo(r() * WW, r() * H);
        g.lineTo(r() * WW, r() * H);
        g.stroke();
      }
      g.lineCap = g.lineJoin = 'round';
      g.fillStyle = '#fdfdf4';
      g.font = '700 84px "Playpen Sans", sans-serif';
      g.fillText('Science', 60, 104);
      g.strokeStyle = '#fdfdf4';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(62, 126);
      g.lineTo(380, 122);
      g.stroke();
      g.font = '500 50px "Playpen Sans", sans-serif';
      g.fillText('How plants grow', 62, 196);
      g.strokeStyle = '#ffd95e';
      g.lineWidth = 7;
      g.beginPath();
      g.arc(880, 96, 42, 0, 7);
      g.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4;
        g.beginPath();
        g.moveTo(880 + C(a) * 58, 96 + S(a) * 58);
        g.lineTo(880 + C(a) * 78, 96 + S(a) * 78);
        g.stroke();
      }
      g.strokeStyle = '#8fe08a';
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(690, 350);
      g.quadraticCurveTo(684, 250, 700, 170);
      g.stroke();
      for (const [x, y, s] of [
        [690, 270, 1],
        [692, 230, -1],
        [698, 200, 1],
      ]) {
        g.beginPath();
        g.ellipse(x + s * 34, y - 12, 34, 14, -s * 0.5, 0, 7);
        g.stroke();
      }
      g.strokeStyle = '#d9a86a';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(560, 352);
      g.lineTo(830, 352);
      g.stroke();
      g.strokeStyle = '#8fd0f5';
      for (let i = 0; i < 4; i++) {
        g.beginPath();
        g.moveTo(560 + i * 26, 180 + i * 10);
        g.lineTo(552 + i * 26, 206 + i * 10);
        g.stroke();
      }
    });
    put(m, -w + 0.062, 1.5, -0.62, PI / 2);
    W.g.add(m);
  }
  // teacher's table, posters, clock, speaker
  b.box(-2.62, 0.64, 0.98, 0.62, 0.05, 1.1, '#b9774a', { r: 0.015 });
  for (const x of [-2.86, -2.38]) for (const z of [0.5, 1.46]) b.box(x, 0, z, 0.06, 0.64, 0.06, '#8a5436');
  b.box(-2.4, 0.3, 0.98, 0.03, 0.34, 0.96, '#a8693f');
  for (let i = 0; i < 3; i++)
    b.box(-2.64, 0.69 + i * 0.035, 1.26, 0.24, 0.033, 0.18, ['#e4473a', '#2a9d8f', '#ffc93c'][i], { ry: 0.1 * i });
  b.cyl(-2.6, 0.69, 0.7, 0.036, 0.04, 0.09, '#2f7fd0', { n: 14 });
  for (let i = 0; i < 3; i++)
    b.cyl(-2.6 + i * 0.012 - 0.012, 0.74, 0.7, 0.006, 0.006, 0.12, ['#ffc93c', '#e4473a', '#3fbf7a'][i], {
      rz: 0.15 * (i - 1),
    });
  b.cyl(-1.47, 2.36, zb + 0.03, 0.17, 0.17, 0.04, '#fffaf0', { rx: PI / 2, n: 26 });
  b.cyl(-1.47, 2.36, zb + 0.02, 0.19, 0.19, 0.04, '#2d4a7c', { rx: PI / 2, n: 26 });
  b.box(-1.47, 2.35, zb + 0.078, 0.014, 0.12, 0.008, '#2d2932', { flat: true });
  b.box(-1.43, 2.35, zb + 0.078, 0.09, 0.014, 0.008, '#2d2932', { flat: true });
  b.box(0.45, 2.3, zb + 0.07, 0.34, 0.24, 0.14, '#f4f1e8', { r: 0.02 });
  for (let i = 0; i < 5; i++) b.box(0.45, 2.345 + i * 0.034, zb + 0.146, 0.26, 0.012, 0.006, '#8f98a3', { flat: true });
  {
    const m = decal(0.62, 0.8, 400, 516, (g, WW, H) => {
      g.fillStyle = '#1d2f5e';
      g.fillRect(0, 0, WW, H);
      g.fillStyle = '#ffc400';
      g.font = '700 46px "Playpen Sans", sans-serif';
      g.textAlign = 'center';
      g.fillText('Our planets', WW / 2, 62);
      const c = ['#f5b62e', '#b5a89a', '#e8a35c', '#4fa3e0', '#d9573c', '#d8a878', '#e6cf95'];
      c.forEach((k, i) => {
        const a = i * 0.92,
          d = i ? 44 + i * 25 : 0;
        g.strokeStyle = 'rgba(255,255,255,.28)';
        g.lineWidth = 2;
        if (i) {
          g.beginPath();
          g.arc(200, 296, d, 0, 7);
          g.stroke();
        }
        g.fillStyle = k;
        g.beginPath();
        g.arc(200 + C(a) * d, 296 + S(a) * d, i ? 9 + (i % 3) * 5 : 34, 0, 7);
        g.fill();
      });
    });
    put(m, -1.47, 1.58, zb + 0.022);
    W.g.add(m);
  }
  // the tall cabinet and the bookshelf
  W.cab = new T.Group();
  {
    const c = new Block(72);
    c.box(0, 0.04, 0, 0.86, 1.8, 0.46, '#b9774a', { lo: 0.9 });
    c.box(0, 0, 0.01, 0.8, 0.05, 0.4, '#8a5436');
    for (const s of [-1, 1]) {
      c.box(s * 0.21, 0.1, 0.235, 0.39, 1.68, 0.02, '#cf8d58', { flat: true });
      c.box(s * 0.21, 0.2, 0.248, 0.29, 0.66, 0.012, '#b9774a', { flat: true });
      c.box(s * 0.21, 1.02, 0.248, 0.29, 0.66, 0.012, '#b9774a', { flat: true });
      c.ball(s * 0.045, 0.94, 0.262, 0.022, '#f0cd62');
    }
    W.cab.add(part(c));
    put(W.cab, 2.6, 0, zb + 0.27);
  }
  W.g.add(W.cab);
  W.box = new T.Group();
  {
    const c = new Block(73);
    c.box(0, 0, 0, 0.58, 0.4, 0.4, '#d9a860', { lo: 0.9 });
    c.box(0, 0.401, 0, 0.58, 0.006, 0.1, '#f3dba8', { flat: true });
    c.box(0, 0.14, 0.201, 0.1, 0.262, 0.004, '#f3dba8', { flat: true });
    c.box(0.16, 0.09, 0.202, 0.16, 0.1, 0.004, '#fffdf6', { flat: true });
    for (let i = 0; i < 2; i++) c.box(0.16, 0.115 + i * 0.035, 0.205, 0.11, 0.01, 0.003, '#5d5048', { flat: true });
    W.box.add(part(c));
  }
  W.g.add(W.box);
  b.box(3.1, 0, -0.95, 0.34, 0.06, 1.5, '#8a5436');
  for (const y of [0.06, 0.48, 0.9]) b.box(3.1, y, -0.95, 0.34, 0.035, 1.5, '#c98a4c');
  for (const z of [-1.69, -0.21]) b.box(3.1, 0, z, 0.35, 1.28, 0.04, '#b9774a');
  b.box(3.26, 0.04, -0.95, 0.03, 1.22, 1.46, '#a8693f');
  b.box(3.1, 1.27, -0.95, 0.36, 0.035, 1.54, '#c98a4c');
  const books = (n, seed, f) => {
    const c = new Block(seed),
      r = rng(seed);
    f(c, r, ['#e4473a', '#2f7fd0', '#ffc93c', '#2a9d8f', '#8262b0', '#f2793a', '#e8577e', '#5fb7e8']);
    return part(c);
  };
  W.books = books(0, 8, (c, r, k) => {
    for (const y of [0.515, 0.935]) {
      let z = -1.62;
      while (z < -0.34) {
        const t = 0.045 + r() * 0.035,
          hh = 0.22 + r() * 0.08;
        c.box(3.06, y, z + t / 2, 0.2, hh, t - 0.004, k[Math.floor(r() * 8)], { flat: true });
        z += t;
      }
    }
    for (let i = 0; i < 3; i++) c.box(3.06, 0.1 + i * 0.05, -1.3, 0.22, 0.046, 0.3, k[i + 2], { flat: true });
  });
  W.fallen = books(0, 9, (c, r, k) => {
    for (let i = 0; i < 13; i++)
      c.box(2.42 + r() * 0.5, 0.0 + (i % 3) * 0.028, -1.75 + r() * 1.55, 0.2, 0.045, 0.26, k[i % 8], {
        flat: true,
        ry: r() * 3,
        rz: (r() - 0.5) * 0.3,
      });
    for (let i = 0; i < 5; i++) c.box(3.04, 0.935, -1.55 + i * 0.09, 0.2, 0.24, 0.05, k[i], { flat: true, rx: 0.3 });
  });
  W.g.add(W.books, W.fallen);
  W.g.add(quiet(b.build({})));
  {
    const c = new Block(74);
    crack(c, 0.36, 1.0, zb + 0.012, 11, 4, { a: -2.0 });
    crack(c, 1.98, 2.16, zb + 0.012, 9, 7, { a: 0.9 });
    crack(c, -1.8, 2.05, zb + 0.012, 8, 12, { a: 1.1 });
    c.box(0.3, 0, zb + 0.16, 0.1, 0.03, 0.07, '#f3e6c8', { ry: 0.5 });
    c.box(0.5, 0, zb + 0.22, 0.06, 0.02, 0.06, '#f3e6c8', { ry: 1.1 });
    c.box(1.8, 0, zb + 0.2, 0.08, 0.025, 0.06, '#f3e6c8', { ry: 0.2 });
    W.cracks = part(c);
    W.g.add(W.cracks);
  }
  W.out = outside(0, zb, { px: 1.6 });
  W.out.position.y = -1.15;
  W.g.add(W.out);
  {
    const r = new Block(75);
    r.box(0, -0.06, zb - 0.75, 9, 0.06, 1.4, '#cbbca6');
    r.box(0, 0.86, zb - 1.42, 9, 0.07, 0.1, '#2f8f6b');
    for (let i = 0; i < 26; i++) r.box(-4.4 + i * 0.35, 0, zb - 1.42, 0.05, 0.88, 0.05, '#2f8f6b');
    W.g.add(part(r));
  }
  W.winG = [];
  for (const [a, c] of wins) {
    const g = glass(c - a, 1.12);
    put(g, (a + c) / 2, 1.58, zb - 0.03);
    W.g.add(g);
    W.winG.push(g);
  }
  // curtains: gathered at the sides, or drawn
  W.curt = [];
  for (const [a, c] of wins)
    for (const s of [-1, 1]) {
      const m = curtain((c - a) / 2 + 0.1, 1.34, '#5b8fd0', '#ffd98a', { sw: 0.5 });
      m.position.set(0, 2.24, zb + 0.13);
      W.g.add(m);
      W.curt.push({ m, s, e: s < 0 ? a - 0.06 : c + 0.06, hw: ((c - a) / 2 + 0.1) / 2 });
    }
  for (const [a, c] of wins) {
    const r = new T.Mesh(
      new T.CylinderGeometry(0.015, 0.015, c - a + 0.34, 8).rotateZ(PI / 2),
      toon({ color: '#a8693f' }),
    );
    put(r, (a + c) / 2, 2.26, zb + 0.13);
    W.g.add(r);
  }
  W.shut = W.shutT = 0;
  W.doorG = new T.Group();
  {
    const d = new Block(3);
    d.box(0.43, 0.01, 0, 0.86, 1.95, 0.05, '#3f8f86');
    for (const k of [0.24, 0.7]) d.box(0.43, 1.95 * k - 0.28, 0.028, 0.58, 0.58, 0.02, '#347a72', { flat: true });
    d.box(0.77, 0.86, 0.035, 0.07, 0.17, 0.02, '#d7dde4', { flat: true });
    d.ball(0.77, 0.96, 0.06, 0.028, '#f0cd62');
    W.doorG.add(part(d));
    put(W.doorG, -2.79, 0, zb + 0.02);
  }
  W.g.add(W.doorG);
  W.doorT = W.doorK = 0;
  // lights that can swing
  W.lampM = new T.MeshBasicMaterial({ color: '#fffbe6', toneMapped: false });
  W.lamps = [];
  for (const [x, z] of [
    [-0.9, -0.5],
    [1.25, -0.5],
    [0.2, 1.9],
  ]) {
    const g = new T.Group(),
      c = new Block(5);
    for (const s of [-1, 1]) c.cyl(s * 0.42, -0.46, 0, 0.006, 0.006, 0.46, '#6b6670', { n: 5 });
    c.box(0, -0.52, 0, 1.16, 0.06, 0.16, '#f4f1e8');
    g.add(part(c));
    const t = new T.Mesh(new T.CylinderGeometry(0.024, 0.024, 1.06, 12).rotateZ(PI / 2), W.lampM);
    t.position.y = -0.545;
    g.add(t);
    put(g, x, h, z);
    W.g.add(g);
    W.lamps.push(g);
  }
  W.swing = 0;
  // desks and chairs
  const desk = () => {
      const c = new Block(76);
      c.box(0, 0.625, 0, 0.78, 0.04, 0.52, '#e0a860', { r: 0.014 });
      c.box(0, 0.54, 0, 0.66, 0.085, 0.42, '#c98a4c');
      for (const x of [-0.34, 0.34]) for (const z of [-0.2, 0.2]) c.box(x, 0, z, 0.04, 0.62, 0.04, '#5b7fa6');
      for (const x of [-0.34, 0.34]) c.box(x, 0.1, 0, 0.03, 0.03, 0.4, '#5b7fa6');
      return part(c);
    },
    chair = (k) => {
      const c = new Block(77);
      c.box(0, 0.36, 0, 0.38, 0.035, 0.36, k, { r: 0.012 });
      for (const x of [-0.16, 0.16]) for (const z of [-0.15, 0.15]) c.box(x, 0, z, 0.03, 0.36, 0.03, '#5b7fa6');
      for (const z of [-0.14, 0.14]) c.box(0.17, 0.38, z, 0.03, 0.4, 0.03, '#5b7fa6');
      c.box(0.17, 0.58, 0, 0.025, 0.17, 0.34, k, { r: 0.01 });
      return part(c);
    };
  W.D = [
    [0.0, 0.42],
    [1.16, 0.42],
    [-0.62, -1.1],
    [0.54, -1.1],
    [1.62, -1.1],
  ];
  W.desks = W.D.map(([x, z]) => {
    const g = put(desk(), x, 0, z);
    W.g.add(g);
    return g;
  });
  W.chairs = W.D.map(([x, z], i) => {
    const g = put(chair(['#ffc93c', '#e4473a', '#2a9d8f', '#f2793a', '#5fb7e8'][i]), x + 0.52, 0, z);
    W.g.add(g);
    return g;
  });
  {
    const c = new Block(78);
    for (const [x, z, k] of [
      [-0.1, 0.4, '#2f7fd0'],
      [1.06, 0.44, '#e8577e'],
      [-0.68, -1.08, '#ffc93c'],
      [0.48, -1.14, '#2a9d8f'],
      [1.58, -1.08, '#8262b0'],
    ]) {
      c.box(x, 0.666, z, 0.24, 0.018, 0.18, k, { flat: true, ry: 0.15 });
      c.box(x + 0.02, 0.685, z, 0.21, 0.004, 0.16, '#fffdf6', { flat: true, ry: 0.15 });
      c.cyl(x - 0.2, 0.672, z - 0.06, 0.006, 0.006, 0.15, '#ffc93c', { rx: PI / 2, ry: 0.6, n: 6 });
    }
    W.notes = part(c);
    W.g.add(W.notes);
  }
  W.bags = new T.Group();
  {
    const c = new Block(79);
    for (const [x, z, k] of [
      [2.16, 0.1, '#f2793a'],
      [0.1, -1.5, '#e8577e'],
      [1.2, -1.52, '#3fbf7a'],
    ]) {
      c.box(x, 0, z, 0.26, 0.3, 0.16, k, { r: 0.05 });
      c.box(x, 0.04, z + 0.085, 0.18, 0.12, 0.04, k, { r: 0.02, lo: 0.7 });
    }
    W.bags.add(part(c));
    W.g.add(W.bags);
  }
  // classmates, made when a scene first needs them
  const K = {},
    kids = {
      chair: [
        [-0.1, -1.1, -1.35, { seed: 3, pose: 'chair' }],
        [1.06, -1.1, -1.35, { seed: 4, pose: 'chair' }],
      ],
      duck: [
        [-0.62, -1.12, 0.4, { seed: 3, pose: 'duck', mood: 'worried' }],
        [0.54, -1.12, 0.1, { seed: 4, pose: 'duck', mood: 'worried' }],
      ],
      cover: [
        [-0.62, -1.62, -1.3, { seed: 3, pose: 'cover', mood: 'worried' }],
        [0.02, -1.66, -1.3, { seed: 4, pose: 'cover', mood: 'worried' }],
        [0.66, -1.62, -1.3, { seed: 8, pose: 'cover', mood: 'worried' }],
      ],
      few: [[1.06, -1.1, -1.35, { seed: 4, pose: 'chair' }]],
      small: [
        [1.62, 1.72, -0.9, { seed: 21, pose: 'sit', s: 0.84, mood: 'worried' }],
        [2.12, 1.32, -1.1, { seed: 22, pose: 'sit', s: 0.82, mood: 'worried' }],
        [2.55, 1.86, -1.3, { seed: 25, pose: 'sit', s: 0.84, mood: 'worried' }],
      ],
      night: [
        [2.18, 1.02, -1.0, { seed: 22, pose: 'sit', s: 0.82 }],
        [2.62, 1.46, -1.2, { seed: 25, pose: 'sit', s: 0.84 }],
        [2.62, 0.62, -0.9, { seed: 11, pose: 'sit' }],
      ],
      corner: [
        [3.02, 0.42, -1.1, { seed: 3, pose: 'sit', mood: 'worried' }],
        [2.98, 1.0, -1.3, { seed: 4, pose: 'sit', mood: 'worried' }],
        [2.46, 0.36, -0.7, { seed: 8, pose: 'sit', mood: 'worried' }],
        [3.0, 2.15, -1.5, { seed: 11, pose: 'sit', mood: 'worried' }],
      ],
    };
  W.kids = (p) => {
    for (const k in K) K[k].visible = k === p;
    if (p && !K[p]) {
      K[p] = crowd(kids[p]);
      W.g.add(K[p]);
    }
  };
  // plaster dust in a strong shake
  {
    const n = 120,
      g = new T.BufferGeometry(),
      a = new Float32Array(n * 3),
      r = rng(6);
    for (let i = 0; i < n; i++) a.set([(r() - 0.5) * 6, r() * h, -2.3 + r() * 4.6], i * 3);
    g.setAttribute('position', new T.BufferAttribute(a, 3));
    W.dust = new T.Points(
      g,
      new T.PointsMaterial({ color: '#fff6e0', size: 0.028, transparent: true, opacity: 0.75, depthWrite: false }),
    );
    W.dust.frustumCulled = false;
    W.dustV = Array.from({ length: n }, () => 0.5 + r() * 0.9);
    W.g.add(W.dust);
  }
  // seawater on the floor at night: 1 a thin layer, 2 above the feet, 3 to a child's knees
  W.wet = null;
  W.flood = {
    set: (n, sec = 0) => {
      if (!n && !W.wet) return null;
      if (!W.wet) {
        const q = (W.wet = new Flood(6.6, 8.5));
        q.o.position.set(0, 0, 1.75);
        q.d.forEach((d) => {
          d.o.visible = false;
        });
        W.g.add(q.o);
      }
      const q = W.wet;
      if (!n) {
        q.set(0);
        return null;
      }
      const y = [0, 0.028, 0.13, 0.27][n],
        was = q.o.visible;
      q.set(2);
      q.yT = y;
      q.u.uFlow.value = 0.35;
      q.u.uRainy.value = 0;
      if (sec) {
        q.y = was ? q.y : 0.004;
        q.k = 2.2 / sec;
      } else q.y = y;
      return y;
    },
  };
  W.shake = 0;
  W.update = (dt, t) => {
    W.wet?.update(dt, t, 0);
    W.doorK = damp(W.doorK, W.doorT, 5, dt);
    W.doorG.rotation.y = -W.doorK * 1.6;
    W.shut = damp(W.shut, W.shutT, 3, dt);
    for (const c of W.curt) {
      const k = lerp(0.3, 1.0, W.shut);
      c.m.scale.x = k;
      c.m.position.x = c.e - c.s * c.hw * k;
    }
    const q = W.shake;
    W.swing = damp(W.swing, q, q > W.swing ? 3 : 0.5, dt);
    W.lamps.forEach((l, i) => {
      l.rotation.z = W.swing * 0.42 * S(t * 3.4 + i);
      l.rotation.x = W.swing * 0.2 * S(t * 2.7 + i * 2);
    });
    W.desks.forEach((d, i) => {
      d.position.x = W.D[i][0] + q * 0.012 * S(t * 47 + i);
      d.rotation.y = q * 0.01 * S(t * 39 + i * 2);
    });
    W.cab.rotation.z = q * 0.016 * S(t * 31);
    W.cab.position.x = 2.6 + q * 0.01 * S(t * 43);
    W.dust.visible = q > 0.2 || W.dustK > 0.02;
    W.dustK = damp(W.dustK ?? 0, q > 0.2 ? 0.75 : 0, 1.2, dt);
    W.dust.material.opacity = W.dustK;
    if (W.dust.visible) {
      const p = W.dust.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - dt * W.dustV[i];
        if (y < 0) y += h;
        p.setY(i, y);
      }
      p.needsUpdate = true;
    }
    for (const k in K) if (K[k].visible) K[k].userData.move(t, k === 'duck' && q ? 3 : 1);
  };
  W.lit = (v) => W.lampM.color.set(v ? '#fffbe6' : '#8d98ab');
  W.boxAt = (p) => {
    W.boxIs = p;
    if (p === 'top') {
      W.box.position.set(2.6, 1.84, zb + 0.28);
      W.box.rotation.set(0, 0.08, 0);
    } else if (p === 'floor') {
      W.box.position.set(2.62, 0, zb + 0.86);
      W.box.rotation.set(0, -0.15, 0);
    } else {
      W.box.position.set(2.5, 0.02, -1.16);
      W.box.rotation.set(0.0, 0.55, 0);
    }
  };
  W.after = (v) => {
    W.books.visible = !v;
    W.fallen.visible = W.cracks.visible = !!v;
    if (v) {
      W.chairs[4].rotation.set(0, 0.5, 1.45);
      W.chairs[4].position.set(2.02, 0.17, -0.62);
    }
  };
  W.reset = () => {
    W.doorT = W.doorK = 0;
    W.shut = W.shutT = 0;
    W.shake = W.swing = 0;
    W.dustK = 0;
    W.lit(true);
    W.boxAt('top');
    W.desks.forEach((d, i) => {
      d.visible = true;
      put(d, W.D[i][0], 0, W.D[i][1]);
    });
    W.chairs.forEach((c, i) => {
      c.visible = true;
      c.rotation.set(0, 0, 0);
      c.position.set(W.D[i][0] + 0.52, 0, W.D[i][1]);
    });
    W.notes.visible = W.bags.visible = true;
    W.after(false);
    W.kids(null);
    W.flood.set(0);
  };
  W.reset();
  return W;
}

// ==================== the field =====================
const tree = (b, x, z, k = 1) => {
  b.tube(
    [
      [x, -0.1, z],
      [x + 0.06, 0.9 * k, z],
      [x - 0.05, 1.9 * k, z],
      [x, 2.6 * k, z],
    ],
    0.2 * k,
    '#7c5a44',
    { k: 9, n: 10 },
  );
  for (let i = 0; i < 15; i++) {
    const a = b.r() * 6.28,
      q = Math.sqrt(b.r()) * 1.5 * k;
    b.leaf(
      x + C(a) * q,
      (3.0 + (b.r() - 0.3) * 1.1) * k,
      z + S(a) * q * 0.8,
      (0.55 + 0.3 * b.r()) * k,
      ['#2f8446', '#3f9a4c', '#57a84c', '#2a7a44'][i % 4],
      { sw: 1.1, d: 2 },
    );
  }
};
export function field(scene) {
  const X = AT.field,
    W = { x: X, r: 16, g: new T.Group(), rainZ: null };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(61);
  grass(b, -26, 26, -5.6, 14, '#8cc162', 130);
  {
    const g = new T.PlaneGeometry(60, 10).rotateX(-PI / 2);
    g.translate(0, -0.02, -10.4);
    b.ground(g, '#a9a4a0', { j: 0 });
  }
  const x0 = -9.4,
    x1 = 4.0,
    mx = (x0 + x1) / 2,
    wd = x1 - x0,
    H = 2.25,
    zf = -7.2,
    zc = -5.9; // two floors with an open corridor
  for (const f of [0, 1]) {
    const y = f * H;
    b.box(mx, y, zf - 1.5, wd, H, 3.0, f ? '#fff0cc' : '#fbe6b4', { flat: true });
    b.box(mx, y, zf - 1.49, wd + 0.02, 0.72, 3.02, '#7fc3a8', { flat: true });
    for (let i = 0; i < 4; i++) {
      const cx = x0 + 1.7 + i * 3.35;
      b.door(cx - 1.1, y + 0.02, zf + 0.02, 0.8, 1.72, '#a65a3c', { f: '#fffaf0' });
      b.window(cx + 0.42, y + 1.34, zf + 0.03, 1.6, 0.9, {
        nx: 4,
        ny: 3,
        c: '#fffaf0',
        day: '#a9d8ea',
        night: '#ffd27a',
        from: 0.45,
      });
    }
  }
  b.box(mx, 0, (zf + zc) / 2, wd, 0.08, zc - zf + 0.1, '#d8ccb6', { flat: true });
  b.box(mx, H - 0.16, (zf + zc) / 2, wd + 0.1, 0.16, zc - zf + 0.2, '#f4ead6', { flat: true });
  b.box(mx, H - 0.24, zc + 0.08, wd + 0.16, 0.32, 0.08, '#2f8f6b', { flat: true });
  b.box(mx, H + 0.66, zc, wd, 0.08, 0.16, '#fffaf0', { flat: true });
  for (let x = x0 + 0.15; x < x1; x += 0.3) b.box(x, H, zc, 0.055, 0.68, 0.055, '#2f8f6b', { flat: true });
  for (let i = 0; i < 5; i++)
    b.box(x0 + (i * wd) / 4, 0, zc + 0.02, 0.24, 2 * H + 0.1, 0.24, '#fffaf0', { flat: true });
  b.box(mx, 2 * H, (zf + zc) / 2 - 0.9, wd + 0.9, 0.14, 4.9, '#f4ead6', { flat: true });
  for (const s of [-1, 1]) {
    const n = 90,
      g = new T.BoxGeometry(wd + 1.1, 0.04, 2.95, n, 1, 1),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + S((p.getX(i) * PI * 2) / 0.24) * 0.022);
    g.computeVertexNormals();
    g.rotateX(s * 0.42);
    g.translate(mx, 2 * H + 0.74, zf - 0.25 + s * 1.33);
    b.add(g, '#c9503f', { lo: 0.9, j: 0.02 });
  }
  for (const [x, c] of [
    [-8.2, '#e8577e'],
    [-6.9, '#ffd44f'],
    [-4.9, '#e8577e'],
    [-3.5, '#f2793a'],
    [2.1, '#ffd44f'],
    [3.2, '#e8577e'],
  ])
    b.pot(x, H + 0.74, zc, 1.1, { fl: c });
  for (const [x, z, r, c] of [
    [-9.0, -5.1, 0.4, '#4d9d4a'],
    [-7.8, -5.2, 0.34, '#63ad4d'],
    [-3.4, -5.2, 0.36, '#57a44a'],
    [-2.3, -5.2, 0.4, '#4d9d4a'],
    [2.6, -5.2, 0.36, '#63ad4d'],
  ]) {
    b.leaf(x, r * 0.8, z, r, c, { d: 2 });
    b.leaf(x + r * 0.8, r * 0.6, z + 0.06, r * 0.7, c, { d: 2 });
  }
  // the wall, the gate and the street behind it
  b.box(5.05, 0, -4.6, 2.2, 1.45, 0.18, '#f4ead6');
  b.box(5.05, 1.45, -4.6, 2.3, 0.1, 0.26, '#2f8f6b');
  b.box(12.6, 0, -4.6, 7.0, 1.45, 0.18, '#f4ead6');
  b.box(12.6, 1.45, -4.6, 7.1, 0.1, 0.26, '#2f8f6b');
  for (const x of [6.25, 9.0]) {
    b.box(x, 0, -4.6, 0.36, 2.6, 0.36, '#fffaf0');
    b.box(x, 2.6, -4.6, 0.46, 0.1, 0.46, '#2f8f6b');
  }
  b.box(7.625, 2.12, -4.6, 2.5, 0.46, 0.16, '#2f8f6b');
  for (const [px, s] of [
    [6.46, -1],
    [8.79, 1],
  ])
    for (let i = 0; i < 7; i++) {
      const a = 1.15;
      b.box(px + s * C(a) * (0.08 + i * 0.17), 0.1, -4.55 - S(a) * (0.08 + i * 0.17), 0.035, 1.62, 0.035, '#2f8f6b', {
        flat: true,
      });
    }
  for (const [px, s] of [
    [6.46, -1],
    [8.79, 1],
  ])
    for (const y of [0.2, 0.95, 1.65]) {
      const g = new T.BoxGeometry(1.16, 0.045, 0.045);
      g.rotateY(s * 1.15 * -1 + (s < 0 ? PI : 0));
      g.translate(px + s * C(1.15) * 0.58, y, -4.55 - S(1.15) * 0.58);
      b.add(g, '#2f8f6b', { flat: true });
    }
  tree(b, -11.6, -3.4, 1.15);
  tree(b, 11.6, -2.6, 1.0);
  tree(b, 15.0, -6.4, 1.2);
  tree(b, -15.2, -6.2, 1.2);
  W.g.add(b.build({}));
  W.hills = hills(-40, 40, -26, { seed: 12 });
  W.g.add(W.hills);
  {
    const s = sign('ELEMENTARY SCHOOL', 4.4, 0.34, '#fffaf0', '#1f6f52', { s: 0.8 });
    s.position.set(-0.2, H - 0.08, zc + 0.17);
    W.g.add(s);
    const q = sign('WELCOME', 1.9, 0.36, '#2f8f6b', '#fffaf0', { s: 0.8 });
    q.position.set(7.625, 2.35, -4.51);
    W.g.add(q);
  }
  // the flag on its pole
  {
    const c = new Block(62);
    c.cyl(-5.2, 0, -3.6, 0.045, 0.03, 5.4, '#eef2f4', { n: 12 });
    c.cyl(-5.2, 0, -3.6, 0.42, 0.36, 0.22, '#d8ccb6', { n: 18 });
    c.ball(-5.2, 5.44, -3.6, 0.065, '#f0cd62');
    W.pole = part(c);
    W.g.add(W.pole);
    const tex = canvasTex(512, 256, (g, w, h) => {
      g.fillStyle = '#0038a8';
      g.fillRect(0, 0, w, h / 2);
      g.fillStyle = '#ce1126';
      g.fillRect(0, h / 2, w, h / 2);
      const t = h * 0.866;
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(t, h / 2);
      g.lineTo(0, h);
      g.closePath();
      g.fill();
      g.fillStyle = '#fcd116';
      const cx = t / 3,
        cy = h / 2;
      g.beginPath();
      g.arc(cx, cy, h * 0.088, 0, 7);
      g.fill();
      for (let i = 0; i < 8; i++) {
        g.save();
        g.translate(cx, cy);
        g.rotate((i * PI) / 4);
        for (const [d, l] of [
          [0, 0.168],
          [-0.03, 0.15],
          [0.03, 0.15],
        ]) {
          g.beginPath();
          g.moveTo(h * (d - 0.011), -h * 0.096);
          g.lineTo(h * d, -h * l);
          g.lineTo(h * (d + 0.011), -h * 0.096);
          g.closePath();
          g.fill();
        }
        g.restore();
      }
      const star = (x, y, r, a) => {
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const q = a + (i * PI) / 5,
            k = i % 2 ? r * 0.4 : r;
          g[i ? 'lineTo' : 'moveTo'](x + C(q) * k, y + S(q) * k);
        }
        g.closePath();
        g.fill();
      };
      star(h * 0.075, h * 0.13, h * 0.04, 0.52);
      star(h * 0.075, h * 0.87, h * 0.04, -0.52);
      star(t * 0.86, cy, h * 0.04, 0);
    });
    const g = new T.PlaneGeometry(1.5, 0.75, 22, 8);
    g.translate(0.75, 0, 0);
    W.flag = new T.Mesh(
      g,
      toon({
        map: tex,
        side: T.DoubleSide,
        rim: 0.3,
        hook: {
          key: 'flag',
          vmain:
            '{ float k = position.x/1.5; transformed.z += k*0.12*sin(position.x*5.2-uTime*4.6); transformed.y += k*0.035*sin(position.x*3.8-uTime*3.9) - k*k*0.05; }\n',
        },
      }),
    );
    W.flag.position.set(-5.15, 4.92, -3.6);
    W.flag.castShadow = true;
    W.g.add(W.flag);
  }
  {
    const c = new Block(12);
    c.pot(0, 0, 0, 1.15, { c: '#c8593f', fl: '#f0559a' });
    W.pot = new T.Group();
    W.pot.add(part(c));
    W.g.add(W.pot);
    const d = new Block(13),
      r = rng(4);
    for (let i = 0; i < 12; i++)
      d.box((r() - 0.5) * 0.62, 0, (r() - 0.5) * 0.5, 0.07 + r() * 0.07, 0.025, 0.06, '#c8593f', {
        ry: r() * 3,
        rz: (r() - 0.5) * 0.6,
        flat: true,
      });
    d.ball(0.02, 0.01, 0, 0.13, '#6b4a34', { s: [1.5, 0.35, 1.2] });
    for (let i = 0; i < 4; i++) d.leaf(-0.16 + i * 0.11, 0.06, 0.08 - i * 0.04, 0.07, '#4f9a4a', { d: 1, sw: 0.1 });
    W.shards = part(d);
    W.g.add(W.shards);
    W.potHome = [-1.4, H + 0.74, zc];
  }
  {
    const c = new Block(63);
    crack(c, x0 + (wd / 4) * 2 + 0.6, 1.95, zf + 0.04, 13, 3, { a: -1.9 });
    crack(c, -1.9, 4.2, zf + 0.04, 11, 8, { a: -1.1 });
    crack(c, x0 + (wd / 4) * 3, 1.6, zc + 0.145, 8, 5, { a: -1.5 });
    crack(c, 1.0, 1.1, zf + 0.04, 9, 21, { a: 0.7 });
    W.cracks = part(c);
    W.g.add(W.cracks);
  }
  // a ramp up to the corridor, for Isay and everyone else
  W.ramp = new T.Group();
  {
    const c = new Block(66),
      s = new T.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.95, 0);
    s.lineTo(0.95, 0.085);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: false });
    g.rotateY(PI / 2);
    g.translate(-2.02, 0, -4.9);
    c.add(g, '#d8ccb6', { flat: true });
    W.ramp.add(part(c));
  }
  W.g.add(W.ramp);
  // the morning after a typhoon: one wide puddle, branches, leaves and a bent sheet of yero
  W.mess = new T.Group();
  {
    const c = new Block(66),
      r = rng(19);
    c.r();
    const bough = (x, z, a, k) => {
      const p = (u, v, y) => [x + (C(a) * u - S(a) * v) * k, y * k, z + (S(a) * u + C(a) * v) * k];
      c.tube([p(-0.9, 0, 0.06), p(-0.3, 0.06, 0.12), p(0.3, -0.05, 0.1), p(0.9, 0.02, 0.2)], 0.045 * k, '#7c5a44', {
        k: 7,
        n: 10,
      });
      c.tube([p(0.1, 0, 0.1), p(0.35, 0.2, 0.22), p(0.5, 0.38, 0.3)], 0.02 * k, '#7c5a44', { k: 6, n: 6 });
      for (const [u, v, y, q] of [
        [0.55, 0.42, 0.3, 0.24],
        [0.95, 0.05, 0.22, 0.26],
        [0.68, -0.22, 0.2, 0.2],
      ]) {
        const [lx, ly, lz] = p(u, v, y);
        c.leaf(lx, ly, lz, q * k, ['#4f9a4a', '#3f8a44', '#6aa84f'][Math.floor(r() * 3)], { d: 2, sw: 0.3 });
      }
    };
    bough(-2.9, -2.6, 0.5, 1);
    bough(3.3, -0.6, 2.4, 0.9);
    bough(-3.6, 1.4, -0.3, 0.8);
    bough(2.6, -4.3, -0.2, 0.75);
    for (let i = 0; i < 70; i++) {
      const x = (r() - 0.5) * 13,
        z = -4.9 + r() * 8;
      c.box(
        x,
        0.012 + r() * 0.01,
        z,
        0.07 + r() * 0.06,
        0.006,
        0.04 + r() * 0.03,
        ['#5f9a3f', '#8aa83c', '#c79a3a', '#4f8a44'][i % 4],
        { ry: r() * 6, flat: true },
      );
    }
    {
      const g = new T.BoxGeometry(1.7, 0.02, 1.0, 60, 1, 1),
        q = g.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const x = q.getX(i);
        q.setY(i, q.getY(i) + S((x * PI * 2) / 0.16) * 0.018 + 0.42 * Math.max(0, x + 0.1) ** 1.6);
      }
      g.computeVertexNormals();
      g.rotateY(0.6);
      g.translate(-4.6, 0.05, -0.6);
      c.add(g, '#9fb0bd', { lo: 0.85, j: 0.02 });
    }
    W.mess.add(part(c));
    const pool = (k, y, col, op) => {
      const s = new T.Shape();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * PI * 2,
          q = k * (1 + 0.1 * S(a * 3 + 0.6) + 0.06 * S(a * 5 + 2));
        s[i ? 'lineTo' : 'moveTo'](C(a) * 2.05 * q, S(a) * 1.12 * q);
      }
      const g = new T.ShapeGeometry(s, 8).rotateX(-PI / 2),
        m = new T.Mesh(g, new T.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, toneMapped: false }));
      m.position.set(0.25, y, -1.35);
      m.renderOrder = 1;
      W.mess.add(m);
    };
    pool(1.07, 0.02, '#8d8466', 1);
    pool(1.0, 0.024, '#86b4c6', 1);
    pool(0.74, 0.028, '#b9dbe6', 0.75);
  }
  W.g.add(W.mess);
  // the covered court
  W.court = new T.Group();
  {
    const c = new Block(64),
      z0 = -3.6,
      z1 = 6.2,
      hw = 6.2,
      hh = 4.1;
    const g = new T.PlaneGeometry(hw * 2, z1 - z0).rotateX(-PI / 2);
    g.translate(0, 0.012, (z0 + z1) / 2);
    c.add(g, '#cdbb98', { flat: true, j: 0 });
    const line = (x, z, w, d, k = '#fffaf0') => {
      const q = new T.PlaneGeometry(w, d).rotateX(-PI / 2);
      q.translate(x, 0.018, z);
      c.add(q, k, { flat: true, j: 0 });
    };
    line(0, z0 + 0.4, 11.6, 0.07);
    line(0, 1.3, 11.6, 0.07);
    for (const x of [-5.8, 5.8]) line(x, 1.3, 0.07, 9.0);
    {
      const q = new T.RingGeometry(1.14, 1.21, 44).rotateX(-PI / 2);
      q.translate(0, 0.019, 1.3);
      c.add(q, '#fffaf0', { flat: true, j: 0 });
      const a = new T.PlaneGeometry(2.6, 2.4).rotateX(-PI / 2);
      a.translate(0, 0.016, z0 + 1.6);
      c.add(a, '#4f9fd0', { flat: true, j: 0 });
    }
    for (const z of [z0, 1.3, z1])
      for (const s of [-1, 1]) {
        c.box(s * hw, 0, z, 0.2, hh, 0.2, '#2f8f6b', { flat: true });
        c.box(s * hw, 0, z, 0.44, 0.3, 0.44, '#d8ccb6', { flat: true });
      }
    for (const z of [z0, -1.15, 1.3, 3.75, z1]) {
      const arc = (k) =>
        Array.from({ length: 11 }, (_, i) => {
          const u = (i / 10) * 2 - 1;
          return [u * hw, hh + 1.05 * (1 - u * u) + k, z];
        });
      c.tube(arc(0.28), 0.045, '#e8eef0', { k: 6, n: 30 });
      c.tube(arc(0), 0.045, '#e8eef0', { k: 6, n: 30 });
      for (let i = 0; i < 10; i++) {
        const u = ((i + 0.5) / 10) * 2 - 1,
          y = hh + 1.05 * (1 - u * u);
        c.box(u * hw, y + 0.02, z, 0.035, 0.26, 0.035, '#e8eef0', { flat: true, rz: i % 2 ? 0.7 : -0.7 });
      }
    }
    {
      const q = new T.PlaneGeometry(hw * 2 + 0.8, z1 - z0 + 1.2, 60, 2).rotateX(-PI / 2),
        p = q.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i) / hw;
        p.setY(i, hh + 0.36 + 1.05 * (1 - u * u) + 0.02 * S(p.getX(i) * 26));
      }
      q.computeVertexNormals();
      q.translate(0, 0, (z0 + z1) / 2);
      const r = new T.Mesh(q, toon({ color: '#6f9cc4', side: T.DoubleSide, rim: 0.2 }));
      W.court.add(r);
    }
    W.court.add(part(c));
    W.courtM = new T.MeshBasicMaterial({ color: '#fff4cf', toneMapped: false });
    for (const z of [-2.4, 0.6, 3.6])
      for (const x of [-3, 0, 3]) {
        const l = new T.Mesh(new T.SphereGeometry(0.17, 16, 8, 0, 7, PI / 2, PI / 2), W.courtM);
        l.position.set(x, 4.35, z);
        W.court.add(l);
      }
  }
  W.g.add(W.court);
  // the evacuation center: tents, mats, water, relief goods
  W.evac = new T.Group();
  {
    const c = new Block(65);
    const tent = (x, z, k, k2, ry) => {
      const n = 1.02;
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2 + PI / 4 + ry,
          p = [];
        for (let j = 0; j <= 8; j++) {
          const u = j / 8;
          p.push([
            x + C(a) * n * Math.cos((u * PI) / 2) ** 0.75,
            1.3 * S((u * PI) / 2),
            z + S(a) * n * Math.cos((u * PI) / 2) ** 0.75,
          ]);
        }
        c.tube(p, 0.022, '#e8eef0', { k: 5, n: 16 });
      }
      const g = new T.SphereGeometry(1, 4, 12, PI / 4 + ry * -1, PI * 2, 0, PI / 2),
        q = g.attributes.position;
      for (let i = 0; i < q.count; i++) {
        const y = q.getY(i),
          r0 = Math.hypot(q.getX(i), q.getZ(i)) || 1e-6,
          r1 = n * 0.985 * Math.pow(Math.max(0, 1 - y * y), 0.375);
        q.setXYZ(i, x + (q.getX(i) / r0) * r1, y * 1.29, z + (q.getZ(i) / r0) * r1);
      }
      g.computeVertexNormals();
      c.add(g, k, { lo: 0.78, j: 0 });
      const d = new T.Shape();
      d.moveTo(-0.34, 0);
      d.lineTo(0.34, 0);
      d.quadraticCurveTo(0.36, 0.7, 0, 0.88);
      d.quadraticCurveTo(-0.36, 0.7, -0.34, 0);
      const e = new T.ShapeGeometry(d, 10);
      e.rotateX(-0.28);
      e.translate(0, 0.02, n * 0.735);
      e.rotateY(ry);
      e.translate(x, 0, z);
      c.add(e, k2, { flat: true });
    };
    tent(-4.4, -2.2, '#2f8fe0', '#1c4f80', 0.15);
    tent(-2.1, -2.5, '#ff8a1f', '#9a4a08', 0.05);
    tent(2.2, -2.5, '#3fbf7a', '#1c6b42', -0.05);
    tent(4.5, -2.1, '#ffc93c', '#9a7208', -0.15);
    tent(-4.9, 0.9, '#e8577e', '#8a2746', 0.5);
    tent(4.9, 1.0, '#2f8fe0', '#1c4f80', -0.5);
    tent(0.05, -2.65, '#8262b0', '#45306a', 0);
    for (let i = 0; i < 11; i++)
      c.box(
        -0.62 + i * 0.124,
        0.014,
        0.25,
        0.12,
        0.014,
        1.15,
        ['#f3e2b4', '#e8577e', '#f3e2b4', '#2a9d8f', '#f3e2b4', '#8262b0'][i % 6],
        { flat: true, j: 0 },
      );
    for (let i = 0; i < 8; i++) c.box(0, 0.018, -0.28 + i * 0.15, 1.36, 0.013, 0.038, '#ffc93c', { flat: true, j: 0 });
    c.box(-0.44, 0.03, -0.18, 0.38, 0.12, 0.26, '#fff6e6', { r: 0.055, ry: 0.2 });
    c.box(0.4, 0.03, -0.2, 0.38, 0.12, 0.26, '#f6b0a0', { r: 0.055, ry: -0.15 });
    for (const [x, y, z, ry] of [
      [1.65, 0, -1.15, 0.2],
      [2.12, 0, -1.02, -0.1],
      [1.86, 0.34, -1.1, 0.5],
    ]) {
      c.box(x, y, z, 0.46, 0.34, 0.36, '#d9a860', { ry });
      c.box(x, y + 0.342, z, 0.46, 0.006, 0.08, '#f3dba8', { ry, flat: true });
    }
    for (const x of [-1.6, -1.28]) {
      c.cyl(x, 0, -1.2, 0.15, 0.15, 0.4, '#8fd0f5', { n: 18 });
      c.cyl(x, 0.4, -1.2, 0.15, 0.05, 0.08, '#8fd0f5', { n: 18 });
      c.cyl(x, 0.48, -1.2, 0.05, 0.05, 0.05, '#2f7fd0', { n: 12 });
    }
    W.evac.add(part(c));
  }
  W.g.add(W.evac);
  // people: a class in the open, parents at the gate, families at the center
  const K = {},
    P = {
      class: [
        [-1.55, -1.1, 0.3, { seed: 3 }],
        [-0.95, -1.45, 0.2, { seed: 4 }],
        [1.35, -1.3, -0.2, { seed: 8 }],
        [1.95, -1.0, -0.3, { seed: 11 }],
        [-2.15, -1.35, 0.4, { seed: 14 }],
        [2.55, -1.45, -0.4, { seed: 17 }],
      ],
      classDown: [
        [-1.55, -1.1, 0.3, { seed: 3, pose: 'duck', mood: 'worried' }],
        [-0.95, -1.45, 0.2, { seed: 4, pose: 'duck', mood: 'worried' }],
        [1.35, -1.3, -0.2, { seed: 8, pose: 'duck', mood: 'worried' }],
        [1.95, -1.0, -0.3, { seed: 11, pose: 'duck', mood: 'worried' }],
        [-2.15, -1.35, 0.4, { seed: 14, pose: 'duck', mood: 'worried' }],
        [2.55, -1.45, -0.4, { seed: 17, pose: 'duck', mood: 'worried' }],
      ],
      small: [
        [-6.6, 0.2, 0.9, { seed: 21, s: 0.82 }],
        [-6.1, -0.25, 0.8, { seed: 22, s: 0.8 }],
        [-7.2, -0.3, 0.9, { seed: 25, s: 0.82 }],
        [-6.8, -0.9, 0.8, { seed: 26, s: 0.8 }],
        [-7.9, 0.1, 1.0, { seed: 12, adult: true, girl: true, top: '#2a9d8f' }],
      ],
      parents: [
        [6.95, -4.0, 0.2, { seed: 31, adult: true, girl: true }],
        [7.55, -5.1, 0.1, { seed: 32, adult: true, girl: false }],
        [8.25, -4.2, -0.3, { seed: 35, adult: true, girl: true }],
        [8.0, -5.8, 0, { seed: 37, adult: true, girl: false }],
        [10.2, -2.6, -0.5, { seed: 38, adult: true, girl: true }],
        [9.85, -2.35, 0.9, { seed: 8 }],
      ],
      families: [
        [-3.1, -1.0, 0.7, { seed: 31, adult: true, girl: true, mood: 'worried' }],
        [-2.7, -0.75, 0.6, { seed: 22, s: 0.85 }],
        [3.2, -0.9, -0.6, { seed: 33, adult: true, girl: false }],
        [3.65, -0.5, -0.9, { seed: 25, s: 0.82 }],
        [-4.0, 0.2, 0.9, { seed: 11, pose: 'sit' }],
        [4.0, 0.6, -0.9, { seed: 17, pose: 'sit' }],
      ],
      court: [
        [-2.9, -1.2, 0.5, { seed: 3 }],
        [-2.3, -1.6, 0.4, { seed: 4 }],
        [-3.5, -0.9, 0.6, { seed: 8 }],
        [-3.2, -2.2, 0.5, { seed: 11 }],
        [2.9, -1.9, -0.5, { seed: 31, adult: true, girl: true }],
        [2.45, -1.6, -0.8, { seed: 14 }],
        [3.9, -1.2, -0.7, { seed: 32, adult: true, girl: false }],
        [3.45, -0.9, -0.9, { seed: 17 }],
      ],
    };
  P.tense = P.class.map(([x, z, r, o]) => [x, z, r, { ...o, mood: 'worried' }]);
  W.people = (...l) => {
    for (const k in K) K[k].visible = l.includes(k);
    for (const k of l)
      if (k && !K[k]) {
        K[k] = crowd(P[k]);
        W.g.add(K[k]);
      }
  };
  W.update = (dt, t) => {
    for (const k in K) if (K[k].visible) K[k].userData.move(t);
  };
  W.reset = () => {
    W.court.visible = W.evac.visible = W.mess.visible = W.ramp.visible = false;
    W.cracks.visible = W.shards.visible = false;
    W.flag.visible = true;
    W.pot.visible = true;
    W.pot.rotation.set(0, 0, 0);
    W.pot.position.set(...W.potHome);
    W.people(null);
    W.rainZ = null;
  };
  W.reset();
  return W;
}
