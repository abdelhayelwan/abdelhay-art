import alghadHeroBoard from '../assets/img/alghad-social/hero-board.webp';
import alghadFashion from '../assets/img/alghad-fashion.webp';
import alghadSchool from '../assets/img/alghad-school-supplies.webp';
import abcBallon from '../assets/img/abc-ballon-dor.webp';
import abcHeat from '../assets/img/abc-heat-explainer.webp';
import abcHealth from '../assets/img/abc-healthcare.webp';
import abcBoard from '../assets/img/abc/abc-board.webp';
import madaratBoard from '../assets/img/madarat/madarat-board.webp';
import cairoMatba5 from '../assets/img/cairo-matba5.webp';
import moroSocial from '../assets/img/moro-social.webp';
import youtubeAi from '../assets/img/youtube-ai-content.webp';
import tiktokRedSea from '../assets/img/tiktok-red-sea.webp';
import tiktokVietnam from '../assets/img/tiktok-vietnam.webp';

// English mirrors of the Arabic home and design data in site.ts.
// Same items, same order, translated. Article titles stay in Arabic because
// they are the headlines as published on madarat.site.

export const heroCasesEn = [
  {
    slug: 'alghad-identity',
    name: 'Alghad TV identity',
    src: alghadHeroBoard,
    alt: 'Four published Alghad cards: breaking, investigation, feature and a reel cover, under the Alghad logo and the section colour strip',
  },
  {
    slug: 'abc-news-egypt',
    name: 'ABC News Egypt',
    src: abcBoard,
    alt: 'A board from the ABC News Egypt identity: the logo on black, an orange and white colour strip, and four published reel covers',
  },
];

export const worksEn = [
  {
    slug: 'alghad-identity',
    title: 'Alghad identity: from screen to social',
    client: 'Alghad TV',
    year: '2020 – 2026',
    tags: 'Visual identity · Art direction · Social',
    summary: 'How a news channel identity moves from the screen to social media without losing its character.',
    cover: alghadHeroBoard,
    coverAlt: 'Four published Alghad cards: breaking, investigation, feature and a reel cover, under the Alghad logo and the section colour strip',
    layout: 'wide',
  },
  {
    slug: 'abc-news-egypt',
    title: 'ABC News Egypt: one identity across every story',
    client: 'ABC News Egypt',
    year: '2025',
    tags: 'Visual identity · Motion',
    summary: 'Building the visual identity of a digital news platform and applying it to news, explainers and sport.',
    cover: abcBoard,
    coverAlt: 'A board from the ABC News Egypt identity: the logo on black, an orange and white colour strip, and four published reel covers',
    layout: 'tall',
  },
  {
    slug: 'madarat',
    title: 'Madarat: a news platform built from scratch',
    client: 'Madarat',
    year: '2026',
    tags: 'Product · Editorial · AI',
    summary: 'From an idea to a published platform: the design, the newsroom, the production line, and showing up in search.',
    cover: madaratBoard,
    coverAlt: 'A board from the Madarat identity: the logo, the platform colour strip, and four screens from the published site',
    layout: 'wide',
  },
];

export const otherWorkEn = [
  { src: cairoMatba5, alt: 'The animated Cairo Matba5 channel logo', caption: 'Cairo Matba5 — animated logo' },
  { src: moroSocial, alt: 'A social ad for Moro ice cream', caption: 'Moro — social ad' },
  { src: tiktokRedSea, alt: 'Frame from the Hamra al-Assad reel in the Ayyam al-Zaman series: a man in period dress and a turban, with the TikTok mark and the episode name', caption: 'Ayyam al-Zaman — Hamra al-Assad' },
  { src: tiktokVietnam, alt: 'A short TikTok video about Vietnam', caption: 'TikTok — Vietnam' },
  { src: youtubeAi, alt: 'An AI production piece', caption: 'AI production' },
  { src: alghadFashion, alt: 'A reel from Alghad TV', caption: 'Alghad — reel' },
  { src: alghadSchool, alt: 'A human-interest report from Alghad TV', caption: 'Alghad — human-interest report' },
  { src: abcBallon, alt: 'A sports reel from ABC News Egypt', caption: 'ABC — Ballon d’Or' },
  { src: abcHeat, alt: 'An explainer reel from ABC News Egypt', caption: 'ABC — explainer' },
];

export const investigationsEn = [
  { title: 'شائعة وفاة محمد منير: من منشور محذوف إلى بيان الأسرة', href: 'https://madarat.site/news/article-mxfyni4n' },
  { title: 'آيزنكوت يطيح بنتنياهو.. ومن يمسك ملف غزة؟', href: 'https://madarat.site/news/eisenkot-government-gaza-questions-2026-12-12' },
  { title: 'ماذا بقي من قائمة ٢٠١٨؟ ٣٧ نطاقًا ما زالت تعطي الإشارة نفسها', href: 'https://madarat.site/news/ooni-2018-list-what-remains-2026' },
  { title: 'ما تُظهره قياسات OONI عن ٩٣ موقعًا إخباريًا ظهر في قائمة الحجب ٢٠١٨', href: 'https://madarat.site/news/ooni-93-2018-mx399rmj' },
  { title: 'الفجوة الرقمية: سرعة الإنترنت الثابت تختلف من محافظة لأخرى', href: 'https://madarat.site/news/digital-divide-fixed-internet-egypt' },
  { title: 'من الإجابة إلى التنفيذ: لماذا يثير وكيل Instinct كل هذا الجدل؟', href: 'https://madarat.site/news/instinct-mxnfx1r3' },
];

export const tracksEn = [
  {
    id: 'design',
    label: 'Design & media',
    href: '/en/design/',
    line: 'Visual identities, art direction, motion and reels, and AI production — for channels, companies and platforms.',
    meta: 'Alghad · ABC News Egypt · Madarat',
  },
  {
    id: 'journalism',
    label: 'Journalism',
    href: '/en/journalism/',
    line: 'Investigations and essays published under my name, with their sources and original links.',
    meta: 'Madarat · Medium · LinkedIn',
  },
];

export const designFiltersEn = ['All', 'Identity', 'Art direction', 'Motion', 'Reels', 'AI'];

export const designItemsEn = [
  {
    title: 'Alghad TV identity: from screen to social',
    caption: 'A full visual identity, news packages, and daily art direction · 2020 – 2026',
    cats: ['Identity', 'Art direction'],
    href: '/en/work/alghad-identity/',
    cta: 'Case study',
    img: alghadHeroBoard,
    alt: 'Four published Alghad cards: breaking, investigation, feature and a reel cover, under the Alghad logo and the section colour strip',
  },
  {
    title: 'ABC News Egypt: one identity across every story',
    caption: 'Building a digital news platform identity and applying it to news, explainers and sport · 2025',
    cats: ['Identity', 'Motion'],
    href: '/en/work/abc-news-egypt/',
    cta: 'Case study',
    img: abcBoard,
    alt: 'A board from the ABC News Egypt identity: the logo on black, an orange and white colour strip, and four published reel covers',
  },
  {
    title: 'Madarat: a news platform built from scratch',
    caption: 'A digital product: identity, design, newsroom, and production line · 2026',
    cats: ['Identity', 'Motion'],
    href: '/en/work/madarat/',
    cta: 'Case study',
    img: madaratBoard,
    alt: 'A board from the Madarat identity: the logo, the platform colour strip, and four screens from the published site',
  },
  {
    title: 'Cairo Matba5 — animated logo',
    caption: 'An animated logo and opener for a cooking channel',
    cats: ['Motion'],
    img: cairoMatba5,
    alt: 'The animated Cairo Matba5 channel logo',
  },
  {
    title: 'Moro — social ad',
    caption: 'Idea, art direction and a short ad for Moro ice cream',
    cats: ['Motion'],
    img: moroSocial,
    alt: 'A social ad for Moro ice cream',
  },
  {
    title: 'Ayyam al-Zaman — Hamra al-Assad',
    caption: 'A 30-second reel from a history series in a selfie style: a re-enactment of the Hamra al-Assad expedition',
    cats: ['Reels'],
    img: tiktokRedSea,
    alt: 'Frame from the Hamra al-Assad reel in the Ayyam al-Zaman series: a man in period dress and a turban, with the TikTok mark and the episode name',
  },
  {
    title: 'TikTok — Vietnam',
    caption: 'A series of short videos',
    cats: ['Reels'],
    img: tiktokVietnam,
    alt: 'A short TikTok video about Vietnam',
  },
  {
    title: 'AI production',
    caption: 'An AI image and video production line, with the method documented',
    cats: ['AI'],
    img: youtubeAi,
    alt: 'An AI production piece',
  },
  {
    title: 'Alghad — reel',
    caption: 'A reel produced by the Alghad team',
    cats: ['Reels', 'Art direction'],
    img: alghadFashion,
    alt: 'A reel from Alghad TV',
  },
  {
    title: 'Alghad — human-interest report',
    caption: 'Visual treatment for a human-interest report',
    cats: ['Art direction'],
    img: alghadSchool,
    alt: 'A human-interest report from Alghad TV',
  },
  {
    title: 'ABC — Ballon d’Or',
    caption: 'A sports reel with motion graphics',
    cats: ['Motion', 'Reels'],
    img: abcBallon,
    alt: 'A sports reel from ABC News Egypt',
  },
  {
    title: 'ABC — explainer',
    caption: 'An explainer video with animated infographics',
    cats: ['Motion', 'AI'],
    img: abcHeat,
    alt: 'An explainer reel from ABC News Egypt',
  },
];
