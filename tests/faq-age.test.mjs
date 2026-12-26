import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('under-20 rental FAQ is bilingual and normalized to the first position', () => {
  assert.match(html, /const AGE_FAQ = \{/);
  assert.match(html, /อายุไม่ถึง 20 ปีบริบูรณ์ เช่าได้ไหม\?/);
  assert.match(html, /ผู้ยืนยันตัวตนต้องมีอายุ 20 ปีขึ้นไป/);
  assert.match(html, /Can I rent if I am under 20\?/);
  assert.match(html, /The person verifying their identity must be at least 20/);
  assert.match(html, /normalized\.unshift\(\{\.\.\.AGE_FAQ\}\)/);
});
