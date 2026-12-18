import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const c = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'ar-EG' });
const p = await c.newPage();
await p.goto(base + '/work/alghad-identity/', { waitUntil: 'networkidle' });
const h = await p.evaluate(() => document.documentElement.scrollHeight);
console.log('height', h);
const slices = Math.ceil(h / 900);
for (let i = 0; i < slices; i++) {
  const y = i * 900;
  await p.evaluate((yy) => window.scrollTo(0, yy), y);
  await p.waitForTimeout(650);
  await p.screenshot({ path: '/tmp/slice-' + String(i).padStart(2, '0') + '.png' });
}
await c.close();
await b.close();
