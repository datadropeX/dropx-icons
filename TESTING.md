# Test DropX Icons in your own project

These steps use a local build, so nothing has to be published first.

## 1. Build the package

```bash
cd dropx-icons
npm install
npm run build
cd packages/dropx-icons
npm pack
```

`npm pack` makes `dropx-icons-0.1.0.tgz` in `packages/dropx-icons`.
A ready-made copy of this file is also in the project files.

## 2. Install it in your React or Next.js project

```bash
cd /path/to/your-project
npm install /path/to/dropx-icons-0.1.0.tgz
```

## 3. Use an icon

```jsx
import { Cart, AiSparkle, DeliveryBike } from "dropx-icons/react";

export default function Demo() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Cart animate sound />
      <AiSparkle variant="solid" color="#e85002" animate />
      <DeliveryBike variant="duotone" size={32} animate="loop" />
    </div>
  );
}
```

In Next.js App Router this works in any page, because the React entry is already a client component.

## 4. Check

- The icons show at 24px by default and follow your text colour.
- Hover an icon with `animate`: it moves.
- With `sound`, click anywhere on the page once, then hover: you hear a soft sound. Icons with different motions (cart, settings, bell) sound different.
- If you use reduced motion in your system settings, the motion is turned off.

## Plain SVG

Every SVG is also in the package under `node_modules/dropx-icons/svg/outline`, `svg/solid` and `svg/duotone`.

## Remove the local build

```bash
npm uninstall dropx-icons
```
