// Everything drawn over the picture: balloons, sound lettering, choices, packing, tips, the notebook and the sheets.
import { CUT } from './director.js';
import { portrait, plate, itemById, SIG, RAIN, NAMES, MEDAL_ICON } from './data.js';
import { T, lang, chosen } from './lang.js';
const $ = (id) => document.getElementById(id);
export const esc = (t) =>
  String(t ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const STAR =
  'M12 1.800l3 6.700 7.300.700-5.500 4.900 1.600 7.200L12 17.500l-6.400 3.800 1.600-7.200L1.700 9.200 9 8.500z';
export const star = (on, w = 24) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}" fill="${on ? '#ffc400' : '#e3e9f3'}" stroke="#1b2a4a" stroke-width="2" stroke-linejoin="round"/></svg>`;
const heart = (on) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C4 15 2 11 2 7.500 2 4.500 4.300 2.500 7 2.500c2 0 3.800 1 5 3 1.200-2 3-3 5-3 2.700 0 5 2 5 5 0 3.500-2 7.500-10 13.500z" fill="${on ? '#e23d28' : '#e3e9f3'}" stroke="#1b2a4a" stroke-width="2" stroke-linejoin="round"/></svg>`;
const mark = (k) =>
  `<span class="mk ${k === 'good' || k === 'ok' ? '' : k}"><svg viewBox="0 0 16 16"><path d="${k === 'bad' ? 'M4.500 4.500l7 7M11.500 4.500l-7 7' : k === 'meh' ? 'M4 8h8' : 'M3.500 8.500l3 3 6-7'}"/></svg></span>`;
const icon = (id) => `<svg viewBox="0 0 40 40" aria-hidden="true">${itemById(id).icon}</svg>`;
const X = () =>
  `<button class="x" data-close aria-label="${T('Close')}"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#1b2a4a" stroke-width="3.800" stroke-linecap="round"/></svg></button>`;
export const medal = (icon, col, on = true) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="${on ? col : '#c5cfde'}" stroke="#1b2a4a" stroke-width="6"/>${(on ? MEDAL_ICON[icon] : MEDAL_ICON.unknown).split('COL').join(on ? col : '#c5cfde')}</svg>`;
const COL = { hero: '#e0a100', safe: '#1f9c5c', lucky: '#d8702a' },
  ICO = { hero: 'star', safe: 'house', lucky: 'umbrella' };
export const endMedal = (story, k, on) => medal(story.endings[k].icon ?? ICO[k], story.endings[k].color ?? COL[k], on);
export const FEEL = {
  you: [],
  mama: ['is worried', 'is hopeful', 'counts on you', 'is proud of you', 'is very proud of you'],
  papa: ['is worried', 'is watching over you', 'counts on you', 'is proud of you', 'is very proud of you'],
  lola: ['is worried', 'is praying for everyone', 'feels looked after', 'trusts you', 'trusts you with everything'],
  migo: [
    'is scared',
    'follows you around',
    'feels safer with you',
    'feels safe with you',
    'thinks you are the bravest',
  ],
  isay: ['is worried', 'is your classmate', 'likes how you think', 'trusts you', 'is glad you are in her class'],
  tonton: ['is in trouble too', 'is your friend', 'listens to you', 'trusts you', 'wants to be like you'],
  teacher: ['is worried', 'is watching over you', 'counts on you', 'is proud of you', 'is very proud of you'],
};

// the bar is narrow on a phone, so a few long labels are shortened there
const SHORT = {
  'Everyone accounted for': 'Everyone is here',
  'Aftershocks may still happen': 'Aftershocks may come',
  'At the evacuation area': 'Evacuation area',
  'Intensity IV · Moderately strong': 'Moderately strong',
  'Teachers are counting students': 'Counting students',
  'The house next door is burning': 'Next door is burning',
};
// while a sheet is open, the keyboard and screen readers stay inside it
const behind = (inert) => {
  for (const id of ['top', 'dock', 'shelf']) $(id).inert = inert;
};
export class UI {
  constructor() {
    this.set = { snd: true, pace: 'auto', big: false, tts: false };
    this.pend = null;
    this.k = this.kT = 0;
    this.kr = null;
    this.slipT = 0;
    this.chapT = 0;
    this.unread = 0;
    this.who = null;
    this.hero = 'ate';
    this.kind = 'typhoon';
    this.ir = document.querySelector('#iris path');
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.drawIris(0);
    $('panel').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = $('own'),
        t = f?.value.trim();
      if (!t) {
        f?.focus();
        return;
      }
      f.blur();
      this.pick({ typed: t });
    });
    $('panel').addEventListener('click', (e) => {
      const b = e.target.closest('[data-i],[data-it],[data-do]');
      if (!b || b.disabled) return;
      if (b.dataset.i != null) this.pick({ i: +b.dataset.i });
      else if (b.dataset.it) this.toggle(b.dataset.it);
      else if (b.dataset.do === 'zip') this.pick({ picks: this.picks.slice() });
      else if (b.dataset.do === 'redo') this.onRedo?.();
      else this.pick(b.dataset.do);
    });
    $('sheet').addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) {
        this.close();
        return;
      }
      const b = e.target.closest('[data-a]');
      if (b) this.onSheetAct?.(b.dataset.a, b);
    });
    $('oSheet').addEventListener('click', (e) => {
      if (e.target === $('oSheet') && !this.locked) this.close();
    });
    const vv = window.visualViewport;
    vv?.addEventListener('resize', () => {
      const k = Math.max(0, innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb', (k > 80 ? k : 0) + 'px');
    });
  }
  theme(th) {
    this.kind = (th.base ?? th).id;
    const s = document.documentElement.style;
    s.setProperty('--acc', th.c);
    s.setProperty('--acc2', th.c2);
  }
  // --- top bar
  status(st, time, title) {
    this.st = [st, time, title];
    let g = '';
    if (st?.k === 'signal') {
      const n = st.n;
      g = `<div class="bars" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div><div><b>${n ? T('Signal No. {n}', { n }) : T('Signals lifted')}</b><small>${T(n ? SIG[n] : 'Typhoon has left')}</small></div>`;
    } else if (st?.k === 'rain') {
      const r = RAIN[st.level];
      g = r
        ? `<span class="sw1" style="background:${r.c}"></span><div><b>${T(r.t)}</b><small>${T(r.s)}</small></div>`
        : `<span class="lamp ok"></span><div><b>${T('Warning lifted')}</b><small>${T('The rain has stopped')}</small></div>`;
    } else if (st) {
      const f = (x) => (lang() === 'en' ? (SHORT[x] ?? x) : T(x));
      g = `<span class="lamp ${st.tone ?? 'info'}"></span><div><b>${f(st.t)}</b>${st.s ? `<small>${f(st.s)}</small>` : ''}</div>`;
    }
    $('now').innerHTML = g;
    $('now').hidden = !g;
    this.time = time;
    this.fit();
    requestAnimationFrame(() => this.fit());
  }
  // the small second line steps aside when the phone is too narrow for it
  fit() {
    const n = $('now');
    n.classList.remove('tight');
    if (n.offsetHeight > 54) n.classList.add('tight');
  }
  stars(n, pop) {
    const e = $('stars');
    e.innerHTML = star(true, 25) + `<span>${n}</span>`;
    e.setAttribute('aria-label', T('{n} safety stars', { n }));
    if (pop) {
      e.classList.remove('pop');
      void e.offsetWidth;
      e.classList.add('pop');
    }
  }
  chapter(title, time) {
    const c = $('chap');
    c.firstElementChild.textContent = T(title);
    c.lastElementChild.textContent = T(time);
    c.classList.add('on');
    this.chapT = 2.5;
  }
  // --- balloons and lettering
  readTime(t) {
    const p = this.set.pace;
    return p === 'tap' ? 1e6 : (1.15 + t.length * 0.066) * (p === 'slow' ? 1.6 : 1);
  }
  balloon(o) {
    const b = $('bal');
    b.className = 'bal ' + o.kind + '-k';
    $('nm').textContent = o.name ?? '';
    $('nm').hidden = !o.name;
    $('nm').style.setProperty('--pc', o.who ? plate(o.who, this.hero) : '#ffe27a');
    $('txt').textContent = o.text;
    $('say').classList.remove('off');
    this.again = o.again ?? null;
    this.of = o.of ?? null;
    b.querySelector('.tail').style.visibility = this.of ? 'visible' : 'hidden';
  }
  hush() {
    $('say').classList.add('off');
    this.of = null;
    this.again = null;
  }
  quiet() {
    $('sfx').replaceChildren();
  }
  burst(text, o = {}) {
    const b = document.createElement('b');
    const long = text.length > 8;
    b.textContent = text;
    if (long) b.className = 'two';
    b.style.setProperty('--a', (o.a ?? (Math.random() < 0.5 ? -7 : 6)) + 'deg');
    if (o.c) b.style.setProperty('--c', o.c);
    if (o.x) b.style.left = o.x * 100 + '%';
    if (o.y) b.style.top = o.y * 100 + '%';
    $('sfx').append(b);
    setTimeout(() => b.remove(), this.calm ? 1500 : 1300);
  }
  buzz(ms) {
    if (this.set.snd && !this.calm)
      try {
        navigator.vibrate?.(Math.min(90, ms));
      } catch {
        /* not allowed here */
      }
  }
  slip(html) {
    $('slip').innerHTML = html;
    $('slip').classList.add('on');
    this.slipT = 2.6;
  }
  badge() {
    this.unread++;
    $('nBook').textContent = Math.min(9, this.unread);
    $('nBook').hidden = false;
  }
  // --- the panel
  ask(make) {
    this.make = make;
    $('panel').innerHTML = make();
    $('dock').classList.add('ask');
    document.documentElement.classList.add('asking');
    $('bSkip').hidden = true;
    $('panel').scrollTop = 0;
    this.k1 = performance.now();
    return new Promise((res, rej) => {
      this.pend = { res, rej };
    });
  }
  pick(v) {
    const p = this.pend;
    if (!p || performance.now() - this.k1 < 280) return;
    this.pend = null;
    this.shut();
    this.onPick?.(v);
    p.res(v);
  }
  shut() {
    $('dock').classList.remove('ask');
    document.documentElement.classList.remove('asking');
    $('bSkip').hidden = false;
    this.bagSc = null;
    if (document.activeElement && $('panel').contains(document.activeElement)) document.activeElement.blur();
  }
  cancel() {
    const p = this.pend;
    this.pend = null;
    this.shut();
    this.hush();
    p?.rej(CUT);
  }
  get asking() {
    return !!this.pend;
  }
  foot(n) {
    return `<div class="foot"><button type="button" class="lk" data-do="redo"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h8a4.500 4.500 0 0 1 0 9H8M4 8l4-4M4 8l4 4"/></svg>${T(n ? 'Redo last scene' : 'Start this scene again')}</button><span>${esc(T(this.time ?? ''))}</span></div>`;
  }
  choose(list, o) {
    return this.ask(
      () =>
        `<h3>${T('What will you do?')}</h3>${list.map((c, k) => `<button type="button" class="ch" data-i="${c.i}"><i>${'ABC'[k]}</i><span>${esc(T(c.label))}</span></button>`).join('')}<div class="own"><input id="own" type="text" maxlength="120" enterkeyhint="go" aria-label="${T('Type your own move')}" placeholder="${T('Or type your own move')}"><button class="btn y">${T('Go')}</button></div>${this.foot(o.n)}`,
    );
  }
  bag(sc, ids, o) {
    this.picks = [];
    this.bagSc = sc;
    this.bagIds = ids;
    this.onToggle = o.toggle;
    const p = this.ask(() => '');
    this.bagN = o.n;
    this.drawBag();
    return p;
  }
  drawBag() {
    const n = this.picks.length,
      m = this.bagSc.pick;
    $('panel').innerHTML =
      `<h3>${T('Pack {m} things', { m })}<small>${T('{n} of {m} in the bag', { n, m })}</small></h3><div class="grid">${this.bagIds.map((id) => `<button type="button" class="it" data-it="${id}" aria-pressed="${this.picks.includes(id)}">${icon(id)}<span>${esc(T(itemById(id).name))}</span></button>`).join('')}</div><button type="button" class="btn y big" data-do="zip" ${n === m ? '' : 'disabled'}>${T('Zip up the Go Bag')}</button><div class="own"><input id="own" type="text" maxlength="120" enterkeyhint="go" aria-label="${T('Type what to pack')}" placeholder="${T('Or type what to pack')}"><button class="btn">${T('Go')}</button></div>${this.foot(this.bagN)}`;
  }
  toggle(id) {
    const i = this.picks.indexOf(id);
    if (i >= 0) {
      this.picks.splice(i, 1);
      this.onToggle?.(id, false);
    } else if (this.picks.length < this.bagSc.pick) {
      this.picks.push(id);
      this.onToggle?.(id, true);
    } else {
      this.slip(T('The bag is full. Tap an item to take it out.'));
      return;
    }
    this.drawBag();
    $('panel').querySelector(`[data-it="${id}"]`)?.focus({ preventScroll: true });
  }
  // wv is set when a chapter is watched again: 'story' or 'end' says where the player goes back to
  tip(f, s, wv) {
    const w = { good: ['HANDA!', 'good'], bad: ['INGAT!', 'bad'], meh: ['TEKA...', 'meh'] }[f.kind];
    const p = this.ask(
      () =>
        `<div class="tip ${w[1]}"><header><span class="stamp">${w[0]}</span><h3>${esc(T(f.head))}${f.kind === 'good' ? `<br><span class="plus">${star(true, 18)}${T('1 safety star')}</span>` : ''}</h3></header><div class="why">${
          f.bag
            ? `<ul class="packed">${s.bag
                .map((id) => {
                  const i = itemById(id);
                  return `<li>${mark(i.kind)}<span><strong>${esc(T(i.name))}.</strong> ${esc(T(i.note))}</span></li>`;
                })
                .join('')}</ul><hr style="border:0;border-top:2.500px solid #d9e0ec;margin:9px 0">`
            : ''
        }<b>${T('Safety tip')}</b>${esc(T(f.tip))}</div></div><div class="two"><button type="button" class="btn" data-do="again">${T(wv ? 'Choose again' : f.kind === 'good' ? 'See another way' : 'Try another way')}</button><button type="button" class="btn y" data-do="next">${T(wv ? (wv === 'end' ? 'Back to my ending' : 'Back to my story') : f.next === 'END' ? 'My ending' : 'Go on')}</button></div>`,
    );
    return p;
  }
  // a chapter watched again: the choice made the first time is shown for a moment, and nothing can be tapped
  shown(make) {
    this.make = make;
    $('panel').innerHTML = make();
    $('dock').classList.add('ask');
    document.documentElement.classList.add('asking');
    $('bSkip').hidden = true;
    $('panel').scrollTop = 0;
  }
  showPick(list, i, typed) {
    this.shown(
      () =>
        `<h3>${T('What you chose')}<small>${T('Watching again')}</small></h3>${list.map((c, k) => `<button type="button" class="ch${c.i === i && !typed ? ' on' : ''}" disabled aria-pressed="${c.i === i && !typed}"><i>${'ABC'[k]}</i><span>${esc(T(c.label))}</span></button>`).join('')}${typed ? `<div class="own on"><input type="text" readonly tabindex="-1" value="${esc(typed)}" aria-label="${T('What you typed')}"><button type="button" class="btn y" disabled>${T('Go')}</button></div>` : ''}`,
    );
  }
  showBag(sc, ids, picks) {
    const n = picks.length,
      m = sc.pick;
    this.shown(
      () =>
        `<h3>${T('What you packed')}<small>${T('{n} of {m} in the bag', { n, m })}</small></h3><div class="grid">${ids.map((id) => `<button type="button" class="it" disabled aria-pressed="${picks.includes(id)}">${icon(id)}<span>${esc(T(itemById(id).name))}</span></button>`).join('')}</div>`,
    );
  }
  // the player picked another language: whatever is on the screen says the same thing in it
  relang() {
    if (this.st) this.status(...this.st);
    if (this.again) {
      const [n, t] = this.again();
      $('nm').textContent = n;
      $('txt').textContent = t;
    }
    if (this.bagSc) this.drawBag();
    else if (this.make && $('dock').classList.contains('ask')) {
      const v = $('own')?.value;
      $('panel').innerHTML = this.make();
      if (v && $('own')) $('own').value = v;
    }
  }
  safe() {
    // how much of the picture the controls cover: top, bottom, right side
    const h = innerHeight,
      side = innerWidth > innerHeight && h <= 560,
      shelf = !$('shelf').hidden;
    if (side) {
      if (shelf) return [0.04, 0.05, 0.5];
      if (this.pend) return [0.16, 0.05, 0.5];
      return [0.15, 0.27, 0];
    }
    if (shelf)
      return [
        Math.min(0.3, (document.querySelector('.mast').offsetHeight + 6) / h),
        Math.min(0.6, ($('card').offsetHeight + 24) / h),
      ];
    const t = $('top').hidden ? 0.03 : ($('top').getBoundingClientRect().bottom + 6) / h;
    return this.pend
      ? [
          t,
          Math.min(
            0.64,
            ($('panel').offsetHeight + ($('say').classList.contains('off') ? 8 : $('say').offsetHeight)) / h,
          ),
        ]
      : [t, 0.185];
  }
  // --- sheets
  sheet(title, html, o = {}) {
    if (!this.covered) this.back = document.activeElement;
    this.locked = !!o.locked;
    $('sheet').innerHTML = `<header><h2>${title}</h2>${o.locked ? '' : X()}</header>` + html;
    $('sheet').setAttribute('aria-label', title);
    $('oSheet').classList.add('on');
    $('sheet').scrollTop = 0;
    behind(true);
    $('sheet').focus({ preventScroll: true });
    this.onSheet?.(true);
  }
  close() {
    if (!$('oSheet').classList.contains('on')) return;
    $('oSheet').classList.remove('on');
    this.locked = false;
    behind(false);
    this.back?.focus?.({ preventScroll: true });
    this.onSheet?.(false);
    const f = this.after;
    this.after = null;
    f?.();
  }
  get covered() {
    return $('oSheet').classList.contains('on');
  }
  book(s, story, o = {}) {
    const ppl = s.met.filter((id) => id !== 'you' && FEEL[id]),
      li = s.bag
        .map((id) => {
          const i = itemById(id);
          return `<li><span class="ic">${icon(id)}</span><div><b>${esc(T(i.name))}</b>${esc(T(s.used[id] ?? i.note))}</div></li>`;
        })
        .join('');
    this.unread = 0;
    $('nBook').hidden = true;
    this.sheet(
      esc(T('{name}’s handa notebook', { name: s.name })),
      (s.log.length + ppl.length
        ? ''
        : `<p class="note">${T('Nothing yet. The people you help, the things you pack and the choices you make will be written here.')}</p>`) +
        (ppl.length
          ? `<h3>${T('People')}</h3><ul class="li">${ppl
              .map((id) => {
                const n = s.bond[id] ?? 1;
                return `<li><span class="pf">${portrait(id, s.hero, n ? 'happy' : 'worried')}</span><div><b>${esc(T(NAMES[id]))}</b><div class="hearts" role="img" aria-label="${T('{n} of 5 hearts', { n })}">${[1, 2, 3, 4, 5].map((i) => heart(i <= n)).join('')}</div>${esc(T(`{who} ${FEEL[id][Math.min(4, n)]}.`, { who: T(NAMES[id]) }))}</div></li>`;
              })
              .join('')}</ul>`
          : '') +
        (li ? `<h3>${T('In the go bag')}</h3><ul class="li">${li}</ul>` : '') +
        (s.log.length
          ? `<h3>${T('What you decided')}</h3><ul class="li">${s.log.map((l) => `<li>${mark(l.kind)}<div>${l.own ? `<b>${esc(T('You typed: “{t}”', { t: l.own }))}</b>` : ''}${esc(chosen(l.label))}</div></li>`).join('')}</ul>`
          : '') +
        (o.chap ? `<button class="btn" data-a="chap">${o.chap}${T('Chapters')}</button>` : ''),
    );
  }
  // --- curtain: each hazard closes it in its own shape
  iris(open) {
    if (this.calm) {
      this.k = this.kT = open ? 1 : 0;
      this.drawIris(this.k);
      return Promise.resolve();
    }
    this.kr?.();
    this.kr = null;
    this.kT = open ? 1 : 0;
    if (this.k === this.kT) {
      this.drawIris(this.k);
      return Promise.resolve();
    }
    return new Promise((r) => {
      this.kr = r;
    });
  }
  drawIris(k) {
    const w = innerWidth,
      h = innerHeight,
      svg = this.ir.parentNode;
    if (k >= 1) {
      svg.style.display = 'none';
      return;
    }
    svg.style.display = '';
    const e = k * k * (3 - 2 * k),
      R = Math.hypot(w, h) * 0.74 * e,
      cx = w / 2,
      cy = h * 0.42,
      N = 96,
      id = this.kind,
      tw = (1 - e) * 3.4;
    let d = `M-9-9H${w + 9}V${h + 9}H-9Z`;
    if (e > 0.001) {
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2,
          z = Math.abs((((i / N) * 11) % 1) - 0.5) * 2;
        const m =
          id === 'typhoon'
            ? 1 + 0.17 * Math.sin(3 * a + tw * 2.2) + 0.05 * Math.sin(6 * a + tw * 3)
            : id === 'flood'
              ? 1 + 0.07 * Math.sin(9 * a + tw * 3)
              : id === 'quake'
                ? 0.88 + 0.24 * z
                : id === 'fire'
                  ? 1 + 0.12 * Math.sin(5 * a + tw * 4) * (0.5 - 0.5 * Math.sin(a)) + 0.1 * Math.max(0, -Math.sin(a))
                  : 1;
        const r = R * m * 1.12;
        d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1);
      }
      d += 'Z';
    }
    this.ir.setAttribute('d', d);
  }
  update(dt, stage) {
    if (this.k !== this.kT) {
      const s = dt / (this.kT ? 0.8 : 0.55);
      this.k = this.kT ? Math.min(1, this.k + s) : Math.max(0, this.k - s);
      this.drawIris(this.k);
      if (this.k === this.kT) {
        const r = this.kr;
        this.kr = null;
        r?.();
      }
    }
    if (this.slipT > 0 && (this.slipT -= dt) <= 0) $('slip').classList.remove('on');
    if (this.chapT > 0 && (this.chapT -= dt) <= 0) $('chap').classList.remove('on');
    if (this.of && stage) {
      const p = stage.head(this.of),
        b = $('bal').getBoundingClientRect();
      if (b.width) {
        const x = Math.max(42, Math.min(b.width - 42, p[0] * innerWidth - b.left));
        $('bal').style.setProperty('--tx', x.toFixed(0) + 'px');
      }
    }
  }
}
export { $, mark, icon, portrait };
