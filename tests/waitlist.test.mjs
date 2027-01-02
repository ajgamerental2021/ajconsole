import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

// 25/12/2026: "Tell me when it is free" — an email for a full device, watched by the Delivery App.
const html = homeSource();
const cut = (from, to) => { const start = html.indexOf(from); assert.ok(start > 0, from); return html.slice(start, html.indexOf(to, start)); };

const src = cut('  function waitlistDevice(ctx){', '  function waitlistButtonHtml(ctx){');
function load({ mode = 'busy', special = false, paying = false, known = true } = {}) {
  const deps = {
    state: { availability: { rows: [{ deviceName: 'PS5 Pro' }, { deviceName: 'PS5' }] } }, consoleById: (id) => (id === 1 ? { id: 1, name: 'ps5' } : null),
    parseDate: (v) => (v ? new Date(v) : null), activeSpecial: () => (special ? {} : null), specialModeOn: () => special, payResume: { active: paying },
    hasRecentAvailabilitySnapshot: () => known, availabilityAliases: () => new Set(['ps5']), norm: (v) => v.toLowerCase(),
    evaluateAvailability: (ctx) => ({ mode: ctx.bundleId ? 'busy' : mode }),
  };
  return new Function(...Object.keys(deps), `${src}; return waitlistDevice;`)(...Object.values(deps));
}
const ctx = { consoleId: 1, start: '2027-01-10', end: '2027-01-14', bundleId: 'psvr2' };

test('offered for a full device by the queue\'s own name; not closed, not free, not for a full bundle partner, a special rate or a payment link', () => {
  assert.equal(load()(ctx), 'PS5');
  assert.equal(load({ mode: 'hold' })(ctx), 'PS5');
  for (const off of [{ mode: 'ok' }, { mode: 'closed' }, { mode: 'cutoff' }, { mode: 'fallback' }, { special: true }, { paying: true }, { known: false }]) assert.equal(load(off)(ctx), '', JSON.stringify(off));
  assert.equal(load()({ ...ctx, end: '' }), '');
});

test('in all three places a full queue is told, and the form posts to the Bot', () => {
  assert.match(cut('function renderAvailabilityHint(){', '\n  }'), /waitlistButtonHtml\(calcRentalContext\(\)\)/);
  assert.match(cut('function showQueueFullPopup(', '\n  }'), /waitlistButtonHtml\(ctx\)/);
  assert.match(cut('function renderCalendar(){', '\n  function '), /waitlistButtonHtml\(fullCtx\)/);
  assert.match(cut('async function sendWaitRequest(', '\n  }'), /\/api\/booking\/waitlist/);
});

test('the "tell me" button comes before the other devices, wherever both are shown (owner, 25/12/2026)', () => {
  const strip = cut('function freeAlternativesHtml(ctx, today=""){', '\n  }');
  assert.ok(strip.indexOf('waitlistButtonHtml(ctx)') < strip.indexOf('items.map(item =>') && strip.includes('waitlistButtonHtml(ctx)'));
  assert.match(html, /waitlistButtonHtml\(ctx\) \+ freeAlternativesHtml\(ctx\)/);
  assert.match(html, /waitlistButtonHtml\(calcRentalContext\(\)\) \+ freeAlternativesHtml/);
  // In the calendar both are one short strip, so the days stay in view (owner, 02/01/2027).
  assert.match(html, /freeAlternativesHtml\(fullCtx, `\$\{head\} · \$\{tr\("altFreeThen"\)\.replace\("\{days\}", MIN_RENTAL_DAYS\)\}`\)\n\s+\|\| `<div class="free-alts"><b>[^\n]*\$\{waitlistButtonHtml\(fullCtx\)\}<\/div>`/);
  assert.match(html, /#calendarAlternatives \.wait-words,#calendarAlternatives \.wait-bell\{display:none\}/);
  assert.equal(html.match(/[,{]waitButtonShort:"/g)?.length, 2);
});

test('every word in TH and EN', () => {
  for (const key of ['waitCardLine', 'waitCardAny', 'waitOther', 'waitOn', 'waitOnLine', 'waitOnEmail', 'waitCancel', 'waitOff', 'waitByLine', 'waitLinkLine', 'waitOrEmail', 'waitFriendTitle', 'waitFriend', 'waitFriendAdd', 'waitTooManyLine', 'waitButton', 'waitTitle', 'waitLead', 'waitDevice', 'waitStart', 'waitDays', 'waitDaysOf', 'waitEmail', 'waitNote', 'waitSend', 'waitSending', 'waitDone', 'waitDoneText', 'waitDoneTip', 'waitAlready', 'waitFree', 'waitTooMany', 'waitBadDates', 'waitFail', 'waitOk', 'waitLinkReady']) {
    assert.equal(html.match(new RegExp(`[,{]${key}:"`, 'g'))?.length, 2, key);
  }
});

test('the email\'s link fills the dates; a past, short or odd date does not', () => {
  const link = (search, today = '2027-01-01') => {
    const state = { calc: { start: '', end: '' } };
    const day = (v) => { const d = new Date(`${v}T00:00:00Z`); return Number.isNaN(+d) ? null : d; };
    const run = new Function('location', 'state', 'parseDate', 'startDateAllowed', 'diffDays', 'MIN_RENTAL_DAYS', `${cut('  function applyWaitlistDates(){', '  function applyDeepLink(){')}; return applyWaitlistDates();`);
    return [run({ search }, state, day, (v) => v >= today, (a, b) => (b - a) / 86400000, 3), state.calc.start, state.calc.end];
  };
  assert.deepEqual(link('?console=PS5&s=2027-01-10&e=2027-01-14&waitlist=1'), [true, '2027-01-10', '2027-01-14']);
  for (const search of ['?s=2027-01-10&e=2027-01-14', '?waitlist=1&s=2027-01-10&e=2027-01-11', '?waitlist=1&s=2026-01-10&e=2026-01-14', '?waitlist=1&s=x&e=y', '?waitlist=1']) assert.deepEqual(link(search), [false, '', ''], search);
});
