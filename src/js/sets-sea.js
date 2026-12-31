// The places by the sea: the beach in front of the house, the hill above it, and the stairs of the big school.
import * as T from 'three';
import { toon, U, smooth, lerp, clamp, damp } from './mat.js';
import { Block, rng, skyU } from './kit.js';
import { at } from './geo.js';
import { AT, decal, part, put, palm, hills, grass, gable } from './sets.js';
import { Flood } from './water.js';
import { crowd } from './crowd.js';
const PI = Math.PI,
  S = Math.sin,
  C = Math.cos,
  V = (x, y, z) => new T.Vector3(x, y, z);

// ---- the sea: small waves that run to the shore, foam where the water ends. `front` is the z where it meets the land.
const NOISE = `float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }\n`;
export class Sea {
  constructor(o) {
    // { w, z0, z1, x, nx, nz, k: size of the waves }
    const u = (this.u = {
      uFront: { value: -5 },
      uAmp: { value: 0.03 },
      uStorm: { value: 0 },
      uRidge: { value: 0 },
      uK: { value: o.k ?? 1 },
      uMud: { value: 0 },
      uSkyC: skyU,
    });
    const g = new T.PlaneGeometry(o.w, o.z1 - o.z0, o.nx ?? 120, o.nz ?? 130).rotateX(-PI / 2);
    {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const t = p.getZ(i) / (o.z1 - o.z0) + 0.5;
        p.setZ(i, o.z1 - (o.z1 - o.z0) * Math.pow(1 - t, 1.7));
      }
    } // finer near the shore
    const m = toon({
      color: '#ffffff',
      transparent: true,
      rim: 0,
      hook: {
        key: 'sea',
        uniforms: u,
        vpars:
          'varying vec3 vW; varying float vH; uniform float uFront; uniform float uAmp; uniform float uRidge; uniform float uK;\n',
        vmain: `{ float d0 = uFront - position.z; float off = clamp(d0/(7.0*uK), 0.12, 1.0); float zz = position.z/uK, xx = position.x/uK; float a = sin(zz*1.55 - uTime*1.5 + sin(xx*0.33)*1.3)*0.60 + sin(xx*0.85 + zz*0.6 + uTime*1.1)*0.25 + sin(zz*3.4 - uTime*2.6 + xx*0.7)*0.18; float h = a*uAmp*off; float r = d0/uK - 1.1 - 0.5*sin(xx*0.7+uTime*0.4) - 0.3*sin(xx*1.9); h += uRidge*exp(-r*r*0.9); transformed.y += h; vH = h/max(0.02,uAmp); vW = (modelMatrix*vec4(transformed,1.0)).xyz; vW.z = position.z; vW.x = position.x; }\n`,
        fpars:
          'varying vec3 vW; varying float vH; uniform float uFront; uniform float uStorm; uniform float uRidge; uniform float uK; uniform float uMud; uniform vec3 uSkyC;\n' +
          NOISE,
        fcolor: `vec2 q = vW.xz/uK; float dist = (uFront - vW.z)/uK; float a1 = vn(q*vec2(0.42,1.05)+vec2(uTime*0.10,-uTime*0.42)); float b1 = vn(q*vec2(1.25,3.6)+vec2(-uTime*0.16,-uTime*1.05)+a1*1.6);
      vec3 deep = mix(vec3(0.012,0.180,0.340), vec3(0.105,0.165,0.195), uStorm), shal = mix(vec3(0.090,0.520,0.560), vec3(0.235,0.265,0.245), uStorm); vec3 wc = mix(deep, shal, smoothstep(15.0,0.4,dist)*0.92); float near = max(smoothstep(9.0,0.0,dist), smoothstep(12.0,30.0,uFront)*smoothstep(-16.0,-3.0,vW.z)); wc = mix(wc, vec3(0.330,0.275,0.200), min(0.75, uMud*near*1.9)); wc *= 0.80 + 0.34*a1 + 0.10*vH;
      float cap = smoothstep(0.66,0.84,b1)*smoothstep(0.35,0.75,a1)*(0.22+0.78*uStorm)*(1.0-min(0.8, uMud*2.1*near));
      float e = dist + 0.55*(vn(vec2(q.x*0.75, uTime*0.22))-0.5) + 0.26*sin(uTime*0.85 + q.x*0.42); float f0 = smoothstep(0.0,0.10,e)*(1.0-smoothstep(0.22,0.70+0.8*uStorm+uRidge*1.6,e)); float e2 = e - 1.9 - 0.5*sin(q.x*0.5+uTime*0.3); float f1 = smoothstep(0.0,0.25,e2)*(1.0-smoothstep(0.25,0.85,e2))*smoothstep(0.42,0.62,vn(q*vec2(1.1,3.0)+vec2(0.0,-uTime*0.6)));
      float fm = clamp(f0*(0.70+0.45*vn(q*vec2(3.0,6.0))) + f1*0.75 + cap*0.62, 0.0, 1.0); wc = mix(wc, mix(vec3(0.93,0.98,0.97), vec3(0.80,0.74,0.64), uMud*0.7), fm*0.92); diffuseColor.rgb = wc; diffuseColor.a = smoothstep(0.0,0.08,e)*mix(0.80,1.0,smoothstep(0.2,3.5,dist)+uStorm*0.8);\n`,
        fend: '{ vec3 vd = normalize(vViewPosition); float fr = pow(1.0-clamp(dot(vd,normal),0.0,1.0),4.0); outgoingLight += uSkyC*(0.03 + fr*0.42)*(0.6+0.5*a1); }\n',
      },
    });
    this.o = new T.Mesh(g, m);
    this.o.position.x = o.x ?? 0;
    this.o.receiveShadow = true;
    this.o.renderOrder = 2;
    this.o.frustumCulled = false;
    this.y = this.yT = 0;
    this.f = this.fT = -5;
    this.k = 9;
  }
  // y: how high, f: where it ends on the land, a: how rough, s: 0 blue to 1 storm gray, r: a wall of foam at the front
  set({ y, f, a, s, r, mud }, sec = 0) {
    const u = this.u;
    this.yT = y ?? this.yT;
    this.fT = f ?? this.fT;
    this.aT = a ?? this.aT ?? 0.03;
    this.sT = s ?? this.sT ?? 0;
    this.rT = r ?? this.rT ?? 0;
    this.mT = mud ?? this.mT ?? 0;
    this.k = sec ? 3.2 / sec : 0;
    if (!sec) {
      this.y = this.yT;
      this.f = this.fT;
      u.uAmp.value = this.aT;
      u.uStorm.value = this.sT;
      u.uRidge.value = this.rT;
      u.uMud.value = this.mT;
      this.put();
    }
    return this;
  }
  put() {
    this.o.position.y = this.y;
    this.u.uFront.value = this.f;
  }
  run(to, sec, o = {}) {
    this.g = { a: { y: this.y, f: this.f }, b: { y: to.y ?? this.y, f: to.f ?? this.f }, t: 0, sec, e: o.ease };
    Object.assign(this, {
      yT: this.g.b.y,
      fT: this.g.b.f,
      aT: to.a ?? this.aT,
      sT: to.s ?? this.sT,
      rT: to.r ?? this.rT,
      mT: to.mud ?? this.mT,
      k: 3.2 / sec,
    });
    return this;
  } // moves at an even pace
  update(dt) {
    const u = this.u;
    if (this.g) {
      const g = this.g;
      g.t += dt;
      const t = clamp(g.t / g.sec),
        e = g.e === 'out' ? 1 - (1 - t) * (1 - t) : t * t * (3 - 2 * t);
      this.y = lerp(g.a.y, g.b.y, e);
      this.f = lerp(g.a.f, g.b.f, e);
      if (t >= 1) this.g = null;
    } else if (this.k) {
      this.y = damp(this.y, this.yT, this.k, dt);
      this.f = damp(this.f, this.fT, this.k, dt);
    }
    const k = this.k || 3;
    for (const [n, v] of [
      ['uAmp', this.aT],
      ['uStorm', this.sT],
      ['uRidge', this.rT],
      ['uMud', this.mT],
    ])
      u[n].value = damp(u[n].value, v ?? 0, k, dt);
    this.put();
  }
}

// ---- water thrown up in the air
export class Splash {
  constructor(n = 260) {
    this.n = n;
    this.p = new Float32Array(n * 3).fill(-50);
    this.v = [];
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    {
      const r = rng(5),
        a = new Float32Array(n);
      for (let i = 0; i < n; i++) a[i] = 0.5 + r();
      g.setAttribute('aS', new T.BufferAttribute(a, 1));
    }
    this.o = new T.Points(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { k: { value: 1 } },
        vertexShader:
          'attribute float aS; uniform float k; varying float vA; void main(){ vec4 v=modelViewMatrix*vec4(position,1.0); vA=aS; gl_PointSize=aS*(aS>1.25?190.0:74.0)*k/max(0.4,-v.z); gl_Position=projectionMatrix*v; }',
        fragmentShader:
          'varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float d=length(q); if(d>0.5) discard; gl_FragColor=vec4(mix(vec3(0.72,0.90,0.95),vec3(1.0),smoothstep(0.42,0.0,d)),(vA>1.25?0.42:0.90)*smoothstep(0.5,vA>1.25?0.05:0.28,d)); }',
      }),
    );
    this.o.frustumCulled = false;
    this.o.renderOrder = 4;
    this.o.visible = false;
  }
  burst(x, y, z, o = {}) {
    const w = o.w ?? 2.4,
      h = o.h ?? 4.4,
      f = o.f ?? 1.6;
    this.v = Array.from({ length: this.n }, (_, i) => {
      const a = Math.random();
      this.p.set([x + (Math.random() - 0.5) * w, y + Math.random() * 0.3, z + (Math.random() - 0.5) * 0.3], i * 3);
      return [(Math.random() - 0.5) * 1.7, h * (0.45 + 0.65 * a), f * (0.3 + Math.random()), Math.random() * 0.35];
    });
    this.fl = o.floor ?? 0;
    this.t = 0;
    this.o.visible = true;
  }
  update(dt) {
    if (!this.o.visible) return;
    this.t += dt;
    let on = false;
    for (let i = 0; i < this.n; i++) {
      const v = this.v[i],
        j = i * 3;
      if (this.t < v[3]) {
        on = true;
        continue;
      }
      if (this.p[j + 1] < this.fl - 0.05 && v[1] < 0) {
        this.p[j + 1] = -50;
        continue;
      }
      if (this.p[j + 1] < -40) continue;
      on = true;
      v[1] -= 9.4 * dt;
      this.p[j] += v[0] * dt;
      this.p[j + 1] += v[1] * dt;
      this.p[j + 2] += v[2] * dt;
    }
    this.o.geometry.attributes.position.needsUpdate = true;
    if (!on) this.o.visible = false;
  }
}

// ---- a painted ground with a height and a color for every spot
function land(b, x0, x1, z0, z1, nx, nz, gy, col) {
  const g = new T.PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-PI / 2);
  g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const p = g.attributes.position,
    c = new Float32Array(p.count * 3),
    k = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      y = gy(x, z);
    p.setY(i, y);
    col(k, x, y, z);
    c.set([k.r, k.g, k.b], i * 3);
  }
  g.computeVertexNormals();
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  const q = g.toNonIndexed();
  q.deleteAttribute('uv');
  b.gr.push(q);
}
const mixc = (() => {
  const a = new T.Color(),
    b = new T.Color();
  return (k, c1, c2, t) => k.copy(a.set(c1)).lerp(b.set(c2), clamp(t));
})();

// ---- a bangka: a slim boat with a bamboo float on each side
function bangka(o = {}) {
  const b = new Block(o.seed ?? 21),
    L = 1.65,
    hull = o.c ?? '#2f7fd0';
  const sh = (w, h, y0, k) => {
    const g = new T.BoxGeometry(L * 2, h, w, 26, 1, 2),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / L,
        a = Math.abs(x),
        t = 1 - Math.pow(a, 2.4) * 0.94,
        up = 0.3 * Math.pow(a, 3),
        bot = p.getY(i) < 0;
      p.setZ(i, p.getZ(i) * t * (bot ? 0.55 : 1));
      p.setY(i, y0 + p.getY(i) + up);
    }
    g.computeVertexNormals();
    b.add(g, k, { lo: 0.9 });
  };
  sh(0.44, 0.3, 0.2, hull);
  sh(0.465, 0.05, 0.36, o.c2 ?? '#fffaf0');
  sh(0.33, 0.02, 0.385, '#7a5640');
  for (const x of [-0.75, 0, 0.75]) b.box(x, 0.36, 0, 0.12, 0.03, 0.4, '#c98a4c');
  for (const s of [-1, 1]) {
    b.tube(
      [
        [-1.35, 0.08, s * 0.98],
        [-0.4, 0.04, s * 1.0],
        [0.4, 0.04, s * 1.0],
        [1.35, 0.08, s * 0.98],
      ],
      0.045,
      '#e3c27a',
      { k: 7, n: 16 },
    );
    for (const x of [-0.7, 0.7])
      b.tube(
        [
          [x, 0.42, 0],
          [x, 0.44, s * 0.45],
          [x, 0.24, s * 0.85],
          [x, 0.09, s * 0.99],
        ],
        0.024,
        '#e3c27a',
        { k: 6, n: 12 },
      );
  }
  if (o.mast) {
    b.cyl(0.35, 0.36, 0, 0.022, 0.016, 1.15, '#c98a4c', { n: 8 });
    b.box(0.35, 1.18, 0.001, 0.3, 0.2, 0.01, '#e4473a', { flat: true });
  }
  return part(b);
}

// ---- the blue sign: a wave, somebody running up a hill, and an arrow
export function waveSign(o = {}) {
  const g = new T.Group(),
    b = new Block(31);
  b.cyl(0, 0, 0, 0.032, 0.032, o.h ?? 1.62, '#9aa5af', { n: 10 });
  g.add(part(b));
  const y = (o.h ?? 1.62) + 0.06,
    face = decal(
      0.74,
      0.92,
      370,
      460,
      (c, w, h) => {
        c.fillStyle = '#1557b8';
        c.beginPath();
        c.roundRect(4, 4, w - 8, h - 8, 34);
        c.fill();
        c.lineWidth = 9;
        c.strokeStyle = '#ffffff';
        c.beginPath();
        c.roundRect(15, 15, w - 30, h - 30, 26);
        c.stroke();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(34, 296);
        c.lineTo(w - 34, 296);
        c.lineTo(w - 34, 190);
        c.lineTo(214, 296);
        c.closePath();
        c.fill();
        c.beginPath();
        c.moveTo(36, 262);
        c.bezierCurveTo(36, 170, 78, 104, 142, 108);
        c.bezierCurveTo(176, 112, 188, 144, 168, 158);
        c.bezierCurveTo(160, 138, 132, 142, 128, 172);
        c.bezierCurveTo(124, 208, 152, 240, 186, 262);
        c.closePath();
        c.fill(); // the wave
        c.lineCap = c.lineJoin = 'round';
        c.strokeStyle = '#ffffff';
        c.lineWidth = 17;
        c.beginPath();
        c.arc(268, 82, 17, 0, 7);
        c.fill();
        c.beginPath();
        c.moveTo(258, 116);
        c.lineTo(246, 164);
        c.lineTo(276, 192);
        c.lineTo(268, 226);
        c.moveTo(246, 164);
        c.lineTo(222, 196);
        c.lineTo(196, 200);
        c.stroke();
        c.lineWidth = 13;
        c.beginPath();
        c.moveTo(256, 124);
        c.lineTo(292, 138);
        c.lineTo(308, 118);
        c.moveTo(254, 124);
        c.lineTo(222, 134);
        c.lineTo(214, 160);
        c.stroke(); // somebody running
        c.lineWidth = 24;
        c.beginPath();
        c.moveTo(78, 372);
        c.lineTo(284, 372);
        c.moveTo(232, 326);
        c.lineTo(286, 372);
        c.lineTo(232, 418);
        c.stroke();
      },
      { tr: true },
    );
  face.position.set(0, y - 0.18, 0.036);
  const back = new Block(32);
  back.box(0, y - 0.64, 0.012, 0.76, 0.94, 0.022, '#c9d1d8', { r: 0.03 });
  g.add(part(back), face);
  if (o.flip) face.scale.x = -1;
  return g;
}
const fishG = () => {
  const g = new T.Group(),
    b = new Block(41);
  b.ball(0, 0, 0, 0.075, '#8fb9d6', { s: [1.55, 0.72, 0.42], n: 14 });
  b.ball(0.02, -0.018, 0, 0.066, '#f1f6f8', { s: [1.4, 0.5, 0.42], n: 12 });
  {
    const t = new T.ConeGeometry(0.055, 0.08, 4).rotateZ(-PI / 2);
    t.scale(1, 1, 0.25);
    t.translate(-0.135, 0, 0);
    b.add(t, '#6d9cc0');
    const f = new T.ConeGeometry(0.03, 0.05, 4);
    f.scale(1, 1, 0.25);
    f.translate(-0.01, 0.058, 0);
    b.add(f, '#6d9cc0');
  }
  for (const s of [-1, 1]) b.ball(0.078, 0.012, s * 0.024, 0.01, '#231a1b', { n: 8 });
  g.add(part(b));
  return g;
};
export { fishG };

// ==================== the beach in front of the house =====================
// The house is on the left, the beach and the sea are behind, the road is in front, and the hill is far to the right.
export const beachY = (z) => {
  if (z > -1.2) return 0;
  const d = -1.2 - z;
  return -(0.05 * d + 0.0045 * d * d);
};
const edgeOf = (y) => {
  if (y >= 0) return 60;
  let z = -1.2;
  while (beachY(z) > y && z > -40) z -= 0.05;
  return z;
};
const TIDE = {
  calm: { y: -0.27, a: 0.03, s: 0 },
  out: { y: -2.55, a: 0.03, s: 0.05 },
  grey: { y: -0.22, a: 0.06, s: 0.6 },
  rough: { y: -0.1, a: 0.15, s: 0.92 },
  road: { y: 0.075, a: 0.022, s: 0.95, mud: 0.35 },
  knee: { y: 0.235, a: 0.03, s: 0.95, mud: 0.35 },
  high: { y: 0.42, a: 0.045, s: 1, mud: 0.35 },
};
export function shore(scene) {
  const X = AT.shore,
    W = { x: X, r: 16, g: new T.Group() };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(211);
  land(
    b,
    -34,
    38,
    -44,
    1.35,
    90,
    74,
    (x, z) => beachY(z) + (z < -1.6 ? 0.018 * S(x * 1.7 + z * 0.8) * S(z * 1.3) : 0.006 * S(x * 2.3 + z * 3)),
    (k, x, y, z) => {
      mixc(k, '#f0dcab', '#c9ae78', smooth(-0.2, -0.36, y));
      if (y < -0.36) {
        const r = 0.9 + 0.1 * S(z * 5.2 + 0.6 * S(x * 0.9));
        k.multiplyScalar(lerp(1, r * lerp(1, 0.74, smooth(-0.36, -1.5, y)), 1));
      }
      if (z > 0.75) k.lerp(new T.Color('#b9c07a'), smooth(0.75, 1.3, z) * 0.7);
    },
  );
  {
    const g = new T.PlaneGeometry(74, 3.05, 74, 3).rotateX(-PI / 2);
    g.translate(2, 0.012, 2.8);
    b.ground(g, '#bdb6aa', { j: 0 });
    for (const z of [1.3, 4.32]) {
      const q = new T.BoxGeometry(74, 0.09, 0.12);
      q.translate(2, 0.012, z);
      b.ground(q, '#d9d1c2', { j: 0 });
    }
    for (let x = -30; x < 36; x += 2.6) {
      const q = new T.PlaneGeometry(0.02, 3.0).rotateX(-PI / 2);
      q.translate(x, 0.016, 2.8);
      b.ground(q, '#9f988d');
    }
  }
  grass(b, -34, 38, 4.38, 16, '#86b75c', 130);
  // the family's house by the sea, on a strong base
  const hx = -5.35,
    hz = -1.05;
  b.box(hx, -0.95, hz - 1.55, 4.55, 1.13, 3.35, '#cbbca6');
  gable(b, { x: hx, z: hz, w: 4.2, h: 2.42, d: 3.1, c: '#bfe3e6', c2: '#5fa3b5', rf: '#dd6b50', rh: 1.05 });
  b.box(hx, 0, hz + 0.24, 1.25, 0.13, 0.5, '#d8ccb6');
  b.box(hx, 0.13, hz + 0.015, 0.98, 1.86, 0.06, '#fffaf0');
  b.box(hx, 0.13, hz + 0.03, 0.8, 1.74, 0.06, '#3b2a24', { flat: true });
  for (const s of [-1, 1])
    b.window(hx + s * 1.36, 1.36, hz + 0.04, 0.92, 0.9, {
      nx: 2,
      ny: 2,
      c: '#fffaf0',
      day: '#a9d8ea',
      night: '#ffd27a',
      from: 0.3,
    });
  b.window(hx + 2.13, 1.36, hz - 1.5, 0.92, 0.9, {
    nx: 2,
    ny: 2,
    c: '#fffaf0',
    ry: PI / 2,
    day: '#a9d8ea',
    night: '#ffd27a',
    from: 0.3,
  });
  b.lamp(hx + 0.7, hz + 0.04, 2.12, 0.42);
  for (const [x, c, f] of [
    [hx - 1.36, '#c8593f', '#ffd44f'],
    [hx + 1.36, '#4f86b8', '#f0559a'],
  ])
    b.pot(x, 0, hz + 0.24, 1.25, { c, fl: f });
  // other houses along the shore
  for (const [x, z, w, c, c2, rf] of [
    [-12.6, -1.5, 4.0, '#f7deac', '#d7a15e', '#8fa1b3'],
    [-18.6, -1.8, 4.2, '#f3b9a0', '#c9745c', '#7f95ab'],
  ]) {
    b.box(x, -0.95, z - 1.5, w + 0.3, 1.0, 3.2, '#cbbca6');
    gable(b, { x, z, w, h: 2.25, d: 3.0, c, c2, rf, rh: 0.95 });
    b.door(x, 0.05, z + 0.02, 0.78, 1.66, '#5f7f9c');
    for (const s of [-1, 1]) b.window(x + s * 1.25, 1.3, z + 0.04, 0.8, 0.8, { nx: 2, ny: 2, c: '#fffaf0', from: 0.5 });
  }
  for (const [x, z, r, c] of [
    [-7.9, -1.0, 0.42, '#4d9d4a'],
    [-8.4, -1.3, 0.36, '#63ad4d'],
    [-10.0, -1.4, 0.44, '#57a44a'],
    [7.0, -0.4, 0.46, '#57a44a'],
    [7.7, -0.2, 0.4, '#4d9d4a'],
  ]) {
    b.leaf(x, r * 0.8 + beachY(z), z, r, c, { d: 3 });
    b.leaf(x + r * 0.7, r * 0.6 + beachY(z), z + 0.1, r * 0.72, c, { d: 2 });
  }
  // the green hill to the right, with the path up
  {
    const n = 44,
      g = new T.SphereGeometry(1, 48, 22, 0, PI * 2, 0, PI / 2),
      p = g.attributes.position,
      c = new Float32Array(p.count * 3),
      k = new T.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        q = 1 + 0.05 * S(x * 9 + z * 5) + 0.04 * S(z * 13);
      p.setXYZ(i, x * 11 * q, y * 7.4 * (0.94 + 0.06 * S(x * 7)), z * 10 * q);
      mixc(k, '#6fab55', '#9ccb6a', y + 0.14 * S(x * 21 + z * 17));
      if (y < 0.1) k.lerp(new T.Color('#c9a878'), 0.8);
      c.set([k.r, k.g, k.b], i * 3);
    }
    g.computeVertexNormals();
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    g.deleteAttribute('uv');
    W.hill = new T.Mesh(g, toon({ vc: true, rim: 0.4 }));
    put(W.hill, 19.5, -0.7, -8.5);
    W.g.add(W.hill);
    const r = rng(9);
    for (let i = 0; i < n; i++) {
      const a = r() * PI * 2,
        e = 0.18 + r() * 1.25,
        x = C(a) * C(e) * 11,
        y = S(e) * 7.4,
        z = S(a) * C(e) * 10;
      if (z < -3) continue;
      b.leaf(19.5 + x, y - 0.55, -8.5 + z, 0.42 + r() * 0.45, ['#3f8f4a', '#57a44a', '#2f8446', '#6fb04c'][i % 4], {
        d: 2,
        sw: 0.7,
      });
    }
    {
      const P = [[8.3, 0.004, 1.05]],
        q = (a, e) => {
          const X0 = C(a) * C(e),
            Y0 = S(e),
            Z0 = S(a) * C(e),
            k = 1 + 0.05 * S(X0 * 9 + Z0 * 5) + 0.04 * S(Z0 * 13);
          return [19.5 + X0 * 11 * k, -0.7 + Y0 * 7.4 * (0.94 + 0.06 * S(X0 * 7)) + 0.03, -8.5 + Z0 * 10 * k + 0.03];
        };
      for (let i = 0; i <= 26; i++) {
        const u = i / 26;
        P.push(q(2.42 - 1.05 * u + 0.2 * S(u * 9), 0.12 + 1.02 * u));
      }
      const cv = new T.CatmullRomCurve3(P.map((v) => V(...v))),
        n = 90,
        pos = [],
        ix = [];
      for (let i = 0; i <= n; i++) {
        const c = cv.getPoint(i / n),
          d = cv.getTangent(i / n),
          o = V(c.x - 19.5, (c.y + 0.7) * 1.9, c.z + 8.5).normalize(),
          s = d.cross(o).normalize().multiplyScalar(0.42),
          l = c.y < 0.3 ? 0.02 : 0.1;
        for (const k of [-1, 0, 1])
          pos.push(
            c.x + s.x * k + o.x * (l + (k ? 0 : 0.05)),
            c.y + s.y * k + o.y * (l + (k ? 0 : 0.05)),
            c.z + s.z * k + o.z * (l + (k ? 0 : 0.05)),
          );
        if (i < n)
          for (const k of [0, 1]) {
            const j = i * 3 + k;
            ix.push(j, j + 1, j + 3, j + 1, j + 4, j + 3, j, j + 3, j + 1, j + 1, j + 3, j + 4);
          }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setIndex(ix);
      g.computeVertexNormals();
      {
        const N = g.attributes.normal;
        for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, 1, 0.3);
      }
      b.gr.push(b.col(g, '#ead7a8', { flat: true, j: 0 }));
    }
  }
  W.g.add(b.build({}));
  W.far = hills(-60, 6, -58, { seed: 5 });
  W.far.position.set(-16, -0.4, -8);
  W.far.scale.set(1, 0.8, 1);
  W.g.add(W.far);
  for (const [h, l, x, z, s] of [
    [4.4, 0.5, -2.35, -1.35, 4],
    [5.0, 0.7, 5.35, -1.15, 9],
    [4.2, -0.4, 6.5, -2.2, 2],
    [4.8, 0.5, -9.2, -2.4, 6],
    [4.5, 0.6, -15.4, -2.2, 12],
  ])
    W.g.add(put(palm(h, l, { seed: s, n: 10 }), x, beachY(z), z));
  W.sign = waveSign();
  put(W.sign, 2.55, 0, -0.3, -0.14);
  W.g.add(W.sign);
  // the door swings, as at the other house
  W.door = new T.Group();
  put(W.door, hx - 0.39, 0.13, hz + 0.075);
  {
    const d = new Block(3);
    d.box(0.39, 0, 0, 0.78, 1.73, 0.05, '#e8a24a');
    for (const k of [0.24, 0.68]) d.box(0.39, 1.73 * k - 0.24, 0.028, 0.54, 0.5, 0.02, '#c98232', { flat: true });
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
  W.step = (x, z) => (z < hz + 0.5 && Math.abs(x - hx) < 0.68 ? 0.13 : z < -1.2 ? beachY(z) : 0);
  // boats
  W.boat = bangka({ c: '#2f7fd0', seed: 22, mast: true });
  W.boat2 = bangka({ c: '#e4473a', c2: '#ffd44f', seed: 23 });
  W.boat3 = bangka({ c: '#2a9d8f', c2: '#fffaf0', seed: 24 });
  W.g.add(W.boat, W.boat2, W.boat3);
  W.boats = (k) => {
    const P = {
      beach: [
        [4.0, -3.3, 0.35],
        [-0.2, -4.5, 2.9],
        [8.6, -3.7, 0.2],
      ],
      up: [
        [4.35, 0.22, 0.1],
        [7.6, 0.3, 0.05],
        [10.8, 0.2, 0.0],
      ],
      mess: [
        [-0.9, -0.55, 0.9],
        [4.6, -2.9, 2.4],
        [9.5, 0.5, 0.4],
      ],
    }[k];
    [W.boat, W.boat2, W.boat3].forEach((m, i) => {
      const [x, z, r] = P[i];
      put(m, x, beachY(z), z, r);
      m.rotation.x = 0;
      m.rotation.z = 0;
    });
    if (k === 'mess') {
      W.boat.rotation.x = 0.34;
      W.boat.position.y = 0.05;
    }
  };
  // the seawall, only in the typhoon
  W.wall = new T.Group();
  {
    const c = new Block(51);
    for (let i = 0; i < 9; i++) {
      const x = -1.6 + i * 2.05;
      c.box(x + 1.0, -0.6, -2.55, 2.0, 1.16, 0.46, i % 2 ? '#b8b2a8' : '#c1bbb0', { lo: 0.8 });
      c.box(x + 1.0, 0.56, -2.55, 2.04, 0.1, 0.58, '#d2ccc0');
    }
    c.box(-2.6, -0.6, -2.55, 2.1, 1.16, 0.46, '#b8b2a8', { lo: 0.8 });
    c.box(-2.6, 0.56, -2.55, 2.14, 0.1, 0.58, '#d2ccc0');
    W.wall.add(part(c));
  }
  W.g.add(W.wall);
  // a wave that stands up behind the wall and falls over it
  {
    const n = 40,
      m = 12,
      g = new T.PlaneGeometry(1, 1, n, m),
      p = g.attributes.position;
    W.curlG = g;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + 0.5, p.getY(i) + 0.5, 0);
    W.curlB = p.array.slice();
    W.curl = new T.Mesh(
      g,
      new T.ShaderMaterial({
        side: T.DoubleSide,
        transparent: true,
        uniforms: { uTime: U.time, uNight: U.night },
        vertexShader:
          'varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
        fragmentShader:
          'varying vec2 vU; varying vec3 vP; uniform float uTime; uniform float uNight;\n' +
          NOISE +
          `void main(){ float n=vn(vec2(vP.x*2.4,vU.y*5.0-uTime*3.2)), k=vn(vec2(vP.x*6.5,vU.y*13.0-uTime*6.0)); vec3 c=mix(vec3(0.045,0.105,0.135),vec3(0.18,0.37,0.39),smoothstep(0.1,0.85,vU.y+0.25*(n-0.5))); c=mix(c,vec3(0.42,0.62,0.62),smoothstep(0.62,0.72,n)*0.55); float fo=smoothstep(0.60,0.84,vU.y+0.40*(k-0.5)+0.24*(n-0.5)); c=mix(c,vec3(0.90,0.95,0.95),fo); c*=mix(1.0,0.55,uNight); float e=smoothstep(0.0,0.10,vU.x)*smoothstep(1.0,0.90,vU.x); float a=mix(1.0,smoothstep(0.30,0.62,k+0.55*(1.0-vU.y)*3.0),smoothstep(0.80,1.0,vU.y)); gl_FragColor=vec4(c,a*e);
#include <colorspace_fragment>
}`,
      }),
    );
    g.setAttribute('aF', new T.BufferAttribute(new Float32Array(p.count), 1));
    W.curl.frustumCulled = false;
    W.curl.castShadow = true;
    W.curl.visible = false;
    W.g.add(W.curl);
  }
  W.surge = (u, x = 1.2, w = 5.6, h = 2.7) => {
    const p = W.curlG.attributes.position,
      B = W.curlB,
      k = Math.pow(S(clamp(u) * PI), 0.75),
      lean = smooth(0.2, 0.8, u);
    W.curl.visible = u > 0 && u < 1;
    for (let i = 0; i < p.count; i++) {
      const a = B[i * 3],
        v = B[i * 3 + 1],
        e = S(clamp(a) * PI),
        top = h * k * Math.pow(e, 0.55) * (0.95 + 0.05 * S(a * 8 + 1)),
        bend = Math.min(2.5, v * (1.15 + 1.55 * lean));
      p.setXYZ(
        i,
        x + (a - 0.5) * w,
        -0.35 + top * (0.62 * v + 0.42 * S(bend)),
        -3.55 + 0.3 * v + top * 0.4 * (1 - C(bend)) * (0.35 + 0.65 * lean),
      );
    }
    p.needsUpdate = true;
    W.curlG.computeVertexNormals();
  };
  W.splash = new Splash(300);
  W.g.add(W.splash.o);
  // things for some of the scenes: a sandcastle, fish on the sand, what the water leaves behind, the well
  W.castle = new T.Group();
  {
    const c = new Block(61),
      s = '#e2c68b';
    for (const [x, z, r, h] of [
      [0, 0, 0.15, 0.26],
      [-0.22, 0.1, 0.09, 0.19],
      [0.22, 0.1, 0.09, 0.19],
      [-0.14, -0.18, 0.085, 0.17],
      [0.16, -0.17, 0.085, 0.17],
    ]) {
      c.cyl(x, 0, z, r, r * 0.86, h, s, { n: 16, lo: 0.86 });
      for (let i = 0; i < 5; i++)
        c.box(x + C(i * 1.26) * r * 0.68, h, z + S(i * 1.26) * r * 0.68, 0.034, 0.034, 0.034, s, { ry: i });
    }
    c.box(0, 0, 0.12, 0.44, 0.11, 0.05, s);
    c.cyl(0, 0.26, 0, 0.006, 0.006, 0.18, '#8a6244', { n: 5 });
    c.box(0.055, 0.37, 0, 0.11, 0.065, 0.004, '#e4473a', { flat: true });
    W.castle.add(part(c));
  }
  put(W.castle, -0.05, beachY(-2.0), -1.95);
  W.g.add(W.castle);
  W.fish = Array.from({ length: 11 }, (_, i) => {
    const f = fishG(),
      r = rng(i + 3),
      x = -3.4 + i * 0.8 + r() * 0.5,
      z = -5.2 - r() * 4.4;
    f.userData = { x, z, a: r() * 6, v: 2.2 + r() * 2, y: beachY(z) };
    f.scale.setScalar(1.25);
    W.g.add(f);
    return f;
  });
  W.wreck = new T.Group();
  {
    const c = new Block(71),
      r = c.r;
    for (let i = 0; i < 30; i++) {
      const x = -4 + r() * 15,
        z = -5.2 + r() * 5.0,
        a = r() * 3;
      c.box(
        x,
        beachY(z) + 0.01,
        z,
        0.5 + r() * 0.7,
        0.035,
        0.1 + r() * 0.05,
        ['#a77a52', '#8a5f42', '#c09a6b', '#7c6a5c'][i % 4],
        { ry: a, rz: 0.1 * (r() - 0.5) },
      );
    }
    for (let i = 0; i < 26; i++) {
      const x = -3 + r() * 13,
        z = -5 + r() * 4.6,
        q = new T.CylinderGeometry(0.05 + r() * 0.05, 0.05, 0.012, 3);
      q.rotateY(r() * 6);
      q.translate(x, beachY(z) + 0.014, z);
      c.add(q, i % 2 ? '#9fd4ec' : '#dff1f8', { flat: true });
    }
    c.tube(
      [
        [-2.6, 0.02, -0.4],
        [-1.4, 0.03, -1.3],
        [0.2, 0.02, -1.0],
        [1.2, -0.02, -1.9],
        [2.8, -0.1, -2.6],
      ],
      0.016,
      '#2a2430',
      { k: 5, n: 40, flat: true },
    );
    for (const [x, z] of [
      [1.7, -3.0],
      [6.6, -2.0],
    ]) {
      c.box(x, beachY(z), z, 1.25, 0.05, 0.85, '#9aa5af', { ry: x, rx: 0.22 });
    }
    W.wreck.add(part(c));
  }
  W.g.add(W.wreck);
  W.weed = new T.Group();
  {
    const c = new Block(72),
      r = c.r;
    for (let i = 0; i < 46; i++) {
      const x = -8 + r() * 17,
        z = -1.4 + r() * 5.2,
        n = 3 + Math.floor(r() * 3);
      for (let j = 0; j < n; j++) {
        const a = r() * 6.28,
          l = 0.16 + r() * 0.24;
        c.tube(
          [
            [x, 0.02, z],
            [x + C(a) * l * 0.5, 0.045, z + S(a) * l * 0.5],
            [x + C(a + 0.5) * l, 0.018, z + S(a + 0.5) * l],
          ],
          0.011,
          ['#4f7a3a', '#6b6a2f', '#3f6a44'][i % 3],
          { k: 4, n: 5, flat: true },
        );
      }
    }
    for (const [x, z, w] of [
      [-2.2, 0.6, 1.5],
      [1.2, 1.9, 1.9],
      [4.0, 1.0, 1.6],
      [-5.6, 0.4, 1.4],
    ]) {
      const q = new T.SphereGeometry(1, 20, 8, 0, 6.3, 0, PI / 2);
      q.scale(w, 0.1, w * 0.55);
      q.translate(x, 0, z);
      c.add(q, '#e6d09a', { lo: 0.96 });
    }
    for (let i = 0; i < 9; i++)
      c.box(-6 + r() * 14, 0.01, -0.9 + r() * 4.2, 0.4 + r() * 0.5, 0.03, 0.09, i % 2 ? '#a77a52' : '#8a5f42', {
        ry: r() * 3,
      });
    W.weed.add(part(c));
  }
  W.g.add(W.weed);
  W.well = new T.Group();
  {
    const c = new Block(81),
      st = ['#a9a39a', '#b8b2a8', '#9b958c'];
    for (let k = 0; k < 4; k++)
      for (let i = 0; i < 12; i++) {
        const a = ((i + (k % 2) * 0.5) / 12) * PI * 2;
        c.box(C(a) * 0.46, k * 0.155, S(a) * 0.46, 0.25, 0.15, 0.13, st[(i + k) % 3], { ry: PI / 2 - a, r: 0.02 });
      }
    c.cyl(0, 0.3, 0, 0.4, 0.4, 0.03, '#23516b', { n: 24 });
    for (const s of [-1, 1]) c.box(s * 0.5, 0, 0, 0.07, 1.62, 0.07, '#8a5f42');
    c.cyl(-0.5, 1.32, 0, 0.045, 0.045, 1.0, '#a77a52', { rz: -PI / 2, n: 12 });
    for (const s of [-1, 1]) c.box(0, 1.6, s * 0.2, 1.36, 0.035, 0.5, '#dd6b50', { rx: s * 0.55 });
    c.tube(
      [
        [0.05, 1.32, 0.045],
        [0.05, 0.98, 0.03],
      ],
      0.01,
      '#e3c48f',
      { k: 5, n: 3 },
    );
    c.cyl(0.05, 0.78, 0.03, 0.075, 0.095, 0.17, '#4f86b8', { n: 16 });
    W.well.add(part(c));
  }
  put(W.well, 1.55, 0, 0.42);
  W.g.add(W.well);
  W.sea = new Sea({ w: 150, z0: -96, z1: 9, x: 4, nx: 150, nz: 150 });
  W.g.add(W.sea.o);
  W.tide = (k, sec = 0, o = {}) => {
    const q = { ...TIDE[k], ...o };
    q.f ??= edgeOf(q.y);
    q.mud ??= 0;
    if (sec) {
      if (q.f > 50) q.f = 14;
      W.sea.run(q, sec);
    } else W.sea.set(q);
    W.is = k;
    return q.y;
  };
  W.flood = {
    set: (n, sec) => {
      if (!n) return null;
      const y = W.tide(['', 'road', 'knee', 'high'][n], sec ? 0 : 0);
      W.sea.yT = y;
      return y;
    },
  };
  W.folk = null;
  W.people = (k) => {
    for (const n in (W.K ??= {})) W.K[n].visible = false;
    if (!k) return;
    W.K[k] ??= (() => {
      const g = crowd(
        {
          pull: [
            [3.0, 0.7, 1.3, { seed: 51, adult: true, girl: false }],
            [5.9, 0.72, -1.4, { seed: 54, adult: true, girl: false }],
          ],
          truck: [],
        }[k],
      );
      W.g.add(g);
      return g;
    })();
    W.K[k].visible = true;
  };
  W.update = (dt, t, st) => {
    W.sea.update(dt);
    W.splash.update(dt);
    W.doorK = damp(W.doorK, W.doorT, 5, dt);
    W.door.rotation.y = -W.doorK * 1.75;
    for (const f of W.fish)
      if (f.visible) {
        const u = f.userData,
          h = Math.max(0, S(t * u.v + u.a));
        f.position.set(u.x, u.y + 0.035 + 0.12 * h * h, u.z);
        f.rotation.set(1.35 - 0.5 * h, u.a + 0.35 * S(t * 5 + u.a), 0.55 * S(t * u.v * 2 + u.a));
      }
    for (const k in W.K ?? {}) if (W.K[k].visible) W.K[k].userData.move(t);
    if (W.hop !== false)
      for (const c of st?.cast ?? [])
        if (c.H && !c.path?.y && !W.free) c.pos.y = Math.max(W.step(c.pos.x - X, c.pos.z), W.lift?.(c) ?? -9);
  };
  W.reset = () => {
    W.doorT = W.doorK = 0;
    W.glow.visible = false;
    W.tide('calm');
    W.boats('beach');
    W.wall.visible = W.wreck.visible = W.weed.visible = W.well.visible = W.castle.visible = false;
    for (const f of W.fish) f.visible = false;
    W.surge(0);
    W.splash.o.visible = false;
    W.people(null);
    W.sign.visible = true;
    W.free = false;
    W.lift = null;
  };
  W.reset();
  return W;
}

// ==================== the hill above the sea =====================
// The top is in the middle, with a fence at its edge and the sea far below. The path up is on the left, from x = -16 to -4.
export const pathY = (x) => (x > -4 ? 0 : Math.max(-4.2, (x + 4) * 0.3));
const LOW = -9; // how far below the houses are
const WAVE = {
  calm: { y: LOW - 0.22, f: -30, a: 0.035, s: 0, r: 0 },
  out: { y: LOW - 0.6, f: -39, a: 0.03, s: 0.05, r: 0 },
  one: { y: LOW + 0.16, f: -21.5, a: 0.06, s: 0.3, r: 0.85, mud: 0.45 },
  back: { y: LOW - 0.1, f: -28, a: 0.05, s: 0.25, r: 0.1, mud: 0.45 },
  two: { y: LOW + 0.34, f: -16.8, a: 0.07, s: 0.34, r: 1.05, mud: 0.5 },
};
export function hill(scene) {
  const X = AT.hill,
    W = { x: X, r: 18, g: new T.Group() };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(301);
  const gy = (x, z) => {
    const p = pathY(x),
      e = -1.55 - 0.1 * S(x * 1.3);
    let y = p;
    if (x > -4) y = z < e ? -(e - z) * 0.92 - 0.02 * (e - z) * (e - z) : 0;
    else {
      if (z < -0.95) y = p - (-0.95 - z) * 0.75;
      else if (z > 0.95) y = p - Math.min(1.1, (z - 0.95) * 0.16);
    }
    return Math.max(LOW - 0.05, y + (z < e - 0.5 ? 0.1 * S(x * 1.9 + z * 0.7) : 0));
  };
  land(b, -24, 26, -12.5, 9, 100, 60, gy, (k, x, y, z) => {
    mixc(k, '#8cc15f', '#6fae4f', 0.5 + 0.5 * S(x * 1.1 + z * 0.9));
    if (x < -3.4 && Math.abs(z) < 0.82) k.set('#e3cf9c');
    else if (x > -3.6 && x < 4.6 && z > -0.9 && z < 1.9 && Math.hypot(x / 3.6, (z - 0.4) / 1.5) < 1)
      k.lerp(new T.Color('#e3cf9c'), 0.55);
    if (y < -1) k.lerp(new T.Color('#5f9d48'), 0.6);
  });
  {
    const r = b.r;
    for (let i = 0; i < 150; i++) {
      const x = -20 + r() * 40,
        z = -1.2 + r() * 8.5;
      if ((x < -3 && Math.abs(z) < 1.0) || (x > -3.4 && x < 4.2 && z > -1 && z < 2)) continue;
      const y = gy(x, z);
      for (let k = 0; k < 3; k++) {
        const q = new T.ConeGeometry(0.022, 0.13 + r() * 0.12, 3);
        q.scale(1, 1, 0.4);
        q.translate(0, 0.06, 0);
        at(q, x + (k - 1) * 0.045, y, z, 0, r() * 3, (k - 1) * 0.35);
        b.sway(q, ['#5d9c43', '#6fb04c', '#87bd55'][k], (px, py) => (py - y) * 3);
      }
    }
  }
  for (let i = 0; i < 20; i++) {
    const x = -15.6 + i * 0.6,
      y = pathY(x);
    b.box(x, y - 0.1, 0, 0.075, 0.17, 1.56, i % 2 ? '#9a6b48' : '#8a5f42', { rz: 0.02 });
  } // wooden steps
  for (let i = 0; i < 9; i++) {
    const x = -3.3 + i * 1.1,
      z = -1.18 - 0.05 * S(x);
    b.box(x, -0.12, z, 0.085, 0.92, 0.085, '#a77a52', { r: 0.012 });
  }
  for (const y of [0.36, 0.68]) b.box(1.1, y, -1.18, 8.95, 0.065, 0.045, '#b98a5e', { r: 0.01 });
  for (let i = 0; i < 11; i++) {
    const x = -15.4 + i * 1.14,
      y = pathY(x);
    b.box(x, y - 0.1, -0.9, 0.07, 0.86, 0.07, '#a77a52');
  }
  {
    const L = Math.hypot(11.4, 11.4 * 0.3),
      g = new T.BoxGeometry(L, 0.055, 0.04);
    at(g, -9.7, pathY(-9.7) + 0.68, -0.9, 0, 0, Math.atan(0.3));
    b.add(g, '#b98a5e');
  }
  for (const [x, z, r, c] of [
    [-14.6, -1.9, 0.6, '#4d9d4a'],
    [-11.2, -1.8, 0.5, '#57a44a'],
    [-8.4, -1.9, 0.55, '#3f8f4a'],
    [-5.6, -1.75, 0.45, '#63ad4d'],
    [-13.0, 2.1, 0.4, '#57a44a'],
    [-7.0, 2.3, 0.44, '#4d9d4a'],
    [6.4, -0.9, 0.5, '#57a44a'],
    [7.3, -0.6, 0.62, '#4d9d4a'],
    [8.8, -1.0, 0.7, '#3f8f4a'],
  ]) {
    const y = gy(x, z);
    b.leaf(x, y + r * 0.7, z, r, c, { d: 3 });
    b.leaf(x + r * 0.8, y + r * 0.5, z + 0.1, r * 0.7, c, { d: 2 });
  }
  // a big tree for shade, and a bench
  {
    const tx = 5.4,
      tz = 0.9;
    b.tube(
      [
        [tx, -0.1, tz],
        [tx + 0.08, 0.9, tz],
        [tx - 0.05, 1.9, tz],
        [tx, 2.7, tz],
      ],
      0.22,
      '#7c5a44',
      { k: 10, n: 12 },
    );
    for (let i = 0; i < 20; i++) {
      const a = b.r() * 6.28,
        q = Math.sqrt(b.r()) * 1.7;
      b.leaf(
        tx + C(a) * q,
        3.2 + (b.r() - 0.3) * 1.0,
        tz + S(a) * q * 0.8,
        0.52 + 0.28 * b.r(),
        ['#2f8446', '#3f9a4c', '#57a84c', '#2a7a44'][i % 4],
        { sw: 1.1, d: 3 },
      );
    }
    b.box(3.9, 0.36, 0.3, 1.2, 0.055, 0.36, '#c98a4c', { r: 0.012, ry: -0.25 });
    for (const s of [-1, 1]) b.box(3.9 + s * 0.45, 0, 0.3 - s * -0.11, 0.07, 0.36, 0.28, '#8a5f42', { ry: -0.25 });
  }
  W.g.add(b.build({}));
  // far below: the houses, the road, the beach
  const low = new T.Group();
  low.position.y = LOW;
  W.g.add(low);
  {
    const c = new Block(302);
    land(
      c,
      -80,
      86,
      -52,
      -9,
      60,
      40,
      (x, z) => (z > -28 ? 0 : -(-28 - z) * 0.055 - 0.0045 * (-28 - z) * (-28 - z)),
      (k, x, y, z) => {
        if (z > -24.6) mixc(k, '#86bb5c', '#a5cf74', 0.5 + 0.5 * S(x * 0.5 + z * 0.4));
        else mixc(k, '#efdcab', '#b79c6a', smooth(-0.05, -0.5, y));
      },
    );
    {
      const g = new T.PlaneGeometry(166, 1.5).rotateX(-PI / 2);
      g.translate(3, 0.03, -23.6);
      c.ground(g, '#c4bcaf', { j: 0 });
    }
    const r = rng(17),
      cs = [
        ['#f7deac', '#c7685a'],
        ['#bfe3e6', '#dd6b50'],
        ['#f3b9a0', '#7f95ab'],
        ['#f5e6b8', '#8fa1b3'],
        ['#cfe6c4', '#c9745c'],
        ['#fff0d8', '#a9705a'],
      ];
    for (let i = 0; i < 24; i++) {
      const x = -42 + i * 3.7 + r() * 1.2,
        z = i % 2 ? -20.4 - r() * 0.8 : -14.6 - r() * 2.2,
        [w, f] = cs[i % 6],
        s = 1.7 + r() * 0.5;
      c.box(x, 0, z, s, 0.95, 1.5, w);
      for (const q of [-1, 1]) {
        const g = new T.BoxGeometry(s * 0.62, 0.06, 1.8);
        at(g, x + q * s * 0.27, 1.12, z, 0, 0, -q * 0.52);
        c.add(g, f, { lo: 0.95 });
      }
      c.box(x, 0.05, z + 0.76, 0.32, 0.62, 0.03, '#7d4a2c', { flat: true });
      c.box(x + s * 0.3, 0.42, z + 0.76, 0.3, 0.26, 0.03, '#a9d8ea', { flat: true });
    }
    for (let i = 0; i < 46; i++) {
      const x = -46 + r() * 96,
        z = r() < 0.45 ? -25.2 - r() * 0.9 : -12.5 - r() * 10;
      c.cyl(x, 0, z, 0.07, 0.05, 1.5 + r() * 0.6, '#9a7350', { n: 5 });
      c.leaf(x, 1.9 + r() * 0.4, z, 0.55 + r() * 0.25, ['#3f8f4a', '#57a44a', '#2f8446'][i % 3], {
        d: 1,
        sw: 0.5,
        fy: 0.6,
      });
    }
    low.add(c.build({}));
    W.boats = new T.Group();
    const d = new Block(303);
    for (let i = 0; i < 11; i++) {
      const x = -22 + i * 4.4 + r() * 1.4;
      d.box(x, 0.04, -27.2 - r() * 1.2, 1.7, 0.22, 0.34, ['#2f7fd0', '#e4473a', '#2a9d8f', '#ffc93c'][i % 4], {
        ry: 0.4 * (r() - 0.5),
        r: 0.08,
      });
    }
    W.boats.add(part(d));
    low.add(W.boats);
  }
  W.g.add(
    put(hills(-90, -30, -46, { seed: 3 }), 0, LOW + 0.3, 0),
    put(hills(48, 110, -50, { seed: 6 }), 0, LOW + 0.3, 0),
  );
  W.sign = waveSign();
  put(W.sign, -8.9, pathY(-8.9), -0.62, 0.05);
  W.sign2 = waveSign({ h: 1.5 });
  put(W.sign2, -13.6, pathY(-13.6), -0.62, 0.1);
  {
    const s = new T.Group(),
      c = new Block(33);
    c.cyl(0, 0, 0, 0.032, 0.032, 1.75, '#9aa5af', { n: 10 });
    s.add(part(c));
    const face = decal(
      0.86,
      0.62,
      430,
      310,
      (g, w, h) => {
        g.fillStyle = '#1d8a4e';
        g.beginPath();
        g.roundRect(4, 4, w - 8, h - 8, 34);
        g.fill();
        g.lineWidth = 9;
        g.strokeStyle = '#ffffff';
        g.beginPath();
        g.roundRect(15, 15, w - 30, h - 30, 26);
        g.stroke();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.moveTo(40, 262);
        g.bezierCurveTo(130, 250, 150, 176, 215, 176);
        g.bezierCurveTo(282, 176, 300, 250, w - 40, 262);
        g.closePath();
        g.fill();
        for (const [x, k] of [
          [160, 1],
          [215, 1.16],
          [270, 1],
        ]) {
          g.beginPath();
          g.arc(x, 88 - (k - 1) * 40, 15 * k, 0, 7);
          g.fill();
          g.beginPath();
          g.roundRect(x - 17 * k, 108 - (k - 1) * 40, 34 * k, 66 * k, 13);
          g.fill();
        }
      },
      { tr: true },
    );
    face.position.set(0, 1.62, 0.036);
    const q = new Block(34);
    q.box(0, 1.3, 0.012, 0.88, 0.64, 0.022, '#c9d1d8', { r: 0.03 });
    s.add(part(q), face);
    W.safe = s;
    put(s, -2.75, 0, -0.55, 0.12);
    W.g.add(W.sign, W.sign2, s);
  }
  W.sea = new Sea({ w: 200, z0: -150, z1: -10, x: 3, nx: 150, nz: 150, k: 1.6 });
  W.g.add(W.sea.o);
  W.tide = (k, sec = 0, o = {}) => {
    const q = { mud: 0, ...WAVE[k], ...o };
    sec ? W.sea.run(q, sec, { ease: o.ease }) : W.sea.set(q);
    W.boats.visible = !['one', 'two', 'back'].includes(k) || !!o.boats;
  };
  W.K = {};
  const P = {
    wait: [
      [-2.6, 1.6, 0.6, { seed: 41, adult: true, girl: true, mood: 'worried' }],
      [-3.2, 2.3, 0.8, { seed: 42, adult: true, girl: false }],
      [3.1, 1.5, -0.7, { seed: 44, adult: true, girl: false, mood: 'worried' }],
      [3.7, 2.3, -0.8, { seed: 8 }],
      [4.4, 1.7, -0.9, { seed: 45, adult: true, girl: true }],
      [2.6, 2.7, -0.5, { seed: 12, pose: 'sit' }],
    ],
    look: [
      [-2.2, -0.62, PI + 0.2, { seed: 41, adult: true, girl: true }],
      [-2.75, -0.3, PI + 0.3, { seed: 14 }],
      [2.55, -0.6, PI - 0.2, { seed: 44, adult: true, girl: false }],
      [3.15, -0.45, PI - 0.3, { seed: 45, adult: true, girl: true }],
      [3.6, -0.1, PI - 0.4, { seed: 8 }],
    ],
    rest: [
      [-2.7, 0.5, 0.7, { seed: 41, adult: true, girl: true, pose: 'sit' }],
      [-2.1, 0.0, 0.5, { seed: 14, pose: 'sit' }],
      [2.4, -0.1, -0.5, { seed: 44, adult: true, girl: false, pose: 'sit' }],
      [3.0, 0.4, -0.7, { seed: 8, pose: 'sit' }],
      [3.7, 0.36, -0.6, { seed: 45, adult: true, girl: true, pose: 'chair', y: 0.0 }],
      [4.5, 1.8, -1.0, { seed: 42, adult: true, girl: false }],
    ],
  };
  W.people = (k) => {
    for (const n in W.K) W.K[n].visible = false;
    if (!k) return;
    W.K[k] ??= (() => {
      const g = crowd(P[k]);
      W.g.add(g);
      return g;
    })();
    W.K[k].visible = true;
  };
  W.update = (dt, t, st) => {
    W.sea.update(dt);
    for (const k in W.K) if (W.K[k].visible) W.K[k].userData.move(t);
    if (!W.free) for (const c of st?.cast ?? []) if (c.H) c.pos.y = pathY(c.pos.x - X);
  };
  W.reset = () => {
    W.tide('calm');
    W.people(null);
    W.free = false;
    W.safe.visible = true;
  };
  W.reset();
  return W;
}

// ==================== the stairs of the big school =====================
// Eleven steps go up from x = 0.3 to 3.6. The floor below can fill with water.
export const stairY = (x) => (x < 0.3 ? 0 : Math.min(11, Math.floor((x - 0.3) / 0.3) + 1) * 0.165);
export function stair(scene) {
  const X = AT.stair,
    W = { x: X, r: 8, g: new T.Group(), rainZ: -9 };
  W.g.position.x = X;
  scene.add(W.g);
  const b = new Block(401),
    zb = -1.35,
    h = 4.6;
  b.planks(-4.6, 7.4, zb, 5.0, 0.24, ['#b9b2a6', '#b2aba0', '#c0b9ad', '#aca59a']);
  b.wall('back', zb, -4.6, 7.2, h, '#fdf0cf', { low: 0.94, lowC: '#86c2dc', holes: [[-3.6, -1.9, 1.1, 2.2]] });
  b.wall('left', -4.6, zb, 5.0, h, '#f8e8c2', { low: 0.94, lowC: '#7bb8d3' });
  for (let i = 0; i < 11; i++) {
    const x = 0.3 + i * 0.3,
      y = (i + 1) * 0.165;
    b.box(x + 0.16, 0, zb + 1.02, 0.32, y, 2.02, i % 2 ? '#d3cabb' : '#cbc2b3', { lo: 0.86 });
    b.box(x + 0.15, y - 0.028, zb + 1.02, 0.345, 0.03, 2.06, '#a8693f', { flat: true });
  }
  b.box(5.5, 0, zb + 1.02, 3.75, 1.815, 2.02, '#cbc2b3', { lo: 0.9 });
  b.box(5.4, 1.787, zb + 1.02, 3.6, 0.03, 2.06, '#a8693f', { flat: true });
  {
    const L = Math.hypot(3.3, 1.815),
      a = Math.atan2(1.815, 3.3),
      g = new T.BoxGeometry(L, 0.06, 0.06);
    at(g, 1.95, 0.9075 + 0.74, zb + 0.1, 0, 0, a);
    b.add(g, '#2f8f6b');
    for (let i = 0; i < 6; i++)
      b.box(0.45 + i * 0.6, 0.08 + (0.45 + i * 0.6 - 0.3) * 0.55, zb + 0.1, 0.035, 0.74, 0.035, '#2f8f6b');
    b.box(5.4, 2.55, zb + 0.1, 3.4, 0.06, 0.06, '#2f8f6b');
  }
  {
    const m = decal(
      0.9,
      0.5,
      360,
      200,
      (c, w, H) => {
        c.fillStyle = '#1d8a4e';
        c.beginPath();
        c.roundRect(3, 3, w - 6, H - 6, 22);
        c.fill();
        c.strokeStyle = c.fillStyle = '#ffffff';
        c.lineWidth = 15;
        c.lineJoin = c.lineCap = 'round';
        c.beginPath();
        c.moveTo(48, 158);
        c.lineTo(98, 158);
        c.lineTo(98, 122);
        c.lineTo(148, 122);
        c.lineTo(148, 86);
        c.lineTo(198, 86);
        c.lineTo(198, 50);
        c.stroke();
        c.lineWidth = 17;
        c.beginPath();
        c.moveTo(228, 152);
        c.lineTo(306, 66);
        c.moveTo(252, 60);
        c.lineTo(308, 62);
        c.lineTo(304, 118);
        c.stroke();
      },
      { tr: true },
    );
    m.position.set(-0.55, 2.1, zb + 0.03);
    W.g.add(m);
  }
  W.g.add(b.build({}));
  W.out = new T.Mesh(new T.PlaneGeometry(2.2, 1.5), new T.MeshBasicMaterial({ color: '#16243f' }));
  W.out.position.set(-2.75, 1.65, zb - 0.12);
  W.g.add(W.out);
  {
    const c = new Block(402);
    for (const [x, y, w, k] of [
      [-2.75, 2.19, 1.82, 0.06],
      [-2.75, 1.05, 1.9, 0.06],
      [-2.75, 1.63, 1.7, 0.03],
    ])
      c.box(x, y, zb + 0.03, w, k, 0.1, '#fffaf0', { flat: true });
    for (const x of [-3.62, -2.75, -1.88]) c.box(x, 1.08, zb + 0.03, 0.05, 1.14, 0.09, '#fffaf0', { flat: true });
    W.g.add(part(c));
  }
  W.water = new Flood(12.4, 6.4);
  W.water.o.position.set(1.4, 0, 1.86);
  W.g.add(W.water.o);
  W.water.d.forEach((d, i) => {
    d.o.visible = i < 6;
  });
  W.water.u.uRainy.value = 0;
  W.flood = {
    set: (n, sec) => {
      W.water.set(n, sec);
      return n ? W.water.yT : null;
    },
  };
  W.update = (dt, t, st) => {
    W.water.update(dt, t, 0);
    W.water.d.forEach((d) => {
      if (d.o.position.x > 0.5 || d.o.position.x < -3.6) d.o.position.y = -3;
    });
    if (!W.free)
      for (const c of st?.cast ?? [])
        if (c.H) {
          const y = stairY(c.pos.x - X);
          c.pos.y = damp(c.pos.y, y, 14, dt);
        }
  };
  W.reset = () => {
    W.free = false;
    W.water.set(0);
  };
  W.reset();
  return W;
}
