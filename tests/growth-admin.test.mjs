// 10/12/2026: zone delivery prices, referral and gift cards in the website Admin; all off until turned on.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';
const html = homeSource();

test('the Admin has the tab, loading and saving through the Bot\'s admin routes', () => {
  assert.match(html, /"settings","sync","addons","growth"\]\.map/);
  for (const path of ['/api/admin/delivery-zones', '/api/admin/growth-programs', '/api/admin/gift-cards']) assert.ok(html.includes(path), path);
  assert.match(html, /id="zoneEnabled"/);
  assert.match(html, /id="refEnabled"/);
  assert.match(html, /id="giftEnabled"/);
});

test('customers see nothing until it is on; a ?ref= link is kept 60 days', () => {
  assert.match(html, /let growthPrograms = \{referral:\{enabled:false\}, giftCards:\{enabled:false\}\};/);
  assert.match(html, /const ref = growthPrograms\.referral\?\.enabled \? storedReferral\(\) : "";/);
  assert.match(html, /if\(growthPrograms\.giftCards\?\.enabled\)\{/);
  assert.match(html, /Date\.now\(\) - Number\(saved\.at\) < 60 \* 86400000/);
});

test('the booking carries the codes only when on; prices on the page are not changed', () => {
  assert.match(html, /referralCode: growthPrograms\.referral\?\.enabled \? storedReferral\(\) : "",/);
  assert.match(html, /giftCardCode: growthPrograms\.giftCards\?\.enabled && giftCheck\.status === "valid" \? giftCheck\.code : "",/);
  const summary = html.slice(html.indexOf('function growthSummaryHtml(){'), html.indexOf('async function checkGiftCodeFromSummary'));
  assert.doesNotMatch(summary, /summary\.total|grandTotal/, 'no price change on the website');
});
