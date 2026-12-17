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
const helper = createRequire(import.meta.url)('../assets/game-helper.js');

test('the committed demo is the current build (run node scripts/build-demo-game-selection.mjs)', () => {
  assert.equal(demo, buildDemoPage(live));
});

test('the demo is not indexed, says so in both languages, has no Admin and sends nothing', () => {
  assert.match(demo, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(demo, /id="demoPageBanner"[^>]*>หน้าทดลอง[\s\S]*?Demo page/);
  assert.match(demo, /getElementById\('catalog-admin-btn'\)\.hidden = true;/);
  assert.match(demo, /if \(method !== 'GET' && method !== 'HEAD' && url\.indexOf\('\/api\/game-selection\/suggest'\) < 0\) return Promise\.reject/);
  assert.match(read('robots.txt'), /^Disallow: \/demo-game-selection$/m);
});

test('production does not carry the features until --merge', () => {
  assert.doesNotMatch(live, /AJ-GAME-FEATURES:START/);
  assert.doesNotMatch(live, /ajhTool/);
  assert.match(demo, /AJ-GAME-FEATURES:START[\s\S]*ajhTool[\s\S]*AJ-GAME-FEATURES:END/);
});

test('--merge inlines the same block once, and a rebuild replaces it rather than adding another', () => {
  const block = featureBlock();
  const merged = withFeatures(live, block);
  assert.equal(merged.split('AJ-GAME-FEATURES:START').length, 2);
  assert.equal(withFeatures(merged, block), merged);
  assert.equal(buildDemoPage(merged), demo, 'a demo built after the merge is the same page');
});

test('occasions come from the players field and genre tags', () => {
  const { matches, maxPlayers, playersLabel } = helper;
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

test('packs keep only games the catalogue has, and hide a pack left with fewer than three', () => {
  const pool = [
    { id: 'a', name: 'Mario Kart World' }, { id: 'b', name: 'super smash bros  ultimate' },
    { id: 'c', name: 'Overcooked 2' }, { id: 'd', name: 'It Takes Two' },
  ];
  const packs = helper.packsFor('switch2', pool);
  const party = packs.find((p) => p.id === 's2-party');
  assert.deepEqual(party.games.map((g) => g.id), ['a', 'b', 'c'], 'names match ignoring case and spaces');
  assert.equal(packs.find((p) => p.id === 's2-solo'), undefined);
  assert.deepEqual(helper.packsFor('xbox', pool), []);
  for (const list of Object.values(helper.PACKS)) for (const pack of list) {
    assert.ok(pack.th && pack.en && pack.metaTh && pack.metaEn && pack.subTh && pack.subEn, `${pack.id} has both languages`);
    assert.ok(pack.names.length >= 3 && pack.names.length <= 5, `${pack.id} fits in one go`);
  }
});

test('every pack name is a game in the catalogue the page ships with', () => {
  const names = new Set([...read('game_index.html').matchAll(/\bname:\s*(['"])((?:\\.|(?!\1).)*)\1/g)]
    .map((m) => m[2].replace(/\\(.)/g, '$1').toLowerCase().replace(/\s+/g, ' ').trim()));
  const missing = [];
  for (const list of Object.values(helper.PACKS)) for (const pack of list) for (const name of pack.names) {
    if (!names.has(name.toLowerCase().replace(/\s+/g, ' ').trim())) missing.push(`${pack.id}: ${name}`);
  }
  assert.deepEqual(missing, []);
});

test('Ask AJ without the AI answers from the words: people, occasion, then the shop order', () => {
  const pool = [
    { id: 'solo', name: 'Zelda', genre: ['Open World'], players: '1' },
    { id: 'kart', name: 'Kart', genre: ['เกมแข่งรถ', 'เกมครอบครัว'], players: '1-4' },
    { id: 'smash', name: 'Smash', genre: ['เกมต่อสู้', 'เกมปาร์ตี้'], players: '1-8' },
    { id: 'jam', name: 'Jamboree', genre: ['Party'], players: '' },
    { id: 'it2', name: 'It Takes Two', genre: ['Cooperative'], players: '2' },
  ];
  const party = helper.localSuggest('เพื่อนมา 6 คน ปาร์ตี้ปีใหม่', pool, 'th');
  assert.deepEqual(party.picks.map((p) => p.id), ['smash', 'kart', 'jam'], 'six people: games for all six first, then known counts (take turns), then the rest');
  assert.match(party.intro, /ปาร์ตี้ 3 คนขึ้นไป/);
  assert.equal(party.picks[0].reason, 'เล่นได้ 1-8 คน · เกมต่อสู้');
  assert.deepEqual(helper.localSuggest('me and my girlfriend', pool, 'en').picks.map((p) => p.id).slice(0, 3), ['kart', 'smash', 'it2']);
  assert.ok(helper.localSuggest('ลูก 7 ขวบ', pool, 'th').picks.every((p) => p.id !== 'solo'));
  const vague = helper.localSuggest('อะไรก็ได้', pool, 'th');
  assert.equal(vague.picks.length, 4, 'always answers');
  assert.match(vague.intro, /ลองบอกเพิ่ม/);
});
