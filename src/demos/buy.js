/* One shopping list for several decks. */
import { $, $$, burst, calm, cards, count, EASE, entrance, esc, face, fill, flip, fly, money, plural, text, wait } from './kit.js';

const t = text.buy,
  box = $('#buy'),
  list = $('.wants', box),
  sum = $('.sum', box),
  [all, copy, got] = ['.all', '.copy', '.got'].map(s => $(s, box)),
  start = () => ({
    adeliz: { 'rhystic-study': 1, 'steam-vents': 1 },
    burn: { 'goblin-guide': 4, 'monastery-swiftspear': 4, 'lava-spike': 4 },
    frogs: { 'clement-the-worrywort': 1, 'pond-prophet': 1, 'sol-ring': 1 },
  }),
  on = new Set(['adeliz', 'burn', 'frogs']),
  ticked = new Set();
let decks = start(),
  chosen = []; // what the deck of the pane above needs

const costOf = want => Object.entries(want).reduce((s, [id, q]) => s + q * cards.get(id).eur, 0),
  sizeOf = want => Object.values(want).reduce((a, b) => a + b, 0);
/* The cards of the decks that are on, the cheapest first. */
function wanted() {
  const out = new Map();
  for (const d of on)
    for (const [id, q] of Object.entries(decks[d])) {
      const x = out.get(id) ?? { id, q: 0, for: [] };
      x.q += q;
      x.for.push(d);
      out.set(id, x);
    }
  return [...out.values()].sort((a, b) => cards.get(a.id).eur - cards.get(b.id).eur);
}
function draw() {
  const items = wanted(),
    want = Object.fromEntries(items.map(x => [x.id, x.q])),
    empty = Object.values(decks).every(d => !sizeOf(d));
  for (const id of ticked) if (!want[id]) ticked.delete(id);
  flip(list, () => {
    list.innerHTML = items.length
      ? items
          .map(({ id, q, for: f }) => {
            const c = cards.get(id);
            return `<li data-key="${id}"><label><input type="checkbox"${ticked.has(id) ? ' checked' : ''}>${face(c)}<span class="q">${q} ×</span><span class="name"><b>${esc(c.name)}</b><small>${f.map(d => t.decks[d]).join(' + ')}</small></span><em>${money(c.eur)}</em></label></li>`;
          })
          .join('')
      : `<li class="none">${on.size ? t.nothing : t.off}${empty ? ` <button type="button">${t.again}</button>` : ''}</li>`;
  });
  for (const b of $$('.decks button', box)) {
    const d = decks[b.dataset.deck],
      n = sizeOf(d);
    b.setAttribute('aria-checked', String(on.has(b.dataset.deck)));
    $('span', b).textContent = n ? plural(t.missing, n, money(costOf(d))) : t.done;
  }
  $('b', sum).textContent = fill(t.total, plural(text.cards, sizeOf(want)));
  $('em', sum).hidden = !items.length;
  count($('em', sum), costOf(want), v => fill(t.about, money(v)));
  ticks();
}
function ticks() {
  const items = wanted();
  got.disabled = !ticked.size;
  copy.disabled = all.disabled = !items.length;
  all.textContent = items.length && ticked.size === items.length ? t.none : t.all;
}

$('.decks', box).addEventListener('click', e => {
  const d = e.target.closest('button')?.dataset.deck;
  if (!d) return;
  if (!on.delete(d)) on.add(d);
  draw();
});
list.addEventListener('change', e => {
  const id = e.target.closest('li').dataset.key;
  if (e.target.checked) ticked.add(id);
  else ticked.delete(id);
  ticks();
});
list.addEventListener('click', e => {
  if (!e.target.closest('.none button')) return;
  decks = start();
  for (const id of chosen) decks.adeliz[id] = 1;
  draw();
});
all.addEventListener('click', () => {
  const items = wanted(),
    tick = ticked.size < items.length;
  ticked.clear();
  if (tick) for (const x of items) ticked.add(x.id);
  for (const i of $$('input', list)) i.checked = tick;
  ticks();
});
copy.addEventListener('click', async () => {
  const items = wanted().filter(x => !ticked.size || ticked.has(x.id));
  try {
    await navigator.clipboard.writeText(items.map(x => `${x.q} ${cards.get(x.id).name}`).join('\n'));
    copy.textContent = t.copied;
    await wait(1800);
    copy.textContent = t.copy;
  } catch {
    // No access to the clipboard: the button simply stays as it is
  }
});
/* The parcel is here: each card goes to the deck that was waiting for it. */
got.addEventListener('click', async () => {
  const items = wanted().filter(x => ticked.has(x.id));
  got.disabled = true;
  if (!calm)
    await Promise.all(
      items.map(async (x, i) => {
        const img = $(`[data-key="${x.id}"] img`, list),
          from = img.getBoundingClientRect(),
          view = list.getBoundingClientRect(),
          to = $(`[data-deck="${x.for[0]}"] i`, box).getBoundingClientRect();
        if (from.bottom < view.top || from.top > view.bottom) return; // scrolled out of the list
        await wait(i * 60);
        img.style.opacity = 0;
        await fly(img, from, { left: to.left + 8, top: to.top - 6, width: from.width * 0.6 }, { ms: 460 });
      }),
    );
  for (const x of items) for (const d of x.for) delete decks[d][x.id];
  ticked.clear();
  draw();
  if (Object.values(decks).every(d => !sizeOf(d))) burst(list);
});
addEventListener('deck', e => {
  for (const id of chosen) delete decks.adeliz[id];
  chosen = e.detail;
  for (const id of chosen) decks.adeliz[id] = 1;
  draw();
});
draw();
/* The three decks pour what they lack into one list. */
entrance(box, () => {
  const em = $('em', sum),
    total = +em.dataset.v;
  em.dataset.v = 0;
  count(em, total, v => fill(t.about, money(v)), 1300);
  $$('li', list).forEach((li, i) => {
    const d = wanted()[i].for[0],
      from = $(`[data-deck="${d}"]`, box).getBoundingClientRect(),
      r = li.getBoundingClientRect();
    li.animate([{ opacity: 0, transform: `translate(${(from.left - r.left) * 0.6}px, ${from.bottom - r.top}px) scale(0.7)` }, { opacity: 1, offset: 0.4 }, {}], {
      duration: 700,
      delay: 100 + i * 85,
      easing: EASE,
      fill: 'backwards',
    });
  });
});
