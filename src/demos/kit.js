/* What the demos share. */
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lang = document.documentElement.lang;
export const EASE = 'cubic-bezier(0.2, 0.8, 0.25, 1)';

export const GLASS = { W: '#e9d9a6', U: '#2358d8', B: '#6b3fa0', R: '#d4213d', G: '#128a56', C: '#8f88a0' };

const data = JSON.parse($('#cards').textContent);
export const cards = new Map(data.cards.map(c => [c.id, c]));
export const places = data.places;
export const text = data.text;
export const fill = (s, ...v) => s.replace(/\{(\d)\}/g, (_, n) => v[n]);
export const money = v =>
  new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(v);
export const plain = s =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f’']/g, '')
    .toLowerCase();
export const wait = ms => new Promise(done => setTimeout(done, ms));

/* Before its first showing, an element waits; then its entrance is played, once. */
export function entrance(el, run = () => {}, part = 0.3) {
  if (calm) return;
  el.classList.add('wait');
  whenSeen(
    el,
    () => {
      el.classList.remove('wait');
      run();
    },
    part,
  );
}
/* Glass flies out of an element. */
export function burst(el, n = 26) {
  if (calm) return;
  const r = el.getBoundingClientRect(),
    glass = Object.values(GLASS).slice(0, 5);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'),
      a = (i / n) * Math.PI * 2 + Math.random() * 0.3,
      far = 0.7 + Math.random() * 0.8,
      size = 14 + Math.random() * 26;
    s.style.cssText = `position:fixed;z-index:50;pointer-events:none;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;width:${size}px;height:${size * 1.3}px;background:${glass[i % 5]};clip-path:polygon(${Math.random() * 40}% 0,100% ${Math.random() * 40}%,${60 + Math.random() * 40}% 100%,0 ${50 + Math.random() * 40}%)`;
    document.body.append(s);
    const x = Math.cos(a) * r.width * far,
      y = Math.sin(a) * r.height * 0.6 * far;
    s.animate(
      [
        { transform: 'translate(-50%,-50%) scale(0.2)', opacity: 1 },
        { transform: `translate(${x * 0.8}px,${y * 0.8}px) rotate(${far * 200}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${x}px,${y + 160}px) rotate(${far * 340}deg) scale(0.6)`, opacity: 0 },
      ],
      { duration: 1100 + far * 400, easing: 'cubic-bezier(0.1, 0.7, 0.4, 1)' },
    ).finished.then(() => s.remove());
  }
}

/* Runs once, when enough of the element is on screen. */
export function whenSeen(el, run, part = 0.45) {
  new IntersectionObserver(
    (seen, me) => {
      if (!seen.some(e => e.isIntersecting)) return;
      me.disconnect();
      run();
    },
    { threshold: part },
  ).observe(el);
}

/* Calls step(0…1) at each frame, eased. Returns what stops it. */
export function tween(ms, step, done) {
  if (calm) {
    step(1);
    done?.();
    return () => {};
  }
  const start = performance.now();
  let id = requestAnimationFrame(function frame(now) {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    step(1 - (1 - t) ** 3);
    if (t < 1) id = requestAnimationFrame(frame);
    else done?.();
  });
  return () => cancelAnimationFrame(id);
}

const counting = new WeakMap();
/* A number that runs to its new value. */
export function count(el, to, show = String, ms = 500) {
  counting.get(el)?.();
  const from = +(el.dataset.v ?? to);
  el.dataset.v = to;
  counting.set(
    el,
    tween(ms, t => (el.textContent = show(from + (to - from) * t))),
  );
}

/* Changes a list, then slides each [data-key] from where it was. */
export function flip(list, change) {
  const items = () => $$('[data-key]', list),
    before = new Map(items().map(x => [x.dataset.key, x.getBoundingClientRect()])),
    height = list.offsetHeight;
  change();
  if (calm) return;
  if (list.offsetHeight !== height)
    list.animate([{ height: height + 'px' }, { height: list.offsetHeight + 'px' }], { duration: 380, easing: EASE });
  for (const x of items()) {
    const a = before.get(x.dataset.key),
      b = x.getBoundingClientRect();
    if (!a) x.animate([{ opacity: 0, transform: 'scale(0.9)' }, {}], { duration: 320, easing: EASE, delay: 80, fill: 'backwards' });
    else if (a.top !== b.top || a.left !== b.left)
      x.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, {}], { duration: 380, easing: EASE });
  }
}

/* Sends a copy of an element from one place of the page to another. */
export async function fly(el, from, to, { ms = 520, turn = 0, fade = true } = {}) {
  if (calm) return;
  const copy = el.cloneNode(true);
  Object.assign(copy.style, {
    position: 'fixed',
    zIndex: 50,
    margin: 0,
    left: from.left + 'px',
    top: from.top + 'px',
    width: from.width + 'px',
    height: from.height + 'px',
    pointerEvents: 'none',
    transformOrigin: '0 0',
  });
  copy.removeAttribute('id');
  document.body.append(copy);
  const s = to.width / from.width;
  await copy.animate(
    [
      { transform: 'none', opacity: 1 },
      {
        transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${s}) rotate(${turn}deg)`,
        opacity: fade ? 0.2 : 1,
      },
    ],
    { duration: ms, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
  ).finished;
  copy.remove();
}
export const plural = (forms, n, ...more) => fill(forms[(lang === 'fr' ? n > 1 : n !== 1) ? 1 : 0], n, ...more);
export const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
/* The picture of a card. Its name is always written next to it or on its button. */
export const face = (c, cls = '') =>
  `<img class="card ${cls}" src="${c.src}" srcset="${c.src} 240w, ${c.big} 480w" sizes="130px" width="240" height="335" alt="" loading="lazy" decoding="async" draggable="false">`;
