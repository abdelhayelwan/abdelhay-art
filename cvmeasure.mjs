import { chromium } from 'playwright-core';
const urls = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const url of urls) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const rows = await page.$$eval('.timeline li', els => els.map(el => {
    const s = el.querySelector('span'), d = el.querySelector('div');
    const sb = s.getBoundingClientRect(), db = d.getBoundingClientRect();
    return { date: s.textContent.trim(), text: d.textContent.trim().slice(0, 60),
             spanX: Math.round(sb.x), spanRight: Math.round(sb.right), spanW: Math.round(sb.width),
             divX: Math.round(db.x), divRight: Math.round(db.right) };
  }));
  console.log('==', url);
  const uniqDivX = [...new Set(rows.map(r => r.divX))];
  const uniqSpanW = [...new Set(rows.map(r => r.spanW))];
  rows.forEach(r => console.log(`  date="${r.date}" spanW=${r.spanW} spanX=${r.spanX} spanRight=${r.spanRight} | descX=${r.divX} | ${r.text}`));
  console.log('  desc X positions (should be 1):', uniqDivX, ' span widths:', uniqSpanW);
  await page.close();
}
await browser.close();
