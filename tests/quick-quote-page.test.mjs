import { lightSource } from './helpers/light-source.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const page = lightSource(readFileSync(new URL('../quote/index.html', import.meta.url), 'utf8'));

test('the quick quote lives on the booking site at /quote/, calling the Bot for the live parts', () => {
  assert.match(page, /var API = 'https:\/\/aj-line-oa-bot\.onrender\.com';/);
  for (const path of ['delivery/quote', 'analytics/event']) assert.ok(page.includes(`fetch(API + '/api/${path}'`), path);
  assert.match(page, /<meta name="robots" content="noindex,nofollow">/);
});

test('rental, deposit and the live delivery fee, by the booking site\'s rules, in two languages', () => {
  assert.match(page, /var MONTHLY = \{ 500: 8500, 400: 6500, 350: 5000, 300: 4000 \};/);
  assert.match(page, /title: 'คำนวณค่าเช่า\/ค่าส่ง'/);
  assert.match(page, /title: 'Rental & delivery calculator'/);
  assert.doesNotMatch(page, /api\/availability|booking-holds/, 'no queue check');
});

test('the calculator reads active rental promotions while keeping After Work as the first checkbox', () => {
  assert.match(page, /var AFTER_WORK = \{ 300: 777, 350: 888, 400: 999, 500: 1299 \};/);
  assert.match(page, /id="promoRow" hidden/);
  assert.match(page, /id="campaignPromos"/);
  assert.match(page, /timedJson\(API \+ '\/api\/rental-promotions', 15000\)/);
  assert.match(page, /promotionPolicy = result\.policy;/);
  assert.match(page, /\[hidden\] \{ display: none !important; \}/);
});

test('the handheld deal is eligible only for its three models and 21–25 October 2026', () => {
  const start = page.indexOf('function campaignOffer(');
  const end = page.indexOf('\n  function availableCampaigns(', start);
  assert.ok(start >= 0 && end > start);
  let today = '2026-10-21';
  const sandbox = {
    lang: 'en', todayIso: () => today,
    promoKey: (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ''),
    termsOf: (device) => ({ rate: device.rate, weekly: device.weekly }),
    rentalCost: (days, rate) => days * rate,
  };
  const offerFor = vm.runInNewContext(`${page.slice(start, end)}\ncampaignOffer`, sandbox);
  const deal = {
    id: 'pc-handheld-week-2026', enabled: true, days: 3, mode: 'fixed',
    startDate: '2026-10-21', endDate: '2026-10-25', startWeekdays: [],
    deviceKeys: ['steamdeckoled', 'rogxboxallyx', 'lenovolegiongo2'],
    pricesByDevice: { steamdeckoled: 899, rogxboxallyx: 999, lenovolegiongo2: 1199 },
  };
  for (const [name, price] of [['Steam Deck OLED', 899], ['ROG Xbox Ally X', 999], ['Lenovo Legion GO2', 1199]]) {
    assert.equal(offerFor(deal, { nameEn: name, rate: 500 }, 3)?.price, price);
  }
  assert.equal(offerFor(deal, { nameEn: 'PS5', rate: 500 }, 3), null);
  assert.equal(offerFor(deal, { nameEn: 'Steam Deck OLED', rate: 500 }, 7), null);
  today = '2026-10-25'; assert.equal(offerFor(deal, { nameEn: 'Steam Deck OLED', rate: 500 }, 3)?.price, 899);
  today = '2026-10-26'; assert.equal(offerFor(deal, { nameEn: 'Steam Deck OLED', rate: 500 }, 3), null);
  today = '2026-10-20'; assert.equal(offerFor(deal, { nameEn: 'Steam Deck OLED', rate: 500 }, 3), null);
  today = '2026-10-21'; assert.equal(offerFor({ ...deal, enabled: false }, { nameEn: 'Steam Deck OLED', rate: 500 }, 3), null);
});

test('accessories by device, PS5 bundles, and the current-location button', () => {
  assert.match(page, /if \(id === SW1_ID\) items = items\.concat\(SW_ROOT, SW_SUB\);/);
  assert.match(page, /data\.rentalAccessories/);
  assert.match(page, /data\.rentalBundles/);
  assert.match(page, /return b \? \{ rate: b\.rate, weekly: b\.weekly, deposit: b\.deposit/);
  assert.match(page, /placeSearch\.locate\(\)\.then\(function \(at\) \{/);
  assert.match(page, /locate: '📍 ใช้ตำแหน่งปัจจุบัน'/);
  assert.match(page, /locate: '📍 Use my current location'/);
});

test('no identity verification: the deposit goes up as on the booking site', () => {
  assert.match(page, /var deposit = noId \? noIdDepositFor\(normalDeposit, !!terms\.bundle, selected\(\)\) : normalDeposit;/);
  assert.match(page, /noIdAsk: 'ไม่ยืนยันตัวตน'/);
  assert.match(page, /noIdAsk: 'No identity verification'/);
});

test('every PS5 bundle without identity verification holds ฿15,000', () => {
  assert.match(page, /function noIdDepositFor\(normal, isBundle, device\)/);
  assert.match(page, /return amount === 2000 && special \? 5000/);
  assert.match(page, /noIdDepositFor\(normalDeposit, !!terms\.bundle, selected\(\)\)/);
});

test('the book button, and anonymous events for the analytics page', () => {
  assert.match(page, /https:\/\/ajgamerental\.com\/\?consoleId=/);
  for (const event of ['quick_quote_opened', 'quick_quote_calculated', 'quick_quote_book_clicked', 'quick_quote_delivery_failed']) {
    assert.ok(page.includes(`'${event}'`), event);
  }
  assert.doesNotMatch(page.slice(page.indexOf('function track('), page.indexOf('function bookUrl(')), /\$\('maps'\)|mapsUrl|\.phone\b/, 'no map link or phone in the events');
});

test('a Logitech G29, alone or in the PS5 + Logitech G29 bundle, is quoted for a car', () => {
  assert.match(page, /\{id:"g29", th:"เช่าพร้อม Logitech G29", en:"With Logitech G29"/);
  assert.match(page, /var name = \(c\.name \|\| ''\) \+ ' ' \+ \(c\.nameEn \|\| ''\) \+ ' ' \+ \(c\.brand \|\| ''\) \+ ' ' \+ \(b \? b\.th \+ ' ' \+ b\.en : ''\);/);
  assert.match(page, /hasLargeItem: \/G29\|Logitech\/i\.test\(name\)/);
});

test('under the total: the returning and review discounts are named, claimed on booking (TH/EN)', () => {
  assert.match(page, /<div id="rows"><\/div>\n    <p class="perks" data-t="perks"><\/p>/);
  assert.match(page, /perks: '🎁 ลูกค้าเก่าลด 10% · รีวิวลดเพิ่ม — ยืนยันสิทธิได้ตอนกดจอง'/);
  assert.match(page, /perks: '🎁 Returning customers save 10% · reviews save more — claim them when you book'/);
  assert.doesNotMatch(page, /id="returning"|id="review"/, 'no tick boxes: nothing is discounted on this page');
});

// 05/12/2026 (owner): no "send this price on LINE" and no "copy the quote";
// booking is the one way on from the price, in Thai and English.
test('the price leads to booking only: no LINE or copy button, nor their code (TH/EN)', () => {
  assert.doesNotMatch(page, /id="sendLine"|id="copy"/);
  assert.doesNotMatch(page, /sendLine:|lineHead:|copyHead:|quoteCode:|copied:/);
  assert.doesNotMatch(page, /oaMessage|liff\.line\.me|\/api\/quick-quote|\/api\/config|navigator\.clipboard/);
  assert.match(page, /<p class="note" data-t="note"><\/p>\n    <a class="btn book" id="book" href="#" data-t="book"><\/a>\n  <\/div>/);
  assert.match(page, /book: 'เช็คคิวและจองเครื่องนี้'/);
  assert.match(page, /book: 'Check the queue and book this'/);
});

test('the booking page\'s order: brand, then its own order, then the higher rate', () => {
  assert.match(page, /var BRAND_ORDER = \{ playstation: 1, nintendo: 2, xbox: 3, logitech: 4, rayban: 5, meta: 6, viture: 7, xreal: 8, rog: 9, lenovo: 10, steamdeck: 11, other: 99 \};/);
  assert.match(page, /var RANK = \['PS5', 'PS5 Pro', 'PS4', 'PS Portal', 'PS VR2', 'PS FlexStrike Wireless Fight Stick', 'Nintendo Switch 2'/);
  assert.match(page, /rankOf\(a\) - rankOf\(b\) \|\| b\.rate - a\.rate/);
  // Kept identical to the booking page's own list.
  const index = homeSource();
  const theirs = index.match(/const order = (\[[^\]]+\]);/)[1];
  const ours = page.match(/var RANK = (\[[^\]]+\])/)[1];
  assert.deepEqual(JSON.parse(ours.replace(/'/g, '"')), JSON.parse(theirs));
});

test('a device not ready yet or with its queue shut is greyed with the reason, and opens by itself (TH/EN)', () => {
  assert.match(page, /readyDate: String\(c\.readyDate \|\| c\.unavailableUntil \|\| ''\)\.trim\(\)/);
  assert.match(page, /fetch\(API \+ '\/api\/queue-closures\?_ts='/);
  assert.match(page, /\(reason \? ' disabled' : ''\)/);
  assert.match(page, /\(reason \? '⛔ ' : ''\) \+ nameOf\(c\) \+ ' \(' \+ money\(c\.rate\)/);
  assert.match(page, /readyOn: 'พร้อมวันที่', notReady: 'ยังไม่พร้อมให้เช่า', queueClosed: 'ปิดคิวในช่วงเวลานี้'/);
  assert.match(page, /readyOn: 'Available from', notReady: 'Currently unavailable', queueClosed: 'Queue closed during this period'/);
  assert.match(page, /if \(Number\.isFinite\(Date\.parse\(rule\.endAt \|\| ''\)\)\) return false;/, 'a closure with dates does not shut a quote without dates');
  assert.match(page, /\$\('device'\)\.value = still && !unavailableReason\(still\) \? current : '';/);
});

test('a shared link shows what the page is, not "Google Maps"', () => {
  assert.match(page, /<meta property="og:title" content="คำนวณค่าเช่า\/ค่าส่ง · AJ เช่าเครื่องเกม">/);
  assert.match(page, /<meta property="og:description" content="เช็คราคาเช่าเครื่องเกมคร่าวๆ ด้วยตัวเอง/);
  assert.match(page, /<meta name="description" content="เช็คราคาเช่าเครื่องเกมคร่าวๆ/);
  assert.ok(page.includes('og:image" content="https://ajgamerental.com/assets/aj-share-logo.jpg"'));
});

test('a device can be chosen for the page: ?device= or a message from the booking page', () => {
  assert.match(page, /var wantedDevice = String\(params\.get\('device'\) \|\| ''\);/);
  assert.match(page, /if \(data\.type === 'AJ_SET_DEVICE'\) chooseDevice\(data\.consoleId\);/);
  assert.match(page, /if \(!option \|\| option\.disabled\) return;/, 'a closed device is not chosen');
  // Picked once from the link; a later price or list refresh keeps the customer's choice.
  assert.match(page, /if \(!pickedOnce\) \{ pickedOnce = true; chooseDevice\(wantedDevice\); \} else render\(\);/);
});

test('the equipment list never waits on the pricing API, and neither request can hang', () => {
  assert.doesNotMatch(page, /Promise\.all\(\[\s*fetch\(CATALOGUE/, 'the catalogue and prices are not awaited together');
  assert.match(page, /timedJson\(CATALOGUE \+ '\?t=' \+ Date\.now\(\), 12000\)/);
  assert.match(page, /timedJson\(API \+ '\/api\/pricing-policy', 15000\)/);
  assert.match(page, /if \(attempt < 2\) return setTimeout/, 'the catalogue retries');
  assert.match(page, /var CACHE_KEY = 'aj-quote-catalogue-v1';/, 'the last good list is kept on the device');
});

// 05/12/2026: "คำนวณค่าส่ง" and "เช็คคิวและจองเครื่องนี้" were the same red; the
// calculate button is outlined, the booking button solid, larger and shadowed.
test('calculate and book look different, and booking stands out (TH/EN)', () => {
  assert.match(page, /<button class="btn secondary" id="quote" type="button" data-t="quoteBtn"><\/button>/);
  assert.match(page, /<a class="btn book" id="book" href="#" data-t="book"><\/a>/);
  // 05/12/2026: calculate is blue, not white or red.
  assert.match(page, /\.btn\.secondary \{ background:linear-gradient\(180deg, #1f6feb, #1554c0\); color:#fff;/);
  // Hover lifts, press pushes, keyboard focus is ringed; reduced motion is respected.
  assert.match(page, /\.btn:not\(\[disabled\]\):hover \{ transform:translateY\(-2px\); filter:brightness\(1\.08\); \}/);
  assert.match(page, /\.btn:not\(\[disabled\]\):active \{/);
  assert.match(page, /\.btn:focus-visible \{ outline:/);
  assert.match(page, /prefers-reduced-motion: reduce/);
  const book = page.match(/\.btn\.book \{([^}]*)\}/);
  assert.ok(book, 'the booking button has its own style');
  assert.match(book[1], /font-size:18px/);
  assert.match(book[1], /box-shadow:/);
});
