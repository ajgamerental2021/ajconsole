import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

// Extra controllers counted per model, set in Admin (27/12/2026).
const html = homeSource();
const between = (from, to) => { const start = html.indexOf(from); assert.ok(start > 0, from); return html.slice(start, html.indexOf(to, start)); };

test('the booking page reads the number of the chosen model', () => {
  const ctx = { SPEC: { PS5: 11, PS5P: 18, SW1: 4, SW2: 12 } };
  vm.createContext(ctx);
  vm.runInContext(between('function accessoryPool(', '// When a full add-on is free again') + '\nthis.f = accessoryPool;', ctx);
  const stock = { ps: 0, joy: 0, ps5: 2, ps5pro: 0, sw1: 1, sw2: 3, ringfit: 1 };
  assert.deepEqual([11, 18].map((id) => ctx.f({ pool: 'ps' }, id, stock)), ['ps5', 'ps5pro']);
  assert.deepEqual([4, '12'].map((id) => ctx.f({ pool: 'joy' }, id, stock)), ['sw1', 'sw2']);
  assert.equal(ctx.f({ pool: 'ringfit' }, 4, stock), 'ringfit', 'other add-ons as before');
  assert.equal(ctx.f({ pool: 'ps' }, 11, { ps: 1 }), 'ps', 'an older server still answers');
  assert.equal(ctx.f({ pool: 'ps' }, 11, null), 'ps', 'nothing read yet');
  assert.match(html, /Number\(stock\[accessoryPool\(rule, c\.id, stock\)\]\) >= rule\.quantity/);
});

const admin = (lang, set, extra = {}) => {
  const fields = {};
  const ctx = {
    state: { lang, adminTab: 'addons' }, esc: (value) => String(value), accessoryStockState: { key: 'old' }, renders: 0, calls: [],
    byId: (id) => fields[id] || null, renderAdmin: () => { ctx.renders += 1; }, JSON, Number, String, Object, Array, Error,
    adminGrowthFetch: async (path, options) => { ctx.calls.push([path, options]); if (ctx.fail) throw new Error('x'); return { set: true, models: ctx.adminControllers.models.map((m) => ({ ...m, total: JSON.parse(options.body).totals[m.id] })) }; },
    adminControllers: { loaded: true, error: false, saving: false, set, typed: null, status: '', models: [
      { id: 'ps5', name: 'PS5', total: set ? 3 : null, today: 1, peak: 2 }, { id: 'ps5pro', name: 'PS5 Pro', total: set ? 1 : null, today: 0, peak: 0 },
      { id: 'sw2', name: 'Nintendo Switch 2', total: set ? 4 : null, today: 0, peak: 2 }, { id: 'sw1', name: 'Nintendo Switch 1', total: set ? 2 : null, today: 0, peak: 0 }] }, ...extra,
  };
  vm.createContext(ctx);
  vm.runInContext(between('async function loadAdminControllers(){', 'function adminAddonsHtml(){') + '\nthis.html = adminControllersHtml; this.save = saveAdminControllers;', ctx);
  return { ctx, fields };
};

test('Admin shows the four models, and what is used while nothing is set', () => {
  for (const lang of ['th', 'en']) {
    const text = admin(lang, false).ctx.html();
    for (const name of ['PS5', 'PS5 Pro', 'Nintendo Switch 2', 'Nintendo Switch 1']) assert.ok(text.includes(`>${name}</label>`), name);
    assert.match(text, lang === 'en' ? /Not set yet/ : /ยังไม่ได้กำหนด/);
    if (lang === 'en') assert.doesNotMatch(text, /[\u0E01-\u0E3A\u0E40-\u0E59]/);
  }
  assert.doesNotMatch(admin('th', true).ctx.html(), /ยังไม่ได้กำหนด/);
  assert.match(admin('th', true).ctx.html(), /id="controllers-ps5" value="3"/);
});

test('saving sends all four numbers; a bad or failed one keeps what was typed', async () => {
  const { ctx, fields } = admin('th', false);
  for (const [id, value] of [['ps5', '5'], ['ps5pro', ''], ['sw2', '6'], ['sw1', '0']]) fields[`controllers-${id}`] = { value };
  fields.controllersStatus = { textContent: '' }; fields.saveControllers = { disabled: false };
  await ctx.save();
  assert.equal(ctx.calls.length, 0); assert.match(fields.controllersStatus.textContent, /PS5 Pro/);
  assert.match(ctx.html(), /id="controllers-ps5" value="5"/);
  fields['controllers-ps5pro'].value = '1'; ctx.fail = true;
  await ctx.save();
  assert.match(ctx.adminControllers.status, /ไม่สำเร็จ/); assert.match(ctx.html(), /id="controllers-sw2" value="6"/);
  ctx.fail = false; await ctx.save();
  assert.deepEqual(JSON.parse(ctx.calls.at(-1)[1].body), { totals: { ps5: 5, ps5pro: 1, sw2: 6, sw1: 0 } });
  assert.match(ctx.adminControllers.status, /บันทึกแล้ว/); assert.match(ctx.html(), /id="controllers-sw1" value="0"/);
  assert.equal(ctx.accessoryStockState.key, '', 'the booking page asks again');
});
