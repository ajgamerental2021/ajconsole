import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { homeSource } from './helpers/home-source.mjs';

const source = homeSource();

test('all booking-detail guide stages remain on step 2', () => {
  assert.match(
    source,
    /if\(\["games","bg","ret","contractChoice","contractLink","payment","maps","next2"\]\.includes\(stage\)\) return 2;/,
  );
  assert.match(source, /if\(\["next3","share"\]\.includes\(stage\)\) return 3;/);
});

test('step 2 advances through payment before review', () => {
  const stepTwo = source.match(/if\(step === 2\)\{([\s\S]*?)\n    \}\n    if\(step === 3\)/)?.[1] || '';
  assert.match(stepTwo, /return "payment"/);
  assert.match(stepTwo, /return "next2"/);
  assert.doesNotMatch(stepTwo, /guideStageForStep\(3\)/);
});

test('preparation timing is shown after game selection in both languages, not above the calculator (owner, 02/01/2027)', () => {
  assert.doesNotMatch(source, /prep-time-brief|preparationBrief/);
  assert.match(source, /<details class="prep-time-detail" data-i18n-html="preparationDetail"><\/details>/);
  assert.match(source, /กรณีต้องดาวน์โหลดหรือติดตั้งเกมเพิ่มเติม: ประมาณ 2–3 ชั่วโมง/);
  assert.match(source, /If additional games need to be downloaded or installed: approximately 2–3 hours/);
  assert.match(source, /state\.calc\.rentalTermsVersion !== RENTAL_TERMS_VERSION/);
  assert.match(source, /let RENTAL_TERMS_VERSION = "2026-10-09-2"/);
  assert.match(source, /fetch\(`\$\{CONFIG\.apiBase\}\/api\/rental-terms/);
});

test('booking details hide duplicate returning banner and keep the verified agreement status', () => {
  const optionRows = source.match(/patchHTML\(byId\("optionRows"\), `([\s\S]*?)`\);\n  }/)?.[1] || '';
  assert.ok(optionRows.length > 100, 'option rows template found');
  assert.doesNotMatch(optionRows, /returningVerifiedHtml/);
  assert.match(optionRows, /agreementActionHtml/);
});

test('Thai cash-on-delivery wording distinguishes the section title from the payment choice', () => {
  assert.match(source, /ชำระปลายทาง <span class="nowrap">\(โอนจองคิว \$\{money\(reservation\)\}\)<\/span>/);
  assert.match(source, /Pay \$\{money\(reservation\)\} by Credit Card, <span class="nowrap">E-Wallet<\/span> or Thai QR scan/);
  assert.match(source, /โอนจองคิว \$\{money\(reservationAmount\("th"\)\)\} และชำระยอดที่เหลือปลายทาง/);
});

test('board-game bundle is hidden by default and configurable from Admin', () => {
  assert.match(source, /boardGameEnabled: false/);
  assert.match(source, /if\(!state\.boardGameEnabled\) return "";/);
  assert.match(source, /id="setBoardGame"/);
  assert.match(source, /boardGameEnabled: state\.boardGameEnabled/);
});

test('disabled share actions explain how to recover without affecting cooldown locks', () => {
  assert.match(source, /!canSend && !shareLocked/);
  assert.match(source, /กรุณาตรวจสอบวันที่เช่าและรายละเอียดอื่นอีกครั้ง/);
  assert.match(source, /If the buttons remain unavailable, contact AJ in the chat/);
});

test('Next buttons return the customer to the step tabs at the top', () => {
  assert.match(source, /goCalcStep\(stepGo\.dataset\.stepGo, \{scrollTabs:true\}\)/);
  assert.match(source, /byId\("calcTabs"\)\?\.scrollIntoView\(\{behavior:"smooth", block:"start"\}\)/);
});
