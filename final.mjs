import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const res = [];
for (const [w, url, tag] of [[1440, base + '/', 'ar'], [1440, base + '/en/', 'en'], [390, base + '/', 'ar390'], [390, base + '/en/', 'en390']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.screenshot({ path: `/downloads/nav-live-${tag}.png`, clip: { x: 0, y: 0, width: w, height: w > 700 ? 118 : 200 } });
  await p.evaluate(() => window.scrollTo(0, 1200));
  await p.waitForTimeout(700);
  const st = await p.evaluate(() => {
    const b = document.querySelector('[data-to-top]');
    const r = b.getBoundingClientRect();
    return { on: b.classList.contains('is-on'), w: Math.round(r.width), h: Math.round(r.height), side: r.left < 100 ? 'left' : 'right', bottom: Math.round(window.innerHeight - r.bottom) };
  });
  await p.screenshot({ path: `/downloads/top-live-${tag}.png` });
  res.push({ tag, ...st });
  await p.close();
}
console.log(JSON.stringify(res));
await b.close();
