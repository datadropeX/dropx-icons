export type IconStyle = 'outline' | 'solid' | 'duotone';

export type Motion =
  | 'pop' | 'spin' | 'wiggle' | 'pulse' | 'grow' | 'draw' | 'twinkle'
  | 'nudge-l' | 'nudge-r' | 'nudge-u' | 'nudge-d' | 'nudge-ur' | 'nudge-dl' | 'nudge-dr';

export interface IconMeta {
  name: string;
  component: string;
  category: string;
  tags: string[];
  motion: Motion;
}

export interface CategoryMeta {
  id: string;
  name: string;
  count: number;
}
