import { P, C, R, icon, at, seal, gear } from '../scripts/lib/dsl.mjs';

export const category = { id: 'users', name: 'Users and security' };

const USER = [C(12, 7.5, 4, 'b'), P('M5 20.5a7 7 0 0 1 14 0', 'b')];
const USER_L = [C(9.5, 7.5, 4, 'b'), P('M2.5 20.5a7 7 0 0 1 14 0', 'b')];
const userBadge = (inner, k = [C(18, 17, 5.25, 'k')]) => [...USER_L, ...k, ...inner];
const SHIELD = 'M12 2.5l7.5 3v5.75c0 4.75-3.25 8.6-7.5 10.25-4.25-1.65-7.5-5.5-7.5-10.25V5.5z';
const PHONE = [R(5.5, 2.5, 13, 19, 2.5, 'b'), P('M10.5 18.5h3', 'd')];

export const icons = [
  icon('user', USER, { tags: 'person profile account member' }),
  icon('user-add', [...USER_L, P('M19 8v6M16 11h6')], { tags: 'add person invite new member' }),
  icon('user-remove', [...USER_L, P('M16 11h6')], { tags: 'remove person delete member' }),
  icon('users-group', [C(9, 8, 3.75, 'b'), P('M2.5 20.5a6.5 6.5 0 0 1 13 0', 'b'), P('M15.25 4.25a3.75 3.75 0 0 1 0 7.5M17.5 13.75a6.5 6.5 0 0 1 4 6.75')], { tags: 'people members team users' }),
  icon('user-circle', [C(12, 12, 9.25, 'b'), C(12, 10, 3, 'd'), P('M6.5 18.25a6.5 6.5 0 0 1 11 0', 'd')], { tags: 'avatar profile account' }),
  icon('team', [C(12, 8, 3.25, 'b'), P('M6 20.5a6 6 0 0 1 12 0', 'b'), C(5.25, 9, 2.25), C(18.75, 9, 2.25), P('M2 18.5a4.5 4.5 0 0 1 3-4.5M22 18.5a4.5 4.5 0 0 0-3-4.5')], { tags: 'group people department crew' }),
  icon('role-badge', [R(4.5, 5.5, 15, 16, 2.5, 'b'), P('M9.5 5.5V3h5v2.5'), C(12, 11.5, 2.25, 'd'), P('M8.5 17.75a3.5 3.5 0 0 1 7 0', 'd')], { tags: 'role badge staff pass lanyard' }),
  icon('login', [P('M14 3.5h4.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H14'), P('M3.5 12h11M11 8.5l3.5 3.5-3.5 3.5')], { tags: 'sign in enter', motion: 'nudge-r' }),
  icon('logout', [P('M10 3.5H5.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2H10'), P('M9.5 12h11M17 8.5l3.5 3.5-3.5 3.5')], { tags: 'sign out exit leave', motion: 'nudge-r' }),
  icon('lock', [R(4.5, 10.5, 15, 11, 2.5, 'b'), P('M8 10.5V7a4 4 0 0 1 8 0v3.5'), P('M12 14.5v3', 'd')], { tags: 'secure private closed padlock', motion: 'wiggle' }),
  icon('unlock', [R(4.5, 10.5, 15, 11, 2.5, 'b'), P('M8 10.5V7a4 4 0 0 1 7.75-1.4'), P('M12 14.5v3', 'd')], { tags: 'open unsecure padlock', motion: 'wiggle' }),
  icon('key', [C(8, 15.5, 4.5, 'b'), C(8, 15.5, 1.25, 'fd'), P('M11.25 12.25l8.25-8.25M16.5 7l2.5 2.5M14 9.5l2 2')], { tags: 'password access credential', motion: 'wiggle' }),
  icon('two-factor', [...PHONE, P('M12 6.5l3.5 1.4v2.85c0 2.4-1.6 4.1-3.5 4.75-1.9-.65-3.5-2.35-3.5-4.75V7.9z', 'fd')], { tags: '2fa mfa authenticator verification' }),
  icon('passkey', [C(9, 7.5, 3.75, 'b'), P('M2.5 20.5a6.5 6.5 0 0 1 10.5-5.1'), C(18, 11, 2.5, 'b'), P('M18 13.5v7.5M18 17.5h2M18 20.25h1.5')], { tags: 'passwordless login key biometric' }),
  icon('shield-check', [P(SHIELD, 'b'), P('M8.75 12l2.25 2.25 4.25-4.5', 'd')], { tags: 'secure protected safe verified' }),
  icon('fingerprint', [P('M12 11v3.5c0 2.5-.6 4.6-1.6 6.5M8.5 13.5V11a3.5 3.5 0 0 1 7 0v1.5c0 2.3-.3 4.6-1 6.75M5.25 16.5c.2-1.1.25-2.25.25-3.5V11a6.5 6.5 0 0 1 11.5-4.15M18.4 10c.07.33.1.66.1 1v1.5c0 2-.2 3.9-.6 5.75M3.5 12.5V11A8.5 8.5 0 0 1 15 3.05')], { tags: 'biometric touch id identity', motion: 'pulse' }),

  icon('user-check', [...USER_L, P('M16 11l2 2 3.5-4')], { tags: 'approved verified member' }),
  icon('user-block', userBadge([C(18, 17, 3.75), P('M15.4 19.6l5.2-5.2')]), { tags: 'ban block banned suspend' }),
  icon('user-edit', userBadge([P('M19.25 13.25a1.6 1.6 0 0 1 2.25 2.25L16.5 20.5l-3 .75.75-3z', 'b')], [at({ 'stroke-width': 4.5 }, P('M19.25 13.25a1.6 1.6 0 0 1 2.25 2.25L16.5 20.5l-3 .75.75-3z', 'k'))]), { tags: 'edit profile update person' }),
  icon('user-switch', [...USER_L, P('M15.5 6.5h5.5M19 4.5l2 2-2 2M21 12.5h-5.5M17.5 10.5l-2 2 2 2')], { tags: 'switch account change user' }),
  icon('invite', [R(2.5, 5, 15, 11, 2, 'b'), P('M2.5 7l7.5 4.75L17.5 7', 'd'), C(19, 16.5, 4.5, 'k'), P('M19 13.5v6M16 16.5h6')], { tags: 'invite email join send', motion: 'nudge-r' }),
  icon('permissions', [R(3.5, 4, 5.5, 5.5, 1.5, 'b'), P('M4.75 6.75l1.25 1.25 1.75-2', 'd'), P('M12 6.75h8.5'), R(3.5, 14.5, 5.5, 5.5, 1.5, 'b'), P('M5 16l2.5 2.5M7.5 16 5 18.5', 'd'), P('M12 17.25h8.5')], { tags: 'access rights allow deny roles' }),
  icon('admin', userBadge([P(gear(18, 17, 4.25, 3.1, 8, 0.5), 'b'), C(18, 17, 1.25, 'fd')]), { tags: 'administrator manage settings owner' }),
  icon('guest', [at({ 'stroke-dasharray': '2.5 2.5' }, C(12, 7.5, 4)), at({ 'stroke-dasharray': '2.5 2.5' }, P('M5 20.5a7 7 0 0 1 14 0'))], { tags: 'visitor anonymous unknown' }),
  icon('profile-card', [R(2.5, 4.5, 19, 15, 2.5, 'b'), C(8.5, 10.25, 2.25, 'd'), P('M5.25 16a3.25 3.25 0 0 1 6.5 0', 'd'), P('M14 10h4.5M14 13.5h3', 'd')], { tags: 'contact card profile details' }),
  icon('id-card', [R(2.5, 4.5, 19, 15, 2.5, 'b'), R(5.5, 8.5, 5.5, 7, 1, 'd'), P('M14 9.5h4.5M14 12.5h4.5M14 15.5h3', 'd')], { tags: 'identity nid licence document' }),
  icon('account-verified', [P(seal(12, 12, 9.25, 7.75, 12), 'b'), P('M8.5 12l2.5 2.5 4.5-5', 'd')], { tags: 'verified badge tick blue check', motion: 'spin' }),
  icon('device', [R(2.5, 4, 14, 10, 1.5, 'b'), P('M7 18h4.5M9.25 14v4'), R(13.5, 7.5, 9.5, 14.5, 3, 'k'), R(15, 9, 6.5, 11.5, 1.5, 'b'), P('M17.5 17.75h1.5', 'd')], { tags: 'devices desktop mobile session' }),
  icon('password', [R(2.5, 6.5, 19, 11, 2.5, 'b'), C(7, 12, 1.1, 'fd'), C(10.5, 12, 1.1, 'fd'), C(14, 12, 1.1, 'fd'), P('M17.5 9.5v5', 'd')], { tags: 'password field secret login' }),
  icon('captcha', [P('M19.5 12a7.5 7.5 0 0 1-12.9 5.2M4.5 12a7.5 7.5 0 0 1 12.9-5.2'), P('M17.5 3.5v3.25h-3.25M6.5 20.5v-3.25h3.25'), P('M9 12l2 2 4-4')], { tags: 'robot check human verify recaptcha', motion: 'spin' }),
  icon('privacy', [P(SHIELD, 'b'), P('M9.75 11.5v-1.25a2.25 2.25 0 0 1 4.5 0v1.25', 'd'), R(8.75, 11.5, 6.5, 4.5, 1, 'fd')], { tags: 'privacy gdpr data protection lock' }),
  icon('sso', [C(6, 12, 3.5, 'b'), C(6, 12, 1, 'fd'), P('M9.5 12H13M13 5.5v13M13 5.5h2.5M13 18.5h2.5'), R(15.5, 3, 5, 5, 1.25, 'b'), R(15.5, 16, 5, 5, 1.25, 'b')], { tags: 'single sign on oauth login apps' }),
];
