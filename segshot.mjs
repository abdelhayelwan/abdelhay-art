import { chromium } from 'playwright-core';
const [url, tag, ...offsets] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 1150 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; i.decoding = 'sync'; }));
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 700) { await page.evaluate(_y => window.scrollTo(0, _y), y); await page.waitForTimeout(90); }
for (const o of offsets) {
  const y = parseInt(o, 10);
  await page.evaluate(_y => window.scrollTo(0, _y), y);
  await page.waitForTimeout(500);
  const p = `/downloads/${tag}-y${y}.png`;
  await page.screenshot({ path: p });
  console.log(p);
}
await browser.close();
