// Render PNG contact sheets so icons can be checked by eye.
// Usage: node scripts/contact-sheet.mjs [category-id|name,name,...] [--size 40] [--color #1f2433]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { loadIcons, ROOT_DIR } from './lib/load.mjs';
import { STYLES, ROOT, styleNodes, nodesToString } from './lib/render.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const S = +opt('--size', 40);
const filter = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a) && !a.startsWith('#'));
const cols = +opt('--cols', 8);

const { categories, icons } = await loadIcons();
let groups;
if (!filter) groups = categories.map((c) => [c.id, icons.filter((i) => i.category === c.id)]);
else if (categories.some((c) => c.id === filter)) groups = [[filter, icons.filter((i) => i.category === filter)]];
else {
  const names = filter.split(',');
  groups = [['pick', icons.filter((i) => names.includes(i.name))]];
}

const out = join(ROOT_DIR, 'sheets');
mkdirSync(out, { recursive: true });
const rootAttrs = Object.entries(ROOT)
  .filter(([k]) => !['xmlns', 'width', 'height'].includes(k))
  .map(([k, v]) => ` ${k}="${v}"`)
  .join('');

for (const [id, list] of groups) {
  const pad = 14;
  const cw = S * 3 + pad * 4;
  const ch = S + 34;
  const rows = Math.ceil(list.length / cols);
  const W = cols * cw + 20;
  const H = rows * ch + 20;
  let body = '';
  list.forEach((ic, i) => {
    const x = 10 + (i % cols) * cw;
    const y = 10 + Math.floor(i / cols) * ch;
    body += `<rect x="${x + 2}" y="${y + 2}" width="${cw - 4}" height="${ch - 4}" rx="8" fill="#f6f7fb"/>`;
    STYLES.forEach((st, j) => {
      const ix = x + pad + j * (S + pad);
      body += `<svg x="${ix}" y="${y + 8}" width="${S}" height="${S}" color="#1f2433"${rootAttrs}>${nodesToString(styleNodes(ic, st), `${ic.name}-${st}`)}</svg>`;
    });
    body += `<text x="${x + cw / 2}" y="${y + ch - 9}" font-family="Inter" font-size="11" fill="#556" text-anchor="middle">${ic.name}</text>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
  const png = new Resvg(svg, { font: { loadSystemFonts: true, defaultFontFamily: 'Inter' } }).render().asPng();
  const file = join(out, `${id}.png`);
  writeFileSync(file, png);
  console.log(file, list.length);
}
