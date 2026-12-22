import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const w of [390, 360]) {
  const page = await browser.newPage({ viewport: { width: w, height: 800 } });
  await page.goto('https://abdelhay-art-preview.vercel.app/en/', { waitUntil: 'networkidle' });
  const res = await page.evaluate(() => {
    const nav = document.querySelector('.nav');
    nav.style.fontSize = '12.5px';
    nav.style.gap = '6px 12px';
    const links = [...nav.querySelectorAll('a')].filter(a => getComputedStyle(a).display !== 'none');
    const total = links.reduce((n, a) => n + a.getBoundingClientRect().width, 0) + 12 * (links.length - 1);
    return { total: Math.round(total), avail: Math.round(nav.clientWidth), rows: Math.round(nav.getBoundingClientRect().height) };
  });
  console.log(w, JSON.stringify(res));
  await page.close();
}
await browser.close();
