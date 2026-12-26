// 09/12/2026: structured data for Google and per-model pages, TH and EN.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { MODELS, hub, page, sitemap } from '../scripts/build-rent-pages.mjs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();
const ldOf = (text) => [...text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));

test('the homepage says who the shop is, with real details only', () => {
  const [business] = ldOf(html);
  assert.equal(business['@type'], 'LocalBusiness');
  assert.equal(business.telephone, '+66816244715');
  assert.ok(html.includes('tel:+66816244715'), 'the phone is the one shown on the page');
  assert.ok(business.sameAs.includes('https://www.facebook.com/ajgamerental'));
});

test('each model has a Thai and an English page, built and current', () => {
  for (const model of MODELS) {
    for (const [lang, path] of [['th', `rent/${model.slug}/index.html`], ['en', `en/rent/${model.slug}/index.html`]]) {
      const file = new URL(`../${path}`, import.meta.url);
      assert.ok(existsSync(file), path);
      assert.equal(readFileSync(file, 'utf8'), page(model, lang), `${path} is stale: run node scripts/build-rent-pages.mjs`);
    }
  }
});

test('a model page: title, canonical, hreflang both ways, Product + FAQ, book link that preselects the device', () => {
  const th = page(MODELS.find((m) => m.slug === 'ps5-pro'), 'th');
  const en = page(MODELS.find((m) => m.slug === 'ps5-pro'), 'en');
  assert.match(th, /<title>เช่า PS5 Pro กรุงเทพ ส่งถึงบ้าน \| AJ Game Rental<\/title>/);
  assert.match(en, /<title>Rent PS5 Pro in Bangkok \| AJ Game Rental<\/title>/);
  assert.match(th, /hreflang="en" href="https:\/\/ajgamerental\.com\/en\/rent\/ps5-pro\/"/);
  assert.match(en, /hreflang="th" href="https:\/\/ajgamerental\.com\/rent\/ps5-pro\/"/);
  assert.deepEqual(ldOf(th).flat().map((x) => x['@type']), ['Product', 'FAQPage', 'BreadcrumbList']);
  assert.ok(th.includes('href="https://ajgamerental.com/?console=ps5-pro"') && en.includes('?console=ps5-pro&lang=en'));
  assert.doesNotMatch(en.replace(/<nav>[\s\S]*?<\/nav>/, ''), /[ก-ฺเ-๛]/, 'the English page has no Thai outside the language switch');
  assert.doesNotMatch(JSON.stringify(ldOf(th)), /"price"|offers/, 'no price written into the page; it is read live');
});

test('every model slug is one the booking page understands', () => {
  const slugs = html.match(/const CONSOLE_SLUGS = \{([\s\S]*?)\};/)[1];
  for (const model of MODELS) assert.ok(slugs.includes(`"${model.slug}":"${model.name}"`), model.slug);
});

test('sitemap and robots', () => {
  assert.equal(readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').replace(/<lastmod>[^<]+</g, '<lastmod>x<'), sitemap('x'));
  const robots = readFileSync(new URL('../robots.txt', import.meta.url), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/ajgamerental\.com\/sitemap\.xml/);
  assert.match(robots, /Disallow: \/contract-review-/);
  assert.doesNotMatch(html, /site-model-links/, 'no model links on the homepage: they covered the top bar (10/12/2026)');
});

test('every model in stock on 10/12/2026 has pages; the hubs list them all', () => {
  const stock = ['PS5', 'PS5 Pro', 'PS4', 'PS Portal', 'Nintendo Switch 1', 'Nintendo Switch 2', 'Xbox Series S', 'Xbox Series X', 'Lenovo Legion GO2', 'ROG Xbox Ally X',
    'Steam Deck OLED', 'Logitech G29', 'Meta Quest 3', 'Meta Quest 3s', 'PS VR2', 'Ray-Ban Meta Gen 3', 'Viture Beast', 'Viture Pro 2'];
  assert.deepEqual(MODELS.map((m) => m.name).sort(), stock.sort());
  for (const [lang, path] of [['th', 'rent/index.html'], ['en', 'en/rent/index.html']]) {
    const text = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.equal(text, hub(lang), `${path} is stale`);
    for (const m of MODELS) assert.ok(text.includes(`/rent/${m.slug}/`), m.slug);
  }
  const ps5 = page(MODELS[0], 'th');
  assert.ok(ps5.includes('href="/rent/ps5-pro/"') && ps5.includes('href="/rent/">ดูเครื่องทั้งหมด'), 'model pages link to each other and the hub');
});

// 17/12/2026: the model pages promised "about 2 hours" while the FAQ says device
// preparation alone takes 2–3 hours. They now say what the shop does: delivered on
// the start day, same day when booked before 18:00.
test('no model page promises delivery in about 2 hours', () => {
  const build = readFileSync(new URL('../scripts/build-rent-pages.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(build, /2 ชม|2 ชั่วโมงใน|about 2 hours|ส่งด่วน/);
  const ps5 = readFileSync(new URL('../rent/ps5/index.html', import.meta.url), 'utf8');
  assert.match(ps5, /จองก่อน 18:00 ปกติส่งได้ภายในวันเดียวกัน \(เตรียมเครื่องและลงเกมประมาณ 2–3 ชั่วโมง\)/);
  const en = readFileSync(new URL('../en/rent/ps5/index.html', import.meta.url), 'utf8');
  assert.match(en, /Book before 18:00 and it can usually arrive the same day/);
});
