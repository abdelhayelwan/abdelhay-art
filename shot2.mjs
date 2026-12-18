import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const shots = [
  { name: 'n-home', url: '/', full: false },
  { name: 'n-home-full', url: '/', full: true },
  { name: 'n-design', url: '/design/', full: false },
  { name: 'n-design-full', url: '/design/', full: true },
  { name: 'n-journalism', url: '/journalism/', full: false },
  { name: 'n-journalism-full', url: '/journalism/', full: true },
];
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'ar-EG' });
  const page = await ctx.newPage();
  await page.goto(base + s.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => { document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in')); });
  if (s.full) { await page.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));} window.scrollTo(0,0); }); }
  await page.waitForTimeout(900);
  await page.screenshot({ path: `/tmp/${s.name}.png`, fullPage: s.full });
  console.log(s.name, await page.evaluate(() => document.documentElement.scrollHeight));
  await ctx.close();
}
await browser.close();
