import * as React from 'react';
import type { IconStyle, Motion } from './types';
import css from './styles.css';
import { listenForSoundUnlock, playSound } from './sound';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref' | 'color'> {
  /** Width and height. Default 24. */
  size?: number | string;
  /** Main colour. Default currentColor, so the icon follows the text colour. */
  color?: string;
  /** Line width. Default 1.5. */
  strokeWidth?: number | string;
  /** outline (default), solid or duotone. */
  variant?: IconStyle;
  /** Duotone only: colour of the tinted layer. */
  secondaryColor?: string;
  /** Duotone only: opacity of the tinted layer (0.3 by default, 1 when secondaryColor is set). */
  secondaryOpacity?: number;
  /** true or "hover": soft motion on hover. "loop": plays all the time. */
  animate?: boolean | 'hover' | 'loop';
  /** Override the icon's own motion. */
  motion?: Motion;
  /** Plays a soft sound on hover. Off by default. Browsers allow it after the first click or key press on the page. */
  sound?: boolean;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  title?: string;
}

export type DropXIcon = React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>> & {
  iconName: string;
};

type Defaults = Pick<IconProps, 'size' | 'color' | 'strokeWidth' | 'variant' | 'secondaryColor' | 'secondaryOpacity' | 'animate' | 'sound' | 'className'>;

const IconContext = React.createContext<Defaults>({});

/** Sets default props for every DropX icon inside it. */
export function DropXIconsProvider({ children, ...value }: Defaults & { children?: React.ReactNode }) {
  return React.createElement(IconContext.Provider, { value }, children);
}

const STYLE_INDEX: Record<IconStyle, number> = { outline: 0, solid: 1, duotone: 2 };
const CSS_ID = 'dropx-icons-css';

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById(CSS_ID)) return;
  const el = document.createElement('style');
  el.id = CSS_ID;
  el.textContent = css;
  document.head.appendChild(el);
}

const escTitle = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Builds an icon component from its markup: [outline, solid, duotone]. */
export function createIcon(name: string, defaultMotion: Motion, markup: [string, string, string]): DropXIcon {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>(function Icon(props, ref) {
    const ctx = React.useContext(IconContext);
    const {
      size = ctx.size ?? 24,
      color = ctx.color ?? 'currentColor',
      strokeWidth = ctx.strokeWidth ?? 1.5,
      variant = ctx.variant ?? 'outline',
      secondaryColor = ctx.secondaryColor,
      secondaryOpacity = ctx.secondaryOpacity,
      animate = ctx.animate ?? false,
      motion = defaultMotion,
      sound = ctx.sound ?? false,
      title,
      className,
      style,
      onPointerEnter,
      ...rest
    } = props;

    const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const html = React.useMemo(() => {
      const body = (markup[STYLE_INDEX[variant]] ?? markup[0]).split('__MASK__').join(`dx${uid}`);
      return title ? `<title>${escTitle(title)}</title>${body}` : body;
    }, [variant, uid, title]);

    React.useInsertionEffect(() => {
      if (animate) injectCss();
    }, [animate]);

    React.useEffect(() => {
      if (sound) listenForSoundUnlock();
    }, [sound]);

    const classes = ['dx-icon', `dx-${name}`];
    if (animate) classes.push('dx-animate', `dx-m-${motion}`);
    if (animate === 'loop') classes.push('dx-loop');
    if (ctx.className) classes.push(ctx.className);
    if (className) classes.push(className);

    const vars: Record<string, string | number> = {};
    if (secondaryColor) vars['--dx-secondary'] = secondaryColor;
    if (secondaryOpacity !== undefined || secondaryColor) vars['--dx-secondary-opacity'] = secondaryOpacity ?? 1;

    return React.createElement('svg', {
      ref,
      xmlns: 'http://www.w3.org/2000/svg',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: color,
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: classes.join(' '),
      style: { color, ...vars, ...style },
      'aria-hidden': title ? undefined : true,
      role: title ? 'img' : undefined,
      focusable: 'false',
      onPointerEnter: sound
        ? (e: React.PointerEvent<SVGSVGElement>) => {
            playSound({ kind: motion, seed: name });
            onPointerEnter?.(e);
          }
        : onPointerEnter,
      ...rest,
      dangerouslySetInnerHTML: { __html: html },
    });
  }) as DropXIcon;
  Icon.displayName = name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());
  Icon.iconName = name;
  return Icon;
}
