import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const targets = [
  { n: 'desk', w: 1440, h: 900, d: 1 },
  { n: 'mob', w: 390, h: 844, d: 2 },
];
for (const t of targets) {
  const c = await b.newContext({ viewport: { width: t.w, height: t.h }, deviceScaleFactor: t.d, locale: 'ar-EG' });
  const p = await c.newPage();
  await p.goto(base + '/work/alghad-identity/', { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '.site-header{position:absolute!important;top:0;inset-inline:0}' });
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  const n = Math.ceil(h / t.h);
  for (let i = 0; i < n; i++) {
    await p.evaluate((y) => window.scrollTo(0, y), i * t.h);
    await p.waitForTimeout(600);
    await p.screenshot({ path: '/tmp/' + t.n + '-' + String(i).padStart(2, '0') + '.png' });
  }
  console.log(t.n, 'height', h, 'slices', n);
  await c.close();
}
await b.close();
