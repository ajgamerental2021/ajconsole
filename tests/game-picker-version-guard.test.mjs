import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homeSource } from './helpers/home-source.mjs';

// game_index.html is cached by in-app browsers (LINE): every change to it must
// bump CONFIG.gamePickerVersion in index.html (AGENTS.md). 27/11/2026 changed
// the picker twice without a bump (weekly audit 29/11). When this test fails
// after you edit game_index.html: bump gamePickerVersion, then put the new
// version and the new sha256 of game_index.html below.
const PICKER = {
  version: '20270102-1',
  sha256: '79284a52ce1d07a5fd29ea593e17fac90c4a66d0e4e301600a2d21ca8306e653',
};

test('game_index.html changes come with a gamePickerVersion bump', () => {
  const home = homeSource();
  const game = readFileSync(new URL('../game_index.html', import.meta.url));
  const version = home.match(/gamePickerVersion:\s*"([^"]+)"/)?.[1];
  const sha = createHash('sha256').update(game).digest('hex');
  assert.equal(sha, PICKER.sha256, 'game_index.html changed: bump gamePickerVersion in index.html and update PICKER in this test');
  assert.equal(version, PICKER.version, 'gamePickerVersion does not match the version recorded for this game_index.html');
});
