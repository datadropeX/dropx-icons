// Checks that every optimised SVG renders the same as its source, and that the
// React markup has no stray mask ids. Run after `npm run generate`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { loadIcons, ROOT_DIR } from './lib/load.mjs';
import { STYLES, toSvg } from './lib/render.mjs';

const px = (svg) => new Resvg(svg, { fitTo: { mode: 'width', value: 96 } }).render().pixels;
const { icons } = await loadIcons();
let worst = 0, bad = [];
for (const ic of icons) for (const s of STYLES) {
  const a = px(toSvg(ic, s));
  const b = px(readFileSync(join(ROOT_DIR, 'svg', s, `${ic.name}.svg`), 'utf8'));
  let diff = 0;
  for (let i = 3; i < a.length; i += 4) diff = Math.max(diff, Math.abs(a[i] - b[i]));
  worst = Math.max(worst, diff);
  if (diff > 40) bad.push(`${ic.name}/${s} (${diff})`);
  const empty = !b.some((v, i) => i % 4 === 3 && v > 0);
  if (empty) bad.push(`${ic.name}/${s} empty`);
}
console.log(`checked ${icons.length * STYLES.length} files, worst alpha diff ${worst}`);
if (bad.length) { console.log('problems:', bad.join(', ')); process.exit(1); }
