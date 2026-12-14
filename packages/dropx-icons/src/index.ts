import { categories, icons, markup } from './generated/data';
import type { IconMeta, IconStyle } from './types';

export type { IconMeta, CategoryMeta, IconStyle, Motion } from './types';
export { categories, icons };
export { playSound, unlockSound, listenForSoundUnlock, isSoundReady, soundKindFor } from './sound';
export type { SoundOptions, SoundKind } from './sound';

/** Every icon name, in catalogue order. */
export const iconNames: string[] = icons.map((i) => i.name);

/** Metadata for one icon, or undefined if the name is unknown. */
export function getIcon(name: string): IconMeta | undefined {
  return icons.find((i) => i.name === name);
}

export interface ToSvgOptions {
  variant?: IconStyle;
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  /** Duotone only: colour of the tinted layer. */
  secondaryColor?: string;
  /** Duotone only: opacity of the tinted layer (0.3 by default, 1 when secondaryColor is set). */
  secondaryOpacity?: number;
  /** Mask id prefix; give each SVG on one page its own if you inline many copies. */
  id?: string;
  className?: string;
}

const esc = (v: string | number) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Returns the icon as an SVG string, ready to inline or save. */
export function toSvg(name: string, options: ToSvgOptions = {}): string {
  const m = markup[name];
  if (!m) throw new Error(`dropx-icons: unknown icon "${name}"`);
  const { variant = 'outline', size = 24, color = 'currentColor', strokeWidth = 1.5, secondaryColor, secondaryOpacity, id = `dx-${name}`, className } = options;
  let inner = m[variant].split('__MASK__').join(esc(id));
  if (variant === 'duotone' && (secondaryColor || secondaryOpacity !== undefined)) {
    inner = inner.replace(/<[a-z]+[^>]*class="dx-secondary"[^>]*>/g, (tag) => {
      let t = tag.replace(/fill-opacity="[^"]*"/, `fill-opacity="${esc(secondaryOpacity ?? 1)}"`);
      if (secondaryColor) t = t.replace(/fill="currentColor"/, `fill="${esc(secondaryColor)}"`);
      return t;
    });
  }
  const cls = className ? ` class="${esc(className)}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${esc(size)}" height="${esc(size)}" viewBox="0 0 24 24" fill="none" stroke="${esc(color)}" stroke-width="${esc(strokeWidth)}" stroke-linecap="round" stroke-linejoin="round"${cls}>${inner.split('currentColor').join(esc(color))}</svg>`;
}
