import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildSwitchPage } from '../scripts/build-switch-id-page.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const ps5 = read('ajgameid/index.html');
const sw = read('ajgameid/switch/index.html');

test('the committed Switch page is what the build makes from the PS5 page', () => {
  // Run `node scripts/build-switch-id-page.mjs` after changing the PS5 page.
  assert.equal(sw, buildSwitchPage());
});

test('the Switch page is its own list: platform, Gist file, storage', () => {
  assert.match(sw, /const ID_PLATFORM = 'switch';/);
  assert.match(sw, /const DEFAULT_GIST_FILE = 'aj-switch-game-id-data\.json';/);
  assert.match(sw, /"storageKey":"aj_switch_game_id_rental_v1"/);
  assert.match(ps5, /const ID_PLATFORM = 'ps5';/);
  assert.match(ps5, /const DEFAULT_GIST_FILE = 'aj-ps5-game-id-data\.json';/);
});

test('a booking carries the list it came from, and each list reads only its own', () => {
  assert.match(ps5, /platform: ID_PLATFORM,\n\s+offerIndex/);
  assert.match(ps5, /url\.searchParams\.set\('platform', ID_PLATFORM\)/);
  assert.match(ps5, /row\.platform === ID_PLATFORM && !isConfirmedBooking\(row\)/);
});

test('a list with no Gist file yet keeps its own data instead of loading the other list', () => {
  assert.match(ps5, /const chosen = s\.filename\n\s+\? files\[s\.filename\]/);
  assert.doesNotMatch(ps5, /files\[s\.filename\] \|\| Object\.values\(files\)/);
});

test('the Switch page speaks Switch and resolves paths one folder deeper', () => {
  assert.match(sw, /<title>รายการไอดีเกม Nintendo Switch 2<\/title>/);
  assert.match(sw, /og:url" content="https:\/\/ajgamerental\.com\/ajgameid\/switch\/"/);
  assert.match(sw, /src="\.\.\/\.\.\/assets\/admin-passkey\.js(\?v=[\w-]+)?"/);
  assert.match(sw, /\['\.\.\/assets\/help\/rent-step-1\.png'/);
  assert.doesNotMatch(sw, /aj-video\.mp4/);
  assert.match(sw, /Nintendo Account ของทางร้าน/);
  assert.match(sw, /Nintendo Switch 2 Game ID List/);
});

test('both pages link to each other, the current one marked', () => {
  assert.match(ps5, /class="platform-tab active" data-platform="ps5" href="\/ajgameid\/" aria-current="page"/);
  assert.match(ps5, /class="platform-tab" data-platform="switch" href="\/ajgameid\/switch\/"/);
  assert.match(ps5, /data-platform="switch" href="\/ajgameid\/switch\/">Nintendo Switch 2<\/a>/);
  assert.match(sw, /class="platform-tab" data-platform="ps5" href="\/ajgameid\/"/);
  assert.match(sw, /class="platform-tab active" data-platform="switch" href="\/ajgameid\/switch\/" aria-current="page"/);
  assert.match(sw, /aria-current="page">Nintendo Switch 2<\/a>/);
  assert.ok(ps5.includes("return label.replace(/Nintendo Switch(?! 2)/g, 'Nintendo Switch 2')"));
  assert.ok(sw.includes("return label.replace(/Nintendo Switch(?! 2)/g, 'Nintendo Switch 2')"));
});

test('the Switch starter data is one sample ID with a cover that exists', () => {
  const data = JSON.parse(read('ajgameid/switch/source_data.json'));
  assert.equal(data.ids.length, 1);
  assert.equal(data.ids[0].platform, 'Nintendo Switch 2');
  assert.equal(data.config.showExtraOffers, false);
  assert.ok(read(`ajgameid/switch/${data.ids[0].images[0]}`).includes('<svg'));
});

test('the copied ID-rental message greets for either gender and ends with the no-refund note (TH/EN)', () => {
  assert.match(ps5, /lineMessageRentIntro: '🎮 สวัสดีครับ\/ค่ะ สนใจเช่าไอดีเกม PS5'/);
  assert.match(ps5, /lineMessageReserveIntro: '📅 สวัสดีครับ\/ค่ะ สนใจจองล่วงหน้าไอดีเกม PS5'/);
  assert.match(ps5, /lineMessageFooter: '🙏 รบกวนแอดมินเช็กคิวและยืนยันให้หน่อยครับ\/ค่ะ'/);
  assert.match(ps5, /lineMessageRefundNote: '⚠️ หลังชำระเงินแล้ว ทางร้านขอสงวนสิทธิ์ไม่คืนเงินครับ แต่สามารถเปลี่ยนไอดีเกมอื่นแทนได้ รบกวนตรวจสอบรายละเอียดก่อนเช่านะครับ 🙏'/);
  assert.match(ps5, /lineMessageRefundNote: '⚠️ Once paid, the rental is non-refundable, but you can switch to another game ID instead\./);
  assert.match(ps5, /tr\('lineMessageFooter'\),\n\s+'',\n\s+tr\('lineMessageRefundNote'\)\n\s+\]\.join\('\\n'\)/);
  assert.match(sw, /lineMessageRentIntro: '🎮 สวัสดีครับ\/ค่ะ สนใจเช่าไอดีเกม Nintendo Switch 2'/);
  assert.match(sw, /tr\('lineMessageRefundNote'\)/);
});

test('Switch 2 shows one store price by default and Admin can restore extra offers and help', () => {
  assert.match(sw, /function visibleOfferEntries\(item\)/);
  assert.match(sw, /ID_PLATFORM !== 'switch' \|\| switchExtrasEnabled\(\)/);
  assert.match(sw, /entries\.find\(\(\{ offer \}\) => \/ร้าน\|store\/i/);
  assert.match(sw, /const offersHtml = visibleOfferEntries\(item\)/);
  assert.match(sw, /id="switchExtraOffersCheckbox"/);
  assert.match(sw, /CONFIG\.showExtraOffers = Boolean\(e\.target\.checked\)/);
  assert.match(sw, /localStorage\.setItem\(SWITCH_EXTRAS_KEY/);
  assert.match(sw, /if \(!switchExtrasEnabled\(\)\) \{/);
  assert.match(sw, /title: 'How does Store ID work\?'/);
  assert.match(sw, /title: 'ไอดีร้านคืออะไร \?'/);
  assert.match(ps5, /function visibleOfferEntries\(item\)/);
});

test('the English ID pages and tab titles carry no fixed Thai wording', () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  for (const file of ['ajgameid/index.html', 'ajgameid/switch/index.html']) {
    const page = read(file);
    const source = page.match(/function localizeGameText\(value\) \{[\s\S]*?\n    \}/)[0];
    const say = (lang, text) => new Function('currentLang', `${source}; return localizeGameText;`)(lang)(text);
    assert.equal(say('en', '☝️ ไอดีนี้ได้ทุกเกมในรูปด้านบนของลำดับที่ 8 ☝️'), '☝️ This ID includes every game pictured above for no. 8 ☝️');
    assert.equal(say('en', 'Stellar Blade / + / Devil May Cry 5 / (มี 2 เกม)'), 'Stellar Blade / + / Devil May Cry 5 / (2 games)');
    assert.equal(say('en', 'รวมหลายเกม: Astro Bot'), 'Several games: Astro Bot');
    assert.equal(say('en', 'รวมหลายเกมจากภาพคอลลาจ'), 'Several games, as pictured');
    assert.equal(say('th', 'รวมหลายเกม: Astro Bot'), 'รวมหลายเกม: Astro Bot');
    assert.match(page, /document\.title = I18N\[currentLang\]\.siteTitle/);
    assert.doesNotMatch(page.replace(/const SOURCE_DATA.*/, ''), /escapeHtml\(item\.(title|note)\)/);
  }
  assert.match(read('line-bind/index.html'), /lang === 'en'\) document\.title = 'Link LINE/);
  const core = read('assets/home/core.js');
  const count = new Function(`${core.match(/function dayCountEn\(days\)\{[^\n]*\}/)[0]}; return dayCountEn;`)();
  assert.equal(count(1), '1 day');
  assert.equal(count(3), '3 days');
  assert.match(core, /📅 Duration: \$\{dayCountEn\(s\.days\)\}/);
});
