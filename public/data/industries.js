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

  /* Official product names, as listed on everpuredata.com and portworx.com (checked 3 December 2026),
     aligned with the product glossary of the Everpure Industry Content Master v1.
     `level` tells a product family (named as such, e.g. "FlashArray") from a specific model or
     edition: a story never names a model its source does not name.
     `what` says what the product does for the data, never what it does for the business,
     and promises no performance, availability, recovery time or compliance outcome. */
  const PRODUCTS = {
    flasharray: { name: 'FlashArray', brand: 'everpure', family: 'block', level: 'family',
      what: { en: 'The all-flash FlashArray family, for transactional and other block, file and supported object workloads. The model is chosen by sizing.', ar: 'عائلة FlashArray للتخزين بالفلاش بالكامل، للأحمال التشغيلية وأحمال الكتل والملفات والكائنات المدعومة. يُحدَّد الطراز وفق دراسة التحجيم.' } },
    'flasharray-x': { name: 'FlashArray//X', brand: 'everpure', family: 'block', level: 'model',
      what: { en: 'Performance-oriented FlashArray for databases and transactional applications.', ar: 'طراز FlashArray الموجّه للأداء، لقواعد البيانات والتطبيقات التشغيلية.' } },
    'flasharray-xl': { name: 'FlashArray//XL', brand: 'everpure', family: 'block', level: 'model',
      what: { en: 'The largest performance-oriented FlashArray, for consolidating demanding block workloads.', ar: 'أكبر طرازات FlashArray الموجّهة للأداء، لدمج أحمال الكتل الأكثر تطلباً.' } },
    'flasharray-c': { name: 'FlashArray//C', brand: 'everpure', family: 'block', level: 'model',
      what: { en: 'Capacity-oriented FlashArray, where the workload profile justifies it.', ar: 'طراز FlashArray الموجّه للسعة، حين يبرّره ملف الحمل.' } },
    'flasharray-e': { name: 'FlashArray//E', brand: 'everpure', family: 'block', level: 'model',
      what: { en: 'Capacity-focused FlashArray for large data sets kept over long periods.', ar: 'طراز FlashArray المخصص للسعة، لمجموعات البيانات الكبيرة المحفوظة لفترات طويلة.' } },
    flashblade: { name: 'FlashBlade', brand: 'everpure', family: 'file-object', level: 'family',
      what: { en: 'The FlashBlade family, scale-out storage for unstructured file and object data. The model is chosen by sizing.', ar: 'عائلة FlashBlade، تخزين قابل للتوسع أفقياً لبيانات الملفات والكائنات غير المهيكلة. يُحدَّد الطراز وفق دراسة التحجيم.' } },
    'flashblade-s': { name: 'FlashBlade//S', brand: 'everpure', family: 'file-object', level: 'model',
      what: { en: 'Performance-oriented FlashBlade for analytics, AI and large unstructured data.', ar: 'طراز FlashBlade الموجّه للأداء، للتحليلات والذكاء الاصطناعي والبيانات غير المهيكلة الكبيرة.' } },
    'flashblade-e': { name: 'FlashBlade//E', brand: 'everpure', family: 'file-object', level: 'model',
      what: { en: 'Capacity-oriented FlashBlade for large unstructured repositories and archives.', ar: 'طراز FlashBlade الموجّه للسعة، للمستودعات والأرشيفات غير المهيكلة الكبيرة.' } },
    'flashblade-exa': { name: 'FlashBlade//EXA', brand: 'everpure', family: 'file-object', level: 'model',
      what: { en: 'FlashBlade for very large-scale AI and HPC; not the default for ordinary AI projects.', ar: 'طراز FlashBlade للذكاء الاصطناعي والحوسبة عالية الأداء على نطاق واسع جداً، وليس الخيار الافتراضي لمشاريع الذكاء الاصطناعي المعتادة.' } },
    airi: { name: 'AIRI', brand: 'everpure', family: 'ai', level: 'family',
      what: { en: 'Integrated AI infrastructure combining supported compute and Everpure storage; the configuration is selected per project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة مدعومة وتخزين Everpure، ويُحدَّد تكوينها لكل مشروع.' } },
    flashstack: { name: 'FlashStack', brand: 'everpure', family: 'converged', level: 'family',
      what: { en: 'Converged compute, network and storage option for compatible workloads.', ar: 'خيار متقارب يجمع الحوسبة والشبكة والتخزين للأحمال المتوافقة.' } },
    directflash: { name: 'DirectFlash', brand: 'everpure', family: 'architecture', level: 'family',
      what: { en: 'Everpure’s flash storage architecture; efficiency benefits depend on the workload and the starting point.', ar: 'بنية Everpure لتخزين الفلاش، وتعتمد مكاسب الكفاءة على الحمل ونقطة الانطلاق.' } },
    activecluster: { name: 'ActiveCluster', brand: 'everpure', family: 'replication', level: 'feature',
      what: { en: 'Synchronous replication between two FlashArray sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'نسخ متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة كاملة.' } },
    activedr: { name: 'ActiveDR', brand: 'everpure', family: 'replication', level: 'feature',
      what: { en: 'Continuous asynchronous FlashArray replication for recovery at a remote site; recovery points and times depend on the deployment.', ar: 'نسخ غير متزامن مستمر بين مصفوفات FlashArray للتعافي في موقع بعيد، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
    safemode: { name: 'SafeMode', brand: 'everpure', family: 'protection', level: 'feature',
      what: { en: 'Protected snapshots, subject to platform and configuration; not a substitute for independent backups or chain-of-custody controls.', ar: 'لقطات محمية وفق المنصة والتكوين، ولا تغني عن النسخ الاحتياطي المستقل أو ضوابط سلسلة الحيازة.' } },
    'everpure-resilience': { name: 'Everpure Resilience', brand: 'everpure', family: 'protection', level: 'service',
      what: { en: 'Orchestrated cyber recovery and isolated recovery environments for supported VMware and FlashArray deployments.', ar: 'تعافٍ سيبراني منسّق وبيئات تعافٍ معزولة لعمليات نشر VMware وFlashArray المدعومة.' } },
    portworx: { name: 'Portworx', brand: 'portworx', family: 'kubernetes', level: 'family',
      what: { en: 'The Portworx portfolio of Kubernetes data services for containerised applications.', ar: 'مجموعة Portworx لخدمات بيانات Kubernetes للتطبيقات المعبأة في حاويات.' } },
    'portworx-enterprise': { name: 'Portworx Enterprise', brand: 'portworx', family: 'kubernetes', level: 'model',
      what: { en: 'Kubernetes persistent data services for eligible containers and virtual machines.', ar: 'خدمات بيانات دائمة على Kubernetes للحاويات والأجهزة الافتراضية المؤهلة.' } },
    'portworx-backup': { name: 'Portworx Backup', brand: 'portworx', family: 'kubernetes', level: 'model',
      what: { en: 'Kubernetes-aware backup and restore of applications and their data.', ar: 'نسخ احتياطي واستعادة للتطبيقات وبياناتها بما يراعي بنية Kubernetes.' } },
    'portworx-dr': { name: 'Portworx Disaster Recovery', brand: 'portworx', family: 'kubernetes', level: 'model',
      what: { en: 'Configured recovery across Kubernetes clusters, subject to mode, licensing and prerequisites.', ar: 'تعافٍ مُهيّأ عبر مجموعات Kubernetes، وفق النمط والترخيص والمتطلبات المسبقة.' } },
    'portworx-edge': { name: 'Portworx Edge', brand: 'portworx', family: 'kubernetes', level: 'model',
      what: { en: 'Software-defined Kubernetes storage for eligible distributed edge workloads.', ar: 'تخزين معرّف بالبرمجيات على Kubernetes لأحمال الحافة الموزعة المؤهلة.' } },
    pure1: { name: 'Pure1', brand: 'everpure', family: 'management', level: 'feature',
      what: { en: 'Monitoring and management of the storage fleet, with capacity and performance insight.', ar: 'مراقبة أسطول التخزين وإدارته، مع رؤى حول السعة والأداء.' } },
    fusion: { name: 'Everpure Fusion', brand: 'everpure', family: 'management', level: 'feature',
      what: { en: 'Policy-driven fleet operations and management for supported infrastructure.', ar: 'تشغيل الأسطول وإدارته وفق السياسات للبنية التحتية المدعومة.' } },
    'data-intelligence': { name: 'Everpure Data Intelligence', brand: 'everpure', family: 'data-services', level: 'feature',
      what: { en: 'Discovery, classification and contextual mapping of enterprise data, including governance capabilities; not a substitute for application authorisation.', ar: 'اكتشاف بيانات المؤسسة وتصنيفها وربطها بسياقها، مع قدرات للحوكمة، ولا يغني عن صلاحيات التطبيقات.' } },
    'data-stream': { name: 'Everpure Data Stream', brand: 'everpure', family: 'data-services', level: 'feature',
      what: { en: 'Preparation of unstructured data for AI through a GPU-accelerated pipeline; integration and supported environments to be verified.', ar: 'تجهيز البيانات غير المهيكلة للذكاء الاصطناعي عبر مسار معالجة مسرَّع بوحدات GPU، مع التحقق من التكامل والبيئات المدعومة.' } },
    evergreen: { name: 'Evergreen', brand: 'everpure', family: 'subscription', level: 'family',
      what: { en: 'Lifecycle modernisation architecture and consumption options; contract and service terms apply.', ar: 'بنية لتحديث دورة حياة التخزين وخيارات للاستهلاك، وتسري شروط العقد والخدمة.' } },
    'evergreen-one': { name: 'Evergreen//One', brand: 'everpure', family: 'subscription', level: 'model',
      what: { en: 'Storage as a subscription service; contract and service terms apply.', ar: 'التخزين كخدمة اشتراك، وتسري شروط العقد والخدمة.' } },
    'evergreen-forever': { name: 'Evergreen//Forever', brand: 'everpure', family: 'subscription', level: 'model',
      what: { en: 'Subscription that keeps owned arrays current through planned upgrades; contract terms apply.', ar: 'اشتراك يُبقي المصفوفات المملوكة محدّثة عبر ترقيات مخططة، وتسري شروط العقد.' } },
    'ai-infra': { name: { en: 'AI infrastructure', ar: 'بنية الذكاء الاصطناعي' }, brand: 'other', family: 'compute', level: 'generic',
      what: { en: 'GPU compute and AI platforms supplied by the organisation or its partners, not by Everpure.', ar: 'حوسبة GPU ومنصات ذكاء اصطناعي توفرها المؤسسة أو شركاؤها، وليس Everpure.' } },
    'hpc-infra': { name: { en: 'HPC infrastructure', ar: 'بنية الحوسبة عالية الأداء' }, brand: 'other', family: 'compute', level: 'generic',
      what: { en: 'High-performance compute clusters supplied by the organisation or its partners, not by Everpure.', ar: 'مجموعات حوسبة عالية الأداء توفرها المؤسسة أو شركاؤها، وليس Everpure.' } }
  };

  /* how the Content Master names each technology, mapped to a catalogue id (used by the tests) */
  const CM_TECH = {
    'FlashArray': 'flasharray', 'FlashArray where appropriate': 'flasharray', 'FlashArray//X': 'flasharray-x', 'FlashArray//XL': 'flasharray-xl',
    'FlashBlade': 'flashblade', 'FlashBlade//S': 'flashblade-s', 'FlashBlade//E': 'flashblade-e', 'FlashBlade//EXA': 'flashblade-exa', 'FlashBlade//EXA (extreme scale only)': 'flashblade-exa',
    'AIRI': 'airi', 'ActiveCluster': 'activecluster', 'ActiveDR': 'activedr', 'DirectFlash': 'directflash', 'SafeMode': 'safemode',
    'Evergreen': 'evergreen', 'Everpure Fusion': 'fusion', 'Everpure Fusion (supported central fleet)': 'fusion',
    'Portworx': 'portworx', 'Portworx Enterprise': 'portworx-enterprise', 'Portworx Backup': 'portworx-backup', 'Portworx Disaster Recovery': 'portworx-dr', 'Portworx Edge': 'portworx-edge',
    'AI infrastructure': 'ai-infra', 'HPC infrastructure': 'hpc-infra',
    'Everpure Data Intelligence': 'data-intelligence', 'Everpure Data Stream': 'data-stream', 'Everpure Resilience': 'everpure-resilience'
  };

  /* licensed photography (attribution shown on the selection page and on each hero) */
  const IMAGES = {
    immigration: { src: 'assets/industries/immigration.jpg', alt: { en: 'Automated e-passport gates at an airport', ar: 'بوابات جوازات إلكترونية آلية في أحد المطارات' },
      credit: { author: 'PESP / Bonus bon', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Zurich_International_Airport_e-Passport_control_gates.jpg' } },
    government: { src: 'assets/industries/government.jpg', alt: { en: 'A city skyline at night', ar: 'أفق مدينة ليلاً' },
      credit: { author: 'Khanshahab06', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:Dubai_Marina_Skyline_93.jpg' } },
    aviation: { src: 'assets/industries/aviation.jpg', alt: { en: 'An airport seen from the air at night', ar: 'مطار كما يبدو من الجو ليلاً' },
      credit: { author: 'Mike McBey', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', page: 'https://commons.wikimedia.org/wiki/File:Barcelona_Airport_by_night_(46021906535).jpg' } },
    energy: { src: 'assets/industries/energy.jpg', alt: { en: 'An offshore oil and gas platform beside a fjord', ar: 'منصة بحرية للنفط والغاز بجوار أحد المضايق' },
      credit: { author: 'W. Bulach', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:00_3783_Oil_and_gas_platform_in_Norway.jpg' } },
    healthcare: { src: 'assets/industries/healthcare.jpg', alt: { en: 'An MRI scanner in a hospital imaging room', ar: 'جهاز تصوير بالرنين المغناطيسي في غرفة الأشعة بأحد المستشفيات' },
      credit: { author: 'Walter Davies', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', page: 'https://commons.wikimedia.org/wiki/File:An_MRI_scanner.JPG' } },
    'law-enforcement': { src: 'assets/industries/law-enforcement.jpg', alt: { en: 'A police patrol car with its lights on at night', ar: 'سيارة دورية للشرطة بأضوائها المضاءة ليلاً' },
      credit: { author: 'Michael Coghlan', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', page: 'https://commons.wikimedia.org/wiki/File:Kyoto_Prefectural_Police_car_at_night.jpg' } },
    telecom: { src: 'assets/industries/telecom.jpg', alt: { en: 'A mobile network tower fitted with antenna panels', ar: 'برج لشبكة الاتصالات المتنقلة مزوّد بألواح هوائيات' },
      credit: { author: 'David Ratledge', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0', page: 'https://commons.wikimedia.org/wiki/File:Cellular_Telephone_Tower_-_Knoxville,_Tennessee_-_May_26,_2014.jpg' } },
    manufacturing: { src: 'assets/industries/manufacturing.jpg', alt: { en: 'Industrial robots on a car assembly line', ar: 'روبوتات صناعية على خط تجميع للسيارات' },
      credit: { author: 'Steve Jurvetson', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', page: 'https://commons.wikimedia.org/wiki/File:Tesla_Motors_Assembly_Line_(6858583426).jpg' } }
  };

  /* the eight industries, in the agreed display order (Energy and Healthcare first, then the
     Content Master's order); `useCases` is the agreed count (63 in all);
     `cm` is the industry's id in the Content Master and `tagline` its headline there */
  const INDUSTRIES = [
    { id: 'energy', num: '01', icon: 'flame', accent: '#E9B36E', image: 'energy', useCases: 8,
      title: { en: 'Energy, Oil & Gas', ar: 'الطاقة والنفط والغاز' },
      tagline: { en: 'Powering energy. Enabling intelligence.', ar: 'دعم لقطاع الطاقة، وتمكين للذكاء.' } },
    { id: 'healthcare', num: '02', icon: 'pulse', accent: '#F0C9A8', image: 'healthcare', useCases: 8,
      title: { en: 'Healthcare & Life Sciences', ar: 'الرعاية الصحية وعلوم الحياة' },
      tagline: { en: 'Powering the data behind better patient care.', ar: 'بيانات تدعم رعاية أفضل للمرضى.' } },
    { id: 'immigration', num: '03', icon: 'passport', accent: '#FF7023', image: 'immigration', useCases: 8,
      title: { en: 'Immigration & Border Management', ar: 'الهجرة وإدارة الحدود' },
      tagline: { en: 'Intelligent borders. Uninterrupted operations.', ar: 'حدود ذكية، وعمليات لا تتوقف.' } },
    { id: 'law-enforcement', cm: 'police', num: '04', icon: 'badge', accent: '#DEA193', image: 'law-enforcement', useCases: 7,
      title: { en: 'Law Enforcement & Public Safety', ar: 'إنفاذ القانون والسلامة العامة' },
      tagline: { en: 'Protect the mission. Power the intelligence.', ar: 'حماية للمهمة، وقوة للمعلومات.' } },
    { id: 'government', num: '05', icon: 'building', accent: '#FFB891', image: 'government', useCases: 8,
      title: { en: 'Government & Public Sector', ar: 'الحكومة والقطاع العام' },
      tagline: { en: 'Empowering governments. Enabling better public services.', ar: 'تمكين للحكومات، وخدمات عامة أفضل.' } },
    { id: 'aviation', num: '06', icon: 'plane', accent: '#FF8848', image: 'aviation', useCases: 8,
      title: { en: 'Aviation & Transportation', ar: 'الطيران والنقل' },
      tagline: { en: 'Keeping the world moving. Powered by data.', ar: 'عالم في حركة دائمة، تدعمه البيانات.' } },
    { id: 'telecom', num: '07', icon: 'antenna', accent: '#8FA596', image: 'telecom', useCases: 8,
      title: { en: 'Telecommunications', ar: 'الاتصالات' },
      tagline: { en: 'Beyond connectivity. Built for what’s next.', ar: 'أبعد من الاتصال، وجاهزية لما هو قادم.' } },
    { id: 'manufacturing', num: '08', icon: 'factory', accent: '#D55D1D', image: 'manufacturing', useCases: 8,
      title: { en: 'Manufacturing & Industrial', ar: 'التصنيع والصناعة' },
      tagline: { en: 'Smarter factories. Stronger foundations.', ar: 'مصانع أذكى، وأسس أمتن.' } }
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
      human: { en: 'Authorised people', ar: 'أشخاص مخوّلون' },
      compute: { en: 'Compute or AI platform (not Everpure)', ar: 'منصة حوسبة أو ذكاء اصطناعي (ليست من Everpure)' }
    },
    scenario: { en: 'Scenario', ar: 'السيناريو' },
    step: { en: 'Step {n} of {t}', ar: 'الخطوة {n} من {t}' },
    play: { en: 'Play', ar: 'تشغيل' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    prev: { en: 'Previous step', ar: 'الخطوة السابقة' },
    next: { en: 'Next step', ar: 'الخطوة التالية' },
    keyChallenges: { en: 'Four challenges shaping the industry', ar: 'أربعة تحديات تشكّل القطاع' },
    supporting: { en: 'Supporting analysis', ar: 'تحليل داعم' },
    ucDisclaimer: { en: 'Proposed technology application, not a documented deployment or guaranteed business outcome. Product sizing, compatibility and service design require review.', ar: 'تطبيق تقني مقترح، وليس تطبيقاً موثّقاً أو نتيجة أعمال مضمونة. يتطلب تحجيم المنتجات وتوافقها وتصميم الخدمة مراجعة متخصصة.' },
    forReview: { en: 'For technical review', ar: 'للمراجعة الفنية' },
    extension: { en: 'Optional portfolio extension', ar: 'إضافة اختيارية من المحفظة' },
    addition: { en: 'Additional technology proposed by the content team', ar: 'تقنية إضافية مقترحة من فريق المحتوى' },
    reviewNote: { en: 'Not part of the baseline mapping. Included for Everpure technical review before any use.', ar: 'ليست جزءاً من المواءمة الأساسية، وأُدرجت للمراجعة الفنية لدى Everpure قبل أي استخدام.' },
    restart: { en: 'Restart', ar: 'إعادة من البداية' },
    limitations: { en: 'Limitations', ar: 'حدود هذا المخطط' },
    flowsHere: { en: 'Data flows in this step', ar: 'تدفقات البيانات في هذه الخطوة' },
    noFlow: { en: 'No data flow in this step.', ar: 'لا يوجد تدفق للبيانات في هذه الخطوة.' },
    scope: { direct: { en: 'Direct reference', ar: 'مرجع مباشر' }, adjacent: { en: 'Adjacent reference', ar: 'مرجع من مجال قريب' } },
    scopeNote: { en: 'Direct references come from this industry. Adjacent references come from a neighbouring field and are not presented as deployments in this industry.', ar: 'المراجع المباشرة من هذا القطاع نفسه. أما المراجع من مجالات قريبة فلا تُعرض بوصفها تطبيقات في هذا القطاع.' },
    publishedOn: { en: 'Published {d}', ar: 'نُشر في {d}' },
    vendorReported: { en: 'Results as reported in the published case study.', ar: 'النتائج كما وردت في دراسة الحالة المنشورة.' },
    useCaseRef: { en: 'Reference', ar: 'المرجع' },
    selectNode: { en: 'Select any component to see its role.', ar: 'اختر أي مكوّن لمعرفة دوره.' },
    role: { en: 'Role', ar: 'الدور' },
    holds: { en: 'Data it handles', ar: 'البيانات التي يتعامل معها' },
    products: { en: 'Everpure products', ar: 'منتجات Everpure' },
    notEverpure: { en: 'Provided by the organisation or its solution partners, not by Everpure.', ar: 'تقدمه المؤسسة أو شركاؤها، وليس Everpure.' },
    archNote: { en: 'An illustrative architecture for discussion: not a customer deployment and not a certified reference architecture. Product choices depend on each organisation’s requirements.', ar: 'بنية توضيحية للنقاش، وليست تطبيقاً لدى عميل ولا بنية مرجعية معتمدة. يعتمد اختيار المنتجات على متطلبات كل مؤسسة.' },
    storiesLead: { en: 'Published Everpure and Portworx implementations. Each links to its original source.', ar: 'تطبيقات منشورة لتقنيات Everpure وPortworx، ولكل منها رابط إلى مصدرها الأصلي.' },
    storiesNone: { en: 'No published Everpure implementation in this industry was found. The stories below come from adjacent fields and are labelled as such.', ar: 'لم يُعثر على تطبيق منشور لتقنيات Everpure في هذا القطاع تحديداً. القصص أدناه من مجالات قريبة، وهي مصنّفة على هذا الأساس.' },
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

  return { version: 'EP_INDUSTRIES_V2', reviewed: '2026-12-03', ui: UI, kinds: KINDS, products: PRODUCTS, cmTech: CM_TECH, images: IMAGES, industries: INDUSTRIES };
});
