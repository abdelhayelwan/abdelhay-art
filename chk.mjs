import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const w of [390, 360, 320]) {
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);
    await page.goto('http://localhost:4402' + path, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const m = await page.evaluate(() => {
      const hd = document.querySelector('.site-header').getBoundingClientRect();
      const nav = document.querySelector('.nav');
      const links = [...nav.querySelectorAll('a')].filter(a => getComputedStyle(a).display !== 'none');
      return { header: Math.round(hd.height), navRows: Math.round(nav.getBoundingClientRect().height), links: links.length,
        overflow: nav.scrollWidth - nav.clientWidth, brandW: Math.round(document.querySelector('.brand').getBoundingClientRect().width),
        actionsW: Math.round(document.querySelector('.header-actions').getBoundingClientRect().width) };
    });
    console.log(JSON.stringify({ w, lang, ...m }));
    await ctx.close();
  }
}
// other pages sanity at 1440
for (const p of ['/about/', '/tools/', '/cv/', '/en/about/']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await ctx.newPage(); page.setDefaultTimeout(15000);
  await page.goto('http://localhost:4402' + p, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  const h = await page.evaluate(() => Math.round(document.documentElement.scrollHeight));
  console.log(JSON.stringify({ page: p, height: h }));
  await ctx.close();
}
await browser.close();
