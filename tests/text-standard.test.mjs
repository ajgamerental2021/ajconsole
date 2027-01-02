import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// 02/01/2027, owner: full words and airy lines on every page a customer reads
// (AGENTS.md "มาตรฐานข้อความที่ลูกค้าเห็น / Customer text standard").
const root = new URL('../', import.meta.url);
const models = (folder) => readdirSync(new URL(folder, root), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `${folder}${d.name}/index.html`);
const pages = ['index.html', 'game_index.html', 'quote/index.html', 'special/index.html', 'trip/index.html', 'my-rental/index.html', 'payment-request/index.html',
  'payment-success.html', 'payment-failed.html', 'line-bind/index.html', 'ajgameid/index.html', 'ajgameid/switch/index.html', 'ajboardgame/index.html', 'ajboardgame.html',
  'rent/index.html', 'en/rent/index.html', ...models('rent/'), ...models('en/rent/')];
// Admin window only: staff lists may stay short.
const ADMIN = /game-row-url|hero-admin-index/;

test('every customer page carries the text standard and cuts no words off', () => {
  assert.ok(pages.length > 40);
  for (const page of pages) {
    const html = readFileSync(new URL(page, root), 'utf8');
    assert.match(html, /AJ text standard/, page);
    for (const line of html.split('\n')) if (/text-overflow: ?ellipsis|line-clamp: ?\d/.test(line)) assert.match(line, ADMIN, `${page}: ${line.trim().slice(0, 140)}`);
  }
});
