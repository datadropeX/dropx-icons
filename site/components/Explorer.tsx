'use client';

import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { categories, icons, toSvg, type IconMeta, type IconStyle } from 'dropx-icons';
import { safeTerm, track } from '@/lib/analytics';
import { hoverSound, setSound, usePrefs } from '@/lib/prefs';

type Settings = {
  variant: IconStyle;
  color: string; // '' means follow the page colour
  secondary: string; // '' means a soft tint of the main colour
  stroke: number;
  size: number;
  animate: boolean;
};

const DEFAULTS: Settings = { variant: 'outline', color: '', secondary: '', stroke: 1.5, size: 24, animate: true };
const STYLES: IconStyle[] = ['outline', 'solid', 'duotone'];
const SWATCHES = ['#5b6cff', '#0fa47a', '#f05d7a', '#f08a24', '#8b5cf6'];

const ui = (name: string, id: string, size = 16) => ({ __html: toSvg(name, { size, id }) });

function svgFor(icon: IconMeta, s: Settings, id: string, size: number, animate = s.animate) {
  return toSvg(icon.name, {
    variant: s.variant,
    size,
    color: s.color || 'currentColor',
    strokeWidth: s.stroke,
    secondaryColor: s.variant === 'duotone' && s.secondary ? s.secondary : undefined,
    id,
    className: animate ? `dx-icon dx-animate dx-m-${icon.motion}` : 'dx-icon',
  });
}

function reactSnippet(icon: IconMeta, s: Settings) {
  const p: string[] = [];
  if (s.variant !== 'outline') p.push(`variant="${s.variant}"`);
  if (s.size !== 24) p.push(`size={${s.size}}`);
  if (s.color) p.push(`color="${s.color}"`);
  if (s.stroke !== 1.5) p.push(`strokeWidth={${s.stroke}}`);
  if (s.variant === 'duotone' && s.secondary) p.push(`secondaryColor="${s.secondary}"`);
  if (s.animate) p.push('animate');
  return `import { ${icon.component} } from "dropx-icons/react";\n\n<${icon.component}${p.length ? ' ' + p.join(' ') : ''} />`;
}

function tailwindSnippet(icon: IconMeta, s: Settings) {
  const size = Number.isInteger(s.size / 4) ? `size-${s.size / 4}` : `size-[${s.size}px]`;
  const cls = [size, s.color ? `text-[${s.color}]` : ''].filter(Boolean).join(' ');
  const p = [`className="${cls}"`];
  if (s.variant !== 'outline') p.push(`variant="${s.variant}"`);
  if (s.stroke !== 1.5) p.push(`strokeWidth={${s.stroke}}`);
  if (s.variant === 'duotone' && s.secondary) p.push(`secondaryColor="${s.secondary}"`);
  if (s.animate) p.push('animate');
  return `<${icon.component} ${p.join(' ')} />`;
}

export default function Explorer() {
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [sel, setSel] = useState<IconMeta>(() => icons.find((i) => i.name === 'cart') ?? icons[0]);
  const [sheet, setSheet] = useState(false);
  const { sound } = usePrefs();
  const q = useDeferredValue(query.trim().toLowerCase());
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setS((p) => ({ ...p, [k]: v }));

  const groups = useMemo(() => {
    const words = q.split(/\s+/).filter(Boolean);
    const match = (i: IconMeta) =>
      (cat === 'all' || i.category === cat) &&
      words.every((w) => `${i.name} ${i.tags.join(' ')} ${i.category}`.includes(w));
    return categories
      .map((c) => ({ ...c, items: icons.filter((i) => i.category === c.id && match(i)) }))
      .filter((g) => g.items.length);
  }, [q, cat]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  // A search that finds nothing in any category is a wish for a new icon. Waits until typing stops.
  useEffect(() => {
    const term = safeTerm(q);
    if (!term || total || cat !== 'all') return;
    const timer = setTimeout(() => track('search_none', { term }), 1500);
    return () => clearTimeout(timer);
  }, [q, total, cat]);

  // Grid previews stay at 24px so the grid keeps its rhythm; the side panel shows the chosen size.
  const markup = useMemo(() => {
    const m: Record<string, string> = {};
    for (const i of icons) m[i.name] = svgFor(i, s, `g-${i.name}`, 24);
    return m;
  }, [s]);

  const changed = JSON.stringify(s) !== JSON.stringify(DEFAULTS);

  return (
    <section className="explorer" id="icons">
      <div className="bar">
        <div className="wrap bar-in">
          <div className="seg" role="radiogroup" aria-label="Style">
            {STYLES.map((v) => (
              <button key={v} role="radio" aria-checked={s.variant === v} className={s.variant === v ? 'on' : ''} onClick={() => set('variant', v)}>
                {v}
              </button>
            ))}
          </div>
          <label className="select">
            <span className="sr-only">Category</span>
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="select-ic" aria-hidden="true" dangerouslySetInnerHTML={ui('chevron-down', 'sel-ch', 14)} />
          </label>
          <label className="search">
            <span className="sr-only">Search icons</span>
            <span className="search-ic" aria-hidden="true" dangerouslySetInnerHTML={ui('search', 'search-ui', 17)} />
            <input type="search" placeholder="Search icons" value={query} onChange={(e) => setQuery(e.target.value)} />
            <kbd>{total}</kbd>
          </label>
          <div className="tune">
            <label className="range">
              <span>Size</span>
              <input type="range" min={16} max={64} step={4} value={s.size} onChange={(e) => set('size', +e.target.value)} />
              <output>{s.size}</output>
            </label>
            <label className="range">
              <span>Stroke</span>
              <input type="range" min={1} max={2.5} step={0.25} value={s.stroke} onChange={(e) => set('stroke', +e.target.value)} />
              <output>{s.stroke}</output>
            </label>
            <div className="colors" role="group" aria-label="Colour">
              <button className={`dot dot-auto${!s.color ? ' on' : ''}`} onClick={() => set('color', '')} title="Follow page colour">
                <span className="sr-only">Follow page colour</span>
              </button>
              {SWATCHES.map((c) => (
                <button key={c} className={`dot${s.color === c ? ' on' : ''}`} style={{ background: c }} onClick={() => set('color', c)} title={c}>
                  <span className="sr-only">Colour {c}</span>
                </button>
              ))}
              <label className={`dot dot-pick${s.color && !SWATCHES.includes(s.color) ? ' on' : ''}`} title="Any colour">
                <input type="color" value={s.color || '#5b6cff'} onChange={(e) => set('color', e.target.value)} aria-label="Pick any colour" />
              </label>
            </div>
            <button className={`chip push${s.animate ? ' on' : ''}`} onClick={() => set('animate', !s.animate)} aria-pressed={s.animate}>
              Motion
            </button>
            <button className={`chip${sound ? ' on' : ''}`} onClick={() => setSound(!sound)} aria-pressed={sound} title="Plays a soft sound when you hover an icon">
              Sound
            </button>
            <button className="chip ghost" onClick={() => setS(DEFAULTS)} disabled={!changed}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="wrap layout">
        <div className="grid-col">
          {groups.length ? (
            groups.map((g) => (
              <div className="group" key={g.id}>
                <h3 className="group-h">
                  <span>{g.name}</span>
                  <small>{g.items.length} icons</small>
                </h3>
                <ul className="grid">
                  {g.items.map((i) => (
                    <li key={i.name}>
                      <button
                        className={`cell dx-trigger${sel.name === i.name ? ' sel' : ''}`}
                        onPointerEnter={() => hoverSound(i.motion, i.name)}
                        onClick={() => {
                          setSel(i);
                          setSheet(true);
                        }}
                        title={i.name}
                      >
                        <span className="glyph" style={s.color ? { color: s.color } : undefined} dangerouslySetInnerHTML={{ __html: markup[i.name] }} />
                        <span className="name">{i.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <div className="empty">
              <p>Nothing matches “{query}”. Try a shorter word, like cart, user or chart.</p>
              <button className="btn btn-soft" onClick={() => { setQuery(''); setCat('all'); }}>
                Clear search
              </button>
            </div>
          )}
        </div>
        <Panel icon={sel} s={s} open={sheet} onClose={() => setSheet(false)} />
      </div>
    </section>
  );
}

function Panel({ icon, s, open, onClose }: { icon: IconMeta; s: Settings; open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<'React' | 'SVG' | 'Tailwind'>('React');
  const [copied, setCopied] = useState('');
  const cat = categories.find((c) => c.id === icon.category);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const svg = svgFor(icon, { ...s, color: s.color || 'currentColor' }, `dl-${icon.name}`, s.size, false);
  const code = tab === 'React' ? reactSnippet(icon, s) : tab === 'SVG' ? svg : tailwindSnippet(icon, s);
  const cdn = `https://cdn.jsdelivr.net/npm/dropx-icons/svg/${s.variant}/${icon.name}.svg`;

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      track('copy', { kind: label.toLowerCase(), item: icon.name, style: s.variant });
      setCopied(label);
      setTimeout(() => setCopied(''), 1400);
    } catch {
      setCopied('');
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([svg.replace(/ class="[^"]*"/, '')], { type: 'image/svg+xml' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${icon.name}-${s.variant}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    track('svg_download', { item: icon.name, style: s.variant });
  };

  return (
    <>
      <div className={`sheet-scrim${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`panel${open ? ' open' : ''}`} aria-label={`${icon.name} details`}>
        <div className="panel-in">
          <button className="close" onClick={onClose} aria-label="Close">
            <span aria-hidden="true" dangerouslySetInnerHTML={ui('close', 'p-close', 18)} />
          </button>
          <div className="stage dx-trigger" onPointerEnter={() => hoverSound(icon.motion, icon.name)} style={s.color ? { color: s.color } : undefined}>
            <span dangerouslySetInnerHTML={{ __html: svgFor(icon, s, `pv-${icon.name}`, Math.max(56, s.size * 2.5)) }} />
            <span className="stage-size">
              {s.size}px · {s.stroke}
            </span>
          </div>
          <div className="variants">
            {STYLES.map((v) => (
              <span key={v} className={v === s.variant ? 'on' : ''} title={v} style={s.color ? { color: s.color } : undefined}
                dangerouslySetInnerHTML={{ __html: svgFor(icon, { ...s, variant: v }, `st-${v}-${icon.name}`, 22, false) }} />
            ))}
          </div>
          <h2>{icon.name}</h2>
          <p className="meta">
            {cat?.name} <span>·</span> <code>{icon.component}</code>
          </p>
          <p className="tags">
            {icon.tags.slice(0, 6).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
          <div className="code">
            <div className="code-tabs" role="tablist">
              {(['React', 'SVG', 'Tailwind'] as const).map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
              <button className="code-copy" onClick={() => copy(tab, code)}>
                <span aria-hidden="true" dangerouslySetInnerHTML={ui(copied === tab ? 'check' : 'copy', 'p-copy', 14)} />
                {copied === tab ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre>
              <code>{code}</code>
            </pre>
          </div>
          <div className="panel-actions">
            <button className="btn" onClick={download}>
              <span aria-hidden="true" dangerouslySetInnerHTML={ui('download', 'p-dl', 16)} />
              Download SVG
            </button>
            <button className="btn btn-soft" onClick={() => copy('CDN', cdn)}>
              <span aria-hidden="true" dangerouslySetInnerHTML={ui(copied === 'CDN' ? 'check' : 'link', 'p-cdn', 16)} />
              {copied === 'CDN' ? 'Copied' : 'CDN link'}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
