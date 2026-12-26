// 06/12/2026: an ID card or passport that has expired ends a still-valid
// agreement. The Bot answers "document_expired"; the page must not count the
// agreement and must say why, in Thai and English.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const source = homeSource();
function fn(name) {
  const marker = `  function ${name}(`;
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `${name} exists`);
  return source.slice(start, source.indexOf('\n  }', start) + 4);
}

test('document_expired is not an agreement that covers the renter', () => {
  const context = { state: { calc: { masterAgreement: { status: 'document_expired' } } } };
  vm.runInNewContext(`${fn('hasVerifiedAgreementRecord')}; this.covered = hasVerifiedAgreementRecord();`, context);
  assert.equal(context.covered, false);
});

test('the renter is told the document expired, in both languages', () => {
  const strings = (status) => {
    const context = { state: { calc: { masterAgreement: { status } } }, tr: (key) => key };
    vm.runInNewContext(`${fn('agreementNotCoveredText')}; this.text = agreementNotCoveredText();`, context);
    return context.text;
  };
  assert.equal(strings('document_expired'), 'identityDocumentExpired');
  assert.equal(strings('expired'), 'masterAgreementExpired');
  assert.match(source, /identityDocumentExpired:"บัตรประชาชนหรือ Passport ที่ใช้ยืนยันตัวตนไว้หมดอายุแล้ว กรุณาส่งรูปบัตรใหม่/);
  assert.match(source, /identityDocumentExpired:"The ID card or passport you verified with has expired\. Please send photos of your new document/);
  assert.match(source, /\["expired","document_expired"\]\.includes\(state\.calc\.masterAgreement\?\.status\)\) toast\(agreementNotCoveredText\(\)\)/);
});

test('the shop\'s document date is used, and a missing one is asked for once', () => {
  const run = (calc, profile = {}, extra = {}) => {
    const context = { state: { lang: 'th', calc }, demoProfile: { identityExpiry: '', identityType: '', ...profile }, payResume: { active: false },
      hasVerifiedAgreementRecord: () => ['valid', 'legacy_verified'].includes(calc.masterAgreement?.status), ...extra };
    vm.runInNewContext(`${fn('adoptAgreementDocument')}; ${fn('coveredExpiryNeeded')};
      adoptAgreementDocument(state.calc.masterAgreement); this.needed = coveredExpiryNeeded();`, context);
    return context;
  };
  const adopted = run({ retVerified: true, masterAgreement: { status: 'valid', documentExpiry: '2027-03-01', documentType: 'passport' } });
  assert.equal(adopted.demoProfile.identityExpiry, '2027-03-01');
  assert.equal(adopted.demoProfile.identityType, 'passport');
  assert.equal(adopted.needed, false);
  const typed = run({ retVerified: true, masterAgreement: { status: 'valid', documentExpiry: '2027-03-01' } }, { identityExpiry: '2028-01-01' });
  assert.equal(typed.demoProfile.identityExpiry, '2028-01-01', 'a date already on the page is kept');
  assert.equal(run({ retVerified: true, masterAgreement: { status: 'valid', documentExpiryMissing: true } }).needed, true);
  assert.equal(run({ retVerified: true, noContract: true, masterAgreement: { status: 'valid', documentExpiryMissing: true } }).needed, false, 'not when renting without verification');
  assert.equal(run({ retVerified: false, masterAgreement: { status: 'valid', documentExpiryMissing: true } }).needed, false);
});

test('the date field sits in the covered block, is required, and the Bot\'s refusal is handled', () => {
  assert.match(source, /\$\{demoIdentityCoveredByAgreement\(\) \? `<div class="demo-contract-status">\$\{esc\(demoAgreementCoverText\(\)\)\}<\/div>` : ""\}\n      \$\{coveredExpiryFieldHtml\(\)\}/);
  assert.match(fn('demoStep2Problems'), /if\(coveredExpiryNeeded\(\)\) need\("demoCoveredExpiry", \/\^\\d\{4\}-\\d\{2\}-\\d\{2\}\$\/\.test/);
  assert.match(source, /demoIdentityExpiry:"identityExpiry",demoCoveredExpiry:"identityExpiry"/);
  assert.equal((source.match(/if\(error\?\.code === "identity_document_expired"\)\{ applyDocumentExpiredRefusal\(error\); return; \}/g) || []).length, 2, 'both the LINE and the payment path');
  assert.match(source, /throw Object\.assign\(new Error\(code\), \{code, documentExpiry:String\(failure\.documentExpiry \|\| ""\)\}\);/);
  const context = { state: { calc: { masterAgreement: { status: 'valid', id: 'AJ-1' }, masterAgreementAccepted: true, step: 4 } }, demoProfile: { identityExpiry: '' },
    saveLocal() {}, render() {}, shown: [], tr: (key) => key, showDemoProgressProblem(message, step) { context.shown.push([message, step]); } };
  vm.runInNewContext(`${fn('applyDocumentExpiredRefusal')}; applyDocumentExpiredRefusal({documentExpiry:'2026-11-30'});`, context);
  assert.equal(context.state.calc.masterAgreement.status, 'document_expired');
  assert.equal(context.state.calc.masterAgreementAccepted, false);
  assert.equal(context.demoProfile.identityExpiry, '2026-11-30');
  assert.deepEqual(context.shown, [['identityDocumentExpired', 2]]);
  for (const text of ['coveredExpiryHint:"ร้านยังไม่มีวันหมดอายุของบัตรที่ใช้ยืนยันตัวตนไว้', 'coveredExpiryHint:"AJ does not have the expiry date of the document you verified with.']) assert.ok(source.includes(text), text);
});
