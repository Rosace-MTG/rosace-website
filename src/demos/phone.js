/* The tabs of the phone work. */
import { $, $$, calm, EASE } from './kit.js';

const box = $('#phone'),
  pages = $$('.view img', box),
  tabs = $$('.tabs button', box);
let at = 0;
tabs.forEach((b, i) =>
  b.addEventListener('click', () => {
    if (i === at) return;
    const side = Math.sign(i - at);
    pages.forEach((p, j) => {
      p.loading = 'eager';
      p.classList.toggle('on', j === i);
      p.alt = j === i ? b.getAttribute('aria-label') : '';
    });
    tabs.forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
    if (!calm)
      pages[i].animate([{ opacity: 0, transform: `translateX(${side * 28}px)` }, {}], { duration: 260, easing: EASE });
    at = i;
  }),
);
