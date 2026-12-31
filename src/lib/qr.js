/* QR codes (ISO/IEC 18004), for links: bytes only, medium error correction, up to 180 bytes. */

const ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22], // Error correction bytes per block, from version 1
  BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5],
  TOTAL = [26, 44, 70, 100, 134, 172, 196, 242, 292], // Bytes in the whole symbol
  ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];

/* Arithmetic in GF(256), on which the error correction relies. */
const EXP = [],
  LOG = [];
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x = (x << 1) ^ (x > 127 ? 0x11d : 0);
}
const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
function correction(data, n) {
  let gen = [1];
  for (let i = 0; i < n; i++) {
    const next = [...gen, 0];
    gen.forEach((g, j) => (next[j + 1] ^= mul(g, EXP[i])));
    gen = next;
  }
  const rest = [...data, ...Array(n).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const f = rest[i];
    gen.forEach((g, j) => (rest[i + j] ^= mul(g, f)));
  }
  return rest.slice(data.length);
}

/* The bytes of the symbol: header, text, padding, cut in blocks that are interleaved with their correction. */
function codewords(bytes, v) {
  const blocks = BLOCKS[v],
    ecc = ECC[v],
    room = TOTAL[v] - blocks * ecc,
    nibbles = [4, bytes.length >> 4, bytes.length & 15, ...bytes.flatMap(b => [b >> 4, b & 15]), 0],
    data = [];
  for (let i = 0; i < nibbles.length; i += 2) data.push((nibbles[i] << 4) | nibbles[i + 1]);
  for (let pad = 0xec; data.length < room; pad ^= 0xec ^ 0x11) data.push(pad);
  const short = Math.floor(room / blocks),
    long = room % blocks, // The last blocks hold one more byte
    parts = [];
  for (let b = 0, at = 0; b < blocks; b++) {
    const size = short + (b >= blocks - long ? 1 : 0);
    parts.push(data.slice(at, (at += size)));
  }
  const weave = l => Array.from({ length: Math.max(...l.map(p => p.length)) }, (_, i) => l.map(p => p[i])).flat();
  return [...weave(parts), ...weave(parts.map(p => correction(p, ecc)))].filter(x => x !== undefined);
}

const MASKS = [
  (x, y) => (x + y) % 2,
  (x, y) => y % 2,
  x => x % 3,
  (x, y) => (x + y) % 3,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3),
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2,
];
/* How hard a symbol is to read: long runs, plain squares, shapes that look like a corner, uneven light and dark. */
function penalty(m) {
  const n = m.length,
    lines = [...m, ...m.map((_, x) => m.map(row => row[x]))].map(l => l.map(Number).join(''));
  let p = 0;
  for (const l of lines) {
    for (const run of l.match(/0{5,}|1{5,}/g) ?? []) p += run.length - 2;
    for (let i = 0; i + 11 <= n; i++) if (/^(10111010000|00001011101)$/.test(l.slice(i, i + 11))) p += 40;
  }
  for (let y = 1; y < n; y++)
    for (let x = 1; x < n; x++)
      if (m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3;
  const dark = m.flat().filter(Boolean).length / (n * n);
  return p + Math.floor(Math.abs(dark * 20 - 10)) * 10;
}
/* A number followed by its own error correction, as the format and the version are written. */
function protect(value, bits, poly) {
  let rest = value << bits;
  for (let i = 31; i >= bits; i--) if ((rest >>> i) & 1) rest ^= poly << (i - bits);
  return (value << bits) | rest;
}

/**
 * The squares of the QR code of a text, true for a dark one: rows of columns, without the light border it needs around.
 * mask: one of the 8 patterns, the easiest to read by default
 */
export function qr(text, mask) {
  const bytes = [...new TextEncoder().encode(text)],
    v = TOTAL.findIndex((t, i) => bytes.length + 2 <= t - BLOCKS[i] * ECC[i]);
  if (v < 0) throw new RangeError('Text too long for a QR code');
  const n = 21 + 4 * v,
    m = Array.from({ length: n }, () => Array(n).fill(null)); // null: free for the data
  const set = (x, y, dark) => {
    if (x >= 0 && y >= 0 && x < n && y < n) m[y][x] = !!dark;
  };
  // Corners: rings around their centre
  for (const [cx, cy] of [
    [3, 3],
    [n - 4, 3],
    [3, n - 4],
  ])
    // prettier-ignore
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) set(cx + dx, cy + dy, ![2, 4].includes(Math.max(Math.abs(dx), Math.abs(dy))));
  for (const cx of ALIGN[v])
    for (const cy of ALIGN[v])
      if (m[cy][cx] === null)
        for (let dy = -2; dy <= 2; dy++)
          for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  for (let i = 8; i < n - 8; i++) {
    set(i, 6, i % 2 === 0);
    set(6, i, i % 2 === 0);
  }
  const format = k => {
    const f = protect(k, 10, 0x537) ^ 0x5412, // Medium correction is 00, before the mask
      bit = i => (f >>> i) & 1;
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    for (let i = 0; i < 6; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    set(8, n - 8, 1);
  };
  format(0);
  if (v >= 6) {
    const info = protect(v + 1, 12, 0x1f25);
    for (let i = 0; i < 18; i++) {
      const a = n - 11 + (i % 3),
        b = Math.floor(i / 3);
      set(a, b, (info >>> i) & 1);
      set(b, a, (info >>> i) & 1);
    }
  }
  // The data goes up and down, in columns two squares wide, from the bottom right
  const free = [];
  for (let right = n - 1, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right--;
    for (let i = 0; i < n; i++)
      for (const x of [right, right - 1]) {
        const y = up ? n - 1 - i : i;
        if (m[y][x] === null) free.push([x, y]);
      }
  }
  const data = codewords(bytes, v);
  const draw = k => {
    free.forEach(([x, y], i) => set(x, y, ((data[i >> 3] >>> (7 - (i & 7))) & 1) ^ (MASKS[k](x, y) === 0 ? 1 : 0)));
    format(k);
    return m;
  };
  mask ??= MASKS.map((_, k) => [penalty(draw(k)), k]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][1];
  return draw(mask);
}
/* The same as an SVG image, with its border. */
export function qrSvg(text, label) {
  const m = qr(text),
    n = m.length + 8,
    path = m.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('');
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="${label}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path d="${path}"/></svg>`;
}
/* The same for a terminal, two rows per line. */
export function qrText(text) {
  const m = qr(text),
    at = (x, y) => !m[y]?.[x], // Light squares are drawn: terminals are usually dark
    range = Array.from({ length: m.length + 4 }, (_, i) => i - 2);
  return range
    .filter(y => y % 2 === 0)
    .map(y => range.map(x => ' ▀▄█'[at(x, y) + 2 * at(x, y + 1)]).join(''))
    .join('\n');
}
