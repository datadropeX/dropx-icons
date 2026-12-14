import { P, C, R, icon, star, sparkle, dollar } from '../scripts/lib/dsl.mjs';

export const category = { id: 'marketing', name: 'Marketing and SEO' };

const PIN = 'M12 21.5s-7-6.1-7-11.75a7 7 0 0 1 14 0C19 15.4 12 21.5 12 21.5z';
const LINK = 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1';
const FILE = 'M6 2.5h8l5 5v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z';
const CAL = [R(3.5, 5, 17, 15.5, 2.5, 'b'), P('M3.5 10h17', 'd'), P('M8 3v4M16 3v4')];

export const icons = [
  icon('seo-search', [C(10.5, 10.5, 7.25, 'b'), P('M15.75 15.75l4.75 4.75'), P('M7.25 12.5l2-2 1.75 1.5 2.75-3.25', 'd')], { tags: 'seo search ranking google', motion: 'wiggle' }),
  icon('keyword', [P('M3.5 6.5V4.5h11v2M9 4.5v14M7 18.5h4'), C(17, 16, 4.75, 'k'), C(17, 16, 2.75, 'b'), P('M19 18l2.5 2.5')], { tags: 'search term query text' }),
  icon('backlink', [R(9.5, 3, 12, 15, 2.5, 'b'), P('M13 7.5h5M13 11h3', 'd'), P('M3 21l7.5-7.5M5 13.5h5.5V19')], { tags: 'inbound link referring domain seo', motion: 'nudge-ur' }),
  icon('ranking', [P('M7 3.5h10v5a5 5 0 0 1-10 0z', 'b'), P('M7 5.5H4.5v1a3 3 0 0 0 3 3M17 5.5h2.5v1a3 3 0 0 1-3 3M12 13.5v3.5M8 20.5h8M9 20.5c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5')], { tags: 'trophy position top winner' }),
  icon('sitemap', [R(9, 3, 6, 4.5, 1.25, 'b'), R(3, 16.5, 6, 4.5, 1.25, 'b'), R(15, 16.5, 6, 4.5, 1.25, 'b'), P('M12 7.5V12M6 16.5V14a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2.5')], { tags: 'structure pages hierarchy xml' }),
  icon('page-speed', [P('M3.75 18a8.5 8.5 0 1 1 16.5 0'), P('M12 15l4.5-5.5M5.75 13H7M12 7v1.25M18.25 13H17'), C(12, 15, 1.75, 'f')], { tags: 'speed performance core web vitals fast', motion: 'wiggle' }),
  icon('traffic', [P('M3 7h12M12 4l3 3-3 3M3 17h12M12 14l3 3-3 3M5 12h14M16 9l3 3-3 3')], { tags: 'visits sessions visitors flow', motion: 'nudge-r' }),
  icon('click', [P('M6 6l13 5.25-5.75 2-2 5.75z', 'b'), P('M13.25 13.25 19 19M4 2.5l.5 1.5M2.5 6l1.5.5M8.5 2.5 8 4')], { tags: 'cursor ctr tap pointer' }),
  icon('conversion', [P('M4.5 19.5 19.5 4.5M14 4.5h5.5V10'), C(6.5, 7, 2.25, 'b'), C(17.5, 17, 2.25, 'b')], { tags: 'conversion rate percent goal' }),
  icon('ab-test', [R(2.5, 4, 19, 16, 2.5, 'b'), P('M12 4v16M5.5 15.5l2.25-7 2.25 7M6.25 13.25h3M14.5 15.5v-7h2a1.75 1.75 0 0 1 0 3.5h-2 2.5a1.75 1.75 0 0 1 0 3.5z', 'd')], { tags: 'split test experiment variant' }),
  icon('campaign', [C(11, 13, 8, 'b'), C(11, 13, 4, 'd'), C(11, 13, 1.25, 'fd'), P('M11 13l3.25-3.25', 'd'), P('M14.25 9.75 20.5 3.5M17 3.5h3.5V7')], { tags: 'marketing target goal launch' }),
  icon('email-campaign', [R(7, 6, 14.5, 12, 2, 'b'), P('M7.5 7.5l6.75 4.5L21 7.5', 'd'), P('M2.5 9H5M2 12h3M2.5 15H5')], { tags: 'email marketing newsletter blast', motion: 'nudge-r' }),
  icon('social-post', [R(3, 3, 18, 18, 2.5, 'b'), C(7.5, 7.5, 1.75, 'd'), P('M11 7.5h6M6.5 11.5h11v6h-11z', 'd')], { tags: 'post feed social media content' }),
  icon('audience', [P('M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16'), C(12, 9.5, 2.75, 'b'), P('M7.5 17.5a4.5 4.5 0 0 1 9 0', 'b')], { tags: 'target audience persona focus users' }),
  icon('landing-page', [R(2.5, 3.5, 19, 17, 2.5, 'b'), P('M2.5 8h19M6.5 11.5h7M6.5 14.5H11', 'd'), R(6.5, 16.5, 5, 2, 1, 'fd')], { tags: 'web page hero website' }),
  icon('lead-magnet', [P('M21.5 6.5H17a5.5 5.5 0 0 0 0 11h4.5V14H17a2 2 0 0 1 0-4h4.5z', 'b'), P('M19 6.5V10M19 14v3.5', 'd'), R(2.5, 7, 6.5, 9.5, 1.25, 'b'), P('M4.75 10.25h2M4.75 13h2', 'd')], { tags: 'freebie ebook leads opt in', motion: 'wiggle' }),
  icon('geo-ai-search', [C(11, 13, 8, 'b'), P('M3 13h16M11 5c2 2.2 3 4.8 3 8s-1 5.8-3 8c-2-2.2-3-4.8-3-8s1-5.8 3-8z', 'd'), C(18.5, 5.5, 4.75, 'k'), P(sparkle(18.5, 5.5, 3.25), 'b')], { tags: 'geo aeo ai overview chatgpt answer engine' }),
  icon('analytics-tag', [P('M7 7l-5 5 5 5M17 7l5 5-5 5M9.5 15v-2M12 15V9M14.5 15v-4')], { tags: 'tracking tag pixel gtm' }),
  icon('content-calendar', [...CAL, P('M7 13.5h10M7 17h6', 'd')], { tags: 'editorial plan posts schedule' }),
  icon('brand', [P('M6.5 3.5h11L21.5 9 12 20.5 2.5 9z', 'b'), P('M2.5 9h19M9 3.5 7.5 9 12 20.5 16.5 9 15 3.5', 'd')], { tags: 'brand identity gem premium value' }),

  icon('schema-markup', [P('M7 4H6a1.5 1.5 0 0 0-1.5 1.5v4L3 12l1.5 2.5v4A1.5 1.5 0 0 0 6 20h1M17 4h1a1.5 1.5 0 0 1 1.5 1.5v4L21 12l-1.5 2.5v4A1.5 1.5 0 0 1 18 20h-1'), P('M12 9.75 10 14.25M12 9.75l2 4.5'), C(12, 8.5, 1.35, 'f'), C(9.5, 15.5, 1.35, 'f'), C(14.5, 15.5, 1.35, 'f')], { tags: 'structured data json ld rich results' }),
  icon('robots-txt', [P(FILE, 'b'), P('M14 2.5V6a1.5 1.5 0 0 0 1.5 1.5H19M10 17h4', 'd'), C(9.5, 13, 1.1, 'fd'), C(14.5, 13, 1.1, 'fd')], { tags: 'robots crawler bot file seo' }),
  icon('canonical', [P('M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3'), R(3, 7, 13, 14, 2.5, 'b'), P(star(9.5, 14, 3.4, 1.5), 'fd')], { tags: 'canonical original duplicate url' }),
  icon('redirect', [P('M4 18V12a5 5 0 0 1 5-5h11M16.5 3.5 20 7l-3.5 3.5'), C(4, 19.5, 1.5, 'f')], { tags: '301 redirect forward url', motion: 'nudge-r' }),
  icon('broken-link', [P('M10.5 6.5l1.75-1.75a4 4 0 0 1 5.66 5.66L16.2 12.1M7.8 11.9 6.1 13.6a4 4 0 0 0 5.66 5.66l1.75-1.75'), P('M3.5 7l2 .5M7 3.5l.5 2M20.5 17l-2-.5M17 20.5l-.5-2')], { tags: '404 broken dead link error', motion: 'wiggle' }),
  icon('indexing', [R(3, 2.5, 13, 17, 2.5, 'b'), P('M6.5 7h6M6.5 10.5h4', 'd'), C(17.5, 17, 5.5, 'k'), C(17.5, 17, 4, 'b'), P('M15.5 17l1.5 1.5 2.5-2.75', 'd')], { tags: 'indexed google crawl page' }),
  icon('serp', [R(2.5, 3.5, 19, 17, 2.5, 'b'), R(5.5, 6.5, 13, 3, 1.5, 'd'), P('M5.5 13h9M5.5 16.5h6', 'd')], { tags: 'search results page google' }),
  icon('featured-snippet', [R(3, 3, 18, 9, 2, 'b'), P('M6.5 6.5h8M6.5 9h5', 'd'), P('M3 15.5h18M3 19.5h12')], { tags: 'position zero answer box snippet' }),
  icon('local-seo', [P(PIN, 'b'), P(star(12, 9.75, 3.6, 1.6), 'fd')], { tags: 'local business google maps gbp' }),
  icon('review-request', [R(2.5, 5, 15, 11, 2, 'b'), P('M2.5 7l7.5 4.75L17.5 7', 'd'), C(18, 16.5, 5.5, 'k'), P(star(18, 16.5, 4, 1.8), 'b')], { tags: 'ask review rating email' }),
  icon('utm-link', [{ ...P(LINK), a: { d: LINK, transform: 'translate(-1.5 -1.5)' } }, P('M14.5 14.5h4.25l2.5 3-2.5 3H14.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z', 'b')], { tags: 'tracking url parameters campaign' }),
  icon('retargeting', [C(12, 12, 4.75, 'b'), C(12, 12, 1.5, 'fd'), P('M20.5 12a8.5 8.5 0 1 1-2.5-6M18.25 2.5v3.75H14.5')], { tags: 'remarketing ads return visitors', motion: 'spin' }),
  icon('influencer', [C(9.5, 7.5, 4, 'b'), P('M2.5 20.5a7 7 0 0 1 14 0', 'b'), P(star(18.5, 6.5, 3.5, 1.6), 'b')], { tags: 'creator celebrity promoter star' }),
  icon('affiliate', [C(5, 5.5, 2.25, 'b'), C(19, 5.5, 2.25, 'b'), C(12, 17, 4.5, 'b'), P(dollar(12, 17, 0.45), 'd'), P('M6.5 7.25 9.75 13M17.5 7.25 14.25 13')], { tags: 'commission partner earn link' }),
  icon('referral', [C(6, 6.5, 2.5, 'b'), P('M2 14a4 4 0 0 1 8 0', 'b'), C(18, 13, 2.5, 'b'), P('M14 20.5a4 4 0 0 1 8 0', 'b'), P('M12 5.5h3a3 3 0 0 1 3 3v.5M16.25 7.5 18 9.25l1.75-1.75')], { tags: 'refer friend invite share' }),
  icon('popup-form', [R(2.5, 3.5, 19, 17, 2.5), R(6, 7.5, 12, 9.5, 1.5, 'b'), P('M8.5 10.5h7', 'd'), R(8.5, 12.75, 7, 2, 1, 'fd')], { tags: 'popup modal signup capture form' }),
];
