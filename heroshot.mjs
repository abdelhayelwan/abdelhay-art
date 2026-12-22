import { chromium } from 'playwright-core';
const base = process.argv[2], tag = process.argv[3];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w, h, name] of [[1440, 950, 'desk'], [390, 844, 'mob']]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `/downloads/hero-${tag}-${lang}-${name}.png` });
    await ctx.close();
  }
}
await browser.close();
