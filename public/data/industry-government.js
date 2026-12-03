/* =====================================================================
   EVERPURE EXPERIENCE: GOVERNMENT & PUBLIC SECTOR

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by third parties: the results of the United
     Nations E-Government Survey 2026 (UN DESA) and the UAE PASS user figure, as reported by
     the Emirates News Agency (WAM). Each links to its source.
   - The stories are published Everpure implementations at government organisations
     (searched 3 December 2026): the Scottish Government’s Agriculture and Rural Economy
     Directorate (Portworx), APIS IT, which runs Croatia’s government cloud, and the Louisiana
     Office of Technology Services. Their results are quoted from Everpure’s own customer
     pages and case-study PDFs.
   - Governments, ministries and their solution partners own the applications, AI models and
     decisions. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'wam-egdi-2026': {
      title: 'UAE advances to fifth globally in UN E-Government Development Index',
      publisher: { en: 'Emirates News Agency (WAM), reporting the UN E-Government Survey 2026 (UN DESA)', ar: 'وكالة أنباء الإمارات (وام)، نقلاً عن مسح الأمم المتحدة للحكومة الإلكترونية 2026 (إدارة الشؤون الاقتصادية والاجتماعية)' },
      url: 'https://www.wam.ae/en/article/c3cn59a-uae-advances-fifth-globally-e-government', date: '2026-11-20', checked: '2026-12-03'
    },
    'wam-losi-2026': {
      title: 'Dubai ranks first globally in UN Local Online Service Index ‘LOSI’ 2026',
      publisher: { en: 'Emirates News Agency (WAM), reporting the UN E-Government Survey 2026 (UN DESA)', ar: 'وكالة أنباء الإمارات (وام)، نقلاً عن مسح الأمم المتحدة للحكومة الإلكترونية 2026 (إدارة الشؤون الاقتصادية والاجتماعية)' },
      url: 'https://www.wam.ae/en/article/c3c1pzu-dubai-ranks-first-globally-local-online-service', date: '2026-11-19', checked: '2026-12-03'
    },
    'wam-uaepass-2026': {
      title: 'World Economic Forum recognises UAE PASS as global digital government model',
      publisher: { en: 'Emirates News Agency (WAM)', ar: 'وكالة أنباء الإمارات (وام)' },
      url: 'https://www.wam.ae/en/article/c1betiw-world-economic-forum-recognises-uae-pass-global', date: '2026-07-20', checked: '2026-12-03'
    },
    'ep-scottish-govt': {
      title: 'Scottish Government Keeps Rural Economy Thriving',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/scottishgovt.html', date: null, checked: '2026-12-03'
    },
    'ep-scottish-govt-pdf': {
      title: 'Portworx Enables a True Multi-Cloud Strategy for Scottish ARE Directorate (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-portworx-enables-true-multi-cloud-scottish-are-directorate.pdf', date: '2023-08', checked: '2026-12-03'
    },
    'ep-apis-it': {
      title: 'APIS IT Delivers Government Cloud in Croatia',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/apis-it.html', date: null, checked: '2026-12-03'
    },
    'ep-apis-it-pdf': {
      title: 'APIS IT Delivers Government Cloud in Croatia (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-apis-it.pdf', date: null, checked: '2026-12-03'
    },
    'ep-la-ots': {
      title: 'Building cyber resilience for key public services',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/louisiana-office-of-technology-services.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'uae-egdi', viz: 'dots', value: 5, kind: 'context',
      label: { en: 'The UAE’s place worldwide in the UN E-Government Development Index 2026, up from 11th in 2024', ar: 'ترتيب دولة الإمارات عالمياً في مؤشر الأمم المتحدة لتطوير الحكومة الإلكترونية 2026، بعد أن كانت في المرتبة 11 عام 2024' },
      src: ['wam-egdi-2026'] },
    { id: 'dubai-losi', viz: 'ring', value: 100, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'Dubai’s score in the UN Local Online Service Index 2026, which ranked the city first in the world for digital government services', ar: 'نتيجة دبي في مؤشر الأمم المتحدة للخدمات المحلية عبر الإنترنت 2026، الذي صنّف المدينة الأولى عالمياً في الخدمات الحكومية الرقمية' },
      src: ['wam-losi-2026'] },
    { id: 'uae-pass', viz: 'count', value: 12, unit: { en: 'million+', ar: 'مليون+' }, kind: 'context',
      label: { en: 'registered users of UAE PASS, the national digital identity used across hundreds of government and private services', ar: 'مستخدم مسجّل في الهوية الرقمية الوطنية UAE PASS، المعتمدة في مئات الخدمات الحكومية والخاصة' },
      src: ['wam-uaepass-2026'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'users', title: { en: 'Digital services designed around people', ar: 'خدمات رقمية مصممة حول الإنسان' },
        text: { en: 'Let citizens and businesses complete services online, in one visit, on any device and at any hour.', ar: 'تمكين المواطنين والشركات من إنجاز الخدمات رقمياً، في زيارة واحدة، من أي جهاز وفي أي وقت.' } },
      { icon: 'link', title: { en: 'Connected government', ar: 'حكومة مترابطة' },
        text: { en: 'Share verified data between ministries, so people do not submit the same information twice.', ar: 'تبادل البيانات الموثقة بين الجهات الحكومية، حتى لا يُطلب من الناس تقديم المعلومات نفسها مرتين.' } },
      { icon: 'globe', title: { en: 'Sovereign and government cloud', ar: 'السحابة السيادية والحكومية' },
        text: { en: 'Offer cloud agility to every entity while keeping national data in the country and under national control.', ar: 'إتاحة مرونة السحابة لكل جهة، مع إبقاء البيانات الوطنية داخل الدولة وتحت سيطرتها.' } },
      { icon: 'aispark', title: { en: 'AI and analytics for better policy', ar: 'الذكاء الاصطناعي والتحليلات لسياسات أفضل' },
        text: { en: 'Use data and AI to design services, anticipate needs and measure outcomes, with people accountable for decisions.', ar: 'توظيف البيانات والذكاء الاصطناعي لتصميم الخدمات واستباق الاحتياجات وقياس النتائج، مع بقاء المساءلة عن القرارات للإنسان.' } },
      { icon: 'shield', title: { en: 'Public trust', ar: 'ثقة الجمهور' },
        text: { en: 'Citizens’ personal data must be protected and services must stay available, or trust in digital government erodes.', ar: 'يجب حماية البيانات الشخصية للمواطنين وضمان استمرار الخدمات، وإلا تراجعت الثقة في الحكومة الرقمية.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Always-on services with peak deadlines', ar: 'خدمات دائمة التشغيل ومواعيد نهائية مزدحمة' },
        text: { en: 'Portals run around the clock, and demand surges at tax, benefit and registration deadlines. Upgrades cannot take them offline.', ar: 'تعمل البوابات على مدار الساعة، ويرتفع الطلب بشدة عند مواعيد الضرائب والإعانات والتسجيل. ولا يجوز أن توقفها الترقيات.' } },
      { icon: 'layers', title: { en: 'Silos across ministries', ar: 'جزر بيانات بين الجهات' },
        text: { en: 'Each entity grew its own systems and storage over decades, which makes sharing data and services slow and costly.', ar: 'بنت كل جهة أنظمتها وتخزينها على مدى عقود، مما يجعل تبادل البيانات والخدمات بطيئاً ومكلفاً.' } },
      { icon: 'alert', title: { en: 'Ransomware against public services', ar: 'برامج الفدية ضد الخدمات العامة' },
        text: { en: 'Government systems are frequent targets. Recovery has to be fast and from copies an attacker could not change.', ar: 'الأنظمة الحكومية هدف متكرر للهجمات. ويجب أن يكون التعافي سريعاً ومن نسخ لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'cube', title: { en: 'Cloud-native and hybrid by design', ar: 'سحابية أصلية وهجينة بطبيعتها' },
        text: { en: 'New services are built on containers and Kubernetes, and must move between national data centres and approved clouds with their data.', ar: 'تُبنى الخدمات الجديدة على الحاويات وKubernetes، ويجب أن تتنقل مع بياناتها بين مراكز البيانات الوطنية والسحابات المعتمدة.' } },
      { icon: 'book', title: { en: 'Records kept for decades', ar: 'سجلات تُحفظ لعقود' },
        text: { en: 'Civil, land and legal records must be kept, findable and authentic for decades, some permanently.', ar: 'يجب الاحتفاظ بالسجلات المدنية والعقارية والقانونية لعقود، وبعضها بشكل دائم، مع سهولة الوصول إليها وضمان أصالتها.' } },
      { icon: 'spark', title: { en: 'Budgets, power and space', ar: 'الميزانيات والطاقة والمساحة' },
        text: { en: 'Public budgets and sustainability targets limit data centre power, floor space and large capital refreshes.', ar: 'تحدّ الميزانيات العامة وأهداف الاستدامة من الطاقة والمساحة في مراكز البيانات ومن دورات التحديث الرأسمالية الكبيرة.' } }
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
        { icon: 'user', label: { en: 'Citizen identity and accounts', ar: 'هوية المواطنين وحساباتهم' }, v: [3, 2, 3, 3] },
        { icon: 'list', label: { en: 'Applications and case data', ar: 'الطلبات وبيانات الملفات' }, v: [3, 2, 2, 3] },
        { icon: 'building', label: { en: 'Civil, land and business registers', ar: 'السجلات المدنية والعقارية والتجارية' }, v: [3, 1, 3, 3] },
        { icon: 'doc', label: { en: 'Documents and archives', ar: 'الوثائق والأرشيف' }, v: [1, 3, 3, 2] },
        { icon: 'pin', label: { en: 'City sensor and video data', ar: 'بيانات الحساسات والفيديو في المدن' }, v: [2, 3, 2, 2] },
        { icon: 'analytics', label: { en: 'Analytics and AI data', ar: 'بيانات التحليلات والذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'citizen-services', icon: 'users', kind: 'proposed', products: ['flasharray-x', 'evergreen-forever', 'pure1'],
      title: { en: 'Digital citizen services and national portals', ar: 'الخدمات الرقمية للمواطنين والبوابات الوطنية' },
      summary: { en: 'The data behind every sign-in, application and payment, responsive on the busiest deadline day.', ar: 'البيانات التي تقف خلف كل تسجيل دخول وطلب ودفعة، سريعة الاستجابة حتى في أكثر أيام المواعيد النهائية ازدحاماً.' },
      challenge: { en: 'National portals and apps carry thousands of services. Demand peaks sharply at deadlines, and a slow or unavailable database means abandoned applications and calls to service centres.', ar: 'تحمل البوابات والتطبيقات الوطنية آلاف الخدمات. ويرتفع الطلب بحدة عند المواعيد النهائية، وأي بطء أو انقطاع في قواعد البيانات يعني طلبات غير مكتملة واتصالات إضافية بمراكز الخدمة.' },
      requirements: [
        { en: 'Consistently low latency for identity, transaction and payment databases at peak', ar: 'زمن استجابة منخفض وثابت لقواعد بيانات الهوية والمعاملات والمدفوعات في أوقات الذروة' },
        { en: 'Continuous availability, with replication between two data centres', ar: 'إتاحة مستمرة مع النسخ المتماثل بين مركزي بيانات' },
        { en: 'Upgrades and expansion without a service window', ar: 'ترقيات وتوسعات دون نافذة توقف للخدمة' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the portal’s identity, transaction and payment databases on all-flash block storage, replicated between two sites.', ar: 'يستضيف قواعد بيانات الهوية والمعاملات والمدفوعات للبوابة على تخزين كتل بالفلاش بالكامل، مع نسخ متماثل بين موقعين.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, so a refresh never closes the portal.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، فلا يؤدي أي تحديث إلى إغلاق البوابة.' } },
        { p: 'pure1', how: { en: 'Shows capacity and performance trends ahead of known deadlines.', ar: 'يعرض اتجاهات السعة والأداء قبل المواعيد النهائية المعروفة.' } }
      ],
      value: [
        { en: 'The government’s services respond the same on deadline day as on a quiet evening', ar: 'تستجيب الخدمات الحكومية في يوم الموعد النهائي كما تستجيب في مساء هادئ' },
        { en: 'Maintenance and upgrades no longer need service downtime', ar: 'لم تعد الصيانة والترقيات تتطلب إيقاف الخدمة' }
      ] },

    { id: 'gov-cloud', icon: 'globe', kind: 'proposed', products: ['flasharray-xl', 'fusion', 'evergreen-one'],
      title: { en: 'Sovereign government cloud and shared services', ar: 'السحابة الحكومية السيادية والخدمات المشتركة' },
      summary: { en: 'Cloud-style storage services for every entity, run in national data centres.', ar: 'خدمات تخزين بأسلوب السحابة لكل جهة، تعمل في مراكز بيانات وطنية.' },
      challenge: { en: 'Shared-services providers and national cloud operators serve many ministries at once. Each expects self-service, predictable performance and its own policies, and the data must stay in the country.', ar: 'تخدم جهات الخدمات المشتركة ومشغلو السحابة الوطنية عدداً كبيراً من الجهات في وقت واحد. وتتوقع كل جهة خدمة ذاتية وأداءً ثابتاً وسياسات خاصة بها، ويجب أن تبقى البيانات داخل الدولة.' },
      requirements: [
        { en: 'Large-scale consolidation with predictable performance for every tenant', ar: 'دمج واسع النطاق مع أداء ثابت لكل جهة مستفيدة' },
        { en: 'Policies for protection and placement applied across sites, not array by array', ar: 'سياسات حماية وتوزيع تُطبّق عبر المواقع، لا لكل مصفوفة على حدة' },
        { en: 'Capacity that follows demand, without large capital refreshes', ar: 'سعة تتبع الطلب دون دورات تحديث رأسمالية كبيرة' }
      ],
      fit: [
        { p: 'flasharray-xl', how: { en: 'Consolidates the largest shared environments, databases and virtual machines onto fewer arrays.', ar: 'يدمج أكبر البيئات المشتركة وقواعد البيانات والأجهزة الافتراضية على عدد أقل من المصفوفات.' } },
        { p: 'fusion', how: { en: 'Turns the arrays into a pool with storage classes and policies the cloud team offers as a service.', ar: 'يحوّل المصفوفات إلى مجمع موحد بفئات تخزين وسياسات يقدمها فريق السحابة كخدمة.' } },
        { p: 'evergreen-one', how: { en: 'Provides capacity as a subscription with service levels, paying for what is used.', ar: 'يوفر السعة كاشتراك بمستويات خدمة محددة، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Ministries get new environments in minutes rather than through a procurement cycle', ar: 'تحصل الجهات على بيئات جديدة في دقائق بدلاً من دورة شراء كاملة' },
        { en: 'National data stays in national data centres, under one set of policies', ar: 'تبقى البيانات الوطنية في مراكز بيانات وطنية، وفق مجموعة سياسات موحدة' }
      ] },

    { id: 'cloud-native', icon: 'cube', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Cloud-native e-government on Kubernetes', ar: 'حكومة إلكترونية سحابية أصلية على Kubernetes' },
      summary: { en: 'Persistent, protected data for e-services built as containers, on premises or in an approved cloud.', ar: 'بيانات دائمة ومحمية للخدمات الإلكترونية المبنية بالحاويات، داخل مراكز البيانات أو في سحابة معتمدة.' },
      challenge: { en: 'New e-services are built as microservices on Kubernetes so they can change as policy changes. Government applications are stateful: forms, documents and case data must be kept, protected and able to move between clusters and clouds.', ar: 'تُبنى الخدمات الإلكترونية الجديدة كخدمات مصغّرة على Kubernetes لتتغير بسرعة مع تغير السياسات. والتطبيقات الحكومية ذات حالة: يجب حفظ النماذج والوثائق وبيانات الملفات وحمايتها وقابليتها للانتقال بين المجموعات والسحابات.' },
      requirements: [
        { en: 'Persistent storage for stateful applications on Kubernetes', ar: 'تخزين دائم للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Moving applications with their data between data centres and clouds, without lock-in', ar: 'نقل التطبيقات مع بياناتها بين مراكز البيانات والسحابات، دون الارتهان لمزود واحد' },
        { en: 'Backup and disaster recovery for containerized services', ar: 'نسخ احتياطي وتعافٍ من الكوارث للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters and clouds.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات والسحابات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the on-premises clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه المجموعات داخل مراكز البيانات.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity grow with the number of services, as a subscription.', ar: 'يتيح للسعة أن تنمو مع عدد الخدمات، كاشتراك.' } }
      ],
      value: [
        { en: 'Development teams release services without waiting for storage requests', ar: 'تطلق فرق التطوير الخدمات دون انتظار طلبات التخزين' },
        { en: 'The government can move a service to another cloud, or back home, with its data', ar: 'تستطيع الحكومة نقل أي خدمة إلى سحابة أخرى، أو إعادتها إلى مراكزها، مع بياناتها' }
      ] },

    { id: 'data-consolidation', icon: 'hub', kind: 'proposed', products: ['flasharray-x', 'flasharray-c', 'pure1'],
      title: { en: 'Consolidated data across ministries', ar: 'دمج البيانات عبر الجهات الحكومية' },
      summary: { en: 'Fewer, faster platforms under registers, tax and social services, ready to share data once.', ar: 'منصات أقل عدداً وأسرع أداءً للسجلات والضرائب والخدمات الاجتماعية، جاهزة لتبادل البيانات مرة واحدة.' },
      challenge: { en: 'Registers, tax, licensing and social-services systems sit on separate, ageing storage. Each refresh is a migration project, and joining data between them for a single service is slow.', ar: 'تعمل أنظمة السجلات والضرائب والتراخيص والخدمات الاجتماعية على تخزين منفصل ومتقادم. وكل تحديث مشروع ترحيل قائم بذاته، وربط بياناتها لخدمة واحدة عملية بطيئة.' },
      requirements: [
        { en: 'Fast, consistent performance for many databases on one platform', ar: 'أداء سريع وثابت لعدد كبير من قواعد البيانات على منصة واحدة' },
        { en: 'Efficient capacity for large, less active data sets', ar: 'سعة فعالة لمجموعات البيانات الكبيرة الأقل نشاطاً' },
        { en: 'One view of capacity and health across the estate', ar: 'رؤية موحدة للسعة والحالة عبر البيئة بأكملها' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the transactional databases of the consolidated registers and service systems.', ar: 'يشغّل قواعد البيانات التشغيلية للسجلات وأنظمة الخدمات بعد دمجها.' } },
        { p: 'flasharray-c', how: { en: 'Holds capacity-heavy data, such as history and file shares, that still needs flash response.', ar: 'يحتفظ بالبيانات كبيرة الحجم، كالسجلات التاريخية ومشاركات الملفات، التي تحتاج إلى استجابة الفلاش.' } },
        { p: 'pure1', how: { en: 'Monitors the whole estate and forecasts capacity for each entity.', ar: 'يراقب البيئة بأكملها ويتنبأ باحتياجات السعة لكل جهة.' } }
      ],
      value: [
        { en: 'Less power, space and administration for the same data', ar: 'طاقة ومساحة وأعباء إدارية أقل للبيانات نفسها' },
        { en: 'Data is easier to share between the government’s own systems', ar: 'يصبح تبادل البيانات بين أنظمة الحكومة أسهل' }
      ] },

    { id: 'records-archives', icon: 'book', kind: 'proposed', products: ['flashblade-e', 'flasharray-e', 'safemode'],
      title: { en: 'Government records and national archives', ar: 'السجلات الحكومية والأرشيف الوطني' },
      summary: { en: 'Decades of digitised records kept online, findable and authentic.', ar: 'عقود من السجلات المرقمنة، متاحة وقابلة للبحث وموثوقة.' },
      challenge: { en: 'Digitisation programmes and born-digital records add scans, images, maps and email every day. They must be kept for decades, some permanently, and retrieved quickly for citizens, courts and auditors.', ar: 'تضيف برامج الرقمنة والسجلات الرقمية الأصل مسحاً ضوئياً وصوراً وخرائط ورسائل كل يوم. ويجب الاحتفاظ بها لعقود، وبعضها بشكل دائم، واسترجاعها بسرعة للمواطنين والمحاكم والمدققين.' },
      requirements: [
        { en: 'Large, efficient capacity for unstructured records', ar: 'سعة كبيرة وفعالة للسجلات غير المهيكلة' },
        { en: 'Fast retrieval, rather than slow offline tiers', ar: 'استرجاع سريع بدلاً من طبقات تخزين بطيئة وغير متصلة' },
        { en: 'Recovery points that cannot be altered', ar: 'نقاط استعادة لا يمكن تعديلها' }
      ],
      fit: [
        { p: 'flashblade-e', how: { en: 'Stores record and image archives at scale, as file and object, on all-flash capacity.', ar: 'يخزّن أرشيف السجلات والصور على نطاق واسع، كملفات وكائنات، بسعة فلاش بالكامل.' } },
        { p: 'flasharray-e', how: { en: 'Keeps long-retention block data, such as older system copies, at disk-like economics.', ar: 'يحتفظ ببيانات الكتل طويلة الاحتفاظ، مثل نسخ الأنظمة القديمة، بتكلفة تقارب الأقراص التقليدية.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of the archive.', ar: 'يحتفظ بلقطات غير قابلة للتغيير من الأرشيف.' } }
      ],
      value: [
        { en: 'Records stay online and searchable for the archive’s own systems', ar: 'تبقى السجلات متاحة وقابلة للبحث لأنظمة الأرشيف' },
        { en: 'Lower power and floor space than spinning disk for the same records', ar: 'استهلاك أقل للطاقة والمساحة مقارنة بالأقراص الدوارة للسجلات نفسها' }
      ] },

    { id: 'policy-analytics', icon: 'analytics', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-x'],
      title: { en: 'Analytics and AI for policy and service design', ar: 'التحليلات والذكاء الاصطناعي للسياسات وتصميم الخدمات' },
      summary: { en: 'The data platform behind the government’s own analytics and AI, on national infrastructure.', ar: 'منصة البيانات التي تعتمد عليها تحليلات الحكومة وذكاؤها الاصطناعي، على بنية تحتية وطنية.' },
      challenge: { en: 'Policy teams and their partners analyse service, economic and social data, and train AI models, for example to anticipate demand or route enquiries. The data is sensitive and must stay on national infrastructure.', ar: 'تحلل فرق السياسات وشركاؤها بيانات الخدمات والاقتصاد والمجتمع، وتدرّب نماذج ذكاء اصطناعي، مثل نماذج استباق الطلب أو توجيه الاستفسارات. والبيانات حساسة ويجب أن تبقى على بنية تحتية وطنية.' },
      requirements: [
        { en: 'High throughput for many analytics jobs and GPU training at once', ar: 'إنتاجية عالية لعدد كبير من مهام التحليل وتدريب وحدات معالجة الرسوميات في الوقت نفسه' },
        { en: 'One place for structured and unstructured data, in file and object form', ar: 'مكان واحد للبيانات المهيكلة وغير المهيكلة، بصيغتي الملفات والكائنات' },
        { en: 'Data services for the analytics and machine learning platform on Kubernetes', ar: 'خدمات بيانات لمنصة التحليلات وتعلم الآلة على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the data lake and feeds analytics engines and GPU servers from unified file and object storage.', ar: 'يحتضن بحيرة البيانات ويغذي محركات التحليل وخوادم وحدات معالجة الرسوميات من تخزين موحد للملفات والكائنات.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the analytics and machine learning platform on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمنصة التحليلات وتعلم الآلة على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant, space-efficient copies of production databases for analysis, without touching live services.', ar: 'يوفر نسخاً فورية وموفرة للمساحة من قواعد البيانات التشغيلية للتحليل، دون المساس بالخدمات الحية.' } }
      ],
      value: [
        { en: 'Analysis and training run where the data is, without moving it abroad', ar: 'تجري التحليلات والتدريب حيث توجد البيانات، دون نقلها إلى الخارج' },
        { en: 'Fewer copies of data between separate analytics silos', ar: 'نسخ أقل من البيانات بين جزر التحليل المنفصلة' }
      ],
      note: { en: 'The analytics, models and policy decisions are the government’s; Everpure provides the data infrastructure.', ar: 'التحليلات والنماذج وقرارات السياسات تعود إلى الحكومة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'flashblade-s', 'portworx'],
      title: { en: 'Cyber resilience of national systems', ar: 'المرونة السيبرانية للأنظمة الوطنية' },
      summary: { en: 'Recovery points an attacker cannot change, and restores fast enough to keep public services running.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، واستعادة سريعة بما يكفي لاستمرار الخدمات العامة.' },
      challenge: { en: 'If ransomware reaches tax, benefits or registry systems, citizens cannot be served until data is restored. Recovery must be fast, at scale, and from copies the government can trust.', ar: 'إذا وصلت برامج الفدية إلى أنظمة الضرائب أو الإعانات أو السجلات، يتعذر خدمة المواطنين حتى تُستعاد البيانات. ويجب أن يكون التعافي سريعاً وعلى نطاق واسع ومن نسخ يمكن للحكومة الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'A fast backup target for the government’s backup software', ar: 'وجهة نسخ احتياطي سريعة لبرامج النسخ الاحتياطي لدى الحكومة' },
        { en: 'The same protection for containerized services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'flashblade-s', how: { en: 'Acts as a fast, protected target for the backup software, so large restores take hours rather than days.', ar: 'يعمل كوجهة سريعة ومحمية لبرامج النسخ الاحتياطي، فتستغرق عمليات الاستعادة الكبيرة ساعات بدلاً من أيام.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to public services after an incident', ar: 'تعطل أقصر للخدمات العامة بعد أي حادث' }
      ] },

    { id: 'smart-city', icon: 'pin', kind: 'proposed', products: ['flashblade-s', 'flasharray-c', 'pure1'],
      title: { en: 'Smart city and municipal data', ar: 'بيانات المدن الذكية والبلديات' },
      summary: { en: 'Continuous ingest of sensor, video and service data, ready for the city’s own analytics.', ar: 'استقبال مستمر لبيانات الحساسات والفيديو والخدمات، جاهزة لتحليلات المدينة.' },
      challenge: { en: 'Municipalities collect data from traffic, utilities, environment sensors, cameras and service requests. Their operations centres and planners need it in near real time and over years.', ar: 'تجمع البلديات البيانات من المرور والمرافق وحساسات البيئة والكاميرات وطلبات الخدمة. وتحتاجها مراكز العمليات والمخططون بشكل شبه فوري وعلى مدى سنوات.' },
      requirements: [
        { en: 'Sustained ingest from many sensors and cameras', ar: 'استقبال متواصل من عدد كبير من الحساسات والكاميرات' },
        { en: 'Analytics reading the same data while it is written', ar: 'قراءة أدوات التحليل للبيانات نفسها أثناء كتابتها' },
        { en: 'Capacity that grows with new districts and devices', ar: 'سعة تنمو مع إضافة أحياء وأجهزة جديدة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Takes in sensor and video data and serves the city’s analytics from the same file and object platform.', ar: 'يستقبل بيانات الحساسات والفيديو ويخدم تحليلات المدينة من منصة الملفات والكائنات نفسها.' } },
        { p: 'flasharray-c', how: { en: 'Runs the municipal service and asset databases that need capacity with flash response.', ar: 'يشغّل قواعد بيانات الخدمات والأصول البلدية التي تحتاج إلى سعة كبيرة باستجابة الفلاش.' } },
        { p: 'pure1', how: { en: 'Monitors performance and capacity across sites as the city grows.', ar: 'يراقب الأداء والسعة عبر المواقع مع نمو المدينة.' } }
      ],
      value: [
        { en: 'Operations centres and planners work from the same data, without copying it', ar: 'تعمل مراكز العمليات والمخططون على البيانات نفسها دون نسخها' },
        { en: 'New sensors and districts are added without a redesign', ar: 'تُضاف حساسات وأحياء جديدة دون إعادة تصميم' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'Applying for a public service online: the data path from portal to record', ar: 'التقدم بطلب خدمة حكومية رقمياً: مسار البيانات من البوابة إلى السجل' },
    scenario: { en: 'A citizen applies for a service on the government’s digital platform, for example a licence or a benefit. Follow the data from the portal to the records, and how it is protected.', ar: 'يتقدم مواطن بطلب خدمة عبر المنصة الرقمية الحكومية، مثل رخصة أو إعانة. تابع البيانات من البوابة إلى السجلات، وكيف تُحمى.' },
    nodes: [
      { id: 'citizen', kind: 'source', x: 150, y: 70, icon: 'user', name: { en: 'Citizen portal and app', ar: 'بوابة المواطن وتطبيقه' },
        role: { en: 'Where the citizen fills in the application and uploads documents.', ar: 'حيث يعبّئ المواطن الطلب ويرفع الوثائق.' },
        holds: { en: 'Form entries, uploaded documents', ar: 'بيانات النموذج والوثائق المرفوعة' } },
      { id: 'idp', kind: 'source', x: 500, y: 70, icon: 'badge', name: { en: 'National digital identity', ar: 'الهوية الرقمية الوطنية' },
        role: { en: 'The national sign-in that confirms who the citizen is.', ar: 'تسجيل الدخول الوطني الذي يؤكد هوية المواطن.' },
        holds: { en: 'Verified identity attributes', ar: 'بيانات الهوية الموثقة' } },
      { id: 'registers', kind: 'source', x: 850, y: 70, icon: 'building', name: { en: 'Other ministries’ registers', ar: 'سجلات الجهات الأخرى' },
        role: { en: 'Civil, land and business registers reached through the government data exchange.', ar: 'السجلات المدنية والعقارية والتجارية المتاحة عبر منصة تبادل البيانات الحكومية.' },
        holds: { en: 'Verified records held by other entities', ar: 'سجلات موثقة لدى جهات أخرى' } },
      { id: 'eservice', kind: 'app', x: 150, y: 215, icon: 'cube', name: { en: 'E-service platform', ar: 'منصة الخدمات الإلكترونية' },
        role: { en: 'The ministry’s cloud-native services on Kubernetes take in and track the application.', ar: 'تستقبل خدمات الجهة السحابية الأصلية على Kubernetes الطلب وتتابعه.' },
        holds: { en: 'Application data, documents, status', ar: 'بيانات الطلب والوثائق والحالة' } },
      { id: 'case', kind: 'app', x: 500, y: 215, icon: 'list', name: { en: 'Case management', ar: 'إدارة الملفات' },
        role: { en: 'The ministry’s case application checks eligibility and applies the rules of the service.', ar: 'يتحقق تطبيق إدارة الملفات لدى الجهة من الأهلية ويطبق قواعد الخدمة.' },
        holds: { en: 'Reads registers, writes case records', ar: 'يقرأ السجلات ويكتب سجلات الملفات' } },
      { id: 'analytics', kind: 'app', x: 850, y: 215, icon: 'analytics', name: { en: 'Service and policy analytics', ar: 'تحليلات الخدمات والسياسات' },
        role: { en: 'The government’s analysts measure service performance and model demand.', ar: 'يقيس محللو الحكومة أداء الخدمات ويستشرفون الطلب.' },
        holds: { en: 'Reads anonymised service data', ar: 'يقرأ بيانات الخدمات بعد إخفاء الهوية' } },
      { id: 'officer', kind: 'human', x: 325, y: 140, icon: 'user', name: { en: 'Case officer', ar: 'موظف الملفات' },
        role: { en: 'Reviews every case the rules cannot settle and makes the decision.', ar: 'يراجع كل ملف لا تحسمه القواعد ويتخذ القرار.' },
        holds: { en: 'Sees the case the applications present', ar: 'يطّلع على الملف كما تعرضه التطبيقات' } },
      { id: 'px', kind: 'portworx', x: 150, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup, disaster recovery and data mobility for the e-services on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث وتنقل للبيانات للخدمات الإلكترونية على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'fa', kind: 'everpure', x: 500, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Case and register databases', ar: 'قواعد بيانات الملفات والسجلات' },
        role: { en: 'Low-latency block storage for the case and register databases, replicated synchronously to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات الملفات والسجلات، مع نسخ متماثل متزامن إلى موقع ثانٍ.' },
        holds: { en: 'Applications, decisions, records', ar: 'الطلبات والقرارات والسجلات' } },
      { id: 'fb', kind: 'everpure', x: 850, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Documents, analytics and backups', ar: 'الوثائق والتحليلات والنسخ الاحتياطية' },
        role: { en: 'Unified file and object storage for documents, the analytics data lake and backups.', ar: 'تخزين موحد للملفات والكائنات للوثائق وبحيرة بيانات التحليلات والنسخ الاحتياطية.' },
        holds: { en: 'Document images, analytics data, backup copies', ar: 'صور الوثائق وبيانات التحليل والنسخ الاحتياطية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second data centre', ar: 'مركز البيانات الثاني' }, products: ['flasharray-x', 'portworx'],
        role: { en: 'A synchronous replica of the records, and a standby for the e-services, so no application is lost if a site fails.', ar: 'نسخة متماثلة متزامنة من السجلات، وموقع احتياطي للخدمات الإلكترونية، فلا يُفقد أي طلب إذا تعطل أحد المواقع.' },
        holds: { en: 'Replica of records and container volumes', ar: 'نسخة متماثلة من السجلات ووحدات تخزين الحاويات' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } }
    ],
    steps: [
      { edges: [['citizen', 'eservice'], ['idp', 'eservice']], text: { en: 'The citizen signs in with the national digital identity, fills in the application and uploads the documents it asks for.', ar: 'يسجّل المواطن دخوله بالهوية الرقمية الوطنية، ويعبّئ الطلب ويرفع الوثائق المطلوبة.' } },
      { edges: [['eservice', 'px']], text: { en: 'The ministry’s e-service runs on Kubernetes. Portworx gives it persistent volumes, so the application is kept safely as the service scales up for a deadline.', ar: 'تعمل الخدمة الإلكترونية للجهة على Kubernetes. ويوفر لها Portworx وحدات تخزين دائمة، فيُحفظ الطلب بأمان بينما تتوسع الخدمة استعداداً لموعد نهائي.' } },
      { edges: [['eservice', 'case'], ['registers', 'case']], text: { en: 'The case application checks eligibility against other ministries’ registers through the data exchange, so the citizen does not submit the same certificates again.', ar: 'يتحقق تطبيق إدارة الملفات من الأهلية بالرجوع إلى سجلات الجهات الأخرى عبر منصة تبادل البيانات، فلا يُطلب من المواطن تقديم الشهادات نفسها مرة أخرى.' } },
      { edges: [['case', 'fa'], ['fa', 'case']], text: { en: 'The case and its history are read from and written to FlashArray//X. These transactions happen while the citizen is online, so they have to be fast on the busiest day.', ar: 'تُقرأ بيانات الملف وتاريخه وتُكتب على FlashArray//X. وتتم هذه المعاملات والمواطن متصل، لذا يجب أن تكون سريعة في أكثر الأيام ازدحاماً.' } },
      { edges: [['case', 'officer']], text: { en: 'Any case the rules cannot settle goes to a case officer, who decides. The applications and storage support the decision; they do not make it.', ar: 'يُحال أي ملف لا تحسمه القواعد إلى موظف الملفات الذي يتخذ القرار. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['case', 'eservice'], ['eservice', 'citizen']], text: { en: 'The decision and any licence or certificate are returned to the citizen in the portal, and recorded.', ar: 'تُعاد النتيجة وأي رخصة أو شهادة إلى المواطن في البوابة، وتُسجَّل.' } },
      { edges: [['fa', 'fb'], ['fb', 'analytics']], text: { en: 'Anonymised service data flows to FlashBlade//S, where the government’s analysts measure waiting times and model demand to improve the service and inform policy.', ar: 'تنتقل بيانات الخدمة بعد إخفاء الهوية إلى FlashBlade//S، حيث يقيس محللو الحكومة أوقات الانتظار ويستشرفون الطلب لتحسين الخدمة ودعم السياسات.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['fa', 'dr'], ['px', 'dr']], text: { en: 'Records replicate to a second data centre, Portworx protects the e-services and their data, and SafeMode keeps immutable snapshots. After an attack, services are restored from copies the attacker could not change.', ar: 'تُنسخ السجلات إلى مركز بيانات ثانٍ، ويحمي Portworx الخدمات الإلكترونية وبياناتها، ويحتفظ SafeMode بلقطات غير قابلة للتغيير. وبعد أي هجوم، تُستعاد الخدمات من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (government) */
  const STORIES = [
    { id: 'scottish-govt', kind: 'documented', portworx: true, region: { en: 'United Kingdom', ar: 'المملكة المتحدة' },
      customer: { en: 'Scottish Government, Agriculture and Rural Economy (ARE) Directorate', ar: 'الحكومة الاسكتلندية، مديرية الزراعة والاقتصاد الريفي (ARE)' },
      title: { en: 'Cloud-native public services, free to move between clouds with Portworx', ar: 'خدمات عامة سحابية أصلية تتنقل بحرية بين السحابات مع Portworx' },
      products: ['portworx', 'flasharray-x'],
      productsNote: { en: 'The story lists FlashArray (in use since 2015) and Portworx; the case study lists Portworx Enterprise.', ar: 'تذكر القصة FlashArray (قيد الاستخدام منذ 2015) وPortworx؛ وتذكر دراسة الحالة Portworx Enterprise.' },
      challenge: { en: 'The directorate assesses and pays around £750 million in subsidies a year. Its systems had to absorb spikes in web traffic as farmers’ application deadlines approached, and it wanted to follow the government’s cloud-first policy without being locked in to one cloud provider, although all its applications are stateful.', ar: 'تتولى المديرية تقييم ودفع إعانات تبلغ نحو 750 مليون جنيه إسترليني سنوياً. وكان على أنظمتها استيعاب ارتفاعات حركة الموقع مع اقتراب مواعيد تقديم طلبات المزارعين، وأرادت تطبيق سياسة الحكومة «السحابة أولاً» دون الارتهان لمزود سحابي واحد، رغم أن جميع تطبيقاتها ذات حالة.' },
      solution: { en: 'FlashArray runs in the primary data centre, and Portworx is a key pillar of the application development strategy, giving containerized applications and their data the freedom to move between clouds and on premises.', ar: 'يعمل FlashArray في مركز البيانات الرئيسي، ويمثل Portworx ركيزة أساسية في استراتيجية تطوير التطبيقات، إذ يمنح التطبيقات المعبأة في حاويات وبياناتها حرية التنقل بين السحابات والبيئة المحلية.' },
      results: [
        { en: 'A core application moved from on premises to AWS, then Azure, and back on premises in less than a minute and a half', ar: 'انتقل تطبيق أساسي من البيئة المحلية إلى AWS ثم إلى Azure وعاد إلى البيئة المحلية في أقل من دقيقة ونصف', src: 'ep-scottish-govt-pdf' },
        { en: 'Portworx rollout completed within two weeks', ar: 'اكتمل تطبيق Portworx خلال أسبوعين', src: 'ep-scottish-govt-pdf' },
        { en: 'An average of 20 hours per month saved, now focused on process efficiencies', ar: 'توفير 20 ساعة شهرياً في المتوسط، تُوجَّه الآن إلى رفع كفاءة العمليات', src: 'ep-scottish-govt' },
        { en: 'Downtime eliminated with non-disruptive upgrades, failover and replication', ar: 'القضاء على التوقف بفضل الترقيات دون انقطاع والتحويل التلقائي والنسخ المتماثل', src: 'ep-scottish-govt' }
      ],
      relevance: { en: 'A government directorate running deadline-driven citizen services as containers, with the data free to move between clouds: the cloud-native e-government pattern in this industry.', ar: 'مديرية حكومية تشغّل خدمات للمواطنين مرتبطة بمواعيد نهائية على الحاويات، مع حرية نقل البيانات بين السحابات، وهو نمط الحكومة الإلكترونية السحابية الأصلية في هذا القطاع.' },
      src: ['ep-scottish-govt', 'ep-scottish-govt-pdf'] },

    { id: 'apis-it', kind: 'documented', region: { en: 'Croatia', ar: 'كرواتيا' },
      customer: { en: 'APIS IT, IT services provider to the Croatian government', ar: 'APIS IT، مزود الخدمات التقنية للحكومة الكرواتية' },
      title: { en: 'Building a national government cloud', ar: 'بناء سحابة حكومية وطنية' },
      products: ['flasharray-x', 'flasharray-c', 'flasharray-e', 'flashblade-s'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//C, FlashArray//E, FlashBlade//S and Portworx; the story says APIS IT plans to use Portworx in its Kubernetes environment.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//C وFlashArray//E وFlashBlade//S وPortworx؛ وتذكر القصة أن APIS IT تخطط لاستخدام Portworx في بيئة Kubernetes لديها.' },
      challenge: { en: 'APIS IT runs nearly 90% of the government’s critical systems and develops Croatia’s government cloud. It needed consolidated, secure storage that could start small and grow with smart city and other workloads, with VMware and Oracle environments recoverable quickly after a natural disaster or ransomware attack.', ar: 'تشغّل APIS IT قرابة 90% من الأنظمة الحيوية للحكومة وتطوّر السحابة الحكومية في كرواتيا. واحتاجت إلى تخزين موحد وآمن يبدأ صغيراً وينمو مع أحمال المدن الذكية وغيرها، مع إمكانية استعادة بيئات VMware وOracle بسرعة بعد كارثة طبيعية أو هجوم فدية.' },
      solution: { en: 'FlashArray//X and FlashArray//C hold general data, FlashArray//E an active data repository and FlashBlade//S real-time analytics, used heavily by municipalities building smart city applications. Synchronous replication between two data centres protects the government cloud.', ar: 'يحتفظ FlashArray//X وFlashArray//C بالبيانات العامة، وFlashArray//E بمستودع بيانات نشط، وFlashBlade//S بالتحليلات الفورية التي تستخدمها البلديات بكثافة لبناء تطبيقات المدن الذكية. ويحمي النسخ المتماثل المتزامن بين مركزي بيانات السحابة الحكومية.' },
      results: [
        { en: '500 separate servers consolidated into two data centres that form the backbone of the government cloud', ar: 'دمج 500 خادم منفصل في مركزي بيانات يشكلان العمود الفقري للسحابة الحكومية', src: 'ep-apis-it' },
        { en: 'New cloud services provisioned in as little as 45 minutes, where it previously took days', ar: 'تجهيز خدمات سحابية جديدة في 45 دقيقة فقط، بعد أن كان ذلك يستغرق أياماً', src: 'ep-apis-it' },
        { en: 'All workloads can switch to an available data centre in less than a minute', ar: 'إمكانية تحويل جميع الأحمال إلى مركز بيانات متاح في أقل من دقيقة', src: 'ep-apis-it' },
        { en: '80% smaller storage footprint: three petabytes in six rack units, compared with three full racks before', ar: 'مساحة تخزين أصغر بنسبة 80%: ثلاثة بيتابايت في ست وحدات خزانة، مقارنة بثلاث خزائن كاملة سابقاً', src: 'ep-apis-it' }
      ],
      relevance: { en: 'A national government cloud serving registers, health systems, GIS and smart city analytics: the sovereign cloud and shared-services pattern in this industry.', ar: 'سحابة حكومية وطنية تخدم السجلات والأنظمة الصحية ونظم المعلومات الجغرافية وتحليلات المدن الذكية، وهو نمط السحابة السيادية والخدمات المشتركة في هذا القطاع.' },
      src: ['ep-apis-it', 'ep-apis-it-pdf'] },

    { id: 'la-ots', kind: 'documented', region: { en: 'United States', ar: 'الولايات المتحدة' },
      customer: { en: 'Louisiana Office of Technology Services (LA OTS)', ar: 'مكتب خدمات التكنولوجيا في ولاية لويزيانا (LA OTS)' },
      title: { en: 'Cyber resilience for a state’s shared public services', ar: 'المرونة السيبرانية للخدمات العامة المشتركة في الولاية' },
      products: ['flashblade-s', 'flasharray-x', 'flasharray-xl', 'flasharray-c', 'safemode', 'evergreen-one', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashBlade, FlashArray//X, FlashArray//XL, FlashArray//C, Evergreen//One, Evergreen//Forever and Pure1, with SafeMode Snapshots; backup software and orchestrated recovery are from partner Commvault.', ar: 'مدرجة في القصة: FlashBlade وFlashArray//X وFlashArray//XL وFlashArray//C وEvergreen//One وEvergreen//Forever وPure1، مع لقطات SafeMode؛ أما برامج النسخ الاحتياطي والتعافي المنسق فمن الشريك Commvault.' },
      challenge: { en: 'After a major cyberattack in 2019, the state’s shared IT provider, which serves agencies from education to SNAP and Medicaid, needed to recover large volumes of data faster. On legacy disk, refreshing its 11TB Medicaid database took up to 36 hours.', ar: 'بعد هجوم سيبراني كبير عام 2019، احتاج مزود الخدمات التقنية المشتركة في الولاية، الذي يخدم جهات من التعليم إلى برنامجي SNAP وMedicaid، إلى استعادة كميات كبيرة من البيانات بسرعة أكبر. وعلى الأقراص القديمة، كان تحديث قاعدة بيانات Medicaid بحجم 11 تيرابايت يستغرق حتى 36 ساعة.' },
      solution: { en: 'FlashBlade is the primary backup target for Commvault, with SafeMode Snapshots protecting the storage layer. FlashArray//C, //X and //XL were added for databases, file storage and long-term archives, protecting around 10,000 databases and 3,000 virtual machines.', ar: 'يعمل FlashBlade كوجهة النسخ الاحتياطي الرئيسية لبرنامج Commvault، مع لقطات SafeMode لحماية طبقة التخزين. وأُضيفت FlashArray//C و//X و//XL لقواعد البيانات وتخزين الملفات والأرشيف طويل الأمد، لحماية نحو 10,000 قاعدة بيانات و3,000 جهاز افتراضي.' },
      results: [
        { en: 'Recovery point objective shortened by 99% and recovery time objective by 92%', ar: 'تقليص هدف نقطة الاستعادة بنسبة 99% وهدف زمن الاستعادة بنسبة 92%', src: 'ep-la-ots' },
        { en: 'Database refreshes cut from up to 36 hours to 15 minutes', ar: 'تقليص زمن تحديث قواعد البيانات من 36 ساعة إلى 15 دقيقة', src: 'ep-la-ots' },
        { en: 'Zero downtime during storage upgrades and updates', ar: 'صفر توقف أثناء ترقيات التخزين وتحديثاته', src: 'ep-la-ots' }
      ],
      relevance: { en: 'Shared infrastructure behind benefits, health and education services, rebuilt for fast recovery after a real attack: the cyber resilience use case in this industry.', ar: 'بنية تحتية مشتركة تقف خلف خدمات الإعانات والصحة والتعليم، أُعيد بناؤها للتعافي السريع بعد هجوم فعلي، وهي حالة المرونة السيبرانية في هذا القطاع.' },
      src: ['ep-la-ots'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Shared national digital infrastructure', ar: 'بنية رقمية وطنية مشتركة' },
      text: { en: 'Governments build shared, reusable platforms, such as a national digital identity, instead of separate systems in every entity.', ar: 'تبني الحكومات منصات مشتركة قابلة لإعادة الاستخدام، مثل الهوية الرقمية الوطنية، بدلاً من أنظمة منفصلة في كل جهة.' },
      data: { en: 'More services depend on the same core data, so its availability and protection matter more.', ar: 'تعتمد خدمات أكثر على البيانات الأساسية نفسها، فتزداد أهمية إتاحتها وحمايتها.' }, src: ['wam-uaepass-2026'] },
    { h: 'mid', kind: 'indicative', title: { en: 'From digital to agentic government', ar: 'من الحكومة الرقمية إلى الحكومة الوكيلة' },
      text: { en: 'The UN E-Government Survey 2026 describes a shift towards intelligent systems that carry out tasks and help manage operations, with human oversight.', ar: 'يصف مسح الأمم المتحدة للحكومة الإلكترونية 2026 تحولاً نحو أنظمة ذكية تنفذ المهام وتساعد في إدارة العمليات، تحت إشراف بشري.' },
      data: { en: 'AI-ready data pipelines on national infrastructure, with clear audit of what each agent used.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي على بنية تحتية وطنية، مع تدقيق واضح لما استخدمه كل وكيل ذكي.' }, src: ['wam-losi-2026'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Proactive, once-only services', ar: 'خدمات استباقية تُقدَّم فيها البيانات مرة واحدة' },
      text: { en: 'Services start from life events and data the government already holds, rather than from forms.', ar: 'تنطلق الخدمات من أحداث الحياة ومن البيانات المتوفرة لدى الحكومة، لا من النماذج.' },
      data: { en: 'Fast, governed sharing between ministries, each keeping control of its own data.', ar: 'تبادل سريع ومحكوم بين الجهات، مع احتفاظ كل جهة بالتحكم في بياناتها.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Sovereign AI on national data', ar: 'ذكاء اصطناعي سيادي على البيانات الوطنية' },
      text: { en: 'Governments train and run their own models on national data, in national data centres.', ar: 'تدرّب الحكومات نماذجها وتشغّلها على البيانات الوطنية، في مراكز بيانات وطنية.' },
      data: { en: 'Large, protected data platforms with the throughput for training and the controls for public accountability.', ar: 'منصات بيانات كبيرة ومحمية، بإنتاجية تكفي للتدريب وضوابط تحقق المساءلة العامة.' } }
  ];

  return {
    id: 'government', reviewed: '2026-12-03',
    intro: {
      en: 'Governments deliver services to every citizen and business, connect ministries and keep national records for generations. The services, applications and decisions are the government’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected, sovereign and ready for AI.',
      ar: 'تقدم الحكومات خدماتها لكل مواطن ومنشأة، وتربط الجهات ببعضها، وتحفظ السجلات الوطنية للأجيال. الخدمات والتطبيقات والقرارات ملك للحكومة نفسها؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وسيادية وجاهزة للذكاء الاصطناعي.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
