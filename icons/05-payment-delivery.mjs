import { P, C, R, icon, at, dollar, taka } from '../scripts/lib/dsl.mjs';

export const category = { id: 'payment-delivery', name: 'Local payment and delivery' };

const PHONE = [R(4, 2.5, 12, 19, 2.5, 'b'), P('M8.5 18.5h3', 'd')];
const phoneBadge = (inner) => [...PHONE, C(17.5, 16.5, 5.5, 'k'), C(17.5, 16.5, 4, 'b'), ...inner];
const NOTE = [R(2.5, 4.5, 19, 12, 2, 'b'), C(12, 10.5, 2.5, 'd'), C(6, 10.5, 0.9, 'fd')];
const noteBadge = (inner) => [...NOTE, C(17.5, 16.5, 5.5, 'k'), C(17.5, 16.5, 4, 'b'), ...inner];
const PIN = 'M12 21.5s-7-6.1-7-11.75a7 7 0 0 1 14 0C19 15.4 12 21.5 12 21.5z';

export const icons = [
  icon('mobile-wallet-balance', [R(5.5, 2.5, 13, 19, 2.5, 'b'), P('M10.5 18.5h3', 'd'), P(taka(12.25, 10.25, 0.55), 'd')], { tags: 'bkash nagad rocket balance phone money' }),
  icon('mobile-wallet-send', phoneBadge([P('M16 18l3-3M16.25 15H19v2.75', 'd')]), { tags: 'send money transfer mobile banking', motion: 'nudge-ur' }),
  icon('mobile-wallet-receive', phoneBadge([P('M19 15l-3 3M16 15.25V18h2.75', 'd')]), { tags: 'receive money incoming mobile banking', motion: 'nudge-dl' }),
  icon('cash-in', [R(2.5, 10, 19, 10.5, 2, 'b'), C(12, 15.25, 2.25, 'd'), P('M12 2.5v5.25M9.5 5.25 12 7.75l2.5-2.5')], { tags: 'deposit add money agent', motion: 'nudge-d' }),
  icon('cash-out', [R(2.5, 10, 19, 10.5, 2, 'b'), C(12, 15.25, 2.25, 'd'), P('M12 7.75V2.5M9.5 5 12 2.5 14.5 5')], { tags: 'withdraw money agent', motion: 'nudge-u' }),
  icon('mobile-recharge', [R(5.5, 2.5, 13, 19, 2.5, 'b'), P('M10.5 18.5h3', 'd'), P('M12.75 6.25 9.5 11.25h3l-.75 4L15 10.25h-3z', 'fd')], { tags: 'top up airtime flexiload phone', motion: 'pulse' }),
  icon('bill-pay', [P('M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z', 'b'), P(taka(12.25, 11, 0.55), 'd')], { tags: 'utility bill electricity gas payment' }),
  icon('payment-pin', [R(2.5, 6, 19, 12, 2.5, 'b'), C(7, 12, 1.15, 'fd'), C(10.33, 12, 1.15, 'fd'), C(13.67, 12, 1.15, 'fd'), C(17, 12, 1.15, 'fd')], { tags: 'pin password code secure' }),
  icon('otp-code', [P('M3.5 6a2.5 2.5 0 0 1 2.5-2.5h12A2.5 2.5 0 0 1 20.5 6v8a2.5 2.5 0 0 1-2.5 2.5h-7l-4.5 4v-4H6A2.5 2.5 0 0 1 3.5 14z', 'b'), P('M8 8.5v3M6.7 9.25l2.6 1.5M6.7 10.75l2.6-1.5M12 8.5v3M10.7 9.25l2.6 1.5M10.7 10.75l2.6-1.5M16 8.5v3M14.7 9.25l2.6 1.5M14.7 10.75l2.6-1.5', 'd')], { tags: 'one time password sms verification' }),
  icon('bank', [P('M3 9 12 3.5 21 9z', 'b'), P('M5.5 12v5.5M10 12v5.5M14 12v5.5M18.5 12v5.5M3 20.5h18')], { tags: 'banking institution finance' }),
  icon('bank-transfer', [P('M2.5 8.5l6-4 6 4z', 'b'), P('M4.5 11v5.5M8.5 11v5.5M12.5 11v5.5M2.5 19.5h12'), P('M16.5 12h5M19.5 10l2 2-2 2')], { tags: 'wire transfer send bank money', motion: 'nudge-r' }),
  icon('emi-plan', [R(3.5, 5, 17, 15.5, 2.5, 'b'), P('M3.5 10h17', 'd'), P('M8 3v4M16 3v4'), C(8, 15, 1.2, 'fd'), C(12, 15, 1.2, 'fd'), C(16, 15, 1.2, 'd')], { tags: 'instalment monthly payment plan credit' }),
  icon('payment-link', [P('M9.5 14.5a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M13 10.5a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l.75-.75'), C(18, 18, 4.75, 'k'), C(18, 18, 3.5, 'b'), P(taka(18.15, 18, 0.33), 'd')], { tags: 'pay link url checkout share' }),
  icon('merchant-qr', [P('M3 7.5V5a2 2 0 0 1 2-2h2.5M16.5 3H19a2 2 0 0 1 2 2v2.5M21 16.5V19a2 2 0 0 1-2 2h-2.5M7.5 21H5a2 2 0 0 1-2-2v-2.5'), R(7, 7, 4, 4, 1, 'b'), R(13, 7, 4, 4, 1, 'b'), R(7, 13, 4, 4, 1, 'b'), R(13, 13, 1.75, 1.75, 0.4, 'f'), R(15.25, 15.25, 1.75, 1.75, 0.4, 'f')], { tags: 'scan to pay qr merchant shop' }),
  icon('split-payment', [P('M12 21v-8M12 13 5.75 6.75M12 13l6.25-6.25'), P('M5.5 11.5V6.5h5M13.5 6.5h5v5')], { tags: 'split bill share divide pay' }),
  icon('cod-collected', noteBadge([P('M15.5 16.5l1.5 1.5 2.5-2.75', 'd')]), { tags: 'cash on delivery received paid' }),
  icon('cod-pending', noteBadge([P('M17.5 14.5v2l1.25 1.25', 'd')]), { tags: 'cash on delivery waiting due' }),
  icon('taka-sign', [P(taka(12.5, 12.25, 1.15))], { tags: 'bdt currency bangladesh money' }),
  icon('currency-exchange', [C(8.5, 8.5, 5, 'b'), P(dollar(8.5, 8.5, 0.45), 'd'), C(15.5, 15.5, 6.5, 'k'), C(15.5, 15.5, 5, 'b'), P(taka(15.65, 15.5, 0.42), 'd'), P('M15 3.5h1.5a3 3 0 0 1 3 3V8M17.75 6.5l1.75 1.75 1.75-1.75'), P('M9 20.5H7.5a3 3 0 0 1-3-3V16M2.75 17.5l1.75-1.75 1.75 1.75')], { tags: 'convert forex dollar taka rate', motion: 'spin' }),
  icon('point-of-sale', [R(5.5, 2.5, 13, 19, 2.5, 'b'), R(8, 5, 8, 4.5, 1, 'd'), C(9, 13, 0.9, 'fd'), C(12, 13, 0.9, 'fd'), C(15, 13, 0.9, 'fd'), C(9, 16.5, 0.9, 'fd'), C(12, 16.5, 0.9, 'fd'), C(15, 16.5, 0.9, 'fd')], { tags: 'pos terminal card machine' }),
  icon('delivery-bike', [C(6, 16.5, 3.5, 'b'), C(18, 16.5, 3.5, 'b'), P('M6 16.5l3.5-7h6L18 16.5M9.5 9.5 12 16.5l3.5-7M7.75 7h3.25M15.5 9.5l-.75-3h2')], { tags: 'bicycle cycle courier eco' }),
  icon('delivery-rider', [R(3, 5.5, 6.5, 5.5, 1.25, 'b'), C(6, 17.5, 2.5, 'b'), C(18, 17.5, 2.5, 'b'), P('M8.5 17.5h6.5l2-6.5M3.5 13.5h6.5l2.25 4'), P('M17 11l-1-4h2.5')], { tags: 'scooter motorbike courier food', motion: 'nudge-r' }),
  icon('delivery-van', [P('M2 6.5A1.5 1.5 0 0 1 3.5 5H14l4.5 5H20a1.5 1.5 0 0 1 1.5 1.5v5H2z', 'b'), P('M14 5v5h4.5', 'd'), C(7, 17.5, 3.25, 'k'), C(17, 17.5, 3.25, 'k'), C(7, 17.5, 2, 'b'), C(17, 17.5, 2, 'b')], { tags: 'van vehicle shipping', motion: 'nudge-r' }),
  icon('same-day-delivery', [C(13.5, 12, 7.5, 'b'), P('M13.5 8v4l2.5 1.5', 'd'), P('M2.5 9H5M2 12h2.5M2.5 15H5')], { tags: 'today fast quick delivery time', motion: 'nudge-r' }),
  icon('express-delivery', [R(7, 6, 9, 10, 1.5, 'b'), P('M16 9h2.5a1.5 1.5 0 0 1 1.3.8l1.7 3.2v3H16z', 'b'), C(10.5, 17.25, 3, 'k'), C(18, 17.25, 3, 'k'), C(10.5, 17.25, 1.75, 'b'), C(18, 17.25, 1.75, 'b'), P('M2 8.5h3M3 12h2.5M2 15.5h3')], { tags: 'fast shipping priority truck', motion: 'nudge-r' }),
  icon('delivery-zone', [at({ 'stroke-dasharray': '2 3' }, C(12, 12, 9.25)), P('M12 16.5s-4-3.5-4-7a4 4 0 0 1 8 0c0 3.5-4 7-4 7z', 'b'), C(12, 9.5, 1.25, 'fd')], { tags: 'area coverage radius map' }),
  icon('delivery-address', [P(PIN, 'b'), P('M9 12.75V9.5l3-2.25 3 2.25v3.25z', 'd')], { tags: 'home address location map pin' }),
  icon('parcel-handover', [R(9, 3, 8, 7, 1.5, 'b'), P('M13 3v2.5', 'd'), P('M2.5 14h3.25L9.5 15.5h3.25a1.5 1.5 0 0 1 0 3H9.5'), P('M12.75 18.5l5.5-2.5a1.5 1.5 0 0 1 1.7 2.4L15 21.5H8.5L5.75 20H2.5')], { tags: 'hand over parcel delivered receive' }),
  icon('courier-hub', [C(12, 12, 3.25, 'b'), P('M12 8.75V6M12 15.25V18M8.75 12H6M15.25 12H18'), C(12, 4, 1.75, 'b'), C(12, 20, 1.75, 'b'), C(4, 12, 1.75, 'b'), C(20, 12, 1.75, 'b')], { tags: 'hub sorting centre network' }),
  icon('return-pickup', [R(10, 5.5, 12, 11, 1.5, 'b'), P('M10 9H6.4a1.5 1.5 0 0 0-1.3.8L3 13.5v3h7z', 'b'), P('M14.5 8.75 12.75 10.5l1.75 1.75M12.75 10.5h4.5a1.75 1.75 0 0 1 0 3.5H16', 'd'), C(17, 17.5, 3.25, 'k'), C(7, 17.5, 3.25, 'k'), C(17, 17.5, 2, 'b'), C(7, 17.5, 2, 'b')], { tags: 'return collect reverse pickup', motion: 'nudge-l' }),
];
