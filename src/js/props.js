// Things people hold, pack, throw and tie down. Each one is a small group; its origin is where a hand holds it or where it stands.
import { fishG } from './sets-sea.js';
import { sprout } from './sets-slope.js';
import * as T from 'three';
import { toon, U, smooth, lerp, clamp } from './mat.js';
import { Block, rng } from './kit.js';
import { rbox, limb, turned, mergeGeometries } from './geo.js';
import { canvasTex, star5 } from './cast.js';
import { bike, ballM, toyTruck } from './sets.js';
import { rescueTruck, fireTruck } from './cars.js';
import { Jet } from './fire.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos,
  V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const M = (g, c, o = {}) => {
  const m = new T.Mesh(g, typeof c === 'string' ? toon({ color: c, rim: 0.9, ...o }) : c);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
};
const G = (...a) => {
  const g = new T.Group();
  g.add(...a);
  return g;
};
const part = (b) => {
  const g = b.build({});
  g.traverse((o) => {
    o.matrixAutoUpdate = true;
  });
  return g;
};
const glowM = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false });
const flame = () => {
  const g = new T.Group(),
    a = new T.SphereGeometry(0.5, 12, 12);
  const p = a.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y > 0) {
      const k = 1 - smooth(0, 0.5, y) * 0.92;
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
      p.setY(i, y * 1.9);
    }
  }
  const o = new T.Mesh(a, glowM('#ffab2e', 0.92)),
    n = new T.Mesh(a, glowM('#fff4b8'));
  n.scale.setScalar(0.55);
  n.position.y = -0.06;
  g.add(o, n);
  return g;
};

export const PROPS = {
  radio() {
    const b = new Block(1);
    b.box(0, 0, 0, 0.36, 0.22, 0.13, '#e2463a', { r: 0.03, seg: 3 });
    b.box(0, 0.218, 0, 0.22, 0.02, 0.03, '#2d2932', { r: 0.008 });
    for (const s of [-1, 1]) b.box(s * 0.1, 0.19, 0, 0.02, 0.04, 0.03, '#2d2932');
    b.cyl(0.09, 0.158, 0.062, 0.001, 0.0, 0.001, '#fff');
    b.box(0.075, 0.125, 0.064, 0.145, 0.055, 0.012, '#fff0c2', { flat: true });
    for (let i = 0; i < 7; i++) b.box(0.015 + i * 0.02, 0.13, 0.072, 0.003, 0.025, 0.004, '#8a5436', { flat: true });
    b.box(0.092, 0.128, 0.073, 0.005, 0.046, 0.004, '#e4473a', { flat: true });
    for (const x of [0.03, 0.12]) b.cyl(x, 0.065, 0.062, 0.026, 0.024, 0.022, '#ffc93c', { rx: PI / 2, n: 16 });
    b.tube(
      [
        [0.15, 0.22, -0.03],
        [0.21, 0.36, -0.03],
        [0.25, 0.46, -0.03],
      ],
      0.005,
      '#cfd4da',
      { k: 5 },
    );
    b.ball(0.25, 0.465, -0.03, 0.011, '#cfd4da');
    const g = part(b);
    const sp = new T.Group();
    sp.position.set(-0.092, 0.11, 0.066);
    sp.add(
      M(new T.CylinderGeometry(0.074, 0.074, 0.016, 24).rotateX(PI / 2), '#2d2932'),
      M(new T.ConeGeometry(0.055, 0.03, 20, 1, true).rotateX(-PI / 2), '#7d7a86', { side: T.DoubleSide }),
      M(new T.SphereGeometry(0.02, 12, 8), '#c9c4d2'),
    );
    g.add(sp);
    const arcs = [];
    for (let i = 0; i < 3; i++) {
      const a = new T.Mesh(new T.TorusGeometry(0.085 + i * 0.05, 0.0065, 6, 20, PI * 0.5), glowM('#fff3c4', 0.9));
      a.rotation.z = PI * 0.25 - 0.15;
      a.position.set(0.25, 0.465, -0.03);
      a.rotation.z -= PI * 0.25;
      g.add(a);
      arcs.push(a);
    }
    g.userData.tick = (dt, t) => {
      const k = g.userData.on ? 1 : 0;
      sp.scale.setScalar(1 + 0.07 * k * Math.abs(S(t * 23) * S(t * 7)));
      arcs.forEach((a, i) => {
        a.visible = !!k;
        a.material.opacity = 0.9 * clamp(S(t * 5 - i * 0.9));
      });
    };
    return g;
  },
  bag() {
    const c = '#ff7a1a',
      d = '#d95a08',
      g = new T.Group();
    const bd = rbox(0.34, 0.36, 0.2, 0.07, 4);
    bd.translate(0, 0.18, 0);
    g.add(M(bd, c));
    const pk = rbox(0.25, 0.15, 0.07, 0.03, 3);
    pk.translate(0, 0.11, 0.115);
    g.add(M(pk, d));
    const r1 = rbox(0.345, 0.03, 0.205, 0.012);
    r1.translate(0, 0.235, 0);
    const r2 = rbox(0.2, 0.026, 0.075, 0.008);
    r2.translate(0, 0.135, 0.118);
    g.add(M(mergeGeometries([r1, r2]), toon({ color: '#fff3a0', emissive: '#fff3a0', ei: 0.25, rim: 1.5 })));
    const tag = M(rbox(0.085, 0.065, 0.012, 0.006), '#1f9c5c');
    tag.position.set(0, 0.075, 0.155);
    const x1 = M(new T.BoxGeometry(0.014, 0.042, 0.006), '#ffffff'),
      x2 = M(new T.BoxGeometry(0.042, 0.014, 0.006), '#ffffff');
    x1.position.z = x2.position.z = 0.008;
    tag.add(x1, x2);
    g.add(tag);
    for (const s of [-1, 1])
      g.add(
        M(
          new T.TubeGeometry(
            new T.CatmullRomCurve3([
              V(s * 0.08, 0.34, -0.09),
              V(s * 0.13, 0.26, -0.15),
              V(s * 0.13, 0.12, -0.15),
              V(s * 0.1, 0.03, -0.09),
            ]),
            14,
            0.013,
            7,
          ),
          d,
        ),
      );
    const lid = new T.Group();
    lid.position.set(0, 0.335, -0.085);
    const lg = rbox(0.3, 0.055, 0.19, 0.026, 3);
    lg.translate(0, 0.012, 0.085);
    lid.add(M(lg, d));
    const hd = new T.TorusGeometry(0.045, 0.011, 8, 16, PI);
    hd.translate(0, 0.036, 0.02);
    lid.add(M(hd, d));
    g.add(lid);
    const hole = M(new T.BoxGeometry(0.25, 0.01, 0.13), '#4a2a1c');
    hole.position.y = 0.352;
    g.add(hole);
    g.userData.open = 0;
    g.userData.openT = 0;
    g.userData.tick = (dt) => {
      const u = g.userData;
      u.open += (u.openT - u.open) * Math.min(1, dt * 9);
      lid.rotation.x = -1.9 * u.open;
      hole.visible = u.open > 0.1;
    };
    return g;
  },
  flashlight() {
    const g = new T.Group();
    const a = new T.CylinderGeometry(0.019, 0.019, 0.12, 16).rotateX(PI / 2),
      b = new T.CylinderGeometry(0.034, 0.021, 0.05, 18).rotateX(PI / 2);
    b.translate(0, 0, 0.082);
    g.add(M(a, '#ffc93c'), M(b, '#2d4a7c'));
    const sw = M(new T.BoxGeometry(0.014, 0.008, 0.026), '#e4473a');
    sw.position.set(0, 0.021, 0.02);
    g.add(sw);
    const l = new T.Mesh(new T.CircleGeometry(0.03, 18), glowM('#8fa3b0'));
    l.position.z = 0.108;
    g.add(l);
    g.userData.lit = (v) => l.material.color.set(v ? '#fffbe0' : '#8fa3b0');
    return g;
  },
  candle() {
    const g = new T.Group();
    for (const [x, z, h] of [
      [0, 0, 0.13],
      [0.036, 0.012, 0.11],
      [-0.034, 0.016, 0.12],
    ]) {
      const c = M(new T.CylinderGeometry(0.014, 0.015, h, 12), '#fff3df');
      c.position.set(x, h / 2, z);
      g.add(c);
      const w = M(new T.CylinderGeometry(0.002, 0.002, 0.014, 5), '#3b2a24');
      w.position.set(x, h + 0.006, z);
      g.add(w);
    }
    const f = flame();
    f.scale.setScalar(0.03);
    f.position.y = 0.158;
    f.visible = false;
    g.add(f);
    g.userData.f = f;
    g.userData.lit = (v) => (f.visible = v);
    g.userData.tick = (dt, t) => {
      f.scale.set(0.03 + 0.004 * S(t * 13), 0.034 + 0.007 * S(t * 9.3) + 0.004 * S(t * 23), 0.03);
      f.rotation.z = 0.22 * S(t * 4.1) * Math.min(1.5, U.wind.value * 0.4);
    };
    return g;
  },
  water() {
    const g = new T.Group();
    const b = turned(
      [
        [0.0, 0],
        [0.034, 0.003],
        [0.036, 0.02],
        [0.033, 0.07],
        [0.036, 0.11],
        [0.02, 0.145],
        [0.013, 0.152],
        [0.013, 0.168],
      ],
      { seg: 18 },
    );
    g.add(M(b, toon({ color: '#9bdcf5', transparent: true, opacity: 0.8, rim: 2 })));
    const l = M(new T.CylinderGeometry(0.0365, 0.0365, 0.04, 18, 1, true), '#2f7fd0');
    l.position.y = 0.085;
    g.add(l);
    const c = M(new T.CylinderGeometry(0.015, 0.015, 0.018, 14), '#2f7fd0');
    c.position.y = 0.176;
    g.add(c);
    return g;
  },
  console() {
    const g = new T.Group();
    const a = rbox(0.19, 0.085, 0.022, 0.01, 3);
    a.translate(0, 0.043, 0);
    g.add(M(a, '#e4473a'));
    const s = M(new T.PlaneGeometry(0.095, 0.058), glowM('#7fe0c0'));
    s.position.set(0, 0.043, 0.0125);
    g.add(s);
    for (const x of [-0.072, 0.072]) {
      const b = M(new T.SphereGeometry(0.011, 10, 8), '#2d2932');
      b.position.set(x, 0.052, 0.012);
      g.add(b);
    }
    return g;
  },
  firstaid() {
    const g = new T.Group();
    const a = rbox(0.2, 0.13, 0.075, 0.018, 3);
    a.translate(0, 0.066, 0);
    g.add(M(a, '#1f9c5c'));
    const h = new T.TorusGeometry(0.03, 0.008, 8, 16, PI);
    h.translate(0, 0.128, 0);
    g.add(M(h, '#0f6b3e'));
    const x = new T.BoxGeometry(0.02, 0.07, 0.006),
      y = new T.BoxGeometry(0.07, 0.02, 0.006);
    const m = M(mergeGeometries([x, y]), '#ffffff');
    m.position.set(0, 0.064, 0.039);
    g.add(m);
    return g;
  },
  toy() {
    const g = new T.Group(),
      c = '#c98a4c',
      l = '#f3d6a4';
    const s = (x, y, z, r, k, sc = [1, 1, 1]) => {
      const m = M(new T.SphereGeometry(r, 14, 12), k);
      m.position.set(x, y, z);
      m.scale.set(...sc);
      g.add(m);
    };
    s(0, 0.055, 0, 0.052, c, [1, 1.05, 0.9]);
    s(0, 0.055, 0.03, 0.03, l);
    s(0, 0.14, 0, 0.046, c);
    s(0, 0.13, 0.036, 0.019, l);
    s(0, 0.137, 0.054, 0.007, '#2d2932');
    for (const k of [-1, 1]) {
      s(k * 0.034, 0.178, 0, 0.017, c);
      s(k * 0.018, 0.15, 0.04, 0.0055, '#2d2932');
      s(k * 0.054, 0.076, 0.012, 0.019, c, [1, 1.5, 1]);
      s(k * 0.03, 0.016, 0.024, 0.021, c, [1, 0.9, 1.3]);
    }
    const b = M(new T.TorusGeometry(0.03, 0.007, 6, 18).rotateX(PI / 2), '#e4473a');
    b.position.y = 0.1;
    g.add(b);
    return g;
  },
  whistle() {
    const g = new T.Group();
    const a = M(new T.CylinderGeometry(0.03, 0.03, 0.034, 18).rotateX(PI / 2), '#ff8a1f'),
      b = M(rbox(0.066, 0.022, 0.03, 0.006), '#ff8a1f');
    a.position.set(0, 0.03, 0);
    b.position.set(0.044, 0.048, 0);
    const h = M(new T.CylinderGeometry(0.01, 0.01, 0.036, 10).rotateX(PI / 2), '#3b2a24');
    h.position.set(0, 0.03, 0);
    const r = M(new T.TorusGeometry(0.052, 0.0035, 6, 24), '#2f7fd0');
    r.position.set(-0.055, 0.018, 0);
    r.rotation.x = 1.35;
    g.add(a, b, h, r);
    return g;
  },
  powerbank() {
    const g = new T.Group();
    const a = rbox(0.072, 0.135, 0.022, 0.01, 3);
    a.translate(0, 0.068, 0);
    g.add(M(a, '#f4f4f0'));
    for (let i = 0; i < 4; i++) {
      const d = new T.Mesh(new T.CircleGeometry(0.005, 10), glowM('#3fd07a'));
      d.position.set(-0.018 + i * 0.012, 0.112, 0.0118);
      g.add(d);
    }
    const z = star5(0.02, 0.002, 0.4);
    const b = M(z, '#ffb01f');
    b.position.set(0, 0.06, 0.0115);
    g.add(b);
    return g;
  },
  papers() {
    const g = new T.Group();
    for (let i = 0; i < 3; i++) {
      const p = M(new T.BoxGeometry(0.13, 0.165, 0.004), ['#fffdf6', '#ffe9b8', '#fffdf6'][i]);
      p.position.set(0.006 * (i - 1), 0.086 + 0.004 * i, -0.005 + i * 0.005);
      p.rotation.z = 0.05 * (i - 1);
      g.add(p);
    }
    for (let i = 0; i < 4; i++) {
      const l = M(new T.BoxGeometry(0.085, 0.006, 0.002), '#8fa3b0');
      l.position.set(0, 0.125 - i * 0.022, 0.0095);
      g.add(l);
    }
    const b = M(rbox(0.175, 0.21, 0.026, 0.01), toon({ color: '#cfeeff', transparent: true, opacity: 0.38, rim: 2.5 }));
    b.position.y = 0.1;
    g.add(b);
    const z = M(new T.BoxGeometry(0.175, 0.012, 0.028), '#2f7fd0');
    z.position.y = 0.2;
    g.add(z);
    return g;
  },
  medicine() {
    const g = new T.Group();
    const a = M(new T.CylinderGeometry(0.034, 0.034, 0.085, 18), '#ffb35a');
    a.position.y = 0.043;
    const c = M(new T.CylinderGeometry(0.037, 0.037, 0.026, 18), '#ffffff');
    c.position.y = 0.098;
    const l = M(new T.CylinderGeometry(0.0347, 0.0347, 0.046, 18, 1, true), '#ffffff');
    l.position.y = 0.042;
    const x = M(new T.BoxGeometry(0.008, 0.026, 0.004), '#1f9c5c'),
      y = M(new T.BoxGeometry(0.026, 0.008, 0.004), '#1f9c5c');
    x.position.set(0, 0.042, 0.035);
    y.position.copy(x.position);
    g.add(a, c, l, x, y);
    return g;
  },
  clothes() {
    const g = new T.Group();
    ['#2f7fd0', '#ffc93c', '#e8577e'].forEach((c, i) => {
      const p = M(rbox(0.19, 0.036, 0.14, 0.014), c);
      p.position.y = 0.02 + i * 0.036;
      g.add(p);
    });
    const b = M(
      rbox(0.215, 0.125, 0.165, 0.02),
      toon({ color: '#d8f1ff', transparent: true, opacity: 0.34, rim: 2.5 }),
    );
    b.position.y = 0.058;
    g.add(b);
    return g;
  },
  phone() {
    const g = new T.Group();
    const a = rbox(0.072, 0.142, 0.012, 0.005, 3);
    g.add(M(a, '#23262f'));
    const s = new T.Mesh(new T.PlaneGeometry(0.062, 0.126), glowM('#2d3a52'));
    s.position.z = 0.0066;
    g.add(s);
    g.userData.lit = (v, c = '#d8f0ff') => s.material.color.set(v ? c : '#2d3a52');
    return g;
  },
  kite() {
    const g = new T.Group(),
      sh = new T.Shape();
    sh.moveTo(0, 0.34);
    sh.lineTo(0.27, 0.06);
    sh.lineTo(0, -0.4);
    sh.lineTo(-0.27, 0.06);
    sh.closePath();
    const q = new T.ShapeGeometry(sh);
    g.add(M(q, toon({ color: '#e4473a', side: T.DoubleSide, rim: 1 })));
    const tri = (a, c) => {
      const s = new T.Shape();
      s.moveTo(...a[0]);
      s.lineTo(...a[1]);
      s.lineTo(...a[2]);
      s.closePath();
      const m = M(new T.ShapeGeometry(s), toon({ color: c, side: T.DoubleSide, rim: 1 }));
      m.position.z = 0.003;
      g.add(m);
    };
    tri(
      [
        [0, 0.06],
        [0.27, 0.06],
        [0, 0.34],
      ],
      '#ffc93c',
    );
    tri(
      [
        [0, 0.06],
        [-0.27, 0.06],
        [0, -0.4],
      ],
      '#ffc93c',
    );
    const st = M(
      mergeGeometries([
        limb(0.006, 0.006, 0.74, 6).translate(0, -0.4, 0.008),
        limb(0.006, 0.006, 0.54, 6)
          .rotateZ(PI / 2)
          .translate(0.27, 0.06, 0.008),
      ]),
      '#9a5f3a',
    );
    g.add(st);
    const tail = [];
    for (let i = 0; i < 6; i++) {
      const t = M(
        new T.PlaneGeometry(0.1, 0.05),
        toon({ color: ['#2a9d8f', '#ffc93c', '#2f7fd0'][i % 3], side: T.DoubleSide }),
      );
      g.add(t);
      tail.push(t);
    }
    g.userData.tick = (dt, t) =>
      tail.forEach((m, i) => {
        const u = (i + 1) * 0.11;
        m.position.set(
          0.1 * S(t * 4 - i * 0.8) * (i + 1) * 0.22 + U.wind.value * 0.02 * i,
          -0.4 - u,
          0.03 * C(t * 3 - i),
        );
        m.rotation.z = 0.6 * S(t * 5 - i);
      });
    return g;
  },
  string() {
    const g = new T.BufferGeometry().setAttribute(
      'position',
      new T.Float32BufferAttribute(new Float32Array(25 * 3), 3),
    );
    const l = new T.Line(g, new T.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 }));
    l.frustumCulled = false;
    l.userData.span = (a, b, sag = 0.2) => {
      const p = g.attributes.position;
      for (let i = 0; i < 25; i++) {
        const t = i / 24;
        p.setXYZ(i, lerp(a.x, b.x, t), lerp(a.y, b.y, t) - sag * 4 * t * (1 - t), lerp(a.z, b.z, t));
      }
      p.needsUpdate = true;
    };
    return G(l);
  },
  can() {
    const g = new T.Group();
    const a = M(new T.CylinderGeometry(0.055, 0.055, 0.145, 20), '#cfd6dd');
    a.position.y = 0.073;
    const l = M(new T.CylinderGeometry(0.0565, 0.0565, 0.085, 20, 1, true), '#2f7fd0');
    l.position.y = 0.073;
    g.add(a, l);
    return g;
  },
  slip() {
    const g = new T.Group();
    const a = M(rbox(0.085, 0.02, 0.185, 0.01), '#ffc93c');
    a.position.y = 0.012;
    const s = new T.TorusGeometry(0.036, 0.0085, 8, 14, PI);
    s.rotateX(-0.5);
    s.translate(0, 0.02, 0.03);
    g.add(a, M(s, '#e4473a'));
    return g;
  },
  ladder() {
    const b = new Block(1);
    for (const s of [-1, 1]) b.box(s * 0.2, 0, 0, 0.055, 2.75, 0.045, '#d9a860', { r: 0.01 });
    for (let i = 0; i < 9; i++) b.box(0, 0.2 + i * 0.3, 0, 0.4, 0.04, 0.035, '#c08a48');
    return part(b);
  },
  rope() {
    const g = new T.Group();
    for (let i = 0; i < 4; i++) {
      const t = M(new T.TorusGeometry(0.085 + 0.006 * (i % 2), 0.012, 7, 24).rotateX(PI / 2), '#e3c48f');
      t.position.y = 0.014 + i * 0.022;
      g.add(t);
    }
    return g;
  },
  pot() {
    const b = new Block(12);
    b.pot(0, 0, 0, 1.25, { c: '#c8593f', fl: '#ffd44f' });
    return part(b);
  },
  pot2() {
    const b = new Block(14);
    b.pot(0, 0, 0, 1.15, { c: '#4f86b8', fl: '#f0559a' });
    return part(b);
  },
  frond() {
    const b = new Block(3),
      q = (t) => [lerp(-0.85, 0.85, t), 0.1 * S(t * PI) + 0.03, 0.1 * S(t * 2.4)];
    b.tube([0, 0.25, 0.5, 0.75, 1].map(q), 0.02, '#8fae4a', { k: 6 });
    const pos = [];
    for (let i = 1; i < 22; i++) {
      const t = i / 22,
        c = q(t),
        L = 0.46 * S(PI * (0.12 + 0.8 * t));
      for (const s of [-1, 1]) {
        const e = [c[0] + L * 0.5, c[1] - 0.03 + 0.05 * S(i * 2), c[2] + s * L * 0.85],
          m = [(c[0] + e[0]) / 2, c[1] + 0.03, (c[2] + e[2]) / 2];
        for (const v of [
          [c[0] - 0.03, c[1], c[2]],
          [c[0] + 0.03, c[1], c[2]],
          [m[0] + 0.025, m[1], m[2]],
          [c[0] - 0.03, c[1], c[2]],
          [m[0] + 0.025, m[1], m[2]],
          [m[0] - 0.025, m[1], m[2]],
          [m[0] - 0.025, m[1], m[2]],
          [m[0] + 0.025, m[1], m[2]],
          e,
        ])
          pos.push(...v);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    b.sway(g, '#4fa04c', 0.2);
    return part(b);
  },
  // a school pickup card: blank, filled in, or with a cyclone that has eyebrows
  card() {
    const g = new T.Group();
    g.add(M(rbox(0.21, 0.006, 0.15, 0.003), '#fffdf6'));
    const pages = {};
    for (const k of ['blank', 'full', 'fun']) {
      const t = canvasTex(420, 300, (c, w, h) => {
        c.fillStyle = '#fffdf6';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#2f8f6b';
        c.fillRect(0, 0, w, 66);
        c.fillStyle = '#fffdf6';
        c.font = '700 35px "Playpen Sans", sans-serif';
        c.fillText('Who may pick me up', 22, 46);
        c.strokeStyle = '#a9b7c4';
        c.lineWidth = 4;
        for (const y of [138, 204, 270]) {
          c.beginPath();
          c.moveTo(24, y);
          c.lineTo(w - 24, y);
          c.stroke();
        }
        c.lineCap = c.lineJoin = 'round';
        if (k === 'full') {
          c.fillStyle = '#23479a';
          c.font = '700 44px "Playpen Sans", sans-serif';
          c.fillText('Mama', 34, 126);
          c.fillText('Papa', 34, 192);
          c.strokeStyle = '#23479a';
          c.lineWidth = 5;
          for (const y of [112, 178])
            for (let i = 0; i < 9; i++) {
              const x = 190 + i * 22;
              c.beginPath();
              c.arc(x, y, 6 + ((i * 5) % 3), i, i + 4.4);
              c.stroke();
            }
        }
        if (k === 'fun') {
          c.strokeStyle = '#5a54c9';
          c.lineWidth = 13;
          for (const s of [0, PI]) {
            c.beginPath();
            for (let i = 0; i <= 40; i++) {
              const a = s + i * 0.115,
                r = 26 + i * 1.75;
              c[i ? 'lineTo' : 'moveTo'](216 + C(a) * r * 1.25, 184 + S(a) * r);
            }
            c.stroke();
          }
          c.fillStyle = '#fffdf6';
          c.beginPath();
          c.arc(216, 184, 44, 0, 7);
          c.fill();
          c.stroke();
          c.fillStyle = '#231a1b';
          for (const x of [201, 231]) {
            c.beginPath();
            c.arc(x, 182, 6, 0, 7);
            c.fill();
          }
          c.strokeStyle = '#231a1b';
          c.lineWidth = 8;
          for (const s of [-1, 1]) {
            c.beginPath();
            c.moveTo(216 + s * 6, 168);
            c.lineTo(216 + s * 27, 159);
            c.stroke();
          }
          c.lineWidth = 5;
          c.beginPath();
          c.arc(216, 193, 13, 0.3, 2.8);
          c.stroke();
        }
      });
      const m = new T.Mesh(new T.PlaneGeometry(0.204, 0.146).rotateX(-PI / 2), toon({ map: t, rim: 0.1 }));
      m.position.y = 0.0036;
      m.receiveShadow = true;
      m.visible = k === 'blank';
      g.add(m);
      pages[k] = m;
    }
    g.userData.show = (k) => {
      for (const n in pages) pages[n].visible = n === k;
    };
    return g;
  },
  banig() {
    const b = new Block(4);
    for (let i = 0; i < 11; i++)
      b.box(
        -0.62 + i * 0.124,
        0.003,
        0,
        0.12,
        0.012,
        1.15,
        ['#f3e2b4', '#e8577e', '#f3e2b4', '#2a9d8f', '#f3e2b4', '#8262b0'][i % 6],
        { flat: true, j: 0 },
      );
    for (let i = 0; i < 8; i++) b.box(0, 0.007, -0.53 + i * 0.15, 1.36, 0.012, 0.038, '#ffc93c', { flat: true, j: 0 });
    return part(b);
  },
  crackers() {
    const b = new Block(4);
    b.box(0, 0, 0, 0.17, 0.055, 0.1, '#e4473a', { r: 0.012 });
    b.box(0, 0.0555, 0, 0.1, 0.002, 0.06, '#fff3df', { flat: true });
    for (const [x, z, r] of [
      [0.15, 0.05, 0.3],
      [0.17, -0.03, 0.9],
      [-0.15, 0.07, 0.1],
    ])
      b.box(x, 0, z, 0.055, 0.01, 0.055, '#eac27c', { ry: r, r: 0.004 });
    return part(b);
  },
  branch() {
    const b = new Block(9);
    b.tube(
      [
        [-0.95, 0.06, 0],
        [-0.35, 0.13, 0.05],
        [0.25, 0.1, -0.04],
        [0.9, 0.24, 0.02],
      ],
      0.052,
      '#7c5a44',
      { k: 7, n: 12 },
    );
    for (const [x, y, z, u, v, w] of [
      [-0.2, 0.12, 0.04, 0.1, 0.42, 0.34],
      [0.2, 0.1, -0.03, 0.52, 0.3, -0.44],
      [0.5, 0.16, 0, 0.86, 0.48, 0.3],
    ])
      b.tube(
        [
          [x, y, z],
          [(x + u) / 2, (y + v) / 2 + 0.03, (z + w) / 2],
          [u, v, w],
        ],
        0.024,
        '#7c5a44',
        { k: 6, n: 8 },
      );
    for (const [x, y, z, r] of [
      [0.12, 0.44, 0.36, 0.25],
      [0.54, 0.32, -0.46, 0.27],
      [0.9, 0.46, 0.3, 0.27],
      [1.0, 0.26, 0, 0.24],
      [0.66, 0.4, 0.04, 0.22],
    ])
      b.leaf(x, y, z, r, ['#3f9a4c', '#57a84c', '#2f8446'][Math.round(x * 7) % 3], { d: 2, sw: 0.4 });
    return part(b);
  },
  nail() {
    const b = new Block(2);
    b.box(0, 0, 0, 0.3, 0.028, 0.1, '#9a6b48', { ry: 0.2 });
    const g = part(b);
    const n = M(new T.CylinderGeometry(0.006, 0.002, 0.085, 8), '#c9d1d8');
    n.rotation.x = PI;
    n.position.set(0.04, 0.066, 0);
    g.add(n);
    const n2 = n.clone();
    n2.position.set(-0.07, 0.062, 0.01);
    n2.rotation.z = 0.3;
    g.add(n2);
    return g;
  },
  yero() {
    const g = new T.BoxGeometry(1.15, 0.02, 0.8, 46, 1, 1),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++)
      p.setY(i, p.getY(i) + S((p.getX(i) * PI * 2) / 0.15) * 0.018 + 0.1 * (p.getZ(i) * p.getZ(i)));
    g.computeVertexNormals();
    return G(M(g, '#9fb0bd'));
  },
  stick() {
    const b = new Block(2);
    b.tube(
      [
        [0, 0, -0.1],
        [0.012, 0.01, 0.35],
        [-0.01, 0, 0.8],
        [0.015, 0.012, 1.15],
      ],
      0.014,
      '#8a6244',
      { k: 6 },
    );
    return part(b);
  },
  rtruck: () => rescueTruck(),
  ftruck: () => fireTruck(),
  jet() {
    const g = new T.Group(),
      j = new Jet();
    g.add(j.o);
    g.userData.span = (a, b, r) => {
      g.position.set(0, 0, 0);
      j.span(a, b, r);
    };
    return g;
  },
  hose() {
    const g = new T.Group();
    let m = null;
    const mat = toon({ color: '#f3e2b4', rim: 0.8 });
    g.userData.lay = (l) => {
      if (m) {
        g.remove(m);
        m.geometry.dispose();
      }
      g.position.set(0, 0, 0);
      m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l.map((p) => V(...p))), 60, 0.032, 8), mat);
      m.castShadow = true;
      g.add(m);
    };
    return g;
  },
  nozzle() {
    const g = new T.Group();
    const a = new T.CylinderGeometry(0.022, 0.036, 0.24, 16).rotateX(PI / 2);
    a.translate(0, 0, 0.08);
    g.add(M(a, '#c9d1d8'));
    const b = new T.TorusGeometry(0.036, 0.01, 8, 18);
    b.translate(0, 0, -0.04);
    g.add(M(b, '#d8301f'));
    return g;
  },
  cooker() {
    const g = new T.Group();
    const a = turned(
      [
        [0, 0],
        [0.115, 0.004],
        [0.128, 0.03],
        [0.13, 0.12],
        [0.122, 0.15],
      ],
      { seg: 26 },
    );
    g.add(M(a, '#fffaf0'));
    const l = turned(
      [
        [0.124, 0.15],
        [0.118, 0.172],
        [0.07, 0.192],
        [0, 0.196],
      ],
      { seg: 26 },
    );
    g.add(M(l, '#e4473a'));
    const k = M(new T.SphereGeometry(0.018, 12, 10), '#2d2932');
    k.position.y = 0.205;
    g.add(k);
    const s = M(rbox(0.05, 0.034, 0.012, 0.005), '#2d2932');
    s.position.set(0, 0.052, 0.128);
    g.add(s);
    const i = new T.Mesh(new T.CircleGeometry(0.006, 10), glowM('#ff6a3a'));
    i.position.set(0, 0.058, 0.1345);
    g.add(i);
    return g;
  },
  plug() {
    const g = new T.Group();
    g.add(M(rbox(0.05, 0.055, 0.05, 0.01), '#fffaf0'));
    for (const s of [-1, 1]) {
      const p = M(new T.BoxGeometry(0.007, 0.028, 0.012), '#c9d1d8');
      p.position.set(s * 0.012, -0.038, 0);
      g.add(p);
    }
    const t = new T.TubeGeometry(
      new T.CatmullRomCurve3([V(0, 0.02, 0), V(0.01, 0.1, 0.02), V(0.1, 0.12, 0.06), V(0.22, 0.02, 0.1)]),
      18,
      0.0075,
      6,
    );
    g.add(M(t, '#fffaf0'));
    return g;
  },
  spark() {
    const g = new T.Group(),
      s = star5(0.11, 0.002, 0.35),
      a = new T.Mesh(s, glowM('#ffe36b')),
      b = new T.Mesh(s, glowM('#ffffff'));
    b.scale.setScalar(0.55);
    b.position.z = 0.01;
    g.add(a, b);
    g.userData.tick = (dt, t) => {
      const k = 0.6 + 0.9 * Math.abs(S(t * 31) * S(t * 17));
      a.scale.setScalar(k);
      b.scale.setScalar(k * 0.55);
      a.rotation.z = Math.floor(t * 18) * 0.7;
      b.rotation.z = -a.rotation.z;
    };
    return g;
  },
  plan() {
    const g = new T.Group();
    const t = canvasTex(320, 240, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#1b2a4a';
      c.lineWidth = 6;
      c.lineJoin = c.lineCap = 'round';
      c.strokeRect(34, 44, 150, 130);
      c.beginPath();
      c.moveTo(110, 44);
      c.lineTo(110, 112);
      c.moveTo(34, 112);
      c.lineTo(92, 112);
      c.stroke();
      c.fillStyle = '#3fbf7a';
      c.beginPath();
      c.arc(264, 98, 30, 0, 7);
      c.fill();
      c.fillStyle = '#a8693f';
      c.fillRect(258, 124, 12, 40);
      c.strokeStyle = '#e23d28';
      c.lineWidth = 8;
      c.setLineDash([14, 12]);
      c.beginPath();
      c.moveTo(66, 82);
      c.lineTo(140, 92);
      c.lineTo(146, 192);
      c.lineTo(250, 190);
      c.stroke();
      c.setLineDash([]);
      c.beginPath();
      c.moveTo(236, 178);
      c.lineTo(252, 190);
      c.lineTo(236, 202);
      c.stroke();
    });
    const p = M(new T.PlaneGeometry(0.34, 0.255), toon({ map: t, side: T.DoubleSide, rim: 0.2 }));
    g.add(p);
    return g;
  },
  mega() {
    const g = new T.Group();
    const a = new T.CylinderGeometry(0.115, 0.034, 0.24, 24, 1, true).rotateX(PI / 2);
    a.translate(0, 0, 0.16);
    g.add(M(a, toon({ color: '#fffaf0', side: T.DoubleSide, rim: 1 })));
    const r = new T.TorusGeometry(0.115, 0.01, 8, 26);
    r.translate(0, 0, 0.28);
    g.add(M(r, '#e23d28'));
    const b = new T.CylinderGeometry(0.042, 0.042, 0.1, 18).rotateX(PI / 2);
    b.translate(0, 0, -0.005);
    g.add(M(b, '#e23d28'));
    const h = rbox(0.028, 0.11, 0.036, 0.01);
    h.translate(0, -0.075, 0.0);
    g.add(M(h, '#2b3342'));
    return g;
  },
  drawing() {
    const g = new T.Group();
    const t = canvasTex(256, 192, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, w, h);
      c.lineWidth = 7;
      c.lineJoin = c.lineCap = 'round';
      c.strokeStyle = '#e23d28';
      c.fillStyle = '#ff6a55';
      c.beginPath();
      c.rect(128, 66, 66, 62);
      c.fill();
      c.stroke();
      c.strokeStyle = '#1a74c9';
      c.strokeRect(46, 84, 80, 44);
      c.strokeStyle = '#1b2a4a';
      for (const x of [76, 164]) {
        c.beginPath();
        c.arc(x, 138, 15, 0, 7);
        c.stroke();
      }
      c.strokeStyle = '#ffb400';
      c.beginPath();
      c.arc(38, 36, 15, 0, 7);
      c.stroke();
    });
    const p = M(new T.PlaneGeometry(0.24, 0.18), toon({ map: t, side: T.DoubleSide, rim: 0.2 }));
    g.add(p);
    return g;
  },
  drill() {
    const g = new T.Group();
    const b = rbox(0.075, 0.075, 0.17, 0.022, 3);
    g.add(M(b, '#2a9d8f'));
    const h = rbox(0.046, 0.13, 0.058, 0.016, 3);
    h.rotateX(0.22);
    h.translate(0, -0.085, -0.045);
    g.add(M(h, '#23262f'));
    const k = rbox(0.066, 0.045, 0.095, 0.012, 2);
    k.translate(0, -0.16, -0.055);
    g.add(M(k, '#ffc93c'));
    const c = new T.CylinderGeometry(0.018, 0.028, 0.055, 14).rotateX(PI / 2);
    c.translate(0, 0.004, 0.112);
    g.add(M(c, '#5b6470'));
    const t = new T.CylinderGeometry(0.005, 0.006, 0.075, 8).rotateX(PI / 2);
    t.translate(0, 0.004, 0.172);
    const bit = M(t, '#dfe6ea');
    g.add(bit);
    return g;
  },
  strap() {
    const g = new T.Group();
    for (let i = 0; i < 4; i++) {
      const t = new T.TorusGeometry(0.04 + i * 0.011, 0.0058, 6, 26);
      t.scale(1, 1, 4.2);
      g.add(M(t, i % 2 ? '#f5b400' : '#ffc93c'));
    }
    const l = rbox(0.05, 0.3, 0.008, 0.003);
    l.rotateY(PI / 2);
    l.translate(0.072, -0.15, 0);
    g.add(M(l, '#ffc93c'));
    const e = rbox(0.058, 0.034, 0.014, 0.004);
    e.rotateY(PI / 2);
    e.translate(0.072, -0.3, 0);
    g.add(M(e, '#9aa5af'));
    return g;
  },
  slippers() {
    const g = new T.Group();
    for (const s of [-1, 1]) {
      const so = rbox(0.08, 0.022, 0.185, 0.011, 3);
      so.translate(s * 0.052, 0.012, 0);
      g.add(M(so, '#f5f1e6'));
      const st = new T.TorusGeometry(0.036, 0.01, 8, 14, PI);
      st.rotateX(-0.45);
      st.translate(s * 0.052, 0.02, 0.03);
      g.add(M(st, '#36a0e0'));
    }
    const set = [...g.children];
    g.userData.paint = (c, sole) => {
      set[1].material = set[3].material = toon({ color: c, rim: 0.9 });
      set[0].material = set[2].material = toon({ color: sole, rim: 0.9 });
    };
    return g;
  },
  map() {
    // the family's own map: the house, the street, the open lot, and the post that is not a good place
    const g = new T.Group(),
      draw = (star) =>
        canvasTex(640, 448, (c, w, h) => {
          c.fillStyle = '#fffdf6';
          c.fillRect(0, 0, w, h);
          c.lineJoin = c.lineCap = 'round';
          const box = (x, y, a, b, f, s = '#1b2a4a') => {
              c.fillStyle = f;
              c.strokeStyle = s;
              c.lineWidth = 6;
              c.beginPath();
              c.rect(x, y, a, b);
              c.fill();
              c.stroke();
            },
            word = (t, x, y, z = 30, f = '#1b2a4a') => {
              c.fillStyle = f;
              c.font = `700 ${z}px "Playpen Sans", sans-serif`;
              c.textAlign = 'center';
              c.fillText(t, x, y);
            };
          c.fillStyle = '#b9bcc6';
          c.fillRect(0, 186, w, 62);
          c.strokeStyle = '#fffdf6';
          c.lineWidth = 5;
          c.setLineDash([26, 20]);
          c.beginPath();
          c.moveTo(8, 217);
          c.lineTo(w, 217);
          c.stroke();
          c.setLineDash([]);
          const house = (x, y, k, f, r) => {
            box(x - 44 * k, y, 88 * k, 58 * k, f);
            c.fillStyle = r;
            c.beginPath();
            c.moveTo(x - 60 * k, y);
            c.lineTo(x, y - 44 * k);
            c.lineTo(x + 60 * k, y);
            c.closePath();
            c.fill();
            c.stroke();
            box(x - 11 * k, y + 24 * k, 22 * k, 34 * k, '#9a5f3a');
          };
          house(240, 96, 1.15, '#ffd98a', '#8fa1b3');
          house(74, 104, 0.8, '#f3b9a0', '#7f95ab');
          house(566, 104, 0.8, '#bfe0d2', '#c7685a');
          word('Our house', 240, 36, 30);
          c.strokeStyle = '#7c5a44';
          c.lineWidth = 9;
          c.beginPath();
          c.moveTo(404, 176);
          c.lineTo(404, 62);
          c.stroke();
          c.lineWidth = 7;
          c.beginPath();
          c.moveTo(378, 78);
          c.lineTo(430, 78);
          c.stroke();
          c.strokeStyle = '#1b2a4a';
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(0, 60);
          c.quadraticCurveTo(200, 104, 384, 76);
          c.moveTo(424, 76);
          c.quadraticCurveTo(540, 104, w, 60);
          c.stroke();
          c.strokeStyle = '#4f9a4a';
          c.lineWidth = 6;
          c.fillStyle = '#bfe6a0';
          c.beginPath();
          c.rect(212, 276, 398, 148);
          c.fill();
          c.stroke();
          word('Open lot', star ? 330 : 411, 362, 38, '#2c6b34');
          c.fillStyle = '#7c5a44';
          c.fillRect(96, 344, 18, 56);
          c.fillStyle = '#4f9a4a';
          c.beginPath();
          c.arc(105, 320, 46, 0, 7);
          c.fill();
          if (star) {
            c.fillStyle = '#e23d28';
            c.strokeStyle = '#9c2413';
            c.lineWidth = 5;
            c.beginPath();
            for (let i = 0; i < 10; i++) {
              const a = -PI / 2 + (i * PI) / 5,
                r = i % 2 ? 25 : 58;
              c[i ? 'lineTo' : 'moveTo'](516 + C(a) * r, 354 + S(a) * r);
            }
            c.closePath();
            c.fill();
            c.stroke();
          }
        });
    const A = draw(false),
      B = draw(true),
      p = M(new T.PlaneGeometry(0.62, 0.434).rotateX(-PI / 2), toon({ map: A, side: T.DoubleSide, rim: 0.1 }));
    p.position.y = 0.004;
    g.add(p);
    g.userData.star = (v) => {
      p.material.map = v ? B : A;
    };
    return g;
  },
  marker() {
    const g = new T.Group();
    const a = new T.CylinderGeometry(0.011, 0.011, 0.105, 12).rotateX(PI / 2);
    g.add(M(a, '#e23d28'));
    const b = new T.CylinderGeometry(0.004, 0.01, 0.02, 10).rotateX(PI / 2);
    b.translate(0, 0, 0.062);
    g.add(M(b, '#23262f'));
    return g;
  },
  stool() {
    const b = new Block(2);
    b.cyl(0, 0.26, 0, 0.17, 0.17, 0.04, '#c98a4c', { n: 24 });
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2 + PI / 4;
      b.box(C(a) * 0.11, 0, S(a) * 0.11, 0.035, 0.27, 0.035, '#a8693f');
    }
    return part(b);
  },
  clip() {
    const g = new T.Group();
    const b = rbox(0.17, 0.23, 0.01, 0.005);
    g.add(M(b, '#a8693f'));
    const t = canvasTex(170, 230, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        c.fillStyle = '#8fa3b0';
        c.fillRect(40, 34 + i * 26, 70 + 24 * S(i * 2.3), 7);
        c.strokeStyle = '#127a4b';
        c.lineWidth = 5;
        if (i < 5) {
          c.beginPath();
          c.moveTo(16, 36 + i * 26);
          c.lineTo(22, 43 + i * 26);
          c.lineTo(32, 28 + i * 26);
          c.stroke();
        }
      }
    });
    const p = M(new T.PlaneGeometry(0.15, 0.2), toon({ map: t, rim: 0.1 }));
    p.position.set(0, -0.006, 0.0062);
    g.add(p);
    const k = M(rbox(0.07, 0.022, 0.016, 0.005), '#c9d1d8');
    k.position.set(0, 0.104, 0.006);
    g.add(k);
    return g;
  },
  sbag() {
    const g = new T.Group();
    g.add(
      M(
        (() => {
          const b = rbox(0.28, 0.34, 0.16, 0.06, 4);
          b.translate(0, 0.17, 0);
          return b;
        })(),
        '#2f7fd0',
      ),
    );
    const p = rbox(0.2, 0.13, 0.05, 0.02, 3);
    p.translate(0, 0.1, 0.095);
    g.add(M(p, '#1f5fa8'));
    const h = new T.TorusGeometry(0.04, 0.01, 8, 16, PI);
    h.translate(0, 0.335, 0);
    g.add(M(h, '#1f5fa8'));
    return g;
  },
  crayons() {
    const g = new T.Group();
    ['#e4473a', '#2f7fd0', '#ffc93c', '#3fbf7a'].forEach((c, i) => {
      const a = M(new T.CylinderGeometry(0.01, 0.01, 0.085, 8).rotateZ(PI / 2), c);
      a.position.set(0.03 * S(i * 3), 0.01, i * 0.034 - 0.05);
      a.rotation.y = 0.5 * S(i * 5);
      g.add(a);
    });
    return g;
  },
  sore() {
    const g = new T.Group();
    const a = new T.SphereGeometry(0.03, 14, 10);
    a.scale(1.1, 0.42, 1.25);
    g.add(M(a, '#d9604a'));
    for (let i = 0; i < 3; i++) {
      const l = M(new T.CylinderGeometry(0.0022, 0.0022, 0.034, 5).rotateX(PI / 2), '#8f2f22');
      l.position.set(-0.01 + i * 0.01, 0.0125, 0.002 * i);
      l.rotation.y = 0.3;
      g.add(l);
    }
    return g;
  },
  bike: () => bike(),
  truck: () => toyTruck(),
  pail() {
    const g = new T.Group();
    const a = new T.CylinderGeometry(0.125, 0.092, 0.2, 24, 1, true);
    a.translate(0, 0.1, 0);
    g.add(M(a, toon({ color: '#e4473a', side: T.DoubleSide, rim: 0.9 })));
    const f = M(new T.CylinderGeometry(0.094, 0.094, 0.012, 22), '#b8321f');
    f.position.y = 0.008;
    const r = M(new T.TorusGeometry(0.126, 0.008, 7, 26).rotateX(PI / 2), '#ff7f6b');
    r.position.y = 0.2;
    const h = M(new T.TorusGeometry(0.118, 0.006, 6, 20, PI), '#c9d1d8');
    h.position.y = 0.2;
    g.add(f, r, h);
    return g;
  },
  fishy() {
    const g = fishG();
    g.scale.setScalar(1.15);
    return g;
  },
  sapling() {
    return sprout(90);
  },
  boot() {
    const g = new T.Group(),
      m = toon({ color: '#e23d28', rim: 0.9 }),
      a = M(new T.CylinderGeometry(0.062, 0.056, 0.17, 20, 1, true), m);
    a.position.y = 0.125;
    m.side = T.DoubleSide;
    const r = M(new T.TorusGeometry(0.062, 0.009, 8, 20).rotateX(PI / 2), '#fffdf6');
    r.position.y = 0.21;
    const f = new T.SphereGeometry(0.5, 18, 12);
    f.scale(0.13, 0.12, 0.25);
    f.translate(0, 0.045, 0.045);
    const h = M(new T.CircleGeometry(0.058, 18).rotateX(-PI / 2), '#3a2320');
    h.position.y = 0.17;
    g.add(a, r, M(f, m), h);
    g.userData.paint = (c) => m.color.set(c);
    return g;
  },
  // maps with no words: the sea can reach the red part, or the short way goes under the hill
  mapsea() {
    const g = new T.Group();
    const t = canvasTex(520, 380, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, w, h);
      c.save();
      c.beginPath();
      c.rect(12, 12, w - 24, h - 24);
      c.clip();
      c.fillStyle = '#cfe8b8';
      c.fillRect(0, 0, w, h);
      const band = (x, k) => {
        c.fillStyle = k;
        c.beginPath();
        c.moveTo(0, 0);
        for (let y = 0; y <= h; y += 8) c.lineTo(x + 16 * S(y * 0.021) + 7 * S(y * 0.05), y);
        c.lineTo(0, h);
        c.closePath();
        c.fill();
      };
      band(345, '#ffe48a');
      band(268, '#f58a7c');
      band(118, '#8fd0ee');
      c.strokeStyle = '#ffffff';
      c.lineWidth = 5;
      c.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        for (let x = 0; x < 84; x += 4) c.lineTo(12 + x, 50 + i * 70 + 6 * S(x * 0.16));
        c.stroke();
      }
      c.strokeStyle = '#8d8794';
      c.lineWidth = 11;
      c.beginPath();
      c.moveTo(196, h);
      c.bezierCurveTo(204, 250, 210, 240, 300, 208);
      c.bezierCurveTo(370, 184, 410, 150, 450, 96);
      c.stroke();
      const house = (x, y, k, r, s = 1) => {
        c.fillStyle = k;
        c.strokeStyle = '#1b2a4a';
        c.lineWidth = 5;
        c.lineJoin = 'round';
        c.beginPath();
        c.rect(x - 17 * s, y - 12 * s, 34 * s, 27 * s);
        c.fill();
        c.stroke();
        c.fillStyle = r;
        c.beginPath();
        c.moveTo(x - 25 * s, y - 12 * s);
        c.lineTo(x, y - 34 * s);
        c.lineTo(x + 25 * s, y - 12 * s);
        c.closePath();
        c.fill();
        c.stroke();
      };
      house(176, 178, '#bfe3e6', '#dd6b50', 1.15);
      for (const [x, y] of [
        [222, 96],
        [166, 296],
      ])
        house(x, y, '#fff6e0', '#8fa1b3', 0.72);
      c.fillStyle = '#fff6e0';
      c.strokeStyle = '#1b2a4a';
      c.lineWidth = 5;
      c.beginPath();
      c.rect(408, 50, 88, 40);
      c.fill();
      c.stroke();
      c.fillStyle = '#1d8a4e';
      c.fillRect(408, 42, 88, 12);
      c.strokeRect(408, 42, 88, 12);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#8fd0ee';
        c.fillRect(416 + i * 20, 62, 12, 14);
      }
      c.restore();
      c.strokeStyle = '#1b2a4a';
      c.lineWidth = 6;
      c.strokeRect(9, 9, w - 18, h - 18);
    });
    const p = new T.Mesh(
      new T.PlaneGeometry(0.8, 0.585).rotateX(-PI / 2),
      toon({ map: t, rim: 0, side: T.DoubleSide }),
    );
    p.receiveShadow = true;
    g.add(p);
    const ring = M(new T.TorusGeometry(0.062, 0.0075, 7, 30).rotateX(PI / 2), '#e23d28');
    ring.position.set(-0.13, 0.004, -0.028);
    g.add(ring);
    g.userData.ring = (v) => {
      ring.visible = v;
    };
    g.userData.ring(false);
    return g;
  },
  maphill() {
    const g = new T.Group();
    const t = canvasTex(520, 380, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, w, h);
      c.save();
      c.beginPath();
      c.rect(12, 12, w - 24, h - 24);
      c.clip();
      c.fillStyle = '#d8ecc0';
      c.fillRect(0, 0, w, h);
      for (const [k, s] of [
        ['#c9a77a', 1],
        ['#b98e5e', 0.74],
        ['#a67647', 0.46],
      ]) {
        c.fillStyle = k;
        c.beginPath();
        c.ellipse(262, 10, 190 * s, 150 * s, 0, 0, 7);
        c.fill();
      }
      c.fillStyle = '#3f8f4a';
      for (const [x, y] of [
        [170, 40],
        [214, 76],
        [300, 88],
        [350, 44],
        [262, 34],
      ]) {
        c.beginPath();
        c.arc(x, y, 11, 0, 7);
        c.fill();
      }
      c.strokeStyle = '#6fbfe0';
      c.lineWidth = 15;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(90, 172);
      c.bezierCurveTo(200, 196, 330, 196, 440, 150);
      c.stroke();
      c.strokeStyle = '#7a5434';
      c.lineWidth = 6;
      c.setLineDash([11, 12]);
      c.beginPath();
      c.moveTo(96, 200);
      c.bezierCurveTo(200, 222, 330, 220, 432, 178);
      c.stroke();
      c.setLineDash([]);
      c.strokeStyle = '#8d8794';
      c.lineWidth = 17;
      c.beginPath();
      c.moveTo(84, 226);
      c.bezierCurveTo(80, 330, 190, 344, 280, 338);
      c.bezierCurveTo(400, 330, 452, 300, 456, 206);
      c.stroke();
      c.strokeStyle = '#fffdf6';
      c.lineWidth = 3;
      c.setLineDash([12, 12]);
      c.beginPath();
      c.moveTo(84, 226);
      c.bezierCurveTo(80, 330, 190, 344, 280, 338);
      c.bezierCurveTo(400, 330, 452, 300, 456, 206);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#f9e3b4';
      c.strokeStyle = '#1b2a4a';
      c.lineWidth = 5;
      c.lineJoin = 'round';
      c.beginPath();
      c.rect(58, 184, 42, 32);
      c.fill();
      c.stroke();
      c.fillStyle = '#6f9c86';
      c.beginPath();
      c.moveTo(48, 184);
      c.lineTo(79, 156);
      c.lineTo(110, 184);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#fff6e0';
      c.beginPath();
      c.rect(412, 152, 88, 42);
      c.fill();
      c.stroke();
      c.fillStyle = '#1d8a4e';
      c.fillRect(412, 142, 88, 13);
      c.strokeRect(412, 142, 88, 13);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#8fd0ee';
        c.fillRect(420 + i * 20, 165, 12, 14);
      }
      c.restore();
      c.strokeStyle = '#1b2a4a';
      c.lineWidth = 6;
      c.strokeRect(9, 9, w - 18, h - 18);
    });
    const p = new T.Mesh(
      new T.PlaneGeometry(0.8, 0.585).rotateX(-PI / 2),
      toon({ map: t, rim: 0, side: T.DoubleSide }),
    );
    p.receiveShadow = true;
    g.add(p);
    const q = (x, y) => new T.Vector3((x / 520 - 0.5) * 0.8, 0.004, (y / 380 - 0.5) * 0.585),
      cv = new T.CatmullRomCurve3([
        q(84, 226),
        q(92, 290),
        q(150, 330),
        q(280, 338),
        q(390, 318),
        q(444, 262),
        q(456, 206),
      ]);
    const l = new T.TubeGeometry(cv, 60, 0.0085, 6),
      way = M(l, '#1d8a4e');
    way.castShadow = false;
    g.add(way);
    const n = l.index.count;
    g.userData.way = (u) => {
      way.visible = u > 0;
      l.setDrawRange(0, Math.floor((n * u) / 36) * 36);
    };
    g.userData.way(0);
    return g;
  },
  ball() {
    const m = new T.Mesh(new T.SphereGeometry(0.115, 22, 16), ballM());
    m.castShadow = true;
    m.position.y = 0.115;
    return G(m);
  },
  mug() {
    const g = new T.Group();
    const a = M(new T.CylinderGeometry(0.036, 0.032, 0.075, 18), '#fffaf0');
    a.position.y = 0.038;
    const h = M(new T.TorusGeometry(0.022, 0.006, 8, 14), '#fffaf0');
    h.position.set(0.04, 0.038, 0);
    g.add(a, h);
    return g;
  },
};
// the go bag's items, as the stories name them
export const ITEM_PROPS = [
  'flashlight',
  'candle',
  'water',
  'console',
  'firstaid',
  'toy',
  'whistle',
  'powerbank',
  'papers',
  'medicine',
  'clothes',
];
export { flame, glowM, M, G, part };

// a cone of light from the flashlight
export class Beam {
  constructor() {
    const g = new T.CylinderGeometry(0.03, 0.62, 2.6, 28, 1, true);
    g.translate(0, -1.3, 0);
    g.rotateX(-PI / 2);
    const m = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { k: { value: 0 } },
      vertexShader:
        'varying float d; varying vec3 n; varying vec3 v; void main(){ d=position.z/2.6; n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.0); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }',
      fragmentShader:
        'varying float d; varying vec3 n; varying vec3 v; uniform float k; void main(){ float e=pow(abs(dot(n,v)),1.6); gl_FragColor=vec4(vec3(1.0,0.95,0.74)*k*e*0.34*pow(1.0-clamp(d,0.0,1.0),1.4),1.0); }',
    });
    this.o = new T.Mesh(g, m);
    this.o.frustumCulled = false;
    this.o.visible = false;
    this.o.renderOrder = 7;
    this.m = m;
  }
  set(k) {
    this.m.uniforms.k.value = k;
    this.o.visible = k > 0.01;
  }
}
// leaves and scraps carried by the wind across the picture
export class Leaves {
  constructor() {
    const n = (this.n = 64),
      g = new T.PlaneGeometry(0.13, 0.065, 2, 1),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, 0.02 * (1 - Math.abs(p.getX(i)) / 0.065));
    g.computeVertexNormals();
    this.o = new T.InstancedMesh(g, toon({ color: '#ffffff', side: T.DoubleSide, rim: 0.6 }), n);
    this.o.frustumCulled = false;
    const r = rng(4),
      c = new T.Color();
    this.a = Array.from({ length: n }, (_, i) => {
      this.o.setColorAt(i, c.set(['#6fa548', '#9aa544', '#c79a3e', '#4d8a44', '#b5713a'][i % 5]));
      return { x: r() * 12, y: r() * 3.2, z: r() * 7, s: 0.7 + r() * 0.8, r: r() * 6, v: 0.7 + r() * 0.6, w: r() * 6 };
    });
    this.k = this.kT = 0;
    this.q = new T.Object3D();
    this.o.visible = false;
  }
  update(dt, t, f) {
    this.k += (this.kT - this.k) * Math.min(1, dt * 1.2);
    const on = this.k > 0.02;
    this.o.visible = on;
    if (!on) return;
    const q = this.q,
      w = U.wind.value;
    this.a.forEach((a, i) => {
      a.x += dt * a.v * w * 1.9;
      if (a.x > 12) a.x -= 12;
      const y = a.y + 0.5 * S(t * 1.9 * a.v + a.w) + 0.2 * S(t * 4.3 + a.w);
      q.position.set(f.x - 6 + a.x, Math.max(0.05, y), f.z - 3.4 + a.z * 0.9);
      q.rotation.set(a.r + t * 5 * a.v, a.w + t * 3.1, t * 4 * a.v);
      q.scale.setScalar(i / this.n < this.k ? a.s : 0.0001);
      q.updateMatrix();
      this.o.setMatrixAt(i, q.matrix);
    });
    this.o.instanceMatrix.needsUpdate = true;
  }
}
// rings where feet meet water
export class Rings {
  constructor() {
    this.o = new T.Group();
    this.l = [];
    for (let i = 0; i < 14; i++) {
      const m = new T.Mesh(
        new T.RingGeometry(0.8, 1, 30).rotateX(-PI / 2),
        new T.MeshBasicMaterial({ color: '#f2fbff', transparent: true, opacity: 0, depthWrite: false }),
      );
      m.visible = false;
      this.o.add(m);
      this.l.push({ m, t: 9 });
    }
    this.i = 0;
  }
  add(x, y, z, s = 0.34) {
    const r = this.l[this.i++ % this.l.length];
    r.t = 0;
    r.s = s;
    r.m.position.set(x, y, z);
    r.m.visible = true;
  }
  update(dt) {
    for (const r of this.l)
      if (r.m.visible) {
        r.t += dt;
        const u = r.t / 0.9;
        if (u >= 1) {
          r.m.visible = false;
          continue;
        }
        r.m.scale.setScalar(0.06 + r.s * Math.sqrt(u));
        r.m.material.opacity = 0.55 * (1 - u);
      }
  }
}
