/* Type a name: the box that holds the card opens and the card comes out of it. */
import { $, $$, calm, cards, entrance, esc, face, fill, GLASS, plain, places, plural, text, wait, whenSeen } from './kit.js';

const box = $('#find'),
  input = $('input', box),
  hits = $('.hits', box),
  all = [...cards.values()].filter(c => c.loc),
  // In French, both names work, as in the app
  rank = (name, q) => (!name ? 9 : plain(name).startsWith(q) ? 0 : plain(name).split(/[^a-z0-9]+/).some(w => w.startsWith(q)) ? 1 : 9),
  idle = hits.innerHTML;
let found = [],
  at = 0,
  playing = false;

for (const place of $$('.place', box)) {
  const own = all.filter(c => c.loc === place.dataset.place),
    n = own.length,
    colors = own.flatMap(c => [...(c.colors || 'C')]).sort((a, b) => 'WUBRGC'.indexOf(a) - 'WUBRGC'.indexOf(b));
  $('.fan', place).innerHTML = own.map((c, i) => face(c, i < 4 ? '' : 'in')).join('');
  $$('img', place).forEach((img, i) => {
    img.dataset.id = own[i].id;
    img.style.setProperty('--i', i < 4 ? i : i % 4);
  });
  $('.pocket span', place).textContent = plural(text.cards, n);
  const stops = [...new Set(colors)].map(k => [k, colors.filter(x => x === k)]);
  let a = 0;
  $('.pocket', place).style.setProperty(
    '--strip',
    `linear-gradient(90deg,${stops
      .map(([k, l]) => `${GLASS[k]} ${a}% ${(a += (l.length / colors.length) * 100)}%`)
      .join(',')})`,
  );
}

function show() {
  const now = found[at];
  $$('li', hits).forEach((li, i) => li.classList.toggle('on', i === at));
  for (const place of $$('.place', box)) {
    place.classList.toggle('on', place.dataset.place === now?.loc);
    place.classList.toggle('off', !!now && place.dataset.place !== now.loc);
  }
  for (const img of $$('.fan img', box)) img.classList.toggle('up', img.dataset.id === now?.id);
}
function search() {
  const q = plain(input.value.trim());
  found = q
    ? all
        .map(c => [Math.min(rank(c.name, q), rank(c.fr, q)), c])
        .filter(x => x[0] < 9)
        .sort((a, b) => a[0] - b[0] || a[1].name.localeCompare(b[1].name))
        .slice(0, 3)
        .map(x => x[1])
    : [];
  at = 0;
  hits.innerHTML = found.length
    ? `<ul>${found.map(c => `<li>${face(c)}<b>${esc(c.name)}${rank(c.name, q) > 1 ? ` <i>${esc(c.fr)}</i>` : ''}</b><span>${places[c.loc]}</span></li>`).join('')}</ul>`
    : q
      ? `<p>${esc(fill(text.find.none, input.value.trim()))}</p>`
      : idle;
  show();
}
async function type(q) {
  playing = true;
  input.value = '';
  for (const c of q) {
    if (!calm) await wait(170);
    if (!playing) return;
    input.value += c;
    search();
  }
  playing = false;
}

input.addEventListener('input', () => {
  playing = false;
  search();
});
input.addEventListener('focus', () => (playing = false));
input.addEventListener('keydown', e => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step || !found.length) return;
  e.preventDefault();
  at = (at + step + found.length) % found.length;
  show();
});
hits.addEventListener('pointerover', e => {
  const i = $$('li', hits).indexOf(e.target.closest('li'));
  if (i < 0 || i === at) return;
  at = i;
  show();
});
hits.addEventListener('click', e => {
  const i = $$('li', hits).indexOf(e.target.closest('li'));
  if (i >= 0) ((at = i), show());
});
for (const b of $$('.try button', box))
  b.addEventListener('click', () => {
    input.value = b.textContent;
    playing = false;
    search();
  });
/* The shortcut of the app works here too. */
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    box.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    input.focus({ preventScroll: true });
    input.select();
  }
});
const demo = () => input.value || document.activeElement === input || type(text.find.queries[0]);
entrance($('.shelf', box));
/* The card of the first screen falls into its box (see motion.js), then the search finds it. */
if (document.documentElement.classList.contains('moves'))
  addEventListener('landed', () => setTimeout(demo, 650), { once: true });
else whenSeen(box, demo);
