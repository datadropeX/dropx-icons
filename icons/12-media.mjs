import { P, C, R, icon, at } from '../scripts/lib/dsl.mjs';

export const category = { id: 'media', name: 'Editor and media' };

const QUOTE = (x) => [P(`M${x} 12.5a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 ${x} 15.5z`, 'b'), P(`M${x} 12.5V10a4 4 0 0 1 4-4`)];

export const icons = [
  icon('bold', [at({ 'stroke-width': 2.25 }, P('M7 12V4.5h5.5a3.75 3.75 0 0 1 0 7.5H7zm0 0h6.5a3.75 3.75 0 0 1 0 7.5H7z'))], { tags: 'text strong format' }),
  icon('italic', [P('M10 4.5h8M6 19.5h8M14.5 4.5l-5 15')], { tags: 'text slant format' }),
  icon('underline', [P('M7 4v6.5a5 5 0 0 0 10 0V4M5 20.5h14')], { tags: 'text format line' }),
  icon('strikethrough', [P('M16.5 6.5c-.6-1.6-2.3-2.5-4.5-2.5-2.6 0-4.5 1.3-4.5 3.4 0 1.6 1 2.6 3 3.1M4 12h16M15.8 14.5c.5.6.7 1.2.7 2 0 2.2-2 3.5-4.5 3.5-2.4 0-4.2-1-4.9-2.7')], { tags: 'text strike delete format' }),
  icon('heading', [P('M6 4.5v15M18 4.5v15M6 12h12M4 4.5h4M16 4.5h4M4 19.5h4M16 19.5h4')], { tags: 'title h1 text' }),
  icon('align-left', [P('M4 6h16M4 10h10M4 14h16M4 18h10')], { tags: 'text paragraph left' }),
  icon('align-center', [P('M4 6h16M7 10h10M4 14h16M7 18h10')], { tags: 'text paragraph centre' }),
  icon('align-right', [P('M4 6h16M10 10h10M4 14h16M10 18h10')], { tags: 'text paragraph right' }),
  icon('list-bullet', [C(5, 6, 1.25, 'f'), C(5, 12, 1.25, 'f'), C(9.5, 18, 1.25, 'f'), P('M9 6h11M9 12h11M13.5 18H20')], { tags: 'unordered list bullets' }),
  icon('list-number', [P('M3.5 4.25 5 3.25v5.5M3.5 14a1.5 1.5 0 0 1 3 .25c0 .9-1 1.6-3 3.25h3M10 5h10M10 8.5h6M10 14.5h10M10 18h6')], { tags: 'ordered list numbers steps' }),
  icon('quote', [...QUOTE(4), ...QUOTE(13.5)], { tags: 'blockquote citation testimonial' }),
  icon('code-block', [R(2.5, 3.5, 19, 17, 2.5, 'b'), P('M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5', 'd')], { tags: 'code snippet pre editor' }),
  icon('table-insert', [R(2.5, 3.5, 15, 13, 2, 'b'), P('M2.5 8h15M2.5 12.25h15M9.5 8v8.5', 'd'), C(18, 17.5, 4.75, 'k'), P('M18 14.5v6M15 17.5h6')], { tags: 'add table grid insert' }),
  icon('text-color', [P('M6.5 15 12 3.5 17.5 15M8.5 11h7'), R(3.5, 18, 17, 2.5, 1, 'b')], { tags: 'font colour letter' }),
  icon('highlight', [P('M8.5 13.5 15.5 3.75a1.5 1.5 0 0 1 2.1-.35l2.4 1.75a1.5 1.5 0 0 1 .35 2.1L13.25 17z', 'b'), P('M8.5 13.5 6.5 17l2.5 1.75 3-1.25M3.5 20.75h7')], { tags: 'marker highlighter mark' }),
  icon('font', [P('M3 18 7.5 6l4.5 12M4.75 14h5.5M20 12v6'), C(17, 15, 3)], { tags: 'typeface typography text' }),
  icon('image-crop', [P('M6.5 2.5v13a2 2 0 0 0 2 2h13M2.5 6.5h13a2 2 0 0 1 2 2v13')], { tags: 'crop trim resize photo' }),
  icon('image-rotate', [R(3, 9, 12, 12, 2, 'b'), P('M3.5 18.5 7 15l3 3 1.5-1.5 3 3', 'd'), P('M12.5 3.5H14a5 5 0 0 1 5 5V11M16.75 8.75 19 11l2.25-2.25')], { tags: 'rotate turn photo' }),
  icon('color-picker', [P('M12 3a9 9 0 0 0 0 18c1.1 0 1.75-.75 1.75-1.65 0-.45-.2-.85-.45-1.15-.25-.3-.4-.65-.4-1.1 0-.9.75-1.6 1.65-1.6h1.95a4.5 4.5 0 0 0 4.5-4.5C21 6.6 17 3 12 3z', 'b'), C(7.5, 11.5, 1.2, 'fd'), C(9.5, 7.25, 1.2, 'fd'), C(14.5, 7.25, 1.2, 'fd'), C(17, 11, 1.2, 'fd')], { tags: 'palette colours paint' }),
  icon('eyedropper', [P('M12.5 7.5 17 3a2.12 2.12 0 0 1 3 3l-4.5 4.5z', 'b'), P('M11 6l7 7M13.5 8.5 4.5 17.5V19.5h2l9-9')], { tags: 'pick colour sample dropper' }),
  icon('pen-tool', [P('M12 3l6 8.5-3 6H9l-3-6z', 'b'), P('M12 3v7', 'd'), C(12, 11.5, 1.5, 'fd'), P('M9 20.5h6')], { tags: 'vector bezier path design' }),
  icon('brush', [P('M11 12.5l1.5 1.5c0 3-2 5.5-5.5 5.5H3.5c1.5-1 1.5-2.5 1.5-4 0-2 2-3.5 3.5-3.5z', 'b'), P('M11.75 13.25 20.5 4.5')], { tags: 'paint draw art' }),
  icon('eraser', [P('M8 20.5 3.6 16.1a1.5 1.5 0 0 1 0-2.1l9.8-9.8a1.5 1.5 0 0 1 2.1 0l4.4 4.4a1.5 1.5 0 0 1 0 2.1L10.1 20.5z', 'b'), P('M8.5 9l6.5 6.5', 'd'), P('M10 20.5h10')], { tags: 'erase clear remove rubber' }),
  icon('layers', [P('M12 3.5l9 4.5-9 4.5-9-4.5z', 'b'), P('M3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5')], { tags: 'stack levels design arrange' }),
  icon('shapes', [P('M7 3l4 7H3z', 'b'), C(17, 6.75, 3.75, 'b'), R(8, 13, 8, 8, 1.5, 'b')], { tags: 'geometry circle square triangle' }),
  icon('play', [P('M7 4.5v15a1 1 0 0 0 1.5.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z', 'b')], { tags: 'start video audio run' }),
  icon('pause', [R(6, 4.5, 4, 15, 1.25, 'b'), R(14, 4.5, 4, 15, 1.25, 'b')], { tags: 'hold wait media' }),
  icon('stop', [R(5, 5, 14, 14, 2.5, 'b')], { tags: 'end halt media' }),
  icon('volume', [P('M4 9.5h3l5-4.5v14l-5-4.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z', 'b'), P('M15.5 9a4 4 0 0 1 0 6M18.5 6a8 8 0 0 1 0 12')], { tags: 'sound speaker audio', motion: 'pulse' }),
  icon('microphone', [R(9, 2.5, 6, 11.5, 3, 'b'), P('M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4')], { tags: 'mic record voice audio', motion: 'pulse' }),
];
