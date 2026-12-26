import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

// Weekly audit 29/11/2026: the ID photos' problem ("demoIdDocument") named no
// element, so "Check the details" neither scrolled to it nor marked it. Every
// problem a step can raise must land on something on the page.
test('every booking problem points at an element on the page', () => {
  const boxes = html.slice(html.indexOf('function problemBoxId'), html.indexOf('function problemEl'));
  const mapped = Object.fromEntries([...boxes.matchAll(/(\w+):"(\w+)"/g)].map(([, k, v]) => [k, v]));
  assert.equal(mapped.demoIdDocument, 'demoIdentityCard');
  assert.equal(mapped.demoSignaturePad, 'demoSignatureBox');
  const ids = new Set([
    ...[...html.matchAll(/need\("(\w+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/field:"(demo\w+)"/g)].map((m) => m[1]),
  ]);
  assert.ok(ids.size > 10, String(ids.size));
  for (const id of ids) {
    const target = mapped[id] || id;
    // Fields drawn from a template (id="demoWise_${key}") are checked by their prefix.
    const prefix = /^(demoWise_)/.exec(target)?.[1];
    if (prefix) { assert.ok(html.includes(`id="${prefix}\${key}"`), `${id}: no template for #${prefix}…`); continue; }
    assert.ok(html.includes(`id="${target}"`), `${id} → #${target} is not on the page`);
  }
});

test('the problem finders go through problemEl, not a bare id', () => {
  const finder = html.slice(html.indexOf('function progressProblemTarget'), html.indexOf('function focusProgressProblem'));
  assert.match(finder, /if\(field\) return \{el: problemEl\(field\)\};/);
  assert.match(finder, /problem \? problemEl\(problem\.id\) : null/);
  const step3 = html.slice(html.indexOf('function showDemoStep3Problems'), html.indexOf('function showDemoStep3Problems') + 1500);
  assert.match(step3, /const first = problems\[0\] && problemEl\(problems\[0\]\.id\);/);
});
