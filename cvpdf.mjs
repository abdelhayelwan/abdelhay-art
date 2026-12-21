import { chromium } from 'playwright-core';

const url = process.argv[2] || 'https://abdelhay.art/en/cv/';
const out = process.argv[3] || '/downloads/Abdelhay_Elwan_CV_English_2026.pdf';

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1100, height: 1400 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.addStyleTag({ content: `
  header, footer, .skip, .skip-link, #back-to-top, .back-to-top, .hero-actions,
  nav, .nav, .site-header, .site-footer, .btn { display: none !important; }
  html, body { background: #fff !important; }
  body { font-size: 12px !important; }
  .tool-hero { padding: 0 0 6px !important; }
  h1 { font-size: 23px !important; margin: 0 0 3px !important; }
  .lede { font-size: 11.5px !important; margin: 0 0 6px !important; max-width: none !important; }
  .eyebrow { font-size: 9px !important; margin: 0 0 2px !important; letter-spacing: .08em; }
  .section, .section--tight { padding: 11px 0 !important; }
  .sec-head { margin: 0 0 4px !important; }
  h2 { font-size: 13px !important; margin: 0 !important; text-transform: uppercase; letter-spacing: .06em; }
  .timeline { margin: 0 !important; border-top: none !important; }
  .timeline li { grid-template-columns: 178px 1fr !important; gap: 14px !important; align-items: baseline !important; }
  .timeline li { padding: 4px 0 !important; font-size: 11.5px !important; line-height: 1.35 !important;
                 break-inside: avoid; page-break-inside: avoid; }
  .meta-table { font-size: 11.5px !important; width: 100% !important; }
  .meta-table th, .meta-table td { padding: 3px 0 !important; vertical-align: top; }
  .wrap { max-width: none !important; padding: 0 !important; margin: 0 !important; }
  a { color: #111 !important; text-decoration: none !important; }
  @page { size: A4; margin: 14mm 15mm; }
` });
await page.waitForTimeout(400);
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('wrote', out);
