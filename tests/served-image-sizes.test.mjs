// 05/12/2026: Render billed bandwidth over the 5 GB plan by the 5th of the
// month. This site is a Render static site, so every picture it serves counts.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../assets/', import.meta.url).pathname;
const EXEMPT = new Set(['wise-pay-qr.png']); // a payment QR is not re-encoded without a scan check
const LIMIT = 250 * 1024;

function images(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return images(full);
    return /\.(?:png|jpe?g|webp|gif)$/i.test(entry.name) ? [full] : [];
  });
}

test('every image this site serves is under 250 KB', () => {
  const tooBig = images(root)
    .map((file) => [path.relative(root, file), fs.statSync(file).size])
    .filter(([name, size]) => !EXEMPT.has(name) && size > LIMIT);
  assert.deepEqual(tooBig, [], 'shrink these (resize + palette PNG / mozjpeg) before committing');
});
