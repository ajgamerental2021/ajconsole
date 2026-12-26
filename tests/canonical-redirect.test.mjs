import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();
const block = html.slice(html.indexOf('const CANONICAL_HOST'), html.indexOf('const PAGE_PARAMS'));

// Runs the redirect block against a fake address; `answer` is what the probe does.
function run(href, { answer = 'load', changeUrlBeforeAnswer = false } = {}) {
  const url = new URL(href);
  const moves = [];
  let probeSrc = '';
  const location = {
    hostname: url.hostname, pathname: url.pathname, search: url.search, hash: url.hash, href: url.href,
    replace: (to) => moves.push(to),
  };
  let image;
  class Image { set src(v) { probeSrc = v; image = this; } }
  const timers = [];
  vm.runInNewContext(block, { location, Image, URLSearchParams, Date, window: { setTimeout: (fn) => timers.push(fn) } });
  if (changeUrlBeforeAnswer) location.href = `${url.origin}${url.pathname}`;
  if (image && answer === 'load') image.onload();
  if (image && answer === 'error') image.onerror();
  timers.forEach((fn) => fn());
  return { moves, probeSrc };
}

// 28/11/2026: a customer's network reset every connection to ajgamerental.com.
// The Render address forwards only once the domain answers from that device.
test('the Render address moves to the domain only when the domain answers; ?stay=1 never moves', () => {
  assert.deepEqual(run('https://ajgamerental.onrender.com/my-page?lang=en#x').moves, ['https://ajgamerental.com/my-page?lang=en#x']);
  assert.match(run('https://ajgamerental.onrender.com/').probeSrc, /^https:\/\/ajgamerental\.com\/assets\/reach\.gif\?t=\d+$/);
  assert.deepEqual(run('https://ajgamerental.onrender.com/', { answer: 'error' }).moves, []);
  assert.deepEqual(run('https://ajgamerental.onrender.com/', { answer: 'none' }).moves, [], 'no answer within 2.5 s: stays');
  assert.deepEqual(run('https://ajgamerental.onrender.com/?stay=1').moves, []);
  assert.deepEqual(run('https://ajgamerental.com/').moves, [], 'already on the domain');
  assert.match(block, /window\.setTimeout\(\(\) => done\(false\), 2500\);/);
  assert.ok(fs.statSync(new URL('../assets/reach.gif', import.meta.url)).size < 100);
});

// 29/11/2026 (weekly audit): the answer arrives while the page already works,
// so a one-time link moved half-way through would run a second time there.
test('a one-time link (pay, connect LINE, paid notice, LINE return) finishes on the Render address', () => {
  for (const query of ['?checkout=beam&rental=AJ-1', '?lineConnect=1', '?lineSelection=x&lineReturn=1', '?paid=AJ-1&paidAmount=200', '?emailed=1', '?code=abc&state=xyz']) {
    const r = run(`https://ajgamerental.onrender.com/${query}`);
    assert.deepEqual(r.moves, [], query);
    assert.equal(r.probeSrc, '', `${query}: not even asked`);
  }
  assert.deepEqual(run('https://ajgamerental.onrender.com/#lineConnectionToken=t&lineUserId=U1').moves, []);
});

test('once the page has changed its own address, the late answer does not move it', () => {
  assert.deepEqual(run('https://ajgamerental.onrender.com/?special=1', { changeUrlBeforeAnswer: true }).moves, []);
});
