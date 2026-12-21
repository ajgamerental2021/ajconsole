/* Both the saved appearance and its control are scoped to the admin preview URL. */
(() => {
  const root = document.documentElement;
  const onPreviewPage = () => root.dataset.ajPage === 'home' && location.pathname === '/' && new URLSearchParams(location.search).get('admin') === '1';
  if (!onPreviewPage()) return;

  const key = 'aj-appearance-v1';
  const read = () => { try { return localStorage.getItem(key) === 'dark'; } catch { return false; } };
  let dark = read();
  let settings = null;
  let saving = false;
  let base = '';
  let token = '';
  let request = 0;
  let timer;
  let published;

  function previewState() {
    const showControls = onPreviewPage() && settings !== null;
    const canChoose = showControls && settings.enabled === true;
    return { dark: canChoose && dark, showControls, canChoose, locked: showControls && settings.locked === true, saving };
  }

  function apply() {
    const state = previewState();
    root.dataset.theme = state.dark ? 'dark' : 'light';
    const next = JSON.stringify(state);
    if (next !== published) {
      published = next;
      root.dispatchEvent(new Event('aj-appearance'));
    }
  }

  async function fetchSettings(options = {}) {
    const response = await fetch(base + '/api/admin/web-theme', {
      ...options,
      headers: { Authorization: 'Bearer ' + token, ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
      cache: 'no-store', signal: AbortSignal.timeout(4000),
    });
    const data = response.ok ? await response.json() : null;
    if (typeof data?.enabled !== 'boolean' || typeof data?.locked !== 'boolean') throw new Error('theme_settings_unavailable');
    return data;
  }

  async function refresh() {
    if (!onPreviewPage() || !token || saving || document.hidden) return;
    const current = ++request;
    let result = null;
    try { result = await fetchSettings(); } catch {}
    if (current !== request) return;
    settings = result;
    apply();
  }

  window.AJAppearance = {
    get state() { return previewState(); },
    configure(apiBase, adminToken = '') {
      if (base === apiBase && token === adminToken) return;
      base = apiBase;
      token = adminToken;
      ++request;
      clearInterval(timer);
      settings = null;
      saving = false;
      apply();
      if (!token) return;
      void refresh();
      timer = setInterval(refresh, 10000);
    },
    toggle() {
      if (!previewState().canChoose) return;
      const wanted = !dark;
      try { localStorage.setItem(key, wanted ? 'dark' : 'light'); dark = wanted; }
      catch { dark = false; }
      apply();
    },
    async setPreviewEnabled(enabled) {
      const state = previewState();
      if (!state.showControls || state.locked || saving || typeof enabled !== 'boolean') return false;
      const current = ++request;
      saving = true;
      apply();
      let succeeded = false;
      try {
        const result = await fetchSettings({ method: 'PUT', body: JSON.stringify({ enabled }) });
        if (current !== request) return false;
        settings = result;
        succeeded = true;
      } catch {}
      finally {
        if (current === request) { saving = false; apply(); }
      }
      if (!succeeded) void refresh();
      return succeeded;
    },
  };
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { dark = read(); apply(); }
  });
  window.addEventListener('popstate', () => { apply(); void refresh(); });
  window.addEventListener('pageshow', event => { if (event.persisted) void refresh(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { ++request; saving = false; settings = null; apply(); }
    else void refresh();
  });
  apply();
})();
