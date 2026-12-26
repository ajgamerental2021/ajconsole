// Copies the catalogue and its pictures onto the shop's own website.
//
// The Admin window saves the catalogue in a GitHub Gist, with pictures wherever
// they were uploaded. This reads both and writes assets/catalog/: catalog.json
// ({images: {original address: our copy}, data}) and one small WebP per picture.
// .github/workflows/catalog.yml runs it every hour. The Gist stays the place to
// edit: never edit assets/catalog/ by hand.
//
//   npm install --no-save sharp@0.33.5 && node scripts/mirror-catalog.mjs
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const GIST = 'https://gist.githubusercontent.com/ajgamerental2021/4e8fb8c04f38df0538dc9172da99887a/raw/aj_rental_data.json';
const DEVICES = 'https://aj-line-oa-bot.onrender.com/api/catalog';
const MAX_BYTES = 15 * 1024 * 1024;
const OWN = /^[a-f0-9]{20}\.(?:webp|gif)$/;
const BANNER = /^data:image\/(?:webp|jpeg|png);base64,([A-Za-z0-9+/=]+)$/;

/** Every picture the pages draw: address -> widest it is shown, in pixels. */
export function picturesOf(data, devices = []) {
  const found = new Map();
  const add = (url, width) => { if (typeof url === 'string' && /^https:\/\//i.test(url)) found.set(url, Math.max(width, found.get(url) || 0)); };
  Object.values(data?.images || {}).forEach((url) => add(url, 900));
  devices.forEach((device) => add(device?.imageUrl, 900));
  const { carousel, ...home } = data?.homeData || {};
  (function walk(value) {
    if (!value || typeof value !== 'object') return;
    for (const [key, entry] of Object.entries(value)) { if (key === 'image') add(entry, 1000); else walk(entry); }
  })([home, data?.socialProof, data?.rentalBundles, data?.rentalAccessories]);
  (carousel?.items || []).forEach((item) => { add(item?.url, 1600); add(item?.urlEn, 1600); });
  return found;
}

/** The catalogue as the pages read it; throws when it is not one, so a bad answer never replaces a good copy. */
export function checkedCatalogue(text) {
  if (/\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})/.test(text)) throw new Error('The catalogue holds what looks like a token: not copied');
  const data = JSON.parse(text);
  if (!Array.isArray(data?.consoles) || !data.consoles.length) throw new Error('The catalogue has no consoles: not copied');
  // Shown only when board games are on; it is most of the file.
  if (!data.featureSettings?.boardGameEnabled) delete data.boardGameCatalog;
  return data;
}

async function read(fetchImpl, url) {
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'catalog-mirror' } });
  if (!response.ok) throw new Error(`${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > MAX_BYTES) throw new Error('too large');
  return bytes;
}

export async function mirror({ folder, sharp, fetchImpl = fetch, gist = GIST, devicesUrl = DEVICES, log = console.log }) {
  const data = checkedCatalogue((await read(fetchImpl, `${gist}?t=${Date.now()}`)).toString('utf8'));
  // Devices added through the registry; without them the rest is still copied.
  const devices = await read(fetchImpl, devicesUrl).then((body) => JSON.parse(body.toString('utf8')).devices || [])
    .catch((error) => { log(`devices not read (${error.message})`); return null; });
  mkdirSync(folder, { recursive: true });
  const target = `${folder}/catalog.json`;
  const before = existsSync(target) ? readFileSync(target, 'utf8') : '';
  const images = {};
  let added = 0; let missed = 0;
  for (const [url, width] of picturesOf(data, devices || [])) {
    const name = createHash('sha256').update(url).digest('hex').slice(0, 20);
    const have = ['webp', 'gif'].map((type) => `${name}.${type}`).find((file) => existsSync(`${folder}/${file}`));
    if (have) { images[url] = `/assets/catalog/${have}`; continue; }
    try {
      let bytes = await read(fetchImpl, url);
      const banner = bytes.length > 30 && bytes.subarray(0, 11).toString() === 'data:image/' ? bytes.toString('utf8').trim().match(BANNER) : null;
      if (banner) bytes = Buffer.from(banner[1], 'base64');
      const info = await sharp(bytes).metadata();
      if (info.format === 'svg') throw new Error('svg');
      const file = info.pages > 1 ? `${name}.gif` : `${name}.webp`;
      if (info.pages > 1 && info.format !== 'gif') throw new Error('animated');
      writeFileSync(`${folder}/${file}`, info.pages > 1 ? bytes : await sharp(bytes).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer());
      images[url] = `/assets/catalog/${file}`;
      added += 1;
    } catch (error) {
      // Shown from its own address, and tried again next time.
      missed += 1;
      log(`not copied (${error.message}): ${url}`);
    }
  }
  // The registry did not answer: keep what its pictures already had.
  if (!devices && before) for (const [url, copy] of Object.entries(JSON.parse(before).images || {})) if (!images[url] && existsSync(`${folder}/${copy.split('/').pop()}`)) images[url] = copy;
  const kept = new Set(Object.values(images).map((path) => path.split('/').pop()));
  const removed = readdirSync(folder).filter((file) => OWN.test(file) && !kept.has(file));
  removed.forEach((file) => unlinkSync(`${folder}/${file}`));
  const next = `${JSON.stringify({ images: Object.fromEntries(Object.entries(images).sort(([a], [b]) => (a < b ? -1 : 1))), data })}\n`;
  if (next !== before) writeFileSync(target, next);
  log(`${data.consoles.length} consoles, ${kept.size} pictures (${added} new, ${removed.length} removed, ${missed} not copied)${next === before ? ', nothing changed' : ''}`);
  return { changed: next !== before || added > 0 || removed.length > 0, added, missed, removed: removed.length };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { default: sharp } = await import('sharp');
  await mirror({ sharp, folder: fileURLToPath(new URL('../assets/catalog', import.meta.url)) });
}
