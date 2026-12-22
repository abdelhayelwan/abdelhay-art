import { chromium } from 'playwright-core';
const base = 'http://localhost:4408';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const w of [390, 375]) {
  for (const lang of ['en','ar']) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, locale: lang==='ar'?'ar-EG':'en-US' });
    await ctx.addCookies([{ name: 'lang', value: lang, url: base }]);
    const page = await ctx.newPage();
    await page.goto(base + (lang==='ar'?'/about/':'/en/about/'), { waitUntil: 'networkidle' });
    const out = await page.evaluate(() => {
      const nav = document.querySelector('nav.nav');
      const res = [];
      for (const [fs, gap] of [[12,10],[12,7],[11.5,9],[11.5,8],[11,8],[11,7]]) {
        nav.style.fontSize = fs + 'px';
        nav.style.columnGap = gap + 'px';
        const links = [...nav.querySelectorAll('a')];
        const rows = new Set(links.map(a => Math.round(a.getBoundingClientRect().y))).size;
        const nat = links.reduce((s,a) => { const r = document.createRange(); r.selectNodeContents(a); return s + r.getBoundingClientRect().width; }, 0) + gap*(links.length-1);
        res.push({ fs, gap, rows, natural: Math.round(nat), avail: Math.round(nav.clientWidth), headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height) });
      }
      nav.style.cssText = '';
      return res;
    });
    console.log(w, lang, JSON.stringify(out));
    await ctx.close();
  }
}
await browser.close();
