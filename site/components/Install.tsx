'use client';

import { useState } from 'react';
import { toSvg } from 'dropx-icons';
import { track } from '@/lib/analytics';

const TABS: { id: string; label: string; text: string; code: string }[] = [
  {
    id: 'react',
    label: 'React',
    text: 'Every icon is its own component, so your bundle only gets the icons you import.',
    code: `npm i dropx-icons

import { Cart, AiSparkle, DeliveryBike } from "dropx-icons/react";

<Cart />
<AiSparkle variant="solid" color="#5b6cff" animate />
<DeliveryBike variant="duotone" secondaryColor="#ffd7c2" size={32} />`,
  },
  {
    id: 'next',
    label: 'Next.js',
    text: 'Works in the App Router. The icons are client components, so you can use them in server pages too.',
    code: `// app/page.tsx
import { Cart } from "dropx-icons/react";

export default function Page() {
  return (
    <button className="dx-trigger">
      <Cart animate sound /> Add to cart
    </button>
  );
}`,
  },
  {
    id: 'svg',
    label: 'SVG and CDN',
    text: 'Every icon is also a plain file in svg/outline, svg/solid and svg/duotone.',
    code: `<img src="https://cdn.jsdelivr.net/npm/dropx-icons/svg/outline/cart.svg"
     width="24" height="24" alt="" />

// Or build the markup yourself
import { toSvg } from "dropx-icons";
const markup = toSvg("cart", { variant: "solid", size: 20 });`,
  },
];

const PROPS: [string, string, string][] = [
  ['size', '24', 'Width and height, a number or any CSS size.'],
  ['color', 'currentColor', 'Main colour. Follows the text colour by default.'],
  ['strokeWidth', '1.5', 'Line width.'],
  ['variant', '"outline"', '"outline", "solid" or "duotone".'],
  ['secondaryColor', '–', 'Duotone tint colour.'],
  ['secondaryOpacity', '0.3', 'Duotone tint opacity, 1 when a tint colour is set.'],
  ['animate', 'false', 'true or "hover" moves on hover, "loop" keeps moving.'],
  ['motion', 'per icon', 'pop, spin, wiggle, pulse, grow, draw, twinkle, nudge-r and more.'],
  ['sound', 'false', 'Soft sound on hover, after the first click or key press on the page.'],
  ['title', '–', 'Accessible name. Without it the icon is hidden from screen readers.'],
];

export default function Install() {
  const [tab, setTab] = useState(TABS[0].id);
  const [copied, setCopied] = useState(false);
  const t = TABS.find((x) => x.id === tab)!;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.code);
      track('copy', { kind: 'install', item: `guide-${t.id}` });
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };
  return (
    <section className="start wrap" id="start">
      <div className="start-head">
        <p className="eyebrow">Get started</p>
        <h2>From install to first icon in a minute</h2>
        <p className="lead small">One package, no account and no email. Motion follows the reduced motion setting.</p>
      </div>
      <div className="start-grid">
        <div className="code big">
          <div className="code-tabs" role="tablist">
            {TABS.map((x) => (
              <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'on' : ''} onClick={() => setTab(x.id)}>
                {x.label}
              </button>
            ))}
            <button className="code-copy" onClick={copy}>
              <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: toSvg(copied ? 'check' : 'copy', { size: 14, id: 'i-copy' }) }} />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="code-note">{t.text}</p>
          <pre>
            <code>{t.code}</code>
          </pre>
        </div>
        <ul className="features">
          {[
            ['ai-sparkle', 'Soft motion', 'Each icon has its own small move on hover. Put dx-trigger on a button to play it when the button is hovered.'],
            ['volume', 'Optional sound', 'Soft sounds made in the browser, with no audio files. Each kind of motion has its own sound. Off unless you turn it on, and it starts after the first click or key press.'],
            ['layers', 'Three styles', 'Outline, solid and duotone share one shape, so you can mix them on one page.'],
            ['code', 'Small bundles', 'One icon adds about 10 KB, sound included, before compression. Tree-shaking keeps the rest out.'],
          ].map(([ic, h, p]) => (
            <li key={h} className="dx-trigger">
              <span className="feat-ic" dangerouslySetInnerHTML={{ __html: toSvg(ic, { size: 20, id: `f-${ic}`, className: 'dx-icon dx-animate dx-m-pop' }) }} />
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="props-title" id="props">
        React props
      </h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Default</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            {PROPS.map(([p, d, x]) => (
              <tr key={p}>
                <td><code>{p}</code></td>
                <td><code>{d}</code></td>
                <td>{x}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
