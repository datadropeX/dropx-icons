// Turns icon definitions into node trees for each style, and node trees into SVG.
// A node is [tag, attrs, children?]. The token __MASK__ stands for a mask id that
// must be unique on the page: the SVG files use "dx-<name>", the React package
// fills it with useId().

export const STYLES = ['outline', 'solid', 'duotone'];
export const MASK = '__MASK__';

const node = (e, extra = {}) => [e.t, { ...e.a, ...extra }];
const SEC = { class: 'dx-secondary', fill: 'currentColor', 'fill-opacity': '.3', stroke: 'none' };
const FILL = { fill: 'currentColor', stroke: 'none' };

export function styleNodes(icon, style) {
  const els = (style === 'solid' && icon.solid) || (style === 'duotone' && icon.duotone) || icon.els;
  return withKnockout(els, style);
}

const raw = (els, style, mask) =>
  style === 'outline' ? outlineNodes(els) : style === 'duotone' ? duotoneNodes(els) : solidNodes(els, mask);

// Role 'k' (knockout): a filled shape that erases everything listed before it, in
// every style, so a badge drawn after it sits in a clean gap.
function withKnockout(els, style) {
  const ki = els.findIndex((e) => e.role === 'k');
  if (ki < 0) return raw(els, style, MASK);
  const base = els.slice(0, ki).filter((e) => e.role !== 'k');
  const top = els.slice(ki).filter((e) => e.role !== 'k');
  const ks = els.filter((e) => e.role === 'k');
  const kid = `${MASK}-k`;
  return [
    ['mask', { id: kid, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 }, [
      ['rect', { width: 24, height: 24, fill: '#fff', stroke: 'none' }],
      ...ks.map((e) => node(e, { fill: e.a['stroke-width'] ? 'none' : '#000', stroke: e.a['stroke-width'] ? '#000' : 'none' })),
    ]],
    ['g', { mask: `url(#${kid})` }, raw(base, style, MASK)],
    ...raw(top, style, `${MASK}-t`),
  ];
}

function outlineNodes(els) {
  const out = [];
  for (const e of els) {
    if (e.role === 'x' || e.role === 'xd') continue;
    if (e.role === 'f' || e.role === 'fd') out.push(node(e, FILL));
    else out.push(node(e));
  }
  return out;
}

function duotoneNodes(els) {
  const back = els.filter((e) => e.role === 'b' || e.role === 'x' || e.role === 'xd').map((e) => node(e));
  const out = [];
  if (back.length === 1) out.push([back[0][0], { ...back[0][1], ...SEC }]);
  else if (back.length) out.push(['g', SEC, back]);
  return out.concat(outlineNodes(els));
}

function solidNodes(els, maskId = MASK) {
  const bodies = els.filter((e) => e.role === 'b' || e.role === 'x');
  const cuts = els.filter((e) => e.role === 'd' || e.role === 'fd');
  const rest = els.filter((e) => e.role === 's' || e.role === 'f');
  const out = [];
  if (bodies.length) {
    const fills = bodies.map((e) => (e.role === 'x' ? node(e, { stroke: 'none' }) : node(e)));
    if (cuts.length) {
      const mask = [
        'mask',
        { id: maskId, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 24, height: 24 },
        [
          ['g', { fill: '#fff', stroke: '#fff' }, bodies.map((e) => (e.role === 'x' ? node(e, { stroke: 'none' }) : node(e)))],
          [
            'g',
            { fill: 'none', stroke: '#000' },
            cuts.map((e) => (e.role === 'fd' ? node(e, { fill: '#000', stroke: 'none' }) : node(e))),
          ],
        ],
      ];
      out.push(mask);
      out.push(['g', { fill: 'currentColor', mask: `url(#${maskId})` }, fills]);
    } else if (fills.length === 1) {
      out.push([fills[0][0], { ...fills[0][1], fill: 'currentColor' }]);
    } else {
      out.push(['g', { fill: 'currentColor' }, fills]);
    }
  }
  for (const e of rest) out.push(e.role === 'f' ? node(e, FILL) : node(e));
  return out;
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function nodesToString(nodes, id) {
  return nodes
    .map(([tag, attrs, kids]) => {
      const a = Object.entries(attrs)
        .map(([k, v]) => ` ${k}="${esc(String(v).split(MASK).join(id))}"`)
        .join('');
      return kids && kids.length ? `<${tag}${a}>${nodesToString(kids, id)}</${tag}>` : `<${tag}${a}/>`;
    })
    .join('');
}

export const ROOT = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': 1.5,
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
};

export function toSvg(icon, style, rootOverrides = {}) {
  const root = { ...ROOT, ...rootOverrides };
  const a = Object.entries(root)
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join('');
  return `<svg${a}>${nodesToString(styleNodes(icon, style), `dx-${icon.name}`)}</svg>`;
}
