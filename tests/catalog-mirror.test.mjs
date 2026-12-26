// 26/12/2026: the shop's own copy of the catalogue and its pictures.
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import test from 'node:test';
import vm from 'node:vm';
import { checkedCatalogue, mirror, picturesOf } from '../scripts/mirror-catalog.mjs';
import { homeSource } from './helpers/home-source.mjs';

const catalogue = (over = {}) => ({ consoles: [{ id: 1, name: 'PS5' }], images: { 1: 'https://pics.example/ps5.png', 2: 'data:image/png;base64,AA' },
  homeData: { promos: [{ image: 'https://pics.example/promo.jpg', url: '/x' }], carousel: { items: [{ url: 'https://pics.example/banner', urlEn: '' }] } }, socialProof: { highlights: [{ image: 'https://pics.example/event.jpg' }] }, boardGameCatalog: [{ id: 9 }], ...over });

/** Stands in for sharp: says what a picture is, and writes its width. */
const fakeSharp = (bytes) => { const chain = { metadata: async () => { if (bytes.toString() === 'broken') throw new Error('unreadable'); return { format: 'png', pages: 1 }; }, rotate: () => chain, resize: ({ width }) => { chain.width = width; return chain; }, webp: () => chain, toBuffer: async () => Buffer.from(`webp ${chain.width}`) }; return chain; };
function world(files) {
  const asked = [];
  return { asked, fetchImpl: async (url) => { const key = String(url).split('?')[0]; asked.push(key); const body = files[key]; if (body === undefined) return { ok: false, status: 404 }; const bytes = Buffer.from(typeof body === 'string' ? body : JSON.stringify(body)); return { ok: true, status: 200, arrayBuffer: async () => bytes }; } };
}

test('every picture the pages draw, at the width it needs; addresses only', () => {
  assert.deepEqual([...picturesOf(catalogue(), [{ imageUrl: 'https://pics.example/reg.png' }, {}])],
    [['https://pics.example/ps5.png', 900], ['https://pics.example/reg.png', 900], ['https://pics.example/promo.jpg', 1000], ['https://pics.example/event.jpg', 1000], ['https://pics.example/banner', 1600]]);
});

test('an empty or broken catalogue, or one with a token in it, is never copied', () => {
  assert.throws(() => checkedCatalogue('<html>')); assert.throws(() => checkedCatalogue('{"consoles":[]}'), /no consoles/);
  assert.throws(() => checkedCatalogue(JSON.stringify(catalogue({ note: `ghp_${'a'.repeat(36)}` }))), /token/);
  assert.equal(checkedCatalogue(JSON.stringify(catalogue())).boardGameCatalog, undefined);
  assert.equal(checkedCatalogue(JSON.stringify(catalogue({ featureSettings: { boardGameEnabled: true } }))).boardGameCatalog.length, 1);
});

test('copies once, retries what failed, removes what is gone, keeps the old copy on a bad answer', async () => {
  const folder = mkdtempSync(`${tmpdir()}/catalog-`); const files = { 'https://g/raw': catalogue(), 'https://d/list': { devices: [] },
    'https://pics.example/ps5.png': 'png', 'https://pics.example/promo.jpg': 'broken', 'https://pics.example/banner': `data:image/webp;base64,${Buffer.from('banner bytes here').toString('base64')}` };
  const run = () => { const w = world(files); return mirror({ folder, sharp: fakeSharp, fetchImpl: w.fetchImpl, gist: 'https://g/raw', devicesUrl: 'https://d/list', log: () => {} }).then((result) => ({ ...result, asked: w.asked })); };
  const first = await run(); assert.deepEqual([first.added, first.missed, first.changed], [2, 2, true]);
  const copy = JSON.parse(readFileSync(`${folder}/catalog.json`, 'utf8')); assert.equal(copy.images['https://pics.example/promo.jpg'], undefined);
  for (const path of Object.values(copy.images)) { assert.match(path, /^\/assets\/catalog\/[a-f0-9]{20}\.webp$/); assert.ok(existsSync(`${folder}/${path.split('/').pop()}`)); }
  const second = await run(); assert.equal(second.changed, false); assert.ok(!second.asked.includes('https://pics.example/ps5.png'), 'not fetched again'); assert.ok(second.asked.includes('https://pics.example/promo.jpg'), 'tried again');
  files['https://g/raw'] = catalogue({ images: {} }); const third = await run(); assert.equal(third.removed, 1); assert.equal(readdirSync(folder).length, 2);
  files['https://g/raw'] = 'oops'; await assert.rejects(run()); assert.equal(JSON.parse(readFileSync(`${folder}/catalog.json`, 'utf8')).data.consoles.length, 1);
});

test('the page: a copied picture from our site, the same address all visit, and the original when the copy is missing', () => {
  const source = homeSource(); const start = source.indexOf('  const SITE_COPY_IMAGES'); const block = source.slice(start, source.indexOf('  }, true);', start) + 11);
  const store = { aj_site_copy_images_v1: JSON.stringify({ 'https://a/1.png': '/assets/catalog/aa11.webp', 'https://a/x.png': 'https://evil.example/x.webp' }) }; let onError;
  const ctx = vm.createContext({ LS: { consoles: 'aj_consoles' }, localStorage: { getItem: (key) => store[key] ?? null, setItem: (key, value) => { store[key] = value; } }, document: { addEventListener: (_type, run) => { onError = run; } }, AbortSignal,
    fetch: async () => ({ ok: true, json: async () => ({ images: { 'https://a/2.png': '/assets/catalog/bb22.webp', 'https://a/3.png': '/assets/catalog/cc33.webp' }, data: { consoles: [{}] } }) }) });
  vm.runInContext(`${block};this.ownImage = ownImage; this.load = loadSiteCopy;`, ctx);
  assert.equal(ctx.ownImage('https://a/1.png'), '/assets/catalog/aa11.webp'); assert.equal(ctx.ownImage('https://a/x.png'), 'https://a/x.png', 'only our own folder'); assert.equal(ctx.ownImage(''), '');
  assert.equal(ctx.ownImage('https://a/2.png'), 'https://a/2.png');
  return ctx.load().then(() => {
    assert.equal(ctx.ownImage('https://a/2.png'), 'https://a/2.png', 'already on screen: it does not change under the customer'); assert.equal(ctx.ownImage('https://a/3.png'), '/assets/catalog/cc33.webp');
    const img = { tagName: 'IMG', src: 'x', getAttribute: () => '/assets/catalog/cc33.webp' }; onError({ target: img }); assert.equal(img.src, 'https://a/3.png'); assert.equal(ctx.ownImage('https://a/3.png'), 'https://a/3.png');
  });
});

test('the first visit draws from our copy, the Gist has the last word, and Admin saves original addresses', () => {
  const source = homeSource(); const load = source.slice(source.indexOf('  async function loadCatalogue(){'), source.indexOf('  async function gistFetch(){'));
  assert.match(load, /!HAD_SAVED_CATALOGUE && !latest/); assert.match(load, /latest = true;\s+if\(data\) applyRemoteData\(data\)/);
  const payload = source.slice(source.indexOf('  function buildPayload('), source.indexOf('\n  }\n', source.indexOf('  function buildPayload('))); assert.doesNotMatch(payload, /ownImage|siteCopy/);
});
