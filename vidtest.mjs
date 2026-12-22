import { chromium } from 'playwright-core';
const url = process.argv[2];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const reqs = [];
page.on('response', r => { if (/\.mp4/.test(r.url())) reqs.push({ status: r.status(), len: r.headers()['content-length'], range: r.request().headers()['range'] }); });
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(3000);
const before = await page.evaluate(() => {
  const v = document.querySelector('.showreel-video');
  if (!v) return { found: false };
  return { found: true, paused: v.paused, readyState: v.readyState, currentTime: v.currentTime, preload: v.preload, duration: Math.round(v.duration), buffered: v.buffered.length ? Math.round(v.buffered.end(0)) : 0, w: v.clientWidth, h: v.clientHeight };
});
const mp4Before = reqs.slice();
// click play
await page.evaluate(() => { const v = document.querySelector('.showreel-video'); v.muted = true; v.play(); });
await page.waitForTimeout(4000);
const after = await page.evaluate(() => { const v = document.querySelector('.showreel-video'); return { paused: v.paused, currentTime: +v.currentTime.toFixed(1), readyState: v.readyState }; });
console.log(JSON.stringify({ url, before, mp4RequestsOnLoad: mp4Before, mp4RequestsTotal: reqs, after }, null, 1));
await browser.close();
