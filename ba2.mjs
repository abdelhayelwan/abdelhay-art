import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const targets = [['before', 'http://localhost:4401'], ['after', 'http://localhost:4402']];
for (const [tag, base] of targets) {
  // desktop spacing + heights
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const m = await page.evaluate(() => {
      const hd = document.querySelector('.site-header').getBoundingClientRect();
      const secs = [...document.querySelectorAll('main .section')].map(s => ({ pad: Math.round(parseFloat(getComputedStyle(s).paddingTop)), top: Math.round(s.getBoundingClientRect().top + window.scrollY) }));
      return { header: Math.round(hd.height), page: Math.round(document.documentElement.scrollHeight), secs };
    });
    console.log(JSON.stringify({ tag, w: 1440, lang, header: m.header, page: m.page, secPads: m.secs.map(s => s.pad), secTops: m.secs.map(s => s.top) }));
    // spacing screenshot at the boundary before the 3rd section
    const y = Math.max(0, (m.secs[2] ? m.secs[2].top : 1200) - 260);
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `/downloads/sp-${tag}-${lang}-desk.png` });
    await ctx.close();
  }
  // mobile header shots
  for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `/downloads/hdr-${tag}-${lang}-mob.png`, clip: { x: 0, y: 0, width: 390, height: 220 } });
    await ctx.close();
  }
}
await browser.close();
