import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// game_index.html is cached by in-app browsers (LINE): every change to it must
// bump CONFIG.gamePickerVersion in index.html (AGENTS.md). 27/11/2026 changed
// the picker twice without a bump (weekly audit 29/11). When this test fails
// after you edit game_index.html: bump gamePickerVersion, then put the new
// version and the new sha256 of game_index.html below.
const PICKER = {
  version: '20261217-2',
  sha256: '7d1e77c285dddf8119222197ce4f069b3e4ae6f31270c9612047c5c712483317',
};

test('game_index.html changes come with a gamePickerVersion bump', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const game = readFileSync(new URL('../game_index.html', import.meta.url));
  const version = home.match(/gamePickerVersion:\s*"([^"]+)"/)?.[1];
  const sha = createHash('sha256').update(game).digest('hex');
  assert.equal(sha, PICKER.sha256, 'game_index.html changed: bump gamePickerVersion in index.html and update PICKER in this test');
  assert.equal(version, PICKER.version, 'gamePickerVersion does not match the version recorded for this game_index.html');
});
