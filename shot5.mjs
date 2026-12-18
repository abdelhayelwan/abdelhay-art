import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const s of [{ n: 'c-desk', w: 1440, h: 900, d: 1 }, { n: 'c-mob', w: 390, h: 844, d: 2 }]) {
  const c = await b.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.d, locale: 'ar-EG' });
  const p = await c.newPage();
  await p.goto(base + '/work/alghad-identity/', { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: '/tmp/' + s.n + '.png', fullPage: true });
  console.log(s.n, await p.evaluate(() => document.documentElement.scrollHeight));
  await c.close();
}
await b.close();
