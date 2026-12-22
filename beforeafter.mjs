import { chromium } from 'playwright-core';
const pairs = [
  ['before', 'http://localhost:4401'],
  ['after', 'http://localhost:4402'],
];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [tag, base] of pairs) {
  for (const [w, h] of [[390, 844], [1440, 950]]) {
    for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
      const page = await ctx.newPage();
      await page.goto(base + path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const m = await page.evaluate(() => {
        const hd = document.querySelector('.site-header').getBoundingClientRect();
        const doc = document.documentElement;
        const secs = [...document.querySelectorAll('main .section, main section')].map(s => Math.round(parseFloat(getComputedStyle(s).paddingTop)));
        return { header: Math.round(hd.height), page: Math.round(doc.scrollHeight), secPads: secs.slice(0, 6) };
      });
      console.log(JSON.stringify({ tag, w, lang, ...m }));
      await ctx.close();
    }
  }
}
await browser.close();
