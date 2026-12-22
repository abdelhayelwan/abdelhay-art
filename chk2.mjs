import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const w of [390, 375, 360, 320]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage(); page.setDefaultTimeout(15000);
    await page.goto('http://localhost:4403' + path, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    const m = await page.evaluate(() => {
      const hd = document.querySelector('.site-header').getBoundingClientRect();
      const nav = document.querySelector('.nav');
      return { header: Math.round(hd.height), navH: Math.round(nav.getBoundingClientRect().height), overflow: nav.scrollWidth - nav.clientWidth };
    });
    console.log(JSON.stringify({ w, lang, ...m }));
    await ctx.close();
  }
}
await browser.close();
