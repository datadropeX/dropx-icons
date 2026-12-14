import { P, C, R, E, icon, cube } from '../scripts/lib/dsl.mjs';

export const category = { id: 'developer', name: 'Developer and SEO tech' };

const DB = 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3z';
const DB_TOP = 'M4 6c0 1.7 3.6 3 8 3s8-1.3 8-3';
const CLOUD = 'M7 19.5a4.5 4.5 0 0 1-.9-8.9 6 6 0 0 1 11.6-1.3A5 5 0 0 1 17.5 19.5z';
const PKG = 'M5.6 3.5h12.8l2.1 4.5v10.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V8z';
const SQ = 'M3.5 6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v9a2.5 2.5 0 0 1-2.5 2.5H9.5L5 21v-3.5A1.5 1.5 0 0 1 3.5 16z';
const BEAKER = 'M10 3.5v5.5L5 18.5A1.75 1.75 0 0 0 6.5 21h11a1.75 1.75 0 0 0 1.5-2.5L14 9V3.5';

export const icons = [
  icon('code', [P('M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15')], { tags: 'source html brackets developer' }),
  icon('terminal', [R(2.5, 4, 19, 16, 2.5, 'b'), P('M6.5 9l3 3-3 3M11.5 15h5', 'd')], { tags: 'console shell command cli' }),
  icon('api', [R(2.5, 7.5, 5.5, 9, 1.5, 'b'), R(16, 7.5, 5.5, 9, 1.5, 'b'), P('M8 10h8M14 8l2 2-2 2M16 14H8M10 12l-2 2 2 2')], { tags: 'interface integration request response' }),
  icon('api-key', [C(7, 12, 4, 'b'), C(7, 12, 1.25, 'fd'), P('M11 12h10M18 12v3M21 12v2.5')], { tags: 'token secret key credential' }),
  icon('webhook', [C(12, 6, 2.5, 'b'), C(5.5, 17.5, 2.5, 'b'), C(18.5, 17.5, 2.5, 'b'), P('M10.75 8.25 7 15.25M8 17.5h8M17.25 15.25l-2.4-4.25'), P('M13.5 10.5 15 9')], { tags: 'callback event trigger http' }),
  icon('database', [P(DB, 'b'), P(DB_TOP + 'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3', 'd')], { tags: 'storage sql data db' }),
  icon('server', [R(3, 3.5, 18, 7, 2, 'b'), R(3, 13.5, 18, 7, 2, 'b'), C(7, 7, 1, 'fd'), C(7, 17, 1, 'fd'), P('M11 7h6M11 17h6', 'd')], { tags: 'hosting backend rack' }),
  icon('cloud', [P(CLOUD, 'b')], { tags: 'hosting saas online weather' }),
  icon('git-branch', [C(6, 5.5, 2, 'b'), C(6, 18.5, 2, 'b'), C(18, 6.5, 2, 'b'), P('M6 7.5v9M18 8.5v1a4 4 0 0 1-4 4H9.5A3.5 3.5 0 0 0 6 16.5')], { tags: 'git version control branch' }),
  icon('git-pull-request', [C(6, 5.5, 2, 'b'), C(6, 18.5, 2, 'b'), C(18, 18.5, 2, 'b'), P('M6 7.5v9M18 16.5V9a3 3 0 0 0-3-3h-4.5M12.5 3.75 10.25 6l2.25 2.25')], { tags: 'pr merge request review git' }),
  icon('git-commit', [C(12, 12, 3.5, 'b'), P('M2.5 12h6M15.5 12h6')], { tags: 'commit version save git' }),
  icon('bug', [E(12, 14, 5, 6, 'b'), P('M9 8.25a3 3 0 0 1 6 0M7 11.5H3.5M7 15H3M7.5 18.5 4.5 20M17 11.5h3.5M17 15h4M16.5 18.5l3 1.5M9.5 5.5 8 3.5M14.5 5.5 16 3.5'), P('M12 10v10', 'd')], { tags: 'issue error defect', motion: 'wiggle' }),
  icon('deploy-rocket', [P('M12 2.5c3 2 4.5 5.5 4.5 9.5L15 16.5H9L7.5 12c0-4 1.5-7.5 4.5-9.5z', 'b'), C(12, 9, 1.75, 'd'), P('M7.5 12.5 5 15.5V19l3.5-2.5M16.5 12.5l2.5 3V19l-3.5-2.5M10.5 19.5 12 21.5l1.5-2')], { tags: 'launch release ship startup', motion: 'nudge-u' }),
  icon('feature-flag', [P('M5 21V3.5'), R(5, 4, 15, 8, 4, 'b'), C(16, 8, 2, 'fd')], { tags: 'toggle flag release rollout' }),
  icon('environment', [R(3, 3, 18, 5, 1.5, 'b'), R(3, 9.5, 18, 5, 1.5, 'b'), R(3, 16, 18, 5, 1.5, 'b'), C(6.25, 5.5, 0.9, 'fd'), C(6.25, 12, 0.9, 'fd'), C(6.25, 18.5, 0.9, 'fd'), P('M9.5 5.5h3M9.5 12h5M9.5 18.5h7', 'd')], { tags: 'dev staging production env' }),
  icon('logs', [P('M4 6h1.5M4 12h1.5M4 18h1.5M9 6h11M9 12h11M9 18h8')], { tags: 'log output history events' }),
  icon('cpu', [R(6, 6, 12, 12, 2, 'b'), R(9.5, 9.5, 5, 5, 1, 'd'), P('M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5')], { tags: 'processor chip hardware' }),
  icon('plug-integration', [P('M7 8h10v4a5 5 0 0 1-10 0z', 'b'), P('M9.5 8V3M14.5 8V3M12 17v4.5')], { tags: 'plugin connect integration power' }),
  icon('sdk-package', [P(PKG, 'b'), P('M3.5 8h17M12 3.5V8M10.25 12l-2 2.25 2 2.25M13.75 12l2 2.25-2 2.25', 'd')], { tags: 'sdk library npm module package' }),
  icon('status-page', [R(2.5, 4, 19, 16, 2.5, 'b'), P('M2.5 8.5h19M5.5 14.5h3l1.5-3 2 5 1.5-2h5', 'd')], { tags: 'status uptime health page' }),

  icon('git-merge', [C(6, 5.5, 2, 'b'), C(6, 18.5, 2, 'b'), C(18, 14, 2, 'b'), P('M6 7.5v9M6 7.5c0 4 3.5 6.5 10 6.5')], { tags: 'merge branch combine git' }),
  icon('git-fork', [C(6, 5.5, 2, 'b'), C(18, 5.5, 2, 'b'), C(12, 18.5, 2, 'b'), P('M6 7.5V9a2.5 2.5 0 0 0 2.5 2.5h7A2.5 2.5 0 0 0 18 9V7.5M12 11.5v5')], { tags: 'fork copy repository git' }),
  icon('git-tag', [P('M3 7.5a2 2 0 0 1 2-2h10l6 6.5-6 6.5H5a2 2 0 0 1-2-2z', 'b'), C(15, 12, 1.5, 'd')], { tags: 'tag release version label git' }),
  icon('repository', [P('M5 4.5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z', 'b'), P('M5 18.5a2 2 0 0 0 2 2h1.5M19 16.5v4h-6.5M9.5 18.5v3.5l1.25-.9 1.25.9v-3.5')], { tags: 'repo project source book git' }),
  icon('code-review', [P(SQ, 'b'), P('M10 8l-2 2.5 2 2.5M14 8l2 2.5-2 2.5', 'd')], { tags: 'review comment pull request' }),
  icon('brackets-curly', [P('M8 3.5H7a2 2 0 0 0-2 2v4L3.5 12 5 14.5v4a2 2 0 0 0 2 2h1M16 3.5h1a2 2 0 0 1 2 2v4l1.5 2.5-1.5 2.5v4a2 2 0 0 1-2 2h-1')], { tags: 'json object braces code' }),
  icon('function', [P('M14.5 3.5h-1a3 3 0 0 0-3 3v11a3 3 0 0 1-3 3h-1M7 10h7M15 13l5 5M20 13l-5 5')], { tags: 'fx formula method math' }),
  icon('variable', [P('M7 4.5c-2.5 2-3.5 4.5-3.5 7.5s1 5.5 3.5 7.5M17 4.5c2.5 2 3.5 4.5 3.5 7.5s-1 5.5-3.5 7.5M9 9l6 6M15 9l-6 6')], { tags: 'var parameter x value' }),
  icon('regex', [P('M16 3.5v8M12.5 5.5l7 4M12.5 9.5l7-4'), R(4, 15.5, 5, 5, 1.25, 'f')], { tags: 'regular expression pattern match' }),
  icon('query', [P('M3.5 5.5c0-1.4 2.9-2.5 6.5-2.5s6.5 1.1 6.5 2.5v9c0 1.4-2.9 2.5-6.5 2.5s-6.5-1.1-6.5-2.5z', 'b'), P('M3.5 5.5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5', 'd'), C(16.5, 16, 5, 'k'), C(16.5, 16, 3, 'b'), P('M18.75 18.25 21.5 21')], { tags: 'sql search database lookup' }),
  icon('api-endpoint', [P('M3 12h11M10.5 8.5 14 12l-3.5 3.5'), C(18.5, 12, 2.75, 'b')], { tags: 'route url endpoint path', motion: 'nudge-r' }),
  icon('container', [R(2.5, 6, 19, 12, 1.5, 'b'), P('M6.5 9v6M10 9v6M14 9v6M17.5 9v6', 'd')], { tags: 'docker image box deploy' }),
  icon('cluster', [C(7, 7, 3, 'b'), C(17, 7, 3, 'b'), C(7, 17, 3, 'b'), C(17, 17, 3, 'b'), P('M10 7h4M10 17h4M7 10v4M17 10v4')], { tags: 'nodes kubernetes servers group' }),
  icon('load-balancer', [C(12, 5, 2.5, 'b'), P('M12 7.5V15M5 15v-1.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V15'), R(3, 15, 4, 5, 1, 'b'), R(10, 15, 4, 5, 1, 'b'), R(17, 15, 4, 5, 1, 'b')], { tags: 'traffic distribute servers scale' }),
  icon('cdn', [C(12, 12, 5.5, 'b'), P('M6.5 12h11M12 6.5c1.5 1.5 2.2 3.5 2.2 5.5s-.7 4-2.2 5.5M12 6.5C10.5 8 9.8 10 9.8 12s.7 4 2.2 5.5', 'd'), C(4, 4, 1.75, 'b'), C(20, 4, 1.75, 'b'), C(4, 20, 1.75, 'b'), C(20, 20, 1.75, 'b'), P('M5.25 5.25l2.6 2.6M18.75 5.25l-2.6 2.6M5.25 18.75l2.6-2.6M18.75 18.75l-2.6-2.6')], { tags: 'edge network global delivery' }),
  icon('dns', [R(2.5, 4, 19, 16, 2.5, 'b'), P('M2.5 12h19M6 8h4M6 16h4M13.5 8h4M15.75 6.25 17.5 8l-1.75 1.75M13.5 16h4M15.75 14.25 17.5 16l-1.75 1.75', 'd')], { tags: 'domain records nameserver ip' }),
  icon('ssl-certificate', [R(2.5, 4, 19, 13, 2, 'b'), P('M6 8h8M6 11.5h5', 'd'), C(17, 15, 4.5, 'k'), C(17, 15, 3, 'b'), P('M15.25 17.5 14.75 21.5l2.25-1 2.25 1-.5-4')], { tags: 'https secure certificate tls' }),
  icon('firewall', [R(2.5, 4, 19, 16, 2, 'b'), P('M2.5 9.33h19M2.5 14.67h19M8.5 4v5.33M15.5 4v5.33M12 9.33v5.34M8.5 14.67V20M15.5 14.67V20', 'd')], { tags: 'wall security protection block' }),
  icon('rate-limit', [P('M3 7.5h9M9 4.5l3 3-3 3M3 16.5h9M9 13.5l3 3-3 3'), R(15.5, 3, 4, 18, 1.5, 'b')], { tags: 'throttle limit requests quota block' }),
  icon('cache', [P(DB, 'b'), P(DB_TOP, 'd'), P('M12.75 10.5 9.75 14.5h2.75l-.75 3.5 3-4.25H12z', 'fd')], { tags: 'fast memory store redis' }),
  icon('queue', [R(3, 6, 4.5, 9, 1.25, 'b'), R(9.75, 6, 4.5, 9, 1.25, 'b'), R(16.5, 6, 4.5, 9, 1.25, 'b'), P('M3 19h15.5M16.5 17l2 2-2 2')], { tags: 'jobs waiting line tasks order', motion: 'nudge-r' }),
  icon('cron-job', [R(2.5, 4.5, 15.5, 14.5, 2.5, 'b'), P('M2.5 9h15.5', 'd'), P('M6.5 2.5v4M14 2.5v4'), C(17.5, 17, 5.5, 'k'), C(17.5, 17, 4, 'b'), P('M17.5 15v2l1.25 1.25', 'd')], { tags: 'schedule timer recurring task' }),
  icon('serverless-function', [R(2.5, 2.5, 19, 19, 4, 'b'), P('M8.5 18 11.75 11 10 6.5H8.75M11.75 11l2.25 5.5a1.5 1.5 0 0 0 1.4 1h.6', 'd')], { tags: 'lambda function edge cloud' }),
  icon('build', [R(3, 13, 8, 7.5, 1.5, 'b'), R(13, 13, 8, 7.5, 1.5, 'b'), R(8, 3.5, 8, 7.5, 1.5, 'b')], { tags: 'blocks compile bundle construct' }),
  icon('test-pass', [P(BEAKER, 'b'), P('M8.5 3.5h7'), P('M9.5 15.5l1.75 1.75 3.25-3.5', 'd')], { tags: 'tests passed green success' }),
  icon('test-fail', [P(BEAKER, 'b'), P('M8.5 3.5h7'), P('M10 14l3.5 3.5M13.5 14 10 17.5', 'd')], { tags: 'tests failed red error' }),
  icon('ci-pipeline', [C(5, 15, 2.5, 'b'), C(19, 15, 2.5, 'b'), R(9.5, 12.5, 5, 5, 1.25, 'b'), P('M7.5 15h2M14.5 15h2'), P('M5 12.5V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1.5M17 8.5l2 2 2-2')], { tags: 'continuous integration workflow actions' }),
  icon('rollback', [P('M4.5 12a7.5 7.5 0 1 0 2.2-5.3'), P('M5.5 3.5v3.75h3.75'), C(12, 12, 2.25, 'b')], { tags: 'revert restore previous undo deploy', motion: 'spin' }),
  icon('version', [R(2.5, 6.5, 19, 11, 5.5, 'b'), P('M7.5 10l2 4 2-4M14.5 10.5l1.5-1v5', 'd')], { tags: 'release semver number' }),
  icon('package-registry', [P(cube(7.6, 8.25, 4.5)[0], 'b'), P(cube(7.6, 8.25, 4.5)[1], 'd'), P(cube(16.4, 8.25, 4.5)[0], 'b'), P(cube(16.4, 8.25, 4.5)[1], 'd'), P(cube(12, 16.5, 4.5)[0], 'b'), P(cube(12, 16.5, 4.5)[1], 'd')], { tags: 'npm registry packages modules' }),
  icon('debug', [P('M5 4.5v15l11-7.5z', 'b'), C(17.5, 17, 5, 'k'), C(17.5, 17, 3, 'f')], { tags: 'breakpoint debugger inspect' }),
  icon('docs-book', [P('M2.5 5.5c3-1.5 6.5-1.5 9.5.5v14c-3-2-6.5-2-9.5-.5z', 'b'), P('M21.5 5.5c-3-1.5-6.5-1.5-9.5.5v14c3-2 6.5-2 9.5-.5z', 'b'), P('M12 6v14', 'd')], { tags: 'documentation guide manual read' }),
  icon('changelog', [R(4.5, 2.5, 15, 19, 2.5, 'b'), P('M8 7.5h3M9.5 6v3M13.5 7.5H16M8 12h8M8 16h6', 'd')], { tags: 'release notes updates history' }),
  icon('uptime-monitor', [R(2.5, 3.5, 19, 13, 2, 'b'), P('M5.5 10h3l1.5-3 2.5 6 1.5-3h4.5', 'd'), P('M8 20.5h8M12 16.5v4')], { tags: 'monitoring uptime health heartbeat', motion: 'pulse' }),
];
