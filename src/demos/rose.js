/* The rose window of the first screen: its colors can be changed, and the light it throws follows. */
import { light, rings } from '../lib/glass.js';
import { $, $$, calm, EASE, tween } from './kit.js';

const layers = $$('#rose .ring'),
  halo = $('.halo'),
  lights = $$('.cast i'),
  buttons = $$('.mana button'),
  isOn = b => b.getAttribute('aria-pressed') === 'true';
let shares = buttons.map(b => [b.dataset.k, 1 / buttons.length]),
  stop = () => {};

function turnTo(on) {
  const from = shares,
    to = buttons.map(b => [b.dataset.k, on.includes(b) ? 1 / on.length : 0]),
    cut = to.map(([k, v], i) => [k, v || from[i][1]]);
  stop();
  stop = tween(850, t => {
    shares = to.map(([k, v], i) => [k, from[i][1] + (v - from[i][1]) * t]);
    rings(
      shares.filter(x => x[1] > 0.002),
      { cut },
    ).forEach((svg, i) => (layers[i].innerHTML = svg));
  });
  // A wave from the heart to the rim
  if (!calm)
    layers.toReversed().forEach((l, i) =>
      l.animate([{ scale: 1 }, { scale: 1.05 + i * 0.012 }, { scale: 1 }], { duration: 520, delay: i * 45, easing: EASE }),
    );
  halo.style.background = light(to.filter(x => x[1]));
  // The other layer takes the new colors, then comes through
  const [shown, next] = lights[0].classList.contains('on') ? lights : lights.toReversed();
  next.style.background = light(to.filter(x => x[1]));
  next.classList.add('on');
  shown.classList.remove('on');
}
for (const b of buttons)
  b.addEventListener('click', () => {
    if (isOn(b) && buttons.filter(isOn).length === 1) return;
    b.setAttribute('aria-pressed', String(!isOn(b)));
    turnTo(buttons.filter(isOn));
  });

/* The light on the floor slides when the visitor moves. */
const hero = $('.hero'),
  cast = $('.cast');
if (!calm && matchMedia('(hover: hover)').matches)
  hero.addEventListener('pointermove', e => {
    cast.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
    cast.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
  });

/* On a computer, the first button downloads the right installer. */
const link = $('#download'),
  ua = navigator.userAgent,
  system =
    navigator.maxTouchPoints > 1 && /Mac/.test(ua) ? null : /Windows NT/.test(ua) ? 'win' : /Macintosh/.test(ua) ? 'mac' : null,
  url = system && link.dataset[system];
if (url) {
  link.href = url;
  link.textContent = link.dataset.for.replace('{0}', system === 'win' ? 'Windows' : 'macOS');
}
