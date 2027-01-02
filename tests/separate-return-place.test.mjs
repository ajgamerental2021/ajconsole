// Delivered to one place, collected from another (28/12/2026): the tick, the
// second box, a fare each way, and nothing changed for a rental without it.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const source = homeSource();
const quote = readFileSync(new URL('../quote/index.html', import.meta.url), 'utf8');
function fn(name) {
  const at = source.search(new RegExp(`\\n  (async )?function ${name}\\(`)) + 1;
  assert.ok(at > 0, `${name} exists`);
  return source.slice(at, source.indexOf('\n  }\n', at) + 5);
}
const HOME = 'https://maps.google.com/?q=13.74,100.55', HOTEL = 'https://maps.google.com/?q=13.72,100.52';
function page(profile = {}, { lang = 'th', answer = null, active = false } = {}) {
  const asked = [];
  const ctx = vm.createContext({
    state: { lang, calc: { consoleId: '11', start: 'a', end: 'b', extras: [] } }, payResume: { active }, asked, URL, console: { warn() {} }, CONFIG: { apiBase: 'https://bot.test' },
    demoProfile: { maps: HOME, returnDifferent: false, returnMaps: '', returnMapsText: '', returnMapsPlace: null, ...profile },
    demoDelivery: { status: 'idle', quote: null, key: '', error: '' },
    validDemoMapsLink: (v) => /^https:/.test(v || ''), demoAddressText: () => 'Home', deliveryNeedsCar: () => false, calcSummary: () => ({ days: 3 }),
    esc: (v) => String(v ?? '').replace(/</g, '&lt;'), money: (n) => `฿${n}`, renderDeliveryQuoteViews() {}, trackAnalytics() {}, clearTimeout() {}, setTimeout: (f, ms) => { if (ms === 1000) f(); return 1; },
    bookingFetch: async (_url, init) => { asked.push(JSON.parse(init.body)); const [ok, body] = answer(asked.at(-1)); return { ok, json: async () => body }; },
  });
  vm.runInContext(['demoReturnSeparate', 'demoReturnMissing', 'demoReturnPlaceFields', 'demoPlaceText', 'demoDeliveryQuoteKey', 'fetchDemoDeliveryQuote', 'deliveryQuoteFallback',
    'deliveryFareRows', 'deliveryOrderRows', 'outsideMetroDeliveryNote', 'deliveryVehicleLabel', 'deliveryQuoteStatusText'].map(fn).join('\n'), ctx);
  return ctx;
}
const priced = { subtotal: 600, discount: 100, total: 500, outboundAmount: 180, returnAmount: 420 };
const plain = (value) => JSON.parse(JSON.stringify(value));

test('without the tick nothing about the return is asked, keyed or sent', async () => {
  const ctx = page({ returnMaps: HOTEL }, { answer: () => [true, { ok: true, quote: priced }] });
  assert.ok(!ctx.demoDeliveryQuoteKey().includes('return'));
  await ctx.fetchDemoDeliveryQuote();
  assert.ok(!('returnMapsUrl' in ctx.asked[0]));
  assert.deepEqual(plain(ctx.demoReturnPlaceFields()), { returnMaps: '', returnAddress: '' });
});

test('ticked: both places are priced, and an answer for one place is never taken', async () => {
  const ticked = { returnDifferent: true, returnMaps: HOTEL, returnMapsPlace: { name: 'Hotel', address: '9 Silom' } };
  let ctx = page(ticked, { answer: () => [true, { ok: true, quote: priced, returnLocation: { same: false } }] });
  await ctx.fetchDemoDeliveryQuote();
  assert.deepEqual([ctx.asked[0].returnMapsUrl, ctx.asked[0].returnAddress, ctx.demoDelivery.status], [HOTEL, '9 Silom', 'ready']);
  assert.ok(ctx.demoDeliveryQuoteKey().includes(HOTEL));
  ctx = page(ticked, { answer: () => [true, { ok: true, quote: priced }] });
  await ctx.fetchDemoDeliveryQuote();
  assert.equal(ctx.demoDelivery.status, 'unavailable');
  ctx = page(ticked, { answer: () => [false, { error: 'return_location_unresolved' }] });
  await ctx.fetchDemoDeliveryQuote();
  assert.equal(ctx.demoDelivery.status, 'needs_return_pin');
  assert.match(ctx.deliveryQuoteStatusText(), /สถานที่รับคืน/);
});

test('ticked with no place chosen: no price, no request, and the page says what is missing', async () => {
  for (const [lang, words] of [['th', /เลือกสถานที่รับคืนก่อน/], ['en', /Choose the return place first/]]) {
    const ctx = page({ returnDifferent: true }, { lang, answer: () => assert.fail('asked') });
    await ctx.fetchDemoDeliveryQuote();
    assert.deepEqual([ctx.demoDelivery.status, ctx.demoDelivery.quote, ctx.deliveryQuoteFallback()], ['needs_return', null, true]);
    assert.match(ctx.deliveryQuoteStatusText(), words);
  }
});

test('ticked with the delivery place itself is one place', () => {
  const ctx = page({ returnDifferent: true, returnMaps: HOME });
  assert.equal(ctx.demoReturnSeparate(), false);
  assert.deepEqual(plain(ctx.demoReturnPlaceFields()), { returnMaps: '', returnAddress: '' });
});

test('two fares, the discount and one total that add up; a price without fares keeps one line', () => {
  const words = { th: ['ค่าส่งไป', 'ค่ารับคืน', 'ส่วนลดค่าจัดส่งจากร้าน', 'รวมค่าจัดส่งทั้งหมด'], en: ['Delivery to you', 'Collection on return', 'AJ delivery discount', 'Total delivery'] };
  for (const lang of ['th', 'en']) {
    const ctx = page({}, { lang });
    assert.deepEqual(plain(ctx.deliveryFareRows(priced, lang === 'en')).map((r) => r.label), words[lang]);
    assert.deepEqual(plain(ctx.deliveryFareRows(priced, lang === 'en')).map((r) => r.value), ['฿180', '฿420', '-฿100', '฿500']);
    assert.equal(ctx.deliveryFareRows({ subtotal: 360, discount: 0, total: 360 }, lang === 'en').length, 2);
    assert.equal(ctx.deliveryFareRows({ ...priced, subtotal: 700 }, lang === 'en').length, 3, 'fares that do not add up are not shown');
  }
});

test('the tick reads the same on both pages, TH and EN, and starts unticked', () => {
  for (const words of ['สถานที่รับคืนเป็นคนละที่กับสถานที่ส่ง', 'Collect from a different place on return', 'ไม่ต้องติ๊ก ถ้าให้ไปรับเครื่องคืนที่เดียวกับที่ส่ง', 'Leave this unticked if we collect the console from the delivery place.']) {
    assert.ok(source.includes(words) && quote.includes(words), words);
  }
  assert.match(source, /returnDifferent:false, returnMaps:"", returnMapsText:"", returnMapsPlace:null,/);
  assert.doesNotMatch(fn('applyDemoReturningProfile'), /returnMaps|returnDifferent/, 'a returning customer\'s last return place is never filled in');
  assert.match(quote, /<input type="checkbox" id="returnDifferent">/);
});

test('the payment page clears a place taken off, and loads the one on the rental', () => {
  assert.match(source, /payResume\.active \|\| demoReturnPlaceFields\(\)\.returnMaps\) \? demoReturnPlaceFields\(\) : \{\}/);
  assert.match(source, /returnDifferent:!!rental\.returnPlace,/);
});

test('ticked, the fee box sits under the return place and the note is for both trips; unticked, nothing moves', () => {
  const card = source.slice(source.indexOf('id="demoMaps"') - 400, source.indexOf('id="demoDeliveryInstructions"') + 200);
  assert.match(card, /\$\{demoProfile\.returnDifferent === true \? "" : demoDeliveryQuoteBoxHtml\(\)\}<div class="demo-locate-row" id="demoDeliveryLocate">/);
  assert.ok(card.indexOf('id="demoReturnPlace"') < card.indexOf('id="demoDeliveryNoteLabel"'), 'the note follows both places');
  for (const [lang, one, both] of [['th', 'โน้ตสำหรับจัดส่ง', 'โน้ตสำหรับจัดส่ง/รับคืน'], ['en', 'Delivery note', 'Delivery/return note']]) {
    const ctx = page({ returnMapsText: '' }, { lang });
    Object.assign(ctx, { demoMapsFoundHtml: () => '', demoMapsBoxText: () => '', demoLocateButtons: () => '', demoDeliveryQuoteBoxHtml: () => '<section id="demoDeliveryQuoteBox"></section>' });
    vm.runInContext(['demoReturnPlaceHtml', 'demoReturnOwnNote', 'demoDeliveryNoteLabel'].map(fn).join('\n'), ctx);
    assert.deepEqual([ctx.demoDeliveryNoteLabel(false), ctx.demoDeliveryNoteLabel(true)], [one, both]);
    // The shop moved a place on this rental: the return has a note of its own, or shares the delivery's.
    Object.assign(ctx.demoProfile, { savedNote: 'Gate', returnNote: 'Lobby' });
    assert.deepEqual([ctx.demoDeliveryNoteLabel(true), ctx.demoReturnOwnNote()], [one, 'Lobby']);
    ctx.demoProfile.returnNote = 'Gate';
    assert.deepEqual([ctx.demoDeliveryNoteLabel(true), ctx.demoReturnOwnNote()], [both, null]);
    ctx.demoProfile.returnNote = undefined;
    assert.ok(!ctx.demoReturnPlaceHtml().includes('demoDeliveryQuoteBox'));
    ctx.demoProfile.returnDifferent = true;
    assert.match(ctx.demoReturnPlaceHtml(), /<section id="demoDeliveryQuoteBox"><\/section><\/div>$/, 'the last thing before the note');
    assert.doesNotMatch(ctx.demoReturnPlaceHtml(), /fee above|ค่าจัดส่งด้านบน/);
  }
});
