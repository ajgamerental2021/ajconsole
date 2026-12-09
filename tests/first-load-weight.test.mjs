// 09/12/2026: the homepage's first load. Customers read only the catalogue
// file from the Gist, not the Gist API (which carries every banner as base64);
// list pictures load when scrolled to; unused font weights are not fetched.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('customers fetch the catalogue file directly; the admin keeps the API', () => {
  const start = html.indexOf('async function gistFetch(){');
  const body = html.slice(start, html.indexOf('\n  }\n', start));
  const raw = body.indexOf('if(!token && id === CONFIG.defaultGistId){');
  const api = body.indexOf('fetch(`https://api.github.com/gists/${id}');
  assert.ok(raw > 0 && api > raw, 'the raw file is tried before the API, only without a token');
  assert.match(body, /fetch\(`\$\{CONFIG\.defaultGistRawUrl\}\?t=\$\{Date\.now\(\)\}`, \{cache:"no-store"\}\)/);
  assert.match(html, /defaultGistRawUrl: "https:\/\/gist\.githubusercontent\.com\/[^"]+\/raw\/aj_rental_data\.json"/);
});

test('list pictures wait until they are scrolled to', () => {
  for (const marker of ['<img src="${esc(item.image)}" alt="" loading="lazy" decoding="async">',
    'class="demo-item-thumb" src="${esc(image)}" alt="${esc(cName(item))}" loading="lazy"',
    'class="demo-item-thumb" src="${esc(image)}" alt="${esc(r.deviceName)}" loading="lazy"',
    'class="summary-device-thumb" src="${esc(img)}" alt="${esc(cName(c))}" loading="lazy"']) {
    assert.ok(html.includes(marker), marker);
  }
});

test('no font weight the page never uses', () => {
  assert.ok(!html.includes('Sarabun:wght@300'));
  assert.doesNotMatch(html, /font-weight:\s*300/);
});
