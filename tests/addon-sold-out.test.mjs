import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// An add-on whose queue is full for the chosen dates (24/12/2026): extra
// controllers on Switch 1/2 and PS5/PS5 Pro, and any other tracked add-on.
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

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
