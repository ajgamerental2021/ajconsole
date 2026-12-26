import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('without identity verification a PS5 bundle starts at ฿15,000 unless this VIP has a personal rule', () => {
  assert.match(html, /regularNoIdentityDeposit = bundleName \? Math\.max\(terms\.regular\.deposit, pricingPolicy\?\.bundleNoIdentityDeposit \|\| 15000\)/);
  assert.match(html, /finalDeposit = state\.calc\.noContract \? \(vipNoIdentityDeposit \|\| regularNoIdentityDeposit\) : deposit/);
});

test('the no-identity badge shows the bundle deposit too', () => {
  assert.match(html, /depositBadge\(demoDepositChoices\(\)\.noId, "danger"\)/);
});

test('PS5 + Logitech G29 is quoted for a car, and a bundle change re-quotes', () => {
  const fn = html.slice(html.indexOf('function deliveryNeedsCar()'), html.indexOf('async function fetchDemoDeliveryQuote()'));
  assert.match(fn, /bundle\?\.th, bundle\?\.en/);
  assert.match(fn, /\/G29\|Logitech\/i\.test\(name\)/);
  assert.match(html, /hasLargeItem: deliveryNeedsCar\(\),/);
  assert.match(html, /state\.calc\.consoleId, state\.calc\.bundleId \|\| "", state\.calc\.extras/);
  assert.match(html, /id:"g29", th:"เช่าพร้อม Logitech G29", en:"With Logitech G29"/);
  assert.match(fn, /bundleFor\(consoleItem, state.calc.bundleId\)/);
});

test('every page that explains the no-identity deposit names the PS5 bundle figure (TH/EN)', () => {
  assert.match(html, /Bundle PS5 \/ PS5 Pro → ฿15,000/);
  assert.match(html, /PS5 and PS5 Pro bundles → ฿15,000/);
});

test('booking and quick quote use the fixed PS5 Pro Bundle price for all three partners', () => {
  const quote = readFileSync(new URL('../quote/index.html', import.meta.url), 'utf8');
  assert.match(html, /return \{\.\.\.b, rate:650, weekly:4000, deposit:5000, monthly:12800\}/);
  assert.match(quote, /Object\.assign\(\{\}, b, \{ rate: 650, weekly: 4000, deposit: 5000, monthly: 12800 \}\)/);
  for (const page of [html, quote]) {
    for (const partner of ['PS VR2', 'PS Portal', 'Logitech G29']) assert.ok(page.includes(partner));
  }
});
