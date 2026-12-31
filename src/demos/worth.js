/* Every card is a pane of glass as tall as its price. The slider takes them from the most expensive one. */
import { $, $$, calm, cards, fill, GLASS, lang, money, text, tween, whenSeen } from './kit.js';

const t = text.worth,
  box = $('#worth'),
  title = $('h3', box),
  bars = $('.bars', box),
  range = $('input', box),
  big = $('.big', box),
  all = [...cards.values()].filter(c => c.loc).sort((a, b) => b.eur - a.eur),
  total = all.reduce((s, c) => s + c.eur, 0),
  sums = all.reduce((l, c) => [...l, (l.at(-1) ?? 0) + c.eur], []),
  half = sums.findIndex(s => s >= total / 2) + 1,
  percent = v => new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 0 }).format(v);
let stop = () => {},
  shown = 0;

const glass = c => {
  const k = [...(c.colors || 'C')].map(x => GLASS[x]);
  return k.length > 1 ? `linear-gradient(${k[0]} 50%,${k[1]} 50%)` : k[0];
};
bars.innerHTML = all.map(c => `<i style="--h:${(c.eur / all[0].eur).toFixed(4)};--g:${glass(c)}"></i>`).join('');
const panes = $$('i', bars);
range.max = all.length;

function show(n) {
  if (n === shown) return;
  shown = n;
  const c = all[n - 1],
    part = percent(sums[n - 1] / total);
  panes.forEach((p, i) => {
    p.classList.toggle('on', i < n);
    p.classList.toggle('at', i === n - 1);
  });
  title.textContent =
    n === half
      ? fill(t.half, n, all.length)
      : n === all.length
        ? fill(t.all, n, money(total))
        : fill(t.part[n > 1 ? 1 : 0], n, part);
  range.value = n;
  range.style.setProperty('--p', (n - 1) / (all.length - 1));
  range.setAttribute('aria-valuetext', title.textContent);
  $('.which b', box).textContent = c.name;
  $('.which em', box).textContent = money(c.eur);
  const img = new Image(240, 335);
  img.className = 'card';
  img.alt = '';
  img.src = c.big;
  // The picture stays until the next one is ready
  img.decode().then(
    () => shown === n && big.replaceChildren(img),
    () => {},
  );
}
const pick = n => {
  stop();
  title.setAttribute('aria-live', 'off'); // the slider says it already
  show(n);
};
range.addEventListener('input', () => pick(+range.value));
bars.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = bars.getBoundingClientRect();
  pick(Math.max(1, Math.min(all.length, Math.ceil(((e.clientX - r.left) / r.width) * all.length))));
});
show(calm ? half : 1);
if (calm) box.classList.add('seen');
else
  whenSeen(box, () => {
    box.classList.add('seen');
    stop = tween(1500, x => show(Math.max(1, Math.round(1 + (half - 1) * x))));
  });
