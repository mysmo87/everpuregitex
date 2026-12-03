/* =====================================================================
   EVERPURE EXPERIENCE: EXPLORE INDUSTRIES (shared catalogue)

   The data-driven industry template reads everything from here and from one content file
   per industry (data/industry-<id>.js, registered in EP_INDUSTRY_CONTENT). Nothing about an
   industry is written in the page code.

   This file holds:
     - the eight industries in order, with card copy, photography and readiness
     - the interface strings of the industry pages (English and Arabic)
     - the Everpure and Portworx product catalogue used by every product mapping
     - the three content types every item must declare, so a visitor can always tell a
       proposed application, a documented customer implementation and an illustrative
       architecture apart

   Rules for content files (checked by test/industries.test.js):
     - Everpure provides the data infrastructure only: agency or company applications,
       AI models and decisions are never attributed to Everpure.
     - Every statistic carries a source; customer stories are only published Everpure or
       Portworx implementations, each with its original link.
     - Product names are the official ones listed in PRODUCTS below.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EP_INDUSTRIES = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Official product names, as listed on everpuredata.com/products.html (checked 3 December 2026).
     `what` says what the product does for the data, never what it does for the business. */
  const PRODUCTS = {
    'flasharray-x': { name: 'FlashArray//X', brand: 'everpure', family: 'block',
      what: { en: 'All-flash block and file storage for performance-critical databases and applications.', ar: 'تخزين فلاش بالكامل للكتل والملفات لقواعد البيانات والتطبيقات الحرجة من حيث الأداء.' } },
    'flasharray-xl': { name: 'FlashArray//XL', brand: 'everpure', family: 'block',
      what: { en: 'The largest FlashArray, for consolidating the most demanding block workloads.', ar: 'أكبر طرازات FlashArray، لدمج أكثر أحمال الكتل تطلباً.' } },
    'flasharray-c': { name: 'FlashArray//C', brand: 'everpure', family: 'block',
      what: { en: 'Capacity-oriented all-flash storage for large data sets that still need flash response.', ar: 'تخزين فلاش بالكامل موجّه للسعة، لمجموعات البيانات الكبيرة التي تحتاج إلى استجابة الفلاش.' } },
    'flasharray-e': { name: 'FlashArray//E', brand: 'everpure', family: 'block',
      what: { en: 'All-flash capacity storage at disk economics, for long-term retention.', ar: 'تخزين سعة بالفلاش بالكامل بتكلفة الأقراص التقليدية، للاحتفاظ طويل الأمد.' } },
    'flashblade-s': { name: 'FlashBlade//S', brand: 'everpure', family: 'file-object',
      what: { en: 'High-performance unified file and object storage for analytics, AI and large unstructured data.', ar: 'تخزين موحد عالي الأداء للملفات والكائنات، للتحليلات والذكاء الاصطناعي والبيانات غير المهيكلة الكبيرة.' } },
    'flashblade-e': { name: 'FlashBlade//E', brand: 'everpure', family: 'file-object',
      what: { en: 'Unstructured data at scale on all-flash capacity, for archives and repositories.', ar: 'بيانات غير مهيكلة على نطاق واسع بسعة فلاش بالكامل، للأرشيفات والمستودعات.' } },
    portworx: { name: 'Portworx', brand: 'portworx', family: 'kubernetes',
      what: { en: 'Kubernetes data services: persistent storage, backup, disaster recovery and data mobility for containerized applications.', ar: 'خدمات بيانات Kubernetes: تخزين دائم ونسخ احتياطي وتعافٍ من الكوارث وتنقّل للبيانات للتطبيقات المعبأة في حاويات.' } },
    safemode: { name: 'SafeMode', brand: 'everpure', family: 'protection',
      what: { en: 'Immutable snapshots that cannot be erased, altered or encrypted, for fast recovery at scale.', ar: 'لقطات غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها، للتعافي السريع على نطاق واسع.' } },
    pure1: { name: 'Pure1', brand: 'everpure', family: 'management',
      what: { en: 'Monitoring and management of the storage fleet, with capacity and performance insight.', ar: 'مراقبة أسطول التخزين وإدارته، مع رؤى حول السعة والأداء.' } },
    fusion: { name: 'Everpure Fusion', brand: 'everpure', family: 'management',
      what: { en: 'Policy-driven management of storage across arrays and sites as one pool.', ar: 'إدارة قائمة على السياسات للتخزين عبر المصفوفات والمواقع كمخزون واحد.' } },
    'evergreen-one': { name: 'Evergreen//One', brand: 'everpure', family: 'subscription',
      what: { en: 'Storage as a subscription service: pay for capacity used, with upgrades included.', ar: 'التخزين كخدمة اشتراك: الدفع مقابل السعة المستخدمة، مع تضمين الترقيات.' } },
    'evergreen-forever': { name: 'Evergreen//Forever', brand: 'everpure', family: 'subscription',
      what: { en: 'Subscription that keeps owned arrays current with non-disruptive upgrades.', ar: 'اشتراك يُبقي المصفوفات المملوكة محدّثة بترقيات دون انقطاع.' } }
  };

  /* licensed photography (attribution shown on the selection page and on each hero) */
  const IMAGES = {
    immigration: { src: 'assets/industries/immigration.jpg', alt: { en: 'Automated e-passport gates at an airport', ar: 'بوابات جوازات إلكترونية آلية في أحد المطارات' },
      credit: { author: 'PESP / Bonus bon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Zurich_International_Airport_e-Passport_control_gates.jpg' } },
    government: { src: 'assets/industries/government.jpg', alt: { en: 'A city skyline at night', ar: 'أفق مدينة ليلاً' },
      credit: { author: 'Khanshahab06', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Dubai_Marina_Skyline_93.jpg' } },
    aviation: { src: 'assets/industries/aviation.jpg', alt: { en: 'An airport seen from the air at night', ar: 'مطار كما يبدو من الجو ليلاً' },
      credit: { author: 'Mike McBey', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', page: 'https://commons.wikimedia.org/wiki/File:Barcelona_Airport_by_night_(46021906535).jpg' } },
    'law-enforcement': { src: 'assets/industries/law-enforcement.jpg', alt: { en: 'Operators at the emergency notification centre in Kraków', ar: 'موظفون في مركز بلاغات الطوارئ في كراكوف' },
      credit: { author: 'Dawid Skalec', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Centrum_Powiadamiania_Ratunkowego_w_Krakowie_4.JPG' } }
    /* healthcare, energy, telecommunications and manufacturing: licensed photography still to be supplied
       (the cards show a branded pattern until then) */
  };

  /* the eight industries, in the agreed order; `useCases` is the agreed count (63 in all) */
  const INDUSTRIES = [
    { id: 'immigration', num: '01', icon: 'passport', accent: '#FF7023', image: 'immigration', useCases: 8,
      title: { en: 'Immigration & Border Management', ar: 'الهجرة وإدارة الحدود' },
      tagline: { en: 'Trusted identities and secure crossings, on data that is always available.', ar: 'هويات موثوقة وعبور آمن، على بيانات متاحة دائماً.' } },
    { id: 'law-enforcement', num: '02', icon: 'badge', accent: '#DEA193', image: 'law-enforcement', useCases: 7,
      title: { en: 'Law Enforcement & Public Safety', ar: 'إنفاذ القانون والسلامة العامة' },
      tagline: { en: 'Evidence, video and investigations, protected and ready to analyse.', ar: 'أدلة ومقاطع فيديو وتحقيقات، محمية وجاهزة للتحليل.' } },
    { id: 'government', num: '03', icon: 'building', accent: '#FFB891', image: 'government', useCases: 8,
      title: { en: 'Government & Public Sector', ar: 'الحكومة والقطاع العام' },
      tagline: { en: 'Digital public services on resilient, sovereign data infrastructure.', ar: 'خدمات عامة رقمية على بنية بيانات مرنة وسيادية.' } },
    { id: 'healthcare', num: '04', icon: 'pulse', accent: '#F0C9A8', image: null, useCases: 8,
      title: { en: 'Healthcare & Life Sciences', ar: 'الرعاية الصحية وعلوم الحياة' },
      tagline: { en: 'Clinical records, imaging and research data, always available.', ar: 'سجلات سريرية وتصوير طبي وبيانات بحثية، متاحة دائماً.' } },
    { id: 'aviation', num: '05', icon: 'plane', accent: '#FF8848', image: 'aviation', useCases: 8,
      title: { en: 'Aviation & Transportation', ar: 'الطيران والنقل' },
      tagline: { en: 'Operations data that keeps passengers and cargo moving.', ar: 'بيانات تشغيلية تُبقي المسافرين والشحنات في حركة مستمرة.' } },
    { id: 'energy', num: '06', icon: 'flame', accent: '#E9B36E', image: null, useCases: 8,
      title: { en: 'Energy, Oil & Gas', ar: 'الطاقة والنفط والغاز' },
      tagline: { en: 'Seismic, sensor and operations data at industrial scale.', ar: 'بيانات زلزالية وبيانات حساسات وعمليات على نطاق صناعي.' } },
    { id: 'telecom', num: '07', icon: 'antenna', accent: '#8FA596', image: null, useCases: 8,
      title: { en: 'Telecommunications', ar: 'الاتصالات' },
      tagline: { en: 'Cloud-native networks and subscriber data at carrier scale.', ar: 'شبكات سحابية أصلية وبيانات المشتركين على نطاق المشغلين.' } },
    { id: 'manufacturing', num: '08', icon: 'factory', accent: '#D55D1D', image: null, useCases: 8,
      title: { en: 'Manufacturing & Industrial', ar: 'التصنيع والصناعة' },
      tagline: { en: 'Design, production and quality data from engineering to the plant floor.', ar: 'بيانات التصميم والإنتاج والجودة من الهندسة إلى خط الإنتاج.' } }
  ];

  /* every piece of content declares one of these; the label is always shown with it */
  const KINDS = {
    proposed: { en: 'Proposed industry application', ar: 'تطبيق مقترح للقطاع' },
    documented: { en: 'Documented customer implementation', ar: 'تطبيق موثّق لدى عميل' },
    illustrative: { en: 'Illustrative architecture', ar: 'بنية توضيحية' },
    context: { en: 'Industry context, published by third parties', ar: 'سياق القطاع، منشور من جهات أخرى' },
    indicative: { en: 'Indicative development, not a forecast', ar: 'تطور تقديري، وليس توقعاً' }
  };

  const UI = {
    kicker: { en: 'Explore', ar: 'استكشف' },
    hubTitle: { en: 'Explore Industries', ar: 'استكشف القطاعات' },
    hubText: { en: 'Choose an industry to see its challenges, where Everpure data infrastructure fits, and how organisations use it.', ar: 'اختر قطاعاً للتعرف على تحدياته، وموقع بنية Everpure للبيانات فيه، وكيف تستخدمها المؤسسات.' },
    explore: { en: 'Explore', ar: 'استكشف' },
    preparing: { en: 'Content in preparation', ar: 'المحتوى قيد الإعداد' },
    preparingText: { en: 'This industry’s content is being prepared.', ar: 'محتوى هذا القطاع قيد الإعداد.' },
    useCasesN: { en: '{n} use cases', ar: '{n} حالات استخدام' },
    allIndustries: { en: 'All industries', ar: 'جميع القطاعات' },
    industries: { en: 'Industries', ar: 'القطاعات' },
    sections: { en: 'Sections', ar: 'الأقسام' },
    photos: { en: 'Photography', ar: 'الصور' },
    tabs: {
      challenges: { en: 'Industry Challenges', ar: 'تحديات القطاع' },
      usecases: { en: 'Industry Use Cases', ar: 'حالات الاستخدام' },
      architecture: { en: 'Interactive Architecture', ar: 'البنية التفاعلية' },
      stories: { en: 'Customer Success Stories', ar: 'قصص نجاح العملاء' },
      outlook: { en: 'Future Outlook', ar: 'آفاق المستقبل' }
    },
    priorities: { en: 'Business priorities', ar: 'أولويات الأعمال' },
    infra: { en: 'Infrastructure challenges', ar: 'تحديات البنية التحتية' },
    dataReq: { en: 'Data requirements', ar: 'متطلبات البيانات' },
    dataProfile: { en: 'Data profile', ar: 'ملف البيانات' },
    profileNote: { en: 'Qualitative profile for discussion; not a measurement.', ar: 'ملف وصفي للنقاش، وليس قياساً.' },
    levels: { en: ['Low', 'Medium', 'High'], ar: ['منخفض', 'متوسط', 'مرتفع'] },
    useCasesLead: { en: 'Where Everpure data infrastructure can support this industry. Tap a use case to see the challenge, the requirements, the technology fit and the value.', ar: 'مجالات يمكن أن تدعم فيها بنية Everpure للبيانات هذا القطاع. اضغط على أي حالة لعرض التحدي والمتطلبات والتقنيات الملائمة والقيمة.' },
    useCasesNote: { en: 'Proposed applications for discussion. The industry applications, AI models and decisions belong to the organisation and its solution partners; Everpure provides the data infrastructure underneath them.', ar: 'تطبيقات مقترحة للنقاش. تعود تطبيقات القطاع ونماذج الذكاء الاصطناعي والقرارات إلى المؤسسة وشركائها؛ وتوفر Everpure بنية البيانات التي تعمل عليها.' },
    challenge: { en: 'Business challenge', ar: 'تحدي الأعمال' },
    requirements: { en: 'Infrastructure requirements', ar: 'متطلبات البنية التحتية' },
    fit: { en: 'Everpure technology fit', ar: 'تقنيات Everpure الملائمة' },
    value: { en: 'Business value', ar: 'القيمة للأعمال' },
    askCopilot: { en: 'Ask AI Copilot about this', ar: 'اسأل AI Copilot عن هذا' },
    filterAll: { en: 'All', ar: 'الكل' },
    archLegend: { en: 'Legend', ar: 'دليل الرموز' },
    layer: {
      source: { en: 'Source', ar: 'المصدر' },
      app: { en: 'Organisation or partner system', ar: 'نظام المؤسسة أو الشريك' },
      everpure: { en: 'Everpure data infrastructure', ar: 'بنية Everpure للبيانات' },
      portworx: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      protect: { en: 'Protection and recovery', ar: 'الحماية والتعافي' },
      human: { en: 'People decide', ar: 'القرار للإنسان' }
    },
    scenario: { en: 'Scenario', ar: 'السيناريو' },
    step: { en: 'Step {n} of {t}', ar: 'الخطوة {n} من {t}' },
    play: { en: 'Play', ar: 'تشغيل' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    prev: { en: 'Previous step', ar: 'الخطوة السابقة' },
    next: { en: 'Next step', ar: 'الخطوة التالية' },
    selectNode: { en: 'Select any component to see its role.', ar: 'اختر أي مكوّن لمعرفة دوره.' },
    role: { en: 'Role', ar: 'الدور' },
    holds: { en: 'Data it handles', ar: 'البيانات التي يتعامل معها' },
    products: { en: 'Everpure products', ar: 'منتجات Everpure' },
    notEverpure: { en: 'Provided by the organisation or its solution partners, not by Everpure.', ar: 'تقدمه المؤسسة أو شركاؤها، وليس Everpure.' },
    archNote: { en: 'An illustrative architecture for discussion, not a customer deployment. Product choices depend on each organisation’s requirements.', ar: 'بنية توضيحية للنقاش، وليست تطبيقاً لدى عميل. يعتمد اختيار المنتجات على متطلبات كل مؤسسة.' },
    storiesLead: { en: 'Published Everpure and Portworx implementations. Each links to its original source.', ar: 'تطبيقات منشورة لتقنيات Everpure وPortworx، ولكل منها رابط إلى مصدرها الأصلي.' },
    storiesNone: { en: 'No published Everpure implementation in this industry was found. The stories below come from adjacent public-sector organisations.', ar: 'لم يُعثر على تطبيق منشور لتقنيات Everpure في هذا القطاع تحديداً. القصص أدناه من جهات حكومية في مجالات قريبة.' },
    relevance: { en: 'Why it is relevant here', ar: 'سبب أهميتها هنا' },
    customer: { en: 'Customer', ar: 'العميل' },
    region: { en: 'Region', ar: 'المنطقة' },
    productsInUse: { en: 'Products in use', ar: 'المنتجات المستخدمة' },
    results: { en: 'Published results', ar: 'النتائج المنشورة' },
    readMore: { en: 'Details', ar: 'التفاصيل' },
    outlookLead: { en: 'Developments shaping this industry and what each means for its data.', ar: 'تطورات تشكّل هذا القطاع، وما يعنيه كل منها لبياناته.' },
    outlookNote: { en: 'Indicative developments, not forecasts. Horizons are an editorial view.', ar: 'تطورات تقديرية وليست توقعات. الآفاق الزمنية رؤية تحريرية.' },
    horizons: { near: { en: 'Near term', ar: 'المدى القريب' }, mid: { en: 'Mid term', ar: 'المدى المتوسط' }, long: { en: 'Long term', ar: 'المدى البعيد' } },
    dataImplication: { en: 'For the data', ar: 'بالنسبة للبيانات' },
    source: { en: 'Source', ar: 'المصدر' },
    sources: { en: 'Sources', ar: 'المصادر' },
    published: { en: 'Published', ar: 'تاريخ النشر' },
    publisher: { en: 'Publisher', ar: 'الجهة الناشرة' },
    checked: { en: 'Link checked {d}', ar: 'تم التحقق من الرابط في {d}' },
    openSource: { en: 'Scan to open the source', ar: 'امسح الرمز لفتح المصدر' },
    openPage: { en: 'Open page', ar: 'فتح الصفحة' },
    sourceNote: { en: 'Figures are quoted from the source as published.', ar: 'الأرقام منقولة من المصدر كما نُشرت.' },
    prevIndustry: { en: 'Previous industry', ar: 'القطاع السابق' },
    nextIndustry: { en: 'Next industry', ar: 'القطاع التالي' },
    reviewed: { en: 'Content reviewed {d}', ar: 'تمت مراجعة المحتوى في {d}' },
    undated: { en: 'Undated', ar: 'دون تاريخ' }
  };

  return { version: 'EP_INDUSTRIES_V1', reviewed: '2026-12-03', ui: UI, kinds: KINDS, products: PRODUCTS, images: IMAGES, industries: INDUSTRIES };
});
