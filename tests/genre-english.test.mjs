import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/**
 * Genre tags read in English by themselves (owner 17/12/2026): the list, then
 * "เล่น N คน" counts, then the Thai words inside a tag typed in Admin. The
 * picker cards used the raw Thai tag; they go through getGenreLabel now.
 */
const page = readFileSync(new URL('../game_index.html', import.meta.url), 'utf8');
const from = page.indexOf('const GENRE_EN = {');
const to = page.indexOf('\nlet currentLang', from);
const { genreEn, getGenreLabel } = new Function(`${page.slice(from, to)}; return { genreEn, getGenreLabel };`)();

test('every Thai tag in the catalogue reads in English', () => {
  const tags = new Set();
  for (const m of page.matchAll(/genre:\s*\[([^\]]*)\]/g)) for (const t of m[1].matchAll(/'([^']+)'|"([^"]+)"/g)) tags.add(t[1] || t[2]);
  const thai = [...tags].filter((t) => /[\u0E00-\u0E7F]/.test(t));
  assert.ok(thai.length > 10);
  const left = thai.filter((t) => /[\u0E00-\u0E7F]/.test(genreEn(t)));
  assert.deepEqual(left, []);
});

test('tags not in the list', () => {
  assert.equal(genreEn('เกมสยองขวัญ'), 'Horror');
  assert.equal(genreEn(' เกมสยองขวัญ  '), 'Horror', 'spaces from Admin');
  assert.equal(genreEn('เกมแอคชั่นผจญภัย'), 'Action Adventure');
  assert.equal(genreEn('เกมมวยปล้ำ'), 'Wrestling');
  assert.equal(genreEn('เล่น 1-6 คน'), '1–6 Players');
  assert.equal(genreEn('เล่น 4 คนขึ้นไป'), '4+ Players');
  assert.equal(genreEn('เกม Roguelike'), 'Roguelike');
  assert.equal(genreEn('Open World'), 'Open World');
  assert.equal(getGenreLabel(['เกมสยองขวัญ'], 'th'), 'เกมสยองขวัญ', 'Thai stays Thai');
  assert.equal(getGenreLabel(['เกมสยองขวัญ'], 'en'), 'Horror');
});

test('the picker cards show the label, not the raw tag', () => {
  assert.doesNotMatch(page, /\$\{escHtml\(g\.genre\[0\]\)\}/);
});
