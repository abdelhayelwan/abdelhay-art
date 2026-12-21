export interface SectionColor {
  id: string;
  ar: string;
  en: string;
  color: string;
}

/**
 * Madarat section palette — the approved nine-section colours from the
 * motion-system identity decision (Nov 29, 2026), including the two
 * colour-blind corrections (عاجل → #F22E18, فن → #E5B93C).
 */
export const sections: SectionColor[] = [
  { id: 'politics', ar: 'سياسة', en: 'Politics', color: '#B3262E' },
  { id: 'breaking', ar: 'عاجل', en: 'Breaking', color: '#F22E18' },
  { id: 'economy', ar: 'الاقتصاد', en: 'Economy', color: '#0F7B5F' },
  { id: 'women', ar: 'المرأة والمجتمع', en: 'Women & Society', color: '#B5328A' },
  { id: 'art', ar: 'فن', en: 'Arts', color: '#E5B93C' },
  { id: 'tech', ar: 'تكنولوجيا', en: 'Technology', color: '#0A8CAB' },
  { id: 'sports', ar: 'رياضة', en: 'Sports', color: '#5E8C1A' },
  { id: 'investigations', ar: 'تحقيقات معمقة', en: 'Investigations', color: '#44566B' },
  { id: 'courses', ar: 'الكورسات', en: 'Courses', color: '#7A5CE0' },
];

export const primaryColor = '#2E157F';

export interface CanvasSize {
  id: string;
  w: number;
  h: number;
  ar: string;
  en: string;
}

export const sizes: CanvasSize[] = [
  { id: 'square', w: 1080, h: 1080, ar: 'مربع — ١٠٨٠×١٠٨٠', en: 'Square — 1080×1080' },
  { id: 'portrait', w: 1080, h: 1350, ar: 'طولي — ١٠٨٠×١٣٥٠', en: 'Portrait — 1080×1350' },
  { id: 'story', w: 1080, h: 1920, ar: 'ستوري — ١٠٨٠×١٩٢٠', en: 'Story — 1080×1920' },
  { id: 'link', w: 1200, h: 630, ar: 'لينك — ١٢٠٠×٦٣٠', en: 'Link (OG) — 1200×630' },
  { id: 'wide', w: 1920, h: 1080, ar: 'عريض — ١٩٢٠×١٠٨٠', en: 'Wide — 1920×1080' },
];
