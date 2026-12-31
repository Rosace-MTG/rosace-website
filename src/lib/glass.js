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

/* The rings, from the rim to the heart: radius of what each one draws, and how many times larger than needed it is
   drawn: the deeper a ring, the closer the camera will see it (see motion.js). */
const RINGS = [
  [200, 1],
  [188, 1.5],
  [138, 2],
  [126, 2.5],
  [62, 4],
  [30, 7],
];

/* A rose window: each color takes its share of the circle.
   cut:   the shares that decide how many pieces each color is cut into, when they differ from the ones drawn:
          the glass keeps its pieces while the shares move
   build: each piece gets what it takes to come and fit into place, from the heart outwards (see .rose in home.css) */
export function rings(shares, { cut = shares, build = false } = {}) {
  const R = 200,
    xy = (r, a) => {
      const t = ((a - 90) * Math.PI) / 180;
      return [R + r * Math.cos(t), R + r * Math.sin(t)];
    },
    pt = (r, a) =>
      xy(r, a)
        .map(v => v.toFixed(1))
        .join(),
    ring = (r, s, a, b) => {
      // An arc cannot go all the way round: a single color is drawn as two halves
      const m = (a + b) / 2;
      return `M${pt(r, a)}A${r},${r} 0 0 1 ${pt(r, m)}A${r},${r} 0 0 1 ${pt(r, b)}L${pt(s, b)}A${s},${s} 0 0 0 ${pt(s, m)}A${s},${s} 0 0 0 ${pt(s, a)}Z`;
    };
  let a = 0;
  const out = Array.from({ length: 5 }, () => []); // from the rim to the heart
  for (const [k, v] of shares) {
    const size = v * 360,
      full = (cut.find(x => x[0] === k)?.[1] ?? v) * 360,
      rnd = random('rose' + k), // the same glass for a color, whatever the others do
      way = random('way' + k), // apart, so that building it does not change its tints
      // Where a piece comes from: further out, a little turned
      from = (r, m) => {
        if (!build) return '';
        const [x, y] = xy(46 + r * 0.32, m);
        return ` style="--x:${(x - R).toFixed()}px;--y:${(y - R).toFixed()}px;--a:${((way() - 0.5) * 90).toFixed()}deg;--t:${Math.round(r * 4.2 + way() * 160)}ms"`;
      },
      path = (ring, d, fill, r, m) => out[ring].push(`<path d="${d}" fill="${fill}"${from(r, m)}/>`),
      split = (at, f) => {
        const n = Math.max(1, Math.round(full / at)),
          w = size / n;
        for (let i = 0; i < n; i++) f(a + w * i, w, a + w * (i + 0.5));
      };
    split(6, (b, w, m) => path(0, ring(186, 197, b, b + w), tint(rnd, k, 0.34), 197, m));
    split(18, (b, w, m) => {
      const r = Math.min(20, ((161 * w * Math.PI) / 360) * 0.9),
        [x, y] = pt(161, m).split(','),
        eye = (q, fill) =>
          out[1].push(`<circle cx="${x}" cy="${y}" r="${q.toFixed(1)}" fill="${fill}"${from(172, m)}/>`),
        heart = rnd() > 0.5 ? AMBER : MILK;
      path(1, ring(136, 186, b, b + w), mix(tint(rnd, k, 0.1), LEAD, 0.45), 160, m);
      eye(r, tint(rnd, k));
      if (r > 7) eye(r * 0.45, heart);
    });
    split(9, (b, w, m) => path(2, ring(124, 136, b, b + w), tint(rnd, k, 0.3), 130, m));
    split(36, (b, w, m) => {
      const h = Math.min(w, 60),
        petal = (r, s, t) =>
          `M${pt(r, m - h * s)}Q${pt(t * 0.8, m - h * s * 1.45)} ${pt(t, m)}Q${pt(t * 0.8, m + h * s * 1.45)} ${pt(r, m + h * s)}Z`;
      path(3, ring(60, 124, b, b + w), mix(tint(rnd, k, 0.08), LEAD, 0.42), 80, m);
      path(3, petal(60, 0.4, 121), tint(rnd, k, 0.14), 100, m);
      path(3, petal(60, 0.18, 98), mix(GLASS[k], '#ffffff', 0.45), 110, m);
      path(4, ring(27, 60, b, b + w), tint(rnd, k, 0.22), 40, m);
    });
    a += size;
  }
  const svg = (x, i = 5) =>
    `<svg${build ? ' class="build"' : ''} viewBox="${R - RINGS[i][0]} ${R - RINGS[i][0]} ${2 * RINGS[i][0]} ${2 * RINGS[i][0]}" aria-hidden="true"><g stroke="${LEAD}" stroke-width="3.2" stroke-linejoin="round">${x}</g></svg>`;
  return [
    ...out.map((x, i) => svg(x.join(''), i)),
    svg(
      `<circle cx="200" cy="200" r="27" fill="${AMBER}"/><rect class="seed" x="190" y="186" width="20" height="28" rx="2.5" fill="${MILK}"/>`,
    ),
  ];
}
/* The whole window, each ring in its own layer: they can turn and come closer one by one. */
export const rose = (shares, options) =>
  `<div class="rose"><i></i>${rings(shares, options)
    .map((x, i) => `<div class="ring" style="--r:${RINGS[i][0] / 200};--m:${RINGS[i][1]}">${x}</div>`)
    .join('')}</div>`;

/* The same shares as light: what the window throws on the floor. */
export function light(shares) {
  let a = 0;
  return `conic-gradient(${shares
    .map(([k, v]) => {
      const b = a,
        c = GLASS[k];
      a += v * 360;
      return `${c} ${(b + v * 50).toFixed(1)}deg ${(a - v * 50).toFixed(1)}deg`;
    })
    .join(',')},${GLASS[shares[0][0]]} ${(360 + shares[0][1] * 50).toFixed(1)}deg)`;
}
