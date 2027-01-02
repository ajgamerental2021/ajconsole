import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

function extract(name){
  const found = html.search(new RegExp(`\\n  (async )?function ${name}\\(`));
  const start = found + 1;
  assert.ok(found > 0, name);
  const end = html.indexOf('\n  }\n', start);
  return html.slice(start, end + 4);
}

function problemFor(error, lang = 'th', type = 'thai_id', separate = false){
  const context = { state:{ lang }, demoIdentityType:() => type, demoReturnSeparate:() => separate, placesInStep1:() => false };
  vm.runInNewContext(`${extract('demoAgreementProblem')}; this.run = demoAgreementProblem;`, context);
  return context.run(error);
}
const refused = (fields, message = 'agreement_incomplete') => Object.assign(new Error(message), { fields });

test('each refused field sends the renter to the step that holds it, in Thai and English', () => {
  assert.deepEqual({ ...problemFor(refused(['idNumber'])) }, { step:3, field:'demoIdentityNumber', forgetDraft:true, message:'กรุณากรอกเลขบัตรประชาชนอีกครั้ง เลขที่บันทึกไว้หมดเวลาในระบบแล้ว' });
  assert.match(problemFor(refused(['idNumber']), 'en', 'passport').message, /^Please enter your passport number again/);
  assert.equal(problemFor(refused(['phone'])).field, 'demoCustomerPhone');
  assert.equal(problemFor(refused(['address', 'pickupLocation', 'returnLocation'])).field, 'demoMaps');
  assert.equal(problemFor(refused(['returnLocation']), 'th', 'thai_id', true).field, 'demoReturnMaps');
  assert.equal(problemFor(refused(['deviceId'])).step, 1);
  assert.equal(problemFor(refused(['refundAccountNumber'])).step, 2);
  assert.equal(problemFor(refused(['wiseEmail']), 'en').message, 'Please check the refund account details.');
  assert.equal(problemFor(refused(['signatureDataUrl'])).message, 'กรุณาเซ็นลายเซ็นในกรอบอีกครั้ง');
  assert.equal(problemFor(refused(['idExpiry'], 'id_expires_before_return')).field, 'demoIdentityExpiry');
  assert.equal(problemFor(new Error('booking_context_not_found'), 'en').message, 'The booking session timed out. Please press confirm again.');
  // Anything else no longer blames the refund account and signature.
  assert.doesNotMatch(problemFor(new Error('HTTP 502')).message, /บัญชีรับเงินคืนและลายเซ็น/);
  assert.doesNotMatch(html, /ตรวจบัญชีรับเงินคืนและลายเซ็น แล้วลองใหม่/);
});

test('the ID number held by the Bot is checked before the agreement is sent', () => {
  const order = extract('openDemoOrder');
  assert.ok(order.indexOf('ensureIdentityDraftAlive()') < order.indexOf('ensureRentalCode(summary)'));
  assert.match(order, /showDemoAgreementProblem\(agreementSaved\.reason\)/);
  const alive = extract('ensureIdentityDraftAlive');
  assert.match(alive, /await saveIdentityDraft\(\)/);
  assert.match(alive, /\/api\/identity-drafts\/\$\{encodeURIComponent\(demoProfile\.identityDraftId\)\}/);
  // Only a draft the Bot says it no longer has is forgotten.
  assert.match(alive, /if\(response\.status !== 404\) return true;/);
  assert.match(alive, /forgetIdentityDraft\(\);\n    return false;/);
  // Signing again for a changed rental at payment gets the same guidance.
  assert.match(html, /await submitDemoAgreement\(handoff\.contextToken\);\n        \}catch\(error\)\{\n          hideDemoBusy\(\);\n          showDemoAgreementProblem\(error\);/);
});

test('a +66 number is sent as 0…, a number from abroad as typed', () => {
  const context = {};
  vm.runInNewContext(`${extract('thaiPhoneText')}; this.run = thaiPhoneText;`, context);
  assert.equal(context.run('+66635399435'), '0635399435');
  assert.equal(context.run('+66 81 234 5678'), '0812345678');
  assert.equal(context.run('66812345678'), '0812345678');
  assert.equal(context.run('081-234-5678'), '081-234-5678');
  assert.equal(context.run('+33 7 88 33 58 14'), '+33 7 88 33 58 14');
});

test('legal name accepts only the alphabet selected by the page language', () => {
  const context = {state:{lang:'th'}};
  vm.runInNewContext(`${extract('demoLegalNameValid')}; this.run = demoLegalNameValid;`, context);
  assert.equal(context.run('ปริวัฒน์ ภิรมย์บูรณ์', 'th'), true);
  assert.equal(context.run('Thanawat Boon', 'en'), true);
  assert.equal(context.run('Thanawat Boon', 'th'), false);
  assert.equal(context.run('ธวัชชัย Boon', 'th'), false);
  assert.equal(context.run('ธวัชชัย', 'en'), false);
  assert.equal(context.run('Thanawat2 Boon', 'en'), false);
  assert.match(extract('demoStep2Problems'), /demoLegalNameValid\(demoProfile\.fullName\)/);
  assert.match(extract('demoStep2Problems'), /tr\("legalNameScriptError"\)/);
  assert.match(html, /legalNameScriptError:"Enter your legal name using English letters only\."/);
  assert.match(html, /legalNameScriptError:"กรุณากรอกชื่อ-นามสกุลด้วยตัวอักษรไทยเท่านั้น"/);
  assert.match(html, /pattern="\$\{en \? "\[A-Za-z \]\+" : "\[ก-ฺเ-๎ \]\+"\}"/);
  const accountContext = {};
  vm.runInNewContext(`${extract('demoAccountNameValid')}; this.run = demoAccountNameValid;`, accountContext);
  assert.equal(accountContext.run("Anne-Marie O'Neil"), true);
  assert.match(extract('demoRefundProblems'), /demoAccountNameValid\(accountName\)/);
  assert.match(extract('demoRefundReady'), /demoAccountNameValid\(demoProfile\.refundAccountName\)/);
});

test('Console Pending gets the live delivery fee once it is quoted', () => {
  const order = extract('openDemoOrder');
  assert.match(order, /consolePendingRental = \{code, handoff, channel:"unified-flow-demo"\};\n      void queueConsolePendingUpsert\(\)\.catch/);
  // The Bot requires its issued quote before it will create a booking context.
  assert.ok(order.indexOf('await ensureDemoDeliveryQuote()') < order.indexOf('await prepareContractHandoff(code, "web")'));
  assert.ok(order.indexOf('await prepareContractHandoff(code, "web")') < order.indexOf('Promise.allSettled'));
  assert.match(extract('fetchDemoDeliveryQuote'), /void recordDemoDeliveryQuote\(result\.quote\);\s+void queueConsolePendingUpsert\(\)\.catch/);
  const queue = extract('queueConsolePendingUpsert');
  assert.match(queue, /const fresh = bookingStructured\(rental\.code\) \|\| \{\};/);
  assert.match(queue, /consolePendingWrites = consolePendingWrites\n      \.catch\(\(\) => \{\}\)\n      \.then\(write\)/);
});

test('"Verify now" reuses step 2 refund details and asks only for identity photos, consent and signature', () => {
  const body = extract('verifyNowBodyHtml');
  assert.match(body, /demoIdentityUploadGridHtml\("verifyNow"\)/);
  assert.match(body, /id="verifyNowAgreementHost"/);
  // The step-3 card itself is lent to the pop-up and handed back when it closes.
  assert.match(extract('openVerifyNowModal'), /lendAgreementCard\(\);/);
  assert.match(extract('lendAgreementCard'), /host\.appendChild\(card\);/);
  assert.match(extract('closeModal'), /returnAgreementCard\(\);/);
  assert.match(extract('showModal'), /returnAgreementCard\(\);/);
  // Nothing missing is sent: the same checks as step 3, plus both photos.
  assert.match(extract('verifyNowProblems'), /demoStep3Problems\(\)\.filter\(problem => problem\.id !== "demoIdDocument"\)/);
  // A confirmed rental is verified through the signed upgrade API (no LINE
  // connection or in-memory context needed); the agreement-then-photos path
  // stays for a rental this device has no view token for.
  const submit = extract('submitVerifyNow');
  assert.ok(submit.indexOf('await identityUpgradeTokenForOrder()') < submit.indexOf('await submitIdentityUpgrade(upgradeToken)'));
  assert.match(submit, /await submitVerifyNowByContext\(\);/);
  const byContext = extract('submitVerifyNowByContext');
  assert.ok(byContext.indexOf('await submitDemoAgreement(token)') < byContext.indexOf('await uploadDemoIdentity(token,'));
  // The refund block now lives in step 2 and offers Wise on English bookings.
  assert.match(html, /class="demo-step2-refund" id="demoRefundSection"/);
  assert.doesNotMatch(extract('renderDemoAgreementCard'), /demoRefundSectionHtml/);
  const refund = extract('demoRefundSectionHtml');
  assert.match(refund, /I do not have a Thai bank account and would like to receive the security deposit refund through Wise/);
  for (const key of ['wiseFullName', 'wiseCountry', 'wiseCurrency', 'wiseBankName', 'wiseAccountNumber', 'wiseSwift', 'wiseEmail']) assert.match(refund, new RegExp(`wiseField\\("${key}"`));
});

test('a VIP rate is the list price plus its own discount row, and the booking carries the VIP deposit and delivery quote', () => {
  assert.match(html, /costs\.push\(\{label: en \? `\$\{cName\(c\)\} rental` : `ค่าเช่า \$\{cName\(c\)\}`, value: money\(s\.regularRental\)\}\);/);
  assert.match(html, /if\(s\.vipRentalDisc\) costs\.push\(\{label: en \? "VIP rental rate discount" : "ส่วนลดราคาเช่า VIP"/);
  assert.match(html, /"ยอดค่าเช่า": Math\.max\(0, Number\(summary\.regularRental\|\|0\)/);
  assert.match(html, /vip: s\.vip \? \{id:s\.vip\.id, name:s\.vip\.name, rentalDiscount:s\.vipRentalDisc, depositDiscount:s\.vipDepositApplied, deposit:s\.vipDeposit, noIdentityDeposit:s\.vipNoIdentityDeposit, standardDeposit:s\.standardVipDeposit\} : null,/);
  assert.match(html, /deliveryQuote: demoDelivery\.status === "ready" && demoDelivery\.quote \? \{subtotal:/);
  assert.match(html, /vipDeposit:terms\.vipDepositApplied \? deposit : 0,/);
});

test('an interrupted agreement is sent again by itself; a refused one is not', async () => {
  const run = async (answers) => {
    let calls = 0;
    const context = { setTimeout: fn => fn(), console: { warn() {} }, TypeError,
      sendDemoAgreement: async () => { const error = answers[calls++]; if (error) throw error; } };
    vm.runInNewContext(`${extract('agreementSendInterrupted')};${extract('submitDemoAgreement')}; this.run = submitDemoAgreement;`, context);
    const failed = await context.run('ctx').then(() => null, error => error);
    return { calls, failed };
  };
  const late = Object.assign(new Error('aborted'), { name: 'AbortError' });
  const down = Object.assign(new Error('agreement_save_failed'), { status: 503 });
  assert.deepEqual(await run([late, down, null]), { calls: 3, failed: null });
  assert.equal((await run([down, down, down, null])).calls, 3);
  assert.equal((await run([refused(['phone'])])).calls, 1);
});

test('when the shop cannot be reached the renter gets a Send again button and is told nothing is lost', () => {
  for (const lang of ['th', 'en']) {
    const problem = problemFor(new Error('HTTP 502'), lang);
    assert.equal(problem.retry, true);
    assert.match(problem.message, lang === 'th' ? /ข้อมูลและลายเซ็นของคุณยังอยู่ครบ/ : /details and signature are still here/);
  }
  assert.match(html, /retryConfirm: !!problem\.retry/);
});
