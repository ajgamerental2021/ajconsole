// 06/12/2026: an ID card or passport that has expired ends a still-valid
// agreement. The Bot answers "document_expired"; the page must not count the
// agreement and must say why, in Thai and English.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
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
