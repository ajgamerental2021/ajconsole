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
  version: '20261217-3',
  sha256: 'e099c44c77f7080b8edc87168117c4da873a0946b905a01785316327f8a5a4e4',
};

test('game_index.html changes come with a gamePickerVersion bump', () => {
  const home = homeSource();
  const game = readFileSync(new URL('../game_index.html', import.meta.url));
  const version = home.match(/gamePickerVersion:\s*"([^"]+)"/)?.[1];
  const sha = createHash('sha256').update(game).digest('hex');
  assert.equal(sha, PICKER.sha256, 'game_index.html changed: bump gamePickerVersion in index.html and update PICKER in this test');
  assert.equal(version, PICKER.version, 'gamePickerVersion does not match the version recorded for this game_index.html');
});
