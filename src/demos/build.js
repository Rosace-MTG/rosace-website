/* A deck that lacks nine cards: pick them, and the curve and the roles follow. */
import { $, $$, burst, calm, cards, EASE, entrance, esc, face, fill, flip, fly, money, places, plural, text } from './kit.js';

const t = text.build,
  box = $('#build'),
  hand = $('.hand', box),
  deck = $('.deck', box),
  list = $('ul', deck),
  TOTAL = 100,
  START = 91,
  CURVE = [0, 19, 17, 15, 9, 3, 1, 2], // the deck of the screenshots
  // Role: how many it has, how many it aims for, and what is suggested; own cards first
  ROLES = {
    mana: [8, 10, ['ruby-medallion', 'strike-it-rich', 'high-tide', 'sol-ring', 'arcane-signet']],
    lands: [25, 37, ['fabled-passage', 'bloodstained-mire', 'polluted-delta', 'three-tree-city', 'island', 'mountain']],
    draw: [22, 10, ['fact-or-fiction', 'thieving-magpie', 'kitsa-otterball-elite']],
  };
let role = 'mana',
  picked = [];
const roleOf = id => Object.keys(ROLES).find(r => ROLES[r][2].includes(id)),
  isLand = id => roleOf(id) === 'lands';

$('.curve', deck).innerHTML = CURVE.map((_, i) => `<div><b></b><i></i><span>${i < 7 ? i : '7+'}</span></div>`).join('');

function numbers() {
  const left = TOTAL - START - picked.length,
    curve = [...CURVE];
  for (const id of picked) if (!isLand(id)) curve[Math.min(7, cards.get(id).mv)]++;
  $('.n', deck).textContent = fill(t.of, START + picked.length);
  $('.state', deck).textContent = !left ? t.full : picked.length ? plural(t.left, left) : t.empty;
  deck.classList.toggle('full', !left);
  $$('.curve div', deck).forEach((d, i) => {
    $('b', d).textContent = curve[i] || '';
    d.style.setProperty('--h', curve[i] / 22);
  });
  for (const b of $$('.roles button', box)) {
    const [has, aim] = ROLES[b.dataset.role],
      n = has + picked.filter(id => roleOf(id) === b.dataset.role).length;
    $('b', b).textContent = `${n} / ${aim}`;
    b.style.setProperty('--p', Math.min(1, n / aim));
    b.classList.toggle('ok', n >= aim);
    b.setAttribute('aria-pressed', String(b.dataset.role === role));
  }
}
const where = c => (c.loc ? places[c.loc] : `<em>${fill(t.buy, money(c.eur))}</em>`);
function draw() {
  const ids = ROLES[role][2].filter(id => !picked.includes(id));
  hand.innerHTML = ids.length
    ? ids
        .map(id => {
          const c = cards.get(id);
          return `<button type="button" data-key="${id}" ><span class="sr">${esc(fill(t.add, c.name))}, </span>${face(c)}<span>${where(c)}</span></button>`;
        })
        .join('')
    : `<p>${t.taken}</p>`;
}
function rows() {
  list.innerHTML = picked
    .map(id => {
      const c = cards.get(id);
      return `<li data-key="${id}">${face(c)}<div><b>${esc(c.name)}</b><span>${where(c)}</span></div><button type="button" aria-label="${esc(fill(t.off, c.name))}">×</button></li>`;
    })
    .join('');
}
/* What has to be bought joins the shopping list of the next pane. */
const tell = () => dispatchEvent(new CustomEvent('deck', { detail: picked.filter(id => !cards.get(id).loc) }));

function add(id, from) {
  if (picked.length >= TOTAL - START || picked.includes(id)) {
    if (!calm) deck.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], 220);
    return;
  }
  const img = $(`[data-key="${id}"] img`, hand),
    rect = from ?? img.getBoundingClientRect();
  picked.unshift(id);
  flip(hand, draw);
  flip(list, rows);
  list.scrollTop = 0;
  const thumb = $(`[data-key="${id}"] img`, list),
    to = thumb.getBoundingClientRect();
  if (!calm) {
    thumb.style.opacity = 0;
    fly(img, rect, to, { ms: 420, fade: false }).then(() => (thumb.style.opacity = ''));
  }
  numbers();
  tell();
  if (picked.length === TOTAL - START) burst(deck);
  // The keyboard goes on with the next card
  if (document.activeElement === document.body) $('button', hand)?.focus({ preventScroll: true });
}

$('.roles', box).addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  role = b.dataset.role;
  flip(hand, draw);
  numbers();
});
list.addEventListener('click', e => {
  const li = e.target.closest('button')?.closest('li');
  if (!li) return;
  picked = picked.filter(id => id !== li.dataset.key);
  role = roleOf(li.dataset.key);
  flip(list, rows);
  flip(hand, draw);
  numbers();
  tell();
});

/* Click, or drag with a mouse. */
let drag = null,
  dragged = false;
hand.addEventListener('pointerdown', e => {
  const b = e.target.closest('button');
  dragged = false;
  if (!b || e.pointerType !== 'mouse' || e.button) return;
  drag = { b, x: e.clientX, y: e.clientY, rect: $('img', b).getBoundingClientRect(), copy: null };
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.copy) {
    if (Math.hypot(dx, dy) < 6) return;
    const { rect } = drag;
    drag.copy = $('img', drag.b).cloneNode();
    drag.copy.style.cssText = `position:fixed;z-index:50;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:auto;pointer-events:none`;
    document.body.append(drag.copy);
    drag.b.classList.add('gone');
    document.documentElement.classList.add('dragging');
    dragged = true;
  }
  drag.copy.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-8, Math.min(8, dx / 40))}deg) scale(1.04)`;
  deck.classList.toggle('over', deck.contains(document.elementFromPoint(e.clientX, e.clientY)));
});
async function drop(e) {
  if (!drag) return;
  const { b, copy, rect } = drag;
  drag = null;
  if (!copy) return;
  document.documentElement.classList.remove('dragging');
  const over = e.type === 'pointerup' && deck.classList.contains('over');
  deck.classList.remove('over');
  if (over) {
    const r = copy.getBoundingClientRect();
    copy.remove();
    b.classList.remove('gone');
    add(b.dataset.key, r);
  } else {
    if (!calm) await copy.animate([{ transform: copy.style.transform }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }).finished;
    copy.remove();
    b.classList.remove('gone');
  }
}
addEventListener('pointerup', drop);
addEventListener('pointercancel', drop);
hand.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && !dragged) add(b.dataset.key);
  dragged = false;
});

draw();
numbers();
/* The suggestions are dealt, the curve rises. */
entrance(box, () => {
  const from = deck.getBoundingClientRect();
  $$('button', hand).forEach((b, i) => {
    const r = b.getBoundingClientRect();
    b.animate(
      [{ opacity: 0, transform: `translate(${from.left - r.left}px, ${from.top + 80 - r.top}px) rotate(${24 - i * 9}deg) scale(0.6)` }, { opacity: 1, offset: 0.3 }, {}],
      { duration: 750, delay: 120 + i * 95, easing: EASE, fill: 'backwards' },
    );
  });
});
