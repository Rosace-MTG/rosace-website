/* Stained glass drawn from the colors of a set of cards: the more cards of a color, the more glass it gets.
   The same cards always give the same window, so nothing moves when a page is redrawn. */

const LEAD = '#120d1a',
  MILK = '#f5ecd8',
  AMBER = '#f2a71b';
/* The five colors in the order of the color wheel, then what has none. */
export const GLASS = { W: '#e9d9a6', U: '#2358d8', B: '#6b3fa0', R: '#d4213d', G: '#128a56', C: '#8f88a0' };
const WHEEL = Object.keys(GLASS);

const mix = (a, b, t) =>
  '#' +
  [1, 3, 5]
    .map(i => {
      const x = parseInt(a.slice(i, i + 2), 16),
        y = parseInt(b.slice(i, i + 2), 16);
      return Math.round(x + (y - x) * t)
        .toString(16)
        .padStart(2, '0');
    })
    .join('');
/* Repeatable random numbers, from a text. */
function random(seed) {
  let h = 1779033703;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 3432918353);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/* No two panes come out of the oven alike. */
const tint = (rnd, k, range = 0.24) => {
  const t = (rnd() * 2 - 1) * range;
  return mix(GLASS[k], t > 0 ? '#ffffff' : LEAD, Math.abs(t));
};

/* How many cards of each color. A card of two colors counts for half in each; without any card, one share each. */
export function colorShares(list) {
  const n = new Map(WHEEL.map(k => [k, 0]));
  for (const [colors, qty] of list) {
    const own = [...(colors || [])].filter(k => n.has(k) && k !== 'C');
    for (const k of own.length ? own : ['C']) n.set(k, n.get(k) + qty / (own.length || 1));
  }
  const total = [...n.values()].reduce((a, b) => a + b, 0);
  return total
    ? [...n].filter(([, v]) => v > 0).map(([k, v]) => [k, v / total])
    : WHEEL.slice(0, 5).map(k => [k, 1 / 5]);
}
/* Shares out n pieces, at least one per color. */
export function deal(shares, n) {
  const out = shares.map(([k, v]) => [k, Math.max(1, Math.floor(v * n))]);
  let left = n - out.reduce((t, x) => t + x[1], 0);
  while (left) {
    // The color furthest from its share gives or takes one
    const gap = x => x[1] - shares.find(s => s[0] === x[0])[1] * n,
      can = left > 0 ? out : out.filter(x => x[1] > 1);
    if (!can.length) break;
    can.sort((a, b) => (left > 0 ? gap(a) - gap(b) : gap(b) - gap(a)))[0][1] += Math.sign(left);
    left -= Math.sign(left);
  }
  return out;
}

/* A wide window for the top of a page. */
export function band(shares, seed) {
  const rnd = random(seed),
    W = 1200,
    H = 160,
    panes = [];
  let x = 0;
  for (const [k, n] of deal(shares, 20)) {
    const widths = Array.from({ length: n }, () => 0.65 + rnd() * 0.7),
      unit = ((W / 20) * n) / widths.reduce((a, b) => a + b, 0);
    for (const w of widths) {
      const a = x,
        b = (x += w * unit),
        y = 26 + rnd() * 96,
        z = y + 10 + rnd() * 12,
        [l, r] = rnd() > 0.5 ? [y, z] : [z, y],
        at = v => v.toFixed(1);
      panes.push(
        `<path d="M${at(a)},0H${at(b)}V${at(r)}L${at(a)},${at(l)}Z" fill="${tint(rnd, k)}"/>`,
        `<path d="M${at(a)},${at(l)}L${at(b)},${at(r)}V${H}H${at(a)}Z" fill="${mix(tint(rnd, k), LEAD, 0.38)}"/>`,
      );
    }
  }
  return `<svg class="glass" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><g stroke="${LEAD}" stroke-width="4">${panes.join('')}</g></svg>`;
}

/* A rose window: each color takes its share of the circle. "names" gives a tooltip to each sector. */
export function rose(shares, names) {
  const R = 200,
    pt = (r, a) => {
      const t = ((a - 90) * Math.PI) / 180;
      return `${(R + r * Math.cos(t)).toFixed(1)},${(R + r * Math.sin(t)).toFixed(1)}`;
    },
    ring = (r, s, a, b) => {
      // An arc cannot go all the way round: a single color is drawn as two halves
      const m = (a + b) / 2;
      return `M${pt(r, a)}A${r},${r} 0 0 1 ${pt(r, m)}A${r},${r} 0 0 1 ${pt(r, b)}L${pt(s, b)}A${s},${s} 0 0 0 ${pt(s, m)}A${s},${s} 0 0 0 ${pt(s, a)}Z`;
    },
    rnd = random('rose'),
    path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  let a = 0;
  const sectors = shares.map(([k, v]) => {
    const size = v * 360,
      part = [],
      split = (n, f) => {
        for (let i = 0; i < n; i++) f(a + (size * i) / n, size / n);
      },
      count = at => Math.max(1, Math.round(size / at));
    split(count(6), (b, w) => part.push(path(ring(186, 197, b, b + w), tint(rnd, k, 0.34))));
    split(count(18), (b, w) => {
      const r = Math.min(20, ((161 * w * Math.PI) / 360) * 0.9),
        [x, y] = pt(161, b + w / 2).split(',');
      part.push(
        path(ring(136, 186, b, b + w), mix(tint(rnd, k, 0.1), LEAD, 0.45)),
        `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${tint(rnd, k)}"/>`,
        r > 7 ? `<circle cx="${x}" cy="${y}" r="${(r * 0.45).toFixed(1)}" fill="${rnd() > 0.5 ? AMBER : MILK}"/>` : '',
      );
    });
    split(count(9), (b, w) => part.push(path(ring(124, 136, b, b + w), tint(rnd, k, 0.3))));
    split(count(36), (b, w) => {
      const m = b + w / 2,
        h = Math.min(w, 60),
        petal = (r, s, t) =>
          `M${pt(r, m - h * s)}Q${pt(t * 0.8, m - h * s * 1.45)} ${pt(t, m)}Q${pt(t * 0.8, m + h * s * 1.45)} ${pt(r, m + h * s)}Z`;
      part.push(
        path(ring(60, 124, b, b + w), mix(tint(rnd, k, 0.08), LEAD, 0.42)),
        path(petal(60, 0.4, 121), tint(rnd, k, 0.14)),
        path(petal(60, 0.18, 98), mix(GLASS[k], '#ffffff', 0.45)),
        path(ring(27, 60, b, b + w), tint(rnd, k, 0.22)),
      );
    });
    a += size;
    return `<g>${names ? `<title>${names(k, v)}</title>` : ''}${part.join('')}</g>`;
  });
  return `<svg class="rose" viewBox="0 0 400 400" aria-hidden="true"><g stroke="${LEAD}" stroke-width="3.2" stroke-linejoin="round"><circle cx="200" cy="200" r="198" fill="${LEAD}"/>${sectors.join('')}<circle cx="200" cy="200" r="27" fill="${AMBER}"/><rect x="190" y="186" width="20" height="28" rx="2.5" fill="${MILK}"/></g></svg>`;
}

/* A thin strip of glass, in the same proportions. */
export const strip = shares =>
  `<span class="glaze" aria-hidden="true">${shares.map(([k, v]) => `<i style="flex-grow:${v.toFixed(3)};background:${GLASS[k]}"></i>`).join('')}</span>`;

/* Under a card: a short line of glass in the colors of its identity, which lights up when the card is pointed at. */
export function hue(colors) {
  const own = WHEEL.filter(k => k !== 'C' && colors?.includes(k)),
    list = own.length ? own : ['C'],
    step = 100 / list.length;
  return `<i class="hue" aria-hidden="true" style="--n:${list.length};--h:linear-gradient(90deg,${list
    .map((k, n) => `var(--${k}) ${+(n * step).toFixed(1)}% ${+((n + 1) * step).toFixed(1)}%`)
    .join(',')})"></i>`;
}
