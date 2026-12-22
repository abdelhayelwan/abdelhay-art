import { chromium } from 'playwright-core';
const url = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const cdp = await page.context().newCDPSession(page);
await cdp.send('Network.enable');
const perReq = new Map();
cdp.on('Network.requestWillBeSent', e => perReq.set(e.requestId, { url: e.request.url }));
cdp.on('Network.loadingFinished', e => { const r = perReq.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(5000);
let total = 0, mp4 = [];
for (const r of perReq.values()) {
  if (!r.bytes) continue;
  total += r.bytes;
  if (/\.mp4/.test(r.url)) mp4.push({ url: r.url.split('/').pop(), bytes: r.bytes });
}
console.log(JSON.stringify({ url, pageTotalKB: Math.round(total / 1024), mp4OnLoad: mp4, mp4TotalKB: Math.round(mp4.reduce((a, b) => a + b.bytes, 0) / 1024) }, null, 1));
await browser.close();
