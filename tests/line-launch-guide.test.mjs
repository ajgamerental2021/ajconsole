import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';
const source = homeSource();
function fn(name) {
  const start = source.indexOf(`  function ${name}(`);
  const end = source.indexOf('\n  }', start) + 4;
  assert.ok(start >= 0 && end > start);
  return source.slice(start, end);
}
function harness(lang) {
  const storage = new Map();
  const context = vm.createContext({
    state: {lang, calc:{rentalCode:'AJ-TEST',maps:'map',masterAgreementAcceptedAt:'',rentalTermsAcceptedAt:''}},
    URL, Date, JSON, rentalSignature: () => 'rental',
    sessionStorage: {getItem: key => storage.get(key) || null},
    esc: value => String(value ?? ''),
    showModal: (title, body) => { context.modal = {title, body}; },
    activeShareStatus: () => context.status,
    shareChannelLabel: channel => channel,
  });
  vm.runInContext(source.slice(source.indexOf('  const I18N ='), source.indexOf('  const $ =')), context);
  vm.runInContext('function tr(key){ return I18N[state.lang][key]; }', context);
  for (const name of ['lineBookingLaunchSignature','savedLineBookingLaunch','showLineBookingHelp','shareStatusHtml']) vm.runInContext(fn(name), context);
  const saved = {url:'https://liff.line.me/test?ctx=opaque',code:'AJ-TEST',createdAt:Date.now(),signature:vm.runInContext('lineBookingLaunchSignature()', context)};
  storage.set('aj_line_booking_launch_v1', JSON.stringify(saved));
  return {context, storage, saved};
}
for (const lang of ['th','en']) {
  test(`LINE help and statuses use ${lang}, with a real same-booking link`, () => {
    const {context} = harness(lang);
    vm.runInContext('showLineBookingHelp()', context);
    assert.match(context.modal.body, /href="https:\/\/liff.line.me\/test\?ctx=opaque"/);
    assert.match(context.modal.body, lang === 'th' ? /Open this page/ : /Tap <b>Open<\/b> when prompted/);
    assert.match(context.modal.title, lang === 'th' ? /วิธีส่งข้อมูล/ : /Send booking via LINE/);
    for (const phase of ['preparing','ready','opened']) {
      context.status = {channel:'line',phase};
      const html = vm.runInContext('shareStatusHtml()', context);
      assert.match(html, /data-line-booking-help/);
      assert.doesNotMatch(html, /Please send the message in the chat|กรุณากดส่งข้อความในแชท/);
    }
  });
}
test('stale, different-rental and changed-detail launch links are not reused', () => {
  const {context, storage, saved} = harness('th');
  for (const patch of [{code:'AJ-OTHER'}, {signature:'changed'}, {createdAt:0}, {url:'https://evil.example/?ctx=opaque'}]) {
    storage.set('aj_line_booking_launch_v1', JSON.stringify({...saved,...patch}));
    assert.equal(vm.runInContext('savedLineBookingLaunch()', context), null);
  }
});
test('LINE success requires server acknowledgement and initialization has bounded waits', () => {
  assert.match(source, /!result\?\.linked \|\| !result\?\.flexSent/);
  assert.match(source, /bookingWait\(liff\.init/);
  assert.match(source, /bookingWait\(liff\.getProfile\(\)\)/);
  assert.match(source, /if\(isInsideLineClient\(\)\)\{[\s\S]*?location\.href = liffUrl\.toString\(\)/);
});

test('LINE handoff verifies an inbound bilingual chat message and gives a manual send fallback', () => {
  assert.match(source, /if\(!liff\.isInClient\(\)\)\{\s*showLineAppRequired\(panel, params\)/);
  assert.match(source, /bookingWait\(liff\.sendMessages\(\[\{/);
  assert.match(source, /tr\("lineChatInbound"\)\.replace\("\{code\}", rentalCode\)/);
  assert.match(source, /lineChatInbound:"I sent booking \{code\} to AJ\."/);
  assert.match(source, /lineChatInbound:"ส่งข้อมูลการจอง \{code\} ให้ร้าน AJ แล้ว"/);
  assert.match(source, /lineChatVisible:"AJ received your message in LINE chat\."/);
  assert.match(source, /lineChatVisible:"ร้านได้รับข้อความจากคุณในแชต LINE แล้ว"/);
  assert.match(source, /shopChatVisible = await waitForLineChatReceipt\(contextToken\)/);
  assert.match(source, /lineCopyChatMessage/);
  assert.match(source, /lineChatVisibleFailed:"Your card was sent, but AJ has not received a message/);
});

test('chat visibility waits for a webhook receipt and stops for an expired booking', async () => {
  const start = source.indexOf('  async function waitForLineChatReceipt(');
  const end = source.indexOf('\n  }', start) + 4;
  assert.ok(start >= 0 && end > start);
  const replies = [
    { ok: true, status: 200, json: async () => ({ inboundSeen: false }) },
    { ok: true, status: 200, json: async () => ({ inboundSeen: true }) },
  ];
  let calls = 0;
  const context = vm.createContext({
    URL, console, encodeURIComponent,
    CONFIG: { contractWebUrl: 'https://aj-line-oa-bot.onrender.com' },
    bookingFetch: async () => { calls++; return replies.shift(); },
    setTimeout: (callback) => { callback(); return 1; },
  });
  vm.runInContext(source.slice(start, end), context);
  assert.equal(await vm.runInContext('waitForLineChatReceipt("ctx")', context), true);
  assert.equal(calls, 2);
  context.bookingFetch = async () => { calls++; return { ok: false, status: 404, json: async () => ({}) }; };
  assert.equal(await vm.runInContext('waitForLineChatReceipt("expired")', context), false);
  assert.equal(calls, 3);
});
