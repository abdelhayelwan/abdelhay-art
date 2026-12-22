import { chromium } from 'playwright-core';
const B = 'https://abdelhay.art';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const run = async (label, { locale, ua, cookie, path = '/', click } = {}) => {
  const ctx = await browser.newContext({ locale, userAgent: ua });
  if (cookie) await ctx.addCookies([{ name: 'lang', value: cookie, url: B }]);
  const page = await ctx.newPage();
  await page.goto(B + path, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);
  let clicked = '';
  if (click) {
    await page.click(click, { noWaitAfter: true }).catch(e => clicked = 'clickfail');
    await page.waitForTimeout(1000);
  }
  const out = { label, final: new URL(page.url()).pathname, htmlLang: await page.getAttribute('html', 'lang') };
  const ck = await ctx.cookies();
  out.cookie = ck.filter(c => c.name === 'lang').map(c => c.value).join(',') || '-';
  if (clicked) out.clicked = clicked;
  console.log(JSON.stringify(out));
  await ctx.close();
};
await run('EN browser -> /', { locale: 'en-US' });
await run('AR browser -> /', { locale: 'ar-EG' });
await run('EN browser -> /cv/', { locale: 'en-US', path: '/cv/' });
await run('EN browser -> /work/madarat/', { locale: 'en-US', path: '/work/madarat/' });
await run('EN browser -> /journalism/', { locale: 'en-US', path: '/journalism/' });
await run('EN browser -> /tools/iptc/', { locale: 'en-US', path: '/tools/iptc/' });
await run('EN browser -> /about/', { locale: 'en-US', path: '/about/' });
await run('EN browser + lang=ar cookie -> /', { locale: 'en-US', cookie: 'ar' });
await run('Googlebot EN -> /', { locale: 'en-US', ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' });
await run('EN browser -> / then click arabic', { locale: 'en-US', click: '.lang-switch' });
await run('EN browser + lang=en cookie -> /', { locale: 'en-US', cookie: 'en' });
await browser.close();
