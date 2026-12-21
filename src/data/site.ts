import alghadHeroBoard from '../assets/img/alghad-social/hero-board.webp';
import alghadFashion from '../assets/img/alghad-fashion.webp';
import alghadSchool from '../assets/img/alghad-school-supplies.webp';
import abcBallon from '../assets/img/abc-ballon-dor.webp';
import abcHeat from '../assets/img/abc-heat-explainer.webp';
import abcHealth from '../assets/img/abc-healthcare.webp';
import abcBoard from '../assets/img/abc/abc-board.webp';
import madaratHome from '../assets/img/madarat-home.webp';
import madaratBoard from '../assets/img/madarat/madarat-board.webp';
import cairoMatba5 from '../assets/img/cairo-matba5.webp';
import moroSocial from '../assets/img/moro-social.webp';
import youtubeAi from '../assets/img/youtube-ai-content.webp';
import tiktokRedSea from '../assets/img/tiktok-red-sea.webp';
import tiktokVietnam from '../assets/img/tiktok-vietnam.webp';

export const site = {
  name: 'عبدالحي علوان',
  nameEn: 'Abdelhay Elwan',
  role: 'مدير فني ومدير إبداعي',
  tagline: 'هويات بصرية · إدارة فنية · محتوى بالذكاء الاصطناعي',
  email: 'contact@abdelhay.art',
  phoneDisplay: '+20 100 033 0670',
  phoneHref: '+201000330670',
  location: 'الجيزة، مصر',
  socials: [
    { label: 'لينكدإن', href: 'https://www.linkedin.com/in/abdelhaymohamed', handle: 'in/abdelhaymohamed' },
    { label: 'بيهانس', href: 'https://www.behance.net/boodyelwan', handle: 'behance.net/boodyelwan' },
    { label: 'إنستجرام', href: 'https://www.instagram.com/abdelhayelwan', handle: '@abdelhayelwan' },
    { label: 'تيك توك', href: 'https://www.tiktok.com/@abdelhay.elwan', handle: '@abdelhay.elwan' },
    { label: 'يوتيوب', href: 'https://www.youtube.com/@abdelhayelwan', handle: '@abdelhayelwan' },
  ],
};

export const nav = [
  { label: 'الرئيسية', href: '/' },
  { label: 'إعلام وتصميم', href: '/design/' },
  { label: 'صحافة', href: '/journalism/' },
  { label: 'أدوات', href: '/tools/' },
  { label: 'عني', href: '/about/' },
  { label: 'السيرة', href: '/cv/' },
  { label: 'تواصل', href: '/contact/' },
];

export const heroCases = [
  { slug: 'alghad-identity', name: 'هوية قناة الغد', src: alghadHeroBoard, alt: 'أربع كروت منشورة من قناة الغد: عاجل، تحقيق، موضوع، وغلاف ريل، تحت لوجو الغد وشريط ألوان الأقسام' },
  { slug: 'abc-news-egypt', name: 'ABC News Egypt', src: abcBoard, alt: 'لوحة من هوية ABC News Egypt: اللوجو على أسود، شريط ألوان برتقالي وأبيض، وأربع أغلفة ريل منشورة' },
];

export const investigations = [
  {
    title: 'شائعة وفاة محمد منير: من منشور محذوف إلى بيان الأسرة',
    href: 'https://madarat.site/news/article-mxfyni4n',
  },
  {
    title: 'آيزنكوت يطيح بنتنياهو.. ومن يمسك ملف غزة؟',
    href: 'https://madarat.site/news/eisenkot-government-gaza-questions-2026-12-12',
  },
  {
    title: 'ماذا بقي من قائمة ٢٠١٨؟ ٣٧ نطاقًا ما زالت تعطي الإشارة نفسها',
    href: 'https://madarat.site/news/ooni-2018-list-what-remains-2026',
  },
  {
    title: 'ما تُظهره قياسات OONI عن ٩٣ موقعًا إخباريًا ظهر في قائمة الحجب ٢٠١٨',
    href: 'https://madarat.site/news/ooni-93-2018-mx399rmj',
  },
  {
    title: 'الفجوة الرقمية: سرعة الإنترنت الثابت تختلف من محافظة لأخرى',
    href: 'https://madarat.site/news/digital-divide-fixed-internet-egypt',
  },
  {
    title: 'من الإجابة إلى التنفيذ: لماذا يثير وكيل Instinct كل هذا الجدل؟',
    href: 'https://madarat.site/news/instinct-mxnfx1r3',
  },
];

export const works = [
  {
    slug: 'alghad-identity',
    title: 'هوية الغد: من الشاشة إلى السوشيال',
    client: 'قناة الغد',
    year: '2020 – 2026',
    tags: 'هوية بصرية · إدارة فنية · سوشيال',
    tagsEn: 'Visual identity · Art direction · Social',
    summary: 'كيف تنتقل هوية قناة إخبارية من الشاشة إلى السوشيال ميديا من غير أن تفقد شخصيتها.',
    cover: alghadHeroBoard,
    coverAlt: 'أربع كروت منشورة من قناة الغد: عاجل، تحقيق، موضوع، وغلاف ريل، تحت لوجو الغد وشريط ألوان الأقسام',
    layout: 'wide',
  },
  {
    slug: 'abc-news-egypt',
    title: 'ABC News Egypt: هوية واحدة عبر كل قصة',
    client: 'ABC News Egypt',
    year: '2025',
    tags: 'هوية بصرية · موشن · سوشيال',
    tagsEn: 'Visual identity · Motion · Social',
    summary: 'بناء الهوية البصرية لمنصة إخبارية رقمية، وتطبيقها على الأخبار الرياضية والشرح والتحقيقات.',
    cover: abcBoard,
    coverAlt: 'لوحة من هوية ABC News Egypt: اللوجو على أسود، شريط ألوان برتقالي وأبيض، وأربع أغلفة ريل منشورة',
    layout: 'tall',
  },
  {
    slug: 'madarat',
    title: 'مدارات: منصة إخبارية بُنيت من الصفر',
    client: 'مدارات',
    year: '2026',
    tags: 'منتج رقمي · تصميم · تحرير',
    tagsEn: 'Digital product · Design · Editorial',
    summary: 'من فكرة إلى منصة منشورة: التصميم، غرفة التحرير، خط الإنتاج، والظهور في البحث.',
    cover: madaratBoard,
    coverAlt: 'لوحة من هوية مدارات: اللوجو، شريط ألوان المنصة، وأربع شاشات من الموقع المنشور',
    layout: 'wide',
  },
] as const;

export const otherWork = [
  { src: cairoMatba5, alt: 'لوجو قناة كايرو مطبخ المتحرك', caption: 'كايرو مطبخ — لوجو متحرك', altEn: 'The animated Cairo Matba5 channel logo', captionEn: 'Cairo Matba5 — animated logo' },
  { src: moroSocial, alt: 'إعلان سوشيال لمورو آيس كريم', caption: 'مورو — إعلان سوشيال', altEn: 'A social ad for Moro ice cream', captionEn: 'Moro — social ad' },
  { src: tiktokRedSea, alt: 'فريم من ريل «حمراء الأسد» من سلسلة أيام الزمان: رجل بزي تاريخي وعمامة، وعليه لوجو تيك توك واسم الحلقة', caption: 'أيام الزمان — حمراء الأسد', altEn: 'Frame from the Hamra al-Assad reel in the Ayyam al-Zaman series: a man in period dress and a turban, with the TikTok mark and the episode name', captionEn: 'Ayyam al-Zaman — Hamra al-Assad' },
  { src: tiktokVietnam, alt: 'فيديو تيك توك عن فيتنام', caption: 'تيك توك — فيتنام', altEn: 'A short TikTok video about Vietnam', captionEn: 'TikTok — Vietnam' },
  { src: youtubeAi, alt: 'عمل إنتاج بالذكاء الاصطناعي', caption: 'إنتاج بالذكاء الاصطناعي', altEn: 'An AI production piece', captionEn: 'AI production' },
  { src: alghadFashion, alt: 'ريل من قناة الغد', caption: 'الغد — ريل', altEn: 'A reel from Al Ghad TV', captionEn: 'Al Ghad — reel' },
  { src: alghadSchool, alt: 'تقرير إنساني من قناة الغد', caption: 'الغد — تقرير إنساني', altEn: 'A human-interest report from Al Ghad TV', captionEn: 'Al Ghad — human-interest report' },
  { src: abcBallon, alt: 'ريل رياضي من ABC News Egypt', caption: 'ABC — الكرة الذهبية', altEn: 'A sports reel from ABC News Egypt', captionEn: 'ABC — Ballon d\'Or' },
  { src: abcHeat, alt: 'ريل شرح من ABC News Egypt', caption: 'ABC — شرح توعوي', altEn: 'An explainer reel from ABC News Egypt', captionEn: 'ABC — explainer' },
];

export const services = [
  {
    title: 'إنشاء الهويات البصرية من الصفر',
    body: 'نظام شعار وخطوط وألوان وقوالب، ودليل استخدام كامل، وتطبيقه على المطبوعات والمنصات الرقمية.',
  },
  {
    title: 'تطوير وإعادة تصميم هويات قائمة',
    body: 'تشخيص الهوية الحالية، وإصلاح ما لا يعمل منها، وتوسيعها لتغطي قنوات ومنتجات جديدة من غير أن تفقد أصلها.',
  },
  {
    title: 'الإدارة الفنية والإخراج البصري',
    body: 'قيادة فريق إبداعي، وضبط المخرج البصري للمشروع من أول الفكرة لحد التسليم، مع معايير ثابتة للجودة.',
  },
  {
    title: 'الموشن جرافيك وفيديوهات المحتوى',
    body: 'باكدجات إخبارية، افتتاحيات، وفيديوهات شرح، بأنظمة حركة واضحة قابلة للتكرار في كل حلقة.',
  },
  {
    title: 'إنتاج الريلز والسوشيال',
    body: 'فكرة وسكربت ومونتاج وهوية بصرية وتوقيت للترجمة، بمقاسات وإيقاع مناسبين للمشاهدة على الموبايل.',
  },
  {
    title: 'المحتوى بالذكاء الاصطناعي والتدريب عليه',
    body: 'خطوط إنتاج بالـAI للفيديو والصور والصوت، وتوثيق طريقة العمل، وتدريب الفريق على استخدامها بأمان.',
  },
];

export const timeline = [
  { years: '2026 – الآن', role: 'مؤسس ورئيس تحرير', org: 'منصة مدارات' },
  { years: '2011 – الآن · عمل متقطع', role: 'صحفي حر', org: 'مقالات وتحقيقات منشورة على فترات، بالتوازي مع العمل التلفزيوني' },
  { years: '2020 – 2026', role: 'مدير فني للفريق الإبداعي', org: 'قناة الغد' },
  { years: '2025', role: 'بناء الهوية البصرية للمنصة وتطبيقها على السوشيال', org: 'ABC News Egypt' },
  { years: '2013 – 2020', role: 'مونتير أول ومساهم إبداعي', org: 'قناة المحور' },
  { years: '2011 – 2016', role: 'مصمم جرافيك وموشن جرافيك', org: 'تايم تشانلز' },
  { years: '2009 – 2011', role: 'محرك ثلاثي الأبعاد', org: 'فيوتشر 3D' },
];

export const tracks = [
  {
    id: 'design',
    label: 'إعلام وتصميم',
    href: '/design/',
    line: 'هويات بصرية، إدارة فنية، موشن وريلز، وإنتاج بالذكاء الاصطناعي — للقنوات والشركات والمنصات.',
    meta: 'الغد · ABC News Egypt · مدارات',
    count: '١٢ عملًا',
  },
  {
    id: 'journalism',
    label: 'صحافة',
    href: '/journalism/',
    line: 'تحقيقات ومقالات منشورة باسمي، بمصادرها وروابطها الأصلية.',
    meta: 'مدارات · Medium · LinkedIn',
    count: '٦ تحقيقات · ١٢ مقالًا',
  },
];

export type DesignItem = {
  title: string;
  caption: string;
  cats: string[];
  href?: string;
  cta?: string;
  img: any;
  alt: string;
};

export const designFilters = ['الكل', 'هويات', 'إدارة فنية', 'موشن', 'ريلز', 'ذكاء اصطناعي'];

export const designItems: DesignItem[] = [
  {
    title: 'هوية قناة الغد: من الشاشة إلى السوشيال',
    caption: 'هوية بصرية كاملة، باكدجات إخبارية، وإدارة فنية يومية · 2020 – 2026',
    cats: ['هويات', 'إدارة فنية'],
    href: '/work/alghad-identity/',
    cta: 'دراسة الحالة',
    img: alghadHeroBoard,
    alt: 'أربع كروت منشورة من قناة الغد: عاجل، تحقيق، موضوع، وغلاف ريل، تحت لوجو الغد وشريط ألوان الأقسام',
  },
  {
    title: 'ABC News Egypt: هوية واحدة عبر كل قصة',
    caption: 'بناء هوية منصة إخبارية رقمية وتطبيقها على الأخبار والشرح والرياضة · 2025',
    cats: ['هويات', 'موشن'],
    href: '/work/abc-news-egypt/',
    cta: 'دراسة الحالة',
    img: abcBoard,
    alt: 'لوحة من هوية ABC News Egypt: اللوجو على أسود، شريط ألوان برتقالي وأبيض، وأربع أغلفة ريل منشورة',
  },
  {
    title: 'مدارات: منصة إخبارية بُنيت من الصفر',
    caption: 'منتج رقمي: الهوية، التصميم، غرفة التحرير، وخط الإنتاج · 2026',
    cats: ['هويات', 'إدارة فنية'],
    href: '/work/madarat/',
    cta: 'دراسة الحالة',
    img: madaratBoard,
    alt: 'لوحة من هوية مدارات: اللوجو، شريط ألوان المنصة، وأربع شاشات من الموقع المنشور',
  },
  {
    title: 'كايرو مطبخ — لوجو متحرك',
    caption: 'لوجو متحرك وافتتاحية لقناة طبخ',
    cats: ['موشن'],
    img: cairoMatba5,
    alt: 'لوجو قناة كايرو مطبخ المتحرك',
  },
  {
    title: 'مورو — إعلان سوشيال',
    caption: 'فكرة وإخراج فني وإعلان قصير لمورو آيس كريم',
    cats: ['ريلز', 'إدارة فنية'],
    img: moroSocial,
    alt: 'إعلان سوشيال لمورو آيس كريم',
  },
  {
    title: 'أيام الزمان — حمراء الأسد',
    caption: 'ريل ٣٠ ثانية من سلسلة تاريخية بستايل سيلفي: إعادة تمثيل غزوة حمراء الأسد',
    cats: ['ريلز'],
    img: tiktokRedSea,
    alt: 'فريم من ريل «حمراء الأسد» من سلسلة أيام الزمان: رجل بزي تاريخي وعمامة، وعليه لوجو تيك توك واسم الحلقة',
  },
  {
    title: 'تيك توك — فيتنام',
    caption: 'سلسلة فيديوهات قصيرة',
    cats: ['ريلز'],
    img: tiktokVietnam,
    alt: 'فيديو تيك توك عن فيتنام',
  },
  {
    title: 'إنتاج بالذكاء الاصطناعي',
    caption: 'خط إنتاج صور وفيديو بالـAI، مع توثيق طريقة العمل',
    cats: ['ذكاء اصطناعي'],
    img: youtubeAi,
    alt: 'عمل إنتاج بالذكاء الاصطناعي',
  },
  {
    title: 'الغد — ريل',
    caption: 'ريل من إنتاج فريق الغد',
    cats: ['ريلز', 'إدارة فنية'],
    img: alghadFashion,
    alt: 'ريل من قناة الغد',
  },
  {
    title: 'الغد — تقرير إنساني',
    caption: 'معالجة بصرية لتقرير إنساني',
    cats: ['إدارة فنية'],
    img: alghadSchool,
    alt: 'تقرير إنساني من قناة الغد',
  },
  {
    title: 'ABC — الكرة الذهبية',
    caption: 'ريل رياضي بموشن جرافيك',
    cats: ['ريلز', 'موشن'],
    img: abcBallon,
    alt: 'ريل رياضي من ABC News Egypt',
  },
  {
    title: 'ABC — شرح توعوي',
    caption: 'فيديو شرح بإنفوجرافيك متحرك',
    cats: ['موشن', 'ذكاء اصطناعي'],
    img: abcHeat,
    alt: 'ريل شرح من ABC News Egypt',
  },
];
