import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [w, url] of [[1440,'https://abdelhay.art/design/'],[390,'https://abdelhay.art/design/']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(url, { waitUntil: 'networkidle' });
  const box = await p.locator('.brand-mark').first().boundingBox();
  const el = await p.evaluate(({x,y}) => { const e = document.elementFromPoint(x,y); return e ? e.tagName + '.' + e.className.baseVal ?? e.className : null; }, {x: box.x + box.width/2, y: box.y + box.height/2});
  const brandBox = await p.locator('.brand').first().boundingBox();
  const cursor = await p.evaluate(() => getComputedStyle(document.querySelector('.brand')).cursor);
  await p.mouse.click(box.x + box.width/2, box.y + box.height/2);
  await p.waitForTimeout(800);
  console.log(JSON.stringify({ w, markBox: box, brandBox, topElement: el, cursor, urlAfterClick: p.url() }));
  await p.close();
}
await b.close();
