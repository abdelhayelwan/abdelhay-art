import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://localhost:4408';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const mk = async (w, h, lang) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
  await ctx.addCookies([{ name: 'lang', value: lang, url: base }]);
  return ctx;
};
for (const w of [390, 375, 360, 320]) {
  for (const [path, lang] of [['/about/', 'ar'], ['/en/about/', 'en']]) {
    const ctx = await mk(w, 900, lang);
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const nav = document.querySelector('nav.nav');
      const links = [...nav.querySelectorAll('a')].map(a => { const b = a.getBoundingClientRect(); const cs = getComputedStyle(a); return { label: a.textContent.trim(), x: Math.round(b.x), right: Math.round(b.right), y: Math.round(b.y), shown: cs.display !== 'none' && b.width > 0 }; });
      return { vw: innerWidth, docScrollW: document.documentElement.scrollWidth, navScrollW: Math.round(nav.scrollWidth), navClientW: Math.round(nav.clientWidth), headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height), rows: new Set(links.filter(l=>l.shown).map(l=>l.y)).size, shown: links.filter(l=>l.shown).map(l=>l.label), hidden: links.filter(l=>!l.shown).map(l=>l.label), out: links.filter(l=>l.shown && (l.x < -1 || l.right > innerWidth + 1)).map(l=>l.label), lastRight: Math.max(...links.filter(l=>l.shown).map(l=>l.right)), ctaHref: document.querySelector('.header-cta')?.getAttribute('href') };
    });
    console.log(`NAV ${w} ${lang}`, JSON.stringify(r));
    if (w === 390) await page.screenshot({ path: `/downloads/navfix-${lang}-390.png`, clip: { x: 0, y: 0, width: w, height: 200 } });
    await ctx.close();
  }
}
for (const w of [1440, 1280, 1024]) {
  for (const [path, lang] of [['/about/', 'ar'], ['/en/about/', 'en']]) {
    const ctx = await mk(w, 950, lang);
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const g = document.querySelector('.about-grid'), aside = document.querySelector('.about-aside'), text = document.querySelector('.about-text');
      const ab = aside.getBoundingClientRect(), tb = text.getBoundingClientRect();
      return { gridH: Math.round(g.getBoundingClientRect().height), asideH: Math.round(ab.height), textH: Math.round(tb.height), gapUnderText: Math.round(ab.bottom - tb.bottom), gapUnderAside: Math.round(tb.bottom - ab.bottom), photoH: Math.round(document.querySelector('.about-photo').getBoundingClientRect().height), quoteH: Math.round(document.querySelector('.about-quote').getBoundingClientRect().height), pageH: Math.round(document.documentElement.scrollHeight) };
    });
    console.log(`ABOUT ${w} ${lang}`, JSON.stringify(r));
    if (w === 1440) await page.screenshot({ path: `/downloads/about-balance-${lang}-1440.png`, fullPage: false });
    if (w === 1440) await page.screenshot({ path: `/downloads/about-balance-${lang}-1440-full.png`, fullPage: true });
    await ctx.close();
  }
}
await browser.close();
