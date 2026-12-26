// A Thai mobile number means a Thai ID card (R0005, 17/12/2026): a Thai renter
// on the English page sent a passport. The page now starts on Thai ID for a
// Thai mobile, asks "Are you Thai?" before a passport, and will not go on with
// a passport the renter has not confirmed.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

/** One named function's source, braces matched. */
function fn(name) {
  const start = html.indexOf(`function ${name}(`);
  assert.ok(start >= 0, `${name} exists`);
  let depth = 0;
  for (let i = html.indexOf('{', start); i < html.length; i++) {
    if (html[i] === '{') depth++;
    else if (html[i] === '}' && --depth === 0) return html.slice(start, i + 1);
  }
  throw new Error(`unclosed ${name}`);
}

function load(profile, lang = 'en') {
  const state = { lang, calc: {} };
  const make = new Function('demoProfile', 'state', `${fn('thaiPhoneText')}${fn('demoIdentityType')}${fn('demoThaiMobile')}${fn('demoThaiPassportUnconfirmed')}
    return { demoIdentityType, demoThaiMobile, demoThaiPassportUnconfirmed };`);
  return { ...make(profile, state), state };
}

test('Thai mobiles in every usual spelling; foreign and landline numbers are not', () => {
  const { demoThaiMobile } = load({});
  for (const phone of ['0818790704', '081-879-0704', '+66 81 879 0704', '66818790704', '0612345678', '0912345678', '+66918790704'])
    assert.equal(demoThaiMobile(phone), true, phone);
  for (const phone of ['', '021234567', '+447911123456', '+12025550123', '447911123456', '0718790704'])
    assert.equal(demoThaiMobile(phone), false, phone);
});

test('the English page starts on Thai ID for a Thai mobile, passport otherwise; a choice made stays', () => {
  assert.equal(load({ phone: '0818790704', identityType: '' }, 'en').demoIdentityType(), 'thai_id');
  assert.equal(load({ phone: '+447911123456', identityType: '' }, 'en').demoIdentityType(), 'passport');
  assert.equal(load({ phone: '', identityType: '' }, 'en').demoIdentityType(), 'passport');
  assert.equal(load({ phone: '+447911123456', identityType: '' }, 'th').demoIdentityType(), 'thai_id');
  assert.equal(load({ phone: '0818790704', identityType: 'passport', identityForeignConfirmed: true }, 'en').demoIdentityType(), 'passport');
});

test('a passport with a Thai mobile needs the renter to say they are not Thai', () => {
  assert.equal(load({ phone: '0818790704', identityType: 'passport' }).demoThaiPassportUnconfirmed(), true);
  assert.equal(load({ phone: '0818790704', identityType: 'passport', identityForeignConfirmed: true }).demoThaiPassportUnconfirmed(), false);
  assert.equal(load({ phone: '+447911123456', identityType: 'passport' }).demoThaiPassportUnconfirmed(), false);
  assert.equal(load({ phone: '0818790704', identityType: 'thai_id' }).demoThaiPassportUnconfirmed(), false);
});

test('step 3 refuses it, the radio asks first, and the booking records the answer', () => {
  assert.match(fn('demoStep3Problems'), /need\("demoIdentityTypeGroup", !demoThaiPassportUnconfirmed\(\)/);
  assert.match(html, /id="demoIdentityTypeGroup" role="radiogroup"/);
  assert.match(html, /event\.target\.value === "passport" && demoThaiMobile\(\) && !demoProfile\.identityForeignConfirmed\)\{\s*document\.querySelectorAll\('input\[name="demoIdentityType"\]\[value="thai_id"\]'\)\.forEach\(input => \{ input\.checked = true; \}\);\s*openThaiPassportPrompt\(\);\s*return;/);
  for (const name of ['confirmDemoOrder', 'submitVerifyNow'])
    assert.match(fn(name), /if\(problems\.some\(problem => problem\.id === "demoIdentityTypeGroup"\)\) openThaiPassportPrompt\(\);/, name);
  assert.match(html, /identityForeignConfirmed: UNIFIED_FLOW_DEMO && !state\.calc\.noContract && demoIdentityType\(\) === "passport" && demoThaiMobile\(\) && !!demoProfile\.identityForeignConfirmed/);
  assert.match(html, /"addressFromProfile","identityForeignConfirmed"\]/, 'the answer survives a reload');
});

test('the dialog in a real browser: "Thai" switches page and document in one tap; "not Thai" keeps the passport', async (t) => {
  let chromium;
  try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { t.skip('playwright not installed'); return; }
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 760 } });
    const css = html.match(/\.thai-passport-prompt\{[\s\S]*?\.thai-passport-card \.btn\{[^}]*\}/)[0];
    await page.setContent(`<style>${css}</style><body></body>`);
    const setup = `
      var byId = (id) => document.getElementById(id);
      var events = [], renders = 0, verifyForDepositActive = false;
      var trackAnalytics = (name, data) => events.push(name + ':' + data.value);
      var thaiIdValid = (v) => /^\\d{13}$/.test(v);
      var saveDemoProfile = () => {}; var render = () => { renders++; }; var renderVerifyNowModal = () => {};
      var state = { lang: 'en', calc: {} };
      var demoProfile = { phone: '0818790704', identityType: '', identityNumber: 'AB1234567', identityExpiry: '2030-01-01',
        identityDraftId: 'd1', identityDraftLast4: '4567', idDocument: {}, selfieWithId: {}, identityForeignConfirmed: false };
      ${fn('openThaiPassportPrompt')}${fn('answerThaiPassportPrompt')}
      window.t = { open: openThaiPassportPrompt, get: () => ({ state, demoProfile, events, renders }) };`;
    await page.addScriptTag({ content: setup });
    await page.evaluate(() => window.t.open());
    const dialog = page.locator('#thaiPassportPrompt[role="dialog"]');
    await assert.doesNotReject(dialog.waitFor());
    assert.match(await dialog.innerText(), /คุณเป็นคนไทยใช่ไหม/);
    assert.match(await dialog.innerText(), /Are you Thai\?/);
    const box = await page.locator('.thai-passport-card').boundingBox();
    assert.ok(box.width <= 375 && box.x >= 0, 'fits a phone');
    await page.evaluate(() => window.t.open());
    assert.equal(await page.locator('#thaiPassportPrompt').count(), 1, 'never two at once');

    await page.click('[data-thai-passport="thai"]');
    let after = await page.evaluate(() => window.t.get());
    assert.equal(await page.locator('#thaiPassportPrompt').count(), 0);
    assert.equal(after.state.lang, 'th');
    assert.equal(after.demoProfile.identityType, 'thai_id');
    assert.equal(after.demoProfile.identityNumber, '', 'the passport number is dropped');
    assert.equal(after.demoProfile.idDocument, null, 'the passport photos are dropped');
    assert.equal(after.renders, 1);
    assert.deepEqual(after.events, ['thai_passport_prompt:shown', 'thai_passport_prompt:thai', 'language_changed:th']);

    await page.evaluate(() => { window.t.get().state.lang = 'en'; window.t.open(); });
    await page.click('[data-thai-passport="foreign"]');
    after = await page.evaluate(() => window.t.get());
    assert.equal(after.state.lang, 'en', 'a foreigner keeps the English page');
    assert.equal(after.demoProfile.identityType, 'passport');
    assert.equal(after.demoProfile.identityForeignConfirmed, true);
  } finally { await browser.close(); }
});
