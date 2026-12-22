import { chromium } from 'playwright-core';
const base = process.argv[2];
const shots = [
  ['/', 1280, 'hdr-ar-desk', { x: 0, y: 0, width: 1280, height: 130 }],
  ['/en/', 1280, 'hdr-en-desk', { x: 0, y: 0, width: 1280, height: 130 }],
  ['/', 390, 'hdr-ar-mob', { x: 0, y: 0, width: 390, height: 150 }],
  ['/en/', 390, 'hdr-en-mob', { x: 0, y: 0, width: 390, height: 150 }],
];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
for (const [path, w, tag, clip] of shots) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const p = `/downloads/${tag}.png`;
  await page.screenshot({ path: p, clip });
  console.log(p);
  await page.close();
}
await browser.close();
