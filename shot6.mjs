import { chromium } from 'playwright-core';
const base = 'http://127.0.0.1:4321';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const s of [{ n: 'c-desk', w: 1440, h: 900, d: 1 }, { n: 'c-mob', w: 390, h: 844, d: 2 }]) {
  const c = await b.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.d, locale: 'ar-EG' });
  const p = await c.newPage();
  await p.goto(base + '/work/alghad-identity/', { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    const imgs = Array.from(document.images);
    imgs.forEach((i) => { i.loading = 'eager'; });
    for (const i of imgs) { if (!i.complete) { try { await i.decode(); } catch (e) {} } }
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 600));
  });
  await p.waitForTimeout(1500);
  const broken = await p.evaluate(() => Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
  console.log(s.n, 'broken:', JSON.stringify(broken));
  await p.screenshot({ path: '/tmp/' + s.n + '.png', fullPage: true });
  await c.close();
}
await b.close();
