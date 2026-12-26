// 19/12/2026: a PromptPay QR in place of the typed Thai account for the deposit
// refund, off until the owner turns it on in Admin (or ?refundqr=1 for a test).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('off by default: the switch comes from the Bot, the test link only for this tab', () => {
  assert.match(html, /let bookingFeatures = \{refundQrAtBooking:false\};/);
  assert.match(html, /bookingFetch\(`\$\{CONFIG\.apiBase\}\/api\/booking-features`/);
  assert.match(html, /get\("refundqr"\) === "1"/);
  assert.match(html, /sessionStorage\.setItem\(REFUND_QR_TEST_KEY, "1"\)/);
  assert.match(html, /loadBookingFeatures\(\)\.catch\(\(\) => \{\}\);/);
});

test('offered for a Thai account only: never with Wise, never when the account comes later', () => {
  assert.match(html, /return UNIFIED_FLOW_DEMO && \(bookingFeatures\.refundQrAtBooking === true \|\| refundQrTestMode\) && !demoUsesWise\(\);/);
  assert.match(html, /return demoRefundQrOffered\(\) && !demoProfile\.refundDeferred && demoProfile\.refundMethod === "qr";/);
});

test('a booking without a QR sends exactly what it sent before', () => {
  assert.match(html, /function demoRefundQrFields\(\)\{\n    if\(!demoUsesRefundQr\(\)\) return \{\};/);
  assert.match(html, /\.\.\.\(UNIFIED_FLOW_DEMO \? demoRefundQrFields\(\) : \{\}\),/);
  assert.match(html, /refundAccountName: String\(demoProfile\.refundAccountName \|\| ""\)\.trim\(\),\n        \.\.\.demoRefundQrFields\(\)\n      \}\)/);
  // With the switch off the section is the one it always was.
  assert.match(html, /: `<div class="demo-profile-grid" data-refund-thai>\$\{demoRefundThaiFieldsHtml\(en\)\}<\/div>`\}/);
});

test('the QR must be read by the Delivery App before it counts; the name is optional but checked', () => {
  assert.match(html, /const REFUND_QR_REF = \/\^q\\d\{1,15\}\\\.\[A-Za-z0-9_-\]\{32\}\$\/;/);
  assert.match(html, /return REFUND_QR_REF\.test\(demoAgreement\.qr\.ref\) && \(!name \|\| demoAccountNameValid\(name\)\);/);
  assert.match(html, /if\(demoUsesRefundQr\(\)\) return demoRefundQrReady\(\);/);
  assert.match(html, /bookingFetch\(`\$\{CONFIG\.apiBase\}\/api\/booking\/refund-qr`/);
  for (const code of ['no_qr', 'not_payment_qr', 'image', 'size', 'too_many_uploads']) assert.match(html, new RegExp(`${code}: en \\?`));
});

test('the picture stays in page memory: the LINE draft carries the reference, not the image', () => {
  assert.match(html, /qr:\{ref:String\(demoAgreement\.qr\?\.ref \|\| ""\),promptpayId:/);
});

test('Admin has the switch, saved to the Bot', () => {
  assert.match(html, /id="refundQrEnabled"/);
  assert.match(html, /adminGrowthFetch\("\/api\/admin\/booking-features", \{method:"PUT"/);
});
