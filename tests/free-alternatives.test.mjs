import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

// 25/12/2026: a full device offers others free for the same dates, and "book
// the same again" on My rental opens this page with the last rental filled in.
const html = homeSource();
const cut = (from, to) => { const start = html.indexOf(from); assert.ok(start > 0, from); return html.slice(start, html.indexOf(to, start)); };

const DEVICES = [
  { id: 11, name: 'PS5', type: 'console', brand: 'playstation', gamePlatform: 'ps5', rate: 400, weekly: 2500 },
  { id: 18, name: 'PS5 Pro', type: 'console', brand: 'playstation', gamePlatform: 'ps5', rate: 500, weekly: 3000 },
  { id: 1, name: 'PS4', type: 'console', brand: 'playstation', gamePlatform: 'ps4', rate: 300, weekly: 1500 },
  { id: 2, name: 'PS Portal', type: 'console', brand: 'playstation', gamePlatform: '', rate: 300, weekly: 1500 },
  { id: 12, name: 'Switch 2', type: 'console', brand: 'nintendo', gamePlatform: 'switch2', rate: 400, weekly: 2500 },
  { id: 9, name: 'Xbox X', type: 'console', brand: 'xbox', gamePlatform: 'xbox', rate: 350, weekly: 1800 },
  { id: 14, name: 'Quest 3', type: 'vr', brand: 'meta', gamePlatform: 'meta', rate: 400, weekly: 2500 },
  { id: 6, name: 'XREAL One', type: 'vr', brand: 'xreal', gamePlatform: '', rate: 300, weekly: 1500 },
  { id: 16, name: 'Viture Ultra', type: 'vr', brand: 'viture', gamePlatform: '', rate: 400, weekly: 2500 },
  { id: 8, name: 'G29', type: 'racing', brand: 'logitech', gamePlatform: '', rate: 300, weekly: 1500 },
];
const src = cut('  function standInGroup(c){', '  function freeAlternativesHtml(ctx, today=""){');
function load({ busy = [], unknown = [], known = true, special = false, paying = false } = {}) {
  const deps = {
    state: { consoles: DEVICES }, consoleById: (id) => DEVICES.find((d) => String(d.id) === String(id)),
    parseDate: (v) => (v ? new Date(v) : null), fmtIso: (d) => d.toISOString().slice(0, 10),
    activeSpecial: () => (special ? {} : null), specialModeOn: () => special, payResume: { active: paying },
    hasRecentAvailabilitySnapshot: () => known, isConsoleSelectable: () => true, consoleRank: () => 0,
    consoleAvailabilityOn: (c) => ({ kind: busy.includes(c.id) ? 'off' : unknown.includes(c.id) ? 'unknown' : 'on' }),
    evaluateAvailability: ({ consoleId }) => ({ mode: busy.includes(Number(consoleId)) ? 'busy' : 'ok' }),
  };
  return new Function(...Object.keys(deps), `${src}; return freeAlternatives;`)(...Object.values(deps));
}
const names = (list) => list.map((d) => d.name);
const dates = { start: '2026-12-28', end: '2026-12-31' };

test('the closest first: same games, then same brand, then the rest; six at most, never a device that is only an accessory', () => {
  assert.deepEqual(names(load()({ consoleId: 11, ...dates })), ['PS5 Pro', 'PS4', 'Switch 2', 'Xbox X']);
  assert.deepEqual(names(load({ busy: [18, 1] })({ consoleId: 11, ...dates })), ['Switch 2', 'Xbox X']);
  assert.deepEqual(names(load()({ consoleId: 16, ...dates })), ['XREAL One'], 'display glasses for display glasses, not a VR headset');
  for (const id of [2, 8]) assert.deepEqual(names(load()({ consoleId: id, ...dates })), [], 'nothing stands in for a Portal or a wheel');
});

test('only what is known to be free: an unknown queue, a special rate or a payment link offers nothing', () => {
  assert.deepEqual(names(load({ unknown: [18, 1, 12] })({ consoleId: 11, ...dates })), ['Xbox X']);
  for (const off of [{ known: false }, { special: true }, { paying: true }]) assert.deepEqual(load(off)({ consoleId: 11, ...dates }), []);
  assert.deepEqual(load()({ consoleId: 11, start: '', end: '' }), []);
});

test('the calendar opens on a full first day: the free ones are there without a tap (owner, 25/12/2026)', () => {
  const src = cut('  function fullFirstDay(){', '  function calendarHeadline(');
  const run = ({ mode = 'start', gate = 'busy', fromOrder = false, special = false } = {}) => new Function('consoleById', 'state', 'activeSpecial', 'earliestRentalStartIso', 'parseDate', 'evaluateAvailability', 'fmtIso', 'addDays', 'MIN_RENTAL_DAYS', `${src}; return fullFirstDay();`)(
    () => ({ id: 11 }), { calc: { consoleId: 11 }, calendar: { mode, fromOrder } }, () => (special ? {} : null), () => '2026-12-25', (v) => v, () => ({ mode: gate }), (v) => v, (v) => v, 3);
  assert.equal(run(), '2026-12-25');
  for (const off of [{ gate: 'ok' }, { gate: 'closed' }, { mode: 'end' }, { fromOrder: true }, { special: true }]) assert.equal(run(off), '', JSON.stringify(off));
  assert.match(cut('function renderCalendar(){', '\n  function '), /offeredDay = !state\.calendar\.fullDay && !state\.calendar\.draftStart && !needsQueue && fullFirstDay\(\)/);
  assert.match(cut('function chooseFreeAlternative(id){', '\n  }'), /fullDay \|\| state\.calendar\.offeredDay/);
});

test('shown under the dates, on a tapped full day, and when Pay finds the queue full (TH/EN)', () => {
  assert.match(cut('function renderAvailabilityHint(){', '\n  }'), /freeAlternativesHtml\(calcRentalContext\(\)\)/);
  assert.match(cut('function showQueueFullPopup(', '\n  }'), /gate\.pass \? "" : waitlistButtonHtml\(ctx\) \+ freeAlternativesHtml\(ctx\)/);
  assert.match(html, /data-cal-full="\$\{iso\}"/);
  assert.match(cut('function chooseFreeAlternative(id){', '\n  }'), /selectCalcConsole\(item\.id\);/);
  for (const key of ['altTitle', 'altPrice', 'altFullDay', 'altTapHint', 'altNone', 'altChosen', 'rebookReady', 'rebookPartial']) {
    assert.equal(html.match(new RegExp(`${key}:"`, 'g'))?.length, 2, `${key} in TH and EN`);
  }
});

test('book the same again: the shop\'s IDs find this page\'s add-ons; what is no longer offered is said', () => {
  const code = cut('  function applyRebookChoices(consoleItem){', '  function applyDeepLink(){');
  const run = (search, { bundles = [], extras = () => [] } = {}) => {
    const state = { calc: { bundleId: '', extras: [] } };
    const deps = { URLSearchParams, location: { search }, state, bundleOptions: () => bundles, extrasForConsole: () => extras(state) };
    const said = new Function(...Object.keys(deps), `${code}; return applyRebookChoices({});`)(...Object.values(deps));
    return { said, ...state.calc };
  };
  const bundles = [{ id: 'vr2' }, { id: 'portal' }, { id: 'g29' }];
  assert.deepEqual(run('?rebook=1&bundle=psvr2', { bundles }), { said: 'rebookReady', bundleId: 'vr2', extras: [] });
  assert.equal(run('?rebook=1&bundle=psportal', { bundles }).bundleId, 'portal');
  assert.equal(run('?rebook=1&bundle=flexstrike', { bundles }).said, 'rebookPartial');
  const sw2 = (state) => [{ id: 'joy' }, { id: 'ringfit' }, ...(state.calc.extras.includes('joy') ? [{ id: 'bat' }] : [])];
  assert.deepEqual(run('?rebook=1&acc=joy2,bat,ringfit', { extras: sw2 }).extras, ['joy', 'bat', 'ringfit']);
  assert.equal(run('?rebook=1&acc=taiko', { extras: sw2 }).said, 'rebookPartial');
  assert.equal(run('?acc=joy2', { extras: sw2 }).said, '', 'an ordinary link fills nothing');
});
