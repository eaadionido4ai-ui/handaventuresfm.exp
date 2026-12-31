// The trucks that come to help. Fronts point left; wheels touch y = 0.
import * as T from 'three';
import { toon, U } from './mat.js';
import { Block } from './kit.js';
import { canvasTex } from './cast.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos;
const part = (b) => {
  const g = b.build({});
  g.traverse((o) => {
    o.matrixAutoUpdate = true;
  });
  return g;
};
export const sign = (text, w, h, bg, fg, o = {}) => {
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    toon({
      map: canvasTex(1024, Math.round((1024 * h) / w), (g, W, H) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
        g.fillStyle = fg;
        g.font = `400 ${Math.round(H * (o.s ?? 0.74))}px "Bowlby One", Impact, sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(text, W / 2, H * 0.55, W * 0.94);
      }),
      rim: 0.4,
    }),
  );
  return m;
};
const wheel = (r, w) => {
  const b = new Block(2);
  b.cyl(0, 0, -w / 2, r, r, w, '#23262f', { rx: PI / 2, n: 26 });
  b.cyl(0, 0, w / 2 - 0.004, r * 0.56, r * 0.56, 0.012, '#d7dde4', { rx: PI / 2, n: 20 });
  b.cyl(0, 0, w / 2, r * 0.2, r * 0.2, 0.03, '#8f98a3', { rx: PI / 2, n: 14 });
  for (let i = 0; i < 6; i++)
    b.ball(C((i * PI) / 3) * r * 0.4, S((i * PI) / 3) * r * 0.4, w / 2 + 0.012, r * 0.05, '#8f98a3', { n: 6, m: 5 });
  b.cyl(0, 0, -w / 2 - 0.008, r * 0.56, r * 0.56, 0.012, '#d7dde4', { rx: PI / 2, n: 20 });
  const g = part(b),
    s = new T.Group();
  s.add(g);
  return s;
};
const lampM = (c) => new T.MeshBasicMaterial({ color: c, toneMapped: false });
function rig(g, wheels, beacons, heads) {
  // rolling wheels, turning lights
  const u = g.userData;
  u.roll = 0;
  let px = null;
  u.on = false;
  u.tick = (dt, t) => {
    const x = g.position.x;
    if (px != null && Math.abs(x - px) < 3) for (const w of wheels) w.rotation.z += (x - px) / -w.userData.r;
    px = x;
    beacons.forEach((b, i) => {
      const k = u.on ? Math.max(0, S(t * 9 + i * PI)) : 0.12;
      b.m.material.color.set(b.c).multiplyScalar(0.35 + 1.5 * k);
      b.h.material.opacity = 0.55 * k;
    });
    for (const h of heads) h.material.opacity = U.night.value > 0.4 ? 0.8 : 0;
  };
  return g;
}
const halo = (c, s) => {
  const m = new T.Mesh(
    new T.PlaneGeometry(s, s),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { c: { value: new T.Color(c) }, opacity: { value: 0 } },
      vertexShader:
        'varying vec2 v; void main(){ v=uv*2.0-1.0; vec4 p=modelViewMatrix*vec4(0.0,0.0,0.0,1.0); p.xy+=position.xy; gl_Position=projectionMatrix*p; }',
      fragmentShader:
        'varying vec2 v; uniform vec3 c; uniform float opacity; void main(){ float r=length(v); gl_FragColor=vec4(c*opacity*pow(max(0.0,1.0-r),2.4),1.0); }',
    }),
  );
  Object.defineProperty(m.material, 'opacity', {
    get() {
      return this.uniforms.opacity.value;
    },
    set(x) {
      if (this.uniforms) this.uniforms.opacity.value = x;
    },
  });
  m.renderOrder = 6;
  m.frustumCulled = false;
  return m;
};
const beacon = (g, x, y, z, c, r = 0.07) => {
  const m = new T.Mesh(new T.CylinderGeometry(r * 0.86, r, r * 1.7, 18), lampM(c));
  m.position.set(x, y, z);
  const h = halo(c, 1.5);
  h.position.set(x, y, z + 0.06);
  g.add(m, h);
  return { m, h, c };
};

export function rescueTruck() {
  // an open truck with benches, a rail and a tarp roof
  const b = new Block(21),
    o = '#ff8a1f',
    k = '#3a3f4a',
    w = '#fffaf0';
  b.box(0.05, 0.4, 0, 4.25, 0.15, 1.2, k);
  b.box(-2.16, 0.4, 0, 0.12, 0.2, 1.66, k, { r: 0.03 });
  b.box(-1.52, 0.5, 0, 1.22, 0.74, 1.64, o, { r: 0.07, seg: 3 });
  b.box(-1.42, 1.2, 0, 1.02, 0.66, 1.58, o, { r: 0.09, seg: 3 });
  b.box(-1.53, 0.82, 0, 1.235, 0.1, 1.655, w);
  b.box(-1.925, 1.27, 0, 0.03, 0.46, 1.34, '#a9d8ea', { flat: true });
  for (const s of [-1, 1]) {
    b.box(-1.4, 1.27, s * 0.785, 0.62, 0.42, 0.025, '#a9d8ea', { flat: true });
    b.box(-1.4, 0.62, s * 0.825, 0.66, 0.16, 0.012, '#e67410', { flat: true });
    b.box(-1.16, 0.98, s * 0.835, 0.12, 0.025, 0.02, k);
    b.box(-1.98, 1.22, s * 0.98, 0.05, 0.22, 0.12, k, { r: 0.015 });
    b.box(-1.92, 1.18, s * 0.9, 0.03, 0.03, 0.2, k);
    b.box(0.6, 0.98, s * 0.64, 2.6, 0.06, 0.28, '#b9774a');
    b.box(0.6, 0.7, s * 0.64, 2.5, 0.28, 0.05, '#8a5436');
  }
  b.box(-2.14, 0.74, 0, 0.03, 0.2, 0.86, k);
  for (let i = 0; i < 5; i++) b.box(-2.155, 0.76 + i * 0.036, 0, 0.012, 0.016, 0.8, '#8f98a3', { flat: true });
  b.box(0.62, 0.56, 0, 2.98, 0.12, 1.7, '#6b7280');
  for (const s of [-1, 1]) {
    b.box(0.62, 0.64, s * 0.835, 2.98, 0.36, 0.05, o);
    b.box(0.62, 1.3, s * 0.835, 2.98, 0.05, 0.04, w);
    for (let i = 0; i < 5; i++) b.box(-0.82 + i * 0.72, 0.98, s * 0.835, 0.05, 1.5, 0.045, k);
  }
  b.box(2.09, 0.64, 0, 0.05, 0.36, 1.66, o);
  for (const s of [-1, 1])
    for (const x of [-1.45, 0.72, 1.6]) b.box(x, 0.66, s * 0.74, 0.86, 0.06, 0.3, k, { r: 0.03 });
  const g = part(b);
  {
    const t = new T.CylinderGeometry(1, 1, 3.14, 26, 10, true, 0, PI);
    t.rotateZ(PI / 2);
    const p = t.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = p.getY(i),
        zz = p.getZ(i);
      p.setXYZ(i, p.getX(i), a * 0.34 * (1 - 0.06 * Math.abs(S(p.getX(i) * 4.36))), zz * 0.88);
    }
    t.computeVertexNormals();
    const m = new T.Mesh(t, toon({ color: '#1a74c9', side: T.DoubleSide, rim: 1 }));
    m.position.set(0.62, 2.46, 0);
    m.castShadow = true;
    g.add(m);
    const bx = new T.Box3().setFromObject(m);
    if (bx.max.y < 2.5) m.rotation.x = PI;
  }
  for (const s of [-1, 1]) {
    const t = sign('BARANGAY RESCUE', 2.0, 0.25, '#ff8a1f', '#fffaf0');
    t.position.set(0.62, 0.82, s * 0.868);
    if (s < 0) t.rotation.y = PI;
    g.add(t);
  }
  const W = [];
  for (const [x, z] of [
    [-1.45, 0.74],
    [0.72, 0.74],
    [1.6, 0.74],
    [-1.45, -0.74],
    [0.72, -0.74],
    [1.6, -0.74],
  ]) {
    const q = wheel(0.36, 0.24);
    q.userData.r = 0.36;
    q.position.set(x, 0.36, z);
    if (z < 0) q.children[0].rotation.y = PI;
    g.add(q);
    W.push(q);
  }
  const B = [beacon(g, -1.4, 1.93, 0.42, '#ffb01f'), beacon(g, -1.4, 1.93, -0.42, '#ffb01f')],
    H = [];
  for (const z of [0.58, -0.58]) {
    const l = new T.Mesh(new T.CylinderGeometry(0.105, 0.105, 0.03, 20).rotateZ(PI / 2), lampM('#fff6d8'));
    l.position.set(-2.14, 0.72, z);
    const h = halo('#fff0c0', 2.0);
    h.position.set(-2.24, 0.72, z);
    g.add(l, h);
    H.push(h);
  }
  return rig(g, W, B, H);
}

export function fireTruck() {
  // pumps, hose reel and a ladder on top
  const b = new Block(22),
    r = '#d8301f',
    k = '#2b303a',
    w = '#fffaf0',
    m = '#c9d1d8';
  b.box(0.1, 0.4, 0, 5.1, 0.16, 1.3, k);
  b.box(-2.56, 0.4, 0, 0.14, 0.24, 1.84, m, { r: 0.03 });
  b.box(-1.78, 0.52, 0, 1.5, 0.82, 1.8, r, { r: 0.08, seg: 3 });
  b.box(-1.7, 1.3, 0, 1.3, 0.72, 1.74, r, { r: 0.1, seg: 3 });
  b.box(-2.345, 1.36, 0, 0.03, 0.5, 1.48, '#a9d8ea', { flat: true });
  for (const s of [-1, 1]) {
    for (const x of [-2.02, -1.38]) b.box(x, 1.38, s * 0.865, 0.5, 0.44, 0.025, '#a9d8ea', { flat: true });
    b.box(-2.42, 1.3, s * 1.06, 0.05, 0.24, 0.12, k, { r: 0.015 });
    b.box(-2.36, 1.26, s * 0.98, 0.03, 0.03, 0.2, k);
    b.box(0.05, 0.92, s * 0.905, 5.0, 0.13, 0.014, w, { flat: true });
    b.box(-1.7, 0.62, s * 0.905, 0.55, 0.22, 0.012, '#b32415', { flat: true });
  }
  b.box(-2.53, 0.78, 0, 0.03, 0.24, 1.0, m);
  for (let i = 0; i < 5; i++) b.box(-2.55, 0.8 + i * 0.044, 0, 0.012, 0.02, 0.94, k, { flat: true });
  b.box(0.92, 0.52, 0, 3.44, 1.34, 1.8, r, { r: 0.06, seg: 3 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      b.box(0.1 + i * 0.96, 1.1, s * 0.902, 0.84, 0.62, 0.02, m, { flat: true });
      for (let j = 0; j < 6; j++)
        b.box(0.1 + i * 0.96, 1.14 + j * 0.092, s * 0.914, 0.82, 0.012, 0.008, '#9aa5af', { flat: true });
    }
    b.cyl(-0.62, 0.8, s * 0.9, 0.17, 0.17, 0.04, '#ffc93c', { rx: (PI / 2) * s, n: 22 });
    b.cyl(-0.62, 0.8, s * 0.94, 0.08, 0.08, 0.04, k, { rx: (PI / 2) * s, n: 18 });
  }
  for (const z of [-0.36, 0.36]) b.box(0.7, 2.0, z, 4.0, 0.07, 0.06, w);
  for (let i = 0; i < 12; i++) b.box(-1.12 + i * 0.33, 2.01, 0, 0.045, 0.045, 0.7, w);
  for (const x of [-0.6, 2.2]) b.box(x, 1.86, 0, 0.08, 0.14, 0.8, m);
  for (const s of [-1, 1]) for (const x of [-1.72, 1.62]) b.box(x, 0.72, s * 0.83, 0.98, 0.07, 0.24, k, { r: 0.03 });
  const g = part(b);
  for (const s of [-1, 1]) {
    const t = sign('BUMBERO', 1.45, 0.28, '#d8301f', '#fffaf0');
    t.position.set(0.4, 0.71, s * 0.912);
    if (s < 0) t.rotation.y = PI;
    g.add(t);
  }
  const W = [];
  for (const [x, z] of [
    [-1.72, 0.8],
    [1.62, 0.8],
    [-1.72, -0.8],
    [1.62, -0.8],
  ]) {
    const q = wheel(0.4, 0.26);
    q.userData.r = 0.4;
    q.position.set(x, 0.4, z);
    if (z < 0) q.children[0].rotation.y = PI;
    g.add(q);
    W.push(q);
  }
  const B = [beacon(g, -1.7, 2.1, 0.46, '#ff3b25', 0.085), beacon(g, -1.7, 2.1, -0.46, '#3f8cff', 0.085)],
    H = [];
  for (const z of [0.66, -0.66]) {
    const l = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.03, 20).rotateZ(PI / 2), lampM('#fff6d8'));
    l.position.set(-2.55, 0.72, z);
    const h = halo('#fff0c0', 2.0);
    h.position.set(-2.66, 0.72, z);
    g.add(l, h);
    H.push(h);
  }
  return rig(g, W, B, H);
}
