// Floodwater: brown, moving, dotted with rain. And the dirty line it leaves behind.
import * as T from 'three';
import { toon, damp } from './mat.js';
import { skyU, rng } from './kit.js';
import { canvasTex } from './cast.js';
import { rbox } from './geo.js';
const PI = Math.PI,
  S = Math.sin;
const NOISE = `float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }\n`;
export const LEVEL = [
  null,
  { y: 0.045, shore: 0.6, flow: 0.5 },
  { y: 0.205, shore: -99, flow: 0.8 },
  { y: 0.43, shore: -99, flow: 1.5 },
];
export class Flood {
  constructor(w = 54, d = 26) {
    const u = (this.u = { uShore: { value: -99 }, uFlow: { value: 0.6 }, uRainy: { value: 1 }, uSkyC: skyU });
    const g = new T.PlaneGeometry(w, d, 90, 44).rotateX(-PI / 2);
    const m = toon({
      color: '#ffffff',
      transparent: true,
      rim: 0,
      hook: {
        key: 'flood',
        uniforms: u,
        vpars: 'varying vec3 vW;\n',
        vmain:
          'transformed.y += 0.011*sin(position.x*2.1+uTime*2.2)+0.008*sin(position.z*3.1+position.x*1.3+uTime*3.1);\nvW = (modelMatrix*vec4(transformed,1.0)).xyz;\n',
        fpars:
          'varying vec3 vW; uniform float uShore; uniform float uFlow; uniform float uRainy; uniform vec3 uSkyC;\n' +
          NOISE,
        fcolor: `vec2 q = vec2(vW.x*0.55 - uTime*uFlow*0.50, vW.z*1.6); float fa = vn(q*1.3 + vn(q*0.7+vec2(uTime*0.15,0.0))*1.7); float fb = vn(vec2(vW.x*1.5 - uTime*uFlow*1.4, vW.z*5.2 + fa*2.2)); vec3 wc = mix(vec3(0.215,0.128,0.064), vec3(0.430,0.295,0.165), fa*0.72+fb*0.28); float foam = smoothstep(0.66,0.80,fb)*smoothstep(0.42,0.72,fa);
      wc = mix(wc, vec3(0.78,0.66,0.49), foam*0.55); float edge = vW.z - uShore + 0.34*(vn(vW.xz*1.6+vec2(uTime*0.10,0.0))-0.5); float sh = uShore < -50.0 ? 1.0 : smoothstep(0.0,0.16,edge); float rimf = uShore < -50.0 ? 0.0 : smoothstep(0.0,0.10,edge)*(1.0-smoothstep(0.16,0.34,edge)); wc = mix(wc, vec3(0.80,0.70,0.54), rimf*0.6); diffuseColor.rgb = wc; diffuseColor.a = sh*0.93;\n`,
        fend: `{ vec3 vd = normalize(vViewPosition); float fr = pow(1.0-clamp(dot(vd,normal),0.0,1.0),3.0), rp = 0.0; if(uRainy>0.02){ vec2 c=floor(vW.xz*4.2); for(int i=0;i<2;i++){ vec2 k=c+vec2(float(i)*0.37); float s=h21(k+floor(uTime*1.5+h21(k))); vec2 o=fract(vW.xz*4.2)-vec2(0.3+0.4*s,0.3+0.4*fract(s*7.0)); float a=fract(uTime*1.5+h21(k)); rp += smoothstep(0.045,0.0,abs(length(o)-a*0.32))*(1.0-a)*step(s,0.62); } }
      outgoingLight += uSkyC*((0.05+fr*0.85)*(0.55+0.6*fb) + rp*0.42*uRainy); }\n`,
      },
    });
    this.o = new T.Group();
    this.p = new T.Mesh(g, m);
    this.p.receiveShadow = true;
    this.p.renderOrder = 2;
    this.p.frustumCulled = false;
    this.o.add(this.p);
    this.y = this.yT = 0;
    this.o.visible = false;
    this.k = 0;
    // things the water carries off
    const M = (geo, c) => {
        const o = new T.Mesh(geo, toon({ color: c, rim: 0.8, side: T.DoubleSide }));
        o.castShadow = true;
        return o;
      },
      r = rng(5);
    this.d = [];
    const add = (o, y = 0) => {
      this.o.add(o);
      this.d.push({ o, x: r() * 19, z: -1.6 + r() * 5.4, r: r() * 6, v: 0.8 + r() * 0.4, y });
    };
    for (let i = 0; i < 9; i++) {
      const l = new T.PlaneGeometry(0.17, 0.08, 2, 1).rotateX(-PI / 2);
      add(M(l, ['#6fa548', '#9aa544', '#c79a3e', '#4d8a44'][i % 4]), 0.014);
    }
    add(M(rbox(0.1, 0.028, 0.21, 0.012), '#36a0e0'), 0.016);
    {
      const b = new T.CylinderGeometry(0.2, 0.15, 0.1, 22, 1, true),
        g2 = new T.Group(),
        f = new T.CircleGeometry(0.152, 22).rotateX(-PI / 2);
      f.translate(0, -0.048, 0);
      g2.add(M(b, '#e8577e'), M(f, '#c9416a'));
      add(g2, 0.03);
    }
    {
      const b = new T.CylinderGeometry(0.034, 0.034, 0.17, 12).rotateZ(PI / 2);
      add(M(b, '#9bdcf5'), 0.012);
    }
    {
      add(M(rbox(0.62, 0.03, 0.12, 0.008), '#a77a52'), 0.012);
    }
  }
  set(n, sec = 0) {
    const l = LEVEL[n];
    this.n = n;
    if (!l) {
      this.o.visible = false;
      this.y = this.yT = 0;
      return null;
    }
    this.o.visible = true;
    this.yT = l.y;
    if (!sec) this.y = l.y;
    this.k = sec ? 2.2 / sec : 9;
    this.u.uShore.value = l.shore;
    this.u.uFlow.value = l.flow;
    return l.y;
  }
  update(dt, t, rain = 1) {
    if (!this.o.visible) return;
    this.y = damp(this.y, this.yT, this.k, dt);
    this.p.position.y = this.y;
    this.u.uRainy.value = rain;
    for (const d of this.d) {
      const sh = this.u.uShore.value,
        z = sh < -50 ? d.z : 1.0 + (d.z + 1.6) * 0.5;
      d.x = (d.x + dt * this.u.uFlow.value * 0.62 * d.v) % 19;
      d.o.position.set(d.x - 7.5, this.y + d.y + 0.011 * S(d.x * 2.1 + t * 2.2), z + 0.1 * S(t * 0.6 + d.r));
      d.o.rotation.set(0.08 * S(t * 1.7 + d.r), d.r + t * 0.12 * d.v, 0.08 * S(t * 2.1 + d.r * 2));
    }
  }
}
let bandTex = null;
export function mudBand(w, h, o = {}) {
  // a stain with an uneven, darker top edge
  bandTex ??= canvasTex(1024, 160, (g, W, H) => {
    const r = rng(12),
      top = (x) => 22 + 7 * S(x * 0.021) + 4 * S(x * 0.063 + 1) + 2.5 * S(x * 0.17);
    const gr = g.createLinearGradient(0, 14, 0, H);
    gr.addColorStop(0, 'rgba(96,66,40,.62)');
    gr.addColorStop(0.35, 'rgba(112,80,50,.50)');
    gr.addColorStop(1, 'rgba(88,60,36,.92)');
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) g.lineTo(x, top(x));
    g.lineTo(W, H);
    g.closePath();
    g.fillStyle = gr;
    g.fill();
    g.lineJoin = 'round';
    for (const [dy, lw, c] of [
      [0, 6, 'rgba(62,41,24,.85)'],
      [16, 3, 'rgba(70,47,28,.42)'],
      [34, 3, 'rgba(70,47,28,.30)'],
    ]) {
      g.beginPath();
      for (let x = 0; x <= W; x += 4) g[x ? 'lineTo' : 'moveTo'](x, top(x) + dy + 2 * S(x * 0.05 + dy));
      g.lineWidth = lw;
      g.strokeStyle = c;
      g.stroke();
    }
    for (let i = 0; i < 150; i++) {
      g.fillStyle = `rgba(66,44,26,${0.1 + r() * 0.3})`;
      g.beginPath();
      g.ellipse(r() * W, 30 + r() * (H - 30), 2 + r() * 9, 1.5 + r() * 5, r() * 3, 0, 7);
      g.fill();
    }
  });
  const t = bandTex.clone();
  t.wrapS = T.RepeatWrapping;
  t.repeat.set(Math.max(0.2, w / 4.6), 1);
  t.needsUpdate = true;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), toon({ map: t, transparent: true, rim: 0 }));
  m.receiveShadow = true;
  m.material.depthWrite = false;
  m.renderOrder = 1;
  if (o.ry) m.rotation.y = o.ry;
  return m;
}
export function mudFloor(w, d) {
  const t = canvasTex(512, 512, (g, W, H) => {
    const r = rng(31);
    g.fillStyle = 'rgba(104,72,44,.60)';
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) {
      const a = r();
      g.fillStyle = a < 0.5 ? `rgba(78,52,30,${0.1 + r() * 0.35})` : `rgba(142,104,68,${0.1 + r() * 0.25})`;
      g.beginPath();
      g.ellipse(r() * W, r() * H, 6 + r() * 46, 4 + r() * 22, r() * 3, 0, 7);
      g.fill();
    }
  });
  const m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-PI / 2), toon({ map: t, transparent: true, rim: 0.25 }));
  m.receiveShadow = true;
  m.material.depthWrite = false;
  m.renderOrder = 1;
  return m;
}
