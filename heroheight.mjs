import { chromium } from 'playwright-core';
const base = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w, h] of [[1440, 950], [390, 844]]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    const m = await page.evaluate(() => {
      const hero = document.querySelector('.hero');
      const h1 = document.querySelector('.hero h1');
      const r = hero.getBoundingClientRect();
      return { heroH: Math.round(r.height), h1H: Math.round(h1.getBoundingClientRect().height), h1Font: getComputedStyle(h1).fontSize };
    });
    console.log(JSON.stringify({ w, lang, ...m }));
    await ctx.close();
  }
}
await browser.close();
