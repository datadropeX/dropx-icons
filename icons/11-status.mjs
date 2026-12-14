import { P, C, icon, at, gear, star } from '../scripts/lib/dsl.mjs';

export const category = { id: 'status', name: 'Status and settings' };

const EYE = 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z';

export const icons = [
  icon('settings', [P(gear(12, 12, 9.5, 7.25, 8, 0.5), 'b'), C(12, 12, 3, 'd')], { tags: 'gear cog preferences options', motion: 'spin' }),
  icon('sliders', [P('M3.5 6h9.75M17.75 6h2.75M3.5 12h3.75M11.75 12h8.75M3.5 18h11.75M19.75 18h.75'), C(15.5, 6, 2.25, 'b'), C(9.5, 12, 2.25, 'b'), C(17.5, 18, 2.25, 'b')], { tags: 'adjust controls filters tune' }),
  icon('edit', [P('M15.5 4.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z', 'b'), P('M13.5 6.5l3 3', 'd')], { tags: 'pencil write change modify', motion: 'wiggle' }),
  icon('save', [P('M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z', 'b'), P('M7.5 3.5v4h7v-4M7 20.5v-6h10v6', 'd')], { tags: 'floppy disk store keep' }),
  icon('refresh', [P('M20 11a8 8 0 0 0-14.5-3.5M4 13a8 8 0 0 0 14.5 3.5M5 3.5v4h4M19 20.5v-4h-4')], { tags: 'reload sync update', motion: 'spin' }),
  icon('info', [C(12, 12, 9, 'b'), P('M12 11v5.5', 'd'), C(12, 7.75, 1.1, 'fd')], { tags: 'information about details' }),
  icon('help', [C(12, 12, 9, 'b'), P('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.45V14', 'd'), C(12, 17, 1.1, 'fd')], { tags: 'question support faq' }),
  icon('warning', [P('M10.3 4.2a2 2 0 0 1 3.4 0l7.5 13.3a2 2 0 0 1-1.7 3H4.5a2 2 0 0 1-1.7-3z', 'b'), P('M12 9.5V14', 'd'), C(12, 17, 1.1, 'fd')], { tags: 'alert caution attention', motion: 'wiggle' }),
  icon('error', [C(12, 12, 9, 'b'), P('M9 9l6 6M15 9l-6 6', 'd')], { tags: 'fail cancel wrong', motion: 'wiggle' }),
  icon('success', [C(12, 12, 9, 'b'), P('M8 12.25l2.75 2.75L16 9.5', 'd')], { tags: 'done check ok complete' }),
  icon('loading', [P('M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1')], { tags: 'spinner wait progress busy', motion: 'spin' }),
  icon('eye', [P(EYE, 'b'), C(12, 12, 3, 'd')], { tags: 'view show visible preview' }),
  icon('eye-off', [P(EYE, 'b'), C(12, 12, 3, 'd'), at({ 'stroke-width': 4.5 }, P('M4 4l16 16', 'k')), P('M4 4l16 16')], { tags: 'hide hidden invisible' }),
  icon('star', [P(star(12, 12.5, 9.5, 4.4), 'b')], { tags: 'favourite rating like' }),
  icon('heart', [P('M12 20s-8.5-4.75-8.5-10.75A4.75 4.75 0 0 1 12 6.5a4.75 4.75 0 0 1 8.5 2.75C20.5 15.25 12 20 12 20z', 'b')], { tags: 'love like favourite', motion: 'pulse' }),
  icon('bookmark', [P('M6 4.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4z', 'b')], { tags: 'save later mark' }),
];
