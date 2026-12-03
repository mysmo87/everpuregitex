/* =====================================================================
   EVERPURE EXPERIENCE: IMMIGRATION & BORDER MANAGEMENT (reference industry)

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by third parties (IATA, the European
     Commission, Singapore's Immigration & Checkpoints Authority) and link to their source.
   - No published Everpure or Portworx implementation at a border or immigration agency was
     found (searched 3 December 2026). The stories are published Everpure implementations at
     adjacent government organisations, labelled as such; their results are quoted from
     Everpure's own customer pages and case-study PDFs.
   - Agencies and their solution partners own the applications, AI models and decisions.
     Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'iata-gps-2026': {
      title: 'Global Passenger Survey (GPS): 2026 results',
      publisher: { en: 'International Air Transport Association (IATA)', ar: 'الاتحاد الدولي للنقل الجوي (إياتا)' },
      url: 'https://www.iata.org/en/publications/manuals/global-passenger-survey/', date: '2026', checked: '2026-12-02'
    },
    'ec-ees-2026': {
      title: 'Entry/Exit System (EES)',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en', date: '2026-04-10', checked: '2026-12-02'
    },
    'ica-ncc-2026': {
      title: 'Advancing the Next Chapter of the New Clearance Concept (NCC)',
      publisher: { en: 'Immigration & Checkpoints Authority (ICA), Singapore', ar: 'هيئة الهجرة ونقاط التفتيش (ICA)، سنغافورة' },
      url: 'https://www.ica.gov.sg/about-ica/news-and-publications/media-room/advancing-the-next-chapter-of-the-new-clearance-concept-(ncc)', date: '2026-05-08', checked: '2026-12-02'
    },
    'icao-dtc-2025': {
      title: 'Guidance document: Digital Travel Credentials (state implementation guide)',
      publisher: { en: 'International Civil Aviation Organization (ICAO)', ar: 'منظمة الطيران المدني الدولي (الإيكاو)' },
      url: 'https://www.icao.int/sites/default/files/TRIP/Publications/GM-ICAOTRIPGuide_DTC_p1.pdf', date: '2025-09', checked: '2026-12-02'
    },
    'ec-dtc-2024': {
      title: 'Commission proposes to digitalise passports and ID cards for easier and safer travel in the Schengen area',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/news/commission-proposes-digitalise-passports-and-id-cards-easier-and-safer-travel-schengen-area-2024-10-08_en', date: '2024-10-08', checked: '2026-12-02'
    },
    'ep-citizen-services': {
      title: 'Modernizing Citizen Services for a Digital Society',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/citizen-services.html', date: null, checked: '2026-12-03'
    },
    'ep-citizen-services-pdf': {
      title: 'Modernizing Citizen Services for a Digital Society (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-citizen-services.pdf', date: null, checked: '2026-12-03'
    },
    'ep-fighting-crime': {
      title: 'Fighting Crime with a Modern IT Backbone',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/fighting-crime-with-a-modern-it-backbone.html', date: null, checked: '2026-12-03'
    },
    'ep-fighting-crime-pdf': {
      title: 'Fighting Crime with a Modern IT Backbone (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-fighting-crime-with-modern-it-backbone.pdf', date: null, checked: '2026-12-03'
    },
    'ep-sg-ministry': {
      title: 'Empowering Singapore’s Public Sector to be AI-Ready',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/singapore-government-ministry.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'iata-bio', viz: 'ring', value: 58, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of air passengers worldwide used biometrics on their airport journey in the past 12 months', ar: 'من المسافرين جواً حول العالم استخدموا القياسات الحيوية خلال رحلتهم في المطار في الأشهر الاثني عشر الماضية' },
      src: ['iata-gps-2026'] },
    { id: 'eu-ees', viz: 'dots', value: 29, kind: 'context',
      label: { en: 'European countries register non-EU travellers digitally, with fingerprints and facial images, in the Entry/Exit System', ar: 'دولة أوروبية تسجّل المسافرين من خارج الاتحاد رقمياً، بالبصمات وصور الوجه، في نظام الدخول والخروج' },
      src: ['ec-ees-2026'] },
    { id: 'sg-ppl', viz: 'count', value: 127, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'travellers cleared Singapore immigration without producing a passport in 2025', ar: 'مسافر أنجزوا إجراءات الهجرة في سنغافورة دون إبراز جواز السفر في 2025' },
      src: ['ica-ncc-2026'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'gate', title: { en: 'Faster, contactless clearance', ar: 'عبور أسرع ودون تلامس' },
        text: { en: 'Clear most travellers through automated lanes in seconds, so officers can focus on the cases that need judgement.', ar: 'إنجاز عبور معظم المسافرين عبر المسارات الآلية في ثوانٍ، ليتفرغ الضباط للحالات التي تتطلب تقديراً.' } },
      { icon: 'radar', title: { en: 'Risk assessment before arrival', ar: 'تقييم المخاطر قبل الوصول' },
        text: { en: 'Use passenger data shared before departure to assess risk while the traveller is still in the air.', ar: 'استخدام بيانات المسافرين المرسلة قبل المغادرة لتقييم المخاطر والمسافر لا يزال في الجو.' } },
      { icon: 'passport', title: { en: 'Digital visa and residency services', ar: 'خدمات رقمية للتأشيرات والإقامة' },
        text: { en: 'Move applications, renewals and permits online, with services that change as policy changes.', ar: 'نقل الطلبات والتجديدات والتصاريح إلى القنوات الرقمية، بخدمات تتغير مع تغير السياسات.' } },
      { icon: 'shield', title: { en: 'Trust in how personal data is protected', ar: 'الثقة في حماية البيانات الشخصية' },
        text: { en: 'Biometric and identity data is among the most sensitive a state holds, and is governed by national regulation.', ar: 'بيانات الهوية والقياسات الحيوية من أكثر البيانات حساسية لدى الدولة، وتخضع لتشريعات وطنية.' } },
      { icon: 'network', title: { en: 'Working with partners', ar: 'العمل مع الشركاء' },
        text: { en: 'Exchange data with airlines, airports, other agencies and international systems.', ar: 'تبادل البيانات مع شركات الطيران والمطارات والجهات الأخرى والأنظمة الدولية.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'No room for downtime', ar: 'لا مجال للتوقف' },
        text: { en: 'Gates and counters work around the clock; when systems stop, crossings stop. Maintenance and upgrades cannot interrupt them.', ar: 'تعمل البوابات والكاونترات على مدار الساعة؛ وإذا توقفت الأنظمة توقف العبور. ولا يجوز أن تقطعها الصيانة أو الترقيات.' } },
      { icon: 'pulse', title: { en: 'Predictable response at peak', ar: 'استجابة ثابتة في أوقات الذروة' },
        text: { en: 'An identity check has to finish while the traveller stands at the gate, on the busiest holiday morning as on a quiet night.', ar: 'يجب أن ينتهي التحقق من الهوية والمسافر واقف أمام البوابة، في أكثر صباحات العطلات ازدحاماً كما في ليلة هادئة.' } },
      { icon: 'stack', title: { en: 'Fast-growing unstructured data', ar: 'نمو سريع للبيانات غير المهيكلة' },
        text: { en: 'Face images, document scans, video and sensor feeds grow every year and must stay retrievable for years.', ar: 'صور الوجوه ومسح الوثائق والفيديو وبيانات الحساسات تنمو كل عام، ويجب أن تبقى قابلة للاسترجاع لسنوات.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Border systems are critical national infrastructure, and a target. Recovery has to be fast and from data an attacker could not change.', ar: 'أنظمة الحدود بنية تحتية وطنية حيوية وهدف للهجمات. ويجب أن يكون التعافي سريعاً ومن بيانات لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'layers', title: { en: 'Silos and disruptive refresh cycles', ar: 'جزر بيانات ودورات تحديث مُربكة' },
        text: { en: 'Systems built over decades sit on separate storage, and each hardware refresh means a planned migration.', ar: 'أنظمة بُنيت على مدى عقود تعمل على وحدات تخزين منفصلة، وكل تحديث للأجهزة يعني ترحيلاً مخططاً.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native services', ar: 'الانتقال إلى الخدمات السحابية الأصلية' },
        text: { en: 'New services are built on containers and Kubernetes, and still need persistent, protected data that stays in the country.', ar: 'تُبنى الخدمات الجديدة على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية تبقى داخل الدولة.' } }
    ],
    /* qualitative profile (1 low, 2 medium, 3 high), shown as an infographic and labelled as not measured */
    profile: {
      columns: [
        { id: 'perf', label: { en: 'Performance-critical', ar: 'حساسية الأداء' } },
        { id: 'growth', label: { en: 'Volume growth', ar: 'نمو الحجم' } },
        { id: 'retention', label: { en: 'Retention', ar: 'مدة الاحتفاظ' } },
        { id: 'sensitivity', label: { en: 'Sensitivity', ar: 'الحساسية' } }
      ],
      rows: [
        { icon: 'face', label: { en: 'Biometric records', ar: 'سجلات القياسات الحيوية' }, v: [3, 2, 3, 3] },
        { icon: 'doc', label: { en: 'Document scans and images', ar: 'مسح الوثائق والصور' }, v: [2, 3, 3, 3] },
        { icon: 'plane', label: { en: 'Advance passenger data', ar: 'بيانات المسافرين المسبقة' }, v: [3, 2, 2, 3] },
        { icon: 'list', label: { en: 'Entry/exit records', ar: 'سجلات الدخول والخروج' }, v: [3, 2, 3, 3] },
        { icon: 'video', label: { en: 'Video and sensor feeds', ar: 'الفيديو وبيانات الحساسات' }, v: [2, 3, 2, 2] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'biometric-gates', icon: 'face', kind: 'proposed', products: ['flasharray-x', 'evergreen-forever', 'pure1'],
      title: { en: 'Biometric identity verification at automated gates', ar: 'التحقق من الهوية بالقياسات الحيوية عند البوابات الآلية' },
      summary: { en: 'The data behind every face and fingerprint match, available in the seconds a traveller stands at the gate.', ar: 'البيانات التي تقف خلف كل مطابقة للوجه والبصمة، متاحة خلال الثواني التي يقف فيها المسافر أمام البوابة.' },
      challenge: { en: 'Automated gates must match each traveller against enrolled records within seconds, at every terminal and every hour. A slow or unavailable database turns into queues.', ar: 'يجب أن تطابق البوابات الآلية كل مسافر مع السجلات المسجلة خلال ثوانٍ، في كل مبنى وفي كل ساعة. وأي بطء أو انقطاع في قاعدة البيانات يتحول إلى طوابير.' },
      requirements: [
        { en: 'Consistently low latency for the identity and matching databases, including at peak hours', ar: 'زمن استجابة منخفض وثابت لقواعد بيانات الهوية والمطابقة، بما في ذلك أوقات الذروة' },
        { en: 'Continuous availability, with replication between two sites', ar: 'إتاحة مستمرة مع النسخ المتماثل بين موقعين' },
        { en: 'Upgrades and expansion without taking gates offline', ar: 'ترقيات وتوسعات دون إيقاف البوابات' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the identity and matching databases on all-flash block storage, with synchronous replication between two sites.', ar: 'يستضيف قواعد بيانات الهوية والمطابقة على تخزين كتل بالفلاش بالكامل، مع نسخ متماثل متزامن بين موقعين.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, so refreshes do not need a migration window.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، فلا تحتاج عمليات التحديث إلى نافذة ترحيل.' } },
        { p: 'pure1', how: { en: 'Shows capacity and performance trends ahead of seasonal peaks.', ar: 'يعرض اتجاهات السعة والأداء قبل مواسم الذروة.' } }
      ],
      value: [
        { en: 'The agency’s matching software gets a predictable response from its data, at peak as at night', ar: 'يحصل برنامج المطابقة لدى الجهة على استجابة ثابتة من بياناته، في الذروة كما في الليل' },
        { en: 'Gates stay in service through maintenance and upgrades', ar: 'تبقى البوابات في الخدمة أثناء الصيانة والترقيات' }
      ] },

    { id: 'advance-passenger', icon: 'radar', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'pure1'],
      title: { en: 'Advance passenger information and risk assessment', ar: 'معلومات المسافرين المسبقة وتقييم المخاطر' },
      summary: { en: 'Fast analytics on passenger data received before departure, so risk is assessed before landing.', ar: 'تحليلات سريعة لبيانات المسافرين المستلمة قبل المغادرة، لتقييم المخاطر قبل الهبوط.' },
      challenge: { en: 'Airlines send passenger data before each flight departs. The agency’s risk applications have to analyse it against many data sources before the aircraft lands.', ar: 'ترسل شركات الطيران بيانات المسافرين قبل إقلاع كل رحلة. وعلى تطبيقات تقييم المخاطر لدى الجهة تحليلها مقابل مصادر بيانات عديدة قبل هبوط الطائرة.' },
      requirements: [
        { en: 'High throughput for many analytics jobs running at once', ar: 'إنتاجية عالية لعدد كبير من مهام التحليل في الوقت نفسه' },
        { en: 'One place for structured and unstructured data, in file and object form', ar: 'مكان واحد للبيانات المهيكلة وغير المهيكلة، بصيغتي الملفات والكائنات' },
        { en: 'Secure retention under the agency’s policies', ar: 'احتفاظ آمن وفق سياسات الجهة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the analytics data on unified, high-performance file and object storage shared by the analytics tools.', ar: 'يحتفظ ببيانات التحليل على تخزين موحد عالي الأداء للملفات والكائنات تتشاركه أدوات التحليل.' } },
        { p: 'flasharray-x', how: { en: 'Runs the transactional databases that receive and track passenger messages.', ar: 'يشغّل قواعد البيانات التشغيلية التي تستقبل رسائل المسافرين وتتابعها.' } },
        { p: 'pure1', how: { en: 'Monitors performance and capacity across both platforms.', ar: 'يراقب الأداء والسعة عبر المنصتين.' } }
      ],
      value: [
        { en: 'Analytics have the throughput to finish within the window before arrival', ar: 'توفر للتحليلات الإنتاجية اللازمة لإنجازها ضمن الفترة السابقة للوصول' },
        { en: 'Fewer copies of data between separate analytics silos', ar: 'نسخ أقل من البيانات بين جزر التحليل المنفصلة' }
      ] },

    { id: 'digital-visa', icon: 'passport', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Digital visa, residency and permit services', ar: 'خدمات رقمية للتأشيرات والإقامة والتصاريح' },
      summary: { en: 'Persistent, protected data for cloud-native citizen and visitor services on Kubernetes.', ar: 'بيانات دائمة ومحمية للخدمات السحابية الأصلية المقدمة للمواطنين والزوار على Kubernetes.' },
      challenge: { en: 'Online services must scale with demand and change quickly as policy changes. New services are built as containerized microservices, which still hold application forms, documents and case data.', ar: 'يجب أن تتوسع الخدمات الرقمية مع الطلب وأن تتغير بسرعة مع تغير السياسات. وتُبنى الخدمات الجديدة كخدمات مصغّرة في حاويات، لكنها تظل تحتفظ بالطلبات والوثائق وبيانات الملفات.' },
      requirements: [
        { en: 'Persistent storage for stateful applications on Kubernetes', ar: 'تخزين دائم للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Backup and disaster recovery for containerized applications with their data', ar: 'نسخ احتياطي وتعافٍ من الكوارث للتطبيقات المعبأة في حاويات مع بياناتها' },
        { en: 'Self-service for development teams, consistent across on-premises and cloud', ar: 'خدمة ذاتية لفرق التطوير، بشكل موحد بين البيئة المحلية والسحابة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow demand as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع الطلب كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Development teams release services without waiting for storage requests', ar: 'تطلق فرق التطوير الخدمات دون انتظار طلبات التخزين' },
        { en: 'Containerized services recover with their data, not only their code', ar: 'تتعافى الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'document-archive', icon: 'doc', kind: 'proposed', products: ['flashblade-e', 'flasharray-c', 'safemode'],
      title: { en: 'Travel document and image archives', ar: 'أرشيف وثائق السفر والصور' },
      summary: { en: 'Years of scans and photographs kept online, searchable and protected.', ar: 'سنوات من الوثائق الممسوحة والصور، متاحة وقابلة للبحث ومحمية.' },
      challenge: { en: 'Every application and crossing adds scans and photographs that must be kept for years and retrieved quickly when a case is reviewed.', ar: 'يضيف كل طلب وكل عبور وثائق ممسوحة وصوراً يجب الاحتفاظ بها لسنوات واسترجاعها بسرعة عند مراجعة أي ملف.' },
      requirements: [
        { en: 'Large, efficient capacity for unstructured data', ar: 'سعة كبيرة وفعالة للبيانات غير المهيكلة' },
        { en: 'Fast retrieval for investigations and appeals', ar: 'استرجاع سريع للتحقيقات والتظلمات' },
        { en: 'Recovery points that cannot be altered', ar: 'نقاط استعادة لا يمكن تعديلها' }
      ],
      fit: [
        { p: 'flashblade-e', how: { en: 'Stores document and image archives at scale on all-flash capacity.', ar: 'يخزّن أرشيف الوثائق والصور على نطاق واسع بسعة فلاش بالكامل.' } },
        { p: 'flasharray-c', how: { en: 'Serves capacity-heavy case data that still needs flash response.', ar: 'يخدم بيانات الملفات كبيرة الحجم التي تحتاج إلى استجابة الفلاش.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of the archive.', ar: 'يحتفظ بلقطات غير قابلة للتغيير من الأرشيف.' } }
      ],
      value: [
        { en: 'Archives stay online rather than on slow, separate tiers', ar: 'يبقى الأرشيف متاحاً بدلاً من طبقات تخزين بطيئة ومنفصلة' },
        { en: 'Lower power and floor space than spinning disk for the same data', ar: 'استهلاك أقل للطاقة والمساحة مقارنة بالأقراص الدوارة للبيانات نفسها' }
      ] },

    { id: 'entry-exit', icon: 'list', kind: 'proposed', products: ['flasharray-x', 'safemode', 'fusion'],
      title: { en: 'Entry/exit records and traveller history', ar: 'سجلات الدخول والخروج وتاريخ المسافر' },
      summary: { en: 'The system of record for every crossing, replicated and protected.', ar: 'سجل النظام لكل عملية عبور، منسوخ ومحمي.' },
      challenge: { en: 'The record of every crossing is used to calculate permitted stays and detect overstays. It cannot lose a transaction and must be available to every checkpoint.', ar: 'يُستخدم سجل كل عملية عبور لحساب مدد الإقامة المسموح بها ورصد تجاوزها. ولا يجوز أن يفقد أي معاملة، ويجب أن يكون متاحاً لكل منفذ.' },
      requirements: [
        { en: 'No data loss if a site fails', ar: 'عدم فقدان أي بيانات عند تعطل أحد المواقع' },
        { en: 'Long retention with audit', ar: 'احتفاظ طويل مع إمكانية التدقيق' },
        { en: 'Consistent policies across sites', ar: 'سياسات موحدة عبر المواقع' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the records database with synchronous replication between two sites.', ar: 'يشغّل قاعدة بيانات السجلات مع نسخ متماثل متزامن بين موقعين.' } },
        { p: 'safemode', how: { en: 'Keeps immutable recovery points of the records.', ar: 'يحتفظ بنقاط استعادة غير قابلة للتغيير للسجلات.' } },
        { p: 'fusion', how: { en: 'Applies the same protection and placement policies across arrays and sites.', ar: 'يطبق سياسات الحماية والتوزيع نفسها عبر المصفوفات والمواقع.' } }
      ],
      value: [
        { en: 'The record stays available to every checkpoint, even when a site is lost', ar: 'يبقى السجل متاحاً لكل منفذ حتى عند فقدان أحد المواقع' },
        { en: 'Recovery points the agency controls, under its own retention rules', ar: 'نقاط استعادة تتحكم بها الجهة وفق قواعد الاحتفاظ الخاصة بها' }
      ] },

    { id: 'surveillance', icon: 'video', kind: 'proposed', products: ['flashblade-s', 'flasharray-e'],
      title: { en: 'Border surveillance video and sensor data', ar: 'فيديو المراقبة الحدودية وبيانات الحساسات' },
      summary: { en: 'Continuous ingest of video and sensor feeds, ready for analytics.', ar: 'استقبال مستمر لبث الفيديو وبيانات الحساسات، جاهزة للتحليل.' },
      challenge: { en: 'Land and sea borders produce continuous video, radar and sensor feeds that analysts and their tools review, often long after capture.', ar: 'تنتج الحدود البرية والبحرية بثاً مستمراً من الفيديو والرادار والحساسات يراجعه المحللون وأدواتهم، وغالباً بعد وقت طويل من التقاطه.' },
      requirements: [
        { en: 'Sustained ingest from many cameras and sensors', ar: 'استقبال متواصل من عدد كبير من الكاميرات والحساسات' },
        { en: 'Analytics reading the same data while it is written', ar: 'قراءة أدوات التحليل للبيانات نفسها أثناء كتابتها' },
        { en: 'Retention policies by site and data type', ar: 'سياسات احتفاظ حسب الموقع ونوع البيانات' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Takes in the feeds and serves the analytics tools from the same file and object platform.', ar: 'يستقبل البث ويخدم أدوات التحليل من منصة الملفات والكائنات نفسها.' } },
        { p: 'flasharray-e', how: { en: 'Keeps older footage for its retention period on all-flash capacity.', ar: 'يحتفظ بالتسجيلات الأقدم طوال مدة الاحتفاظ بسعة فلاش بالكامل.' } }
      ],
      value: [
        { en: 'Footage is available to analysts without copying it between systems', ar: 'تتاح التسجيلات للمحللين دون نسخها بين الأنظمة' },
        { en: 'Capacity grows with new cameras and sensors without a redesign', ar: 'تنمو السعة مع إضافة الكاميرات والحساسات دون إعادة تصميم' }
      ] },

    { id: 'ai-models', icon: 'aispark', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-x'],
      title: { en: 'AI-ready data for identity and risk models', ar: 'بيانات جاهزة للذكاء الاصطناعي لنماذج الهوية والمخاطر' },
      summary: { en: 'The data pipelines behind the agency’s own AI models, on national infrastructure.', ar: 'مسارات البيانات التي تعتمد عليها نماذج الذكاء الاصطناعي الخاصة بالجهة، على بنية تحتية وطنية.' },
      challenge: { en: 'Agencies and their partners train and evaluate models, for example for matching quality, document fraud or risk, on sensitive data that has to stay on national infrastructure.', ar: 'تدرّب الجهات وشركاؤها النماذج وتقيّمها، مثل نماذج جودة المطابقة أو احتيال الوثائق أو المخاطر، على بيانات حساسة يجب أن تبقى على بنية تحتية وطنية.' },
      requirements: [
        { en: 'Throughput that keeps GPUs busy during training', ar: 'إنتاجية تُبقي وحدات معالجة الرسوميات مشغولة أثناء التدريب' },
        { en: 'Controlled, versioned copies of training data', ar: 'نسخ مضبوطة ومرقّمة من بيانات التدريب' },
        { en: 'Data services for the machine learning platform on Kubernetes', ar: 'خدمات بيانات لمنصة تعلم الآلة على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds training and evaluation data to the GPU servers.', ar: 'يغذي خوادم وحدات معالجة الرسوميات ببيانات التدريب والتقييم.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the machine learning platform on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمنصة تعلم الآلة على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant, space-efficient copies of production databases for model testing.', ar: 'يوفر نسخاً فورية وموفرة للمساحة من قواعد البيانات التشغيلية لاختبار النماذج.' } }
      ],
      value: [
        { en: 'Models are trained where the data is, without moving it to a public cloud', ar: 'تُدرَّب النماذج حيث توجد البيانات، دون نقلها إلى سحابة عامة' },
        { en: 'Training runs are not held back by data access', ar: 'لا يتأخر التدريب بسبب الوصول إلى البيانات' }
      ],
      note: { en: 'The models and their use are the agency’s; Everpure provides the data infrastructure.', ar: 'النماذج واستخدامها تعود إلى الجهة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'portworx', 'pure1'],
      title: { en: 'Cyber resilience and continuity of border systems', ar: 'المرونة السيبرانية واستمرارية أنظمة الحدود' },
      summary: { en: 'Recovery points an attacker cannot change, for every border system.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، لكل أنظمة الحدود.' },
      challenge: { en: 'If ransomware reaches border systems, the agency must keep crossings running and restore quickly, from data it can trust.', ar: 'إذا وصلت برامج الفدية إلى أنظمة الحدود، يجب أن تحافظ الجهة على استمرار العبور وأن تتعافى بسرعة، من بيانات يمكنها الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'Fast restore at scale', ar: 'استعادة سريعة على نطاق واسع' },
        { en: 'The same protection for containerized services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'pure1', how: { en: 'Gives the operations team one view of the storage estate during an incident.', ar: 'يمنح فريق العمليات رؤية موحدة لبيئة التخزين أثناء الحادث.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to crossings after an incident', ar: 'تعطل أقصر لعمليات العبور بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'Arrival clearance: the data path behind an automated gate', ar: 'إنجاز إجراءات الوصول: مسار البيانات خلف البوابة الآلية' },
    scenario: { en: 'A traveller arrives on an international flight and uses an automated gate. Follow the data from the gate to the records, and how it is protected.', ar: 'يصل مسافر على رحلة دولية ويستخدم بوابة آلية. تابع البيانات من البوابة إلى السجلات، وكيف تُحمى.' },
    nodes: [
      { id: 'gate', kind: 'source', x: 150, y: 70, icon: 'gate', name: { en: 'Automated gate', ar: 'البوابة الآلية' },
        role: { en: 'Reads the passport chip and captures the traveller’s face image.', ar: 'تقرأ شريحة جواز السفر وتلتقط صورة وجه المسافر.' },
        holds: { en: 'Live capture, passport chip data', ar: 'الالتقاط المباشر وبيانات شريحة الجواز' } },
      { id: 'api', kind: 'source', x: 500, y: 70, icon: 'plane', name: { en: 'Advance passenger data', ar: 'بيانات المسافرين المسبقة' },
        role: { en: 'Passenger information sent by airlines before departure.', ar: 'معلومات المسافرين التي ترسلها شركات الطيران قبل المغادرة.' },
        holds: { en: 'Passenger and flight details', ar: 'بيانات المسافرين والرحلات' } },
      { id: 'apply', kind: 'source', x: 850, y: 70, icon: 'passport', name: { en: 'Online applications', ar: 'الطلبات الإلكترونية' },
        role: { en: 'Visa, residency and permit applications submitted online.', ar: 'طلبات التأشيرات والإقامة والتصاريح المقدمة إلكترونياً.' },
        holds: { en: 'Forms, documents, photographs', ar: 'النماذج والوثائق والصور' } },
      { id: 'identity', kind: 'app', x: 150, y: 215, icon: 'face', name: { en: 'Identity verification', ar: 'التحقق من الهوية' },
        role: { en: 'The agency’s matching application compares the live capture with enrolled records and applies the clearance rules.', ar: 'يقارن تطبيق المطابقة لدى الجهة الالتقاط المباشر بالسجلات المسجلة ويطبق قواعد العبور.' },
        holds: { en: 'Reads biometric records, writes crossing records', ar: 'يقرأ سجلات القياسات الحيوية ويكتب سجلات العبور' } },
      { id: 'risk', kind: 'app', x: 500, y: 215, icon: 'radar', name: { en: 'Risk assessment', ar: 'تقييم المخاطر' },
        role: { en: 'The agency’s analytics assess passenger data before arrival.', ar: 'تقيّم تحليلات الجهة بيانات المسافرين قبل الوصول.' },
        holds: { en: 'Reads analytics data, writes risk results', ar: 'تقرأ بيانات التحليل وتكتب نتائج تقييم المخاطر' } },
      { id: 'visa', kind: 'app', x: 850, y: 215, icon: 'cube', name: { en: 'Visa and permit services', ar: 'خدمات التأشيرات والتصاريح' },
        role: { en: 'Cloud-native services running on Kubernetes.', ar: 'خدمات سحابية أصلية تعمل على Kubernetes.' },
        holds: { en: 'Application and case data', ar: 'بيانات الطلبات والملفات' } },
      { id: 'officer', kind: 'human', x: 325, y: 140, icon: 'user', name: { en: 'Border officer', ar: 'ضابط الحدود' },
        role: { en: 'Reviews every referral and makes the decision.', ar: 'يراجع كل إحالة ويتخذ القرار.' },
        holds: { en: 'Sees the case the applications present', ar: 'يطّلع على الحالة كما تعرضها التطبيقات' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Identity and border records', ar: 'سجلات الهوية والحدود' },
        role: { en: 'Low-latency block storage for the identity databases and the entry/exit record, replicated synchronously to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات الهوية وسجل الدخول والخروج، مع نسخ متماثل متزامن إلى موقع ثانٍ.' },
        holds: { en: 'Biometric records, travel history, crossing records', ar: 'سجلات القياسات الحيوية وتاريخ السفر وسجلات العبور' } },
      { id: 'fb', kind: 'everpure', x: 500, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Analytics and AI data', ar: 'بيانات التحليل والذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage for analytics, document images and AI training data.', ar: 'تخزين موحد للملفات والكائنات للتحليلات وصور الوثائق وبيانات تدريب الذكاء الاصطناعي.' },
        holds: { en: 'Passenger analytics, images, training data, backups', ar: 'تحليلات المسافرين والصور وبيانات التدريب والنسخ الاحتياطية' } },
      { id: 'px', kind: 'portworx', x: 850, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the services on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث للخدمات العاملة على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A synchronous replica, so no crossing record is lost if the first site fails.', ar: 'نسخة متماثلة متزامنة، فلا يُفقد أي سجل عبور إذا تعطل الموقع الأول.' },
        holds: { en: 'Replica of the border records', ar: 'نسخة متماثلة من سجلات الحدود' } }
    ],
    steps: [
      { edges: [['gate', 'identity']], text: { en: 'The traveller scans the passport and looks at the camera. The gate sends the face image and chip data to the agency’s identity application.', ar: 'يمسح المسافر جوازه وينظر إلى الكاميرا. ترسل البوابة صورة الوجه وبيانات الشريحة إلى تطبيق الهوية لدى الجهة.' } },
      { edges: [['identity', 'fa'], ['fa', 'identity']], text: { en: 'The application reads the enrolled biometric record and travel history from FlashArray//X. This read happens while the traveller waits, so it has to be fast at any hour.', ar: 'يقرأ التطبيق سجل القياسات الحيوية وتاريخ السفر من FlashArray//X. تتم هذه القراءة والمسافر ينتظر، لذا يجب أن تكون سريعة في أي ساعة.' } },
      { edges: [['api', 'risk'], ['risk', 'fb']], text: { en: 'Before the flight landed, the airline’s passenger data reached the risk application, which analysed it with data held on FlashBlade//S.', ar: 'قبل هبوط الرحلة، وصلت بيانات المسافرين من شركة الطيران إلى تطبيق تقييم المخاطر، الذي حللها مع البيانات المحفوظة على FlashBlade//S.' } },
      { edges: [['risk', 'identity'], ['identity', 'gate']], text: { en: 'The agency’s rules combine the identity match and the risk result. A clear result opens the gate.', ar: 'تجمع قواعد الجهة بين نتيجة مطابقة الهوية ونتيجة تقييم المخاطر. وعند سلامة النتيجة تُفتح البوابة.' } },
      { edges: [['identity', 'officer']], text: { en: 'Any exception goes to a border officer, who decides. The applications and storage support the decision; they do not make it.', ar: 'تُحال أي حالة استثنائية إلى ضابط الحدود الذي يتخذ القرار. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['identity', 'fa'], ['fa', 'dr']], text: { en: 'The crossing is written to the entry/exit record and replicated synchronously to the second site, so no record is lost if a site fails.', ar: 'يُكتب العبور في سجل الدخول والخروج ويُنسخ بشكل متزامن إلى الموقع الثاني، فلا يُفقد أي سجل إذا تعطل أحد المواقع.' } },
      { edges: [['apply', 'visa'], ['visa', 'px']], text: { en: 'Visa and permit services run on Kubernetes. Portworx gives them persistent volumes and moves their data with them between clusters.', ar: 'تعمل خدمات التأشيرات والتصاريح على Kubernetes. ويوفر لها Portworx وحدات تخزين دائمة وينقل بياناتها معها بين المجموعات.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots, and Portworx backs up the containerized services to object storage. After an attack, systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير، وينسخ Portworx الخدمات المعبأة في حاويات احتياطياً إلى تخزين الكائنات. وبعد أي هجوم، تُستعاد الأنظمة من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (adjacent public sector) */
  const STORIES = [
    { id: 'sg-ministry', kind: 'documented', portworx: true, region: { en: 'Singapore', ar: 'سنغافورة' },
      customer: { en: 'A Singapore government ministry, with technology services partner NCS', ar: 'وزارة حكومية في سنغافورة، مع شريك الخدمات التقنية NCS' },
      title: { en: 'An AI-ready public-sector data platform, with containers on Portworx', ar: 'منصة بيانات حكومية جاهزة للذكاء الاصطناعي، مع حاويات على Portworx' },
      products: ['flasharray-x', 'flashblade-s', 'portworx', 'safemode'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashBlade and Portworx, with SafeMode snapshots.', ar: 'مدرجة في القصة: FlashArray//X وFlashBlade وPortworx، مع لقطات SafeMode.' },
      challenge: { en: 'Legacy storage could not support the ministry’s AI and cloud strategy: limited performance, a large footprint, complex management, high power use, no simple way to run containerized applications and weak ransomware protection.', ar: 'لم يكن التخزين القديم قادراً على دعم استراتيجية الوزارة للذكاء الاصطناعي والسحابة: أداء محدود ومساحة كبيرة وإدارة معقدة واستهلاك مرتفع للطاقة، ولا طريقة بسيطة لتشغيل التطبيقات في الحاويات، وحماية ضعيفة من برامج الفدية.' },
      solution: { en: 'Virtual machines, production workloads and containerized environments run on FlashArray, with FlashBlade alongside. Portworx handles storage for the containerized applications, and SafeMode keeps immutable snapshots for fast restores.', ar: 'تعمل الأجهزة الافتراضية وأحمال الإنتاج وبيئات الحاويات على FlashArray، إلى جانب FlashBlade. ويتولى Portworx تخزين التطبيقات المعبأة في حاويات، ويحتفظ SafeMode بلقطات غير قابلة للتغيير للاستعادة السريعة.' },
      results: [
        { en: '94% saving in physical storage space: four racks of legacy storage reduced to less than a quarter of a rack', ar: 'توفير 94% في المساحة الفعلية للتخزين: تقلّصت أربع خزائن من التخزين القديم إلى أقل من ربع خزانة', src: 'ep-sg-ministry' },
        { en: 'Data reduction of up to 7:1', ar: 'تقليل البيانات بنسبة تصل إلى 7:1', src: 'ep-sg-ministry' },
        { en: '93% faster application development, with more IT time available', ar: 'تطوير التطبيقات أسرع بنسبة 93%، مع توفر مزيد من وقت فريق تقنية المعلومات', src: 'ep-sg-ministry' },
        { en: 'Training for new staff reduced from seven days to two hours', ar: 'تقلّص تدريب الموظفين الجدد من سبعة أيام إلى ساعتين', src: 'ep-sg-ministry' }
      ],
      relevance: { en: 'A government organisation running mission systems, containers on Kubernetes and AI on one platform: the pattern of the visa services and AI data in this industry.', ar: 'جهة حكومية تشغّل أنظمة أساسية وحاويات على Kubernetes وذكاء اصطناعي على منصة واحدة، وهو نمط خدمات التأشيرات وبيانات الذكاء الاصطناعي في هذا القطاع.' },
      src: ['ep-sg-ministry'] },

    { id: 'justice-dept', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government justice department (unnamed in the story)', ar: 'وزارة عدل حكومية (لم يُذكر اسمها في القصة)' },
      title: { en: 'Fighting crime with a modern IT backbone', ar: 'مكافحة الجريمة ببنية تقنية حديثة' },
      products: ['flasharray-c', 'flasharray-x', 'flashblade-s', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashArray//C, FlashArray//X, FlashBlade, Evergreen//One and Pure1.', ar: 'مدرجة في دراسة الحالة: FlashArray//C وFlashArray//X وFlashBlade وEvergreen//One وPure1.' },
      challenge: { en: 'Aging spinning disk storage and growing, unpredictable workloads slowed investigations and prosecutions. Biometric background-check queries had to complete within a fixed time, and upgrades were expensive, lengthy and disruptive.', ar: 'أدى التخزين القديم بالأقراص الدوارة والأحمال المتزايدة وغير المتوقعة إلى إبطاء التحقيقات والملاحقات القضائية. وكان يجب إنجاز استعلامات التحقق من الخلفية بالقياسات الحيوية خلال وقت محدد، وكانت الترقيات مكلفة وطويلة ومُربكة.' },
      solution: { en: 'Investigative workloads run on FlashArray//X; FlashArray//C holds long-term justice data, video analytics and file shares. Storage is consumed through both owned arrays and an Evergreen//One subscription.', ar: 'تعمل أحمال التحقيق على FlashArray//X؛ ويحتفظ FlashArray//C ببيانات العدالة طويلة الأمد وتحليلات الفيديو ومشاركات الملفات. ويُستهلك التخزين عبر مصفوفات مملوكة واشتراك Evergreen//One معاً.' },
      results: [
        { en: '15% improvement in storage management productivity across more than 200 sites', ar: 'تحسن بنسبة 15% في إنتاجية إدارة التخزين عبر أكثر من 200 موقع', src: 'ep-fighting-crime' },
        { en: 'Sub-millisecond response times, and data restored in minutes', ar: 'زمن استجابة أقل من جزء من الألف من الثانية، واستعادة البيانات في دقائق', src: 'ep-fighting-crime' },
        { en: 'Purchasing times cut by months with subscription storage', ar: 'تقليص مدد الشراء بأشهر بفضل التخزين بالاشتراك', src: 'ep-fighting-crime' }
      ],
      relevance: { en: 'Time-bound biometric queries, surveillance video and investigation data at a national security organisation: close to the identity, surveillance and records use cases here.', ar: 'استعلامات بالقياسات الحيوية محددة بوقت، وفيديو مراقبة وبيانات تحقيق لدى جهة أمن وطني، وهي قريبة من حالات الهوية والمراقبة والسجلات هنا.' },
      src: ['ep-fighting-crime', 'ep-fighting-crime-pdf'] },

    { id: 'citizen-services', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government citizen-services agency (unnamed in the story)', ar: 'جهة حكومية لخدمات المواطنين (لم يُذكر اسمها في القصة)' },
      title: { en: 'Modernizing citizen services for a digital society', ar: 'تحديث خدمات المواطنين لمجتمع رقمي' },
      products: ['flasharray-x', 'flashblade-s', 'evergreen-forever', 'evergreen-one'],
      productsNote: { en: 'Listed in the case study as FlashArray//X, FlashBlade, Evergreen//Forever and Evergreen//One.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وFlashBlade وEvergreen//Forever وEvergreen//One.' },
      challenge: { en: 'A tangle of legacy systems had become unsustainable and expensive. After its website was down for three days, leaving citizens unable to use its services, the agency began a multi-year modernization.', ar: 'أصبحت مجموعة متشابكة من الأنظمة القديمة غير مستدامة ومكلفة. وبعد توقف موقعها الإلكتروني ثلاثة أيام وتعذّر وصول المواطنين إلى خدماتها، بدأت الجهة برنامج تحديث متعدد السنوات.' },
      solution: { en: 'FlashArray//X is the unified file and block platform for petabytes of citizens’ personal data and hundreds of consolidated applications; FlashBlade serves the analytics and AI pipelines.', ar: 'يمثل FlashArray//X المنصة الموحدة للملفات والكتل لبيتابايتات من البيانات الشخصية للمواطنين ومئات التطبيقات المدمجة؛ ويخدم FlashBlade مسارات التحليل والذكاء الاصطناعي.' },
      results: [
        { en: 'Reduced total cost of ownership and data center footprint', ar: 'خفض التكلفة الإجمالية للملكية ومساحة مركز البيانات', src: 'ep-citizen-services' },
        { en: 'Simplified management of petabytes of data', ar: 'تبسيط إدارة بيتابايتات من البيانات', src: 'ep-citizen-services' },
        { en: 'Stronger security for personal citizen data with advanced analytics', ar: 'تعزيز أمن البيانات الشخصية للمواطنين بالتحليلات المتقدمة', src: 'ep-citizen-services' }
      ],
      relevance: { en: 'Large volumes of sensitive personal data behind always-on public services, the profile of identity and visa data.', ar: 'كميات كبيرة من البيانات الشخصية الحساسة خلف خدمات عامة تعمل دون توقف، وهو ملف بيانات الهوية والتأشيرات.' },
      src: ['ep-citizen-services', 'ep-citizen-services-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Verification before travel', ar: 'التحقق قبل السفر' },
      text: { en: 'Digital Travel Credentials let travellers share passport data before they fly, so checks start early.', ar: 'تتيح بيانات اعتماد السفر الرقمية للمسافرين مشاركة بيانات الجواز قبل السفر، فيبدأ التحقق مبكراً.' },
      data: { en: 'More identity data processed before arrival, and more of it shared with partners.', ar: 'مزيد من بيانات الهوية تُعالج قبل الوصول، ويُشارك جزء أكبر منها مع الشركاء.' }, src: ['icao-dtc-2025', 'ec-dtc-2024'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Seamless corridors at scale', ar: 'ممرات سلسة على نطاق واسع' },
      text: { en: 'More travellers cross without stopping, with officers focused on exceptions.', ar: 'يعبر مزيد من المسافرين دون توقف، مع تركيز الضباط على الحالات الاستثنائية.' },
      data: { en: 'Identity data that answers at walking pace, at any hour, from any terminal.', ar: 'بيانات هوية تستجيب بسرعة خطوات المسافر، في أي ساعة ومن أي مبنى.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI-assisted risk assessment, under human control', ar: 'تقييم المخاطر بمساعدة الذكاء الاصطناعي، تحت إشراف بشري' },
      text: { en: 'Agencies use more AI to prioritise cases, with officers making the decisions.', ar: 'تستخدم الجهات الذكاء الاصطناعي بشكل أكبر لترتيب أولويات الحالات، مع بقاء القرار للضباط.' },
      data: { en: 'AI-ready data pipelines that stay on national infrastructure.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي تبقى على البنية التحتية الوطنية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Interoperable digital identities', ar: 'هويات رقمية قابلة للتشغيل البيني' },
      text: { en: 'Trusted digital credentials recognised across borders.', ar: 'بيانات اعتماد رقمية موثوقة ومعترف بها عبر الحدود.' },
      data: { en: 'Secure exchange between states, with each keeping control of its own data.', ar: 'تبادل آمن بين الدول، مع احتفاظ كل دولة بالتحكم في بياناتها.' } }
  ];

  return {
    id: 'immigration', reviewed: '2026-12-03',
    intro: {
      en: 'Border agencies verify identities, assess risk and record every crossing, around the clock. The applications and decisions are the agency’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تتحقق جهات إدارة الحدود من الهويات وتقيّم المخاطر وتسجّل كل عملية عبور على مدار الساعة. التطبيقات والقرارات ملك للجهة نفسها؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    storiesScope: 'adjacent', // no published Everpure implementation at a border agency was found
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
