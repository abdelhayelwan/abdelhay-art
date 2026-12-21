import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
await page.goto('https://abdelhay.art/', { waitUntil: 'networkidle' });
const out = await page.evaluate(() => {
  const res = [];
  document.querySelectorAll('section, div').forEach(el => {
    const r = el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    if (r.height > 90 && r.height < 400 && top > 2000 && top < 2900) {
      const s = getComputedStyle(el);
      res.push({ tag: el.tagName, cls: el.className.toString().slice(0,60), top: Math.round(top), h: Math.round(r.height), opacity: s.opacity, text: el.textContent.trim().slice(0,50) });
    }
  });
  return res;
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
