import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const out = [];
const cases = [[1440, base + '/', 'ar-home'], [1440, base + '/work/alghad-identity/', 'ar-case'], [390, base + '/work/alghad-identity/', 'ar-390'], [1440, base + '/en/work/alghad-identity/', 'en-case'], [390, base + '/en/work/alghad-identity/', 'en-390']];
for (const [w, url, tag] of cases) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: 'networkidle' });
  const navFirst = await p.$eval('.nav a', a => a.textContent.trim() + ' -> ' + a.getAttribute('href') + ' active=' + a.classList.contains('is-active'));
  const activeItems = await p.$$eval('.nav a.is-active', els => els.map(e => e.textContent.trim()));
  await p.screenshot({ path: `/downloads/nav-${tag}.png`, clip: { x: 0, y: 0, width: w, height: 130 } });
  await p.evaluate(() => window.scrollTo(0, 1400));
  await p.waitForTimeout(500);
  const btn = await p.evaluate(() => {
    const b = document.querySelector('[data-to-top]');
    const r = b.getBoundingClientRect();
    return { on: b.classList.contains('is-on'), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(window.innerWidth - r.right), left: Math.round(r.left), bottom: Math.round(window.innerHeight - r.bottom), tabIndex: b.tabIndex, aria: b.getAttribute('aria-label'), opacity: getComputedStyle(b).opacity };
  });
  await p.screenshot({ path: `/downloads/top-${tag}.png` });
  let after = null;
  if (btn.on) { await p.click('[data-to-top]'); await p.waitForTimeout(1200); after = await p.evaluate(() => window.scrollY); }
  out.push({ tag, w, navFirst, activeItems, btn, scrollAfterClick: after });
  await p.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
