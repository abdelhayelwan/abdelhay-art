import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w, h, name] of [[1440, 950, 'desk'], [390, 844, 'mob']]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage(); page.setDefaultTimeout(15000);
    await page.goto('http://localhost:4404' + path, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const clip = w === 390 ? { x: 0, y: 0, width: 390, height: 260 } : { x: 0, y: 0, width: 1440, height: 460 };
    await page.screenshot({ path: `/downloads/fix-${lang}-${name}.png`, clip });
    await ctx.close();
  }
}
await browser.close();
