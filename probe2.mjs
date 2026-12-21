import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
await page.goto('https://abdelhay.art/', { waitUntil: 'networkidle' });
const out = await page.evaluate(() => {
  const res = [];
  const walk = (el, depth) => {
    for (const c of el.children) {
      const r = c.getBoundingClientRect();
      const top = r.top + window.scrollY, bottom = top + r.height;
      if (bottom > 2700 && top < 3050) {
        res.push({ d: depth, tag: c.tagName, cls: c.className.toString().slice(0,50), top: Math.round(top), bottom: Math.round(bottom), h: Math.round(r.height), op: getComputedStyle(c).opacity, txt: c.textContent.trim().slice(0,40) });
      }
      if (depth < 3) walk(c, depth + 1);
    }
  };
  walk(document.body, 0);
  return res;
});
out.forEach(o => console.log(`${' '.repeat(o.d*2)}${o.tag}.${o.cls} top=${o.top} bottom=${o.bottom} h=${o.h} op=${o.op} "${o.txt}"`));
await browser.close();
