import { P, C, R, icon, at, rr, dollar, seal, cube, star, tf } from '../scripts/lib/dsl.mjs';

export const category = { id: 'ecommerce', name: 'E-commerce' };

// Shared shapes -------------------------------------------------------------
const CART = [
  P('M2.5 3.5h1.6a1 1 0 0 1 1 .8l.6 3.2'),
  P('M5.7 7.5h15.4l-1.6 7.4a1.5 1.5 0 0 1-1.5 1.1H8.7a1.5 1.5 0 0 1-1.5-1.2z', 'b'),
  C(9, 19.75, 1.5, 'b'),
  C(17.5, 19.75, 1.5, 'b'),
];
const cart = (inner = []) => [...CART, ...inner.map((d) => P(d, 'd'))];

const BAG = [
  P('M4.6 8.6a1 1 0 0 1 1-1.1h12.8a1 1 0 0 1 1 1.1l-.9 11a2 2 0 0 1-2 1.9H7.5a2 2 0 0 1-2-1.9z', 'b'),
  P('M9 7.5V6a3 3 0 0 1 6 0v1.5'),
  P('M9 7.5V10M15 7.5V10', 'd'),
];

const PKG = 'M5.6 3.5h12.8l2.1 4.5v10.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V8z';
const pkg = (inner = []) => [P(PKG, 'b'), P('M3.5 8h17M12 3.5V8', 'd'), ...inner.map((d) => P(d, 'd'))];

const PIN = 'M12 21.5s-7-6.1-7-11.75a7 7 0 0 1 14 0C19 15.4 12 21.5 12 21.5z';

const TAG = 'M3.5 4.5v6.3a2 2 0 0 0 .6 1.4l8.7 8.7a2 2 0 0 0 2.8 0l5.3-5.3a2 2 0 0 0 0-2.8L12.2 4.1a2 2 0 0 0-1.4-.6H4.5a1 1 0 0 0-1 1z';

const CARD_OPEN = 'M12.5 16.5H5A2.5 2.5 0 0 1 2.5 14V7A2.5 2.5 0 0 1 5 4.5h12A2.5 2.5 0 0 1 19.5 7v4.5';
// A main shape with a round badge at the bottom right.
const badge = (base, inner, cx = 17.5, cy = 16.5, r = 4.5) => [
  ...base,
  C(cx, cy, r + 1.5, 'k'),
  C(cx, cy, r, 'b'),
  ...inner,
];

export const icons = [
  icon('cart', cart(['M11.5 10.25v3M15.5 10.25v3']), { tags: 'shopping basket buy trolley', motion: 'nudge-r' }),
  icon('cart-add', cart(['M13.5 9.5v4.5M11.25 11.75h4.5']), { tags: 'add to cart plus shopping', motion: 'nudge-r' }),
  icon('bag', BAG, { tags: 'shopping bag purchase tote' }),
  icon('store', [
    P('M4.6 3.5h14.8l1.6 5a2.6 2.6 0 0 1-4.5 1.6 2.75 2.75 0 0 1-4.5 0 2.75 2.75 0 0 1-4.5 0A2.6 2.6 0 0 1 3 8.5z', 'b'),
    P('M4.5 12v8.5h15V12'),
    P('M10 20.5V16h4v4.5'),
  ], { tags: 'shop storefront retail' }),
  icon('product', [P(cube(12, 12, 9)[0], 'b'), P(cube(12, 12, 9)[1], 'd')], { tags: 'box item cube goods' }),
  icon('price-tag', [P(TAG, 'b'), C(8, 8, 1.5, 'd')], { tags: 'label price cost', motion: 'wiggle' }),
  icon('discount', [P(seal(12, 12, 9.25, 7.75, 12), 'b'), P('M9 15l6-6', 'd'), C(9.25, 9.25, 1.1, 'fd'), C(14.75, 14.75, 1.1, 'fd')], { tags: 'percent sale offer badge', motion: 'spin' }),
  icon('coupon', [P('M3 7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-2.5a2.5 2.5 0 0 0 0-5z', 'b'), P('M15 5.5v2M15 11v2M15 16.5v2M7 10h4M7 14h3', 'd')], { tags: 'voucher ticket promo code', motion: 'wiggle' }),
  icon('wishlist', [P('M3.5 6h10M3.5 11h6M3.5 16h5'), P('M16.5 20s-4.5-2.6-4.5-5.6a2.4 2.4 0 0 1 4.5-1.4 2.4 2.4 0 0 1 4.5 1.4c0 3-4.5 5.6-4.5 5.6z', 'b')], { tags: 'favourite saved heart list' }),
  icon('compare', [R(3, 3, 8, 8, 2, 'b'), R(13, 13, 8, 8, 2, 'b'), P('M14 7h2.5A2.5 2.5 0 0 1 19 9.5v1M16.75 8.75 19 11l2.25-2.25'), P('M10 17H7.5A2.5 2.5 0 0 1 5 14.5v-1M2.75 15.25 5 13l2.25 2.25')], { tags: 'versus side by side swap' }),
  icon('credit-card', [R(2.5, 5, 19, 14, 2.5, 'b'), P('M2.5 9.5h19M6 15h3', 'd')], { tags: 'card payment debit visa' }),
  icon('wallet', [P('M17.5 7.5V6a1.5 1.5 0 0 0-1.5-1.5H6A2.5 2.5 0 0 0 3.5 7'), R(3.5, 7.5, 17, 12.5, 2.5, 'b'), P('M20.5 11.5h-3.75a2 2 0 0 0 0 4h3.75', 'd'), C(16.75, 13.5, 0.75, 'fd')], { tags: 'purse money balance' }),
  icon('cash-on-delivery', [R(3, 9.5, 12.5, 11, 2, 'b'), P('M7.25 9.5V13h4V9.5', 'd'), C(17.75, 6.75, 5, 'k'), C(17.75, 6.75, 3.75, 'b'), P(dollar(17.75, 6.75, 0.5), 'd')], { tags: 'cod cash pay on arrival parcel' }),
  icon('mobile-payment', [R(6, 2.5, 12, 19, 2.5, 'b'), P('M10.5 18.5h3', 'd'), P(dollar(12, 10.25, 0.65), 'd')], { tags: 'phone pay wallet app' }),
  icon('receipt', [P('M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z', 'b'), P('M8.5 7.5h7M8.5 11h7M8.5 14.5h4', 'd')], { tags: 'bill invoice slip proof' }),
  icon('delivery-truck', [
    R(2, 5.5, 12, 11, 1.5, 'b'),
    P('M14 9h3.6a1.5 1.5 0 0 1 1.3.8l2.1 3.7v3H14z', 'b'),
    C(7, 17.5, 3.25, 'k'), C(17, 17.5, 3.25, 'k'),
    C(7, 17.5, 2, 'b'), C(17, 17.5, 2, 'b'),
  ], { tags: 'shipping delivery lorry van', motion: 'nudge-r' }),
  icon('package', pkg(['M14.5 16.5h2.5']), { tags: 'parcel box shipment' }),
  icon('return-box', pkg(['M9.5 11.5l-2 2 2 2M7.5 13.5h6a2 2 0 0 1 0 4H12']), { tags: 'return refund parcel send back' }),
  icon('order-tracking', [P('M17 3a3.5 3.5 0 0 0-3.5 3.5c0 2.6 3.5 6 3.5 6s3.5-3.4 3.5-6A3.5 3.5 0 0 0 17 3z', 'b'), C(17, 6.5, 1, 'fd'), C(5.5, 18.5, 2, 'b'), P('M7.5 18.5H14a3 3 0 0 0 3-3V15')], { tags: 'track shipment route location', motion: 'nudge-u' }),
  icon('review-star', [P('M4 5.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5l-4.5 3.5v-3.5H6a2 2 0 0 1-2-2z', 'b'), P(star(12, 10.5, 4.25, 1.9), 'fd')], { tags: 'rating feedback testimonial' }),
  icon('gift', [R(3, 7.5, 18, 4, 1.25, 'b'), R(4.5, 11.5, 15, 9, 1.5, 'b'), P('M12 7.5v13M4.5 11.5h15', 'd'), P('M12 7.5C10.5 4.5 7 3.75 7 5.75S12 7.5 12 7.5zM12 7.5c1.5-3 5-3.75 5-1.75S12 7.5 12 7.5z')], { tags: 'present box surprise', motion: 'wiggle' }),
  icon('barcode', [P('M3 7.5V5a1 1 0 0 1 1-1h3M17 4h3a1 1 0 0 1 1 1v2.5M21 16.5V19a1 1 0 0 1-1 1h-3M7 20H4a1 1 0 0 1-1-1v-2.5'), P('M7 8v8M10 8v8M12.5 8v8M17 8v8'), R(14, 8, 1.25, 8, 0, 'f')], { tags: 'scan sku code product' }),
  icon('qr-code', [R(3.5, 3.5, 6.5, 6.5, 1.5, 'b'), R(14, 3.5, 6.5, 6.5, 1.5, 'b'), R(3.5, 14, 6.5, 6.5, 1.5, 'b'), R(5.75, 5.75, 2, 2, 0.4, 'fd'), R(16.25, 5.75, 2, 2, 0.4, 'fd'), R(5.75, 16.25, 2, 2, 0.4, 'fd'), R(13.75, 13.75, 2.75, 2.75, 0.6, 'f'), R(17.75, 17.75, 2.75, 2.75, 0.6, 'f'), R(17.75, 13.75, 2.75, 2.75, 0.6, 'f'), R(13.75, 17.75, 2.75, 2.75, 0.6, 'f')], { tags: 'scan code link pay' }),
  icon('refund', [P('M4.5 12a7.5 7.5 0 1 0 2.2-5.3'), P('M5.5 3.5v3.75h3.75'), P(dollar(12, 12, 0.7))], { tags: 'money back return payment', motion: 'spin' }),

  icon('cart-remove', cart(['M11.25 11.75h4.5']), { tags: 'remove from cart minus', motion: 'nudge-r' }),
  icon('cart-check', cart(['M11 11.75l1.75 1.75 3.25-3.25']), { tags: 'added cart done checkout', motion: 'nudge-r' }),
  icon('cart-empty', [...CART], { tags: 'empty cart nothing', motion: 'wiggle' }),
  icon('bag-add', [...BAG, P('M12 12.5v5M9.5 15h5', 'd')], { tags: 'add to bag plus shopping' }),
  icon('product-variant', [P('M7.5 7.5V5.5A2.5 2.5 0 0 1 10 3h8.5A2.5 2.5 0 0 1 21 5.5V14a2.5 2.5 0 0 1-2.5 2.5h-2'), R(3, 7.5, 13.5, 13.5, 2.5, 'b'), P(cube(9.75, 14.25, 3.75)[0], 'd'), P(cube(9.75, 14.25, 3.75)[1], 'd')], { tags: 'options size colour sku versions' }),
  icon('size-guide', [R(2.5, 8, 19, 8, 1.5, 'b'), P('M6.5 8v3M10 8v4.5M13.5 8v3M17 8v4.5', 'd')], { tags: 'ruler measure fit chart' }),
  icon('color-swatch', [R(3, 3, 6.5, 18, 2.25, 'b'), C(6.25, 17, 1.25, 'fd'), P('M9.5 7.5l4.3-2.5a2 2 0 0 1 2.7.75l3.2 5.6a2 2 0 0 1-.75 2.7L9.5 19.5'), P('M15 21h4a2 2 0 0 0 2-2v-3.5')], { tags: 'colour palette shades variants' }),
  icon('stock-in', [R(3.5, 12.5, 17, 8, 2, 'b'), P('M9.5 16.5h5', 'd'), P('M12 2.5v7M9 6.5l3 3 3-3')], { tags: 'inventory restock add incoming', motion: 'nudge-d' }),
  icon('stock-out', [R(3.5, 12.5, 17, 8, 2, 'b'), P('M9.5 16.5h5', 'd'), P('M12 9.5v-7M9 5.5l3-3 3 3')], { tags: 'inventory sold out outgoing', motion: 'nudge-u' }),
  icon('back-in-stock', [P('M20.5 12A8.5 8.5 0 1 1 17.5 5.5'), P('M18.25 2.5v3.75H14.5'), P(cube(12, 12.25, 4.25)[0], 'b'), P(cube(12, 12.25, 4.25)[1], 'd')], { tags: 'restocked available again', motion: 'spin' }),
  icon('inventory', [P('M3.5 3v18M20.5 3v18M3.5 11.5h17M3.5 20.5h17'), R(6.5, 6, 5, 4, 1, 'b'), R(13.5, 7.5, 4, 2.5, 0.75, 'b'), R(6.5, 15, 4, 4, 1, 'b'), R(12.5, 14.5, 5.5, 4.5, 1, 'b')], { tags: 'stock shelves storage goods' }),
  icon('warehouse', [P('M3 9.5 12 4l9 5.5v11H3z', 'b'), P('M7.5 20.5V14h9v6.5M7.5 17.25h9', 'd')], { tags: 'storage depot fulfilment' }),
  icon('price-drop', [C(9.5, 12, 7, 'b'), P(dollar(9.5, 12, 0.7), 'd'), P('M20 5v13.5M18 16.5l2 2 2-2')], { tags: 'lower price sale reduced', motion: 'nudge-d' }),
  icon('flash-sale', [P(TAG, 'b'), P('M13.25 7.5 9.5 12.5h3l-.75 4 3.75-5h-3z', 'fd')], { tags: 'lightning deal limited time offer', motion: 'wiggle' }),
  icon('bundle-offer', [P(cube(12, 7.5, 4.5)[0], 'b'), P(cube(12, 7.5, 4.5)[1], 'd'), P(cube(7.6, 15.75, 4.5)[0], 'b'), P(cube(7.6, 15.75, 4.5)[1], 'd'), P(cube(16.4, 15.75, 4.5)[0], 'b'), P(cube(16.4, 15.75, 4.5)[1], 'd')], { tags: 'combo pack multiple products deal' }),
  icon('cashback', [R(2.5, 4, 14, 10, 2, 'b'), P('M2.5 7.5h14', 'd'), C(17, 16.5, 5.75, 'k'), C(17, 16.5, 4.5, 'b'), P(dollar(17, 16.5, 0.5), 'd')], { tags: 'money back reward card' }),
  icon('loyalty-points', [P('M8.5 14.5 7 21.5l5-2.5 5 2.5-1.5-7'), C(12, 9, 6.5, 'b'), P(star(12, 9, 3.4, 1.55), 'fd')], { tags: 'rewards medal points member' }),
  icon('gift-card', [R(2.5, 5, 19, 14, 2.5, 'b'), P('M8 5v14M2.5 11h19', 'd'), P('M8 11c-1-2.5-3.5-3-3.5-1.25S8 11 8 11zm0 0c1-2.5 3.5-3 3.5-1.25S8 11 8 11zm0 0-2 3m2-3 2 3', 'd')], { tags: 'voucher present card credit' }),
  icon('checkout', cart(['M11 11.75h5M14 9.75l2 2-2 2']), { tags: 'pay proceed order cart', motion: 'nudge-r' }),
  icon('payment-success', badge([P(CARD_OPEN, 'b'), P('M2.5 8.5h17', 'd')], [P('M15.5 16.5l1.5 1.5 2.5-2.75', 'd')]), { tags: 'paid approved card done' }),
  icon('payment-failed', badge([P(CARD_OPEN, 'b'), P('M2.5 8.5h17', 'd')], [P('M16 15l3 3M19 15l-3 3', 'd')]), { tags: 'declined error card', motion: 'wiggle' }),
  icon('order-list', [R(3.5, 4, 4, 4, 1, 'b'), R(3.5, 10, 4, 4, 1, 'b'), R(3.5, 16, 4, 4, 1, 'b'), P('M10.5 6h10M10.5 12h10M10.5 18h7')], { tags: 'orders history list purchases' }),
  icon('order-cancel', pkg(['M10 12.5l4 4M14 12.5l-4 4']), { tags: 'cancel order parcel void', motion: 'wiggle' }),
  icon('pre-order', badge([P('M12.5 20.5h-7a2 2 0 0 1-2-2V8l2.1-4.5h12.8l2.1 4.5v3.5', 'b'), P('M3.5 8h17M12 3.5V8', 'd')], [P('M17.5 14.5v2l1.25 1.25', 'd')]), { tags: 'reserve upcoming book ahead' }),
  icon('pickup-point', [P(PIN, 'b'), R(9.25, 7, 5.5, 5.5, 1, 'd')], { tags: 'collect location parcel point' }),
  icon('store-locator', [P(PIN, 'b'), P('M8.75 9h6.5M9.25 9l.75-2h4l.75 2M9.75 9v3.25h4.5V9', 'd')], { tags: 'find shop location map' }),
  icon('customer-support', [P('M4 13v-1a8 8 0 0 1 16 0v1'), R(3, 13, 4, 6, 1.5, 'b'), R(17, 13, 4, 6, 1.5, 'b'), P('M19 19v.5a2 2 0 0 1-2 2h-4')], { tags: 'help headset service agent' }),
  icon('live-shopping', [R(2.5, 5, 17, 12.5, 2.5, 'b'), P('M9.5 8.75v5l4.25-2.5z', 'fd'), P('M7.5 21h7'), C(19.5, 5, 3.5, 'k'), C(19.5, 5, 2, 'f')], { tags: 'stream live sale video', motion: 'pulse' }),
  icon('recently-viewed', badge([P('M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'b'), C(12, 12, 3, 'd')], [P('M18 15.25V17l1.25 1', 'd')], 18, 17, 4), { tags: 'history seen eye clock' }),
  icon('weight-scale', [P('M4 4.5h16M12 4.5V8'), P('M5.5 8h13l1.5 12.5H4z', 'b'), C(12, 14, 3.25, 'd'), P('M12 14l1.5-1.5', 'd')], { tags: 'weigh kg grocery kitchen' }),
  icon('grocery-basket', [P('M7 10l3.5-6M17 10l-3.5-6'), P('M3 10h18l-2 9a2 2 0 0 1-2 1.5H7A2 2 0 0 1 5 19z', 'b'), P('M9 13.5v3.5M12 13.5v3.5M15 13.5v3.5', 'd')], { tags: 'basket food supermarket' }),
  icon('fresh-produce', [P('M12 8c-1.5-1-5.5-1.5-7 1.5-1.6 3.2.2 8.5 2.5 10.5 1.5 1.3 3 .9 4.5.4 1.5.5 3 .9 4.5-.4 2.3-2 4.1-7.3 2.5-10.5-1.5-3-5.5-2.5-7-1.5z', 'b'), P('M12 8V5.5'), P('M12 5.5c0-1.7 1.5-3 3.5-3 0 1.7-1.5 3-3.5 3z')], { tags: 'apple fruit organic food vegetables', motion: 'wiggle' }),
  icon('category-fashion', [P('M8.5 3.5 3 6.5l1.75 4.25L7 9.75V20.5h10V9.75l2.25 1L21 6.5l-5.5-3a3.5 3.5 0 0 1-7 0z', 'b')], { tags: 'clothes tshirt apparel' }),
  icon('category-electronics', [R(4.5, 4.5, 15, 11, 1.5, 'b'), P('M2.5 19h19'), P('M10 12.5h4', 'd')], { tags: 'laptop devices gadgets tech' }),
  icon('category-beauty', [R(8, 13, 8, 8, 1.5, 'b'), P('M9.5 13V9h5v4', 'b'), P('M8 13h8', 'd'), P('M10 9V6l4-2.5V9')], { tags: 'lipstick cosmetics makeup' }),
  icon('category-home', [P('M5 11V8a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 8v3'), P('M3 12.5a1.5 1.5 0 0 1 3 0V14h12v-1.5a1.5 1.5 0 0 1 3 0V18H3z', 'b'), P('M5 18v2M19 18v2')], { tags: 'sofa furniture living decor' }),
  icon('seller-badge', [P(seal(12, 12, 9.25, 7.75, 12), 'b'), P(star(12, 12, 4, 1.8), 'fd')], { tags: 'top seller verified star badge' }),
  icon('marketplace', [P('M3 9l2-5.5h14L21 9z', 'b'), P('M3 9a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0'), P('M5 12v8.5M19 12v8.5M3 16.5h18')], { tags: 'stall vendors multi seller bazaar' }),
  icon('auction', [tf('rotate(-45 10 8)', R(4.5, 5.25, 11, 5.5, 1.5, 'b')), P('M11.95 9.95 20 18'), P('M3.5 20.5h8')], { tags: 'gavel bid hammer', motion: 'wiggle' }),
  icon('subscription-box', pkg(['M14.75 14a2.75 2.75 0 1 1-.8-1.95M14.5 10.75v1.75h-1.75']), { tags: 'recurring box monthly delivery' }),
];
