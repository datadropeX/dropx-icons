'use client';

import { useState } from 'react';
import { toSvg, type IconStyle } from 'dropx-icons';
import { track } from '@/lib/analytics';
import { hoverSound } from '@/lib/prefs';

const INSTALL = 'npm i dropx-icons';

const CARDS: { name: string; variant: IconStyle; motion: string; label: string }[] = [
  { name: 'cart', variant: 'outline', motion: 'nudge-r', label: 'Outline' },
  { name: 'ai-sparkle', variant: 'solid', motion: 'twinkle', label: 'Solid' },
  { name: 'delivery-bike', variant: 'duotone', motion: 'nudge-r', label: 'Duotone' },
];

export default function Hero({ count, categories }: { count: number; categories: number }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
      track('copy', { kind: 'install', item: 'hero' });
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  return (
    <section className="hero wrap">
      <div className="float-row" aria-hidden="true">
        {CARDS.map((c, i) => (
          <div key={c.name} className={`float f${i}`} onPointerEnter={() => hoverSound(c.motion, c.name)}>
            <span className="float-label">{c.label}</span>
            <span
              className="float-card dx-trigger"
              dangerouslySetInnerHTML={{
                __html: toSvg(c.name, { variant: c.variant, size: 34, id: `hero-${c.name}`, className: `dx-icon dx-animate dx-m-${c.motion}` }),
              }}
            />
          </div>
        ))}
      </div>
      <p className="eyebrow">Free · Open source · MIT</p>
      <h1>Icons that move when you touch them</h1>
      <p className="lead">
        {count} icons in outline, solid and duotone, with soft hover motion built in. Made for e-commerce, AI products,
        dashboards and developer tools. Use them in React or as plain SVG.
      </p>
      <div className="hero-cta">
        <a className="btn" href="#start">
          Get started
        </a>
        <div className="npm">
          <code>
            <i>$</i> {INSTALL}
          </code>
          <button onClick={copy} aria-label="Copy install command">
            <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: toSvg(copied ? 'check' : 'copy', { size: 14, id: 'hero-copy' }) }} />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <p className="hero-links">
        <a href="#icons">Browse all {count} icons</a>
        <a href="#props">React props</a>
      </p>
      <ul className="stats">
        <li>
          <b>{count}</b>
          <span>icons drawn on one 24px grid, so they sit well together.</span>
        </li>
        <li>
          <b>3</b>
          <span>styles for every icon: outline, solid and duotone.</span>
        </li>
        <li>
          <b>{categories}</b>
          <span>categories, from carts and payments to AI and SEO.</span>
        </li>
        <li>
          <b>0</b>
          <span>sign-ups or paid plans. Free for personal and client work.</span>
        </li>
      </ul>
    </section>
  );
}
