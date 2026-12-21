import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const out = [];
for (const w of [360, 390, 414]) {
  for (const [url, lang] of [[base + '/', 'ar'], [base + '/en/', 'en']]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: 2 });
    await p.goto(url, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const nav = document.querySelector('.nav');
      const items = [...nav.querySelectorAll('a')].map(a => a.getBoundingClientRect().top);
      const rows = new Set(items.map(t => Math.round(t))).size;
      return { navH: Math.round(nav.getBoundingClientRect().height), rows, headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height) };
    });
    await p.screenshot({ path: `/downloads/navfit-${lang}-${w}.png`, clip: { x: 0, y: 0, width: w, height: 150 } });
    out.push({ w, lang, ...r });
    await p.close();
  }
}
console.log(JSON.stringify(out));
await b.close();
