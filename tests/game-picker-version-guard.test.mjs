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
  version: '20261217-1',
  sha256: 'f655c5a6d267b756a7fad642696fc2c65c54cc6f5d586cf85a4bc367b93678cc',
};

test('game_index.html changes come with a gamePickerVersion bump', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const game = readFileSync(new URL('../game_index.html', import.meta.url));
  const version = home.match(/gamePickerVersion:\s*"([^"]+)"/)?.[1];
  const sha = createHash('sha256').update(game).digest('hex');
  assert.equal(sha, PICKER.sha256, 'game_index.html changed: bump gamePickerVersion in index.html and update PICKER in this test');
  assert.equal(version, PICKER.version, 'gamePickerVersion does not match the version recorded for this game_index.html');
});
