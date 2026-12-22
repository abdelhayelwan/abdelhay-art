import { chromium } from 'playwright-core';
const url = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const cdp = await page.context().newCDPSession(page);
await cdp.send('Network.enable');
const req = new Map();
cdp.on('Network.requestWillBeSent', e => req.set(e.requestId, { url: e.request.url, bytes: 0 }));
cdp.on('Network.dataReceived', e => { const r = req.get(e.requestId); if (r) r.bytes += e.dataLength; });
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(6000);
let total = 0; const mp4 = [];
for (const r of req.values()) { total += r.bytes; if (/\.mp4/.test(r.url)) mp4.push({ f: r.url.split('/').pop(), kb: Math.round(r.bytes / 1024) }); }
console.log(JSON.stringify({ url, pageTotalKB: Math.round(total / 1024), mp4 }));
// now play and measure
const before = mp4.reduce((a, b) => a + b.kb, 0);
await page.evaluate(() => { const v = document.querySelector('.showreel-video'); v.muted = true; v.play(); });
await page.waitForTimeout(6000);
let total2 = 0; const mp42 = [];
for (const r of req.values()) { total2 += r.bytes; if (/\.mp4/.test(r.url)) mp42.push({ f: r.url.split('/').pop(), kb: Math.round(r.bytes / 1024) }); }
console.log(JSON.stringify({ afterPlayTotalKB: Math.round(total2 / 1024), mp4: mp42, mp4BeforePlayKB: before }));
await browser.close();
