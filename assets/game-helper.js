/*
 * "ให้ AJ ช่วยเลือก" — game discovery for the game picker (17/12/2026).
 *
 * It takes no room of its own (owner's choice "แบบ A", 17/12): one red pill,
 * "ให้ AJ ช่วยเลือก" / "Let AJ help", sits first in the picker's existing row
 * of sort and view buttons (and under the catalogue search). Tapping it raises
 * a sheet from the bottom with three ways to choose:
 *
 *   Phase 1  เล่นกับใคร   occasion chips; one tap filters the games and the
 *                          sheet closes, leaving a small "เล่นกับใคร: …  ✕" chip
 *   Phase 2  แพ็คเกม       ready-made packs (edited in Admin, tab "แพ็คเกม"),
 *                          added or taken out as a whole pack
 *   Phase 3  บอก AJ       the customer types what they want; the AI picks from
 *                          this console's games (/api/game-selection/suggest).
 *                          Offline or over its limits, the page answers from
 *                          the same words itself.
 *
 * Every word is in Thai and English and follows the page's language switch.
 * Games are added through the page's own togglePick, so the 10-game cap and
 * every other rule still apply. Occasions come from each game's genre tags and
 * players field (both edited in Admin).
 *
 * This file is the source. `node scripts/build-demo-game-selection.mjs`
 * inlines it into demo-game-selection.html, and with `--merge` into
 * game_index.html (production). Never edit the inlined copies by hand.
 */
(function (root) {
  'use strict';

  /* ===================== data and rules (also run by the tests) ===================== */

  const genreOf = (g) => (Array.isArray(g && g.genre) ? g.genre : []).map((x) => String(x).trim());
  const has = (g, list) => genreOf(g).some((x) => list.includes(x));

  /** The most players the catalogue says a game takes: the players field first, then tags like "เล่น 2-4 คน". 0 when unknown. */
  function maxPlayers(g) {
    const fromText = (text) => {
      const nums = String(text || '').match(/\d+/g);
      return nums ? Math.max(...nums.map(Number).filter((n) => n > 0 && n <= 16), 0) : 0;
    };
    const field = fromText(g && g.players);
    if (field) return field;
    let best = 0;
    for (const t of genreOf(g)) {
      if (t === 'เล่นคนเดียว') best = Math.max(best, 1);
      else if (/^เล่น\s*[\d-]+\s*คน$/.test(t)) best = Math.max(best, fromText(t));
    }
    return best;
  }

  /** "1-4" for the badge: the players field, else a range from the genre tags; '' when unknown. */
  function playersLabel(g) {
    const field = String((g && g.players) || '').trim();
    if (/^\d+(\s*-\s*\d+)?$/.test(field)) return field.replace(/\s+/g, '');
    for (const t of genreOf(g)) {
      const m = t.match(/^เล่น\s*(\d+(?:-\d+)?)\s*คน$/);
      if (m) return m[1];
      if (t === 'เล่นคนเดียว') return '1';
    }
    return '';
  }

  const PARTY = ['Party', 'เกมปาร์ตี้', 'Dance'];
  const TOGETHER = ['Cooperative', 'เกม Coop', 'Fighting', 'เกมต่อสู้', 'กีฬาต่อสู้', 'เกมกีฬา', 'ฟุตบอล', 'บาสเกตบอล', 'มวยปล้ำ'];
  const FAMILY = ['เกมครอบครัว', 'Party', 'เกมปาร์ตี้', 'Dance', 'Music', 'เกมดนตรี', 'Rhythm', 'Platformer', 'เกม Platform', 'Racing', 'เกมแข่งรถ', 'Education'];
  const NOT_FOR_KIDS = ['Horror', 'Survival Horror', 'เกมสยองขวัญ', 'เกมผู้ใหญ่', 'เกมโหด', 'Souls-like', 'Shooter', 'FPS', 'Battle Royale', 'Casino', 'Stealth', 'Survival'];
  const STORY = ['เล่นคนเดียว', 'RPG', 'Action RPG', 'Open World', 'Adventure', 'เกมผจญภัย', 'Souls-like', 'Horror', 'Survival Horror', 'เกมสยองขวัญ', 'Stealth', 'เกมดราม่า', 'Puzzle'];
  const HORROR = ['Horror', 'Survival Horror', 'เกมสยองขวัญ'];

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
  const occasionById = (id) => OCCASIONS.find((o) => o.id === id) || null;
  const matches = (id, g) => { const o = occasionById(id); return !o || o.test(g); };

  /**
   * Ready-made packs per console, by game name as the catalogue spells it.
   * A name the catalogue no longer has is skipped; a pack left with fewer than
   * three games is not shown.
   */
  const PACKS = {
    switch2: [
      { id: 's2-party', icon: 'party', th: 'ปาร์ตี้รวมเพื่อน', en: 'Party with friends', metaTh: '4–8 คน', metaEn: '4–8 players', subTh: 'สนุกทั้งคนเล่นเป็นและไม่เคยเล่น', subEn: 'Fun for gamers and first-timers', names: ['Mario Kart World', 'Super Smash Bros Ultimate', 'Super Mario Party Jamboree + Jamboree TV', 'Overcooked 2', 'Just Dance 2026'] },
      { id: 's2-two', icon: 'two', th: 'เล่น 2 คนกับแฟน', en: 'Two of you', metaTh: '2 คน', metaEn: '2 players', subTh: 'ต้องช่วยกันถึงจะผ่าน', subEn: 'Win only as a team', names: ['It Takes Two', 'Split Fiction', 'Moving Out', 'Overcooked All You Can Eat', 'Cuphead'] },
      { id: 's2-family', icon: 'family', th: 'ครอบครัวมีเด็ก', en: 'Family with kids', metaTh: '1–4 คน', metaEn: '1–4 players', subTh: 'เล่นง่าย ไม่น่ากลัว', subEn: 'Easy and friendly', names: ['Mario Kart World', 'Super Mario Bros. Wonder', 'Nintendo Switch Sport', 'Animal Crossing', 'Just Dance 2026'] },
      { id: 's2-solo', icon: 'solo', th: 'เล่นคนเดียว เนื้อเรื่องดี', en: 'Great solo adventures', metaTh: '1 คน', metaEn: '1 player', subTh: 'โลกกว้าง เล่นได้ยาว', subEn: 'Big worlds, long play', names: ['The Legend of Zelda : Tears of the Kingdom', 'Donkey Kong: Bananza', 'Hogwarts Legacy', 'Cyberpunk 2077', 'Hollow Knight SilkSong'] },
    ],
    switch1: [
      { id: 's1-party', icon: 'party', th: 'ปาร์ตี้รวมเพื่อน', en: 'Party with friends', metaTh: '4–8 คน', metaEn: '4–8 players', subTh: 'สนุกทั้งคนเล่นเป็นและไม่เคยเล่น', subEn: 'Fun for gamers and first-timers', names: ['Super Smash Bros Ultimate', 'Super Mario Party Jamboree', 'Mario Kart 8 Deluxe', 'Overcooked ALL you can eat', 'Just Dance 2022'] },
      { id: 's1-two', icon: 'two', th: 'เล่น 2 คนกับแฟน', en: 'Two of you', metaTh: '2 คน', metaEn: '2 players', subTh: 'ต้องช่วยกันถึงจะผ่าน', subEn: 'Win only as a team', names: ['It Takes Two', 'Moving Out 2', 'Cuphead', 'Snipperclips', 'Super Mario Odyssey'] },
      { id: 's1-family', icon: 'family', th: 'ครอบครัวมีเด็ก', en: 'Family with kids', metaTh: '1–4 คน', metaEn: '1–4 players', subTh: 'ขยับตัว สนุกทั้งบ้าน', subEn: 'Get the whole family moving', names: ['Mario Kart 8 Deluxe', 'Super Mario Bros. Wonder', 'Nintendo Switch Sport', 'Animal Crossing', 'RingFit Adventure'] },
      { id: 's1-solo', icon: 'solo', th: 'เล่นคนเดียว เนื้อเรื่องดี', en: 'Great solo adventures', metaTh: '1 คน', metaEn: '1 player', subTh: 'โลกกว้าง เล่นได้ยาว', subEn: 'Big worlds, long play', names: ['The Legend of Zelda : Tears of the Kingdom', 'Pokemon Legends Arceus', 'Hogwarts Legacy', 'Persona 5 Royal', 'Hollow Knight'] },
    ],
    ps5: [
      { id: 'ps5-friends', icon: 'party', th: 'แก๊งเพื่อนแข่งกัน', en: 'Friends head to head', metaTh: '2–4 คน', metaEn: '2–4 players', subTh: 'บอล ต่อย แข่งรถ', subEn: 'Football, fighting, racing', names: ['EA Sport FC 26 (Fifa 26)', 'Tekken 8', 'Gran Turismo 7', 'Super Bomberman R', 'Overcooked 2'] },
      { id: 'ps5-two', icon: 'two', th: 'เล่น 2 คนกับแฟน', en: 'Two of you', metaTh: '2 คน', metaEn: '2 players', subTh: 'ต้องช่วยกันถึงจะผ่าน', subEn: 'Win only as a team', names: ['Split Ficiton', 'It Take Two', 'Little Nightmares 3', 'Overcooked All You Can Eat', 'Human : Fall Flat'] },
      { id: 'ps5-family', icon: 'family', th: 'ครอบครัวมีเด็ก', en: 'Family with kids', metaTh: '1–4 คน', metaEn: '1–4 players', subTh: 'น่ารัก เล่นง่าย', subEn: 'Cute and easy', names: ['Astro Bot', 'Sackboy : A Big Advanture', 'Lego 2K Drive', 'Overcooked 2', 'Rayman Legends'] },
      { id: 'ps5-solo', icon: 'solo', th: 'เล่นคนเดียว เนื้อเรื่องดี', en: 'Great solo stories', metaTh: '1 คน', metaEn: '1 player', subTh: 'เกมดังที่คนพูดถึง', subEn: 'The ones everyone talks about', names: ['Ghos of Yotei', 'Spiderman 2', 'God of war : Ragnarok', 'Black Myth: Wukong', 'The Last Of Us Part 2 : Remastered'] },
      { id: 'ps5-horror', icon: 'horror', th: 'สายสยองขวัญ', en: 'Horror night', metaTh: '1 คน', metaEn: '1 player', subTh: 'ปิดไฟเล่น', subEn: 'Lights off', names: ['Resident Evil Requiem', 'Silent Hill f', 'Resident Evil 4 Remake + Separate way', 'Until Dawn', 'Dead Space Remake'] },
    ],
    ps4: [
      { id: 'ps4-friends', icon: 'party', th: 'แก๊งเพื่อนแข่งกัน', en: 'Friends head to head', metaTh: '2–4 คน', metaEn: '2–4 players', subTh: 'บอล ต่อย แข่งรถ', subEn: 'Football, fighting, racing', names: ['EA Sport FC 26 (Fifa 26)', 'Tekken 7', 'Gran Turismo 7', 'Overcooked 2', 'Rocket League'] },
      { id: 'ps4-two', icon: 'two', th: 'เล่น 2 คนกับแฟน', en: 'Two of you', metaTh: '2 คน', metaEn: '2 players', subTh: 'ต้องช่วยกันถึงจะผ่าน', subEn: 'Win only as a team', names: ['It Take Two', 'Overcooked All You Can Eat', 'Human : Fall Flat', 'Rayman Legends'] },
      { id: 'ps4-solo', icon: 'solo', th: 'เล่นคนเดียว เนื้อเรื่องดี', en: 'Great solo stories', metaTh: '1 คน', metaEn: '1 player', subTh: 'เกมดังที่คนพูดถึง', subEn: 'The ones everyone talks about', names: ['God of war : Ragnarok', 'Red Dead Redemption 2', 'Spiderman : Miles Molares', 'Horizon Forbidden West', 'The Last of Us'] },
    ],
    meta: [
      { id: 'meta-first', icon: 'solo', th: 'ลอง VR ครั้งแรก', en: 'First time in VR', metaTh: 'ผลัดกันเล่น', metaEn: 'Take turns', subTh: 'เข้าใจง่าย ว้าวตั้งแต่นาทีแรก', subEn: 'Easy, wow from minute one', names: ['Beat Saber', "Richie's Plank Experience", 'The Climb', 'Vacation Simulator', 'Fruit Ninja'] },
      { id: 'meta-friends', icon: 'party', th: 'เล่นกับเพื่อน', en: 'With friends', metaTh: 'ผลัดกัน / ออนไลน์', metaEn: 'Turns / online', subTh: 'คนดูก็สนุก', subEn: 'Fun to watch too', names: ['Beat Saber', 'Walkabout Mini Golf', 'Among US VR', 'Sports Scramble', 'Fruit Ninja'] },
      { id: 'meta-fit', icon: 'sports', th: 'ออกกำลังกาย', en: 'Workout', metaTh: '1 คน', metaEn: '1 player', subTh: 'เหงื่อออกแบบไม่รู้ตัว', subEn: 'Sweat without noticing', names: ['FitXR', 'Beat Saber', 'Synth Riders', 'Creed: Rise to Glory'] },
    ],
  };

  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

  /**
   * The packs for one console, each with the catalogue's games it found. A
   * pack names its games by id (saved from Admin) or by name (the built-in
   * defaults). `source` is the Admin's saved packs when there are any.
   */
  function packsFor(platformId, pool, source) {
    const list = source && Array.isArray(source[platformId]) ? source[platformId] : (source ? [] : (PACKS[platformId] || []));
    return list.map((pack) => {
      const found = [];
      for (const id of pack.gameIds || []) {
        const g = pool.find((x) => String(x.id) === String(id));
        if (g && !found.includes(g)) found.push(g);
      }
      for (const name of pack.names || []) {
        const g = pool.find((x) => norm(x.name) === norm(name));
        if (g && !found.includes(g)) found.push(g);
      }
      return { ...pack, games: found };
    }).filter((pack) => pack.games.length >= MIN_PACK);
  }

  const MIN_PACK = 2;
  const MAX_PACK = 10;
  const PACK_ICONS = ['party', 'two', 'family', 'solo', 'racing', 'sports', 'fighting', 'horror'];
  const text = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]+/g, ' ').trim().slice(0, max);

  /**
   * The Admin's packs file (ajgame-packs.json in the catalogue Gist), checked:
   * known consoles only, at most 12 packs each, 10 games a pack, short text.
   * Returns null when the file is missing or unusable, so the defaults show.
   */
  function normalizePacks(data) {
    const byConsole = data && typeof data === 'object' && data.packs && typeof data.packs === 'object' ? data.packs : null;
    if (!byConsole) return null;
    const out = {};
    for (const [pid, list] of Object.entries(byConsole)) {
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(pid) || !Array.isArray(list)) continue;
      out[pid] = list.slice(0, 12).map((raw, i) => {
        const ids = [...new Set((Array.isArray(raw && raw.gameIds) ? raw.gameIds : []).map((x) => text(x, 40)).filter((x) => /^[A-Za-z0-9_-]+$/.test(x)))].slice(0, MAX_PACK);
        return {
          id: /^[A-Za-z0-9_-]{1,40}$/.test(String(raw && raw.id)) ? String(raw.id) : `${pid}-${i + 1}`,
          icon: PACK_ICONS.includes(raw && raw.icon) ? raw.icon : 'party',
          th: text(raw && raw.th, 40), en: text(raw && raw.en, 40),
          metaTh: text(raw && raw.metaTh, 20), metaEn: text(raw && raw.metaEn, 20),
          subTh: text(raw && raw.subTh, 60), subEn: text(raw && raw.subEn, 60),
          gameIds: ids,
        };
      }).filter((pack) => (pack.th || pack.en) && pack.gameIds.length);
    }
    return out;
  }

  /** The built-in packs as the Admin starts editing them: by game id, for the games this catalogue has. */
  function defaultPacksAsIds(allGames, inPlatform) {
    const out = {};
    for (const pid of Object.keys(PACKS)) {
      const pool = allGames.filter((g) => inPlatform(g, pid));
      out[pid] = packsFor(pid, pool).map(({ games: found, names, ...pack }) => ({ ...pack, gameIds: found.map((g) => String(g.id)) }));
    }
    return out;
  }

  /** The words that point at an occasion (Thai and English). */
  const WORDS = [
    ['family', /เด็ก|ลูก|ครอบครัว|ที่บ้าน|พ่อแม่|หลาน|kid|child|family|son|daughter/i],
    ['two', /แฟน|คู่|สองคน|2\s*คน|couple|partner|girlfriend|boyfriend|wife|husband|two of us|2 players?/i],
    ['solo', /คนเดียว|เล่นเดี่ยว|เนื้อเรื่อง|solo|alone|by myself|single player|story/i],
    ['party', /ปาร์ตี้|ปาร์ตี|เพื่อน|สังสรรค์|ปีใหม่|วันเกิด|party|friends|group|celebrat|new year|birthday/i],
    ['racing', /แข่งรถ|รถ|racing|race|car/i],
    ['sports', /กีฬา|ฟุตบอล|บอล|บาส|มวย|ออกกำลัง|sport|football|soccer|basketball|fitness|workout/i],
    ['fighting', /ต่อสู้|ต่อย|fight|fighting|beat/i],
    ['horror', /ผี|สยอง|น่ากลัว|horror|scary|spooky/i],
  ];

  /**
   * Phase 3 without the AI: occasions from the customer's words, the number of
   * players if they said one, then the shop's own order. Always answers.
   */
  function localSuggest(query, pool, lang) {
    const text = String(query || '');
    const people = (() => {
      const m = text.match(/(\d{1,2})\s*(คน|people|players?|ppl|of us)/i);
      return m ? Number(m[1]) : 0;
    })();
    const occ = WORDS.filter(([, re]) => re.test(text)).map(([id]) => id);
    if (people >= 3 && !occ.includes('party') && !occ.includes('family')) occ.unshift('party');
    if (people === 2 && !occ.includes('two')) occ.unshift('two');
    if (people === 1 && !occ.includes('solo')) occ.unshift('solo');
    const fits = (g) => !people || !maxPlayers(g) || maxPlayers(g) >= Math.min(people, 4);
    let list = pool.filter((g) => occ.every((id) => matches(id, g)) && fits(g));
    if (list.length < 3 && occ.length > 1) list = pool.filter((g) => matches(occ[0], g) && fits(g));
    // Games that take the whole group first, then other known counts, then the rest.
    const rank = (g) => (people && maxPlayers(g) >= people ? 0 : maxPlayers(g) ? 1 : 2);
    const ordered = list.map((g, i) => [rank(g), i, g]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
    const picks = (ordered.length ? ordered : pool).slice(0, 4);
    const en = lang === 'en';
    const labels = occ.map((id) => { const o = occasionById(id); return o ? (en ? o.en : o.th) : ''; }).filter(Boolean);
    const intro = ordered.length && labels.length
      ? (en ? `From your words: ${labels.join(', ')}` : `AJ เลือกจากคำที่พิมพ์: ${labels.join(', ')}`)
      : (en ? 'Tell us how many people and what you like, e.g. "4 friends, racing"' : 'ลองบอกเพิ่มว่าเล่นกี่คน ชอบแนวไหน เช่น "เพื่อน 4 คน ชอบแข่งรถ"');
    return {
      intro,
      local: true,
      picks: picks.map((g) => {
        const p = playersLabel(g);
        // A genre in the reader's language: Thai tags read wrong in an English answer.
        const genre = genreOf(g).find((x) => !/^เล่น/.test(x) && (!en || !/[\u0E00-\u0E7F]/.test(x))) || '';
        return { id: String(g.id), reason: [p ? (en ? `${p} players` : `เล่นได้ ${p} คน`) : '', genre].filter(Boolean).join(' · ') };
      }),
    };
  }

  const api = { OCCASIONS, PACKS, PACK_ICONS, MIN_PACK, MAX_PACK, maxPlayers, playersLabel, matches, packsFor, normalizePacks, defaultPacksAsIds, localSuggest };
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  /* ===================== the page ===================== */
  // The page script's top-level functions and `let` bindings are reachable by
  // name here (same global scope); the wrappers below replace the globals.
  /* global games, platforms, currentLang, activePlatformTab, pickActivePlatform, pickedGames, MAX_PICK,
     gameMatchesPlatform, escHtml, isGameUnavailable, GAME_API_BASE */

  const en = () => (typeof currentLang !== 'undefined' && currentLang === 'en');
  const esc = (s) => (typeof escHtml === 'function' ? escHtml(s) : String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`));
  const t = (th, enText) => (en() ? enText : th);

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
    pack: '<path d="M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
  };
  const svg = (name, size, sw = 1.8) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  const style = document.createElement('style');
  style.textContent = `
  .ajh-pill{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;border:0;border-radius:999px;padding:6px 12px;font:inherit;font-size:12.5px;font-weight:700;line-height:1.2;color:#fff;background:linear-gradient(90deg,var(--accent,#c00),#e2462b);box-shadow:0 2px 8px rgba(204,0,0,.28);cursor:pointer;white-space:nowrap}
  .ajh-pill:focus-visible,.ajh-opt:focus-visible,.ajh-chip:focus-visible{outline:2px solid #111;outline-offset:2px}
  #catalog-helper .ajh-line{max-width:780px;margin:0 auto 12px;padding:0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
  #pick-helper .ajh-line{display:flex;flex-wrap:wrap;gap:6px;padding:6px 12px 0}
  #pick-helper:empty,#pick-helper .ajh-line:empty{display:none}
  .ajh-active{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #f3d48a;background:#fff6df;color:#7a4a00;border-radius:999px;padding:4px 5px 4px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
  .ajh-active i{display:inline-flex;width:18px;height:18px;border-radius:50%;background:#fff;align-items:center;justify-content:center;color:#555;font-style:normal}
  .ajh-dim{position:fixed;inset:0;z-index:2500;background:rgba(0,0,0,.4);opacity:0;transition:opacity .18s}
  .ajh-sheet{position:fixed;left:50%;bottom:0;z-index:2501;width:100%;max-width:560px;max-height:82vh;max-height:82dvh;display:flex;flex-direction:column;background:#fff;color:#222;border-radius:18px 18px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.18);transform:translate(-50%,100%);transition:transform .22s ease;font-size:13px}
  .ajh-open .ajh-dim{opacity:1}.ajh-open .ajh-sheet{transform:translate(-50%,0)}
  .ajh-sheet.kb{border-radius:16px;transition:none}.ajh-sheet.kb .ajh-grab{display:none}.ajh-sheet.kb .ajh-sh-b{padding-bottom:12px}
  .ajh-grab{width:40px;height:4px;border-radius:4px;background:#ddd;margin:8px auto 2px;flex:0 0 auto}
  .ajh-sh-h{display:flex;align-items:center;gap:8px;padding:6px 14px 10px;border-bottom:1px solid #f0f0f0;flex:0 0 auto}
  .ajh-sh-h b{display:block;font-size:15px;line-height:1.3}.ajh-sh-h small{display:block;font-size:12px;color:#777}
  .ajh-sh-h .grow{flex:1;min-width:0}
  .ajh-round{flex:0 0 auto;width:32px;height:32px;border:0;border-radius:50%;background:#f2f2f2;color:#444;display:flex;align-items:center;justify-content:center;cursor:pointer}
  .ajh-sh-b{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px calc(16px + env(safe-area-inset-bottom));flex:1 1 auto}
  .ajh-opt{width:100%;display:flex;align-items:center;gap:12px;text-align:left;font:inherit;color:#222;border-radius:14px;padding:12px;margin-bottom:8px;border:1.5px solid;cursor:pointer}
  .ajh-opt .ico{flex:0 0 auto;width:38px;height:38px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center}
  .ajh-opt b{display:block;font-size:14px}.ajh-opt small{display:block;font-size:12px;color:#666;margin-top:1px}
  .ajh-opt .go{margin-left:auto;color:#999;flex:0 0 auto}
  .ajh-opt.occ{background:#fff6df;border-color:#f3d48a}.ajh-opt.occ .ico{color:#b7791f}
  .ajh-opt.pack{background:#e9f8ee;border-color:#a8dfb8}.ajh-opt.pack .ico{color:#1f8a4c}
  .ajh-opt.ask{background:#e3f6f6;border-color:#9fd9d9}.ajh-opt.ask .ico{color:#137a7f}
  .ajh-chips{display:flex;flex-wrap:wrap;gap:8px}
  .ajh-chip{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #ddd;border-radius:999px;padding:8px 12px;font:inherit;font-size:13px;background:#fafafa;color:#333;cursor:pointer}
  .ajh-chip .n{font-size:11px;color:#888;font-family:'DM Mono',monospace}
  .ajh-chip.on{background:var(--accent,#c00);border-color:var(--accent,#c00);color:#fff;font-weight:700}.ajh-chip.on .n{color:#fff;opacity:.85}
  .ajh-chip:disabled{opacity:.4;cursor:default}
  .ajh-hint{font-size:12px;color:#777;margin:0 2px 10px}
  .ajh-wide{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:12px;border:1.5px solid #ddd;border-radius:10px;padding:9px;background:#fff;font:inherit;font-size:13px;font-weight:700;color:#444;cursor:pointer}
  .ajh-card{border:1.5px solid #eee;border-radius:12px;padding:10px;background:#fff;display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
  .ajh-card.picked{border-color:#a8dfb8;background:#f6fcf8}
  .ajh-card-top{display:flex;justify-content:space-between;gap:6px;align-items:baseline}
  .ajh-card-top b{font-size:14px;line-height:1.25;display:inline-flex;align-items:center;gap:5px}.ajh-card-top span{font-size:11px;color:#888;white-space:nowrap}
  .ajh-card-sub{font-size:12px;color:#777;line-height:1.3}
  .ajh-thumbs{display:flex;flex-wrap:wrap;gap:5px}
  .ajh-thumbs span{position:relative;display:block}
  .ajh-thumbs img,.ajh-thumbs i{width:40px;height:54px;border-radius:6px;object-fit:cover;background:#eee;display:block}
  .ajh-thumbs span.in::after{content:'';position:absolute;inset:0;border-radius:6px;box-shadow:inset 0 0 0 2px #1f8a4c}
  .ajh-add{display:flex;align-items:center;justify-content:center;gap:5px;border:0;border-radius:9px;padding:9px 8px;background:var(--accent,#c00);color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
  .ajh-add.done{background:#e9f8ee;color:#1f7a45}
  .ajh-add.remove{background:#fff;color:var(--accent,#c00);border:1.5px solid var(--accent,#c00)}
  .ajh-in{display:flex;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:700;color:#1f7a45}
  .ajh-link{border:0;background:none;color:var(--accent,#c00);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;padding:4px}
  .ajh-select{width:100%;margin-bottom:10px;border:1.5px solid #ddd;border-radius:10px;padding:8px;font:inherit;font-size:13px;background:#fff}
  .ajh-ask{display:flex;gap:6px}
  .ajh-ask input{flex:1;min-width:0;border:1.5px solid #ddd;border-radius:10px;padding:10px;font:inherit;font-size:16px}
  .ajh-ask input:focus{outline:none;border-color:var(--accent,#c00)}
  .ajh-ask button{flex:0 0 auto;border:0;border-radius:10px;padding:0 14px;background:var(--accent,#c00);color:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
  .ajh-ask button:disabled{opacity:.6}
  .ajh-examples{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  .ajh-example{border:1px dashed #bbb;border-radius:999px;padding:5px 10px;font:inherit;font-size:12px;color:#555;background:#fff;cursor:pointer}
  .ajh-intro{font-size:13px;color:#333;margin:12px 2px 6px;line-height:1.4}
  .ajh-res{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;border:1.5px solid #eee;border-radius:12px;padding:8px;background:#fff;margin-bottom:8px}
  .ajh-res img,.ajh-res i{width:44px;height:58px;border-radius:6px;object-fit:cover;background:#eee;display:block}
  .ajh-res b{display:block;font-size:13px;line-height:1.25}
  .ajh-res p{margin:2px 0 0;font-size:12px;color:#555;line-height:1.35}
  .ajh-res .ajh-add{padding:7px 10px;font-size:12px;white-space:nowrap}
  .ajh-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px;font-size:11px;color:#999}
  .ajh-badge{position:absolute;top:6px;left:6px;z-index:3;display:inline-flex;align-items:center;gap:3px;background:rgba(0,0,0,.72);color:#fff;font-size:10.5px;font-weight:700;line-height:1;padding:4px 7px;border-radius:999px;pointer-events:none}
  .pick-card-media .ajh-badge{top:auto;bottom:6px}
  .ajh-list-badge{flex-shrink:0;display:inline-flex;align-items:center;gap:3px;font-size:10.5px;color:#777;font-weight:700}
  #tab-packs .ajhp-card{margin-top:10px}
  #tab-packs .ajhp-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px}
  #tab-packs .ajhp-count{font-size:12px;color:#666}#tab-packs .ajhp-count.warn{color:#b45309;font-weight:700}
  #tab-packs .ajhp-tools{margin-left:auto;display:flex;gap:6px}
  #tab-packs .ajhp-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}
  @media (max-width:560px){#tab-packs .ajhp-grid{grid-template-columns:1fr}}
  #tab-packs .ajhp-games{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}
  #tab-packs .ajhp-game{display:inline-flex;align-items:center;gap:6px;border:1px solid #ddd;border-radius:10px;padding:3px 4px 3px 3px;font-size:12.5px;background:#fff}
  #tab-packs .ajhp-game.gone{border-color:#f59e0b;background:#fffbeb}
  #tab-packs .ajhp-game img{width:24px;height:32px;object-fit:cover;border-radius:4px}
  #tab-packs .ajhp-game button{border:0;background:#f2f2f2;border-radius:6px;width:22px;height:22px;cursor:pointer}
  #tab-packs .ajhp-results{display:flex;flex-direction:column;gap:4px;margin-top:4px}
  #tab-packs .ajhp-result{display:flex;align-items:center;gap:8px;border:1px solid #eee;border-radius:8px;background:#fff;padding:4px 8px;font:inherit;font-size:13px;cursor:pointer;text-align:left}
  #tab-packs .ajhp-result img{width:24px;height:32px;object-fit:cover;border-radius:4px}
  #tab-packs .ajhp-result b{margin-left:auto;color:var(--accent,#c00)}
  #tab-packs .ajhp-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  #tab-packs .ajhp-status{margin-top:8px;font-size:13px;font-weight:700}
  #tab-packs .ajhp-status.ok{color:#1f7a45}#tab-packs .ajhp-status.warn{color:#b45309}#tab-packs .ajhp-status.error{color:#c00}
  `;
  document.head.appendChild(style);

  /* ---------- state ---------- */
  let savedPacks = null; // the Admin's packs (ajgame-packs.json), once loaded
  const state = {
    catalog: { occasion: '', query: '', answer: null, loading: false, platform: '' },
    picker: { occasion: '', query: '', answer: null, loading: false, platform: '' },
  };
  const sheet = { scope: '', view: '' }; // the one open sheet, if any
  const allGames = () => (typeof games === 'undefined' ? [] : games);
  const platformList = () => (typeof platforms === 'undefined' ? [] : platforms);
  const poolFor = (pid) => allGames().filter((g) => !pid || pid === 'all' || gameMatchesPlatform(g, pid));
  const gameById = (id) => allGames().find((g) => String(g.id) === String(id));
  const platformName = (pid) => (platformList().find((p) => p.id === pid) || {}).name || pid;
  const playable = () => platformList().filter((p) => poolFor(p.id).length);
  /** The console a tool works on: the picker's, else the catalogue tab, else the one chosen in the sheet. */
  function scopePlatform(scope) {
    if (scope === 'picker') return typeof pickActivePlatform !== 'undefined' ? pickActivePlatform : '';
    const tab = typeof activePlatformTab === 'undefined' ? 'all' : activePlatformTab;
    return tab && tab !== 'all' ? tab : '';
  }
  /** Where packs and Ask AJ look: the scope's console, else the console chosen in the sheet, else the first. */
  function toolPlatform(scope) {
    const fixed = scopePlatform(scope);
    if (fixed) return fixed;
    const chosen = state[scope].platform;
    return playable().some((p) => p.id === chosen) ? chosen : ((playable()[0] || {}).id || '');
  }
  const picked = () => (typeof pickedGames === 'undefined' ? [] : pickedGames);
  const cap = () => (typeof MAX_PICK === 'undefined' ? 10 : MAX_PICK);
  const toast = (msg) => { try { if (typeof showToast === 'function') showToast(msg); } catch (e) { /* no toast */ } };
  const occLabel = (o) => (en() ? o.en : o.th);

  /* ---------- the entry: one pill, plus a chip while a filter is on ---------- */
  const pillHtml = (scope) => `<button type="button" class="ajh-pill" data-ajh-pill="${scope}" aria-haspopup="dialog" onclick="ajhOpen('${scope}')">${svg('spark', 15, 2)}<span>${t('ให้ AJ ช่วยเลือก', 'Let AJ help')}</span></button>`;
  function activeHtml(scope) {
    const o = occasionById(state[scope].occasion);
    if (!o) return '';
    return `<button type="button" class="ajh-active" onclick="ajhOccasion('${scope}','')" aria-label="${esc(t(`ยกเลิกตัวกรอง ${o.th}`, `Clear the ${o.en} filter`))}">${svg(o.id, 13)}<span>${esc(t(`เล่นกับใคร: ${o.th}`, `Playing: ${o.en}`))}</span><i>${svg('close', 10, 2.6)}</i></button>`;
  }

  function ensureAfter(id, after) {
    let host = document.getElementById(id);
    if (!host && after) {
      host = document.createElement('div');
      host.id = id;
      after.insertAdjacentElement('afterend', host);
    }
    return host;
  }
  function renderCatalog() {
    const host = ensureAfter('catalog-helper', document.querySelector('.inline-search-bar'));
    if (host) host.innerHTML = `<div class="ajh-line">${pillHtml('catalog')}${activeHtml('catalog')}</div>`;
    if (sheet.scope === 'catalog') renderSheet();
  }
  function renderPicker() {
    const row = document.querySelector('#pick-search-filter .pick-filter-sort');
    if (row) {
      let pill = row.querySelector('[data-ajh-pill]');
      if (!pill) { row.insertAdjacentHTML('afterbegin', pillHtml('picker')); pill = row.querySelector('[data-ajh-pill]'); }
      else pill.outerHTML = pillHtml('picker');
    }
    const host = ensureAfter('pick-helper', document.getElementById('pick-search-filter'));
    const bar = document.getElementById('pick-search-filter');
    const open = typeof pickActivePlatform !== 'undefined' && pickActivePlatform && bar && bar.style.display !== 'none';
    if (host) host.innerHTML = open && state.picker.occasion ? `<div class="ajh-line">${activeHtml('picker')}</div>` : '';
    if (sheet.scope === 'picker') renderSheet();
  }

  /* ---------- the sheet ---------- */
  let lastFocus = null;
  function sheetRoot() {
    let rootEl = document.getElementById('ajh-sheet-root');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'ajh-sheet-root';
      rootEl.hidden = true;
      rootEl.innerHTML = '<div class="ajh-dim" onclick="ajhClose()"></div><div class="ajh-sheet" role="dialog" aria-modal="true" aria-labelledby="ajh-sheet-title"></div>';
      document.body.appendChild(rootEl);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.scope) root.ajhClose(); });
    }
    return rootEl;
  }

  function renderSheet() {
    if (!sheet.scope) return;
    const scope = sheet.scope;
    const box = sheetRoot().querySelector('.ajh-sheet');
    const titles = {
      home: [t('ไม่รู้จะเลือกเกมไหน? ให้ AJ ช่วยเลือก', 'Not sure what to pick? Let AJ help'), t('เลือกได้ 1 วิธี', 'Choose one way')],
      occasion: [t('เล่นกับใคร?', 'Who are you playing with?'), t('กดแล้วเกมด้านหลังจะถูกกรองให้', 'Tap one to filter the games')],
      packs: [t('แพ็คเกมพร้อมเล่น', 'Ready-made packs'), t('ร้านจัดให้แล้ว กดครั้งเดียวได้ครบ แก้ทีหลังได้', 'Picked by the shop · add in one tap, change any time')],
      ask: [t('บอก AJ ว่าอยากเล่นแบบไหน', 'Tell AJ what you’d like'), t('พิมพ์ได้เลย ไทยหรืออังกฤษ', 'Type in Thai or English')],
    };
    const [title, sub] = titles[sheet.view] || titles.home;
    const fixed = scopePlatform(scope);
    const consoleLine = fixed ? `${esc(platformName(fixed))} · ` : '';
    const back = sheet.view !== 'home'
      ? `<button type="button" class="ajh-round" aria-label="${t('ย้อนกลับ', 'Back')}" onclick="ajhView('home')">${svg('left', 16, 2.4)}</button>` : '';
    let body = '';
    if (sheet.view === 'occasion') body = occasionView(scope);
    else if (sheet.view === 'packs') body = packsView(scope);
    else if (sheet.view === 'ask') body = askView(scope);
    else body = homeView(scope);
    const keep = box.querySelector('.ajh-sh-b');
    const scrollTop = keep && box.dataset.view === sheet.view ? keep.scrollTop : 0;
    box.dataset.view = sheet.view;
    box.innerHTML = `<div class="ajh-grab"></div><div class="ajh-sh-h">${back}<div class="grow"><b id="ajh-sheet-title">${title}</b><small>${consoleLine}${sub}</small></div><button type="button" class="ajh-round" aria-label="${t('ปิด', 'Close')}" onclick="ajhClose()">${svg('close', 14, 2.4)}</button></div><div class="ajh-sh-b">${body}</div>`;
    box.querySelector('.ajh-sh-b').scrollTop = scrollTop;
  }

  function homeView(scope) {
    const o = occasionById(state[scope].occasion);
    const opt = (view, cls, icon, title, sub) => `<button type="button" class="ajh-opt ${cls}" onclick="ajhView('${view}')"><span class="ico">${svg(icon, 20)}</span><span><b>${title}</b><small>${sub}</small></span><span class="go">${svg('right', 16, 2.2)}</span></button>`;
    return opt('occasion', 'occ', 'party', t('เล่นกับใคร', 'Who’s playing'), o ? esc(t(`ตอนนี้: ${o.th}`, `Now: ${o.en}`)) : t('ปาร์ตี้ · 2 คน · ครอบครัว · คนเดียว · แข่งรถ…', 'Party · two · family · solo · racing…'))
      + opt('packs', 'pack', 'pack', t('แพ็คเกมพร้อมเล่น', 'Ready-made packs'), t('ร้านจัดให้แล้ว กดครั้งเดียวได้ครบ', 'Picked by the shop, added in one tap'))
      + opt('ask', 'ask', 'spark', t('บอก AJ ว่าอยากเล่นแบบไหน', 'Tell AJ what you like'), t('พิมพ์ได้เลย เช่น "เพื่อน 4 คน ชอบแข่งรถ"', 'Type it, e.g. "4 friends, racing"'));
  }

  function occasionView(scope) {
    const pid = scopePlatform(scope);
    const pool = poolFor(pid || 'all');
    const current = state[scope].occasion;
    const chips = OCCASIONS.map((o) => {
      const n = pool.filter(o.test).length;
      const on = current === o.id;
      return `<button type="button" class="ajh-chip${on ? ' on' : ''}" data-occ="${o.id}" ${n || on ? '' : 'disabled'} aria-pressed="${on}" onclick="ajhOccasion('${scope}','${o.id}')">${svg(o.id, 15)}<span>${occLabel(o)}</span><span class="n">${n}</span></button>`;
    }).join('');
    const clear = current ? `<button type="button" class="ajh-wide" onclick="ajhOccasion('${scope}','')">${svg('close', 13, 2.4)}${t('ดูเกมทั้งหมด (ยกเลิกตัวกรอง)', 'Show all games (clear the filter)')}</button>` : '';
    return `<div class="ajh-hint">${t('ตัวเลข = จำนวนเกมที่มีให้เลือก', 'Numbers = games you can pick from')}</div><div class="ajh-chips">${chips}</div>${clear}`;
  }

  function consoleSelect(scope) {
    if (scopePlatform(scope)) return '';
    const target = toolPlatform(scope);
    return `<select class="ajh-select" aria-label="${t('เครื่องเกม', 'Console')}" onchange="ajhPlatform('${scope}',this.value)">${playable().map((p) => `<option value="${esc(p.id)}"${p.id === target ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>`;
  }

  function packsView(scope) {
    const pid = toolPlatform(scope);
    const cards = pid ? packsFor(pid, poolFor(pid), savedPacks).map((pack) => packCard(scope, pid, pack)).join('') : '';
    return consoleSelect(scope) + (cards || `<div class="ajh-hint">${t('ยังไม่มีแพ็คเกมสำหรับเครื่องนี้', 'No packs for this console yet')}</div>`);
  }

  function packCard(scope, pid, pack) {
    const ids = pack.games.map((g) => String(g.id));
    const have = ids.filter((id) => picked().includes(id)).length;
    const inPicker = scope === 'picker';
    const all = inPicker && have === ids.length;
    const some = inPicker && have > 0 && !all;
    const thumbs = pack.games.map((g) => `<span class="${inPicker && picked().includes(String(g.id)) ? 'in' : ''}">${g.imgUrl ? `<img src="${esc(g.imgUrl)}" alt="${esc(g.name)}" title="${esc(g.name)}" loading="lazy">` : '<i></i>'}</span>`).join('');
    const call = (action) => `ajhPack('${scope}','${esc(pid)}','${esc(pack.id)}','${action}')`;
    let buttons;
    if (all) {
      buttons = `<div class="ajh-in">${svg('check', 13, 2.4)}${t('อยู่ในรายการแล้ว', 'In your list')}</div><button type="button" class="ajh-add remove" onclick="${call('remove')}">${svg('close', 13, 2.4)}${t(`เอาแพ็คนี้ออก (${ids.length} เกม)`, `Remove this pack (${ids.length})`)}</button>`;
    } else if (some) {
      buttons = `<button type="button" class="ajh-add" onclick="${call('add')}">${svg('plus', 14, 2.4)}${t(`เพิ่มอีก ${ids.length - have} เกม`, `Add ${ids.length - have} more`)}</button><button type="button" class="ajh-link" onclick="${call('remove')}">${t(`เอา ${have} เกมของแพ็คนี้ออก`, `Remove the ${have} from this pack`)}</button>`;
    } else {
      buttons = `<button type="button" class="ajh-add" onclick="${call('add')}">${svg('plus', 14, 2.4)}${inPicker ? t(`เพิ่มทั้งแพ็ค (${ids.length} เกม)`, `Add the whole pack (${ids.length})`) : t(`เลือกแพ็คนี้ (${ids.length} เกม)`, `Pick this pack (${ids.length})`)}</button>`;
    }
    const name = (en() ? pack.en : pack.th) || pack.th || pack.en;
    const sub = (en() ? pack.subEn : pack.subTh) || '';
    const meta = (en() ? pack.metaEn : pack.metaTh) || '';
    return `<div class="ajh-card${all ? ' picked' : ''}" data-pack="${esc(pack.id)}"><div class="ajh-card-top"><b>${svg(pack.icon, 15)} ${esc(name)}</b><span>${esc(meta)}</span></div>${sub ? `<div class="ajh-card-sub">${esc(sub)}</div>` : ''}<div class="ajh-thumbs">${thumbs}</div>${buttons}</div>`;
  }

  const EXAMPLES = [
    ['เพื่อนมา 6 คน ปาร์ตี้ปีใหม่', '6 friends, New Year party'],
    ['เล่นกับแฟน 2 คน ชอบช่วยกัน', 'Two of us, we like co-op'],
    ['ลูก 7 ขวบ เล่นกับพ่อแม่', 'Kid aged 7 with parents'],
    ['เล่นคนเดียว ชอบเนื้อเรื่อง', 'Solo, love a good story'],
  ];

  function askView(scope) {
    const s = state[scope];
    const examples = EXAMPLES.map(([th, enText]) => `<button type="button" class="ajh-example" onclick="ajhExample('${scope}',this.textContent)">${esc(en() ? enText : th)}</button>`).join('');
    let out = '';
    if (s.loading) out = `<div class="ajh-intro" role="status">${t('AJ กำลังเลือกเกมให้…', 'AJ is picking…')}</div>`;
    else if (s.answer) {
      const rows = s.answer.picks.map((p) => resultRow(scope, p)).filter(Boolean).join('');
      const ids = s.answer.picks.map((p) => p.id).filter((id) => gameById(id));
      const missing = ids.filter((id) => !picked().includes(id)).length;
      const addAll = ids.length > 1 && (scope !== 'picker' || missing)
        ? `<button type="button" class="ajh-add" style="width:100%;margin-top:4px" onclick="ajhAddAnswer('${scope}')">${svg('plus', 14, 2.4)}${scope === 'picker' ? t(`เพิ่มที่เหลือ ${missing} เกม`, `Add the other ${missing}`) : t(`เลือกทั้ง ${ids.length} เกม`, `Pick all ${ids.length}`)}</button>` : '';
      out = `<div class="ajh-intro">${esc(s.answer.intro || '')}</div>${rows}${addAll}<div class="ajh-foot"><span>${t('เลือกจากเกมที่ร้านมีจริงเท่านั้น', 'Only games the shop has')}</span><button type="button" class="ajh-link" onclick="ajhAskAgain('${scope}')">${t('ถามใหม่', 'Ask again')}</button></div>`;
    }
    return consoleSelect(scope)
      + `<form class="ajh-ask" onsubmit="event.preventDefault();ajhAsk('${scope}')"><input type="text" maxlength="300" enterkeyhint="search" aria-label="${t('บอก AJ ว่าอยากเล่นแบบไหน', 'Tell AJ what you like')}" value="${esc(s.query)}" placeholder="${t('เช่น เพื่อน 4 คน ชอบแข่งรถ', 'e.g. 4 friends, racing')}" oninput="ajhQuery('${scope}',this.value)"><button type="submit" ${s.loading ? 'disabled' : ''}>${t('ให้ AJ เลือก', 'Ask AJ')}</button></form>`
      + (s.answer || s.loading ? '' : `<div class="ajh-examples">${examples}</div>`)
      + out;
  }

  function resultRow(scope, pick) {
    const g = gameById(pick.id);
    if (!g) return '';
    const inList = picked().includes(String(g.id));
    const label = scope === 'picker'
      ? (inList ? `${svg('check', 13, 2.4)}${t('เพิ่มแล้ว', 'Added')}` : `${svg('plus', 13, 2.4)}${t('เพิ่ม', 'Add')}`)
      : `${svg('plus', 13, 2.4)}${t('เลือก', 'Pick')}`;
    return `<div class="ajh-res">${g.imgUrl ? `<img src="${esc(g.imgUrl)}" alt="" loading="lazy">` : '<i></i>'}<div><b>${esc(g.name)}</b><p>${esc(pick.reason || '')}</p></div><button type="button" class="ajh-add${scope === 'picker' && inList ? ' done' : ''}" aria-pressed="${scope === 'picker' && inList}" onclick="ajhAddGames('${scope}',['${esc(String(g.id))}'],true)">${label}</button></div>`;
  }

  /* ---------- the phone keyboard ---------- */
  // iPhone Safari does not lift a bottom-fixed sheet when the keyboard opens:
  // the keyboard covered the whole sheet, typing included (owner, 17/12). The
  // visual viewport says how much of the screen the keyboard takes; the sheet
  // sits on top of it and shrinks to the room that is left.
  const touchScreen = () => { try { return window.matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
  function fitToKeyboard() {
    const box = document.querySelector('#ajh-sheet-root .ajh-sheet');
    const vv = window.visualViewport;
    if (!box) return;
    if (!sheet.scope || !vv) { box.style.bottom = ''; box.style.maxHeight = ''; box.classList.remove('kb'); return; }
    const layout = document.documentElement.clientHeight || window.innerHeight;
    const covered = Math.max(0, Math.round(layout - (vv.offsetTop + vv.height)));
    const open = covered > 40;
    box.style.bottom = open ? `${covered}px` : '';
    box.style.maxHeight = open ? `${Math.max(180, Math.round(vv.height - 8))}px` : '';
    box.classList.toggle('kb', open);
  }
  let fitting = false;
  function watchKeyboard(on) {
    const vv = window.visualViewport;
    if (!vv || on === fitting) return;
    fitting = on;
    const method = on ? 'addEventListener' : 'removeEventListener';
    vv[method]('resize', fitToKeyboard);
    vv[method]('scroll', fitToKeyboard);
  }
  // The keyboard slides in after the focus; check again as it lands.
  document.addEventListener('focusin', (e) => {
    if (!sheet.scope || !(e.target instanceof Element) || !e.target.closest('#ajh-sheet-root')) return;
    fitToKeyboard(); setTimeout(fitToKeyboard, 120); setTimeout(fitToKeyboard, 400);
  });
  document.addEventListener('focusout', () => { if (sheet.scope) setTimeout(fitToKeyboard, 120); });

  /* ---------- actions ---------- */
  root.ajhOpen = function (scope, view) {
    if (scope !== 'picker' && scope !== 'catalog') return;
    lastFocus = document.activeElement;
    sheet.scope = scope;
    sheet.view = view || 'home';
    const rootEl = sheetRoot();
    rootEl.hidden = false;
    renderSheet();
    document.documentElement.style.overflow = 'hidden';
    watchKeyboard(true);
    fitToKeyboard();
    requestAnimationFrame(() => {
      rootEl.classList.add('ajh-open');
      const first = rootEl.querySelector('.ajh-sh-b button, .ajh-sh-b input');
      if (first) first.focus({ preventScroll: true });
    });
  };
  root.ajhClose = function () {
    if (!sheet.scope) return;
    sheet.scope = '';
    const rootEl = sheetRoot();
    rootEl.classList.remove('ajh-open');
    document.documentElement.style.overflow = '';
    watchKeyboard(false);
    fitToKeyboard();
    setTimeout(() => { if (!sheet.scope) rootEl.hidden = true; }, 230);
    if (lastFocus && document.contains(lastFocus)) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
  };
  root.ajhView = function (view) {
    sheet.view = ['home', 'occasion', 'packs', 'ask'].includes(view) ? view : 'home';
    renderSheet();
    const rootEl = sheetRoot();
    // On a phone the box is shown first and the keyboard opens when it is
    // tapped; a computer goes straight to typing.
    const input = sheet.view === 'ask' && !state[sheet.scope].answer && !touchScreen() ? rootEl.querySelector('.ajh-ask input') : null;
    const target = input || rootEl.querySelector('.ajh-sh-h .ajh-round');
    if (target) target.focus({ preventScroll: true });
  };
  root.ajhPlatform = function (scope, pid) { state[scope].platform = pid; state[scope].answer = null; renderSheet(); };
  root.ajhOccasion = function (scope, id) {
    const s = state[scope];
    s.occasion = s.occasion === id ? '' : (occasionById(id) ? id : '');
    if (scope === 'catalog') {
      root.renderSections();
      const input = document.getElementById('search-input');
      if (typeof root.applySearch === 'function' && input && input.value) root.applySearch();
    } else {
      root.renderPickBody();
    }
    const o = occasionById(s.occasion);
    if (sheet.scope === scope) root.ajhClose();
    if (o) {
      const pid = scopePlatform(scope);
      const n = poolFor(pid || 'all').filter(o.test).length;
      toast(t(`แสดงเฉพาะ ${o.th}: ${n} เกม`, `Showing ${o.en.toLowerCase()}: ${n} game${n === 1 ? '' : 's'}`));
    } else {
      toast(t('แสดงเกมทั้งหมดแล้ว', 'Showing all games'));
    }
  };
  root.ajhQuery = function (scope, value) { state[scope].query = String(value || '').slice(0, 300); };
  root.ajhExample = function (scope, text) { state[scope].query = String(text || ''); root.ajhAsk(scope); };
  root.ajhAskAgain = function (scope) { state[scope].answer = null; renderSheet(); const input = sheetRoot().querySelector('.ajh-ask input'); if (input) { input.focus(); input.select(); } };

  /** Open the picker on a console (from the catalogue), ready to take games. */
  function openPickerOn(pid) {
    root.openPickModal({ platformPending: true });
    root.setPickPlatform(pid);
  }

  /**
   * Add games through the page's own togglePick (the 10-game cap and every
   * rule still apply). From the catalogue this first opens the picker on that
   * console. Returns how many were added and whether the list filled up.
   */
  function addToList(ids) {
    let added = 0; let full = false;
    for (const id of ids) {
      const g = gameById(id);
      if (!g || picked().includes(id) || (typeof isGameUnavailable === 'function' && isGameUnavailable(g))) continue;
      if (picked().length >= cap()) { full = true; break; }
      root.togglePick(id);
      if (picked().includes(id)) added += 1;
    }
    return { added, full };
  }
  const addedMessage = ({ added, full }) => (full
    ? t(`เพิ่มแล้ว ${added} เกม · ครบ ${cap()} เกมแล้ว เอาเกมอื่นออกก่อนถ้าอยากเพิ่ม`, `Added ${added} · your list is full (${cap()})`)
    : (added ? t(`เพิ่มแล้ว ${added} เกม`, `Added ${added} game${added === 1 ? '' : 's'}`) : t('อยู่ในรายการแล้ว', 'Already in your list')));

  root.ajhAddGames = function (scope, ids, single) {
    const list = (ids || []).map(String).filter((id) => gameById(id));
    if (!list.length) return;
    if (scope === 'catalog') {
      openPickerOn(scopePlatform('catalog') || toolPlatform('catalog') || gameById(list[0]).platformId);
      const result = addToList(list);
      root.ajhClose();
      toast(addedMessage(result));
      return;
    }
    if (single && picked().includes(list[0])) {
      root.togglePick(list[0]);
      toast(t('เอาออกแล้ว 1 เกม', 'Removed 1 game'));
      return;
    }
    const result = addToList(list);
    toast(addedMessage(result));
    if (!single || result.full) root.ajhClose();
  };

  /** A pack's button: add the games not yet in the list, or take the whole pack back out. Either way the sheet closes. */
  root.ajhPack = function (scope, pid, packId, action) {
    const pack = packsFor(pid, poolFor(pid), savedPacks).find((p) => p.id === packId);
    if (!pack) return;
    const ids = pack.games.map((g) => String(g.id));
    if (action === 'remove' && scope === 'picker') {
      let removed = 0;
      for (const id of ids) if (picked().includes(id)) { root.togglePick(id); removed += 1; }
      root.ajhClose();
      toast(t(`เอาออกแล้ว ${removed} เกม`, `Removed ${removed} game${removed === 1 ? '' : 's'}`));
      return;
    }
    if (scope === 'catalog') openPickerOn(pid);
    const result = addToList(ids);
    root.ajhClose();
    toast(addedMessage(result));
  };
  root.ajhAddAnswer = function (scope) {
    const answer = state[scope].answer;
    if (answer) root.ajhAddGames(scope, answer.picks.map((p) => p.id));
  };

  root.ajhAsk = async function (scope) {
    const s = state[scope];
    const query = String(s.query || '').trim();
    if (query.length < 2 || s.loading) return;
    const pid = toolPlatform(scope);
    const pool = poolFor(pid).filter((g) => !(typeof isGameUnavailable === 'function' && isGameUnavailable(g)));
    // Put the keyboard away so the answer has the screen.
    const typing = document.activeElement;
    if (typing && typing.matches && typing.matches('.ajh-ask input') && touchScreen()) typing.blur();
    s.loading = true; s.answer = null;
    renderSheet();
    let answer = null;
    try {
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 30000) : null;
      const res = await fetch(`${GAME_API_BASE}/api/game-selection/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, lang: en() ? 'en' : 'th', platform: platformName(pid), games: pool.slice(0, 400).map((g) => ({ id: String(g.id), name: g.name, genre: genreOf(g).slice(0, 6), players: String(g.players || '') })) }),
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (timer) clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      const picks = Array.isArray(data.picks) ? data.picks.filter((p) => pool.some((g) => String(g.id) === String(p.id))) : [];
      if (res.ok && data.ok && picks.length) answer = { intro: String(data.intro || ''), picks };
    } catch (e) { /* the page answers itself below */ }
    s.loading = false;
    s.answer = answer || localSuggest(query, pool, en() ? 'en' : 'th');
    renderSheet();
  };

  /* ---------- player badges ---------- */
  const badge = (label, cls) => `<span class="${cls}" data-ajh-badge>${svg('people', 11)}${label}</span>`;
  function decorate(rootEl, idOf, listRow) {
    if (!rootEl) return;
    rootEl.querySelectorAll(listRow ? '.game-list-row' : '.game-card, .pick-card').forEach((el) => {
      if (el.querySelector('[data-ajh-badge]')) return;
      const g = gameById(idOf(el));
      const label = g ? playersLabel(g) : '';
      if (!label) return;
      const text = en() ? label : `${label} คน`;
      if (listRow) {
        const name = el.querySelector('.game-list-name');
        if (name) name.insertAdjacentHTML('afterend', badge(text, 'ajh-list-badge'));
      } else {
        const target = el.querySelector('.pick-card-media') || el;
        if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
        target.insertAdjacentHTML('afterbegin', badge(text, 'ajh-badge'));
      }
    });
  }
  const trailerId = (el) => ((el.getAttribute('onclick') || '').match(/openTrailer\('([^']+)'\)/) || [])[1];
  const pickId = (el) => el.getAttribute('data-id') || el.getAttribute('data-key') || ((el.getAttribute('onclick') || '').match(/togglePick\('([^']+)'\)/) || [])[1];

  /* ---------- hooks into the page ---------- */
  /** Run `fn` with `games` narrowed to the chosen occasion, then put the full list back. */
  function narrowed(scope, fn, args) {
    const id = state[scope].occasion;
    if (!id || typeof games === 'undefined') return fn.apply(this, args);
    const all = games;
    games = all.filter((g) => matches(id, g));
    try { return fn.apply(this, args); } finally { games = all; }
  }
  function after(name, fn) {
    const original = root[name];
    if (typeof original !== 'function' || original.__ajh) return;
    const wrapped = function () { const out = original.apply(this, arguments); fn(); return out; };
    wrapped.__ajh = true;
    root[name] = wrapped;
  }

  function install() {
    if (typeof games === 'undefined' || typeof root.renderSections !== 'function' || typeof root.renderPickBody !== 'function') return false;
    if (root.renderSections.__ajh) return true;
    const sections = root.renderSections;
    root.renderSections = function () {
      const out = narrowed('catalog', sections, arguments);
      renderCatalog();
      const wrapEl = document.getElementById('game-sections');
      decorate(wrapEl, trailerId, false);
      decorate(wrapEl, trailerId, true);
      return out;
    };
    root.renderSections.__ajh = true;
    const pickBody = root.renderPickBody;
    root.renderPickBody = function () {
      const out = narrowed('picker', pickBody, arguments);
      renderPicker();
      const body = document.getElementById('pick-body');
      decorate(body, pickId, false);
      decorate(body, pickId, true);
      return out;
    };
    root.renderPickBody.__ajh = true;
    after('setPlatformTab', () => { state.catalog.answer = null; renderCatalog(); });
    after('resetPickPlatform', () => { Object.assign(state.picker, { occasion: '', answer: null }); if (sheet.scope === 'picker') root.ajhClose(); renderPicker(); });
    after('closePickModal', () => { if (sheet.scope === 'picker') root.ajhClose(); });
    // The page redraws its own words on a language switch; the pill, the
    // filter chip and an open sheet follow.
    after('toggleLang', () => { renderCatalog(); renderPicker(); renderSheet(); });
    const setPick = root.setPickPlatform;
    root.setPickPlatform = function () {
      Object.assign(state.picker, { occasion: '', answer: null });
      return setPick.apply(this, arguments);
    };
    root.setPickPlatform.__ajh = true;
    installAdminTab();
    loadSavedPacks();
    root.renderSections();
    return true;
  }


  /* ---------- packs from Admin (ajgame-packs.json in the catalogue Gist) ---------- */
  // A file of its own: the catalogue save rewrites ajgame-data.json only, so
  // a game edit can never wipe the packs, and a packs save never touches games.
  const PACKS_FILE = 'ajgame-packs.json';
  const gistIdNow = () => {
    try { if (typeof loadGistConfigFromStorage === 'function') loadGistConfigFromStorage(); } catch (e) { /* no stored config */ }
    return (typeof gistConfig !== 'undefined' && gistConfig.gistId) || (typeof DEFAULT_GIST_ID !== 'undefined' ? DEFAULT_GIST_ID : '');
  };
  function loadSavedPacks() {
    const id = gistIdNow();
    if (!id) return;
    fetch(`https://gist.githubusercontent.com/ajgamerental2021/${encodeURIComponent(id)}/raw/${PACKS_FILE}?_=${Date.now()}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const packs = normalizePacks(data);
        if (!packs) return;
        savedPacks = packs;
        renderCatalog();
        renderPicker();
      })
      .catch(() => { /* the built-in packs stay */ });
  }

  const adminState = { packs: null, pid: '', search: {}, status: '', statusKind: '', saving: false };
  const clone = (x) => JSON.parse(JSON.stringify(x));
  function adminPacks() {
    if (!adminState.packs) adminState.packs = clone(savedPacks || defaultPacksAsIds(allGames(), gameMatchesPlatform));
    return adminState.packs;
  }
  const adminList = () => { const all = adminPacks(); if (!all[adminState.pid]) all[adminState.pid] = []; return all[adminState.pid]; };
  const ICON_TH = { party: 'กลุ่มเพื่อน', two: '2 คน', family: 'ครอบครัว', solo: 'คนเดียว', racing: 'แข่งรถ', sports: 'กีฬา', fighting: 'ต่อสู้', horror: 'สยองขวัญ' };

  function renderPacksAdmin() {
    const host = document.getElementById('tab-packs');
    if (!host) return;
    const choices = platformList().filter((p) => poolFor(p.id).length);
    if (!adminState.pid || !choices.some((p) => p.id === adminState.pid)) adminState.pid = (choices[0] || {}).id || '';
    const list = adminList();
    const field = (i, key, label, value, max) => `<div class="form-row"><label class="form-label">${label}</label><input class="form-input" maxlength="${max}" value="${esc(value || '')}" oninput="ajhPackField(${i},'${key}',this.value)"></div>`;
    const cards = list.map((pack, i) => {
      const gamesHtml = (pack.gameIds || []).map((id, j) => {
        const g = gameById(id);
        return `<span class="ajhp-game${g ? '' : ' gone'}">${g && g.imgUrl ? `<img src="${esc(g.imgUrl)}" alt="">` : ''}<span>${esc(g ? g.name : `${id} (ไม่มีในรายการแล้ว)`)}</span><button type="button" title="เลื่อนขึ้น" onclick="ajhPackGame(${i},${j},'up')" ${j ? '' : 'disabled'}>‹</button><button type="button" title="เอาออก" onclick="ajhPackGame(${i},${j},'remove')">✕</button></span>`;
      }).join('');
      const n = (pack.gameIds || []).length;
      return `<div class="admin-card ajhp-card"><div class="ajhp-head"><b>แพ็คที่ ${i + 1}</b><span class="ajhp-count${n < MIN_PACK ? ' warn' : ''}">${n} เกม${n < MIN_PACK ? ' · ต้องมีอย่างน้อย 2 เกมถึงจะแสดง' : ''}</span>`
        + `<span class="ajhp-tools"><button type="button" class="btn btn-secondary btn-sm" onclick="ajhPackMove(${i},-1)" ${i ? '' : 'disabled'}>ขึ้น</button><button type="button" class="btn btn-secondary btn-sm" onclick="ajhPackMove(${i},1)" ${i < list.length - 1 ? '' : 'disabled'}>ลง</button><button type="button" class="btn btn-danger btn-sm" onclick="ajhPackDelete(${i})">ลบแพ็ค</button></span></div>`
        + `<div class="ajhp-grid">${field(i, 'th', 'ชื่อแพ็ค (ไทย)', pack.th, 40)}${field(i, 'en', 'Pack name (English)', pack.en, 40)}${field(i, 'subTh', 'คำอธิบายสั้น (ไทย)', pack.subTh, 60)}${field(i, 'subEn', 'Short line (English)', pack.subEn, 60)}${field(i, 'metaTh', 'จำนวนคน (ไทย) เช่น 2–4 คน', pack.metaTh, 20)}${field(i, 'metaEn', 'Players (English) e.g. 2–4 players', pack.metaEn, 20)}`
        + `<div class="form-row"><label class="form-label">ไอคอน</label><select class="form-input" onchange="ajhPackField(${i},'icon',this.value)">${PACK_ICONS.map((ic) => `<option value="${ic}"${pack.icon === ic ? ' selected' : ''}>${ICON_TH[ic]}</option>`).join('')}</select></div></div>`
        + `<div class="form-label" style="margin-top:6px">เกมในแพ็ค (ลำดับตามที่แสดง)</div><div class="ajhp-games">${gamesHtml || '<span class="form-hint">ยังไม่มีเกม</span>'}</div>`
        + (n < MAX_PACK ? `<input class="form-input" placeholder="พิมพ์ชื่อเกมเพื่อเพิ่ม…" value="${esc(adminState.search[i] || '')}" oninput="ajhPackSearch(${i},this.value)"><div class="ajhp-results" id="ajhp-results-${i}">${packSearchHtml(i)}</div>` : `<div class="form-hint">ครบ ${MAX_PACK} เกมแล้ว</div>`)
        + '</div>';
    }).join('');
    host.innerHTML = `<div class="admin-card"><div class="admin-card-title">แพ็คเกมพร้อมเล่น</div>`
      + `<div class="form-hint">แพ็คที่ลูกค้ากด "เพิ่มทั้งแพ็ค" ได้ในหน้าเลือกเกม (แถบ "ให้ AJ ช่วยเลือก") แพ็คละ ${MIN_PACK}–${MAX_PACK} เกม บันทึกแล้วลูกค้าเห็นภายในไม่กี่นาที</div>`
      + `<div class="form-row" style="margin-top:10px"><label class="form-label">เครื่องเกม</label><select class="form-input" onchange="ajhPackPlatform(this.value)">${choices.map((p) => `<option value="${esc(p.id)}"${p.id === adminState.pid ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div></div>`
      + cards
      + `<div class="ajhp-actions"><button type="button" class="btn btn-secondary" onclick="ajhPackAdd()">＋ เพิ่มแพ็คใหม่</button><button type="button" class="btn btn-secondary" onclick="ajhPackDefaults()">ใช้แพ็คเริ่มต้นของเครื่องนี้</button><button type="button" class="btn btn-primary" onclick="ajhPacksSave()" ${adminState.saving ? 'disabled' : ''}>${adminState.saving ? 'กำลังบันทึก…' : 'บันทึกแพ็คเกม (ทุกเครื่อง)'}</button></div>`
      + (adminState.status ? `<div class="ajhp-status ${adminState.statusKind}">${esc(adminState.status)}</div>` : '');
  }

  function packSearchHtml(i) {
    const q = norm(adminState.search[i] || '');
    if (q.length < 1) return '';
    const pack = adminList()[i];
    const have = new Set((pack && pack.gameIds) || []);
    const found = poolFor(adminState.pid).filter((g) => !have.has(String(g.id)) && norm(g.name).includes(q)).slice(0, 8);
    if (!found.length) return '<div class="form-hint">ไม่พบเกมนี้ในเครื่องนี้</div>';
    return found.map((g) => `<button type="button" class="ajhp-result" onclick="ajhPackGameAdd(${i},'${esc(String(g.id))}')">${g.imgUrl ? `<img src="${esc(g.imgUrl)}" alt="">` : ''}<span>${esc(g.name)}</span><b>＋</b></button>`).join('');
  }

  const touched = () => { adminState.status = 'ยังไม่ได้บันทึก'; adminState.statusKind = 'warn'; };
  root.ajhPackPlatform = (pid) => { adminState.pid = pid; adminState.search = {}; renderPacksAdmin(); };
  root.ajhPackField = (i, key, value) => {
    const pack = adminList()[i];
    if (!pack || !['th', 'en', 'subTh', 'subEn', 'metaTh', 'metaEn', 'icon'].includes(key)) return;
    pack[key] = String(value || '');
    touched();
    const status = document.querySelector('#tab-packs .ajhp-status');
    if (status) { status.textContent = adminState.status; status.className = 'ajhp-status warn'; }
  };
  root.ajhPackSearch = (i, value) => {
    adminState.search[i] = value;
    const box = document.getElementById(`ajhp-results-${i}`);
    if (box) box.innerHTML = packSearchHtml(i);
  };
  root.ajhPackGameAdd = (i, id) => {
    const pack = adminList()[i];
    if (!pack) return;
    pack.gameIds = pack.gameIds || [];
    if (!pack.gameIds.includes(id) && pack.gameIds.length < MAX_PACK) pack.gameIds.push(id);
    adminState.search[i] = '';
    touched();
    renderPacksAdmin();
  };
  root.ajhPackGame = (i, j, action) => {
    const ids = (adminList()[i] || {}).gameIds || [];
    if (action === 'remove') ids.splice(j, 1);
    else if (action === 'up' && j > 0) [ids[j - 1], ids[j]] = [ids[j], ids[j - 1]];
    touched();
    renderPacksAdmin();
  };
  root.ajhPackMove = (i, dir) => {
    const list = adminList();
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    touched();
    renderPacksAdmin();
  };
  root.ajhPackDelete = (i) => {
    const list = adminList();
    if (!list[i] || !confirm(`ลบแพ็ค "${list[i].th || list[i].en || i + 1}"?`)) return;
    list.splice(i, 1);
    touched();
    renderPacksAdmin();
  };
  root.ajhPackAdd = () => {
    adminList().push({ id: `${adminState.pid}-${Date.now().toString(36)}`, icon: 'party', th: '', en: '', metaTh: '', metaEn: '', subTh: '', subEn: '', gameIds: [] });
    touched();
    renderPacksAdmin();
  };
  root.ajhPackDefaults = () => {
    if (!confirm('แทนที่แพ็คของเครื่องนี้ด้วยแพ็คเริ่มต้นของร้าน?')) return;
    adminPacks()[adminState.pid] = clone(defaultPacksAsIds(allGames(), gameMatchesPlatform)[adminState.pid] || []);
    touched();
    renderPacksAdmin();
  };

  /** Problems that stop a save, in Thai for the shop. */
  function packProblems(all) {
    const problems = [];
    for (const [pid, list] of Object.entries(all)) {
      list.forEach((pack, i) => {
        const name = `${platformName(pid)} แพ็คที่ ${i + 1}`;
        if (!String(pack.th || '').trim()) problems.push(`${name}: ใส่ชื่อแพ็ค (ไทย)`);
        if (!String(pack.en || '').trim()) problems.push(`${name}: ใส่ชื่อแพ็ค (English)`);
        if ((pack.gameIds || []).length < MIN_PACK) problems.push(`${name}: ต้องมีอย่างน้อย ${MIN_PACK} เกม`);
      });
    }
    return problems;
  }

  root.ajhPacksSave = async function () {
    const all = adminPacks();
    const problems = packProblems(all);
    if (problems.length) { adminState.status = `ยังบันทึกไม่ได้: ${problems.slice(0, 4).join(' · ')}`; adminState.statusKind = 'error'; renderPacksAdmin(); return; }
    try { if (typeof loadGistConfigFromStorage === 'function') loadGistConfigFromStorage(); } catch (e) { /* none */ }
    const token = typeof gistConfig !== 'undefined' ? gistConfig.token : '';
    const gistId = typeof gistConfig !== 'undefined' ? gistConfig.gistId : '';
    if (!token || !gistId) { adminState.status = 'เครื่องนี้ยังไม่ได้ตั้งค่า GitHub Sync: เปิด Admin ของหน้าเลือกเกม (game_index?admin=1) แท็บ GitHub Sync ใส่ Token และ Gist ID ในเครื่องนี้ก่อน แล้วกลับมากดบันทึก'; adminState.statusKind = 'error'; renderPacksAdmin(); return; }
    const data = { version: 1, savedAt: new Date().toISOString(), packs: normalizePacks({ packs: all }) };
    adminState.saving = true; renderPacksAdmin();
    try {
      const r = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github.v3+json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ files: { [PACKS_FILE]: { content: JSON.stringify(data, null, 2) } } }),
      });
      if (!r.ok) throw new Error(r.status === 401 ? 'Token ไม่ถูกต้อง (401)' : r.status === 404 ? 'ไม่พบ Gist (404)' : `HTTP ${r.status}`);
      savedPacks = data.packs;
      adminState.packs = clone(savedPacks);
      adminState.status = `บันทึกแล้ว ${new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} · ลูกค้าเห็นภายในไม่กี่นาที`;
      adminState.statusKind = 'ok';
      renderCatalog();
      renderPicker();
    } catch (e) {
      adminState.status = `บันทึกไม่สำเร็จ: ${e.message || e}`;
      adminState.statusKind = 'error';
    }
    adminState.saving = false;
    renderPacksAdmin();
  };

  /** The "แพ็คเกม" tab next to the catalogue's own Admin tabs. */
  function installAdminTab() {
    const tabs = document.querySelector('#admin-panel .admin-tabs');
    const github = document.getElementById('tab-github');
    if (!tabs || !github || document.getElementById('tab-packs')) return;
    const button = document.createElement('button');
    button.className = 'atab';
    button.dataset.ajhPacks = '1';
    button.textContent = '📦 แพ็คเกม';
    button.setAttribute('onclick', "switchAdminTab('packs', this)");
    const githubButton = [...tabs.querySelectorAll('.atab')].find((b) => /'github'/.test(b.getAttribute('onclick') || ''));
    tabs.insertBefore(button, githubButton || null);
    const panel = document.createElement('div');
    panel.id = 'tab-packs';
    panel.style.display = 'none';
    github.parentNode.insertBefore(panel, github);
    const original = root.switchAdminTab;
    root.switchAdminTab = function (tab, el) {
      const out = original.apply(this, arguments);
      panel.style.display = tab === 'packs' ? 'block' : 'none';
      if (tab === 'packs') { adminState.packs = null; adminState.status = ''; renderPacksAdmin(); }
      return out;
    };
  }

  root.ajGameHelper = api;
  if (!install()) document.addEventListener('DOMContentLoaded', install, { once: true });
})(typeof window !== 'undefined' ? window : globalThis);
