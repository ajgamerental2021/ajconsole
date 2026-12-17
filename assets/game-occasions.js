/*
 * Game occasions ("เล่นกับใคร?") — phase 1 of game discovery (17/12/2026).
 *
 * A row of chips above the catalogue and inside the picker: party, two
 * players, family, solo, racing, sports, fighting, horror. A chip narrows the
 * games already on screen; everything else (picking, the 10-game cap, search,
 * sort, the list sent to the shop) works as before. Each card also shows how
 * many can play, when the catalogue knows.
 *
 * Occasions come from data the shop already edits in Admin: a game's genre
 * tags and its players field. No new admin field, nothing saved anywhere.
 *
 * This file is the source. `node scripts/build-demo-game-selection.mjs` inlines
 * it into demo-game-selection.html (the test page), and the same script with
 * `--merge` inlines it into game_index.html (production). Never edit the
 * inlined copies by hand.
 */
(function (root) {
  'use strict';

  const has = (g, list) => (Array.isArray(g && g.genre) ? g.genre : []).some((x) => list.includes(String(x).trim()));

  /** The most players the catalogue says a game takes: the players field first, then genre tags like "เล่น 2-4 คน". 0 when unknown. */
  function maxPlayers(g) {
    const fromText = (text) => {
      const nums = String(text || '').match(/\d+/g);
      return nums ? Math.max(...nums.map(Number).filter((n) => n > 0 && n <= 16), 0) : 0;
    };
    const field = fromText(g && g.players);
    if (field) return field;
    let best = 0;
    for (const tag of (g && g.genre) || []) {
      const t = String(tag);
      if (t === 'เล่นคนเดียว') best = Math.max(best, 1);
      else if (/^เล่น\s*[\d-]+\s*คน$/.test(t)) best = Math.max(best, fromText(t));
    }
    return best;
  }

  /** "1-4" for the badge: the players field, else a range from the genre tags; '' when unknown. */
  function playersLabel(g) {
    const field = String((g && g.players) || '').trim();
    if (/^\d+(\s*-\s*\d+)?$/.test(field)) return field.replace(/\s+/g, '');
    for (const tag of (g && g.genre) || []) {
      const m = String(tag).match(/^เล่น\s*(\d+(?:-\d+)?)\s*คน$/);
      if (m) return m[1];
      if (String(tag) === 'เล่นคนเดียว') return '1';
    }
    return '';
  }

  const PARTY = ['Party', 'เกมปาร์ตี้', 'Dance'];
  const TOGETHER = ['Cooperative', 'เกม Coop', 'Fighting', 'เกมต่อสู้', 'กีฬาต่อสู้', 'เกมกีฬา', 'ฟุตบอล', 'บาสเกตบอล', 'มวยปล้ำ'];
  const FAMILY = ['เกมครอบครัว', 'Party', 'เกมปาร์ตี้', 'Dance', 'Music', 'เกมดนตรี', 'Rhythm', 'Platformer', 'เกม Platform', 'Racing', 'เกมแข่งรถ', 'Education'];
  const NOT_FOR_KIDS = ['Horror', 'Survival Horror', 'เกมสยองขวัญ', 'เกมผู้ใหญ่', 'เกมโหด', 'Souls-like', 'Shooter', 'FPS', 'Battle Royale', 'Casino', 'Stealth', 'Survival'];
  const STORY = ['เล่นคนเดียว', 'RPG', 'Action RPG', 'Open World', 'Adventure', 'เกมผจญภัย', 'Souls-like', 'Horror', 'Survival Horror', 'เกมสยองขวัญ', 'Stealth', 'เกมดราม่า', 'Puzzle'];
  const HORROR = ['Horror', 'Survival Horror', 'เกมสยองขวัญ'];

  const ICON = {
    party: '<path d="M9 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0M3 19v-1a4 4 0 0 1 4-4h2m6 0h2a4 4 0 0 1 4 4v1M8 19v-1a4 4 0 0 1 4-4 4 4 0 0 1 4 4v1"/>',
    two: '<path d="M6 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0M12 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0M3 20v-1a5 5 0 0 1 9-3 5 5 0 0 1 9 3v1"/>',
    family: '<path d="M7 6a2.5 2.5 0 1 0 0 .01M17 6a2.5 2.5 0 1 0 0 .01M12 13a2 2 0 1 0 0 .01M3 21v-6a4 4 0 0 1 8 0M13 21v-6a4 4 0 0 1 8 0M9 21v-2a3 3 0 0 1 6 0v2"/>',
    solo: '<path d="M9 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0M6 21v-2a6 6 0 0 1 12 0v2"/>',
    racing: '<path d="M5 17h14M6 17l1.5-5h9L18 17M8 17v2M16 17v2M8.5 12l1-3h5l1 3"/>',
    sports: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7l3.5 2.5-1.3 4h-4.4l-1.3-4zM12 3v4M21 12l-5.5-2.5M3 12l5.5-2.5M7 19l2.8-5.5M17 19l-2.8-5.5"/>',
    fighting: '<path d="M7 11V7a2 2 0 0 1 4 0v3M11 9a2 2 0 0 1 4 0v1M15 9.5a2 2 0 0 1 4 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3"/>',
    horror: '<path d="M12 3a7 7 0 0 0-7 7v10l2.5-2 2.5 2 2-2 2 2 2.5-2 2.5 2V10a7 7 0 0 0-7-7M9 10h.01M15 10h.01"/>',
    people: '<path d="M8 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0M3 20v-1a5 5 0 0 1 10 0M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
  };

  const OCCASIONS = [
    { id: 'party', th: 'ปาร์ตี้ 3 คนขึ้นไป', en: 'Party, 3+ players', test: (g) => maxPlayers(g) >= 3 || has(g, PARTY) },
    { id: 'two', th: 'เล่น 2 คน', en: 'Two players', test: (g) => maxPlayers(g) >= 2 || has(g, PARTY) || has(g, TOGETHER) },
    { id: 'family', th: 'ครอบครัว / เด็ก', en: 'Family & kids', test: (g) => has(g, FAMILY) && !has(g, NOT_FOR_KIDS) },
    { id: 'solo', th: 'เล่นคนเดียว', en: 'Solo story', test: (g) => (String((g && g.players) || '').trim() === '1' || has(g, STORY)) && !has(g, PARTY) },
    { id: 'racing', th: 'แข่งรถ', en: 'Racing', test: (g) => has(g, ['Racing', 'เกมแข่งรถ']) },
    { id: 'sports', th: 'กีฬา', en: 'Sports', test: (g) => has(g, ['Sports', 'เกมกีฬา', 'ฟุตบอล', 'บาสเกตบอล', 'มวยปล้ำ', 'Fitness', 'ออกกำลังกาย']) },
    { id: 'fighting', th: 'ต่อสู้', en: 'Fighting', test: (g) => has(g, ['Fighting', 'เกมต่อสู้', 'กีฬาต่อสู้', 'Beat-em-up']) },
    { id: 'horror', th: 'สยองขวัญ', en: 'Horror', test: (g) => has(g, HORROR) },
  ];
  const byId = (id) => OCCASIONS.find((o) => o.id === id) || null;
  const matches = (id, g) => { const o = byId(id); return !o || o.test(g); };

  const api = { OCCASIONS, maxPlayers, playersLabel, matches };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ---------- the page ---------- */
  // Top-level functions and `let` bindings of the page script are reachable by
  // name here (same global scope); the wrappers below replace the globals.
  /* global games, currentLang, activePlatformTab, pickActivePlatform, gameMatchesPlatform, escHtml */
  const state = { catalog: '', picker: '' };
  const en = () => (typeof currentLang !== 'undefined' && currentLang === 'en');
  const svg = (name, size) => `<svg class="occ-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  const style = document.createElement('style');
  style.textContent = `
  .occ-bar{max-width:780px;margin:4px auto 14px;padding:0 4px}
  .occ-title{font-weight:700;font-size:14px;color:var(--text,#111);margin:0 2px 8px}
  .occ-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .occ-chips::-webkit-scrollbar{display:none}
  .occ-chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--border,#ddd);border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;background:var(--surface,#fff);color:var(--text2,#333);cursor:pointer;white-space:nowrap}
  .occ-chip .occ-n{font-size:11px;color:var(--text3,#888);font-family:'DM Mono',monospace}
  .occ-chip.on{background:var(--accent,#c00);border-color:var(--accent,#c00);color:#fff;font-weight:700}
  .occ-chip.on .occ-n{color:#fff;opacity:.85}
  .occ-chip:disabled{opacity:.4;cursor:default}
  .occ-result{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:var(--text2,#555);margin:6px 2px 0}
  .occ-clear{border:0;background:none;color:var(--accent,#c00);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;padding:2px 4px}
  .occ-badge{position:absolute;top:6px;left:6px;z-index:3;display:inline-flex;align-items:center;gap:3px;background:rgba(0,0,0,.72);color:#fff;font-size:10.5px;font-weight:700;line-height:1;padding:4px 7px;border-radius:999px;pointer-events:none}
  .occ-list-badge{flex-shrink:0;display:inline-flex;align-items:center;gap:3px;font-size:10.5px;color:var(--text3,#777);font-weight:700}
  .pick-card-media .occ-badge{top:auto;bottom:6px}
  #pick-occasion-bar .occ-bar{margin:0;padding:6px 12px 2px}
  #pick-occasion-bar .occ-title{font-size:12.5px;margin-bottom:6px}
  `;
  document.head.appendChild(style);

  const platformGames = (platformId) => (typeof games === 'undefined' ? [] : games)
    .filter((g) => !platformId || platformId === 'all' || gameMatchesPlatform(g, platformId));

  function barHtml(scope, platformId) {
    const pool = platformGames(platformId);
    const current = state[scope];
    const chips = OCCASIONS.map((o) => {
      const n = pool.filter(o.test).length;
      const on = current === o.id;
      return `<button type="button" class="occ-chip${on ? ' on' : ''}" data-occ="${o.id}" ${n || on ? '' : 'disabled'} aria-pressed="${on}" onclick="ajSetOccasion('${scope}','${o.id}')">${svg(o.id, 15)}<span>${en() ? o.en : o.th}</span><span class="occ-n">${n}</span></button>`;
    }).join('');
    const o = byId(current);
    const shown = o ? pool.filter(o.test).length : 0;
    const result = o
      ? `<div class="occ-result"><span>${en() ? `${o.en}: ${shown} game${shown === 1 ? '' : 's'}` : `${o.th}: ${shown} เกม`}</span><button type="button" class="occ-clear" onclick="ajSetOccasion('${scope}','')">${en() ? 'Show all' : 'ดูทั้งหมด'}</button></div>`
      : '';
    return `<div class="occ-bar"><div class="occ-title">${en() ? 'Who are you playing with?' : 'เล่นกับใคร? เลือกได้เลย'}</div><div class="occ-chips" role="group">${chips}</div>${result}</div>`;
  }

  function ensureHost(id, after) {
    let host = document.getElementById(id);
    if (!host && after) {
      host = document.createElement('div');
      host.id = id;
      after.insertAdjacentElement('afterend', host);
    }
    return host;
  }

  function renderCatalogBar() {
    const host = ensureHost('catalog-occasion-bar', document.querySelector('.inline-search-bar'));
    if (!host) return;
    const keep = host.querySelector('.occ-chips');
    const scroll = keep ? keep.scrollLeft : 0;
    host.innerHTML = barHtml('catalog', typeof activePlatformTab === 'undefined' ? 'all' : activePlatformTab);
    const chips = host.querySelector('.occ-chips');
    if (chips) chips.scrollLeft = scroll;
  }

  function renderPickerBar() {
    const host = ensureHost('pick-occasion-bar', document.getElementById('pick-search-filter'));
    if (!host) return;
    const filterBar = document.getElementById('pick-search-filter');
    const open = typeof pickActivePlatform !== 'undefined' && pickActivePlatform && filterBar && filterBar.style.display !== 'none';
    if (!open) { host.innerHTML = ''; return; }
    const keep = host.querySelector('.occ-chips');
    const scroll = keep ? keep.scrollLeft : 0;
    host.innerHTML = barHtml('picker', pickActivePlatform);
    const chips = host.querySelector('.occ-chips');
    if (chips) chips.scrollLeft = scroll;
  }

  const gameById = (id) => (typeof games === 'undefined' ? [] : games).find((g) => String(g.id) === String(id));
  const badge = (label, cls) => `<span class="${cls}" data-occ-badge>${svg('people', 11)}${label}</span>`;

  /** People badges on the cards just drawn; safe to run again (it checks for one first). */
  function decorate(root, idOf, listRow) {
    if (!root) return;
    root.querySelectorAll(listRow ? '.game-list-row' : '.game-card, .pick-card').forEach((el) => {
      if (el.querySelector('[data-occ-badge]')) return;
      const g = gameById(idOf(el));
      const label = g ? playersLabel(g) : '';
      if (!label) return;
      const text = en() ? `${label}` : `${label} คน`;
      if (listRow) {
        const name = el.querySelector('.game-list-name');
        if (name) name.insertAdjacentHTML('afterend', badge(text, 'occ-list-badge'));
      } else {
        const target = el.querySelector('.pick-card-media') || el;
        if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
        target.insertAdjacentHTML('afterbegin', badge(text, 'occ-badge'));
      }
    });
  }
  const trailerId = (el) => ((el.getAttribute('onclick') || '').match(/openTrailer\('([^']+)'\)/) || [])[1];
  const pickId = (el) => el.getAttribute('data-id') || el.getAttribute('data-key') || ((el.getAttribute('onclick') || '').match(/togglePick\('([^']+)'\)/) || [])[1];

  /** Run `fn` with `games` narrowed to the chosen occasion, then put the full list back. */
  function narrowed(scope, fn, args) {
    const id = state[scope];
    if (!id || typeof games === 'undefined') return fn.apply(this, args);
    const all = games;
    games = all.filter((g) => matches(id, g));
    try { return fn.apply(this, args); } finally { games = all; }
  }

  function wrap(name, after) {
    const original = root[name];
    if (typeof original !== 'function' || original.__occ) return;
    const wrapped = function () { const out = original.apply(this, arguments); after(); return out; };
    wrapped.__occ = true;
    root[name] = wrapped;
  }

  function install() {
    if (typeof games === 'undefined' || typeof root.renderSections !== 'function' || typeof root.renderPickBody !== 'function') return false;
    const sections = root.renderSections;
    root.renderSections = function () {
      const out = narrowed('catalog', sections, arguments);
      renderCatalogBar();
      const wrapEl = document.getElementById('game-sections');
      decorate(wrapEl, trailerId, false);
      decorate(wrapEl, trailerId, true);
      return out;
    };
    root.renderSections.__occ = true;
    const pickBody = root.renderPickBody;
    root.renderPickBody = function () {
      const out = narrowed('picker', pickBody, arguments);
      renderPickerBar();
      const body = document.getElementById('pick-body');
      decorate(body, pickId, false);
      decorate(body, pickId, true);
      return out;
    };
    root.renderPickBody.__occ = true;
    wrap('setPlatformTab', renderCatalogBar);
    wrap('resetPickPlatform', () => { state.picker = ''; renderPickerBar(); });
    root.setPickPlatform = (function (original) {
      const f = function () { state.picker = ''; return original.apply(this, arguments); };
      f.__occ = true;
      return f;
    })(root.setPickPlatform);
    root.renderSections();
    return true;
  }

  root.ajSetOccasion = function (scope, id) {
    state[scope] = state[scope] === id ? '' : (byId(id) ? id : '');
    if (scope === 'catalog') {
      root.renderSections();
      if (typeof root.applySearch === 'function' && document.getElementById('search-input') && document.getElementById('search-input').value) root.applySearch();
    } else {
      root.renderPickBody();
    }
  };
  root.ajGameOccasions = api;

  if (!install()) document.addEventListener('DOMContentLoaded', install, { once: true });
})(typeof window !== 'undefined' ? window : globalThis);
