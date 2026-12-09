// 09/12/2026: structured data for Google and per-model pages, TH and EN.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { MODELS, page, sitemap } from '../scripts/build-rent-pages.mjs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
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
  assert.match(th, /<title>เช่า PS5 Pro กรุงเทพ ส่งด่วน \| AJ Game Rental<\/title>/);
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
  assert.match(html, /<a href="\/rent\/ps5-pro\/"[^>]*>เช่า PS5 Pro<\/a>/);
});
