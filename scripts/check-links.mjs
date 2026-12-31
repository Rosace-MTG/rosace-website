/* After a build: every internal link must lead to a page, and every anchor to a heading. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, SITE } from '../src/site.mjs';

const DIST = new URL('../dist', import.meta.url).pathname,
  pages = readdirSync(DIST, { recursive: true }).filter(f => f.endsWith('.html') && f !== '404.html'),
  html = new Map(pages.map(f => ['/' + f.replace(/index\.html$/, ''), readFileSync(join(DIST, f), 'utf8')])),
  broken = [];
let count = 0;
for (const [page, text] of html)
  for (const [, link] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link.replaceAll('&amp;', '&'), SITE + BASE + page.slice(1));
    if (url.origin !== SITE) continue;
    count++;
    // Canonical addresses are those of the domain, wherever the site is served from
    if (link.startsWith(SITE)) url.pathname = url.pathname.replace(BASE, '/');
    else if (!url.pathname.startsWith(BASE)) {
      broken.push(`${page} → ${link} (outside ${BASE})`);
      continue;
    } else url.pathname = '/' + url.pathname.slice(BASE.length);
    const path = decodeURIComponent(url.pathname),
      id = decodeURIComponent(url.hash.slice(1));
    if (!html.has(path) && !(existsSync(join(DIST, path)) && !path.endsWith('/'))) broken.push(`${page} → ${link}`);
    else if (id && !html.get(path)?.includes(`id="${id}"`)) broken.push(`${page} → ${link} (no such anchor)`);
  }
console.log(`${count} links checked on ${html.size} pages, ${broken.length} broken`);
if (broken.length) {
  console.error([...new Set(broken)].join('\n'));
  process.exit(1);
}
