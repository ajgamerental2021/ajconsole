import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const source = homeSource();
function fn(name, async = false) {
  const marker = `  ${async ? 'async ' : ''}function ${name}(`;
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `${name} exists`);
  return source.slice(start, source.indexOf('\n  }', start) + 4);
}

test('the payment step keeps the confirmed Rental ID in both languages', () => {
  for (const lang of ['th', 'en']) {
    const state = {lang, calc: {demoOrderOpen:true, demoOrderCode:'AJ-20261006-R0060', rentalCode:'AJ-20261006-R0060', rentalCodeSig:'same', demoAgreementFor:'AJ-20261006-R0060', demoIdentityFor:'AJ-20261006-R0060'}};
    const ctx = vm.createContext({state, rentalSignature:()=> 'same', saveLocal(){}, confirmedRentalChanges:()=>null, activeSpecial:()=>false});
    vm.runInContext(fn('reconcileConfirmedIdentitySignature') + fn('confirmedRentalCodeForPayment'), ctx);
    assert.equal(ctx.confirmedRentalCodeForPayment({}), 'AJ-20261006-R0060');
    state.calc.rentalCode = 'AJ-20261006-R0070';
    state.calc.rentalCodeSig = 'same';
    assert.throws(()=>ctx.confirmedRentalCodeForPayment({}), /rental_details_changed/);
    state.calc.rentalCode = 'AJ-20261006-R0060';
    state.calc.rentalCodeSig = 'changed';
    assert.throws(()=>ctx.confirmedRentalCodeForPayment({}), /rental_details_changed/);
  }
  const checkout = source.slice(source.indexOf('  async function launchDemoBeamPayment(){'), source.indexOf('  // The pay-later email:'));
  assert.match(checkout, /const code = confirmedRentalCodeForPayment\(summary\)/);
  assert.doesNotMatch(checkout, /await ensureRentalCode\(summary\)/);
  // A mismatch opens the popup that can fix it, not a passing message.
  assert.match(checkout, /showRentalChangedPopup\(\(\) => launchDemoBeamPayment\(\)\)/);
  assert.doesNotMatch(checkout, /This rental changed after confirmation/);
});

test('an older preview request cannot replace an identity or agreement Rental ID', async () => {
  let finish, allocations = 0;
  const state = {calc:{rentalCode:'AJ-20261006-R0060', rentalCodeSig:'old', demoOrderOpen:false, demoOrderCode:'', demoIdentityFor:''}};
  const ctx = vm.createContext({state, calcSummary:()=>({}), rentalSignature:()=> 'new',
    nextRentalCode:()=>{allocations++; return new Promise(resolve=>{finish=resolve;});},
    saveLocal(){}, renderSummary(){}, SESSION_RENTAL_CODES:new Set(), localStorage:{getItem:()=>null}});
  vm.runInContext('let rentalCodeRequest=null;'+fn('identityChoiceOnly')+fn('allocateRentalCodeForDraft', true),ctx);
  const request = ctx.allocateRentalCodeForDraft();
  state.calc.demoIdentityFor = 'AJ-20261006-R0060';
  finish('AJ-20261006-R0070');
  await assert.rejects(request, /rental_details_changed/);
  assert.equal(state.calc.rentalCode,'AJ-20261006-R0060');
  await assert.rejects(ctx.allocateRentalCodeForDraft(), /rental_details_changed/);
  assert.equal(allocations,1);
});

test('switching identity choice on the confirmed order keeps its Rental ID, but another rental change is rejected', () => {
  for (const lang of ['th', 'en']) {
    const code = 'AJ-20261009-R0063';
    const state = {lang, calc:{consoleId:'N2', start:'2026-10-09', end:'2026-10-12', noContract:true,
      rentalCode:code, demoOrderCode:code, demoOrderOpen:true, rentalCodeSig:''}};
    const ctx = vm.createContext({state, demoProfile:{identitySkipped:true}, demoDelivery:{},
      calcSummary:()=>({}), consoleHasGameCatalog:()=>false, activeSpecial:()=>false,
      syncDemoNoContractAcceptance(){}, saveLocal(){}, render(){},
      pricingPolicy:{}, byId:()=>null, confirmedRentalChanges:()=>null});
    Object.assign(state.calc, {bundleId:'', extras:[], boardgames:[], games:[], ret:false, reviewGoogle:false, reviewFacebook:false});
    vm.runInContext(fn('rentalSignature') + fn('reconcileConfirmedIdentitySignature')
      + fn('setDemoNoContract') + fn('openDemoVerifyForDeposit')
      + fn('confirmedRentalCodeForPayment'), ctx);
    state.calc.rentalCodeSig = ctx.rentalSignature();
    ctx.setDemoNoContract(false);
    assert.equal(ctx.confirmedRentalCodeForPayment({}), code);
    state.calc.start = '2026-10-10';
    assert.throws(() => ctx.confirmedRentalCodeForPayment({}), /rental_details_changed/);
  }
});

test('a saved checkout from the older site recovers only the identity-choice mismatch', async () => {
  const code = 'AJ-20261009-R0063';
  const state = {calc:{consoleId:'N2', start:'2026-10-09', end:'2026-10-12', noContract:true,
    bundleId:'', extras:[], boardgames:[], games:[], ret:false, reviewGoogle:false, reviewFacebook:false,
    rentalCode:code, demoOrderCode:code, demoOrderOpen:true, rentalCodeSig:''}};
  let saves = 0;
  const ctx = vm.createContext({state, calcSummary:()=>({}), consoleHasGameCatalog:()=>false, activeSpecial:()=>false,
    saveLocal(){saves++;}, confirmedRentalChanges:()=>null});
  vm.runInContext('let rentalCodeRequest=null;' + fn('rentalSignature')
    + fn('reconcileConfirmedIdentitySignature') + fn('ensureRentalCode', true)
    + fn('allocateRentalCodeForDraft', true) + fn('confirmedRentalCodeForPayment'), ctx);
  state.calc.rentalCodeSig = ctx.rentalSignature();
  state.calc.noContract = false; // stored by the previous version without updating rentalCodeSig
  assert.equal(await ctx.ensureRentalCode({}), code);
  assert.equal(ctx.confirmedRentalCodeForPayment({}), code);
  assert.equal(state.calc.rentalCodeSig, ctx.rentalSignature());
  assert.equal(saves, 1);
  state.calc.end = '2026-10-13';
  assert.throws(() => ctx.confirmedRentalCodeForPayment({}), /rental_details_changed/);
});

// 05/12/2026 (AJ-20261205-R0044): the photos failed, the agreement was filed
// under the ID, the renter chose Verify later as the page said, and was told
// the rental "was confirmed with different details" with no way on.
test('Verify later after a failed photo upload keeps the Rental ID; a real change offers a new ID, never a dead end (TH/EN)', async () => {
  const code = 'AJ-20261205-R0044';
  const sig = (nocon) => ['N2', '2026-12-06', '2026-12-09', '', '', '', '', 'later', nocon ? 'nocon' : '', '', '', ''].join('|');
  let allocations = 0;
  const state = {calc:{rentalCode:code, rentalCodeSig:sig(false), demoOrderOpen:false, demoOrderCode:'', demoIdentityFor:'', demoAgreementFor:code}};
  let current = sig(true);
  const ctx = vm.createContext({state, calcSummary:()=>({}), rentalSignature:()=>current, activeSpecial:()=>false,
    nextRentalCode:async()=>{allocations++; return 'AJ-20261205-R0099';},
    saveLocal(){}, renderSummary(){}, SESSION_RENTAL_CODES:new Set(), localStorage:{getItem:()=>null}});
  vm.runInContext('let rentalCodeRequest=null;'+fn('identityChoiceOnly')+fn('allocateRentalCodeForDraft', true),ctx);
  assert.equal(await ctx.allocateRentalCodeForDraft(), code, 'same Rental ID after Verify later');
  assert.equal(state.calc.rentalCodeSig, sig(true));
  assert.equal(allocations, 0);
  // A different console is a real change: still refused, the popup then offers a new ID.
  current = sig(true).replace('N2', 'PS5');
  await assert.rejects(ctx.allocateRentalCodeForDraft(), /rental_details_changed/);
  const popup = fn('showRentalChangedPopup');
  assert.match(popup, /const unconfirmed = !state\.calc\.confirmedRental && !state\.calc\.demoOrderOpen;/);
  assert.match(popup, /data-rental-changed-restart/);
  assert.match(popup, /Continue with a new Rental ID/);
  assert.match(popup, /ดำเนินการต่อด้วยรหัสใหม่/);
  assert.match(popup, /Message AJ on WhatsApp/);
  assert.match(popup, /ทักร้านทาง WhatsApp/);
  assert.match(source, /if\(event\.target\.closest\("\[data-rental-changed-restart\]"\)\)\{ await restartRentalWithNewCode\(\); return; \}/);
  const restart = fn('restartRentalWithNewCode', true);
  for (const field of ['rentalCode', 'rentalCodeSig', 'demoOrderCode', 'demoAgreementFor', 'demoIdentityFor']) {
    assert.match(restart, new RegExp(`state\\.calc\\.${field} = "";`), field);
  }
});

test('every identity upload failure says why and what to do, in Thai and English', () => {
  const ctx = vm.createContext({state:{lang:'en'}, tr:(key) => key});
  vm.runInContext(fn('identityUploadProblemText') + ';this.text = identityUploadProblemText;', ctx);
  const cases = {
    identity_images_invalid: /could not read one of the photos/,
    identity_storage_unavailable: /photo storage did not answer/,
    identity_upload_limit: /reached its photo limit/,
    booking_context_not_found: /lost its connection/,
    identity_upload_timeout: /connection dropped/,
  };
  for (const [code, pattern] of Object.entries(cases)) {
    ctx.state.lang = 'en';
    const en = ctx.text(new Error(code));
    assert.match(en, pattern, code);
    assert.match(en, new RegExp(`\\[${code}\\]$`), `${code}: the code for AJ`);
    ctx.state.lang = 'th';
    const th = ctx.text(new Error(code));
    assert.match(th, /[\u0E00-\u0E7F]/, `${code}: Thai`);
    assert.doesNotMatch(th, /[A-Za-z]{6,} [A-Za-z]{4,}/, `${code}: no English sentence in Thai`);
  }
  ctx.state.lang = 'en';
  assert.equal(ctx.text(new Error('identity_image_decode_failed')), 'identityPhotoDecode');
});
