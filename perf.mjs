import { chromium } from 'playwright-core';
const url = process.argv[2], tag = process.argv[3] || 'x';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const bytes = {};
page.on('response', async r => {
  try { const h = r.headers()['content-length']; if (h) bytes[r.url()] = parseInt(h, 10); } catch {}
});
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
const loadMs = Date.now() - t0;
await page.waitForTimeout(2500);
const m = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const res = performance.getEntriesByType('resource');
  const paint = performance.getEntriesByType('paint');
  return {
    dcl: Math.round(nav.domContentLoadedEventEnd),
    load: Math.round(nav.loadEventEnd),
    ttfb: Math.round(nav.responseStart),
    fcp: Math.round((paint.find(p => p.name === 'first-contentful-paint') || {}).startTime || 0),
    requests: res.length + 1,
    transferKB: Math.round(res.reduce((a, r) => a + (r.transferSize || 0), 0) / 1024),
    videos: res.filter(r => /\.mp4/.test(r.name)).map(r => ({ n: r.name.split('/').pop(), kb: Math.round(r.transferSize / 1024), init: r.initiatorType })),
    lcp: Math.round((performance.getEntriesByType('largest-contentful-paint').slice(-1)[0] || {}).startTime || 0)
  };
});
console.log(tag, JSON.stringify({ loadMs, ...m }));
await browser.close();
