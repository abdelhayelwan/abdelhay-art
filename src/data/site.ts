import alghadDubai from '../assets/img/alghad-dubai.webp';
import alghadFashion from '../assets/img/alghad-fashion.webp';
import alghadSchool from '../assets/img/alghad-school-supplies.webp';
import abcBallon from '../assets/img/abc-ballon-dor.webp';
import abcHeat from '../assets/img/abc-heat-explainer.webp';
import abcHealth from '../assets/img/abc-healthcare.webp';
import madaratHome from '../assets/img/madarat-home.webp';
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
  { label: 'الأعمال', href: '/work/' },
  { label: 'أدوات', href: '/tools/' },
  { label: 'كتابة', href: '/writing/' },
  { label: 'الخدمات', href: '/services/' },
  { label: 'عني', href: '/about/' },
  { label: 'السيرة', href: '/cv/' },
  { label: 'تواصل', href: '/contact/' },
];

export const heroCases = [
  { slug: 'alghad-identity', name: 'هوية قناة الغد', src: alghadDubai, alt: 'باكدج إخباري من قناة الغد' },
  { slug: 'abc-news-egypt', name: 'ABC News Egypt', src: abcHealth, alt: 'ريل من ABC News Egypt' },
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
    summary: 'كيف تنتقل هوية قناة إخبارية من الشاشة إلى السوشيال ميديا من غير أن تفقد شخصيتها.',
    cover: alghadDubai,
    coverAlt: 'باكدج إخباري من قناة الغد',
    layout: 'wide',
  },
  {
    slug: 'abc-news-egypt',
    title: 'ABC News Egypt: هوية واحدة عبر كل قصة',
    client: 'ABC News Egypt',
    year: '2025',
    tags: 'هوية بصرية · موشن · سوشيال',
    summary: 'بناء الهوية البصرية لمنصة إخبارية رقمية، وتطبيقها على الأخبار الرياضية والشرح والتحقيقات.',
    cover: abcHealth,
    coverAlt: 'ريل تحقيقي من ABC News Egypt',
    layout: 'tall',
  },
  {
    slug: 'madarat',
    title: 'مدارات: منصة إخبارية بُنيت من الصفر',
    client: 'مدارات',
    year: '2026',
    tags: 'منتج رقمي · تصميم · تحرير',
    summary: 'من فكرة إلى منصة منشورة: التصميم، غرفة التحرير، خط الإنتاج، والظهور في البحث.',
    cover: madaratHome,
    coverAlt: 'الصفحة الرئيسية لمنصة مدارات',
    layout: 'wide',
  },
] as const;

export const otherWork = [
  { src: cairoMatba5, alt: 'لوجو قناة كايرو مطبخ المتحرك', caption: 'كايرو مطبخ — لوجو متحرك' },
  { src: moroSocial, alt: 'إعلان سوشيال لمورو آيس كريم', caption: 'مورو — إعلان سوشيال' },
  { src: tiktokRedSea, alt: 'فيديو تيك توك عن البحر الأحمر', caption: 'تيك توك — البحر الأحمر' },
  { src: tiktokVietnam, alt: 'فيديو تيك توك عن فيتنام', caption: 'تيك توك — فيتنام' },
  { src: youtubeAi, alt: 'عمل إنتاج بالذكاء الاصطناعي', caption: 'إنتاج بالذكاء الاصطناعي' },
  { src: alghadFashion, alt: 'ريل من قناة الغد', caption: 'الغد — ريل' },
  { src: alghadSchool, alt: 'تقرير إنساني من قناة الغد', caption: 'الغد — تقرير إنساني' },
  { src: abcBallon, alt: 'ريل رياضي من ABC News Egypt', caption: 'ABC — الكرة الذهبية' },
  { src: abcHeat, alt: 'ريل شرح من ABC News Egypt', caption: 'ABC — شرح توعوي' },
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
  { years: '2020 – 2026', role: 'مدير فني للفريق الإبداعي', org: 'قناة الغد' },
  { years: '2013 – 2020', role: 'مونتير أول ومساهم إبداعي', org: 'قناة المحور' },
  { years: '2011 – 2016', role: 'مصمم جرافيك وموشن جرافيك', org: 'تايم تشانلز' },
  { years: '2009 – 2011', role: 'محرك ثلاثي الأبعاد', org: 'فيوتشر 3D' },
];
