export type ToolStatus = 'free' | 'limited';

export interface Tool {
  name: string;
  url: string;
  desc: string;
  status: ToolStatus;
  statusNote: string;
}

export interface ToolGroup {
  id: string;
  title: string;
  intro: string;
  tools: Tool[];
}

export const toolGroups: ToolGroup[] = [
  {
    id: 'research',
    title: 'بحث وتحقق',
    intro: 'قبل أي كتابة: الخبر ده صح ولا لأ، والصورة دي منين.',
    tools: [
      {
        name: 'Google Fact Check Explorer',
        url: 'https://toolbox.google.com/factcheck/explorer',
        desc: 'تدوّر على تحقيقات منشورة عن خبر أو صورة أو ادعاء، بالعربي والإنجليزي، قبل ما تبدأ التحقق من الصفر.',
        status: 'free',
        statusNote: 'أداة من Google Fact Check Tools',
      },
      {
        name: 'InVID-WeVerify',
        url: 'https://weverify.eu/verification-plugin/',
        desc: 'إضافة للمتصفح: تفكيك الفيديو لمشاهد، بحث عكسي عن الصور، قراءة بيانات الملف، وOCR للنص اللي جوه الصورة.',
        status: 'free',
        statusNote: 'إضافة مجانية للمتصفح',
      },
      {
        name: 'OONI Explorer',
        url: 'https://explorer.ooni.org/',
        desc: 'بيانات قياس مفتوحة عن حجب المواقع والتطبيقات، من 2012 لحد النهاردة، لكل دولة على حدة.',
        status: 'free',
        statusNote: 'بيانات مفتوحة من OONI',
      },
      {
        name: 'Wayback Machine',
        url: 'https://web.archive.org/',
        desc: 'أرشيف الصفحات: تشوف الصفحة كانت شكلها إيه وامتى، وده اللي بيثبت إن حاجة اتغيرت أو اتشالت.',
        status: 'free',
        statusNote: 'من أرشيف الإنترنت',
      },
      {
        name: 'Perplexity',
        url: 'https://www.perplexity.ai/',
        desc: 'إجابات مع مصادرها. مفيد في أول خيط للبحث، مش في التحقق النهائي — المصدر لازم يتفتح ويتقرأ.',
        status: 'limited',
        statusNote: 'Free بحدود، والـPro بـ17 دولار شهريًا',
      },
    ],
  },
  {
    id: 'writing',
    title: 'كتابة وتحرير',
    intro: 'من المسودة الأولى للمراجعة الأخيرة، ومن غير ما تفقد صوتك.',
    tools: [
      {
        name: 'ChatGPT',
        url: 'https://chatgpt.com/',
        desc: 'كتابة وتلخيص وترجمة وإعادة صياغة. الباقة المجانية فيها محادثات نصية بحدود على رفع الملفات والصور والصوت.',
        status: 'limited',
        statusNote: 'مجانية بحدود',
      },
      {
        name: 'Claude',
        url: 'https://claude.ai/',
        desc: 'شغل طويل على نصوص وملفات: تحرير، مقارنة نسخ، ومراجعة أسلوب من غير ما يفقد المعنى.',
        status: 'limited',
        statusNote: 'مجانية باستخدام محدود كل 5 ساعات وأسبوعيًا',
      },
      {
        name: 'Gemini',
        url: 'https://gemini.google.com/',
        desc: 'شغال مع حساب Google، ومفيد في البحث داخل مستنداتك وفي الملخصات السريعة.',
        status: 'limited',
        statusNote: 'مجانية بحساب Google بحدود',
      },
      {
        name: 'NotebookLM (Gemini Notebook)',
        url: 'https://notebooklm.google.com/',
        desc: 'بتحط مصادرك انت (PDF، روابط، نص) وبيشتغل عليها هي بس، وبيطلّع ملخص وملخص صوتي وخرايط ذهنية.',
        status: 'limited',
        statusNote: 'مجانية بحساب Gmail، والباقات الأعلى ضمن Google AI',
      },
    ],
  },
  {
    id: 'audio-video',
    title: 'صوت وفيديو',
    intro: 'من الفويس أوفر للريل النهائي.',
    tools: [
      {
        name: 'ElevenLabs',
        url: 'https://elevenlabs.io/',
        desc: 'صوت عربي وإنجليزي طبيعي للفويس أوفر والفيديو. الباقة المجانية 10 آلاف كريديت شهريًا.',
        status: 'limited',
        statusNote: 'مجانية بـ10 آلاف كريديت شهريًا',
      },
      {
        name: 'HeyGen',
        url: 'https://www.heygen.com/',
        desc: 'أفاتار وفيديو تقديمي من غير كاميرا، وترجمة فيديو. المجاني 3 فيديوهات شهريًا بعلامة مائية ودقيقة لكل فيديو.',
        status: 'limited',
        statusNote: 'مجانية بحدود صارمة',
      },
      {
        name: 'CapCut',
        url: 'https://www.capcut.com/',
        desc: 'مونتاج الريلز والترجمة التلقائية. المونتاج الأساسي والقوالب المجانية في الباقة المجانية، وأدوات الـAI في Pro.',
        status: 'limited',
        statusNote: 'مجانية للمونتاج الأساسي',
      },
    ],
  },
  {
    id: 'design',
    title: 'صور وتصميم',
    intro: 'لما تحتاج حاجة تطلع النهاردة، مش الأسبوع الجاي.',
    tools: [
      {
        name: 'Canva',
        url: 'https://www.canva.com/',
        desc: 'تصميم سوشيال وقوالب جاهزة. المجاني فيه 1.6 مليون قالب، 5 جيجا تخزين، وBrand Kit واحد بثلاث ألوان بس.',
        status: 'limited',
        statusNote: 'مجانية بحدود',
      },
      {
        name: 'Photopea',
        url: 'https://www.photopea.com/',
        desc: 'فوتوشوب في المتصفح: طبقات، ملفات PSD، وتعديل صور، من غير تحميل ولا تسجيل.',
        status: 'free',
        statusNote: 'بدون تسجيل ولا تحميل',
      },
      {
        name: 'Figma',
        url: 'https://www.figma.com/',
        desc: 'تصميم واجهات ونماذج تفاعلية وشغل مشترك على نفس الملف.',
        status: 'limited',
        statusNote: 'باقة مجانية محدودة',
      },
    ],
  },
  {
    id: 'organising',
    title: 'تنظيم شغل',
    intro: 'خط إنتاج مش ممكن يقع لأن حد نسي.',
    tools: [
      {
        name: 'Notion',
        url: 'https://www.notion.com/',
        desc: 'مصادر ومهام ومسودات في مساحة واحدة، وقاعدة بيانات صغيرة تكفي تغطية كاملة.',
        status: 'limited',
        statusNote: 'مجانية للأفراد',
      },
      {
        name: 'Trello',
        url: 'https://trello.com/',
        desc: 'لوحة مهام بسيطة لخط إنتاج أو فريق صغير: من الفكرة للنشر.',
        status: 'limited',
        statusNote: 'مجانية لحد 10 متعاونين',
      },
      {
        name: 'Google Drive',
        url: 'https://drive.google.com/',
        desc: 'تخزين ومستندات مشتركة بحساب Google، ومشاركة الملفات مع فريق أو مصدر.',
        status: 'limited',
        statusNote: 'مجانية بحساب Google',
      },
    ],
  },
];
