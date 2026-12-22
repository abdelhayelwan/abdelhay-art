import { chromium } from 'playwright-core';
const base = process.argv[2];
const pairs = [
  ['/', '/en/'],
  ['/cv/', '/en/cv/'],
  ['/about/', '/en/about/'],
  ['/journalism/', '/en/journalism/'],
  ['/design/', '/en/design/'],
  ['/tools/', '/en/tools/'],
];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const out = {};
for (const pair of pairs) {
  for (const p of pair) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(base + p, { waitUntil: 'networkidle' });
    const data = await page.evaluate(() => {
      const main = document.querySelector('main') || document.body;
      const secs = [...main.querySelectorAll(':scope > section, :scope > div > section')].map((s) => {
        const h = s.querySelector('h1,h2,h3');
        return {
          cls: s.className.toString().replace('section', '').trim() || '(none)',
          id: s.id || '',
          head: h ? h.textContent.trim().replace(/\s+/g, ' ').slice(0, 70) : '',
          items: s.querySelectorAll('li').length,
          figures: s.querySelectorAll('figure, .d-item, .case-slide, .ext-row, .strip figure').length,
          rows: s.querySelectorAll('tr').length,
          imgs: s.querySelectorAll('img').length,
          videos: s.querySelectorAll('video').length,
        };
      });
      const imgs = [...main.querySelectorAll('img')].map(i => (i.currentSrc || i.src).split('/').pop().split('.')[0].replace(/\.[0-9a-f]{8}$/, ''));
      const links = [...main.querySelectorAll('a')].map(a => a.getAttribute('href')).filter(Boolean);
      const tl = [...main.querySelectorAll('.timeline li')].map(li => li.textContent.trim().replace(/\s+/g, ' '));
      const tableRows = [...main.querySelectorAll('.meta-table tr')].map(tr => tr.querySelector('th')?.textContent.trim());
      const h1 = document.querySelector('h1')?.textContent.trim().replace(/\s+/g, ' ');
      const title = document.title;
      const meta = document.querySelector('meta[name="description"]')?.getAttribute('content');
      return { h1, title, meta, secs, imgs, linkCount: links.length, links: links.slice(0, 200), tl, tableRows };
    });
    out[p] = data;
    await page.close();
  }
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
