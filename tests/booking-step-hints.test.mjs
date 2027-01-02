import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Owner, 02/01/2027: the refund account comes later unless the customer says
// otherwise, the two deposits on lines of their own, the queue checked again by
// itself, and a floating amount that leads to what it covers. Shown on
// /demo-booking first, on the real page since the same day (owner: go live).
const core = readFileSync(new URL('../assets/home/core.js', import.meta.url), 'utf8');
const cut = (from, to) => core.slice(core.indexOf(from), core.indexOf(to, core.indexOf(from)));

function returning(profile, before = {}) {
  const demoProfile = { refundDeferred: true, refundDeferredChosen: false, refundMethod: 'bank', refundBankId: '', refundAccountName: '', noThaiBankAccount: false, ...before };
  const scope = {
    demoProfile, UNIFIED_FLOW_DEMO: true, demoAgreement: { account: '', wise: {}, qr: { ref: '' } }, REFUND_QR_REF: /^qr-/, demoRefundQrOffered: () => true,
    applyDemoSavedAddress() {}, validDemoMapsLink: () => false, restoreDeliveryNoteForPlace() {}, demoNoteMatchesPlace: () => false,
    demoUsesRefundQr: () => !demoProfile.refundDeferred && demoProfile.refundMethod === 'qr', demoRefundQrReady: () => true,
    demoReturningEditableProfile: () => ({}), saveDemoProfile() {}, state: { calc: {} },
  };
  const names = Object.keys(scope);
  const run = new Function(...names, `let demoReturningBankName="",demoContactFromLine,demoRefundFromProfile,demoReturningBaseline;${cut('  function applyDemoReturningProfile(', '  // A pin from the phone')};applyDemoReturningProfile(arguments[${names.length}]);return demoRefundFromProfile;`);
  return { fromProfile: run(...names.map((name) => scope[name]), profile), ...demoProfile };
}

test('"refund account later" comes ticked', () => {
  assert.match(core, /refundDeferred:true, refundDeferredChosen:false/);
  assert.match(core, /demoProfile\.refundDeferredChosen = true;/);
});

test('a returning customer whose account is on file keeps using it', () => {
  const bank = returning({ refundBankId: 'kbank', refundAccountNumber: '1112223334', refundAccountName: 'Sample' });
  assert.deepEqual([bank.refundDeferred, bank.fromProfile], [false, true]);
  const qr = returning({ refundBankId: 'promptpay_qr', refundQr: { ref: 'qr-1' } });
  assert.deepEqual([qr.refundDeferred, qr.fromProfile], [false, true]);
  assert.equal(returning({ noThaiBankAccount: true, wiseEmail: 'sample@example.com' }).refundDeferred, false);
  assert.equal(returning({ fullName: 'Sample' }).refundDeferred, true, 'nothing on file');
  assert.equal(returning({ refundDeferred: true }).refundDeferred, true);
  const own = returning({ refundBankId: 'kbank', refundAccountNumber: '1112223334', refundAccountName: 'Sample' }, { refundDeferredChosen: true });
  assert.equal(own.refundDeferred, true, 'the customer ticked it themselves');
});

test('the two deposits read as two lines, not an arrow', () => {
  const box = cut('    if(selectedOnly){', '    policy.devices.forEach(');
  assert.match(box, /"ยืนยันตัวตน"\} = \$\{esc\(money\(normal\)\)\}/);
  assert.match(box, /"ไม่ยืนยันตัวตน"\} = \$\{esc\(money\(noId\)\)\}/);
  assert.match(box, /"ID verified"/); assert.match(box, /"Not verified"/);
  assert.doesNotMatch(box, /→/);
});

function renew({ age = 0, error = '', typing = '', step = 1, hidden = false, popup = false, tries = 1 } = {}) {
  let asked = 0;
  const now = 1_800_000_000_000;
  const ttl = 5 * 60 * 1000;
  new Function('state', 'payResume', 'document', 'byId', 'fetchAvailability', 'AVAILABILITY_VERIFIED_TTL_MS', 'Date', 'tries',
    `${cut('  let bookingQueueRenewedAt = 0;', '  function renderAvailabilityHint(){')};for(let i=0;i<tries;i++)renewBookingQueue();`)(
    { calc: { step, consoleId: '11' }, availability: { loading: false, error, lastSync: now - age } }, { active: false },
    { hidden, querySelector: () => (popup ? {} : null), activeElement: { nodeName: typing } }, () => ({ offsetParent: {} }),
    () => { asked += 1; return Promise.resolve(); }, ttl, { now: () => now }, tries);
  return asked;
}

test('an old queue check is asked again by itself, and never in the way', () => {
  assert.equal(renew({ age: 60_000 }), 0);
  assert.equal(renew({ age: 270_000 }), 1, 'before it runs out');
  assert.equal(renew({ age: 1000, error: 'x' }), 1, 'after a failure');
  assert.equal(renew({ age: 900_000, tries: 5 }), 1, 'at most twice a minute');
  for (const quiet of [{ typing: 'SELECT' }, { step: 2 }, { hidden: true }, { popup: true }]) assert.equal(renew({ age: 900_000, ...quiet }), 0);
  assert.match(core, /if\(state\.availability\.error\) return \{tone:"error", text:tr\("queueError"\), retry:true\};/);
  assert.match(core, /if\(!hasRecentAvailabilitySnapshot\(\)\) return \{tone:"checking"/);
  assert.match(core, /if\(!requireFresh && tooOld\(availabilityPayload\)\)/);
});

test('the floating amount leads to Bundle, accessories and games', () => {
  const code = cut('  const step1Seen = ', '  function openPlacePopup(){');
  assert.match(code, /let frame = 0;/);
  assert.match(code, /"ดูตัวเลือก ↓"/); assert.match(code, /"See options ↓"/);
  assert.equal(core.split('paintStep1Choices();').length, 2, 'drawn only with the total');
});

test('refund terms always shown, no guessed fare, and one button clears both places', () => {
  const box = cut('  function demoRefundSectionHtml(){', '  function renderDemoRefundSection(){');
  assert.equal(box.split('${policy}').length, 4, 'the form and both saved accounts');
  assert.match(box, /คิวเช่าของฉัน/); assert.match(box, /My rental<\/span> menu/);
  const total = cut('  function renderStep1Total(){', '  // The floating amount covered');
  assert.doesNotMatch(total, /230|data-step1-quote/);
  assert.match(total, /"🗑️ Clear address" : "🗑️ ล้างที่อยู่"/);
  const clear = cut('  function clearStep1Places(){', '  function confirmPlacePopup(){');
  const fields = core.match(/const PLACE_POPUP_FIELDS = \[([^\]]+)\]/)[1].match(/\w+/g);
  for (const field of fields) assert.match(clear, new RegExp(`\\b${field}:`));
});

test('step 1 asks for the places and the note, and step 2 no longer shows them', () => {
  const code = cut('  function placesInStep1(){', '  /** Opens the pop-up when the places');
  const problem = (profile, { status = 'idle', lang = 'th', pay = false } = {}) => new Function('payResume', 'demoProfile', 'state', 'demoDelivery', 'validDemoMapsLink', 'demoReturnMissing', 'demoDeliveryQuoteKey', 'deliveryQuoteStatusText', `${code};return step1PlaceProblem();`)(
    { active: pay }, profile, { lang }, { status, key: 'k' }, v => /^https/.test(v || ''), () => !!profile.returnDifferent && !profile.returnMaps, () => 'k', () => 'pin');
  assert.match(problem({}), /เพิ่มที่อยู่จัดส่งก่อน/);
  assert.match(problem({}, { lang: 'en' }), /Add your delivery address/);
  assert.match(problem({ maps: 'https://a', returnDifferent: true }), /สถานที่รับคืนก่อน/);
  assert.equal(problem({ maps: 'https://a' }), '');
  assert.equal(problem({ maps: 'https://a' }, { status: 'out_of_area' }), 'pin');
  assert.equal(problem({ maps: 'https://a' }, { status: 'unavailable' }), '', 'Lalamove being down does not hold step 1');
  // The payment page keeps its fields where they were.
  assert.equal(problem({}, { pay: true }), '');
  const step = cut('  function stepReadiness(step){', '  function renderStepReadiness(');
  assert.match(step, /stepNeedGames[^]*step1PlaceProblem\(\)[^]*stepReadyDates/);
  assert.match(cut('  function mountPlacePopup(){', '  /** Close keeps'), /replaceChildren\(field, back, note\)/);
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(index, /body:not\(\.pay-resume-open\) #pane2 \.place-field\{display:none\}/);
  assert.equal(core.match(/class="field wide place-field"/g).length, 3);
});

test('none of it waits for the demo flag, and the edit dialog shows no second total', () => {
  for (const [from, to] of [['  function renderStep1Total(){', '  // The floating amount covered'], ['  const step1Seen = ', '  function openPlacePopup(){'], ['  function openPlacePopup(){', '  function mountPlacePopup(){'], ['  function placesInStep1(){', '  /** Opens the pop-up when the places']]) assert.doesNotMatch(cut(from, to), /DEMO_BOOKING/, from);
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(index, /#demoEditBody :is\(#step1Sum,#stepActions1\)\{display:none\}/);
  assert.match(core, /body\.classList\.add\("pay-resume-open"\)/);
});
