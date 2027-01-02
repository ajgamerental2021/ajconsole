import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const script = readFileSync(new URL('../assets/appearance.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/appearance.css', import.meta.url), 'utf8');
const base = 'https://aj-line-oa-bot.onrender.com';

function fixture({ stored, broken = false, flag = false, administrator = true, path = '/', search = '?admin=1', page = 'home', locked = false } = {}) {
  let storage = stored;
  let tick;
  let calls = 0;
  const root = { dataset: { ajPage: page, theme: 'light' }, dispatchEvent() {} };
  const window = { addEventListener() {} };
  const localStorage = {
    getItem() { if (broken) throw new Error('unreadable'); return storage; },
    setItem(key, value) { if (broken) throw new Error('unwritable'); assert.equal(key, 'aj-appearance-v1'); storage = value; },
  };
  vm.runInNewContext(script, {
    window, localStorage, setInterval(callback) { tick = callback; }, clearInterval() {}, Event, AbortSignal, URLSearchParams,
    location: { pathname: path, search },
    document: { documentElement: root, hidden: false, addEventListener() {} },
    async fetch(url, options) {
      assert.equal(url, base + '/api/admin/web-theme');
      assert.equal(options.cache, 'no-store');
      assert.equal(options.headers.Authorization, 'Bearer fixture');
      calls++;
      if (!administrator || (locked && options.method === 'PUT')) return { ok: false };
      if (options.method === 'PUT') flag = JSON.parse(options.body).enabled === true;
      return { ok: true, async json() { return { enabled: !locked && flag, locked }; } };
    },
  });
  return {
    root, appearance: window.AJAppearance, stored: () => storage, calls: () => calls,
    flag: next => { flag = next; }, refresh: () => tick?.(),
  };
}
const flush = () => new Promise(resolve => setImmediate(resolve));

test('light is the default even with a legacy system preference or broken storage', async () => {
  for (const opts of [{}, { stored: 'system' }, { broken: true, stored: 'dark' }]) {
    const f = fixture({ ...opts, flag: true });
    f.appearance.configure(base, 'fixture');
    await flush();
    assert.equal(f.root.dataset.theme, 'light');
    assert.equal(f.appearance.state.canChoose, true);
    if (opts.broken) { f.appearance.toggle(); assert.equal(f.root.dataset.theme, 'light'); }
  }
});
test('admin can allow the preview, then switch this device on and off', async () => {
  const f = fixture();
  f.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(f.appearance.state.showControls, true);
  assert.equal(f.appearance.state.canChoose, false);
  f.appearance.toggle();
  assert.equal(f.stored(), undefined);
  assert.equal(await f.appearance.setPreviewEnabled(true), true);
  assert.equal(f.root.dataset.theme, 'light');
  f.appearance.toggle();
  assert.equal(f.stored(), 'dark');
  assert.equal(f.root.dataset.theme, 'dark');
  f.appearance.toggle();
  assert.equal(f.root.dataset.theme, 'light');
  f.appearance.toggle();
  f.flag(false);
  await f.refresh();
  assert.equal(f.root.dataset.theme, 'light');
  assert.equal(f.appearance.state.canChoose, false);
});
test('only the home page with admin=1 can read or apply the preview', async () => {
  for (const location of [{search:''},{search:'?admin=open'},{search:'?admin=0'},{path:'/quote/',page:'quote'},{path:'/admin/',page:'admin'}]) {
    const f = fixture({ ...location, stored: 'dark', flag: true });
    assert.equal(f.appearance, undefined);
    assert.equal(f.root.dataset.theme, 'light');
    assert.equal(f.calls(), 0);
  }
  const f = fixture({ search: '?admin=1&lang=en', stored: 'dark', flag: true });
  f.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(f.root.dataset.theme, 'dark');
  f.appearance.configure(base);
  assert.equal(f.root.dataset.theme, 'light');
  assert.equal(f.appearance.state.showControls, false);
});
test('rejected sessions and emergency lock cannot turn on the theme', async () => {
  const guest = fixture({ administrator: false, flag: true, stored: 'dark' });
  guest.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(guest.appearance.state.showControls, false);
  assert.equal(await guest.appearance.setPreviewEnabled(true), false);
  assert.equal(guest.root.dataset.theme, 'light');
  const locked = fixture({ locked: true, flag: true, stored: 'dark' });
  locked.appearance.configure(base, 'fixture');
  await flush();
  assert.equal(locked.appearance.state.locked, true);
  assert.equal(await locked.appearance.setPreviewEnabled(true), false);
  assert.equal(locked.root.dataset.theme, 'light');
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
    ['purple','purple-soft'],['text','ok-soft'],['text','info-soft'],['text','purple-soft'],['text3','surface'],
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
    const current = path === 'index.html' ? homeSource() : readFileSync(new URL(path, root), 'utf8');
    const colors = source => (source.match(/#[\da-f]{3,8}\b|rgba?\(\s*\d[^)]+\)/gi) ?? []).sort();
    // A colour may go away with the text it was on; none may be added.
    const left = colors(baseline);
    const added = colors(current).filter(color => { const at = left.indexOf(color); if(at < 0) return true; left.splice(at, 1); return false; });
    assert.deepEqual(added, [], path);
  }
});
