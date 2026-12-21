import { chromium } from 'playwright-core';
const [url, tag] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(async () => {
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  await new Promise(r => { let y = 0; const s = setInterval(() => { window.scrollTo(0, y += 700); if (y > document.body.scrollHeight) { clearInterval(s); r(); } }, 30); });
  await Promise.all([...document.images].map(i => i.complete ? Promise.resolve() : new Promise(res => { i.onload = i.onerror = res; })));
  window.scrollTo(0, 0);
});
await p.waitForTimeout(500);
const sections = await p.$$('.case-sec');
let i = 0;
for (const s of sections) {
  const k = await s.$eval('.case-kicker', e => e.textContent.trim()).catch(() => '');
  if (i < 5) await s.screenshot({ path: `/downloads/${tag}-s${i}.png` });
  console.log(i, k);
  i++;
}
await b.close();
