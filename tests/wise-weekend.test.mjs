import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();
const fn = (name) => {
  const start = html.indexOf(`function ${name}(`);
  assert.ok(start > 0, name);
  let depth = 0;
  for (let i = html.indexOf('{', start); i < html.length; i++) {
    if (html[i] === '{') depth++;
    if (html[i] === '}' && --depth === 0) return html.slice(start, i + 1);
  }
  throw new Error(name);
};
const block = (from, to) => html.slice(html.indexOf(from), html.indexOf(to));

function load() {
  const context = { Intl, Date, state: { lang: 'en' }, tr: (key) => key };
  vm.runInNewContext(`${block('  const THAI_FINANCIAL_HOLIDAYS', '  function wisePaymentAvailability(')}
    ${fn('bangkokNow')}\n${fn('wisePaymentAvailability')}\n${fn('wiseAvailabilityNoteText')}
    this.at = wisePaymentAvailability; this.note = wiseAvailabilityNoteText; this.normalize = normalizeWisePolicy;`, context);
  return context;
}

test('Wise can be chosen on weekends and Thai bank holidays by default', () => {
  const site = load();
  assert.equal(site.at(new Date('2026-12-12T10:00:00+07:00')).available, true, 'Saturday');
  assert.equal(site.at(new Date('2026-12-31T10:00:00+07:00')).available, true, 'bank holiday');
  assert.match(site.note(site.normalize(null), 'en'), /accepted every day, including weekends/);
});

test('the Admin can close weekends or holidays again', () => {
  const site = load();
  const closed = site.normalize({ weekends: false, holidays: false });
  assert.equal(site.at(new Date('2026-12-12T10:00:00+07:00'), closed).reason, 'weekend');
  assert.equal(site.at(new Date('2026-12-31T10:00:00+07:00'), closed).reason, 'holiday');
  assert.equal(site.at(new Date('2026-12-14T10:00:00+07:00'), closed).available, true, 'a Monday stays open');
  assert.equal(site.note(closed, 'en'), 'wiseAvailabilityNote');
  assert.equal(site.at(new Date('2026-12-12T10:00:00+07:00'), site.normalize({ weekends: false })).reason, 'weekend');
  assert.equal(site.at(new Date('2026-12-31T10:00:00+07:00'), site.normalize({ weekends: false })).available, true);
});

test('the setting is read from the Bot and saved from Admin Settings', () => {
  assert.match(html, /\/api\/site-content\/wise-payment/);
  assert.match(html, /\/api\/admin\/site-content\/wise-payment/);
  assert.match(fn('adminSettingsHtml'), /adminWisePaymentHtml\(\)/);
  assert.match(html, /targetId === "saveWisePayment"/);
  assert.match(html, /void loadWisePaymentPolicy\(\);/);
  assert.match(fn('wiseOptionHtml'), /wiseAvailabilityNoteText\(\)/);
});

test('the FAQ payment list says Wise works every day while it is open', () => {
  assert.match(fn('paymentMethodsFaqHtml'), /every day, including weekends/);
});

test('Admin cannot save the Wise switch before the current value has loaded', () => {
  const card = fn('adminWisePaymentHtml');
  assert.match(card, /if\(!wisePolicyLoaded\) void loadWisePaymentPolicy\(\)/);
  assert.match(card, /id="saveWisePayment" \$\{waiting \? "disabled" : ""\}/);
  assert.match(fn('saveWisePaymentFromAdmin'), /if\(!wisePolicyLoaded\)\{[^}]*return; \}/);
  assert.match(fn('loadWisePaymentPolicy'), /wisePolicyLoaded = true;/);
});
