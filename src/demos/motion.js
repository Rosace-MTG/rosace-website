/* The staging of the page, driven by the scroll: the camera goes through the rose window, the lost card falls into its
   box, the panes are put together one by one and the window comes back at the end. Only transforms and opacities change. */
import { $, $$ } from './kit.js';

const root = document.documentElement;
if (root.classList.contains('moves')) {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    part = (v, a, b) => clamp((v - a) / (b - a)),
    lerp = (a, b, t) => a + (b - a) * t,
    soft = t => t * t * (3 - 2 * t),
    out = t => 1 - (1 - t) ** 3,
    /* Place in the page, whatever the transforms */
    topOf = el => {
      let y = 0;
      for (; el; el = el.offsetParent) y += el.offsetTop;
      return y;
    };

  /* Titles are cut into letters here rather than in the page, where search engines would read them twice. */
  for (const el of $$('.lit')) {
    const title = el.parentElement;
    title.setAttribute('aria-label', title.textContent.trim());
    let i = 0;
    const words = el.textContent.split(' ').map(word => {
      const w = document.createElement('span');
      for (const c of word) {
        const letter = document.createElement('i');
        letter.textContent = c;
        letter.style = `--i:${i};--g:var(--g${i++ % 5})`;
        w.append(letter);
      }
      return w;
    });
    el.replaceChildren(...words.flatMap((w, n) => (n ? [' ', w] : [w])));
  }

  const stage = $('.stage'),
    say = $('.hero .say'),
    mana = $('.hero .mana'),
    hint = $('.hero .hint'),
    cast = $('.hero .cast'),
    halo = $('.halo'),
    rose = $('#rose'),
    travel = $('.travel'),
    card = $('div', travel),
    finder = $('#find'),
    lost = $('[data-id="arcbound-whelp"]', finder),
    slot = lost.parentElement,
    last = $('.get .last'),
    end = $('.get');
  const windows = [rose, last].map(el => ({ rings: $$('.ring', el), back: $('.rose > i', el) }));
  const panes = $$('.pane').map(el => ({
    el,
    shards: $$('.shards i', el).map(s => [s, s.dataset.from.split(',').map(Number)]),
    seam: $('.shards b', el),
    title: $('.lit', el),
    demo: $('.say', el).nextElementSibling,
  }));
  for (const p of panes) p.demo.classList.add('opens');
  const titles = [...panes.map(p => p.title), ...$$('.own .lit, .get .lit')].map(el => ({ el }));

  let vh, vw, center, seed, size;
  function measure() {
    vh = innerHeight;
    vw = root.clientWidth;
    stage.run = stage.offsetHeight - vh;
    // Where the heart of the window is on the first screen
    let x = 0,
      y = 0;
    for (let el = rose; el && el !== stage.firstElementChild; el = el.offsetParent) ((x += el.offsetLeft), (y += el.offsetTop));
    center = [x + rose.offsetWidth / 2, y + rose.offsetHeight / 2];
    seed = (rose.offsetWidth * 0.05) / 240;
    size = Math.min(1.25, (vh * 0.5) / 335, (vw * 0.62) / 240);
    slot.at = topOf(slot);
    for (const p of panes) {
      p.top = topOf(p.el);
      p.h = p.el.offsetHeight;
      p.demoTop = topOf(p.demo);
      p.demoH = p.demo.offsetHeight;
    }
    for (const t of titles) t.top = topOf(t.el);
    end.top = topOf(end);
    end.h = end.offsetHeight;
    end.max = root.scrollHeight - vh;
  }

  /* The camera is `cam` deep in the window; the rim is the closest to us. */
  const DEPTH = [1, 1.2, 1.42, 1.72, 2.05, 2.4],
    SPIN = [70, -55, 90, -40, 65, 0];
  function dive({ rings, back }, cam, px = 0, py = 0) {
    rings.forEach((r, i) => {
      const gap = DEPTH[i] - cam,
        shown = gap > 0.06;
      r.style.visibility = shown ? '' : 'hidden';
      if (!shown) return;
      const s = DEPTH[i] / gap / r.style.getPropertyValue('--m'),
        near = (2.6 - DEPTH[i]) * 9;
      r.style.transform = `translate(${px * near}px, ${py * near}px) scale(${s}) rotate(${(SPIN[i] * cam) / DEPTH[i]}deg)`;
      r.style.opacity = part(gap, 0.06, 0.3);
    });
    back.style.opacity = 1 - part(cam, 0, 0.35);
  }

  let s = scrollY, // the scroll, smoothed
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    landed = false,
    running = false;

  function hero() {
    const p = clamp(s / stage.run);
    if (s > stage.run + vh && travel.hidden && stage.gone) return;
    stage.gone = s > stage.run + vh;
    const going = p > 0.004,
      go = soft(part(p, 0, 0.45));
    root.classList.toggle('going', going);
    say.style.transform = `translateX(${-go * vw * 0.4}px)`;
    say.style.opacity = 1 - part(p, 0.04, 0.3);
    say.style.visibility = p > 0.3 ? 'hidden' : '';
    mana.style.opacity = hint.style.opacity = 1 - part(p, 0, 0.14);
    mana.style.visibility = p > 0.14 ? 'hidden' : '';
    cast.style.opacity = 1 - part(p, 0, 0.4);
    const dx = (vw / 2 - center[0]) * go,
      dy = (vh / 2 - center[1]) * go;
    rose.style.transform = `translate(${dx}px, ${dy}px)`;
    dive(windows[0], soft(part(p, 0, 0.8)) * 2.6, px, py);
    halo.style.opacity = 0.55 * part(p, 0.12, 0.6);
    halo.style.transform = `scale(${lerp(0.4, 1.25, p)}) rotate(${p * 200}deg)`;
    fall(p, going, center[0] + dx, center[1] + dy);
  }
  /* The card at the heart of the window grows, turns over, then falls into the red box. */
  function fall(p, going, x, y) {
    const from = stage.run,
      to = Math.max(from + vh * 0.5, slot.at - vh * 0.66),
      q = part(s, from, to);
    travel.hidden = !going || q >= 1;
    if (q >= 1 && !landed) {
      landed = true;
      dispatchEvent(new Event('landed'));
      drop();
    }
    if (travel.hidden) return;
    const grow = part(p, 0, 0.82),
      turn = 180 * (1 - soft(part(p, 0.42, 0.84)));
    let w = seed * (size / seed) ** soft(grow),
      tilt = Math.sin(p * Math.PI) * -7;
    if (q > 0) {
      const b = slot.getBoundingClientRect(),
        k = soft(q),
        big = b.width * 0.38 * 1.12;
      x = lerp(x, b.left + lost.offsetLeft + b.width * 0.19, k);
      y = lerp(y, b.top + lost.offsetTop + b.width * (0.265 - 0.27), k) - Math.sin(q * Math.PI) * vh * 0.06;
      w = lerp(w, big / 240, k);
      tilt = Math.sin(q * Math.PI * 2) * 13;
    }
    travel.style.transform = `translate(${x}px, ${y}px) scale(${w}) rotate(${tilt}deg)`;
    card.style.transform = `rotateY(${turn + Math.sin(q * Math.PI) * 28}deg) rotateX(${Math.sin(q * Math.PI) * -22}deg)`;
  }
  function drop() {
    const w = slot.clientWidth / 100;
    lost.animate(
      [
        { opacity: 1, transform: `translateY(${-27 * w}px) scale(1.12)`, zIndex: 1 },
        { opacity: 1, transform: `translateY(${26 * w}px)`, zIndex: 1 },
      ],
      { duration: 420, easing: 'cubic-bezier(0.5, 0, 0.9, 0.5)' },
    );
    const pocket = slot.nextElementSibling;
    pocket.animate([{ translate: '0' }, { translate: '0 9px' }, { translate: '0 -3px' }, { translate: '0' }], {
      duration: 420,
      delay: 330,
      easing: 'ease-out',
    });
  }

  function pane(p) {
    const view = s + vh;
    if (view < p.top - 80 || s > p.top + p.h) return;
    const t = part(view, p.top, p.top + vh * 0.72);
    if (t !== p.t) {
      p.t = t;
      p.shards.forEach(([el, [x, y, i]], n) => {
        const k = 1 - out(part(t, n * 0.05, 0.7 + n * 0.05));
        el.style.transform = k ? `translate(${x * k * 46}%, ${(y * 34 + 30) * k}%) rotate(${x * k * (9 + i * 5)}deg)` : '';
      });
      if (p.seam) p.seam.style.transform = `translateY(${(soft(part(t, 0.55, 1)) - 1) * 100}%)`;
    }
    const d = part(view, p.demoTop + vh * 0.04, p.demoTop + Math.min(p.demoH, vh) * 0.62 + vh * 0.04);
    if (d !== p.d) {
      p.d = d;
      const k = 1 - out(d);
      p.demo.style.transformOrigin = OPEN[p.demo.id]?.[0] ?? '100% 50%';
      p.demo.style.willChange = k ? 'transform' : '';
      p.demo.style.transform = k ? (OPEN[p.demo.id]?.[1] ?? casement)(k) : '';
    }
  }
  const casement = k => `translateX(${k * 7}%) rotateY(${-k * 58}deg)`,
    OPEN = {
      start: ['50% 100%', k => `translateY(${k * 60}px) rotateX(${k * 34}deg) scale(${1 - k * 0.08})`],
      phone: ['50% 100%', k => `translateY(${k * 46}%) rotate(${k * 13}deg)`],
    };

  let before = 0;
  function frame(now) {
    // The same pace whatever the screen: 60 or 120 images per second, or a slow computer
    const dt = before ? Math.min(100, now - before) / 16.7 : 1,
      y = scrollY,
      d = y - s;
    before = now;
    // A long jump is not replayed
    s = Math.abs(d) > vh * 3 ? y : Math.abs(d) < 0.4 ? y : s + d * (1 - 0.83 ** dt);
    px += (mx - px) * (1 - 0.91 ** dt);
    py += (my - py) * (1 - 0.91 ** dt);
    hero();
    for (const p of panes) pane(p);
    for (const t of titles)
      if (!t.on && s + vh * 0.74 > t.top) {
        t.on = true;
        t.el.classList.add('on');
      }
    if (s + vh > end.top) {
      const goal = Math.min(end.max - 4, end.top + end.h / 2 - vh / 2),
        k = part(s, end.top - vh * 0.85, goal);
      dive(windows[1], (1 - out(k)) * 2.3);
    }
    if (s !== y || Math.abs(mx - px) + Math.abs(my - py) > 0.002) requestAnimationFrame(frame);
    else {
      running = false;
      before = 0;
    }
  }
  const wake = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  };

  measure();
  new ResizeObserver(() => {
    measure();
    for (const p of panes) p.t = p.d = null;
    wake();
  }).observe(document.body);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => (measure(), wake()));
  if (matchMedia('(hover: hover)').matches)
    $('.hero').addEventListener('pointermove', e => {
      mx = e.clientX / vw - 0.5;
      my = e.clientY / vh - 0.5;
      wake();
    });
  // The keyboard never lands on something that has flown away
  $('.hero').addEventListener('focusin', () => scrollY > stage.run * 0.1 && scrollTo({ top: 0, behavior: 'instant' }));
  // The first title lights up with the window
  setTimeout(() => $('h1 .lit').classList.add('on'), 250);
  if (s > stage.run + vh) landed = true;
  wake();
  if (landed) queueMicrotask(() => dispatchEvent(new Event('landed')));
}
