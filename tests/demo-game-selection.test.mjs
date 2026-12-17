import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { buildDemoPage, featureBlock, withFeatures } from '../scripts/build-demo-game-selection.mjs';

/**
 * ajgamerental.com/demo-game-selection (17/12/2026): the game picker plus the
 * features under test, generated from game_index.html so it never drifts, and
 * kept away from the live catalogue and real bookings.
 */
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const demo = read('demo-game-selection.html');
const live = read('game_index.html');
const occasions = createRequire(import.meta.url)('../assets/game-occasions.js');

test('the committed demo is the current build (run node scripts/build-demo-game-selection.mjs)', () => {
  assert.equal(demo, buildDemoPage(live));
});

test('the demo is not indexed, says so in both languages, has no Admin and sends nothing', () => {
  assert.match(demo, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(demo, /id="demoPageBanner"[^>]*>หน้าทดลอง[\s\S]*?Demo page/);
  assert.match(demo, /getElementById\('catalog-admin-btn'\)\.hidden = true;/);
  assert.match(demo, /if \(method !== 'GET' && method !== 'HEAD'\) return Promise\.reject/);
  assert.match(read('robots.txt'), /^Disallow: \/demo-game-selection$/m);
});

test('production does not carry the features until --merge', () => {
  assert.doesNotMatch(live, /AJ-GAME-FEATURES:START/);
  assert.doesNotMatch(live, /ajSetOccasion/);
  assert.match(demo, /AJ-GAME-FEATURES:START[\s\S]*ajSetOccasion[\s\S]*AJ-GAME-FEATURES:END/);
});

test('--merge inlines the same block once, and a rebuild replaces it rather than adding another', () => {
  const block = featureBlock();
  const merged = withFeatures(live, block);
  assert.equal(merged.split('AJ-GAME-FEATURES:START').length, 2);
  assert.equal(withFeatures(merged, block), merged);
  assert.equal(buildDemoPage(merged), demo, 'a demo built after the merge is the same page');
});

test('occasions come from the players field and genre tags', () => {
  const { matches, maxPlayers, playersLabel } = occasions;
  const kart = { players: '1-4', genre: ['เกมแข่งรถ', 'เล่น 2-4 คน', 'เกมครอบครัว'] };
  const smash = { players: '', genre: ['เกมต่อสู้', 'เล่น 2-8 คน', 'เกมปาร์ตี้'] };
  const re = { players: '1', genre: ['Horror', 'Survival Horror'] };
  const jamboree = { genre: ['Party'] };
  assert.equal(maxPlayers(kart), 4);
  assert.equal(maxPlayers(smash), 8);
  assert.equal(maxPlayers({ genre: ['Action'] }), 0);
  assert.equal(playersLabel(kart), '1-4');
  assert.equal(playersLabel(smash), '2-8');
  assert.equal(playersLabel(jamboree), '');
  assert.ok(matches('party', kart) && matches('party', smash) && matches('party', jamboree));
  assert.ok(!matches('party', re));
  assert.ok(matches('family', kart));
  assert.ok(!matches('family', re), 'no horror for kids');
  assert.ok(matches('solo', re) && matches('horror', re));
  assert.ok(!matches('solo', jamboree));
  assert.ok(matches('racing', kart) && matches('fighting', smash));
  assert.ok(matches('', re), 'no occasion shows everything');
});
