import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [url, tag] of [['https://abdelhay.art/en/','nav-en-mob-live'],['https://abdelhay.art/','nav-ar-mob-live']]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `/downloads/${tag}.png`, clip: { x: 0, y: 0, width: 390, height: 230 } });
  await page.close();
}
await browser.close();
