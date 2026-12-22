import { chromium } from 'playwright-core';
const base = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [path, lang] of [['/', 'ar'], ['/en/', 'en']]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: lang === 'ar' ? 'ar-EG' : 'en-US' });
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const m = await page.evaluate(() => {
    const b = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { y: Math.round(r.y), h: Math.round(r.height), w: Math.round(r.width) }; };
    const cs = (s, p) => getComputedStyle(document.querySelector(s))[p];
    return {
      header: b('.site-header'), inner: b('.header-inner'), brand: b('.brand'), brandName: b('.brand-name'),
      actions: b('.header-actions'), langSw: b('.lang-switch'), cta: b('.header-cta'), nav: b('.nav'),
      innerPad: cs('.header-inner', 'paddingTop'), brandFs: cs('.brand', 'fontSize'), smallFs: cs('.brand-name small', 'fontSize'),
      ctaPad: cs('.header-cta', 'paddingTop') + '/' + cs('.header-cta', 'paddingInline'), ctaFs: cs('.header-cta', 'fontSize'),
      navFs: cs('.nav', 'fontSize'), navPadTop: cs('.nav', 'paddingTop'),
    };
  });
  console.log(lang, JSON.stringify(m, null, 0));
  await ctx.close();
}
await browser.close();
