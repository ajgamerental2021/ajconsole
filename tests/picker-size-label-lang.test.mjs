import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/** The picker's image-size button follows the language switch (17/12/2026: "ขนาดรูป: เล็ก" stayed Thai in English). */
const page = readFileSync(new URL('../game_index.html', import.meta.url), 'utf8');

test('switching language redraws the image-size label and its aria-label', () => {
  const toggle = page.slice(page.indexOf('function toggleLang() {'), page.indexOf('function toggleLang() {') + 400);
  assert.match(toggle, /applyLang\(\);\n[^\n]*\n  if \(typeof applyPickSize === 'function'\) applyPickSize\(\);/);
  assert.match(page, /btn\.setAttribute\('aria-label', isEn \? 'Game image size' : 'ขนาดรูปเกม'\);/);
});
