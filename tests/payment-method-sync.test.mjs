import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('Console Pending must acknowledge the rental before checkout navigation', () => {
  assert.match(html, /new URL\("\/api\/console-pending-submissions", CONFIG\.contractWebUrl\)/);
  assert.doesNotMatch(html, /fetch\(endpoint, \{method:"POST", mode:"no-cors"/);
  // A failed sheet write must not leave a customer paying an untracked rental.
  assert.equal((html.match(/await submitRentalToSheet\(/g) || []).length, 5);
  assert.match(html, /keepalive:true/);
  // Web rental writes are queued so an older row never lands after a newer one.
  assert.match(html, /consolePendingRental = \{code, handoff, channel:"demo-payment"\};\n      await queueConsolePendingUpsert\(\)/);
  assert.ok(html.indexOf('await queueConsolePendingUpsert().catch(error => {') < html.indexOf('const url = await ensureBeamPaymentLink(summary, code, {holdAcquired:true})'));
  assert.match(html, /return submitRentalToSheet\(calcSummary\(\), rental\.code, rental\.channel, message, data, 25000\);/);
  assert.match(html, /Rental sheet append will be retried/);
  assert.match(html, /if\(!response\.ok \|\| !result\?\.ok\) throw new Error/);
  assert.match(html, /code:"console_pending_submission_failed"/);
});

test('booking viewer reads the latest server row and never recovers an old Beam URL', () => {
  assert.match(html, /fetch\(bookingEndpoint, \{cache:"no-store"\}\)/);
  assert.doesNotMatch(html, /normalizeViewerCashPaymentBlock/);
  assert.doesNotMatch(html, /source\.match\(\/https:\\\/\\\/pay\\\.beamcheckout/);
});

test('website fees use the same basis-point ceiling formula as the Bot', () => {
  assert.match(html, /basisPoints = state\.calc\.payment === "credit" \? 350 : \(state\.calc\.payment === "ewallet" \? 295 : 0\)/);
  assert.match(html, /Math\.ceil\(\(\(Number\(amount\) \|\| 0\) \* basisPoints\) \/ 10000\)/);
  assert.match(html, /state\.lang === "en" && state\.calc\.payment === "cash"\) return Math\.min\(reservationAmount\("en"\), Number\(summary\.total\) \|\| 0\)/);
});
