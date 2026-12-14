// Tiny authoring language for DropX Icons.
//
// Every icon is a list of elements on a 24 x 24 grid (2 px padding, 1.5 px stroke,
// round caps and joins). Each element has a role that decides how it looks in
// the three styles:
//
//   's'  stroke   (default) stroked in every style
//   'b'  body     stroked in outline; filled in solid; tinted fill under the
//                 stroke in duotone
//   'd'  detail   stroked in outline and duotone; cut out of the bodies in solid
//   'f'  fill     small filled mark (dot) in every style
//   'fd' fill-detail  filled dot in outline/duotone; cut out of bodies in solid
//   'x'  extra    secondary-colour fill in duotone only (and filled in solid)
//   'xd' extra    secondary-colour fill in duotone only (nothing in solid)

const el = (t, a, role = 's') => ({ t, a, role });

export const P = (d, role) => el('path', { d }, role);
export const C = (cx, cy, r, role) => el('circle', { cx, cy, r }, role);
export const E = (cx, cy, rx, ry, role) => el('ellipse', { cx, cy, rx, ry }, role);
export const R = (x, y, width, height, rx = 0, role) =>
  el('rect', rx ? { x, y, width, height, rx } : { x, y, width, height }, role);
export const L = (x1, y1, x2, y2, role) => el('line', { x1, y1, x2, y2 }, role);
export const PL = (points, role) => el('polyline', { points }, role);
export const PG = (points, role) => el('polygon', { points }, role);

/**
 * Define an icon.
 * @param {string} name kebab-case name
 * @param {Array} els elements
 * @param {object} [o] { tags: string, motion: string, solid: els, duotone: els }
 */
export const icon = (name, els, o = {}) => ({
  name,
  els,
  tags: o.tags ? o.tags.split(/[ ,]+/).filter(Boolean) : [],
  motion: o.motion || 'pop',
  solid: o.solid || null,
  duotone: o.duotone || null,
});

// Shape helpers ------------------------------------------------------------

/** Rounded-rect path, handy when a body must be one path. */
export const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;

/** Circle as a path. */
export const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** Four-point sparkle centred on (cx, cy) with radius r. */
export const sparkle = (cx, cy, r, k = 0.28) => {
  const q = r * k;
  return `M${cx} ${cy - r}C${cx} ${cy - q} ${cx + q} ${cy} ${cx + r} ${cy}C${cx + q} ${cy} ${cx} ${cy + q} ${cx} ${cy + r}C${cx} ${cy + q} ${cx - q} ${cy} ${cx - r} ${cy}C${cx - q} ${cy} ${cx} ${cy - q} ${cx} ${cy - r}z`;
};

/** Regular 5-point star path. */
export const star = (cx, cy, R0, r0) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r0 : R0;
    pts.push(`${+(cx + rad * Math.cos(a)).toFixed(2)} ${+(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}z`;
};

/** Gear outline path. */
export const gear = (cx, cy, rOut, rIn, teeth = 8, tw = 0.5) => {
  let d = '';
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const pts = [
      [rIn, a - step * 0.5],
      [rIn, a - step * tw * 0.5 - step * 0.08],
      [rOut, a - step * tw * 0.5 + step * 0.04],
      [rOut, a + step * tw * 0.5 - step * 0.04],
      [rIn, a + step * tw * 0.5 + step * 0.08],
    ];
    for (const [r, t] of pts) {
      const x = +(cx + r * Math.cos(t)).toFixed(2);
      const y = +(cy + r * Math.sin(t)).toFixed(2);
      d += (d ? 'L' : 'M') + `${x} ${y}`;
    }
  }
  return d + 'z';
};

/** Add a transform to an element. */
export const tf = (transform, e) => ({ ...e, a: { ...e.a, transform } });
/** Same element with another role. */
export const as = (role, e) => ({ ...e, role });
/** Extra attributes on an element (for example fill-rule). */
export const at = (attrs, e) => ({ ...e, a: { ...e.a, ...attrs } });
/** A dollar sign centred on (cx, cy), about 9 px tall. */
export const dollar = (cx, cy, s = 1) => {
  const k = (v) => +(v * s).toFixed(2);
  return `M${cx + k(2.4)} ${cy - k(2.1)}c${k(-0.4)} ${k(-0.9)} ${k(-1.3)} ${k(-1.4)} ${k(-2.4)} ${k(-1.4)}c${k(-1.4)} 0 ${k(-2.4)} ${k(0.8)} ${k(-2.4)} ${k(1.8)}c0 ${k(2.6)} ${k(5)} ${k(1.4)} ${k(5)} ${k(3.9)}c0 ${k(1)} ${k(-1)} ${k(1.9)} ${k(-2.6)} ${k(1.9)}c${k(-1.2)} 0 ${k(-2.1)} ${k(-0.5)} ${k(-2.6)} ${k(-1.4)}M${cx} ${cy - k(4.6)}v${k(1.3)}M${cx} ${cy + k(3.3)}v${k(1.3)}`;
};

/** Wavy badge (seal) outline with n bumps. */
export const seal = (cx, cy, rOut = 9, rIn = 7.6, n = 12) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const a2 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
    const p = (a, r) => `${+(cx + r * Math.cos(a)).toFixed(2)} ${+(cy + r * Math.sin(a)).toFixed(2)}`;
    if (!i) d += `M${p(a0, rIn)}`;
    d += `Q${p(a1, rOut + (rOut - rIn) * 0.55)} ${p(a2, rIn)}`;
  }
  return d + 'z';
};

/** Isometric cube: [outline path, inner edges path]. */
export const cube = (cx, cy, r) => {
  const f = (v) => +v.toFixed(2);
  const k = r * 0.866;
  return [
    `M${cx} ${f(cy - r)}L${f(cx + k)} ${f(cy - r / 2)}V${f(cy + r / 2)}L${cx} ${f(cy + r)}L${f(cx - k)} ${f(cy + r / 2)}V${f(cy - r / 2)}z`,
    `M${f(cx - k)} ${f(cy - r / 2)}L${cx} ${cy}L${f(cx + k)} ${f(cy - r / 2)}M${cx} ${cy}V${f(cy + r)}`,
  ];
};

/** Bangladeshi taka sign (৳) centred on (cx, cy), about 14 px tall at s = 1. */
export const taka = (cx, cy, s = 1) => {
  const k = (v) => +(v * s).toFixed(2);
  const x = (v) => +(cx + v * s).toFixed(2);
  const y = (v) => +(cy + v * s).toFixed(2);
  return `M${x(-5.5)} ${y(-5)}a${k(1.75)} ${k(1.75)} 0 0 1 ${k(3.5)} 0V${y(3.25)}a${k(3.6)} ${k(3.6)} 0 0 0 ${k(7.2)} 0V${y(1.75)}M${x(-5.5)} ${y(-1.25)}h${k(7.25)}`;
};
