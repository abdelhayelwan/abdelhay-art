import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w, h, name] of [[1440, 950, 'desk'], [390, 844, 'mob']]) {
  for (const [path, lang] of [['/about/', 'ar'], ['/en/about/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage(); page.setDefaultTimeout(20000);
    await page.goto('http://localhost:4405' + path, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const y = await page.evaluate(() => Math.round(document.querySelector('.about-grid').getBoundingClientRect().top + window.scrollY - 60));
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(600);
    await page.screenshot({ path: `/downloads/about-${lang}-${name}.png` });
    await ctx.close();
  }
}
await browser.close();
