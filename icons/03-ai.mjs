import { P, C, R, L, icon, at, tf, sparkle, rr } from '../scripts/lib/dsl.mjs';

export const category = { id: 'ai', name: 'AI and automation' };

// The AI family shares one sparkle: inside a shape it is a filled cut-out,
// next to a shape it is a small body in the top-right corner.
const sp = (cx, cy, r, role = 'b') => P(sparkle(cx, cy, r), role);
const corner = () => sp(18.5, 5.5, 3.25);
const brainPath =
  'M12 5.5C11.3 4 10 3.5 8.75 3.5 6.9 3.5 5.5 5 5.5 6.75 3.9 7.3 3 8.7 3 10.25c0 1 .4 1.9 1 2.5-.6.6-1 1.5-1 2.5C3 17.3 4.7 19 6.75 19c.4 1.1 1.3 1.75 2.5 1.75 1.5 0 2.75-1 2.75-2.5zM12 5.5c.7-1.5 2-2 3.25-2 1.85 0 3.25 1.5 3.25 3.25 1.6.55 2.5 1.95 2.5 3.5 0 1-.4 1.9-1 2.5.6.6 1 1.5 1 2.5 0 2.05-1.7 3.75-3.75 3.75-.4 1.1-1.3 1.75-2.5 1.75-1.5 0-2.75-1-2.75-2.5z';
const bubble = 'M5.5 3.5h13A2.5 2.5 0 0 1 21 6v9a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5v-3.5h-.5A2.5 2.5 0 0 1 3 15V6a2.5 2.5 0 0 1 2.5-2.5z';
const shield = 'M12 2.75 19.5 5.6v5.65c0 4.6-3.2 8.45-7.5 9.75-4.3-1.3-7.5-5.15-7.5-9.75V5.6z';

export const icons = [
  icon('ai-sparkle', [sp(10, 13.5, 7.5), sp(18.5, 5, 3)], { tags: 'magic generate ai stars', motion: 'twinkle' }),
  icon('ai-chat', [P(bubble, 'b'), sp(12, 10.5, 4, 'fd')], { tags: 'assistant conversation chatbot message', motion: 'twinkle' }),
  icon('ai-agent', [R(4, 8.5, 16, 12, 3.5, 'b'), C(9.25, 13.75, 1.4, 'fd'), C(14.75, 13.75, 1.4, 'fd'), P('M10 17.25h4', 'd'), P('M12 8.5V6.5M2.5 13v3M21.5 13v3'), sp(12, 4, 2.25, 'f')], { tags: 'robot bot assistant autonomous', motion: 'wiggle' }),
  icon('ai-prompt', [R(2.5, 6, 19, 12, 3, 'b'), P('M6.5 10l2 2-2 2M11 14h2.5', 'd'), sp(17.25, 12, 2.5, 'fd')], { tags: 'input command instruction', motion: 'twinkle' }),
  icon('ai-generate-image', [R(3, 8, 14, 12.5, 2.5, 'b'), P('M3 17.5l3.5-3.5 3 3 2-2 5.5 5.5', 'd'), C(8, 11.75, 1.25, 'fd'), sp(18.75, 4.75, 3)], { tags: 'picture create art image generation', motion: 'twinkle' }),
  icon('ai-generate-text', [P('M3 5h8M3 9.5h10M3 14h18M3 18.5h12'), sp(18.5, 6, 3.25)], { tags: 'write content copy generation', motion: 'twinkle' }),
  icon('ai-voice', [P('M3.5 10v4M7 7v10M10.5 4v16M14 8.5v7'), sp(19, 12, 3)], { tags: 'speech audio wave voice assistant', motion: 'pulse' }),
  icon('ai-model', [C(5, 6.5, 2.25, 'b'), C(5, 17.5, 2.25, 'b'), C(12, 12, 2.25, 'b'), C(19, 6.5, 2.25, 'b'), C(19, 17.5, 2.25, 'b'), P('M6.8 7.9l3.4 2.7M6.8 16.1l3.4-2.7M13.8 10.6l3.4-2.7M13.8 13.4l3.4 2.7')], { tags: 'neural network llm model' }),
  icon('ai-brain', [P(brainPath, 'b'), P('M12 5.5v12.75M7.5 9.75c1.6 0 2.75 1.1 2.75 2.75M16.5 9.75c-1.6 0-2.75 1.1-2.75 2.75', 'd')], { tags: 'intelligence mind think' , motion: 'pulse' }),
  icon('ai-token', [P('M12 2.75l8 4.6v9.3l-8 4.6-8-4.6v-9.3z', 'b'), sp(12, 12, 4.25, 'fd')], { tags: 'tokens usage unit llm', motion: 'spin' }),
  icon('ai-context-window', [P('M7.5 4H5.5A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20h2M16.5 4h2A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-2'), P('M8 9h8M8 12h8M8 15h5')], { tags: 'context length memory window llm' }),
  icon('ai-rag-search', [R(3, 2.5, 10, 14, 2, 'b'), P('M6 6.5h4M6 10h2.5', 'd'), C(16.5, 16, 3.75, 'b'), P('M19.25 18.75 21.5 21')], { tags: 'retrieval documents search rag', motion: 'wiggle' }),
  icon('ai-embedding', [P('M5 19 18.5 9.5M5 19l6-14M5 19h14'), C(5, 19, 1.75, 'f'), C(18.5, 9.5, 1.75, 'f'), C(11, 5, 1.75, 'f'), C(19, 19, 1.75, 'f')], { tags: 'vector space dimensions' }),
  icon('ai-fine-tune', [P('M6 3.5v4M6 11.5v9M12 3.5v9M12 16.5v4M18.5 13.25v7.25'), C(6, 9.5, 2, 'b'), C(12, 14.5, 2, 'b'), sp(18.5, 7.5, 3.25)], { tags: 'tuning adjust training sliders' }),
  icon('ai-workflow', [R(3, 3.5, 7, 7, 2, 'b'), R(14, 14, 7, 7, 2, 'b'), P('M6.5 10.5v4.5a2.5 2.5 0 0 0 2.5 2.5h5'), sp(17.5, 7, 3.5)], { tags: 'flow pipeline nodes automation', motion: 'twinkle' }),
  icon('ai-automation', [P('M12.5 2.5 4.5 13.5h6.5L10 21.5l8-11h-6.5z', 'b'), sp(19.5, 4.5, 2.5)], { tags: 'bolt lightning auto fast zap', motion: 'twinkle' }),
  icon('ai-copilot', [P('M3 13c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4v1.5c0 2.2-1.8 4-4 4h-2.5L13 16.5h-2l-1.5 2H7c-2.2 0-4-1.8-4-4z', 'b'), C(8, 13.75, 2.25, 'd'), C(16, 13.75, 2.25, 'd'), sp(12, 4.25, 2.75)], { tags: 'pilot assistant helper goggles', motion: 'twinkle' }),
  icon('ai-summarize', [P('M3.5 6h11M3.5 10.5h8M3.5 15h5.5M3.5 19.5h4'), sp(17, 14.5, 4)], { tags: 'summary tldr shorten digest', motion: 'twinkle' }),
  icon('ai-translate', [P('M3 20.5l3.75-10 3.75 10M4.4 17h4.7'), P('M13 5h8M17 3v2M14.25 7.5c1 3.25 3 5.5 6.25 6.75M19.75 7.5c-1 3.25-3 5.5-6.25 6.75')], { tags: 'language translation localise' }),
  icon('ai-code', [P('M7.5 6.5 2.5 12l5 5.5M16.5 6.5l5 5.5-5 5.5'), sp(12, 12, 4, 'f')], { tags: 'programming developer copilot code', motion: 'twinkle' }),
  icon('ai-guardrail', [P(shield, 'b'), sp(12, 11.5, 4, 'fd')], { tags: 'safety guard protect policy', motion: 'pop' }),
  icon('ai-human-in-loop', [P('M20.5 12a8.5 8.5 0 0 1-14.9 5.6M3.5 12a8.5 8.5 0 0 1 14.9-5.6'), P('M18.75 3v3.75H15M5.25 21v-3.75H9'), C(12, 10, 2.25, 'b'), P('M8.75 16.25a3.25 3.25 0 0 1 6.5 0', 'b')], { tags: 'review approval person loop', motion: 'spin' }),
  icon('ai-memory', [R(2.5, 6, 19, 9.5, 2, 'b'), R(5.5, 8.75, 3, 4, 0.75, 'd'), R(15.5, 8.75, 3, 4, 0.75, 'd'), sp(12, 10.75, 2.5, 'fd'), P('M6 15.5v3M10 15.5v3M14 15.5v3M18 15.5v3')], { tags: 'ram remember storage recall' }),
  icon('ai-tool-call', [P('M11.3 10.3a5 5 0 0 1 6.3-6.4L15 6.5l.5 2.5 2.5.5 2.6-2.6a5 5 0 0 1-6.4 6.3l-6.7 6.7a1.77 1.77 0 0 1-2.5-2.5z', 'b'), sp(18, 17.75, 3)], { tags: 'wrench function tools plugin', motion: 'wiggle' }),

  // More AI
  icon('ai-image-edit', [R(3, 3, 12.5, 12.5, 2.5, 'b'), P('M3 12.5l3-3 3 3 2-2 4.5 4.5', 'd'), C(7.5, 7.5, 1.25, 'fd'), P('M19 11.5l2 2-6.5 6.5-2.75.75.75-2.75z', 'b')], { tags: 'photo retouch edit image' }),
  icon('ai-image-upscale', [R(3, 11, 10, 10, 2, 'b'), P('M3 18l2.5-2.5 2 2 1.5-1.5L13 20', 'd'), P('M14.5 9.5 20.5 3.5M15.5 3.5h5v5'), sp(18.5, 16.5, 3)], { tags: 'enhance resolution enlarge hd' }),
  icon('ai-remove-background', [at({ 'stroke-dasharray': '2.5 3' }, R(3, 3, 18, 18, 2.5)), C(12, 10, 3, 'b'), P('M6.75 21v-.5a5.25 5.25 0 0 1 10.5 0v.5z', 'b'), sp(17.25, 6.75, 2)], { tags: 'cutout bg removal subject' }),
  icon('ai-video', [R(2.5, 6.5, 13, 11, 2.5, 'b'), P('M15.5 10.5l5-3v9l-5-3z', 'b'), sp(9, 12, 3, 'fd')], { tags: 'movie film generation clip', motion: 'twinkle' }),
  icon('ai-music', [P('M11 17.5V4l5 2'), C(8, 17.5, 3, 'b'), sp(18, 14, 3)], { tags: 'song audio sound generation', motion: 'pulse' }),
  icon('ai-speech-to-text', [R(4.5, 3, 6, 10, 3, 'b'), P('M2.75 11a4.75 4.75 0 0 0 9.5 0M7.5 15.75V19'), P('M15.5 8h5.5M15.5 12h5.5M15.5 16h3.5')], { tags: 'transcribe dictation voice typing' }),
  icon('ai-text-to-speech', [P('M3 7h8M3 12h6M3 17h8'), P('M14.5 8.75a4.5 4.5 0 0 1 0 6.5M17.5 5.5a9 9 0 0 1 0 13')], { tags: 'read aloud voice narration audio' }),
  icon('ai-ocr', [P('M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16'), P('M8 8.5h8M12 8.5v7.5')], { tags: 'scan text recognition extract' }),
  icon('ai-vision', [P('M2.5 12C4.5 7.5 8 5.5 12 5.5s7.5 2 9.5 6.5c-2 4.5-5.5 6.5-9.5 6.5S4.5 16.5 2.5 12z', 'b'), sp(12, 12, 3.75, 'fd')], { tags: 'eye see image recognition', motion: 'twinkle' }),
  icon('ai-search', [C(10.5, 10.5, 7.25, 'b'), P('M15.75 15.75l4.75 4.75'), sp(10.5, 10.5, 3.75, 'fd')], { tags: 'find smart search answer', motion: 'wiggle' }),
  icon('ai-answer', [P('M5.5 8h9A2.5 2.5 0 0 1 17 10.5v6a2.5 2.5 0 0 1-2.5 2.5H14v2.5L10.5 19h-5A2.5 2.5 0 0 1 3 16.5v-6A2.5 2.5 0 0 1 5.5 8z', 'b'), P('M6.75 12h6.5M6.75 15.25h4', 'd'), sp(19, 5, 2.75)], { tags: 'reply response result', motion: 'twinkle' }),
  icon('ai-citation', [P('M3.5 11h4.5v5H3.5zM3.5 11c0-3 1.25-5 4-6M11 11h4.5v5H11zM11 11c0-3 1.25-5 4-6', 'b'), sp(18.75, 17.25, 3)], { tags: 'quote source reference', motion: 'twinkle' }),
  icon('ai-rewrite', [P('M15.25 4.25l4.5 4.5L9.5 19 4 20l1-5.5z', 'b'), P('M12.75 6.75l4.5 4.5', 'd'), sp(6.5, 6.25, 3)], { tags: 'edit paraphrase improve pen', motion: 'twinkle' }),
  icon('ai-autocomplete', [P('M3.5 8.5h8.5M14.5 5.5v6'), at({ 'stroke-dasharray': '0 3' }, P('M3.5 15.5h17')), sp(19, 8.5, 2.5)], { tags: 'suggest complete typing ghost text', motion: 'twinkle' }),
  icon('ai-chatbot-widget', [P('M21 10.5V6a2.5 2.5 0 0 0-2.5-2.5h-13A2.5 2.5 0 0 0 3 6v11a2.5 2.5 0 0 0 2.5 2.5H11'), P('M3 8h18'), C(17, 17, 4.5, 'b'), sp(17, 17, 2.25, 'fd')], { tags: 'support launcher website bot', motion: 'pop' }),
  icon('ai-avatar', [C(10, 8, 3.75, 'b'), P('M3.5 20.5v-.25a6.25 6.25 0 0 1 12.5 0v.25z', 'b'), sp(18.75, 6, 3)], { tags: 'persona profile user generated', motion: 'twinkle' }),
  icon('ai-multi-agent', [R(2.5, 9, 9, 8.5, 2.5, 'b'), R(12.5, 9, 9, 8.5, 2.5, 'b'), C(5.5, 13.25, 0.95, 'fd'), C(8.5, 13.25, 0.95, 'fd'), C(15.5, 13.25, 0.95, 'fd'), C(18.5, 13.25, 0.95, 'fd'), P('M7 9V6.75M17 9V6.75'), C(7, 5.25, 1.3, 'f'), C(17, 5.25, 1.3, 'f')], { tags: 'bots team swarm agents' }),
  icon('ai-orchestrator', [sp(12, 12, 4.25), P('M9.4 9.4 6.6 6.6M14.6 9.4l2.8-2.8M9.4 14.6l-2.8 2.8M14.6 14.6l2.8 2.8'), C(5.25, 5.25, 1.9, 'b'), C(18.75, 5.25, 1.9, 'b'), C(5.25, 18.75, 1.9, 'b'), C(18.75, 18.75, 1.9, 'b')], { tags: 'coordinate hub agents manage', motion: 'spin' }),
  icon('ai-reasoning', [P('M9 17v-1.1c0-1-.5-1.8-1.2-2.5A6.5 6.5 0 1 1 16.2 13.4c-.7.7-1.2 1.5-1.2 2.5V17z', 'b'), P('M9.5 20.5h5'), sp(12, 9, 3, 'fd')], { tags: 'thinking idea bulb logic', motion: 'pulse' }),
  icon('ai-evaluate', [P('M12 4v16M7.5 20.5h9M4.5 7h15'), P('M4.5 7 2.5 12.5a2.25 2.25 0 0 0 4 0zM19.5 7l-2 5.5a2.25 2.25 0 0 0 4 0z', 'b'), C(12, 4, 1.25, 'f')], { tags: 'scale judge compare evals' , motion: 'wiggle' }),
  icon('ai-benchmark', [R(3.5, 13, 4, 7.5, 1.5, 'b'), R(10, 9, 4, 11.5, 1.5, 'b'), R(16.5, 15, 4, 5.5, 1.5, 'b'), sp(18.5, 7.75, 3)], { tags: 'score compare performance leaderboard', motion: 'grow' }),
  icon('ai-dataset', [P('M3 6c0-1.4 2.5-2.5 5.5-2.5S14 4.6 14 6v12c0 1.4-2.5 2.5-5.5 2.5S3 19.4 3 18z', 'b'), P('M3 6c0 1.4 2.5 2.5 5.5 2.5S14 7.4 14 6M3 12c0 1.4 2.5 2.5 5.5 2.5S14 13.4 14 12', 'd'), sp(18.75, 6.5, 3)], { tags: 'data training corpus database' }),
  icon('ai-training', [P('M2.5 9.25 12 5l9.5 4.25L12 13.5z', 'b'), P('M6.5 11.25v4.5C8 17.25 10 18.25 12 18.25s4-1 5.5-2.5v-4.5M21.5 9.25v5.25')], { tags: 'learn education graduation course' }),
  icon('ai-gpu', [R(2.5, 6, 19, 11, 2, 'b'), C(8, 11.5, 2.75, 'd'), C(16, 11.5, 2.75, 'd'), P('M7 17v2.5h10V17')], { tags: 'graphics card compute hardware nvidia', motion: 'spin' }),
  icon('ai-api', [P('M8 4H7a2 2 0 0 0-2 2v3.5c0 1-1 2.5-2 2.5 1 0 2 1.5 2 2.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5c0 1 1 2.5 2 2.5-1 0-2 1.5-2 2.5V18a2 2 0 0 1-2 2h-1'), sp(12, 12, 3.75, 'f')], { tags: 'endpoint integration json developer', motion: 'twinkle' }),
  icon('ai-prompt-library', [R(3, 7, 14, 14, 2.5, 'b'), P('M7 3.5h11.5A2.5 2.5 0 0 1 21 6v11.5'), sp(10, 14, 3.5, 'fd')], { tags: 'templates saved prompts collection', motion: 'twinkle' }),
  icon('ai-temperature', [P('M10 13.5V5a2.5 2.5 0 0 1 5 0v8.5a4.5 4.5 0 1 1-5 0z', 'b'), P('M12.5 9v7', 'd'), sp(5, 6.5, 2.5)], { tags: 'creativity randomness thermometer setting' }),
  icon('ai-hallucination', [P('M7.5 16.5a4.25 4.25 0 0 1-.6-8.45 5.5 5.5 0 0 1 10.6 1.45 3.5 3.5 0 0 1-.25 7z', 'b'), P('M10.75 9.75a1.5 1.5 0 1 1 2.2 1.3c-.55.3-.95.75-.95 1.4', 'd'), C(12, 14.4, 0.9, 'fd'), C(6.5, 19.25, 1.15, 'f'), C(4, 21, 0.8, 'f')], { tags: 'wrong confused error dream' }),
  icon('ai-feedback', [P('M7.5 10.5v10h-3a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z', 'b'), P('M7.5 10.5 11 3.5c1.5 0 2.6 1.3 2.3 2.8l-.6 3.2h5.4a2 2 0 0 1 2 2.4L18.8 18.4a2.5 2.5 0 0 1-2.5 2.1H7.5', 'b'), sp(19, 4.5, 2.25)], { tags: 'thumbs up rating like rlhf', motion: 'nudge-u' }),
  icon('ai-moderation', [tf('rotate(45 14 10)', R(9, 7.25, 10, 5.5, 1.5, 'b')), P('M12.05 11.95 4.5 19.5'), P('M13.5 20.75h7')], { tags: 'gavel review policy judge', motion: 'wiggle' }),
  icon('ai-knowledge-base', [P('M12 6.5C10 5 7.5 4.5 3 4.5v14c4.5 0 7 .5 9 2 2-1.5 4.5-2 9-2v-14c-4.5 0-7 .5-9 2z', 'b'), P('M12 6.5v14', 'd'), sp(16.5, 11.5, 2.5, 'fd')], { tags: 'book docs knowledge wiki' }),
  icon('ai-mcp-server', [R(3, 3.5, 18, 7, 2, 'b'), C(7, 7, 1, 'fd'), P('M10.5 7h6', 'd'), P('M12 10.5v3M10 18v2.5M14 18v2.5'), R(8, 13.5, 8, 4.5, 1.5, 'b')], { tags: 'model context protocol plug connector', motion: 'nudge-d' }),
  icon('ai-browser-agent', [R(2.5, 3.5, 19, 17, 2.5, 'b'), P('M2.5 8h19', 'd'), C(5.25, 5.75, 0.75, 'fd'), C(7.75, 5.75, 0.75, 'fd'), sp(12, 14.25, 3.75, 'fd')], { tags: 'web automation computer use', motion: 'twinkle' }),
  icon('ai-scheduler', [R(3.5, 5, 17, 15.5, 2.5, 'b'), P('M3.5 10h17', 'd'), P('M8 3v4M16 3v4'), sp(12, 15.25, 3, 'fd')], { tags: 'calendar automate schedule plan', motion: 'twinkle' }),
  icon('ai-trigger', [P('M4.5 3.5l12 5.25-5.25 1.75-1.75 5.25z', 'b'), sp(17.5, 17, 3.5)], { tags: 'event start click run', motion: 'twinkle' }),
  icon('ai-credits', [C(9.5, 12, 7, 'b'), sp(9.5, 12, 3.25, 'fd'), P('M16.3 5.24A7 7 0 0 1 16.3 18.76')], { tags: 'coins usage balance billing', motion: 'spin' }),
];
