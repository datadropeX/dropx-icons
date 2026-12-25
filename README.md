# DropX Icons

500 free icons in outline, solid and duotone, with soft hover motion, a React package and plain SVG files. MIT licence, no sign-up.

- 24px grid, 1.5px stroke, round caps and joins
- 12 categories: UI, dashboard, AI, e-commerce, local payment and delivery, users and security, communication, files, developer and SEO tech, marketing, status, editor and media
- Every icon follows `currentColor`, so it takes the text colour
- Motion respects the reduced motion setting

## Install

```bash
npm i dropx-icons
```

## React

```jsx
import { Cart, AiSparkle, DeliveryBike } from "dropx-icons/react";

<Cart />
<AiSparkle variant="solid" color="#4f5bd5" animate />
<DeliveryBike variant="duotone" secondaryColor="#ffd7c2" size={32} />
```

Each icon is its own export (`Cart` and `CartIcon` both work), so bundlers only keep what you import.

| Prop | Default | What it does |
| --- | --- | --- |
| `size` | `24` | Width and height |
| `color` | `currentColor` | Main colour |
| `strokeWidth` | `1.5` | Line width |
| `variant` | `"outline"` | `"outline"`, `"solid"` or `"duotone"` |
| `secondaryColor` | – | Duotone tint colour |
| `secondaryOpacity` | `0.3` | Duotone tint opacity (1 when a tint colour is set) |
| `animate` | `false` | `true` or `"hover"` moves on hover, `"loop"` keeps moving |
| `motion` | per icon | `pop`, `spin`, `wiggle`, `pulse`, `grow`, `draw`, `twinkle`, `nudge-l/r/u/d/ur/dl/dr` |
| `sound` | `false` | A soft sound on hover. Each kind of motion has its own sound (pop, spin, wiggle, chime and more). Browsers block audio until the visitor clicks or presses a key once, so the sound starts after that first interaction |
| `title` | – | Accessible name; without it the icon is hidden from screen readers |

Put `className="dx-trigger"` on a parent (a button, a card) to play the motion when the parent is hovered or focused.

Set defaults for a whole tree:

```jsx
import { DropXIconsProvider } from "dropx-icons/react";

<DropXIconsProvider size={20} variant="duotone" animate>
  <App />
</DropXIconsProvider>
```

### Sound

The sound is made in the browser with Web Audio, so there are no audio files. Each kind of motion has its own voice: `tap`, `pop`, `spin`, `wiggle`, `pulse`, `grow`, `draw`, `twinkle` and `nudge`. You can also play it yourself, for example behind your own on/off switch:

```js
import { playSound, unlockSound, soundKindFor } from "dropx-icons";

// in a click handler, so the browser allows audio
await unlockSound();
playSound({ kind: "pop", volume: 0.5 });

// match an icon's motion, with a small pitch change per name
playSound({ kind: soundKindFor("spin"), seed: "settings" });
```

Options: `kind` (a sound kind or an icon motion), `volume` (0 to 1), `pitch` (multiplier, default 1) and `seed` (any string, shifts the pitch a little so icons don't all sound the same).

### Next.js

The React entry is marked `"use client"`, so icons work in App Router pages and server components without extra setup.

## Plain SVG and CDN

Files live in `svg/outline`, `svg/solid` and `svg/duotone`:

```html
<img src="https://cdn.jsdelivr.net/npm/dropx-icons/svg/outline/cart.svg" width="24" height="24" alt="" />
```

From JavaScript, without React:

```js
import { toSvg, iconNames, categories } from "dropx-icons";

const markup = toSvg("cart", { variant: "solid", size: 20, color: "#1f2430" });
```

For motion on inline SVGs, import `dropx-icons/styles.css` and add the classes `dx-icon dx-animate dx-m-pop` to the `<svg>`.

`dropx-icons/icons.json` lists every icon with its category, tags and motion.

## Testing a local build in your own project

See [TESTING.md](TESTING.md).

## Working on the icons

```bash
npm install
npm run generate          # icons/*.mjs -> svg/ and package data
node scripts/verify.mjs   # optimised SVGs render the same as the source
npm run sheets -- ai      # PNG contact sheet of a category in sheets/
npm run build             # package and showcase site (site/out)
```

Icons are drawn in code in `icons/*.mjs`, one file per category. Each shape has a role that decides how it looks in each style: `b` body (filled in solid, tinted in duotone), `d` detail (cut out of the body in solid), `s` stroke only, `f` filled dot, `k` knockout gap. See `scripts/lib/dsl.mjs` and `scripts/lib/render.mjs`.

## Visitor counts on the site

The showcase site can count visits with Google Analytics. The npm package itself sends nothing. Google loads only when an ID is set and the visitor says yes in the cookie notice.

Set `NEXT_PUBLIC_GA_ID` (like `G-XXXXXXXXXX`) in `site/.env.local`, or under Environment Variables on Vercel, then build again. Without an ID there is no notice and no cookie.

| Event | Sent when | Details |
| --- | --- | --- |
| `copy` | Code is copied | `kind` (`install`, `react`, `svg`, `tailwind`, `cdn`), `item`, `style` |
| `svg_download` | An SVG is downloaded | `item`, `style` |
| `search_none` | A search finds no icon | `term` |

To see `kind`, `item`, `style` and `term` in reports, add them as event-scoped custom dimensions in Google Analytics. The code is in `site/lib/analytics.ts`.

## Licence

MIT, © DataDropX. Free for personal and commercial use.
