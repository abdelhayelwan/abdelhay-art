import { chromium } from 'playwright-core';
const base = 'http://localhost:4408';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const lang of ['ar','en']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, locale: lang==='ar'?'ar-EG':'en-US' });
  await ctx.addCookies([{ name: 'lang', value: lang, url: base }]);
  const page = await ctx.newPage();
  await page.goto(base + (lang==='ar'?'/about/':'/en/about/'), { waitUntil: 'networkidle' });
  const out = await page.evaluate(() => {
    const nav = document.querySelector('nav.nav');
    const res = [];
    for (const [fs, gap] of [[12,10],[11.5,9],[11.5,8],[11,8],[11,7],[10.5,7]]) {
      nav.style.fontSize = fs + 'px';
      nav.style.gap = `4px ${gap}px`;
      nav.style.flexWrap = 'nowrap';
      res.push({ fs, gap, contentW: Math.round(nav.scrollWidth), avail: Math.round(nav.clientWidth), fits: nav.scrollWidth <= nav.clientWidth });
    }
    nav.style.cssText = '';
    return res;
  });
  console.log(lang, JSON.stringify(out));
  await ctx.close();
}
await browser.close();
