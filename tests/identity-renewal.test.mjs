import { lightSource } from './helpers/light-source.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = lightSource(homeSource());
const fn = name => {
  const start = html.indexOf(`  function ${name}(`);
  assert.ok(start > 0, name);
  return html.slice(start, html.indexOf('\n  }\n', start) + 5);
};
const names = ['hasVerifiedAgreementRecord', 'demoIdentityCoveredByAgreement', 'demoIdentityRenewal', 'identityRenewalText', 'verifyForDepositLabel', 'demoIdentityDoneForOrder', 'depositVerifyHtml'];
function page(calc, {lang = 'th', documentExpired = false} = {}){
  const context = vm.createContext({
    state:{lang, calc:{retVerified:true, noContract:true, ...calc}},
    demoIdentityExpired:() => documentExpired,
    parseDate:value => /^\d{4}-\d{2}-\d{2}/.test(value) ? value : null,
    displayDate:value => String(value).slice(0, 10).split('-').reverse().join('/'),
    money:value => `฿${Number(value).toLocaleString('en-US')}`,
    esc:value => String(value),
  });
  vm.runInContext(names.map(fn).join('\n'), context);
  return code => vm.runInContext(code, context);
}
const year = {masterAgreement:{status:'expired', signedAt:'2024-12-20'}};
const block = 'depositVerifyHtml({normal:2000, renewal:demoIdentityRenewal(), offer:!demoIdentityCoveredByAgreement(), now:10000})';

test('verified over a year ago: the deposit line says so and offers the button (Thai and English)', () => {
  const th = page(year)(block);
  assert.match(th, /เคยยืนยันตัวตนแล้ว แต่เกิน 1 ปี ต้องยืนยันใหม่ \(ครั้งล่าสุด 20\/12\/2024\)/);
  assert.match(th, /data-verify-for-deposit>ยืนยันตัวตนใหม่ เพื่อลดค่าประกันเป็น ฿2,000<\/button>/);
  const en = page(year, {lang:'en'})(block);
  assert.match(en, /You verified before, but it was over a year ago, so a new check is needed \(last on 20\/12\/2024\)/);
  assert.match(en, /data-verify-for-deposit>Verify again to lower the deposit to ฿2,000<\/button>/);
});

test('no date on file, and a document that has expired since', () => {
  assert.doesNotMatch(page({masterAgreement:{status:'expired'}})(block), /ครั้งล่าสุด|undefined|null/);
  assert.match(page({masterAgreement:{status:'document_expired'}})(block), /Passport ที่เคยใช้ยืนยันตัวตนหมดอายุแล้ว ต้องยืนยันใหม่/);
  assert.match(page({masterAgreement:{status:'valid'}}, {documentExpired:true, lang:'en'})(block), /has expired, so a new check is needed/);
});

test('someone who never verified keeps the plain wording, with the button too', () => {
  const run = page({masterAgreement:{status:'none'}});
  assert.equal(run('demoIdentityRenewal()'), null);
  assert.match(run(block), /\*ไม่ยืนยันตัวตน ค่าประกันสูงขึ้น<\/p><button[^>]*data-verify-for-deposit>ยืนยันตัวตนเพื่อลดค่าประกันเป็น ฿2,000/);
  assert.equal(page({masterAgreement:{status:'expired'}, retVerified:false})('demoIdentityRenewal()'), null);
  assert.equal(page({masterAgreement:{status:'valid'}})('demoIdentityRenewal()'), null);
});

test('no button when verifying would not lower the deposit', () => {
  const run = page(year);
  assert.doesNotMatch(run('depositVerifyHtml({normal:0, renewal:null, offer:true, now:10000})'), /<button/);
  assert.doesNotMatch(run('depositVerifyHtml({normal:10000, renewal:null, offer:true, now:10000})'), /<button/);
  assert.doesNotMatch(run('depositVerifyHtml({normal:2000, renewal:null, offer:false, now:10000})'), /<button/);
});

test('after verifying again, a reload does not put the higher deposit back', () => {
  assert.equal(page({rentalCode:'AJ-20261224-R0001', demoIdentityFor:'aj-20261224-r0001'})('demoIdentityDoneForOrder()'), true);
  assert.equal(page({rentalCode:'AJ-20261224-R0002', demoIdentityFor:'AJ-20261224-R0001'})('demoIdentityDoneForOrder()'), false);
  assert.equal(page({rentalCode:'', demoIdentityFor:''})('demoIdentityDoneForOrder()'), false);
  assert.match(html, /if\(demoIdentityDoneForOrder\(\)\)\{\n\s+demoProfile\.identityUploaded = true;\n\s+state\.calc\.noContract = false;/);
});

test('both buttons open the pop-up; the pay-later page has its own pair', () => {
  assert.match(html, /targetId === "demoVerifyForDeposit" \|\| event\.target\.closest\("\[data-verify-for-deposit\]"\)\)\{ openDemoVerifyForDeposit\(\)/);
  assert.match(html, /targetId === "payResumeVerifyIdentity" \|\| event\.target\.closest\("\[data-pay-resume-verify\]"\)\)\{ openIdentityUpgradeModal\(\)/);
  assert.match(html, /attr:"data-pay-resume-verify"/);
});
