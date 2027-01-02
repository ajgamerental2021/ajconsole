import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

// 15/12/2026: AJ-20261215-R0001-JRPE. One slow allocator answer produced an
// offline code that the Bot and the Delivery App refuse, so the rental was
// never saved, never found and never emailed.
const html = homeSource();
const fn = (name, async = false) => {
  const start = html.indexOf(`  ${async ? 'async ' : ''}function ${name}(`);
  assert.ok(start >= 0, name);
  return html.slice(start, html.indexOf('\n  }', start) + 4);
};

test('the allocator is asked again, then at the Render address, and never falls back to a made-up code', async () => {
  const calls = [];
  const ctx = vm.createContext({
    DEMO_BOOKING: false, URL, setTimeout: (f) => f(), console: { warn() {} }, localStorage: { getItem: () => null },
    CONFIG: { rentalCodeApi: 'https://app.ajgamerental.com/api/public/rental-code/allocate', rentalCodeWebApp: '' },
    RENTAL_CODE_FALLBACK_HOST: 'delivery-app-backend-68pm.onrender.com',
    bookingFetch: async (url) => {
      calls.push(new URL(url).host);
      if (calls.length < 3) throw new Error('timeout');
      return { ok: true, json: async () => ({ ok: true, code: 'AJ-20261215-R0002' }) };
    },
  });
  vm.runInContext(fn('reserveRentalCode', true), ctx);
  assert.equal(await ctx.reserveRentalCode('20261215'), 'AJ-20261215-R0002');
  assert.deepEqual(calls, ['app.ajgamerental.com', 'app.ajgamerental.com', 'delivery-app-backend-68pm.onrender.com']);
  const next = fn('nextRentalCode', true);
  assert.doesNotMatch(next, /offlineCodeSuffix/);
  assert.match(next, /rental_code_unavailable/);
  assert.doesNotMatch(html, /function offlineCodeSuffix/);
});

test('a stranded offline code is dropped and step 3 reopens, with a TH/EN notice', () => {
  for (const lang of ['th', 'en']) {
    const old = 'AJ-20261215-R0001-JRPE';
    const state = { lang, calc: { rentalCode: old, rentalCodeSig: 's', demoOrderCode: old, demoOrderOpen: true, demoAgreementFor: old, demoIdentityFor: old } };
    const demoProfile = { identityUploaded: true };
    const toasts = []; const released = [];
    const ctx = vm.createContext({ state, demoProfile, saveLocal() {}, toast: (t) => toasts.push(t), releaseBookingHold: async (c) => { released.push(c); } });
    vm.runInContext(fn('isOfflineRentalCode') + fn('dropOfflineRentalCode'), ctx);
    assert.equal(ctx.isOfflineRentalCode('AJ-20261215-R0001'), false);
    assert.equal(ctx.dropOfflineRentalCode(), true);
    assert.equal(state.calc.rentalCode, '');
    assert.equal(state.calc.demoOrderOpen, false);
    assert.equal(demoProfile.identityUploaded, false, 'photos are sent again under the real code');
    assert.deepEqual(released, [old]);
    assert.match(toasts[0], lang === 'en' ? /new Rental ID/ : /รหัสการเช่าใหม่/);
    assert.equal(ctx.dropOfflineRentalCode(), false);
  }
  assert.match(html, /if\(dropOfflineRentalCode\(\)\) render\(\);/);
  assert.match(html, /dropOfflineRentalCode\(\);\n      const summary = calcSummary\(\);\n      const code = await ensureRentalCode\(summary\);/);
});
