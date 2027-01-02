import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();


const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  ipad: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  android: 'Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',
  instagram: 'Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0.0.0 Mobile Safari/537.36 Instagram 350.0',
  mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
};
const ID = 'a'.repeat(32), KEY = 'b'.repeat(43);

/** The connect pop-up with a stand-in page: `start` answers the Bot's session call. */
function sheet({ ua = UA.iphone, touch = 5, start, lang = 'th' } = {}) {
  const source = html.slice(html.indexOf('  function lineConnectionQuery('), html.indexOf('  const LINE_DRAFT_CALC_FIELDS'))
    + html.slice(html.indexOf('  let lineConnectSheet = null;'), html.indexOf('  async function completeLineConnectionHandoff(){'));
  const page = { body: '', open: false, launched: [], errors: [], timers: [] };
  let listeners = {};
  const context = {
    DEMO_BOOKING: false, state: { lang }, CONFIG: { lineLiffId: 'liff-1' }, URL, URLSearchParams, location: { origin: 'https://ajgamerental.com' },
    navigator: { userAgent: ua, maxTouchPoints: touch }, isInsideLineClient: () => false, lineConnectErrorKey: '',
    window: { setTimeout: fn => { page.timers.push(fn); } }, document: {},
    showModal: (_title, body) => { page.body = body; page.open = true; listeners = {}; }, closeModal: () => { page.open = false; },
    byId: id => id === 'simpleModal' ? { classList: { contains: () => page.open } }
      : page.body.includes(`id="${id}"`) ? { addEventListener: (_type, fn) => { listeners[id] = fn; } } : null,
    tr: key => key, esc: value => String(value), contactBrandIcon: () => '', toast() {}, writeBookingClipboard: async text => { page.copied = text; },
    lineBookingSelection: () => '', lineBookingDraft: () => ({ version: 1 }), saveLocal() {}, saveDemoProfile() {},
    bookingWait: promise => promise, launchLineConnection: pending => { page.launched.push(pending.id); },
    ensureLineConnectHandoff: start || (async () => ({ id: ID, pollKey: KEY })), console: { warn() {} },
  };
  vm.runInNewContext(`${source}\nlineConnectQrHtml = async (id, language) => '<img data-qr="' + lineConnectionWebAppUrl(language, "qr", id) + '">'; this.run = connectLine;`, context);
  page.tap = id => listeners[id]();
  page.press = (fallback = false) => context.run({ preventDefault() {}, target: { closest: () => fallback ? {} : null } });
  page.link = id => page.body.match(new RegExp(`id="${id}" href="([^"]+)"`))?.[1] || '';
  return page;
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('a LINE session that cannot start says so in the pop-up and can be tried again', async () => {
  let tries = 0;
  const page = sheet({ start: async () => { tries++; if (tries === 1) throw new Error('line_handoff_start_failed'); return { id: ID, pollKey: KEY }; } });
  page.press(); await settle();
  assert.match(page.body, /role="alert">contactLineStartFailed/);
  page.tap('lineConnectPopupAgain'); await settle();
  assert.match(page.link('lineConnectPopupGo'), /^https:\/\/liff\.line\.me\//);
});

test('the green button is a ready link for each phone, tapped by the customer and not opened from code', async () => {
  for (const [ua, touch, main, other] of [
    [UA.iphone, 5, /^https:\/\/liff\.line\.me\/liff-1\/\?lineConnect=1&id=a{32}/, /^line:\/\/app\/liff-1\?/],
    [UA.ipad, 5, /^https:\/\/liff\.line\.me\//, /^line:\/\/app\//],
    [UA.android, 5, /^intent:\/\/app\/liff-1\?lineConnect=1.*#Intent;scheme=line;package=jp\.naver\.line\.android;S\.browser_fallback_url=https%3A%2F%2Fliff\.line\.me.*;end$/, /^https:\/\/liff\.line\.me\//],
    [UA.instagram, 5, /^https:\/\/liff\.line\.me\//, /^intent:\/\//],
  ]) {
    const page = sheet({ ua, touch });
    page.press();
    assert.match(page.body, /id="lineConnectPopupPreparing" disabled/, 'nothing to tap before the session is ready');
    await settle();
    assert.match(page.link('lineConnectPopupGo'), main);
    assert.equal(page.link('lineConnectPopupOther'), '', 'the other ways wait until they are needed');
    assert.deepEqual(page.launched, [], 'nothing starts before the customer agrees');
    page.tap('lineConnectPopupGo');
    assert.deepEqual(page.launched, [ID]);
    page.timers.forEach(fn => fn());
    assert.match(page.link('lineConnectPopupOther'), other);
    assert.match(page.link('lineConnectPopupLogin'), /^https:\/\/ajgamerental\.com\/\?lineConnect=1.*&lineWeb=1$/);
    assert.match(page.body, /contactLineWaiting/);
  }
  const opening = html.slice(html.indexOf('  let lineConnectSheet = null;'), html.indexOf('  async function completeLineConnectionHandoff(){'));
  assert.doesNotMatch(opening, /location\.(assign|replace|href\s*=)|window\.open/);
});

test('a computer shows a QR for the phone and listens at once; another app gets the copy button', async () => {
  const mac = sheet({ ua: UA.mac, touch: 0, lang: 'en' });
  mac.press(); await settle(); await settle();
  assert.deepEqual(mac.launched, [ID]);
  assert.match(mac.body, /data-qr="https:\/\/liff\.line\.me\/liff-1\/\?lineConnect=1&id=a{32}&lang=en&origin=qr"/);
  assert.match(mac.link('lineConnectPopupLogin'), /lineWeb=1$/);
  const inside = sheet({ ua: UA.instagram });
  inside.press(); await settle();
  assert.match(inside.body, /contactLineInApp/);
  await inside.tap('lineConnectPopupCopy');
  assert.equal(inside.copied, 'https://ajgamerental.com/?booking=1&lang=th');
  const second = sheet();
  second.press(true); await settle();
  assert.match(second.body, /contactLineOtherWays/, 'the "another way" button shows the other ways at once');
});

function endOf(connection) {
  const source = html.slice(html.indexOf('  function finishLineConnect('), html.indexOf('  function lineBookingSelection(){'));
  const seen = { toasts: [], rendered: 0 };
  const context = {
    lineConnectErrorKey: '', lineConnectPollTimer: 0, lineConnectPollInFlight: false, lineConnectSheet: null,
    state: { calc: { step: 2 } }, demoProfile: {}, lineConnectSheetOpen: () => false, activeLineConnection: () => connection,
    rememberLineConnectHandoff() {}, finishWaitLineIntent: () => false, saveLocal() {}, byId: () => null, pendingLineConnectHandoff: () => null,
    clearTimeout() {}, render: () => { seen.rendered++; }, toast: value => { seen.toasts.push(value); }, tr: key => key,
  };
  vm.runInNewContext(`${source}\nthis.run = pollLineConnectHandoff; this.error = () => lineConnectErrorKey;`, context);
  return context.run().then(() => ({ ...seen, error: context.error(), profile: context.demoProfile }));
}

test('an expired LINE handoff tells the customer instead of stopping silently', async () => {
  const result = await endOf(null);
  assert.equal(result.error, 'contactLineExpired');
  assert.equal(result.rendered, 1);
  assert.deepEqual(result.toasts, ['contactLineExpired']);
});

test('an expired handoff is no failure when LINE already connected in another tab', async () => {
  const result = await endOf({ userId: 'U1', displayName: 'Test' });
  assert.equal(result.error, '');
  assert.deepEqual(result.toasts, ['contactLineConnected']);
  assert.equal(result.profile.lineUserId, 'U1');
});
