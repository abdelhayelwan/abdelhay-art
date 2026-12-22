import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://localhost:4407';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });

// --- nav at small widths ---
for (const w of [390, 375, 360, 320]) {
  for (const [path, lang] of [['/about/', 'ar'], ['/en/about/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const doc = document.documentElement;
      const nav = document.querySelector('nav.nav');
      const links = [...nav.querySelectorAll('a')].map(a => {
        const b = a.getBoundingClientRect();
        const cs = getComputedStyle(a);
        return { label: a.textContent.trim(), x: Math.round(b.x), right: Math.round(b.right), y: Math.round(b.y), w: Math.round(b.width), shown: cs.display !== 'none' && b.width > 0 };
      });
      const rows = new Set(links.filter(l => l.shown).map(l => l.y)).size;
      return {
        vw: window.innerWidth,
        docScrollW: doc.scrollWidth,
        bodyScrollW: document.body.scrollWidth,
        navClientW: Math.round(nav.clientWidth), navScrollW: Math.round(nav.scrollWidth),
        navOverflowX: getComputedStyle(nav).overflowX,
        headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height),
        rows,
        hidden: links.filter(l => !l.shown).map(l => l.label),
        outOfView: links.filter(l => l.shown && (l.x < -1 || l.right > window.innerWidth + 1)).map(l => l.label),
        last: links.filter(l => l.shown).slice(-1)[0],
        ctaHref: document.querySelector('.header-cta')?.getAttribute('href'),
        ctaLabel: document.querySelector('.header-cta')?.textContent.trim().split('\n')[0],
      };
    });
    console.log(`NAV ${w} ${lang}`, JSON.stringify(r));
    await ctx.close();
  }
}

// --- about column balance ---
for (const w of [1440, 1280, 1024, 900]) {
  for (const [path, lang] of [['/about/', 'ar'], ['/en/about/', 'en']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 950 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const g = document.querySelector('.about-grid');
      const aside = document.querySelector('.about-aside');
      const text = document.querySelector('.about-text');
      const photo = document.querySelector('.about-photo');
      const q = document.querySelector('.about-quote');
      const gb = g.getBoundingClientRect(), ab = aside.getBoundingClientRect(), tb = text.getBoundingClientRect();
      return {
        gridH: Math.round(gb.height), asideH: Math.round(ab.height), textH: Math.round(tb.height),
        photoH: Math.round(photo.getBoundingClientRect().height), photoW: Math.round(photo.getBoundingClientRect().width),
        quoteH: Math.round(q.getBoundingClientRect().height),
        gapUnderText: Math.round(ab.bottom - tb.bottom),
        asideW: Math.round(ab.width), textW: Math.round(tb.width),
        pageH: Math.round(document.documentElement.scrollHeight),
      };
    });
    console.log(`ABOUT ${w} ${lang}`, JSON.stringify(r));
    await ctx.close();
  }
}
await browser.close();
