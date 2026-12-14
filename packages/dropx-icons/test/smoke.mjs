// Quick checks on the built package: server render, props, toSvg, and tree-shaking.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Cart, CartIcon, DeliveryBike, Settings, DropXIconsProvider } from '../dist/react.js';
import { toSvg, iconNames, categories, icons } from '../dist/index.js';
import { build } from 'esbuild';

assert.equal(iconNames.length, 500);
assert.equal(categories.reduce((n, c) => n + c.count, 0), 500);
assert.equal(Cart, CartIcon);

const out = renderToStaticMarkup(createElement(Cart, { size: 32, color: '#e85002', variant: 'solid', animate: true, title: 'Cart' }));
assert.match(out, /width="32"/);
assert.match(out, /<title>Cart<\/title>/);
assert.match(out, /dx-animate dx-m-nudge-r/);
assert.match(out, /mask id="dx[^"]+"/);
assert.doesNotMatch(out, /__MASK__/);

const duo = renderToStaticMarkup(createElement(DeliveryBike, { variant: 'duotone', secondaryColor: '#ffd7c2' }));
assert.match(duo, /--dx-secondary:#ffd7c2/);
assert.match(duo, /var\(--dx-secondary,currentColor\)/);

const ctx = renderToStaticMarkup(createElement(DropXIconsProvider, { size: 20, variant: 'solid' }, createElement(Settings)));
assert.match(ctx, /width="20"/);

const svg = toSvg('delivery-bike', { variant: 'duotone', color: '#111', secondaryColor: '#e85002' });
assert.match(svg, /fill="#e85002"/);
assert.match(svg, /fill-opacity="1"/);
assert.doesNotMatch(svg, /currentColor/);

const require = createRequire(import.meta.url);
assert.equal(require('../dist/react.cjs').Cart.iconName, 'cart');

// One icon should bundle to a few KB, not the whole set.
const r = await build({
  stdin: { contents: "import { Cart } from './dist/react.js'; console.log(Cart);", resolveDir: new URL('..', import.meta.url).pathname },
  bundle: true, write: false, minify: true, format: 'esm', external: ['react'],
});
const kb = r.outputFiles[0].contents.length / 1024;
console.log(`one icon bundles to ${kb.toFixed(1)} KB`);
assert.ok(kb < 15, 'tree-shaking failed');
console.log(`ok: ${icons.length} icons, ${categories.length} categories`);
