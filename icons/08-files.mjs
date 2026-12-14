import { P, C, R, icon, at } from '../scripts/lib/dsl.mjs';

export const category = { id: 'files', name: 'Files and media' };

const FILE = 'M6 2.5h8l5 5v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z';
const file = (inner = [], extra = []) => [P(FILE, 'b'), P('M14 2.5V6a1.5 1.5 0 0 0 1.5 1.5H19', 'd'), ...inner.map((d) => P(d, 'd')), ...extra];
const FOLDER = 'M2.5 6.5a2 2 0 0 1 2-2h4.2l2 2.5h8.8a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z';
const folder = (inner = [], extra = []) => [P(FOLDER, 'b'), ...inner.map((d) => P(d, 'd')), ...extra];
const CLOUD = 'M7 19.5a4.5 4.5 0 0 1-.9-8.9 6 6 0 0 1 11.6-1.3A5 5 0 0 1 17.5 19.5z';
const cloud = (inner = [], extra = []) => [P(CLOUD, 'b'), ...inner.map((d) => P(d, 'd')), ...extra];

export const icons = [
  icon('file', file(), { tags: 'document page blank' }),
  icon('file-text', file(['M8 9.5h3M8 13h8M8 16.5h8']), { tags: 'document text notes txt' }),
  icon('file-image', file(['M7.5 18.5l3-3 2 2 1.5-1.5 2.5 2.5'], [C(9.75, 11.75, 1.25, 'fd')]), { tags: 'picture photo jpg png' }),
  icon('file-pdf', file(['M9.5 18.5v-7.5h2.75a2.25 2.25 0 0 1 0 4.5H9.5']), { tags: 'pdf document acrobat' }),
  icon('file-csv', file(['M8 11.5h2.5M8 15h2.5M8 18.5h2.5M13.5 11.5H16M13.5 15H16M13.5 18.5H16']), { tags: 'csv data comma export' }),
  icon('folder', folder(), { tags: 'directory files' }),
  icon('folder-open', [P('M3.5 19.5V6A1.5 1.5 0 0 1 5 4.5h4L11 7h7.5A1.5 1.5 0 0 1 20 8.5V10'), P('M3.5 19.5 6 11.5a1.5 1.5 0 0 1 1.4-1h13.1a1 1 0 0 1 1 1.3l-2.3 6.9a1.5 1.5 0 0 1-1.4 1z', 'b')], { tags: 'directory open browse' }),
  icon('upload', [P('M12 15.5V3.5M7.5 8 12 3.5 16.5 8'), P('M3.5 14.5v4a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4')], { tags: 'upload send import', motion: 'nudge-u' }),
  icon('download', [P('M12 3.5v12M7.5 11l4.5 4.5 4.5-4.5'), P('M3.5 14.5v4a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4')], { tags: 'download save export', motion: 'nudge-d' }),
  icon('cloud-upload', cloud(['M12 16.75v-5M9.75 14 12 11.75 14.25 14']), { tags: 'cloud upload backup', motion: 'nudge-u' }),
  icon('cloud-sync', cloud(['M14.75 13.75a2.75 2.75 0 0 0-5.1-1.3M9.25 15.25a2.75 2.75 0 0 0 5.1 1.3M9.5 10.75v1.75h1.75M14.5 18.25V16.5h-1.75']), { tags: 'sync cloud backup refresh', motion: 'spin' }),
  icon('image', [R(3, 3, 18, 18, 2.5, 'b'), C(8.5, 8.5, 1.75, 'd'), P('M3.5 17l5-5 4 4 2.5-2.5 5.5 5.5', 'd')], { tags: 'picture photo gallery' }),
  icon('video', [R(2.5, 4.5, 19, 15, 2.5, 'b'), P('M10 9v6l5-3z', 'fd')], { tags: 'movie play clip film' }),
  icon('attachment', [P('M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.65 1.65 0 0 1-2.35-2.35l7.8-7.8')], { tags: 'paperclip attach file', motion: 'wiggle' }),
  icon('copy', [R(8, 8, 13, 13, 2.5, 'b'), P('M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8')], { tags: 'duplicate clipboard clone' }),
  icon('trash', [P('M3.5 6h17M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6'), P('M5.5 6l1 13.6a2 2 0 0 0 2 1.9h7a2 2 0 0 0 2-1.9l1-13.6', 'b'), P('M10 10.5v6M14 10.5v6', 'd')], { tags: 'delete remove bin', motion: 'wiggle' }),

  icon('file-zip', file(['M10.5 3v1.5M12 5.5V7M10.5 8v1.5M12 10.5V12M10.25 13.5h3.5v3.75h-3.5z']), { tags: 'zip archive compressed rar' }),
  icon('file-doc', file(['M8 11.5l1.5 6 2.5-5 2.5 5 1.5-6']), { tags: 'word document docx' }),
  icon('file-sheet', file(['M7.5 11h9v7.5h-9zM7.5 14.75h9M12 11v7.5']), { tags: 'excel spreadsheet xlsx table' }),
  icon('file-slide', file(['M7.5 11h9v5.5h-9zM12 16.5v2']), { tags: 'powerpoint presentation pptx slides' }),
  icon('file-code', file(['M10 11.5l-2 2.5 2 2.5M14 11.5l2 2.5-2 2.5']), { tags: 'code source script html' }),
  icon('file-audio', file(['M10.5 17.5v-6l4-1v5.5'], [C(9.25, 17.5, 1.25, 'fd'), C(13.25, 16, 1.25, 'fd')]), { tags: 'audio music mp3 sound' }),
  icon('file-video', file([], [P('M10 11.5v6l5-3z', 'fd')]), { tags: 'video movie mp4 clip' }),
  icon('folder-shared', folder(['M9 17.75a3 3 0 0 1 6 0'], [C(12, 12.25, 1.75, 'd')]), { tags: 'shared folder team access' }),
  icon('folder-lock', folder(['M10.25 13.25v-1a1.75 1.75 0 0 1 3.5 0v1'], [R(9.25, 13.25, 5.5, 4, 0.75, 'fd')]), { tags: 'private secure folder locked' }),
  icon('archive', [R(2.5, 3.5, 19, 5, 1.5, 'b'), P('M4 8.5v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-10', 'b'), P('M2.5 8.5h19M10 12.5h4', 'd')], { tags: 'box store old files' }),
  icon('cloud-download', cloud(['M12 11.5v5M9.75 14.25 12 16.5l2.25-2.25']), { tags: 'cloud download restore', motion: 'nudge-d' }),
  icon('cloud-offline', cloud([], [at({ 'stroke-width': 4.5 }, P('M3.5 3.5l17 17', 'k')), P('M3.5 3.5l17 17')]), { tags: 'offline disconnected no sync' }),
  icon('storage-drive', [P('M2.5 15l3-9.5A2 2 0 0 1 7.4 4h9.2a2 2 0 0 1 1.9 1.5l3 9.5'), R(2.5, 13, 19, 7, 2, 'b'), C(17.5, 16.5, 1, 'fd'), P('M6 16.5h5', 'd')], { tags: 'hard drive disk storage ssd' }),
  icon('version-history', [P('M3.5 12a8.5 8.5 0 1 0 2.5-6'), P('M3.5 3.5V8H8'), P('M12 7.5V12l3 2')], { tags: 'history versions revisions restore', motion: 'spin' }),
];
