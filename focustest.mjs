import { chromium } from 'playwright-core';
const base = process.argv[2];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await p.goto(base + '/design/', { waitUntil: 'networkidle' });
const seq = [];
for (let i = 0; i < 6; i++) {
  await p.keyboard.press('Tab');
  const info = await p.evaluate(() => {
    const el = document.activeElement;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { tag: el.tagName, text: (el.textContent || '').trim().slice(0, 24), outline: cs.outlineWidth + ' ' + cs.outlineStyle + ' ' + cs.outlineColor, visible: r.width > 0 && r.height > 0 };
  });
  seq.push(info);
  if (i === 1) await p.screenshot({ path: '/downloads/focus-1.png', clip: { x: 0, y: 0, width: 1440, height: 120 } });
  if (i === 3) await p.screenshot({ path: '/downloads/focus-3.png', clip: { x: 0, y: 0, width: 1440, height: 120 } });
}
console.log(JSON.stringify(seq, null, 1));
await b.close();
