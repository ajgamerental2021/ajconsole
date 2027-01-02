// Builds the per-model landing pages, TH and EN (09/12/2026, owner: "หน้าเฉพาะรุ่น
// เช่น เช่า PS5 Pro กรุงเทพ ทั้งไทยและอังกฤษ"), and sitemap.xml.
//   node scripts/build-rent-pages.mjs
// Prices are not written into the pages (the catalogue changes); each page
// reads the live catalogue file, as the homepage does, and shows the day rate.
import { mkdirSync, writeFileSync } from 'node:fs';

const SITE = 'https://ajgamerental.com';
const RAW = 'https://gist.githubusercontent.com/ajgamerental2021/4e8fb8c04f38df0538dc9172da99887a/raw/aj_rental_data.json';

export const MODELS = [
  { slug: 'ps5', name: 'PS5', th: 'เครื่อง PlayStation 5 เล่นเกมภาพสวยลื่น เหมาะกับปาร์ตี้และเล่นกับเพื่อน', en: 'PlayStation 5 for smooth, great-looking games, made for parties and playing with friends.' },
  { slug: 'ps5-pro', name: 'PS5 Pro', th: 'PS5 Pro ภาพคมกว่า เฟรมเรตสูงกว่า สำหรับคนที่อยากได้ประสบการณ์ที่ดีที่สุด', en: 'PS5 Pro: sharper picture and higher frame rates for the best PlayStation experience.' },
  { slug: 'switch2', name: 'Nintendo Switch 2', th: 'Nintendo Switch 2 เล่นได้ทั้งบนทีวีและแบบพกพา เกมสนุกทั้งครอบครัว', en: 'Nintendo Switch 2, on the TV or handheld, with games for the whole family.' },
  { slug: 'switch1', name: 'Nintendo Switch 1', th: 'Nintendo Switch เล่นได้ทั้งบนทีวีและแบบพกพา ราคาเช่าคุ้ม', en: 'Nintendo Switch, on the TV or handheld, at a friendly price.' },
  { slug: 'meta-quest3', name: 'Meta Quest 3', th: 'แว่น VR Meta Quest 3 สนุกกับเกมและประสบการณ์เสมือนจริง', en: 'Meta Quest 3 VR headset for games and immersive experiences.' },
  { slug: 'meta-quest3s', name: 'Meta Quest 3s', th: 'แว่น VR Meta Quest 3s เริ่มต้นโลก VR ได้ง่ายๆ', en: 'Meta Quest 3s, an easy way into VR.' },
  { slug: 'steam-deck', name: 'Steam Deck OLED', th: 'Steam Deck OLED เครื่องเล่นเกม PC แบบพกพา จอ OLED', en: 'Steam Deck OLED, a handheld gaming PC with an OLED screen.' },
  { slug: 'rog-xbox-ally-x', name: 'ROG Xbox Ally X', th: 'ROG Xbox Ally X เครื่องเล่นเกมพกพาแรงๆ เล่นเกม PC และ Xbox', en: 'ROG Xbox Ally X, a powerful handheld for PC and Xbox games.' },
  { slug: 'lenovo-legion-go2', name: 'Lenovo Legion GO2', th: 'Lenovo Legion GO2 เครื่องเล่นเกม PC พกพาจอใหญ่', en: 'Lenovo Legion GO2, a big-screen handheld gaming PC.' },
  { slug: 'xbox-series-x', name: 'Xbox Series X', th: 'Xbox Series X เครื่องแรงพร้อมเกมมากมาย', en: 'Xbox Series X, powerful and full of games.' },
  { slug: 'xbox-series-s', name: 'Xbox Series S', th: 'Xbox Series S เครื่องเล็ก เล่นเกมได้ครบ', en: 'Xbox Series S, compact with the full game library.' },
  { slug: 'ps-portal', name: 'PS Portal', th: 'PS Portal เล่นเกม PS5 ผ่านเครื่องพกพา', en: 'PS Portal, play your PS5 games on a handheld.' },
  { slug: 'ps4', name: 'PS4', th: 'PS4 เครื่องคลาสสิก เกมเยอะ ราคาเช่าประหยัด', en: 'PS4, the classic with a huge game library at a low price.' },
  { slug: 'ps-vr2', name: 'PS VR2', th: 'PS VR2 แว่น VR สำหรับ PS5 ภาพคมชัด สมจริง', en: 'PS VR2, the sharp, immersive VR headset for PS5.' },
  { slug: 'logitech-g29', name: 'Logitech G29', th: 'พวงมาลัย Logitech G29 พร้อมแป้นเหยียบ เล่นเกมแข่งรถให้สมจริง', en: 'Logitech G29 racing wheel and pedals for realistic racing games.' },
  { slug: 'ray-ban-meta-gen-3', name: 'Ray-Ban Meta Gen 3', th: 'แว่นอัจฉริยะ Ray-Ban Meta Gen 3 ถ่ายรูป วิดีโอ ฟังเพลง', en: 'Ray-Ban Meta Gen 3 smart glasses for photos, video and music.' },
  { slug: 'viture-beast', name: 'Viture Beast', th: 'แว่นจอเสมือน Viture Beast ดูหนัง เล่นเกมบนจอใหญ่ส่วนตัว', en: 'Viture Beast display glasses for a big private screen for films and games.' },
  { slug: 'viture-pro-2', name: 'Viture Pro 2', th: 'แว่นจอเสมือน Viture Pro 2 จอใหญ่พกพาได้', en: 'Viture Pro 2 display glasses, a big screen you can carry.' },
];

const FAQ = {
  th: [
    ['ส่งเครื่องเร็วแค่ไหน', 'ส่งถึงที่ในวันเริ่มเช่า ช่วง 10:00–18:00 จองก่อน 18:00 ปกติส่งได้ภายในวันเดียวกัน (เตรียมเครื่องและลงเกมประมาณ 2–3 ชั่วโมง) เลือกวันและเวลาส่งได้ตอนจองบนเว็บ'],
    ['ชำระเงินได้ช่องทางไหน', 'QR PromptPay บัตรเครดิต/เดบิต และ e-Wallet ผ่านหน้าชำระเงินที่ปลอดภัย'],
    ['ค่าประกันคืนเมื่อไร', 'คืนค่าประกันหลังรับเครื่องคืนและตรวจสภาพเรียบร้อย ยืนยันตัวตนตอนจองช่วยลดค่าประกันได้'],
    ['เช่าต่อได้ไหม', 'ได้ กดเช่าต่อจากเมนู LINE หรือหน้า "คิวเช่าของฉัน" ระบบคำนวณราคาให้ทันที ถ้าเครื่องยังว่าง'],
  ],
  en: [
    ['How fast is delivery?', 'Delivered on your start day, between 10:00 and 18:00. Book before 18:00 and it can usually arrive the same day (preparing the device and installing games takes about 2–3 hours). Choose the day and time when you book online.'],
    ['How can I pay?', 'Thai QR PromptPay, credit or debit card, and e-wallets on a secure payment page.'],
    ['When do I get my deposit back?', 'After we collect the device and check it. Verifying your identity when you book lowers the deposit.'],
    ['Can I extend my rental?', 'Yes. Tap Extend in the LINE menu or on My rental; the price is worked out at once if the device is still free.'],
  ],
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function page(model, lang) {
  const en = lang === 'en';
  const path = en ? `/en/rent/${model.slug}/` : `/rent/${model.slug}/`;
  const other = en ? `/rent/${model.slug}/` : `/en/rent/${model.slug}/`;
  const title = en ? `Rent ${model.name} in Bangkok | AJ Game Rental` : `เช่า ${model.name} กรุงเทพ ส่งถึงบ้าน | AJ Game Rental`;
  const description = en
    ? `Rent a ${model.name} in Bangkok, delivered to your door on your start day. ${model.en}`
    : `เช่า ${model.name} ในกรุงเทพฯ ส่งถึงบ้านในวันเริ่มเช่า ${model.th}`;
  const book = `${SITE}/?console=${model.slug}${en ? '&lang=en' : ''}`;
  const faq = FAQ[lang];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Product', name: model.name, description: en ? model.en : model.th,
      brand: { '@type': 'Brand', name: model.name.split(' ')[0] }, url: SITE + path,
      image: `${SITE}/assets/aj-share-logo.jpg` },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'AJ Game Rental', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: en ? `Rent ${model.name}` : `เช่า ${model.name}`, item: SITE + path },
    ] },
  ];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta name="color-scheme" content="light">
<script>document.documentElement.dataset.theme="light";document.documentElement.dataset.ajPage="subpage";</script>
<script src="/assets/appearance.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="${lang}" href="${SITE}${path}">
<link rel="alternate" hreflang="${en ? 'th' : 'en'}" href="${SITE}${other}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/assets/aj-share-logo.jpg">
<meta property="og:url" content="${SITE}${path}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>/* AJ text standard (AGENTS.md): no word alone on a line, no word past the edge. */:where(h1,h2,h3,h4){text-wrap-style:balance}:where(p,li,dd,dt,td,small,label,summary){text-wrap-style:pretty;overflow-wrap:break-word}:where(p,li){line-height:1.65}
:root{--ink:var(--aj-text, #14213d);--muted:var(--aj-text2, #5b6472);--accent:var(--aj-accent-solid, #e63946);--card:var(--aj-surface, #fff);--bg:var(--aj-bg, #f6f7fb)}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Sarabun",sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}
main{max-width:720px;margin:0 auto;padding:24px 16px 48px}h1{font-size:28px;line-height:1.25;margin:8px 0 12px}
.lead{font-size:17px;color:var(--muted)}.price{font-size:18px;font-weight:700;margin:16px 0}
.cta{display:inline-block;background:var(--accent);color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:12px;margin:8px 0 20px}
section{background:var(--card);border-radius:14px;padding:16px 18px;margin:14px 0}h2{font-size:19px;margin:0 0 8px}
dt{font-weight:700;margin-top:10px}dd{margin:2px 0 0;color:var(--muted)}nav a{color:var(--muted);font-size:14px}
</style>
<link rel="stylesheet" href="/assets/appearance.css">
</head>
<body>
<main>
<nav><a href="/${en ? '?lang=en' : ''}">AJ Game Rental</a> · <a href="${other}" hreflang="${en ? 'th' : 'en'}">${en ? 'ภาษาไทย' : 'English'}</a></nav>
<h1>${en ? `Rent ${esc(model.name)} in Bangkok` : `เช่า ${esc(model.name)} กรุงเทพ`}</h1>
<p class="lead">${esc(en ? model.en : model.th)}</p>
<p class="price" id="price" hidden></p>
<a class="cta" href="${book}">${en ? `Book ${esc(model.name)} now` : `จอง ${esc(model.name)} เลย`}</a>
<section>
<h2>${en ? 'Why rent with AJ' : 'ทำไมเช่ากับ AJ'}</h2>
<ul>
${(en ? ['Delivered and collected at your door in Bangkok and nearby, same day if you book before 18:00', 'Book and pay online; we confirm in LINE', 'Extend in a tap if you want to keep playing', 'Deposit back after return; verified customers pay a lower deposit']
  : ['ส่งถึงที่และรับคืนถึงที่ ในกรุงเทพฯ และปริมณฑล จองก่อน 18:00 ส่งได้ภายในวัน', 'จองและชำระออนไลน์ ร้านยืนยันทาง LINE', 'อยากเล่นต่อ กดเช่าต่อได้ทันที', 'คืนค่าประกันหลังคืนเครื่อง ยืนยันตัวตนแล้วค่าประกันถูกลง']).map((x) => `<li>${esc(x)}</li>`).join('\n')}
</ul>
</section>
<section>
<h2>${en ? 'Other devices' : 'เครื่องอื่นที่ให้เช่า'}</h2>
<p>${MODELS.filter((m) => m.slug !== model.slug).map((m) => `<a href="${en ? '/en' : ''}/rent/${m.slug}/">${esc(m.name)}</a>`).join(' · ')}</p>
<p><a href="${en ? '/en' : ''}/rent/">${en ? 'All devices' : 'ดูเครื่องทั้งหมด'}</a></p>
</section>
<section>
<h2>${en ? 'Questions' : 'คำถามที่พบบ่อย'}</h2>
<dl>
${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('\n')}
</dl>
</section>
</main>
<script>
// The live day rate from the same catalogue file the homepage reads.
(function(){
  var want = ${JSON.stringify(model.name.toLowerCase())};
  fetch(${JSON.stringify(RAW)} + '?t=' + Date.now(), {cache:'no-store'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(data){
    var list = data && (data.consoles || data.items || []);
    var item = (list || []).find(function(c){ return String(c.nameEn || c.name || '').trim().toLowerCase() === want; });
    if(!item || !(Number(item.rate) > 0)) return;
    var el = document.getElementById('price');
    el.textContent = ${en ? "'From ฿' + Number(item.rate).toLocaleString('en-US') + ' a day'" : "'เริ่มต้น ' + Number(item.rate).toLocaleString('en-US') + ' บาท/วัน'"};
    el.hidden = false;
  }).catch(function(){});
})();
</script>
</body>
</html>
`;
}

/** /rent/ and /en/rent/: every device on one page, linked to its own page. */
export function hub(lang) {
  const en = lang === 'en';
  const path = en ? '/en/rent/' : '/rent/';
  const title = en ? 'Game console and VR rental in Bangkok | AJ Game Rental' : 'เช่าเครื่องเกม VR และอุปกรณ์ กรุงเทพ | AJ Game Rental';
  const description = en ? `Rent ${MODELS.length} devices in Bangkok, delivered to your door on your start day.` : `เช่าเครื่องเกมและอุปกรณ์ ${MODELS.length} รุ่น ในกรุงเทพฯ ส่งถึงบ้านในวันเริ่มเช่า`;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: MODELS.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, url: `${SITE}${en ? '/en' : ''}/rent/${m.slug}/` })) };
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta name="color-scheme" content="light">
<script>document.documentElement.dataset.theme="light";document.documentElement.dataset.ajPage="subpage";</script>
<script src="/assets/appearance.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="${lang}" href="${SITE}${path}">
<link rel="alternate" hreflang="${en ? 'th' : 'en'}" href="${SITE}${en ? '/rent/' : '/en/rent/'}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>/* AJ text standard (AGENTS.md): no word alone on a line, no word past the edge. */:where(h1,h2,h3,h4){text-wrap-style:balance}:where(p,li,dd,dt,td,small,label,summary){text-wrap-style:pretty;overflow-wrap:break-word}:where(p,li){line-height:1.65}body{margin:0;font-family:system-ui,-apple-system,"Sarabun",sans-serif;color:var(--aj-text, #14213d);background:var(--aj-bg, #f6f7fb);line-height:1.6}main{max-width:720px;margin:0 auto;padding:24px 16px 48px}h1{font-size:28px}ul{padding-left:20px}li{margin:6px 0}a{color:var(--aj-text, #14213d)}nav a{color:var(--aj-text2, #5b6472);font-size:14px}</style>
<link rel="stylesheet" href="/assets/appearance.css">
</head>
<body>
<main>
<nav><a href="/${en ? '?lang=en' : ''}">AJ Game Rental</a> · <a href="${en ? '/rent/' : '/en/rent/'}">${en ? 'ภาษาไทย' : 'English'}</a></nav>
<h1>${en ? 'Rent a device in Bangkok' : 'เช่าเครื่องเกมและอุปกรณ์ กรุงเทพ'}</h1>
<p>${esc(description)}</p>
<ul>
${MODELS.map((m) => `<li><a href="${en ? '/en' : ''}/rent/${m.slug}/">${en ? `Rent ${esc(m.name)}` : `เช่า ${esc(m.name)}`}</a> · ${esc(en ? m.en : m.th)}</li>`).join('\n')}
</ul>
</main>
</body>
</html>
`;
}

export function sitemap(today) {
  const urls = ['/', '/rent/', '/en/rent/', ...MODELS.flatMap((m) => [`/rent/${m.slug}/`, `/en/rent/${m.slug}/`])];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = new URL('..', import.meta.url).pathname;
  for (const model of MODELS) {
    for (const lang of ['th', 'en']) {
      const dir = `${root}${lang === 'en' ? 'en/' : ''}rent/${model.slug}`;
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/index.html`, page(model, lang));
    }
  }
  writeFileSync(`${root}rent/index.html`, hub('th'));
  mkdirSync(`${root}en/rent`, { recursive: true });
  writeFileSync(`${root}en/rent/index.html`, hub('en'));
  writeFileSync(`${root}sitemap.xml`, sitemap(new Date().toISOString().slice(0, 10)));
  console.log(`Built ${MODELS.length * 2} model pages, 2 hub pages and sitemap.xml`);
}
