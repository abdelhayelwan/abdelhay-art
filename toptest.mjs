import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const out = [];
for (const [w, url, tag] of [[1440, base + '/', 'ar-home'], [1440, base + '/design/', 'ar-design'], [390, base + '/design/', 'ar-390'], [1440, base + '/en/design/', 'en-design'], [390, base + '/en/design/', 'en-390']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: 'networkidle' });
  const navFirst = await p.$eval('.nav a', a => a.textContent.trim() + ' -> ' + a.getAttribute('href') + ' active=' + a.classList.contains('is-active'));
  const activeItems = await p.$$eval('.nav a.is-active', els => els.map(e => e.textContent.trim()));
  await p.screenshot({ path: `/downloads/nav-${tag}.png`, clip: { x: 0, y: 0, width: w, height: 130 } });
  // scroll
  await p.evaluate(() => window.scrollTo(0, 1400));
  await p.waitForTimeout(600);
  const btn = await p.evaluate(() => {
    const b = document.querySelector('[data-to-top]');
    const r = b.getBoundingClientRect();
    const cs = getComputedStyle(b);
    return { on: b.classList.contains('is-on'), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), opacity: cs.opacity, inlineStart: Math.round(r.left), right: Math.round(window.innerWidth - r.right), tabIndex: b.tabIndex, aria: b.getAttribute('aria-label') };
  });
  await p.screenshot({ path: `/downloads/top-${tag}.png`, clip: { x: 0, y: 700, width: w, height: 200 } });
  await p.click('[data-to-top]');
  await p.waitForTimeout(1200);
  const after = await p.evaluate(() => window.scrollY);
  out.push({ tag, w, navFirst, activeItems, btn, scrollAfterClick: after });
  await p.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
