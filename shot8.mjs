import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const s of [{ n: 'c-desk', w: 1440, h: 900, d: 1 }, { n: 'c-mob', w: 390, h: 844, d: 2 }]) {
  const c = await b.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.d, locale: 'ar-EG' });
  const p = await c.newPage();
  await p.goto(base + '/work/alghad-identity/', { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    const imgs = Array.from(document.images);
    for (const i of imgs) {
      const src = i.currentSrc || i.src;
      i.loading = 'eager';
      i.removeAttribute('srcset');
      i.src = src;
    }
    await Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = r; i.onerror = r; }))));
    await new Promise((r) => setTimeout(r, 800));
  });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: '/tmp/' + s.n + '-full.png', fullPage: true });
  console.log(s.n, 'done');
  await c.close();
}
await b.close();
