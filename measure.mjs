import { chromium } from 'playwright-core';

const url = process.argv[2];
const tag = process.argv[3];
const lang = process.argv[4] || 'ar';
const sizes = [[390, 844], [1440, 900]];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });

for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__lcp = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; })
      .observe({ type: 'largest-contentful-paint', buffered: true });
  });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  const data = await page.evaluate(() => {
    const res = performance.getEntriesByType('resource');
    const mp4 = res.filter(r => r.name.includes('.mp4'));
    const bytes = res.reduce((a, r) => a + (r.transferSize || 0), 0);
    const v = document.querySelector('.reel-player video');
    return {
      lcp: Math.round(window.__lcp),
      resources: res.length,
      transferKB: Math.round(bytes / 1024),
      mp4requests: mp4.length,
      htmlKB: Math.round((performance.getEntriesByType('navigation')[0].transferSize || 0) / 1024),
      videoPreload: v ? v.preload : null,
      videoReadyState: v ? v.readyState : null,
      videoW: v ? Math.round(v.getBoundingClientRect().width) : null,
      videoH: v ? Math.round(v.getBoundingClientRect().height) : null,
      docScrollW: document.documentElement.scrollWidth,
      viewportW: window.innerWidth,
    };
  });
  const fig = page.locator('.reel-player');
  const hasFig = (await fig.count()) > 0;
  if (hasFig) {
    await fig.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await fig.screenshot({ path: `/downloads/${tag}-${lang}-${w}-player.png` });
  }
  await page.screenshot({ path: `/downloads/${tag}-${lang}-${w}.png` });
  const play = hasFig ? await page.evaluate(async () => {
    const v = document.querySelector('.reel-player video');
    if (!v) return 'no video';
    v.muted = true;
    try { await v.play(); } catch (e) { return 'play rejected: ' + e.message; }
    await new Promise(r => setTimeout(r, 1500));
    const t = v.currentTime;
    v.pause();
    return { currentTime: Math.round(t * 10) / 10, duration: Math.round(v.duration * 10) / 10, w: v.videoWidth, h: v.videoHeight };
  }) : 'no player';
  console.log(JSON.stringify({ width: w, ...data, play }));
  await ctx.close();
}
await browser.close();
