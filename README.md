# abdelhay.art

الموقع الشخصي لعبدالحي علوان — مدير فني ومدير إبداعي، ومؤسس ورئيس تحرير منصة مدارات.

Personal site of Abdelhay Elwan: creative director, art director, and founder/editor-in-chief of Madarat.

## Stack

- [Astro](https://astro.build) 7 — static pages, zero framework JS in the browser.
- `@astrojs/vercel` — one serverless function (`/api/blocked/`) that proxies the public OONI API, because OONI does not send CORS headers.
- Self-hosted fonts (Almarai + IBM Plex Sans Arabic), Arabic-first RTL, no external CDNs.
- No analytics, no tracking, no ads.

## Tools (all run in the browser)

| Tool | Route | How it works |
| --- | --- | --- |
| Background removal | `/tools/remove-background/` | ISNet (quantized) via `@imgly/background-removal` + onnxruntime-web. Model is 44 MB, downloaded once on first use and cached by the browser. The image never leaves the device. |
| Image metadata check | `/tools/image-check/` | `exifr` reads EXIF/XMP/GPS locally; a clean copy can be exported without metadata. |
| Site blocking check | `/tools/blocked-check/` | Queries the public OONI API for Egyptian measurements through a small serverless proxy. |

Model assets live in `public/tools-assets/` (chunked, see `resources.json`).

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## License

The site's own code is released for reuse. The background-removal engine,
`@imgly/background-removal`, is licensed **AGPL-3.0**; its source is available at
[github.com/imgly/background-removal-js](https://github.com/imgly/background-removal-js),
and this repository is public so the corresponding source of this site is available too.
