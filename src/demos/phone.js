/* The tabs of the phone work. */
import { $, $$, calm, EASE, wait, whenSeen } from './kit.js';

const box = $('#phone'),
  pages = $$('.view img', box),
  tabs = $$('.tabs button', box);
let at = 0;
function open(i) {
    if (i === at) return;
    const side = Math.sign(i - at);
    pages.forEach((p, j) => {
      p.loading = 'eager';
      p.classList.toggle('on', j === i);
      p.alt = j === i ? tabs[i].getAttribute('aria-label') : '';
    });
    tabs.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
    if (!calm)
      pages[i].animate([{ opacity: 0, transform: `translateX(${side * 90}px)` }, {}], { duration: 420, easing: EASE });
    at = i;
}
let mine = false; // the visitor has taken the phone
tabs.forEach((b, i) =>
  b.addEventListener('click', () => {
    mine = true;
    open(i);
  }),
);
/* A short tour, until the visitor touches it. */
if (!calm)
  whenSeen($('.phone', box), async () => {
    for (const i of [1, 2, 4, 0]) {
      await wait(1100);
      if (mine) return;
      tabs[i].classList.add('tap');
      await wait(180);
      if (!mine) open(i);
      await wait(320);
      tabs[i].classList.remove('tap');
    }
  }, 0.6);
