import { P, C, R, L, icon, at, rr, circ, dollar } from '../scripts/lib/dsl.mjs';

export const category = { id: 'dashboard', name: 'SaaS and analytics' };

const AXIS = 'M3.5 3.5v15a2 2 0 0 0 2 2h15';
const board = rr(4.5, 4, 15, 17.5, 2.5);
const boardOpen = 'M8.5 4H7a2.5 2.5 0 0 0-2.5 2.5V19A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V6.5A2.5 2.5 0 0 0 17 4h-1.5';
const clip = () => R(8.5, 2.5, 7, 3.5, 1.25);
const clipboard = (inner, tags, motion) => ({
  els: [P(boardOpen), clip(), P(board, 'xd'), ...inner.map((d) => P(d))],
  solid: [P(board, 'b'), R(8.5, 2.5, 7, 3.5, 1.25, 'b'), P('M8.75 7.25h6.5', 'd'), ...inner.map((d) => P(d, 'd'))],
});

export const icons = [
  icon('dashboard', [R(3.5, 3.5, 7, 9, 2, 'b'), R(13.5, 3.5, 7, 5, 2, 'b'), R(13.5, 11.5, 7, 9, 2, 'b'), R(3.5, 15.5, 7, 5, 2, 'b')], { tags: 'overview home panel admin' }),
  icon('chart-bar', [R(3.5, 11, 4, 9.5, 1.5, 'b'), R(10, 3.5, 4, 17, 1.5, 'b'), R(16.5, 7.5, 4, 13, 1.5, 'b')], { tags: 'graph column statistics', motion: 'grow' }),
  icon('chart-line', [P(AXIS), P('M7.5 15.5l3.5-4.5 3 2.5 5.5-6.5')], { tags: 'graph trend statistics', motion: 'draw' }),
  icon('chart-pie', [P('M11 4.5A8.5 8.5 0 1 0 19.5 13H11z', 'b'), P('M13.5 2.5A8 8 0 0 1 21.5 10.5h-8z', 'b')], { tags: 'graph share proportion', motion: 'spin' }),
  icon('chart-area', [P('M3.5 3.5v17h17'), P('M7 17V13l3.5-4 3.5 3 4.5-5.5V17z', 'b')], { tags: 'graph trend volume', motion: 'grow' }),
  icon('kpi-up', [P('M3 17.5l6-6 4 4 8-8'), P('M15 7.5h6v6')], { tags: 'trend growth increase up', motion: 'nudge-ur' }),
  icon('kpi-down', [P('M3 6.5l6 6 4-4 8 8'), P('M15 16.5h6v-6')], { tags: 'trend decline decrease down', motion: 'nudge-dr' }),
  icon('funnel', [P('M3 4h18l-2.25 4H5.25z', 'b'), P('M6.5 10.75h11l-2.25 4h-6.5z', 'b'), P('M10 17.5h4l-1 3h-2z', 'b')], { tags: 'conversion pipeline sales stages' }),
  icon('report', [R(4.5, 2.5, 15, 19, 2.5, 'b'), P('M8.5 17.5v-3M12 17.5v-6M15.5 17.5V13M8.5 7h7', 'd')], { tags: 'document analytics summary' }),
  icon('calendar', [R(3.5, 5, 17, 15.5, 2.5, 'b'), P('M3.5 10h17', 'd'), P('M8 3v4M16 3v4'), C(8, 13.75, 1, 'fd'), C(12, 13.75, 1, 'fd'), C(16, 13.75, 1, 'fd'), C(8, 17, 1, 'fd'), C(12, 17, 1, 'fd')], { tags: 'date schedule month event' }),
  icon('clock', [C(12, 12, 9, 'b'), P('M12 7v5l3.5 2', 'd')], { tags: 'time hour watch', motion: 'spin' }),
  icon('target', [C(12, 12, 9, 'b'), C(12, 12, 5, 'd'), C(12, 12, 1.5, 'fd')], { tags: 'goal aim focus bullseye' }),
  icon('workspace', [R(3, 7, 18, 13, 2.5, 'b'), P('M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7'), P('M3 12.5h18M10.5 12.5v1.5h3v-1.5', 'd')], { tags: 'briefcase work office business' }),
  icon('kanban', [R(3, 3, 18, 18, 2.5, 'b'), P('M7.5 7.5v9M12 7.5v5M16.5 7.5v7', 'd')], { tags: 'board columns tasks agile', motion: 'grow' }),
  icon('table', [R(3, 4, 18, 16, 2.5, 'b'), P('M3 9.5h18M3 14.75h18M9.5 9.5V20', 'd')], { tags: 'grid spreadsheet rows data' }),
  icon('widget', [R(3.5, 3.5, 7, 7, 2, 'b'), R(3.5, 13.5, 7, 7, 2, 'b'), R(13.5, 13.5, 7, 7, 2, 'b'), C(17, 7, 3.5, 'b')], { tags: 'blocks components apps add-ons' }),
  icon('activity', [P('M3 12h3.5l2.5-7 5 14 2.5-7H21')], { tags: 'pulse heartbeat monitor live', motion: 'draw' }),
  icon('goal-flag', [P('M5.5 4h12.5l-2.75 4.25L18 12.5H5.5z', 'b'), P('M5.5 21V3.5')], { tags: 'milestone finish objective', motion: 'wiggle' }),
  icon('invoice', [R(4.5, 2.5, 15, 19, 2.5, 'b'), P('M8 7h4M8 10.5h8M8 14h8M13 17.5h3', 'd')], { tags: 'bill document payment request' }),
  icon('subscription', [P('M19.5 9A8 8 0 0 0 5.2 7M4.5 15a8 8 0 0 0 14.3 2'), P('M5 3.5V7h3.5M19 20.5V17h-3.5'), P(dollar(12, 12, 0.85))], { tags: 'recurring renew plan billing', motion: 'spin' }),
  icon('usage-meter', [P('M6 18.5a8.5 8.5 0 1 1 12 0'), P('M6 18.5a8.5 8.5 0 1 1 12 0', 'xd'), P('M12 13.5 15.5 9'), C(12, 13.5, 1.75, 'f')], { tags: 'gauge speed limit quota', motion: 'wiggle' }),
  icon('plan-upgrade', [P('M3.5 8l4.5 4 4-6.5 4 6.5 4.5-4-1.75 9.5H5.25z', 'b'), P('M5.5 20.5h13')], { tags: 'crown premium pro upgrade' }),
  icon('team-seats', [P('M6.5 11V5.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V11'), R(4, 11, 16, 4.5, 2, 'b'), P('M6.5 15.5V20M17.5 15.5V20')], { tags: 'seat chair licence members' }),
  icon('data-export', [P('M3 6c0-1.4 2.2-2.5 5-2.5s5 1.1 5 2.5v12c0 1.4-2.2 2.5-5 2.5S3 19.4 3 18z', 'b'), P('M3 6c0 1.4 2.2 2.5 5 2.5S13 7.4 13 6M3 12c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5', 'd'), P('M15.5 12H21M18.5 9.5 21 12l-2.5 2.5')], { tags: 'database download csv out', motion: 'nudge-r' }),

  // SaaS and analytics
  icon('chart-donut', [at({ 'fill-rule': 'evenodd' }, P(circ(12, 12, 8.75) + circ(12, 12, 4.25), 'b')), P('M12 3.25v4.5M15.3 14.6l3.9 2.25', 'd')], { tags: 'ring graph share', motion: 'spin' }),
  icon('chart-scatter', [P(AXIS), C(8.5, 15.5, 1.4, 'f'), C(11, 10.5, 1.4, 'f'), C(13.5, 14, 1.4, 'f'), C(16, 8, 1.4, 'f'), C(18.5, 12, 1.4, 'f'), C(18.5, 5, 1.4, 'f')], { tags: 'plot dots correlation' }),
  icon('chart-candlestick', [R(4, 8, 4, 7, 1, 'b'), P('M6 4.5V8M6 15v4'), R(10, 6, 4, 6, 1, 'b'), P('M12 3v3M12 12v3.5'), R(16, 11, 4, 7, 1, 'b'), P('M18 8v3M18 18v3')], { tags: 'stock trading finance market' }),
  icon('chart-gauge', [P('M3.5 17.5a8.5 8.5 0 0 1 17 0h-4.5a4 4 0 0 0-8 0z', 'b'), P('M12 9v4.5', 'd')], { tags: 'meter half donut score' }),
  icon('heatmap', [R(3, 3, 18, 18, 2.5), R(3, 3, 18, 18, 2.5, 'xd'), P('M9 3v18M15 3v18M3 9h18M3 15h18'), R(9, 9, 6, 6, 0, 'f'), P('M15 3h3.5A2.5 2.5 0 0 1 21 5.5V9h-6z', 'f'), P('M3 15h6v6H5.5A2.5 2.5 0 0 1 3 18.5z', 'f')], { tags: 'grid matrix density' }),
  icon('cohort', [P('M3.5 3.5h17V9h-5.5v5.75H9.25v5.75H3.5z', 'b'), P('M3.5 9H15M3.5 14.75h5.75M9.25 3.5v11.25M15 3.5V9', 'd')], { tags: 'retention table matrix analysis' }),
  icon('retention', [P('M5 3.5v8.5a7 7 0 0 0 14 0V3.5h-4.5V12a2.5 2.5 0 0 1-5 0V3.5z', 'b'), P('M5 8h4.5M14.5 8H19', 'd')], { tags: 'magnet keep loyalty sticky', motion: 'wiggle' }),
  icon('churn', [C(9.5, 7.5, 3.75, 'b'), P('M3 20.5a6.5 6.5 0 0 1 11-4.7'), P('M16 15.5h5.5M19 13l2.5 2.5L19 18')], { tags: 'user leave lost cancel', motion: 'nudge-r' }),
  icon('revenue', [P('M9.5 7.5h5c3 2.3 5.5 5.7 5.5 9 0 2.4-1.9 4-4.3 4H8.3C5.9 20.5 4 18.9 4 16.5c0-3.3 2.5-6.7 5.5-9z', 'b'), P('M9.5 7.5 8 3.5h8l-1.5 4'), P(dollar(12, 14.25, 0.7), 'd')], { tags: 'money bag income sales', motion: 'wiggle' }),
  icon('mrr', [P('M20 12a8 8 0 1 1-2.35-5.65'), P('M20 4v4h-4'), P('M9 15.5v-2M12 15.5V9.5M15 15.5V12')], { tags: 'monthly recurring revenue arr', motion: 'spin' }),
  icon('profit', [C(12, 12, 9, 'b'), P('M12 16.5v-9M8.5 11 12 7.5l3.5 3.5', 'd')], { tags: 'gain earnings up money', motion: 'nudge-u' }),
  icon('expense', [C(12, 12, 9, 'b'), P('M12 7.5v9M8.5 13l3.5 3.5 3.5-3.5', 'd')], { tags: 'cost spend loss down money', motion: 'nudge-d' }),
  icon('budget', [P('M4.5 12c0-3.6 3.4-6.5 7.5-6.5 1 0 1.9.2 2.8.4L18 4v3.5c1 .8 1.8 1.8 2.2 3h1.3v4h-1.4c-.5 1-1.2 1.8-2.1 2.5V20h-3v-1.9c-.6.1-1.3.2-2 .2s-1.4-.1-2-.2V20H8v-2.9c-2.1-1.2-3.5-3-3.5-5.1z', 'b'), C(16, 10.25, 0.9, 'fd'), P('M10 8.75h3', 'd')], { tags: 'piggy bank savings plan money', motion: 'wiggle' }),
  icon('forecast', [P(AXIS), P('M7 15.5l3-4 3 2.5'), C(15.75, 11.25, 0.9, 'f'), C(18, 9, 0.9, 'f'), C(20.25, 6.75, 0.9, 'f')], { tags: 'prediction projection future trend' }),
  icon('segment', [C(12, 12, 9, 'b'), P('M12 12V3M12 12l7.8 4.5M12 12l-7.8 4.5', 'd')], { tags: 'audience split groups pie', motion: 'spin' }),
  icon('kpi-card', [R(3, 4.5, 18, 15, 2.5, 'b'), P('M6.5 8.5h5M6.5 16l3-3 2.5 2 5.5-5.5', 'd')], { tags: 'metric stat widget card' }),
  icon('leaderboard', [P('M3.5 20.5V13a1 1 0 0 1 1-1H9V8.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V15h4.5a1 1 0 0 1 1 1v4.5z', 'b'), P('M9 12v8.5M15 15v5.5M12 10.5v2.5', 'd'), P('M12 2.5v1.5')], { tags: 'podium ranking winners top' }),
  icon('timeline', [C(6, 6, 2.25, 'b'), C(6, 12, 2.25, 'b'), C(6, 18, 2.25, 'b'), P('M6 8.25v1.5M6 14.25v1.5M11 6h9M11 12h6.5M11 18h8')], { tags: 'history events steps' }),
  icon('roadmap', [P('M7 18.5h7.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H17'), C(5, 18.5, 2, 'b'), C(19, 6.5, 2, 'b')], { tags: 'plan route path future' }),
  icon('milestone', [P('M3 12h4M17 12h4'), P('M12 7.25 16.75 12 12 16.75 7.25 12z', 'b')], { tags: 'diamond checkpoint phase' }),
  icon('sprint', [C(12, 13.5, 7.5, 'b'), P('M12 13.5V9.5', 'd'), P('M10 2.75h4M12 2.75V6M18.25 6.75l1.5-1.5')], { tags: 'stopwatch timer agile iteration', motion: 'wiggle' }),
  icon('task-check', clipboard(['M8.75 14l2.25 2.25 4.25-4.5']).els, { tags: 'clipboard done complete', solid: clipboard(['M8.75 14l2.25 2.25 4.25-4.5']).solid, motion: 'draw' }),
  icon('task-list', [P('M3.5 6l1.5 1.5 3-3M3.5 12.5l1.5 1.5 3-3'), C(5.5, 18.75, 1.4, 'f'), P('M11 6h9.5M11 12.5h9.5M11 18.75h9.5')], { tags: 'checklist todo items' }),
  icon('project', [P('M3 7.5V6a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'b'), P('M8 11v5M12 11v3M16 11v4', 'd')], { tags: 'folder work kanban' }),
  icon('okr', [C(11, 13, 7.5, 'b'), C(11, 13, 3.75, 'd'), P('M11 13l7.5-7.5'), P('M16 3.5v3.5h3.5')], { tags: 'objectives key results goals target', motion: 'nudge-ur' }),
  icon('onboarding', [C(4.75, 12, 2.25, 'f'), C(12, 12, 2.25, 'b'), C(19.25, 12, 2.25), P('M7 12h2.75M14.25 12H17')], { tags: 'steps stepper welcome progress' }),
  icon('free-trial', [P('M7.5 3.5h9v3a4.5 4.5 0 0 1-2.2 3.9L12 12l2.3 1.6a4.5 4.5 0 0 1 2.2 3.9v3h-9v-3a4.5 4.5 0 0 1 2.2-3.9L12 12 9.7 10.4A4.5 4.5 0 0 1 7.5 6.5z', 'b'), P('M5.5 3.5h13M5.5 20.5h13')], { tags: 'hourglass time limited trial', motion: 'spin' }),
  icon('pricing-table', [R(3, 6.5, 4, 12, 1.5, 'b'), R(9.25, 3.5, 5.5, 17, 1.5, 'b'), R(17, 6.5, 4, 12, 1.5, 'b'), P('M11 7.5h2', 'd')], { tags: 'plans tiers compare' }),
  icon('billing', [R(3.5, 5, 17, 15.5, 2.5, 'b'), P('M3.5 10h17', 'd'), P('M8 3v4M16 3v4'), P(dollar(12, 15.25, 0.6), 'd')], { tags: 'invoice cycle payment monthly' }),
  icon('audit-log', [P('M4 6h10M4 11h7M4 16h5'), C(16.5, 16, 4.75, 'b'), P('M16.5 13.75V16l1.5 1.25', 'd')], { tags: 'history log records time' }),
];
