// A rental AJ arranged (28/12/2026): several devices, a return place of its own,
// a fare each way. The payment page shows it all and leaves changes to AJ.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const source = homeSource();
function fn(name) {
  const start = source.indexOf(`  function ${name}(`);
  assert.ok(start >= 0, `${name} exists`);
  return source.slice(start, source.indexOf('\n  }', start) + 4);
}
const rental = (over = {}) => ({
  rentalCode: 'AJ-1', paid: false, deviceName: 'PS5, PS5, PS5 Pro', deviceNames: ['PS5', 'PS5', 'PS5 Pro'], shopArranged: true,
  days: 3, startDate: '14/01/2027', endDate: '17/01/2027', extras: [], games: [], identity: 'complete',
  costs: [{ label: 'PS5', value: '฿1,200' }, { label: 'ค่าประกัน (3 เครื่อง)', value: '฿13,000' }],
  maps: 'https://maps.example/a', returnPlace: { maps: 'https://maps.example/b', address: 'Lobby <b>' },
  deliveryQuote: { subtotal: 920, discount: 100, total: 820, serviceType: 'CAR', returnServiceType: 'CAR', outboundAmount: 400, returnAmount: 520 },
  plan: { base: 17720, methods: {} }, ...over,
});
const html = (lang, r) => {
  const ctx = vm.createContext({
    state: { lang }, payResume: { rental: r, editorReady: true },
    esc: (v) => String(v ?? '').replace(/</g, '&lt;'), money: (n) => `฿${Number(n).toLocaleString('en-US')}`, tr: (key) => key, safeHref: (v) => v,
    payResumeContext: () => ({ item: null }), consoleDetails: () => [], getConsoleImage: () => '', ownImage: (v) => v,
    demoRentalItemColumnsHtml: () => '', individualRateNoticeHtml: () => '', gameChangeNoticeHtml: () => '',
  });
  vm.runInContext(['outsideMetroDeliveryNote', 'deliveryVehicleLabel', 'deliveryFareRows', 'deliveryOrderRows', 'payResumeSectionHeadHtml', 'payResumeHtml'].map(fn).join('\n') + ';this.out = payResumeHtml();', ctx);
  return ctx.out;
};

test('every device, both places and both fares are shown, in Thai and English', () => {
  const th = html('th', rental());
  assert.equal(th.match(/<div><b>\+ /g).length, 2);
  for (const words of ['+ PS5 Pro', 'สถานที่รับคืน', 'https://maps.example/b', 'ค่าส่งไป</span><b>฿400', 'ค่ารับคืน</span><b>฿520', '-฿100', 'รวมค่าจัดส่งทั้งหมด</span><b>฿820', 'รถยนต์']) {
    assert.ok(th.includes(words), words);
  }
  assert.ok(th.includes('Lobby &lt;b>'), 'the place is escaped');
  assert.ok(!th.includes('วัน · ฿1,200'), 'one device\'s rent is not shown as the price of all');
  const en = html('en', rental());
  for (const words of ['Return place', 'Delivery to you</span><b>฿400', 'Collection on return</span><b>฿520', 'Car', 'AJ arranged this rental for you']) {
    assert.ok(en.includes(words), words);
  }
});

test('no edit buttons on it; an ordinary rental keeps them and its one fare', () => {
  assert.ok(!html('th', rental()).includes('data-pay-resume-edit'));
  assert.ok(html('th', rental()).includes('ทางร้านจัดรายการนี้ให้คุณแล้ว'));
  const plain = html('th', rental({
    shopArranged: false, deviceName: 'PS5', deviceNames: ['PS5'], returnPlace: null,
    deliveryQuote: { subtotal: 360, discount: 100, total: 260, serviceType: 'MOTORCYCLE' },
  }));
  assert.equal(plain.match(/data-pay-resume-edit/g).length, 3);
  assert.ok(plain.includes('ค่าจัดส่งไป-กลับ</span><b>฿360') && !plain.includes('ค่ารับคืน') && !plain.includes('สถานที่รับคืน'));
});

test('a start gone by is moved by AJ, not on this page', () => {
  assert.match(fn('showStartPassedPopup'), /kind === "resume" && payResume\.rental\?\.shopArranged/);
});

// 29/12/2026: Pay asks the server, which counts every device; when one is taken
// the page says so at once and sends the renter to the chat (TH/EN).
const popup = (lang, over = {}, message = '', options) => {
  const shown = {};
  const ctx = vm.createContext({
    state: { lang }, payResume: { rental: { rentalCode: 'AJ-1', paid: false, shopArranged: true, ...over }, editorReady: true },
    esc: (v) => String(v ?? ''), renderPayResume: () => {}, CONFIG: { lineOaMessageUrl: 'https://line.test/' },
    whatsappShareUrl: (text) => `https://wa.test/?text=${encodeURIComponent(text)}`, showModal: (title, body) => Object.assign(shown, { title, body }),
  });
  vm.runInContext(`${fn('showPayResumeQueuePopup')};showPayResumeQueuePopup(${JSON.stringify(message)}, ${JSON.stringify(options)});this.blocked = payResume.queueBlocked;`, ctx);
  return { ...shown, blocked: ctx.blocked };
};

test('a taken device is said plainly, with the chat button, in both languages', () => {
  const th = popup('th');
  assert.ok(th.body.includes('<b>คิวเครื่องไม่ว่าง รบกวนติดต่อร้านทางแชทครับ</b>') && th.body.includes('ยังไม่มีการตัดเงิน'));
  assert.ok(th.body.includes('https://line.test/?') && decodeURIComponent(th.body).includes('รายการ AJ-1') && !th.body.includes('wa.test'));
  assert.ok(!th.body.includes('data-pay-resume-new-dates'), 'the shop changes what it arranged');
  assert.equal(th.blocked, 'คิวเครื่องไม่ว่าง รบกวนติดต่อร้านทางแชทครับ');
  const en = popup('en', { shopArranged: false }, 'PS5 is fully booked.');
  assert.ok(en.body.includes('<b>These devices are no longer available for your dates. Please contact the shop via chat.</b></p><p>PS5 is fully booked.</p>'));
  assert.ok(en.body.includes('wa.test') && en.body.includes('data-pay-resume-new-dates'));
  const special = popup('th', {}, 'ลิงก์เรทพิเศษหมดอายุ', { queueFull: false });
  assert.ok(special.body.includes('<b>ลิงก์เรทพิเศษหมดอายุ</b>') && !special.body.includes('คิวเครื่องไม่ว่าง รบกวน'));
});

test('a rental from the shop’s card leaves the queue and dates to the server', () => {
  const launch = source.slice(source.indexOf('  async function launchPayResume('), source.indexOf('  async function notifyDemoLine('));
  assert.match(launch, /if\(!r\.serverQueue && showStartPassedPopup\("resume"/);
  assert.match(launch, /if\(!r\.specialRate\?\.campaignId && !r\.serverQueue\)\{/);
  assert.match(launch, /\["queue_full", "device_suspended", "accessories_unavailable"\]\.includes\(error\?\.code\)/);
  const check = source.slice(source.indexOf('  async function checkPayResumeQueue('), source.indexOf('  async function loadPayResumeContext('));
  assert.match(check, /if\(r\.serverQueue\) return true;/);
});

test('a paid rental says so first, and a reservation still shows its balance', () => {
  const full = html('th', rental({ paid: true, payment: { kind: 'full', amount: 17720 } }));
  assert.match(full, /^<div class="pay-paid-banner"[^]*รายการนี้<\/span><span>ชำระเงินเรียบร้อยแล้ว<\/span><\/b><p>ขอบคุณที่ใช้บริการ<\/p><\/div><\/div>/);
  const held = html('en', rental({ paid: true, payment: { kind: 'reservation', amount: 1000, balance: 2069 } }));
  assert.match(held, /^<div class="pay-paid-banner"[^]*Your reservation has been paid<\/b><p>Thank you<\/p><p>Balance due <strong>฿2,069/);
  assert.doesNotMatch(held, /This rental has been paid/);
  assert.doesNotMatch(html('th', rental()), /pay-paid-banner/);
});
