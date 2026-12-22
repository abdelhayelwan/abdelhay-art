import { chromium } from 'playwright-core';
const base = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [path, w, tag] of [['/en/', 390, 'nav-en-mob'], ['/', 390, 'nav-ar-mob'], ['/en/', 360, 'nav-en-360']]) {
  const page = await browser.newPage({ viewport: { width: w, height: 800 } });
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => {
    const nav = document.querySelector('.nav');
    const links = [...nav.querySelectorAll('a')].filter(a => getComputedStyle(a).display !== 'none');
    const box = nav.getBoundingClientRect();
    const clipped = links.filter(a => { const r = a.getBoundingClientRect(); return r.right > box.right + 1 || r.left < box.left - 1; }).map(a => a.textContent.trim());
    return { scrollW: nav.scrollWidth, clientW: nav.clientWidth, navH: Math.round(box.height), visible: links.map(a => a.textContent.trim()), clipped };
  });
  console.log(tag, JSON.stringify(info));
  await page.screenshot({ path: `/downloads/${tag}.png`, clip: { x: 0, y: 0, width: w, height: 200 } });
  await page.close();
}
await browser.close();
