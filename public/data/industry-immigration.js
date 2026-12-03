/* =====================================================================
   EVERPURE EXPERIENCE: IMMIGRATION & BORDER MANAGEMENT (reference industry)

   Content for the industry template (industry.js), reconciled on 3 December 2026 with the
   client-approved Everpure Industry Content Master v1 (CM): the overview, the four key
   challenges, the eight use cases (ids, titles, order and technology baseline), the
   architecture scenario (immigration-07, two-site continuity and recovery) and the three
   outlook horizons follow the CM. Supporting analysis comes from our own verified research.
   Every item declares its kind (see KINDS in data/industries.js).

   - Hero figures are published by third parties (IATA, the European Commission, Singapore's
     Immigration & Checkpoints Authority), each re-checked on its source page on 3 December 2026.
   - Stories: no published Everpure or Portworx implementation at a border or immigration
     agency was found. The three stories are published Everpure implementations at adjacent
     government organisations (a Singapore ministry, a justice department, a citizen-services
     agency), all scoped 'adjacent'. Results are quoted from Everpure's customer pages and
     case-study PDFs; products are named as the source names them (family ids where the source
     says only "FlashBlade"). The pages show no publication date, so dates are null.
   - Technologies beyond the CM baseline are flagged `add: true` and shown for technical review.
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
      url: 'https://www.iata.org/en/publications/manuals/global-passenger-survey/', date: '2026', checked: '2026-12-03'
    },
    'ec-ees-2026': {
      title: 'Entry/Exit System (EES)',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en', date: '2026-04-10', checked: '2026-12-03'
    },
    'ica-ncc-2026': {
      title: 'Advancing the Next Chapter of the New Clearance Concept (NCC)',
      publisher: { en: 'Immigration & Checkpoints Authority (ICA), Singapore', ar: 'هيئة الهجرة ونقاط التفتيش (ICA)، سنغافورة' },
      url: 'https://www.ica.gov.sg/about-ica/news-and-publications/media-room/advancing-the-next-chapter-of-the-new-clearance-concept-(ncc)', date: '2026-05-08', checked: '2026-12-03'
    },
    'icao-dtc-2025': {
      title: 'Guidance document: Digital Travel Credentials (state implementation guide)',
      publisher: { en: 'International Civil Aviation Organization (ICAO)', ar: 'منظمة الطيران المدني الدولي (الإيكاو)' },
      url: 'https://www.icao.int/sites/default/files/TRIP/Publications/GM-ICAOTRIPGuide_DTC_p1.pdf', date: '2025-09', checked: '2026-12-02'
    },
    'ec-dtc-2024': {
      title: 'Commission proposes to digitalise passports and ID cards for easier and safer travel in the Schengen area',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/news/commission-proposes-digitalise-passports-and-id-cards-easier-and-safer-travel-schengen-area-2024-10-08_en', date: '2024-10-08', checked: '2026-12-03'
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

  /* ------------------------------------------------------------------ hero: third-party industry context (re-checked 3 December 2026) */
  const STATS = [
    { id: 'iata-bio', viz: 'ring', value: 58, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of air passengers surveyed worldwide used biometric identification on their airport journey in the past 12 months', ar: 'من المسافرين جواً المشاركين في الاستطلاع حول العالم استخدموا التحقق بالقياسات الحيوية خلال رحلتهم في المطار في الأشهر الاثني عشر الماضية' },
      src: ['iata-gps-2026'] },
    { id: 'eu-ees', viz: 'dots', value: 29, kind: 'context',
      label: { en: 'European countries register non-EU short-stay travellers digitally, with fingerprints and facial images, in the Entry/Exit System', ar: 'دولة أوروبية تسجّل رقمياً المسافرين من خارج الاتحاد للإقامات القصيرة، ببصماتهم وصور وجوههم، في نظام الدخول والخروج' },
      src: ['ec-ees-2026'] },
    { id: 'sg-ppl', viz: 'count', value: 127, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'travellers cleared Singapore immigration without producing a passport in 2025', ar: 'مسافر أنجزوا إجراءات الهجرة في سنغافورة دون إبراز جواز السفر في 2025' },
      src: ['ica-ncc-2026'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the Content Master's four challenges, in order: the visible framework */
    key: [
      { icon: 'clock', title: { en: 'Continuous border service availability', ar: 'استمرارية إتاحة خدمات الحدود' },
        text: { en: 'Gates, counters and online services run around the clock, and when systems stop, crossings slow or stop. Maintenance, upgrades and incidents have to be planned around live operations.', ar: 'تعمل البوابات والكاونترات والخدمات الرقمية على مدار الساعة، وأي توقف للأنظمة يبطئ العبور أو يوقفه. لذا يجب التخطيط للصيانة والترقيات والحوادث بما لا يعطّل العمليات الجارية.' } },
      { icon: 'face', title: { en: 'Growing biometric and document repositories', ar: 'تنامي مستودعات القياسات الحيوية والوثائق' },
        text: { en: 'Face images, fingerprints and document scans grow with every enrolment and crossing, and must stay retrievable for years. Systems such as the EU Entry/Exit System now record biometrics for each short-stay visitor.', ar: 'تتنامى صور الوجوه والبصمات والوثائق الممسوحة مع كل تسجيل وكل عبور، ويجب أن تبقى قابلة للاسترجاع لسنوات. وباتت أنظمة مثل نظام الدخول والخروج الأوروبي تسجّل القياسات الحيوية لكل زائر لإقامة قصيرة.' } },
      { icon: 'shield', title: { en: 'Sensitive data governance and residency', ar: 'حوكمة البيانات الحساسة وتوطينها' },
        text: { en: 'Biometric and identity data is among the most sensitive a state holds. National regulation decides where it is stored, who may access it and how long it is kept.', ar: 'بيانات الهوية والقياسات الحيوية من أكثر ما تحتفظ به الدولة حساسية. وتحدد التشريعات الوطنية مكان تخزينها ومن يحق له الوصول إليها ومدة الاحتفاظ بها.' } },
      { icon: 'pulse', title: { en: 'Peak passenger volumes and recovery readiness', ar: 'ذروة أعداد المسافرين والجاهزية للتعافي' },
        text: { en: 'Holiday peaks test capacity, while ransomware and site failures test recovery plans. Recovery copies and procedures need to be in place, and rehearsed, before they are needed.', ar: 'تختبر مواسم الذروة السعة، وتختبر برامج الفدية وأعطال المواقع خطط التعافي. لذا يجب أن تكون نسخ التعافي وإجراءاته جاهزة ومُجرَّبة قبل الحاجة إليها.' } }
    ],
    priorities: [
      { icon: 'gate', title: { en: 'Faster, contactless clearance', ar: 'عبور أسرع ودون تلامس' },
        text: { en: 'Clear most travellers through automated lanes, so officers can focus on the cases that need judgement.', ar: 'إنجاز عبور معظم المسافرين عبر المسارات الآلية، ليتفرغ الضباط للحالات التي تتطلب تقديراً.' } },
      { icon: 'analytics', title: { en: 'Planning for passenger demand', ar: 'التخطيط لحجم الطلب من المسافرين' },
        text: { en: 'Forecast passenger flows and plan staffing and lanes ahead of peaks, using authorised analytics.', ar: 'استشراف حركة المسافرين وتخطيط الكوادر والمسارات قبل مواسم الذروة، عبر تحليلات مُصرَّح بها.' } },
      { icon: 'passport', title: { en: 'Digital visa and residency services', ar: 'خدمات رقمية للتأشيرات والإقامة' },
        text: { en: 'Move applications, renewals and permits online, with services that change as policy changes.', ar: 'نقل الطلبات والتجديدات والتصاريح إلى القنوات الرقمية، بخدمات تتغير مع تغير السياسات.' } },
      { icon: 'shield', title: { en: 'Trust in how personal data is protected', ar: 'الثقة في حماية البيانات الشخصية' },
        text: { en: 'Travellers and residents expect their identity data to be held securely, under national rules.', ar: 'يتوقع المسافرون والمقيمون أن تُحفظ بيانات هوياتهم بأمان ووفق الأنظمة الوطنية.' } },
      { icon: 'network', title: { en: 'Working with partners', ar: 'العمل مع الشركاء' },
        text: { en: 'Exchange data with airlines, airports, other agencies and international systems.', ar: 'تبادل البيانات مع شركات الطيران والمطارات والجهات الأخرى والأنظمة الدولية.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Little tolerance for disruption', ar: 'هامش ضيق لأي انقطاع' },
        text: { en: 'Gates and counters work around the clock; maintenance and hardware refreshes have to fit around live operations.', ar: 'تعمل البوابات والكاونترات على مدار الساعة، ويجب أن تتم الصيانة وتحديث الأجهزة دون المساس بالعمليات الجارية.' } },
      { icon: 'pulse', title: { en: 'Predictable response at peak', ar: 'استجابة ثابتة في أوقات الذروة' },
        text: { en: 'An identity check has to finish while the traveller stands at the gate, on the busiest holiday morning as on a quiet night.', ar: 'يجب أن ينتهي التحقق من الهوية والمسافر واقف أمام البوابة، في أكثر صباحات العطلات ازدحاماً كما في ليلة هادئة.' } },
      { icon: 'stack', title: { en: 'Fast-growing unstructured data', ar: 'نمو سريع للبيانات غير المهيكلة' },
        text: { en: 'Face images, document scans and historical records grow every year and must stay retrievable for years.', ar: 'صور الوجوه والوثائق الممسوحة والسجلات التاريخية تنمو كل عام، ويجب أن تبقى قابلة للاسترجاع لسنوات.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Border systems are critical national infrastructure, and a target. Recovery depends on protected copies that are kept apart from production and tested.', ar: 'أنظمة الحدود بنية تحتية وطنية حيوية وهدف للهجمات. ويعتمد التعافي على نسخ محمية منفصلة عن بيئة الإنتاج ومُختبَرة.' } },
      { icon: 'sites', title: { en: 'Site failure and recovery', ar: 'تعطل المواقع والتعافي منه' },
        text: { en: 'Recovering at a second site needs replicated data, plus secondary compute, networking and a rehearsed plan.', ar: 'يتطلب التعافي في موقع ثانٍ بيانات منسوخة، إلى جانب حوسبة وشبكات احتياطية وخطة مُجرَّبة.' } },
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
        { icon: 'doc', label: { en: 'Document scans and images', ar: 'الوثائق الممسوحة والصور' }, v: [2, 3, 3, 3] },
        { icon: 'list', label: { en: 'Crossing records', ar: 'سجلات العبور' }, v: [3, 2, 3, 3] },
        { icon: 'passport', label: { en: 'Visa and residency case data', ar: 'بيانات طلبات التأشيرات والإقامة' }, v: [2, 2, 3, 3] },
        { icon: 'aispark', label: { en: 'Analytics and AI data', ar: 'بيانات التحليل والذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the Content Master's eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'immigration-01', kind: 'proposed', icon: 'gate', products: ['flasharray', 'activecluster', 'evergreen'],
      title: { en: 'Smart Gates & Automated Border Control', ar: 'البوابات الذكية والتحكم الآلي في الحدود' },
      summary: { en: 'Responsive transactions behind every automated gate, with improved storage availability.', ar: 'معاملات سريعة الاستجابة خلف كل بوابة آلية، مع إتاحة أعلى لطبقة التخزين.' },
      challenge: { en: 'Keep passenger processing available during peaks. Automated gates match each traveller against enrolled records while the traveller waits, at every terminal and every hour, so a slow or unavailable database quickly turns into queues.', ar: 'الحفاظ على استمرارية معالجة المسافرين في أوقات الذروة. فالبوابات الآلية تطابق كل مسافر مع السجلات المسجلة وهو ينتظر، في كل مبنى وفي كل ساعة، وأي بطء أو انقطاع في قاعدة البيانات يتحول سريعاً إلى طوابير.' },
      requirements: [
        { en: 'Low-latency operational databases for identity matching and crossing records', ar: 'قواعد بيانات تشغيلية منخفضة زمن الاستجابة لمطابقة الهوية وسجلات العبور' },
        { en: 'Redundant application and network paths', ar: 'مسارات احتياطية للتطبيقات والشبكات' },
        { en: 'Upgrades and expansion planned without taking gates offline', ar: 'ترقيات وتوسعات مخططة دون إيقاف البوابات' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Hosts the identity and crossing databases on all-flash block storage; the FlashArray model is chosen by sizing.', ar: 'يستضيف قواعد بيانات الهوية والعبور على تخزين كتل بالفلاش بالكامل، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'activecluster', how: { en: 'Replicates the gate databases synchronously between two sites for storage-layer availability; application continuity also depends on compute and network design.', ar: 'ينسخ قواعد بيانات البوابات بشكل متزامن بين موقعين لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات أيضاً على تصميم الحوسبة والشبكة.' } },
        { p: 'evergreen', how: { en: 'Keeps the arrays current through planned, non-disruptive upgrades, under the chosen contract terms.', ar: 'يُبقي المصفوفات محدّثة عبر ترقيات مخططة دون انقطاع، وفق شروط العقد المختار.' } }
      ],
      value: [
        { en: 'A predictable response from the data behind the agency’s matching software, at peak as at night', ar: 'استجابة ثابتة من البيانات التي يعتمد عليها برنامج المطابقة لدى الجهة، في الذروة كما في الليل' },
        { en: 'Improved storage availability through maintenance, upgrades and a site outage', ar: 'إتاحة أعلى للتخزين أثناء الصيانة والترقيات وتعطل أحد المواقع' }
      ] },

    { id: 'immigration-02', kind: 'proposed', icon: 'face', products: ['flasharray', 'flashblade-s', 'flashblade-e'],
      title: { en: 'National Biometric Data Infrastructure', ar: 'البنية الوطنية لبيانات القياسات الحيوية' },
      summary: { en: 'Scalable repositories and responsive retrieval for national identity data.', ar: 'مستودعات قابلة للتوسع واسترجاع سريع الاستجابة لبيانات الهوية الوطنية.' },
      challenge: { en: 'Store growing image, fingerprint and identity datasets. Every enrolment, renewal and crossing adds face images and fingerprints, and new systems such as the EU Entry/Exit System register biometrics for each visitor. The repository has to grow for years, stay searchable and follow national retention and access rules.', ar: 'تخزين مجموعات متنامية من الصور والبصمات وبيانات الهوية. فكل تسجيل وتجديد وعبور يضيف صوراً للوجه وبصمات، وتسجّل أنظمة جديدة مثل نظام الدخول والخروج الأوروبي القياسات الحيوية لكل زائر. ويجب أن ينمو المستودع لسنوات، وأن يبقى قابلاً للبحث، وأن يلتزم بقواعد الاحتفاظ والوصول الوطنية.' },
      requirements: [
        { en: 'Indexed identity databases', ar: 'قواعد بيانات هوية مفهرسة' },
        { en: 'High-throughput file and object repositories for images and templates', ar: 'مستودعات ملفات وكائنات عالية الإنتاجية للصور والقوالب الحيوية' },
        { en: 'Retention policies set by the agency', ar: 'سياسات احتفاظ تحددها الجهة' },
        { en: 'Access governed by the agency’s own applications and roles', ar: 'وصول تحكمه تطبيقات الجهة وأدوارها' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Runs the indexed identity databases that link each record to its images; the model is chosen by sizing.', ar: 'يشغّل قواعد بيانات الهوية المفهرسة التي تربط كل سجل بصوره، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade-s', how: { en: 'Holds the active image and template repository, where matching and enrolment need high throughput.', ar: 'يحتفظ بمستودع الصور والقوالب النشط، حيث تتطلب المطابقة والتسجيل إنتاجية عالية.' } },
        { p: 'flashblade-e', how: { en: 'Holds older images and records for their retention period on capacity-oriented flash.', ar: 'يحتفظ بالصور والسجلات الأقدم طوال مدة الاحتفاظ على فلاش موجّه للسعة.' } }
      ],
      value: [
        { en: 'Repositories that scale with enrolment, without redesign', ar: 'مستودعات تتوسع مع التسجيل دون إعادة تصميم' },
        { en: 'Responsive retrieval for matching, investigations and appeals', ar: 'استرجاع سريع للمطابقة والتحقيقات والتظلمات' }
      ] },

    { id: 'immigration-03', kind: 'proposed', icon: 'analytics', products: ['flashblade-s', 'flashblade-exa', 'airi', 'portworx'],
      title: { en: 'Passenger Analytics & AI Infrastructure', ar: 'تحليلات المسافرين وبنية الذكاء الاصطناعي' },
      summary: { en: 'Scalable analytical pipelines for authorised forecasting and planning.', ar: 'مسارات تحليل قابلة للتوسع للاستشراف والتخطيط المُصرَّح بهما.' },
      challenge: { en: 'Support passenger forecasting, resource planning and authorised analytics. Agencies plan lanes, staffing and services from historical and scheduled passenger data. The analytics and AI applications are the agency’s own, and any decision about a traveller stays with authorised officers.', ar: 'دعم استشراف حركة المسافرين وتخطيط الموارد والتحليلات المُصرَّح بها. إذ تخطط الجهات للمسارات والكوادر والخدمات بالاستناد إلى بيانات المسافرين التاريخية والمجدولة. وتطبيقات التحليل والذكاء الاصطناعي ملك للجهة، ويبقى أي قرار يخص المسافر بيد الضباط المخوّلين.' },
      requirements: [
        { en: 'Parallel data access for many analytics jobs at once', ar: 'وصول متوازٍ إلى البيانات لعدد كبير من مهام التحليل في آن واحد' },
        { en: 'GPU compute integration', ar: 'تكامل مع حوسبة GPU' },
        { en: 'Persistent storage for AI workloads on Kubernetes', ar: 'تخزين دائم لأحمال الذكاء الاصطناعي على Kubernetes' },
        { en: 'Data access limited to approved datasets and roles', ar: 'وصول مقصور على مجموعات بيانات وأدوار معتمدة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the analytics data on unified file and object storage shared by the agency’s analytics tools.', ar: 'يحتفظ ببيانات التحليل على تخزين موحد للملفات والكائنات تتشاركه أدوات التحليل لدى الجهة.' } },
        { p: 'flashblade-exa', how: { en: 'Only for extreme-scale AI programmes; not the default for ordinary analytics.', ar: 'للبرامج واسعة النطاق جداً فقط، وليس الخيار الافتراضي للتحليلات المعتادة.' } },
        { p: 'airi', how: { en: 'An integrated option combining supported GPU compute with Everpure storage, configured per project.', ar: 'خيار متكامل يجمع حوسبة GPU مدعومة مع تخزين Everpure، ويُهيّأ لكل مشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent data services for the analytics and machine learning platforms on Kubernetes.', ar: 'يوفر خدمات بيانات دائمة لمنصات التحليل وتعلم الآلة على Kubernetes.' } }
      ],
      value: [
        { en: 'Analytical pipelines that scale with data and users', ar: 'مسارات تحليل تتوسع مع البيانات والمستخدمين' },
        { en: 'Fewer copies of data between separate analytics silos', ar: 'نسخ أقل من البيانات بين جزر التحليل المنفصلة' }
      ],
      note: { en: 'The analytics, models and decisions are the agency’s; Everpure provides the data infrastructure.', ar: 'التحليلات والنماذج والقرارات تعود إلى الجهة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'immigration-04', kind: 'proposed', icon: 'passport', products: ['flasharray', 'portworx-enterprise', 'portworx-backup'],
      title: { en: 'Digital Immigration Services', ar: 'خدمات الهجرة الرقمية' },
      summary: { en: 'Simpler application modernisation, with recoverable data for visa and residency services.', ar: 'تحديث أبسط للتطبيقات، مع بيانات قابلة للاستعادة لخدمات التأشيرات والإقامة.' },
      challenge: { en: 'Modernise visa and residency applications without disrupting users. New services are built as containerised microservices that must scale with demand and change with policy, while still holding application forms, documents and case data.', ar: 'تحديث تطبيقات التأشيرات والإقامة دون إرباك المستخدمين. فالخدمات الجديدة تُبنى كخدمات مصغّرة في حاويات يجب أن تتوسع مع الطلب وتتغير مع السياسات، وتظل تحتفظ بالطلبات والوثائق وبيانات الملفات.' },
      requirements: [
        { en: 'Database storage for case and application data', ar: 'تخزين لقواعد بيانات الملفات والطلبات' },
        { en: 'Kubernetes persistent volumes', ar: 'وحدات تخزين دائمة على Kubernetes' },
        { en: 'Application-consistent backup', ar: 'نسخ احتياطي متسق على مستوى التطبيق' },
        { en: 'Self-service storage for development teams', ar: 'تخزين بالخدمة الذاتية لفرق التطوير' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Provides the all-flash storage for the case databases and under the Kubernetes clusters; the model is chosen by sizing.', ar: 'يوفر تخزين الفلاش بالكامل لقواعد بيانات الملفات وتحت مجموعات Kubernetes، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx-enterprise', how: { en: 'Provides persistent volumes and data services for the containerised services.', ar: 'يوفر وحدات التخزين الدائمة وخدمات البيانات للخدمات المعبأة في حاويات.' } },
        { p: 'portworx-backup', how: { en: 'Backs up and restores Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } }
      ],
      value: [
        { en: 'Development teams release services without waiting for storage requests', ar: 'تطلق فرق التطوير الخدمات دون انتظار طلبات التخزين' },
        { en: 'Containerised services can be restored with their data, not only their code', ar: 'يمكن استعادة الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'immigration-05', kind: 'proposed', icon: 'aispark', products: ['flasharray', 'flashblade', 'portworx', 'airi', 'fusion'],
      title: { en: 'Sovereign AI & Private Cloud', ar: 'الذكاء الاصطناعي السيادي والسحابة الخاصة' },
      summary: { en: 'Infrastructure for locally governed AI, on national infrastructure.', ar: 'بنية تحتية لذكاء اصطناعي محكوم محلياً، على بنية وطنية.' },
      challenge: { en: 'Host AI services while retaining control over sensitive data. Agencies and their partners train and evaluate models, for example for document checks or matching quality, on data that has to stay on national infrastructure under the agency’s own controls.', ar: 'استضافة خدمات الذكاء الاصطناعي مع الاحتفاظ بالسيطرة على البيانات الحساسة. إذ تدرّب الجهات وشركاؤها النماذج وتقيّمها، مثل نماذج فحص الوثائق أو جودة المطابقة، على بيانات يجب أن تبقى على بنية وطنية وتحت ضوابط الجهة.' },
      requirements: [
        { en: 'Locally deployed compute and storage', ar: 'حوسبة وتخزين منشوران محلياً' },
        { en: 'Access controls', ar: 'ضوابط للوصول' },
        { en: 'Approved data pipelines', ar: 'مسارات بيانات معتمدة' },
        { en: 'Controlled, versioned copies of training data', ar: 'نسخ مضبوطة ومرقّمة من بيانات التدريب' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Provides space-efficient copies of production databases for model testing, and storage for private cloud services.', ar: 'يوفر نسخاً موفرة للمساحة من قواعد البيانات التشغيلية لاختبار النماذج، وتخزيناً لخدمات السحابة الخاصة.' } },
        { p: 'flashblade', how: { en: 'Feeds training and evaluation data to the GPU servers; the model is chosen by sizing.', ar: 'يغذي خوادم GPU ببيانات التدريب والتقييم، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the machine learning platform on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمنصة تعلم الآلة على Kubernetes.' } },
        { p: 'airi', how: { en: 'An integrated AI infrastructure option, with supported compute selected for the project.', ar: 'خيار متكامل لبنية الذكاء الاصطناعي، مع حوسبة مدعومة تُختار للمشروع.' } },
        { p: 'fusion', how: { en: 'Applies storage policies consistently across the private cloud fleet.', ar: 'يطبق سياسات التخزين بشكل موحد عبر أسطول السحابة الخاصة.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Discover and classify sensitive data in supported sources.', ar: 'اكتشاف البيانات الحساسة وتصنيفها في المصادر المدعومة.' } }
      ],
      value: [
        { en: 'Models trained where the data is, without moving it to a public cloud', ar: 'تُدرَّب النماذج حيث توجد البيانات، دون نقلها إلى سحابة عامة' },
        { en: 'Infrastructure the agency governs under its own policies', ar: 'بنية تحتية تحكمها الجهة وفق سياساتها' }
      ],
      note: { en: 'The models and their use are the agency’s; Everpure provides the data infrastructure.', ar: 'النماذج واستخدامها تعود إلى الجهة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'immigration-06', kind: 'proposed', icon: 'shield', products: ['safemode', 'flashblade', 'portworx-backup'],
      title: { en: 'Cyber Resilience & Ransomware Recovery', ar: 'المرونة السيبرانية والتعافي من برامج الفدية' },
      summary: { en: 'More robust recovery readiness for critical immigration records.', ar: 'جاهزية أقوى للتعافي لسجلات الهجرة الحيوية.' },
      challenge: { en: 'Protect critical immigration records from destructive incidents. If ransomware reaches border systems, the agency has to restore services from copies it can trust, and know in advance that restoration works.', ar: 'حماية سجلات الهجرة الحيوية من الحوادث المدمّرة. فإذا وصلت برامج الفدية إلى أنظمة الحدود، يجب أن تستعيد الجهة خدماتها من نسخ يمكنها الوثوق بها، وأن تتأكد مسبقاً من نجاح الاستعادة.' },
      requirements: [
        { en: 'Protected snapshots', ar: 'لقطات محمية' },
        { en: 'Separated recovery copies', ar: 'نسخ تعافٍ منفصلة' },
        { en: 'Tested restoration', ar: 'استعادة مُختبَرة' },
        { en: 'The same protection for containerised services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Keeps protected snapshots that, as configured, resist deletion and alteration; used alongside independent backups.', ar: 'يحتفظ بلقطات محمية تقاوم الحذف والتعديل وفق تكوينها، وتُستخدم إلى جانب نسخ احتياطية مستقلة.' } },
        { p: 'flashblade', how: { en: 'Holds separate backup copies on scale-out storage, for restoring at scale.', ar: 'يحتفظ بنسخ احتياطية منفصلة على تخزين قابل للتوسع، للاستعادة على نطاق واسع.' } },
        { p: 'portworx-backup', how: { en: 'Backs up and restores Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Orchestrated cyber recovery where VMware and FlashArray prerequisites are met.', ar: 'تعافٍ سيبراني منسّق حيث تتوفر المتطلبات المسبقة لـ VMware وFlashArray.' } }
      ],
      value: [
        { en: 'Recovery copies the agency controls, under its own retention rules', ar: 'نسخ تعافٍ تتحكم بها الجهة وفق قواعد الاحتفاظ الخاصة بها' },
        { en: 'Restoration rehearsed before an incident, not during one', ar: 'استعادة تُجرَّب قبل وقوع الحادث، لا أثناءه' }
      ] },

    { id: 'immigration-07', kind: 'proposed', icon: 'sites', products: ['activecluster', 'activedr', 'portworx-dr'],
      title: { en: 'National Business Continuity & Disaster Recovery', ar: 'استمرارية الأعمال الوطنية والتعافي من الكوارث' },
      summary: { en: 'Improved service recoverability and reduced disruption after a site failure.', ar: 'قدرة أعلى على استعادة الخدمات وتقليل الانقطاع بعد تعطل أحد المواقع.' },
      challenge: { en: 'Restore border services after a site failure. Gates, visa services and identity systems depend on one another, so recovery is a planned sequence: replicated data, secondary compute and networks, the applications brought up in order, and checks before travellers are routed back.', ar: 'استعادة خدمات الحدود بعد تعطل أحد المواقع. فالبوابات وخدمات التأشيرات وأنظمة الهوية مترابطة، لذا يكون التعافي تسلسلاً مخططاً: بيانات منسوخة، وحوسبة وشبكات احتياطية، وتشغيل التطبيقات بالترتيب، ثم فحوص قبل إعادة توجيه المسافرين.' },
      requirements: [
        { en: 'Paired arrays or remote replication', ar: 'مصفوفات مقترنة أو نسخ متماثل عن بُعد' },
        { en: 'Secondary compute and networking', ar: 'حوسبة وشبكات احتياطية' },
        { en: 'An application recovery plan, rehearsed regularly', ar: 'خطة لاستعادة التطبيقات تُجرَّب بانتظام' }
      ],
      fit: [
        { p: 'activecluster', how: { en: 'Synchronous replication between two nearby FlashArray sites, for workloads that need both sites current.', ar: 'نسخ متزامن بين موقعين متقاربين من FlashArray، للأحمال التي تتطلب تحديث الموقعين معاً.' } },
        { p: 'activedr', how: { en: 'Continuous asynchronous replication to a distant recovery site; recovery points depend on the deployment.', ar: 'نسخ غير متزامن مستمر إلى موقع تعافٍ بعيد، وتعتمد نقاط التعافي على طريقة النشر.' } },
        { p: 'portworx-dr', how: { en: 'Configured recovery of eligible Kubernetes workloads across clusters, subject to mode and prerequisites.', ar: 'تعافٍ مُهيّأ لأحمال Kubernetes المؤهلة عبر المجموعات، وفق النمط والمتطلبات المسبقة.' } },
        { p: 'flasharray', add: true, how: { en: 'ActiveCluster and ActiveDR are FlashArray replication features, so both sites need FlashArray arrays sized for the recovered workload.', ar: 'ActiveCluster وActiveDR من ميزات النسخ في FlashArray، لذا يحتاج الموقعان إلى مصفوفات FlashArray مُحجَّمة للأحمال المستعادة.' } }
      ],
      value: [
        { en: 'Improved service recoverability after a site failure', ar: 'قدرة أعلى على استعادة الخدمات بعد تعطل أحد المواقع' },
        { en: 'Reduced disruption, with recovery steps the agency has rehearsed', ar: 'انقطاع أقل، بخطوات تعافٍ سبق أن جرّبتها الجهة' }
      ] },

    { id: 'immigration-08', kind: 'proposed', icon: 'doc', products: ['flashblade-e', 'flashblade-s'],
      title: { en: 'Digital Document & Records Management', ar: 'الإدارة الرقمية للوثائق والسجلات' },
      summary: { en: 'Scalable retention and responsive access to scanned documents and records.', ar: 'احتفاظ قابل للتوسع ووصول سريع إلى الوثائق الممسوحة والسجلات.' },
      challenge: { en: 'Retain historical records and scanned documents at scale. Every application and crossing adds scans and photographs that must be kept for years and retrieved quickly when a case is reviewed or appealed.', ar: 'الاحتفاظ بالسجلات التاريخية والوثائق الممسوحة على نطاق واسع. فكل طلب وكل عبور يضيف وثائق ممسوحة وصوراً يجب الاحتفاظ بها لسنوات واسترجاعها بسرعة عند مراجعة أي ملف أو التظلم منه.' },
      requirements: [
        { en: 'Capacity-oriented file and object storage', ar: 'تخزين ملفات وكائنات موجّه للسعة' },
        { en: 'Retention and retrieval policies', ar: 'سياسات للاحتفاظ والاسترجاع' },
        { en: 'Fast retrieval for case reviews and appeals', ar: 'استرجاع سريع لمراجعة الملفات والتظلمات' }
      ],
      fit: [
        { p: 'flashblade-e', how: { en: 'Stores document and image archives at scale on capacity-oriented flash.', ar: 'يخزّن أرشيف الوثائق والصور على نطاق واسع بفلاش موجّه للسعة.' } },
        { p: 'flashblade-s', how: { en: 'Serves the active records that case workers open most often.', ar: 'يخدم السجلات النشطة التي يفتحها موظفو الملفات أكثر من غيرها.' } },
        { p: 'safemode', add: true, how: { en: 'Records held for years are a ransomware target; protected snapshots of the archive add a recovery point alongside independent backups.', ar: 'السجلات المحفوظة لسنوات هدف لبرامج الفدية، وتضيف اللقطات المحمية للأرشيف نقطة استعادة إلى جانب النسخ الاحتياطية المستقلة.' } }
      ],
      extensions: [
        { p: 'data-stream', how: { en: 'Prepare approved unstructured documents for search and AI consumption.', ar: 'تجهيز الوثائق غير المهيكلة المعتمدة للبحث والاستخدام في الذكاء الاصطناعي.' } }
      ],
      value: [
        { en: 'Archives stay online rather than on slow, separate tiers', ar: 'يبقى الأرشيف متاحاً بدلاً من طبقات تخزين بطيئة ومنفصلة' },
        { en: 'Responsive document access for case workers', ar: 'وصول سريع إلى الوثائق لموظفي الملفات' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (CM immigration-07)
     Two sites side by side: the primary site (left column, with its protected copies below) and the
     recovery site (right column). Border services sit top left, the authorised operator top right, so
     the flows read as a loop: down the primary side, across by replication, up the recovery side, and
     back to the services only after validation. Coordinates in a 1000 × 560 box, mirrored in Arabic. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'immigration-07',
    title: { en: 'National Business Continuity & Disaster Recovery', ar: 'استمرارية الأعمال الوطنية والتعافي من الكوارث' },
    scenario: { en: 'The primary data centre behind gates, visa and identity services becomes unavailable. Follow how protected copies and replication prepare the recovery site, and how an authorised operator validates services before traffic returns.', ar: 'يتعذر الوصول إلى مركز البيانات الرئيسي الذي تعمل عليه البوابات وخدمات التأشيرات والهوية. تابع كيف تُهيّئ النسخ المحمية والنسخ المتماثل موقع التعافي، وكيف يتحقق مشغّل مخوّل من الخدمات قبل إعادة توجيه الحركة.' },
    zones: [
      { label: { en: 'Border services', ar: 'خدمات الحدود' }, tone: 'plain', x: 50, y: 12, w: 330, h: 156 },
      { label: { en: 'Authorised operations', ar: 'العمليات المخوّلة' }, tone: 'human', x: 620, y: 12, w: 330, h: 156 },
      { label: { en: 'Primary site', ar: 'الموقع الرئيسي' }, tone: 'site', x: 50, y: 192, w: 330, h: 150 },
      { label: { en: 'Protected copies', ar: 'النسخ المحمية' }, tone: 'protect', x: 50, y: 366, w: 330, h: 166 },
      { label: { en: 'Recovery site', ar: 'موقع التعافي' }, tone: 'site', x: 620, y: 192, w: 330, h: 340 }
    ],
    nodes: [
      { id: 'apps', kind: 'app', icon: 'gate', x: 215, y: 100,
        name: { en: 'Border applications', ar: 'تطبيقات الحدود' }, sub: { en: 'Gates, visa, identity', ar: 'البوابات والتأشيرات والهوية' },
        role: { en: 'Smart gates, visa and identity services: the agency’s own applications, which read and write the border data.', ar: 'البوابات الذكية وخدمات التأشيرات والهوية: تطبيقات الجهة نفسها، التي تقرأ بيانات الحدود وتكتبها.' },
        holds: { en: 'Crossing transactions, applications, identity lookups', ar: 'معاملات العبور والطلبات واستعلامات الهوية' } },
      { id: 'primary', kind: 'everpure', icon: 'stack', x: 215, y: 275, products: ['flasharray'],
        name: { en: 'Primary site', ar: 'الموقع الرئيسي' }, sub: { en: 'Compute and FlashArray', ar: 'الحوسبة وFlashArray' },
        role: { en: 'The agency’s application compute with FlashArray storage, serving the border applications in normal operations.', ar: 'حوسبة التطبيقات لدى الجهة مع تخزين FlashArray، تخدم تطبيقات الحدود في الأحوال الاعتيادية.' },
        holds: { en: 'Production databases and service data', ar: 'قواعد البيانات التشغيلية وبيانات الخدمات' } },
      { id: 'protect', kind: 'protect', icon: 'shield', x: 215, y: 450, products: ['safemode'],
        name: { en: 'Protected copies', ar: 'النسخ المحمية' }, sub: { en: 'SafeMode and backup', ar: 'SafeMode والنسخ الاحتياطي' },
        role: { en: 'SafeMode snapshots on the array, plus a separate backup, taken on a schedule the agency sets.', ar: 'لقطات SafeMode على المصفوفة، إضافة إلى نسخ احتياطي منفصل، وفق جدول تحدده الجهة.' },
        holds: { en: 'Point-in-time recovery copies', ar: 'نسخ تعافٍ لحظية' } },
      { id: 'dr', kind: 'everpure', icon: 'sites', x: 785, y: 450, products: ['flasharray', 'activecluster', 'activedr'],
        name: { en: 'Recovery site', ar: 'موقع التعافي' }, sub: { en: 'Secondary storage and compute', ar: 'تخزين وحوسبة احتياطيان' },
        role: { en: 'Secondary FlashArray storage receiving the configured replication (ActiveCluster or ActiveDR, chosen per workload), with secondary compute provided by the agency.', ar: 'تخزين FlashArray احتياطي يستقبل النسخ المتماثل المُهيّأ (ActiveCluster أو ActiveDR بحسب كل حمل)، مع حوسبة احتياطية توفرها الجهة.' },
        holds: { en: 'Replicas of the production data', ar: 'نسخ متماثلة من بيانات الإنتاج' } },
      { id: 'px', kind: 'portworx', icon: 'cube', x: 785, y: 275, products: ['portworx-dr'],
        name: { en: 'Recovery orchestration', ar: 'تنسيق التعافي' }, sub: { en: 'Portworx DR and runbooks', ar: 'Portworx DR وأدلة التشغيل' },
        role: { en: 'Portworx Disaster Recovery for eligible Kubernetes workloads; separate tools and runbooks bring up the other applications.', ar: 'Portworx Disaster Recovery لأحمال Kubernetes المؤهلة، بينما تُشغَّل التطبيقات الأخرى بأدوات وأدلة تشغيل منفصلة.' },
        holds: { en: 'Recovered volumes and application state', ar: 'وحدات التخزين المستعادة وحالة التطبيقات' } },
      { id: 'validate', kind: 'human', icon: 'user', x: 785, y: 100,
        name: { en: 'Service validation', ar: 'التحقق من الخدمات' }, sub: { en: 'Authorised operator', ar: 'مشغّل مخوّل' },
        role: { en: 'An authorised operator confirms application consistency, data readiness, network access and service health, then decides when traffic returns.', ar: 'يتأكد مشغّل مخوّل من اتساق التطبيقات وجاهزية البيانات والوصول الشبكي وسلامة الخدمات، ثم يقرر موعد إعادة الحركة.' },
        holds: { en: 'Validation checklist and results', ar: 'قائمة التحقق ونتائجها' } }
    ],
    edges: [
      { id: 'e1', from: 'apps', to: 'primary', label: { en: 'Transactional data', ar: 'بيانات المعاملات' } },
      { id: 'e2', from: 'primary', to: 'protect', label: { en: 'Scheduled protection', ar: 'حماية مجدولة' } },
      { id: 'e3', from: 'primary', to: 'dr', label: { en: 'Configured replication', ar: 'نسخ متماثل مُهيّأ' } },
      { id: 'e4', from: 'dr', to: 'px', label: { en: 'Recovery resources', ar: 'موارد التعافي' } },
      { id: 'e5', from: 'px', to: 'validate', label: { en: 'Restored services', ar: 'الخدمات المستعادة' } },
      { id: 'e6', from: 'validate', to: 'apps', label: { en: 'Controlled traffic restoration', ar: 'إعادة الحركة بشكل مضبوط' } }
    ],
    steps: [
      { title: { en: 'Normal operations', ar: 'التشغيل الاعتيادي' },
        text: { en: 'Border applications use the primary infrastructure: gates, visa and identity services write their transactions to FlashArray at the primary site.', ar: 'تعمل تطبيقات الحدود على البنية الرئيسية: إذ تكتب البوابات وخدمات التأشيرات والهوية معاملاتها على FlashArray في الموقع الرئيسي.' },
        nodes: ['apps', 'primary'], edges: ['e1'] },
      { title: { en: 'Protection and replication', ar: 'الحماية والنسخ المتماثل' },
        text: { en: 'Configured snapshots and replication maintain recovery readiness: SafeMode snapshots and a separate backup on a schedule, and replication to the recovery site in the mode chosen for each workload.', ar: 'تحافظ اللقطات والنسخ المتماثل المُهيّأة على الجاهزية للتعافي: لقطات SafeMode ونسخ احتياطي منفصل وفق جدول، ونسخ متماثل إلى موقع التعافي بالنمط المختار لكل حمل.' },
        nodes: ['primary', 'protect', 'dr'], edges: ['e2', 'e3'] },
      { title: { en: 'Primary site unavailable', ar: 'تعذّر الوصول إلى الموقع الرئيسي' },
        text: { en: 'The site is marked unavailable, and incident response activates the approved recovery plan. Nothing moves automatically; the plan decides the order.', ar: 'يُعلَن تعذّر الوصول إلى الموقع، ويُفعّل فريق الاستجابة للحوادث خطة التعافي المعتمدة. لا شيء ينتقل تلقائياً، والخطة هي التي تحدد الترتيب.' },
        nodes: ['primary', 'dr'], edges: [] },
      { title: { en: 'Recover at secondary site', ar: 'التعافي في الموقع الثانوي' },
        text: { en: 'Bring up storage and eligible Kubernetes workloads using the selected recovery workflow; other applications follow their own runbooks.', ar: 'تشغيل التخزين وأحمال Kubernetes المؤهلة عبر مسار التعافي المختار، بينما تتبع التطبيقات الأخرى أدلة التشغيل الخاصة بها.' },
        nodes: ['dr', 'px'], edges: ['e4'] },
      { title: { en: 'Validate and resume', ar: 'التحقق والاستئناف' },
        text: { en: 'An authorised operator checks application consistency, network access and service health before redirecting traffic to the border applications.', ar: 'يتحقق مشغّل مخوّل من اتساق التطبيقات والوصول الشبكي وسلامة الخدمات قبل إعادة توجيه الحركة إلى تطبيقات الحدود.' },
        nodes: ['px', 'validate', 'apps'], edges: ['e5', 'e6'] }
    ],
    limitations: { en: 'The replication mode is chosen for each workload and deployment. Application failover is not automatic, and recovery points and times depend on the design. Recovery also needs secondary compute, networking, application orchestration and validation, which this diagram does not show in detail.', ar: 'يُختار نمط النسخ المتماثل لكل حمل ولكل عملية نشر. ولا يتم تحويل التطبيقات تلقائياً، وتعتمد نقاط التعافي وأزمنته على التصميم. كما يتطلب التعافي حوسبة وشبكات احتياطية وتنسيقاً للتطبيقات وتحققاً منها، وهي أمور لا يعرضها هذا المخطط بالتفصيل.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (all adjacent public sector) */
  const STORIES = [
    { id: 'sg-ministry', kind: 'documented', scope: 'adjacent', date: null, portworx: true, region: { en: 'Singapore', ar: 'سنغافورة' },
      customer: { en: 'A Singapore government ministry, with technology services partner NCS', ar: 'وزارة حكومية في سنغافورة، مع شريك الخدمات التقنية NCS' },
      title: { en: 'An AI-ready public-sector data platform, with containers on Portworx', ar: 'منصة بيانات حكومية جاهزة للذكاء الاصطناعي، مع حاويات على Portworx' },
      products: ['flasharray-x', 'flashblade', 'portworx', 'safemode'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashBlade and Portworx; the story also describes SafeMode snapshots.', ar: 'مدرجة في القصة: FlashArray//X وFlashBlade وPortworx، وتصف القصة أيضاً لقطات SafeMode.' },
      challenge: { en: 'Legacy storage could not support the ministry’s AI and cloud strategy: limited performance, a large footprint, complex management, high power use, no simple way to run containerised applications and weak ransomware protection.', ar: 'لم يكن التخزين القديم قادراً على دعم استراتيجية الوزارة للذكاء الاصطناعي والسحابة: أداء محدود ومساحة كبيرة وإدارة معقدة واستهلاك مرتفع للطاقة، ولا طريقة بسيطة لتشغيل التطبيقات في الحاويات، وحماية ضعيفة من برامج الفدية.' },
      solution: { en: 'Virtual machines, production workloads and containerised environments run on all-flash storage, with FlashArray and FlashBlade. Portworx handles storage for the containerised applications, and SafeMode keeps immutable snapshots for restores.', ar: 'تعمل الأجهزة الافتراضية وأحمال الإنتاج وبيئات الحاويات على تخزين بالفلاش بالكامل، مع FlashArray وFlashBlade. ويتولى Portworx تخزين التطبيقات المعبأة في حاويات، ويحتفظ SafeMode بلقطات غير قابلة للتغيير للاستعادة.' },
      results: [
        { en: '94% saving in physical storage space: four racks of legacy storage reduced to less than a fourth of a rack', ar: 'توفير 94% في المساحة الفعلية للتخزين: تقلّصت أربع خزائن من التخزين القديم إلى أقل من ربع خزانة', src: 'ep-sg-ministry' },
        { en: '7:1 reduction in data, freeing capacity for new projects', ar: 'تقليل البيانات بنسبة 7:1، ما أتاح سعة لمشاريع جديدة', src: 'ep-sg-ministry' },
        { en: '93% faster app development with more available IT resources', ar: 'تطوير التطبيقات أسرع بنسبة 93% مع توفر مزيد من موارد تقنية المعلومات', src: 'ep-sg-ministry' },
        { en: 'The typical seven-day training for new staff now takes just two hours', ar: 'التدريب المعتاد للموظفين الجدد الذي كان يستغرق سبعة أيام بات يستغرق ساعتين فقط', src: 'ep-sg-ministry' }
      ],
      relevance: { en: 'Adjacent reference, not an immigration deployment: a government ministry running mission systems, containers on Kubernetes and AI on one platform, the pattern of the digital services and sovereign AI use cases here.', ar: 'مرجع من مجال قريب، وليس تطبيقاً لدى جهة هجرة: وزارة حكومية تشغّل أنظمة أساسية وحاويات على Kubernetes وذكاء اصطناعي على منصة واحدة، وهو نمط حالتي الخدمات الرقمية والذكاء الاصطناعي السيادي هنا.' },
      src: ['ep-sg-ministry'] },

    { id: 'justice-dept', kind: 'documented', scope: 'adjacent', date: null, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government justice department (unnamed in the story)', ar: 'وزارة عدل حكومية (لم يُذكر اسمها في القصة)' },
      title: { en: 'Fighting crime with a modern IT backbone', ar: 'مكافحة الجريمة ببنية تقنية حديثة' },
      products: ['flasharray-c', 'flasharray-x', 'flashblade', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashArray//C, FlashArray//X, FlashBlade, Evergreen//One and Pure1.', ar: 'مدرجة في دراسة الحالة: FlashArray//C وFlashArray//X وFlashBlade وEvergreen//One وPure1.' },
      challenge: { en: 'Aging spinning disk storage and growing, unpredictable workloads slowed investigations and prosecutions. Background checks, including biometric queries, had to complete within a fixed time, and upgrades were expensive, lengthy and disruptive.', ar: 'أدى التخزين القديم بالأقراص الدوارة والأحمال المتزايدة وغير المتوقعة إلى إبطاء التحقيقات والملاحقات القضائية. وكان يجب إنجاز عمليات التحقق من الخلفية، بما فيها الاستعلامات بالقياسات الحيوية، خلال وقت محدد، وكانت الترقيات مكلفة وطويلة ومُربكة.' },
      solution: { en: 'Investigative workloads run on FlashArray//X; FlashArray//C holds long-term justice data and file shares, and FlashBlade provides backup and recovery. Storage is consumed through owned arrays and an Evergreen//One subscription.', ar: 'تعمل أحمال التحقيق على FlashArray//X؛ ويحتفظ FlashArray//C ببيانات العدالة طويلة الأمد ومشاركات الملفات، ويوفر FlashBlade النسخ الاحتياطي والاستعادة. ويُستهلك التخزين عبر مصفوفات مملوكة واشتراك Evergreen//One.' },
      results: [
        { en: '15% improvement in storage management productivity across 200+ sites', ar: 'تحسن بنسبة 15% في إنتاجية إدارة التخزين عبر أكثر من 200 موقع', src: 'ep-fighting-crime' },
        { en: 'Achieves sub-millisecond response times and restores data in minutes', ar: 'زمن استجابة أقل من جزء من الألف من الثانية، واستعادة البيانات في دقائق', src: 'ep-fighting-crime' },
        { en: 'Cuts purchasing times by months and gains scalability with subscription storage', ar: 'تقليص مدد الشراء بأشهر واكتساب قابلية التوسع بفضل التخزين بالاشتراك', src: 'ep-fighting-crime' }
      ],
      relevance: { en: 'Adjacent reference, not an immigration deployment: time-bound biometric queries and long-retained records at a national justice organisation, close to the biometric and records use cases here.', ar: 'مرجع من مجال قريب، وليس تطبيقاً لدى جهة هجرة: استعلامات بالقياسات الحيوية محددة بوقت وسجلات محفوظة لفترات طويلة لدى جهة عدلية وطنية، وهي قريبة من حالتي القياسات الحيوية والسجلات هنا.' },
      src: ['ep-fighting-crime', 'ep-fighting-crime-pdf'] },

    { id: 'citizen-services', kind: 'documented', scope: 'adjacent', date: null, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government citizen-services agency (unnamed in the story)', ar: 'جهة حكومية لخدمات المواطنين (لم يُذكر اسمها في القصة)' },
      title: { en: 'Modernising citizen services for a digital society', ar: 'تحديث خدمات المواطنين لمجتمع رقمي' },
      products: ['flasharray-x', 'flashblade', 'evergreen-forever', 'evergreen-one'],
      productsNote: { en: 'Named in the case study as FlashArray//X, FlashBlade, Evergreen//Forever and Evergreen//One.', ar: 'مذكورة في دراسة الحالة: FlashArray//X وFlashBlade وEvergreen//Forever وEvergreen//One.' },
      challenge: { en: 'A tangle of legacy systems had become unsustainable and expensive. After its website was down for three days, leaving citizens unable to use its services, the agency began a multi-year modernisation.', ar: 'أصبحت مجموعة متشابكة من الأنظمة القديمة غير مستدامة ومكلفة. وبعد توقف موقعها الإلكتروني ثلاثة أيام وتعذّر وصول المواطنين إلى خدماتها، بدأت الجهة برنامج تحديث متعدد السنوات.' },
      solution: { en: 'FlashArray//X is the unified file and block platform for petabytes of citizens’ personal data and hundreds of consolidated applications; FlashBlade serves the analytics and AI pipelines.', ar: 'يمثل FlashArray//X المنصة الموحدة للملفات والكتل لبيتابايتات من البيانات الشخصية للمواطنين ومئات التطبيقات المدمجة؛ ويخدم FlashBlade مسارات التحليل والذكاء الاصطناعي.' },
      results: [
        { en: 'Reduced total cost of ownership and data center footprint', ar: 'خفض التكلفة الإجمالية للملكية ومساحة مركز البيانات', src: 'ep-citizen-services' },
        { en: 'Simplified the way it manages petabytes of data', ar: 'تبسيط طريقة إدارة بيتابايتات من البيانات', src: 'ep-citizen-services' },
        { en: 'Strengthens security for personal citizen data with advanced analytics', ar: 'تعزيز أمن البيانات الشخصية للمواطنين بالتحليلات المتقدمة', src: 'ep-citizen-services' }
      ],
      relevance: { en: 'Adjacent reference, not an immigration deployment: large volumes of sensitive personal data behind public digital services, the profile of identity, visa and residency data.', ar: 'مرجع من مجال قريب، وليس تطبيقاً لدى جهة هجرة: كميات كبيرة من البيانات الشخصية الحساسة خلف خدمات عامة رقمية، وهو ملف بيانات الهوية والتأشيرات والإقامة.' },
      src: ['ep-citizen-services', 'ep-citizen-services-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Verification before travel', ar: 'التحقق قبل السفر' },
      text: { en: 'Digital Travel Credentials let travellers share passport data before they fly, so checks start early.', ar: 'تتيح بيانات اعتماد السفر الرقمية للمسافرين مشاركة بيانات الجواز قبل السفر، فيبدأ التحقق مبكراً.' },
      data: { en: 'More identity data processed before arrival, and more of it shared with partners.', ar: 'مزيد من بيانات الهوية تُعالج قبل الوصول، ويُشارك جزء أكبر منها مع الشركاء.' }, src: ['icao-dtc-2025', 'ec-dtc-2024'] },
    { h: 'near', kind: 'indicative', title: { en: 'Rehearsed recovery', ar: 'تعافٍ مُجرَّب' },
      text: { en: 'Recovery plans for border systems are tested regularly, not only written.', ar: 'تُختبر خطط تعافي أنظمة الحدود بانتظام، ولا تبقى حبراً على ورق.' },
      data: { en: 'Protected copies and replicas that are restored and checked on a schedule.', ar: 'نسخ محمية ونسخ متماثلة تُستعاد وتُفحص وفق جدول منتظم.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Contactless corridors at scale', ar: 'ممرات دون تلامس على نطاق واسع' },
      text: { en: 'More travellers cross without stopping, with officers focused on exceptions.', ar: 'يعبر مزيد من المسافرين دون توقف، مع تركيز الضباط على الحالات الاستثنائية.' },
      data: { en: 'Identity data that responds at walking pace, at any hour, from any terminal.', ar: 'بيانات هوية تستجيب بسرعة خطوات المسافر، في أي ساعة ومن أي مبنى.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI under local governance', ar: 'ذكاء اصطناعي تحت حوكمة محلية' },
      text: { en: 'Agencies use more AI for forecasting, planning and document checks, with authorised officers making the decisions.', ar: 'تستخدم الجهات الذكاء الاصطناعي بشكل أكبر في الاستشراف والتخطيط وفحص الوثائق، مع بقاء القرار للضباط المخوّلين.' },
      data: { en: 'AI-ready data pipelines that stay on national infrastructure.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي تبقى على البنية التحتية الوطنية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Interoperable digital identities', ar: 'هويات رقمية قابلة للتشغيل البيني' },
      text: { en: 'Trusted digital credentials recognised across borders.', ar: 'بيانات اعتماد رقمية موثوقة ومعترف بها عبر الحدود.' },
      data: { en: 'Secure exchange between states, with each keeping control of its own data.', ar: 'تبادل آمن بين الدول، مع احتفاظ كل دولة بالتحكم في بياناتها.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Shared, resilient agency services', ar: 'خدمات مشتركة ومرنة بين الجهات' },
      text: { en: 'Border, identity and residency agencies share more services and recovery capacity.', ar: 'تتشارك جهات الحدود والهوية والإقامة مزيداً من الخدمات وقدرات التعافي.' },
      data: { en: 'Data services designed for recovery across agencies, under each agency’s access rules.', ar: 'خدمات بيانات مصممة للتعافي عبر الجهات، وفق قواعد الوصول لدى كل جهة.' } }
  ];

  return {
    id: 'immigration', reviewed: '2026-12-03',
    intro: {
      en: 'Data infrastructure for continuously available border operations, identity repositories, digital services and authorised analytics.',
      ar: 'بنية بيانات لعمليات حدودية متواصلة الإتاحة، ومستودعات للهوية، وخدمات رقمية، وتحليلات مُصرَّح بها.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Modernise core border applications and protected repositories.', ar: 'تحديث تطبيقات الحدود الأساسية والمستودعات المحمية.' },
      mid: { en: 'Scale biometric and AI data platforms under local governance.', ar: 'توسيع منصات بيانات القياسات الحيوية والذكاء الاصطناعي تحت حوكمة محلية.' },
      long: { en: 'Explore interoperable digital credentials and resilient cross-agency data services.', ar: 'استكشاف بيانات اعتماد رقمية قابلة للتشغيل البيني، وخدمات بيانات مرنة مشتركة بين الجهات.' }
    },
    outlook: OUTLOOK
  };
});
