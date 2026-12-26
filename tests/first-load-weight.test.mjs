// 09/12/2026: the homepage's first load. Customers read only the catalogue
// file from the Gist, not the Gist API (which carries every banner as base64);
// list pictures load when scrolled to; unused font weights are not fetched.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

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
  for (const marker of ['<img src="${esc(ownImage(item.image))}" alt="" loading="lazy" decoding="async">',
    'class="demo-item-thumb" src="${esc(ownImage(image))}" alt="${esc(cName(item))}" loading="lazy"',
    'class="demo-item-thumb" src="${esc(ownImage(image))}" alt="${esc(r.deviceName)}" loading="lazy"',
    'class="summary-device-thumb" src="${esc(ownImage(img))}" alt="${esc(cName(c))}" loading="lazy"']) {
    assert.ok(html.includes(marker), marker);
  }
});

test('no font weight the page never uses', () => {
  assert.ok(!html.includes('Sarabun:wght@300'));
  assert.doesNotMatch(html, /font-weight:\s*300/);
});

test('the Admin window\'s code and its passkey library load only when Admin is opened', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const core = readFileSync(new URL('../assets/home/core.js', import.meta.url), 'utf8');
  assert.doesNotMatch(page, /home\/admin\.js|simplewebauthn|admin-passkey/);
  assert.match(core, /function loadAdminTools\(\)/); assert.doesNotMatch(core, /function adminPricingHtml\(/);
  assert.match(page, /rel="stylesheet" media="print" onload=/);
});

test('core.js never uses an Admin function as a value: before Admin is opened there is none', () => {
  const core = readFileSync(new URL('../assets/home/core.js', import.meta.url), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const admin = readFileSync(new URL('../assets/home/admin.js', import.meta.url), 'utf8');
  const own = [...admin.matchAll(/^  (?:async )?function (\w+)\(/gm)].map((found) => found[1]).filter((name) => !['openAdmin', 'renderAdmin'].includes(name));
  assert.ok(own.length > 100);
  assert.deepEqual([...core.matchAll(new RegExp(`(?<![.\\w"'\`-])(${own.join('|')})\\b(?!\\s*\\()`, 'g'))].map((found) => found[1]), []);
  assert.deepEqual(own.filter((name) => new RegExp(`^  (?:async )?function ${name}\\(`, 'm').test(core)), [], 'declared once');
});
