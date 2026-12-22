import { chromium } from 'playwright-core';
const base = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [w, h] of [[390, 844], [1440, 950]]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const m = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const h = q('.site-header').getBoundingClientRect();
      const inner = q('.header-inner').getBoundingClientRect();
      const nav = q('.nav') ? q('.nav').getBoundingClientRect() : null;
      const brand = q('.brand').getBoundingClientRect();
      return { header: Math.round(h.height), inner: Math.round(inner.height), brand: Math.round(brand.height), nav: nav ? Math.round(nav.height) : null };
    });
    console.log(JSON.stringify({ w, lang, ...m }));
    await ctx.close();
  }
}
await browser.close();
