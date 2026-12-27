import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// An add-on whose queue is full for the chosen dates (24/12/2026): extra
// controllers on Switch 1/2 and PS5/PS5 Pro, and any other tracked add-on.
const html = homeSource();

test('the full tag reads "คิวเต็ม" / "Fully booked"', () => {
  assert.match(html, /addOnFull:"คิวเต็ม"/);
  assert.match(html, /addOnFull:"Fully booked"/);
});

test('only a checked, empty pool is greyed and tagged (not "checking" or "choose dates", not one already chosen)', () => {
  assert.match(html, /const full = unavailable && !!stock && !selected;/);
  assert.match(html, /\$\{full \? " sold-out" : ""\}"\$\{full \? ` aria-disabled="true"` : ""\}/);
  assert.match(html, /\$\{full \? `<span class="sold-out-tag">\$\{esc\(tr\("addOnFull"\)\)\}<\/span>` : ""\}<\/label>/);
});

test('grey row, red tag on the right, from the theme colours', () => {
  assert.match(html, /\.option-row\.sold-out\{background:var\(--surface2\);border-color:var\(--border\);cursor:not-allowed\}/);
  assert.match(html, /\.option-row \.sold-out-tag\{margin-left:auto;[^}]*color:var\(--danger\)/);
});

import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';
test('the date it is free again, in Thai and English', () => {
  const src = html.slice(html.indexOf('function soldOutNextHtml'), html.indexOf('function renderBundleCard'));
  const run = (lang, nextFree, rule) => {
    const T = {
      th: { addOnFreeFrom: html.match(/addOnFreeFrom:"([^"]+)"/)[1], addOnNoFreeDate: html.match(/addOnNoFreeDate:"([^"]+)"/)[1] },
      en: { addOnFreeFrom: [...html.matchAll(/addOnFreeFrom:"([^"]+)"/g)][1][1], addOnNoFreeDate: [...html.matchAll(/addOnNoFreeDate:"([^"]+)"/g)][1][1] },
    };
    const ctx = { tr: (k) => T[lang][k], esc: (s) => String(s), displayDate: (d) => d.split('-').reverse().join('/'), String, Math, Date, Object };
    vm.createContext(ctx);
    vm.runInContext(src + '\nthis.f = soldOutNextHtml;', ctx);
    return ctx.f(nextFree, rule, '2026-12-24|2026-12-27|AJ-1|h');
  };
  assert.equal(run('th', { joy: { 1: '2026-12-28' } }, { pool: 'joy', quantity: 1 }),
    '<div class="sold-out-next">ว่างอีกครั้งเมื่อเริ่มเช่าตั้งแต่ 28/12/2026</div>');
  assert.equal(run('en', { joy: { 1: '2026-12-28' } }, { pool: 'joy', quantity: 1 }),
    '<div class="sold-out-next">Free again for rentals starting 28/12/2026</div>');
  assert.equal(run('th', { ps: { 2: '' } }, { pool: 'ps', quantity: 2 }), '<div class="sold-out-next">ยังไม่มีคิวว่างใน 90 วันข้างหน้า</div>');
  assert.equal(run('en', {}, { pool: 'joy', quantity: 1 }), '', 'nothing when the server did not say');
  assert.match(html, /nextFree:body\.nextFree \|\| \{\}/);
  assert.match(html, /\$\{full \? soldOutNextHtml\(nextFree, \{\.\.\.rule, pool:accessoryPool\(rule, c\.id, stock\)\}, key\) : ""\}/);
});
