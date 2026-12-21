import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const out = [];
for (const [w, url] of [[1440, base + '/design/'], [390, base + '/design/'], [1440, base + '/en/design/'], [390, base + '/en/design/']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: 'networkidle' });
  const mark = await p.locator('.brand-mark').first().boundingBox();
  const link = await p.locator('.brand-mark-link').first().boundingBox();
  const nameBox = await p.locator('.brand-name').first().boundingBox();
  const cursor = await p.evaluate(() => getComputedStyle(document.querySelector('.brand-mark-link')).cursor);
  const aria = await p.getAttribute('.brand-mark-link', 'aria-label');
  const href = await p.getAttribute('.brand-mark-link', 'href');
  const nameHref = await p.getAttribute('.brand-name', 'href');
  const headerH = await p.evaluate(() => document.querySelector('.site-header').getBoundingClientRect().height);
  await p.screenshot({ path: `/downloads/hdr-${w}-${url.includes('/en/') ? 'en' : 'ar'}.png`, clip: { x: 0, y: 0, width: w, height: Math.ceil(headerH) + 10 } });
  // click the mark and see if we land on home
  await p.mouse.click(mark.x + mark.width / 2, mark.y + mark.height / 2);
  await p.waitForTimeout(700);
  out.push({ w, lang: url.includes('/en/') ? 'en' : 'ar', mark, linkTap: link, nameBox, cursor, aria, href, nameHref, headerH, landed: p.url() });
  await p.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
