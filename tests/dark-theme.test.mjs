import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const script = readFileSync(new URL('../assets/appearance.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/appearance.css', import.meta.url), 'utf8');
const base = 'https://aj-line-oa-bot.onrender.com';

function fixture({ stored, broken = false, flag = false, administrator = false } = {}) {
  let darkSystem = true;
  let storage = stored;
  let onSystem;
  let tick;
  const root = { dataset: {}, dispatchEvent() {} };
  const window = {
    addEventListener() {},
    matchMedia: () => ({ get matches() { return darkSystem; }, addEventListener: (_, handler) => { onSystem = handler; } }),
  };
  const localStorage = {
    getItem() { if (broken) throw new Error('unreadable'); return storage; },
    setItem(key, value) { if (broken) throw new Error('unwritable'); assert.equal(key, 'aj-appearance-v1'); storage = value; },
  };
  vm.runInNewContext(script, {
    window, localStorage, setInterval(callback) { tick = callback; }, clearInterval() {}, Event, AbortSignal,
    document: { documentElement: root, hidden: false, addEventListener() {} },
    async fetch(url, options) {
      assert.equal(options.cache, 'no-store');
      if (url.endsWith('/api/admin/booking-features')) {
        assert.equal(options.headers.Authorization, 'Bearer fixture');
        return { ok: administrator };
      }
      return { ok: true, async json() { return { darkTheme: flag }; } };
    },
  });
  return {
    root, appearance: window.AJAppearance,
    stored: () => storage,
    refresh: () => tick?.(),
    flag: next => { flag = next; },
    system: next => { darkSystem = next; onSystem(); },
  };
}
const flush = () => new Promise(resolve => setImmediate(resolve));

test('light is the default even on a dark OS and when storage is unavailable', async () => {
  for (const opts of [{ flag: true }, { stored: 'invalid', flag: true }, { broken: true, stored: 'dark', flag: true }]) {
    const f = fixture(opts);
    await flush();
    assert.equal(f.root.dataset.theme, 'light');
    assert.equal(f.appearance.state.showControls, false);
  }
});
test('owner can select all modes, and emergency off wins over a saved dark preference', async () => {
  const f = fixture({ flag: true, administrator: true });
  f.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(f.appearance.state.showControls, true);
  f.appearance.select('dark');
  assert.equal(f.root.dataset.theme, 'dark');
  f.appearance.select('light');
  assert.equal(f.root.dataset.theme, 'light');
  f.appearance.select('system');
  assert.equal(f.stored(), 'system');
  f.system(false);
  assert.equal(f.root.dataset.theme, 'light');
  f.system(true);
  assert.equal(f.root.dataset.theme, 'dark');
  f.flag(false);
  f.refresh();
  await flush();
  assert.equal(f.root.dataset.theme, 'light');
  assert.equal(f.appearance.state.showControls, true);
  assert.equal(f.appearance.state.canChoose, false);
  assert.equal(f.appearance.state.mode, 'light');
});
test('verified admins can find the unavailable controls when the flag starts off', async () => {
  const f = fixture({ administrator: true, stored: 'system' });
  f.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(f.appearance.state.showControls, true);
  assert.equal(f.appearance.state.canChoose, false);
  assert.equal(f.appearance.state.mode, 'light');
  f.appearance.select('dark');
  assert.equal(f.stored(), 'system');
  assert.equal(f.root.dataset.theme, 'light');
});
test('rejected admin sessions cannot change the stored preference', async () => {
  const f = fixture({ flag: true });
  f.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(f.appearance.state.showControls, false);
  f.appearance.select('dark');
  assert.equal(f.stored(), undefined);
  assert.equal(f.root.dataset.theme, 'light');
});

function luminance(hex) {
  return hex.match(/[0-9a-f]{2}/g).map(v => parseInt(v, 16) / 255)
    .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
    .reduce((value, v, i) => value + v * [.2126, .7152, .0722][i], 0);
}
function palette(token) { return css.match(new RegExp(`--aj-${token}: (#(?:[0-9a-f]{6}|[0-9a-f]{3}));`))[1]; }
test('dark semantic pairs meet AA and print stays light', () => {
  for (const [text, bg] of [
    ['text','bg'],['text2','surface'],['text3','surface2'],['accent','surface'],
    ['on-solid','primary-solid'],
    ['on-solid','accent-solid'], ['on-solid','ok-solid'], ['on-solid','warn-solid'], ['on-solid','danger-solid'],
    ['warn','warn-soft'],['danger','danger-soft'],['ok','ok-soft'],['info','info-soft'],
  ]) {
    const toRGB = token => palette(token).replace(/^#([\da-f]{3})$/,(_, digits)=>'#'+[...digits].map(x=>x+x).join(''));
    const [lighter,darker] = [luminance(toRGB(text)),luminance(toRGB(bg))].sort((a,b)=>b-a);
    assert.ok((lighter+.05)/(darker+.05)>=4.5, text + ' on ' + bg);
  }
  assert.match(css, /@media print\s*\{\s*:root\s*\{\s*color-scheme: light !important/);
});

// Retain the original literals as fallbacks, with new colors coming from the token sheet.
test('migrated website pages introduce no hardcoded colors', t => {
  const root = new URL('../', import.meta.url);
  const revision = '1b1665a';
  try { execFileSync('git', ['cat-file', '-e', `${revision}^{commit}`], { cwd: root, stdio: 'ignore' }); }
  catch { return t.skip('The screenshot baseline is outside this checkout.'); }
  for (const path of ['index.html', 'quote/index.html', 'my-rental/index.html', 'admin/index.html']) {
    const baseline = execFileSync('git', ['show', `${revision}:${path}`], { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
    const current = readFileSync(new URL(path, root), 'utf8');
    const colors = source => (source.match(/#[\da-f]{3,8}\b|rgba?\(\s*\d[^)]+\)/gi) ?? []).sort();
    assert.deepEqual(colors(current), colors(baseline), path);
  }
});
