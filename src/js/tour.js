import { T } from './lang.js';
// The app tour: Migo shows a new player around the story cover, one short line at each stop.
// The stop with an `id` is left out on a cover that has nothing to point at.
export const TOUR = [
  { at: '', say: 'Hi! I’m Migo. Let me show you around. It’s quick, I promise!' },
  { at: '.tabs', say: 'Each circle is a different story. Tap one, or swipe the picture, to change stories.' },
  {
    id: 'where',
    at: '.wh',
    say: 'This story can happen in more than one place. Tap the one you want. Each one is its own story!',
  },
  { at: '.ends', say: 'Every story has four endings. The ones you find light up here.' },
  { at: '#bPlay', say: 'Tap Play to start. If you stop halfway, tap Go on next time to keep playing.' },
  {
    at: '',
    say: 'In a story, watch what my family does. Then pick what you would do, or type your own idea.',
    show: 'choices',
  },
  {
    at: '',
    say: 'Your notebook keeps track of what you do. You can redo a scene or watch a chapter again.',
    show: 'tools',
  },
  {
    at: '.card nav',
    say: 'Settings can read the lines aloud and make the words bigger. Grown-ups can read About. Have fun!',
  },
];

// what a stop points at, with its children, since a picked story circle is raised above its row
const box = (t) => {
  let { left: l, top: u, right: r, bottom: b } = t.getBoundingClientRect();
  for (const c of t.children) {
    const q = c.getBoundingClientRect();
    if (!q.width) continue;
    l = Math.min(l, q.left);
    u = Math.min(u, q.top);
    r = Math.max(r, q.right);
    b = Math.max(b, q.bottom);
  }
  return { left: l, top: u, right: r, bottom: b, width: r - l, height: b - u };
};
// The overlay: a dimmed screen with a bright window around what Migo is talking about.
export class Tour {
  constructor(o) {
    this.o = o;
    this.list = TOUR;
    this.i = -1;
    this.el = null;
    this.onKey = (e) => this.key(e);
    this.onSize = () => this.place();
  }
  get on() {
    return !!this.el;
  }
  start() {
    if (this.el) return;
    this.list = TOUR.filter((s) => !s.id || document.querySelector(s.at));
    const el = (this.el = document.createElement('div'));
    el.className = 'tour';
    el.id = 'tour';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', T('App tour with Migo'));
    el.innerHTML = `<div class="spot" aria-hidden="true"></div><div class="tcard"><i class="ttail" aria-hidden="true"></i><div class="thd"><span class="pf"></span><b>Migo</b><span class="tno"></span></div><p class="ttx" aria-live="polite"></p><div class="tpic"></div><div class="tbt"><button type="button" class="lk" data-t="skip">${T('Skip the tour')}</button><button type="button" class="btn y" data-t="next">${T('Next')}</button></div></div>`;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-t]');
      if (!b) return;
      if (b.dataset.t === 'skip') this.end();
      else this.go(this.i + 1);
    });
    document.body.append(el);
    addEventListener('keydown', this.onKey, true);
    addEventListener('resize', this.onSize);
    this.go(0);
  }
  go(i) {
    const L = this.list;
    if (i >= L.length) {
      this.end();
      return;
    }
    this.i = i;
    const s = L[i],
      el = this.el,
      last = i === L.length - 1;
    el.querySelector('.pf').innerHTML = this.o.face(last || i === 0 ? 'happy' : 'calm');
    el.querySelector('.tno').textContent = T('{n} of {m}', { n: i + 1, m: L.length });
    el.querySelector('.ttx').textContent = T(s.say);
    const pic = el.querySelector('.tpic');
    pic.innerHTML = s.show ? this.o.pic(s.show) : '';
    pic.hidden = !s.show;
    const nb = el.querySelector('[data-t=next]');
    nb.textContent = T(last ? 'Let’s play!' : 'Next');
    el.querySelector('[data-t=skip]').hidden = last;
    this.place();
    nb.focus({ preventScroll: true });
    this.o.say?.(s.say);
  }
  place() {
    if (!this.el) return;
    const s = this.list[this.i],
      t = s.at ? document.querySelector(s.at) : null,
      spot = this.el.querySelector('.spot'),
      card = this.el.querySelector('.tcard'),
      tail = this.el.querySelector('.ttail'),
      W = innerWidth,
      H = innerHeight,
      side = W > H && H <= 560;
    const r = t && t.offsetParent !== null ? box(t) : null,
      pad = 7;
    if (r)
      Object.assign(spot.style, {
        left: r.left - pad + 'px',
        top: r.top - pad + 'px',
        width: r.width + pad * 2 + 'px',
        height: r.height + pad * 2 + 'px',
        borderRadius: '18px',
      });
    else
      Object.assign(spot.style, {
        left: W / 2 + 'px',
        top: H * 0.42 + 'px',
        width: '0px',
        height: '0px',
        borderRadius: '0',
      });
    spot.classList.toggle('lit', !!r);
    card.style.left = card.style.top = card.style.right = card.style.bottom = '';
    tail.className = 'ttail';
    const wide = side && !r && !!s.show;
    card.classList.toggle('wide', wide); // held sideways with a picture: words and picture side by side
    const cw = wide ? Math.min(660, W - 40) : Math.min(380, side ? W * 0.5 - 28 : W - 28);
    card.style.width = cw + 'px';
    const ch = card.offsetHeight;
    if (wide) {
      card.style.left = (W - cw) / 2 + 'px';
      card.style.top = Math.max(8, (H - ch) / 2) + 'px';
      return;
    }
    if (side) {
      // held sideways: the cover is on the right, so Migo talks from the left
      card.style.left = Math.max(14, (W * 0.5 - cw) / 2) + 'px';
      card.style.top = Math.max(10, (H - ch) / 2) + 'px';
      if (r) {
        tail.classList.add('r');
        tail.style.top = Math.min(ch - 30, Math.max(14, r.top + r.height / 2 - Math.max(10, (H - ch) / 2) - 9)) + 'px';
        tail.style.left = '';
      }
      return;
    }
    card.style.left = (W - cw) / 2 + 'px';
    if (!r) {
      card.style.top = Math.max(12, (H - ch) / 2 - H * 0.04) + 'px';
      return;
    }
    const below = H - (r.bottom + pad) - 14,
      above = r.top - pad - 14,
      y = above >= ch + 6 || above > below ? Math.max(10, r.top - pad - 14 - ch) : r.bottom + pad + 14;
    card.style.top = y + 'px';
    tail.classList.add(y < r.top ? 'dn' : 'up');
    tail.style.left = Math.min(cw - 34, Math.max(16, r.left + r.width / 2 - (W - cw) / 2 - 9)) + 'px';
    tail.style.top = '';
  }
  key(e) {
    if (!this.el) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.end();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      this.go(this.i + 1);
    } else if (e.key === 'ArrowLeft' && this.i > 0) {
      e.preventDefault();
      e.stopPropagation();
      this.go(this.i - 1);
    } else if (e.key === 'Tab') {
      const f = [...this.el.querySelectorAll('button:not([hidden])')];
      const k = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
    }
  }
  end() {
    if (!this.el) return;
    this.el.remove();
    this.el = null;
    this.i = -1;
    removeEventListener('keydown', this.onKey, true);
    removeEventListener('resize', this.onSize);
    this.o.done?.();
  }
}
