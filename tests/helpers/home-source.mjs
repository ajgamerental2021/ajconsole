import { readFileSync } from 'node:fs';

/**
 * The booking page as one text, the way it was while its code sat inside
 * index.html (until 26/12/2026): assets/home/core.js in its place, with
 * assets/home/admin.js after it. Tests that read the page's source use this.
 */
const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
export function homeSource() {
  const core = read('assets/home/core.js').replace(/\n  \/\/ \[admin stubs\][\s\S]*?\/\/ \[\/admin stubs\]\n/, '\n');
  const code = `${core.slice(0, core.lastIndexOf('\n  boot();'))}\n${read('assets/home/admin.js')}\n  boot();`;
  return read('index.html').replace(/<script src="\/assets\/home\/core\.js"[^>]*><\/script>/, () => `<script>\n(() => {\n  ${code}\n})();\n</script>`);
}
