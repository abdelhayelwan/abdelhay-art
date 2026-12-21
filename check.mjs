import { chromium } from 'playwright-core';
const urls = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
for (const u of urls) {
  await p.goto(u, { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
    await new Promise(r => { let y = 0; const s = setInterval(() => { window.scrollTo(0, y += 700); if (y > document.body.scrollHeight) { clearInterval(s); r(); } }, 30); });
    await Promise.all([...document.images].map(i => i.complete ? Promise.resolve() : new Promise(res => { i.onload = i.onerror = res; })));
  });
  const r = await p.evaluate(() => ({
    emptySlots: document.querySelectorAll('.reel-shot--empty').length,
    broken: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src),
    figuresNoMedia: [...document.querySelectorAll('figure')].filter(f => !f.querySelector('img,video')).length,
    emptyBlocks: [...document.querySelectorAll('.case-body, .case-body-p, .case-sec')].filter(e => e.textContent.trim().length < 40 && !e.querySelector('img,video')).length,
  }));
  console.log(u, JSON.stringify(r));
}
await b.close();
