import { P, C, R, icon, at } from '../scripts/lib/dsl.mjs';

export const category = { id: 'communication', name: 'Communication' };

const BUBBLE = 'M12 3.5c5 0 9 3.4 9 7.75S17 19 12 19c-1.1 0-2.2-.15-3.2-.45L4 20.5l1.3-3.9C3.85 15.2 3 13.3 3 11.25 3 6.9 7 3.5 12 3.5z';
const SQ = 'M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v9a2.5 2.5 0 0 1-2.5 2.5H9.5L5 21v-3.5A1.5 1.5 0 0 1 3.5 16z';
const BELL = 'M6 9.5a6 6 0 0 1 12 0c0 4.5 1.5 6.5 2.5 7.5h-17c1-1 2.5-3 2.5-7.5z';
const HANDSET = 'M5.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 7 7l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3.5 5.5a2 2 0 0 1 2-2z';
const dot = (cx = 18.5, cy = 5.5) => [C(cx, cy, 4, 'k'), C(cx, cy, 2.5, 'f')];

export const icons = [
  icon('mail', [R(2.5, 5, 19, 14, 2.5, 'b'), P('M3 7l9 6 9-6', 'd')], { tags: 'email envelope message' }),
  icon('mail-open', [P('M2.5 10 12 3.5 21.5 10v8.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z', 'b'), P('M2.5 10l9.5 6 9.5-6', 'd')], { tags: 'email read opened envelope' }),
  icon('inbox', [P('M2.5 13l3-8.5h13l3 8.5v5.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z', 'b'), P('M2.5 13h5l1.5 2.5h6l1.5-2.5h5', 'd')], { tags: 'tray messages received' }),
  icon('send', [P('M21 3 3 10.5l7 2.5 2.5 7z', 'b'), P('M10.25 13.25 21 3', 'd')], { tags: 'paper plane submit message', motion: 'nudge-ur' }),
  icon('chat', [P(BUBBLE, 'b')], { tags: 'message conversation talk bubble' }),
  icon('chat-group', [P('M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2v2.75L16.25 13'), P('M3 10a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3a2 2 0 0 1-2-2z', 'b')], { tags: 'group chat conversation team' }),
  icon('comment', [P(SQ, 'b'), P('M8 8.5h8M8 12.5h5', 'd')], { tags: 'feedback note reply discussion' }),
  icon('mention', [C(12, 12, 3.5), P('M15.5 8.5v4.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.5 6.9')], { tags: 'at sign tag username' }),
  icon('notification', [P(BELL, 'b'), P('M10 20a2.25 2.25 0 0 0 4 0')], { tags: 'bell alert reminder', motion: 'wiggle' }),
  icon('notification-off', [P(BELL, 'b'), P('M10 20a2.25 2.25 0 0 0 4 0'), at({ 'stroke-width': 4.5 }, P('M3.5 3.5l17 17', 'k')), P('M3.5 3.5l17 17')], { tags: 'mute bell silent off' }),
  icon('phone', [P(HANDSET, 'b')], { tags: 'call telephone contact', motion: 'wiggle' }),
  icon('video-call', [R(2.5, 6, 13, 12, 2.5, 'b'), P('M17.5 10.25 21.5 7.5v9l-4-2.75z', 'b')], { tags: 'camera meeting zoom call' }),
  icon('megaphone', [P('M3.5 9.5A1.5 1.5 0 0 1 5 8h3l8-4v16l-8-4H5a1.5 1.5 0 0 1-1.5-1.5z', 'b'), P('M7.5 16l1.5 4.5h2.5L10.25 17'), P('M19 9a4 4 0 0 1 0 6')], { tags: 'announce promote loudspeaker', motion: 'wiggle' }),
  icon('share', [C(18, 5.5, 2.5, 'b'), C(6, 12, 2.5, 'b'), C(18, 18.5, 2.5, 'b'), P('M8.25 10.75l7.5-4M8.25 13.25l7.5 4')], { tags: 'social send network' }),
  icon('link', [P('M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1')], { tags: 'url chain hyperlink' }),
  icon('reply', [P('M9.5 15.5 4 10l5.5-5.5'), P('M4 10h9.5a6.5 6.5 0 0 1 6.5 6.5V19')], { tags: 'respond answer back', motion: 'nudge-l' }),

  icon('chat-typing', [P(BUBBLE, 'b'), C(8, 11.25, 1.1, 'fd'), C(12, 11.25, 1.1, 'fd'), C(16, 11.25, 1.1, 'fd')], { tags: 'typing writing dots message', motion: 'pulse' }),
  icon('chat-unread', [P(BUBBLE, 'b'), ...dot(19, 5)], { tags: 'new message unread badge' }),
  icon('voice-message', [P(BUBBLE, 'b'), P('M8 10v2.5M10.5 8.5v5.5M13 9.5v3.5M15.5 10.25v2', 'd')], { tags: 'audio voice note record' }),
  icon('notification-badge', [P(BELL, 'b'), P('M10 20a2.25 2.25 0 0 0 4 0'), ...dot(18.5, 4.5)], { tags: 'bell new alert unread', motion: 'wiggle' }),
  icon('announcement', [P(SQ, 'b'), P('M12 7v4.25', 'd'), C(12, 14, 1, 'fd')], { tags: 'notice alert important update' }),
  icon('newsletter', [P('M4 4.5h12.5v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z', 'b'), P('M16.5 9.5H20v9a2 2 0 0 1-4 0'), P('M7 8h6.5M7 11.5h6.5M7 15h4', 'd')], { tags: 'news paper email digest' }),
  icon('sms', [R(5.5, 2.5, 13, 19, 2.5, 'b'), P('M10.5 18.5h3', 'd'), P('M8.5 8a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 8v2.5A1.5 1.5 0 0 1 14 12h-2.5l-2 1.5V12a1 1 0 0 1-1-1z', 'd')], { tags: 'text message mobile' }),
  icon('call-incoming', [P(HANDSET, 'b'), P('M20.5 3.5 15 9M15 4.5V9h4.5')], { tags: 'incoming call received phone', motion: 'nudge-dl' }),
  icon('call-missed', [P(HANDSET, 'b'), P('M15.5 3.5l5 5M20.5 3.5l-5 5')], { tags: 'missed call phone', motion: 'wiggle' }),
  icon('contact-book', [R(4.5, 2.5, 15, 19, 2.5, 'b'), P('M2.5 7.5h3M2.5 12h3M2.5 16.5h3'), C(12.5, 9.75, 2.5, 'd'), P('M8.5 16.5a4 4 0 0 1 8 0', 'd')], { tags: 'contacts address book directory' }),
  icon('support-ticket', [P('M3 7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-2.5a2.5 2.5 0 0 0 0-5z', 'b'), P('M10.25 10a1.75 1.75 0 1 1 2.5 1.6c-.5.25-.75.65-.75 1.15v.25', 'd'), C(12, 15.25, 0.9, 'fd')], { tags: 'help desk ticket question issue' }),
  icon('feedback-form', [R(4.5, 2.5, 15, 19, 2.5, 'b'), P('M8 7h8M8 10.5h5', 'd'), P('M12 12.75l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z', 'fd')], { tags: 'survey review form rating' }),
  icon('emoji-reaction', [C(11, 13, 8, 'b'), C(8.25, 11.5, 1, 'fd'), C(13.75, 11.5, 1, 'fd'), P('M7.75 15.5a4 4 0 0 0 6.5 0', 'd'), C(18.5, 5.5, 4.5, 'k'), P('M18.5 3v5M16 5.5h5')], { tags: 'emoji smile react add', motion: 'wiggle' }),
  icon('broadcast', [C(12, 12, 2, 'f'), P('M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13')], { tags: 'live signal radio stream', motion: 'pulse' }),
];
