export interface WritingItem {
  title: string;
  href: string;
  lang?: 'ar' | 'en';
  note?: string;
}

export interface WritingGroup {
  id: string;
  label: string;
  intro: string;
  items: WritingItem[];
}

export const writing: WritingGroup[] = [
  {
    id: 'coverage',
    label: 'تغطيات',
    intro: 'تغطيات صحفية لمؤتمرات وفعاليات حضرتها، منشورة على مدارات.',
    items: [
      { title: 'ثمانية عشر جلسة في يومين: ما خرجت به من منتدى مصر للإعلام', href: 'https://madarat.site/news/article-mxqd0i61' },
      { title: 'HWPL تنظّم فعالية «تكريم وسائل الإعلام ٢٠٢٦» وتبحث تحويل الاهتمام إلى عمل ملموس', href: 'https://madarat.site/news/hwpl-mxlwc4z3' },
      { title: 'HWPL تحتفي بالصحفيين في فعاليتها الإعلامية لعام ٢٠٢٦', href: 'https://madarat.site/news/hwpl-2026-mxhpsp06' },
      { title: 'جرجس فكري في ملتقى أريج: صعوبات صناعة المحتوى السياسي وسؤال العلاقة بين الصحفيين وصنّاع المحتوى', href: 'https://madarat.site/news/article-mxhonp16' },
    ],
  },
  {
    id: 'madarat',
    label: 'مدارات',
    intro: 'تحقيقات ومقالات باسمي على منصتي، بمصادرها ومنهجيتها.',
    items: [
      { title: 'شائعة وفاة محمد منير: من منشور محذوف إلى بيان الأسرة', href: 'https://madarat.site/news/article-mxfyni4n' },
      { title: 'آيزنكوت يطيح بنتنياهو.. ومن يمسك ملف غزة؟ أسئلة لم تُحسم بعد', href: 'https://madarat.site/news/eisenkot-government-gaza-questions-2026-12-12' },
      { title: 'ماذا بقي من قائمة ٢٠١٨؟ ٣٧ نطاقًا على الأقل ما زالت تعطي الإشارة نفسها', href: 'https://madarat.site/news/ooni-2018-list-what-remains-2026' },
      { title: 'ما تُظهره قياسات OONI عن ٩٣ موقعًا إخباريًا ظهرت في قائمة الحجب عام ٢٠١٨', href: 'https://madarat.site/news/ooni-93-2018-mx399rmj' },
      { title: 'الفجوة الرقمية: سرعة الإنترنت الثابت تختلف من محافظة لأخرى، ولم نجد بيانات رسمية تفسّر السبب', href: 'https://madarat.site/news/digital-divide-fixed-internet-egypt' },
      { title: 'من الإجابة إلى التنفيذ: لماذا يثير وكيل Instinct كل هذا الجدل؟', href: 'https://madarat.site/news/instinct-mxnfx1r3' },
    ],
  },
  {
    id: 'medium',
    label: 'Medium',
    intro: 'تحليلات أطول عن الإعلام والتقنية والسياسة.',
    items: [
      {
        title: 'From Sun to Flight: What if China Rules the Physics of AI?',
        href: 'https://abdelhay-mohamed-elwan.medium.com/from-sun-to-flight-what-if-china-rules-the-physics-of-ai-the-pharaonic-third-way-d894118a281b',
        lang: 'en',
        note: 'نفس مقال «من شمس الشرق إلى تحليق الغرب» بالإنجليزية',
      },
      {
        title: 'من «فيتنام الستينيات» إلى تفويض البرلمان: هل يقرأ القرار السياسي المصري دروس التاريخ؟',
        href: 'https://abdelhay-mohamed-elwan.medium.com/من-فيتنام-الستينيات-إلى-تفويض-البرلمان-هل-يقرأ-القرار-السياسي-المصري-دروس-التاريخ-12104b1d2ffd',
      },
      {
        title: 'The Future of Visual Creation: How AI is Redefining Art Direction and Video Editing',
        href: 'https://abdelhay-mohamed-elwan.medium.com/the-future-of-visual-creation-how-ai-is-redefining-art-direction-and-video-editing-the-future-of-ce6a6777c0c4',
        lang: 'en',
      },
    ],
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    intro: 'مقالات عن الإبداع والذكاء الاصطناعي والصحافة.',
    items: [
      {
        title: 'من شمس الشرق إلى تحليق الغرب: الذكاء الاصطناعي وسباق إعادة التشكيل',
        href: 'https://www.linkedin.com/pulse/%D9%85%D9%86-%D8%B4%D9%85%D8%B3-%D8%A7%D9%84%D8%B4%D8%B1%D9%82-%D8%A5%D9%84%D9%89-%D8%AA%D8%AD%D9%84%D9%8A%D9%82-%D8%A7%D9%84%D8%BA%D8%B1%D8%A8-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%88%D8%B3%D8%A8%D8%A7%D9%82-%D8%A5%D8%B9%D8%A7%D8%AF%D8%A9-elwan-an6le/',
        note: 'وبالإنجليزية على Medium: From Sun to Flight',
      },
      {
        title: 'الصحافة الرقمية في مصر: بين سيف الاتهام ورهان المظلة النقابية',
        href: 'https://www.linkedin.com/pulse/%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D9%81%D8%A9-%D8%A7%D9%84%D8%B1%D9%82%D9%85%D9%8A%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-%D8%A8%D9%8A%D9%86-%D8%B3%D9%8A%D9%81-%D8%A7%D9%84%D8%A7%D8%AA%D9%87%D8%A7%D9%85-%D9%88%D8%B1%D9%87%D8%A7%D9%86-%D8%A7%D9%84%D9%85%D8%B8%D9%84%D8%A9-%D8%A7%D9%84%D9%86%D9%82%D8%A7%D8%A8%D9%8A%D8%A9-elwan-ot8be/',
      },
      {
        title: 'The Rise of the Hybrid Creative: Merging Art Direction & AI Workflows',
        href: 'https://www.linkedin.com/pulse/rise-hybrid-creative-merging-art-direction-ai-workflows-elwan-iig9e/',
        lang: 'en',
      },
      {
        title: 'هل يهدد الذكاء الاصطناعي مصمم الهويات البصرية والمونتير؟',
        href: 'https://www.linkedin.com/pulse/%D9%87%D9%84-%D9%8A%D9%87%D8%AF%D8%AF-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%85%D8%B5%D9%85%D9%85-%D8%A7%D9%84%D9%87%D9%88%D9%8A%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D8%B5%D8%B1%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D9%85%D9%88%D9%86%D8%AA%D9%8A%D8%B1-elwan-ayn6e/',
      },
    ],
  },
];
