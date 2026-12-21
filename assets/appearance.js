/* The preference stays on this device. A fresh server response owns permission to apply it. */
(() => {
  const key = 'aj-appearance-v1';
  const root = document.documentElement;
  const device = window.matchMedia('(prefers-color-scheme: dark)');
  const parse = value => value === 'dark' || value === 'system' ? value : 'light';
  const read = () => { try { return parse(localStorage.getItem(key)); } catch { return 'light'; } };
  let mode = read();
  let enabled = false;
  let isAdmin = false;
  let apiBase = 'https://aj-line-oa-bot.onrender.com';
  let adminToken = '';
  let request = 0;
  let timer;
  let published;

  function apply() {
    const appearance = enabled && (mode === 'dark' || (mode === 'system' && device.matches)) ? 'dark' : 'light';
    root.dataset.theme = appearance;
    const state = [appearance, mode, enabled, isAdmin].join(':');
    if (state !== published) {
      published = state;
      root.dispatchEvent(new Event('aj-appearance'));
    }
  }

  async function refresh() {
    const current = ++request;
    const token = adminToken;
    try {
      const response = await fetch(apiBase + '/api/booking-features', { cache: 'no-store', signal: AbortSignal.timeout(4000) });
      const flags = response.ok ? await response.json() : null;
      if (current !== request) return;
      enabled = flags?.darkTheme === true;
    } catch {
      if (current !== request) return;
      enabled = false;
    }
    if (!token) isAdmin = false;
    apply();
    if (!token) return;
    try {
      const auth = await fetch(apiBase + '/api/admin/booking-features', {
        cache: 'no-store', headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(4000),
      });
      if (current !== request) return;
      isAdmin = auth.ok;
    } catch {
      if (current !== request) return;
      isAdmin = false;
    }
    apply();
  }

  function watch() {
    clearInterval(timer);
    ++request;
    enabled = false;
    isAdmin = false;
    apply();
    if (mode === 'light' && !adminToken) return;
    void refresh();
    timer = setInterval(() => { if (!document.hidden) void refresh(); }, 10000);
  }

  window.AJAppearance = {
    get state() { return { mode: enabled ? mode : 'light', showControls: isAdmin, canChoose: enabled && isAdmin }; },
    configure(base, token = '') {
      if (apiBase === base && adminToken === token) return;
      apiBase = base;
      adminToken = token;
      watch();
    },
    select(value) {
      if (!enabled || !isAdmin) return;
      mode = parse(value);
      try { localStorage.setItem(key, mode); } catch { mode = 'light'; }
      apply();
    },
  };
  device.addEventListener?.('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { mode = read(); watch(); }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) watch(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { ++request; enabled = false; isAdmin = false; apply(); }
    else if (mode !== 'light' || adminToken) void refresh();
  });
  watch();
})();
