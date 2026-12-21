import { chromium } from 'playwright-core';
const [url, tag] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [w,h] of [[390,844],[1440,900]]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h} });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil:'load' });
  const fig = p.locator('.reel-player');
  await fig.scrollIntoViewIfNeeded();
  await p.evaluate(async () => { const v=document.querySelector('.reel-player video'); v.muted=true; await v.play(); });
  await p.waitForTimeout(4000);
  const st = await p.evaluate(() => { const v=document.querySelector('.reel-player video'); return {t:Math.round(v.currentTime*10)/10, paused:v.paused}; });
  await fig.screenshot({ path: `/downloads/${tag}-playing-${w}.png` });
  console.log(JSON.stringify({w, ...st}));
  await ctx.close();
}
await b.close();
