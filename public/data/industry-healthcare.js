/* =====================================================================
   EVERPURE EXPERIENCE: HEALTHCARE & LIFE SCIENCES

   Content for the industry template (industry.js), reconciled with the client's Everpure
   Industry Content Master v1 (CM) on 3 December 2026. Every item declares its kind (see KINDS
   in data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Overview, the four key challenges, the eight use cases (ids, titles, order and technology
     baseline), the architecture scenario (nodes, flows and steps) and the three outlook
     horizons follow the CM. Supporting research (priorities, infrastructure challenges, data
     profile, requirements, outlook items) is our own and linked to its sources.
   - The hero keeps one third-party figure, re-verified on 3 December 2026: Dubai Health's
     37 high-priority AI initiatives (Government of Dubai Media Office, 19 May 2025).
   - Stories are published Everpure customer stories at healthcare organisations, all direct
     references to this industry: The University of Kansas Health System (named in the CM),
     Atlantic Health System, Intermountain Health and the Health 2030 Genome Center. Each page
     and case-study PDF was fetched on 3 December 2026; results are quoted as published, and a
     model is named only where the source names it. Dates are those printed on the case-study
     PDFs. No published Portworx implementation at a healthcare organisation was found.
   - Hospitals, research centres and their vendors own the clinical applications, AI models
     and decisions; clinical decisions belong to clinicians. Everpure provides the data
     infrastructure underneath them. No safety, regulatory or compliance certification is implied.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'dmo-dubai-health-2025': {
      title: 'Dubai Health CEO Shares Vision for People-First Inclusive and Innovative Care',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2025/may/19-05/dubai-health-ceo-shares-vision-for-people-first-inclusive-and-innovative-care', date: '2025-05-19', checked: '2026-12-03'
    },
    'dmo-genome-2023': {
      title: 'UAE president and Mohammed bin Rashid attend launch of ‘National Genome Strategy’',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2023/march/28-03/mohamed-bin-zayed-and-mohammed-bin-rashid', date: '2023-03-28', checked: '2026-12-03'
    },
    'dmo-nabidh-2023': {
      title: '382 health facilities part of Dubai Health Authority’s single electronic medical file initiative',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2023/January/25-01/Nabeed', date: '2023-01-25', checked: '2026-12-03'
    },
    'ep-kansas': {
      title: 'The University of Kansas Health System Expands the Boundaries of Medical Innovation',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/universityofkansashealthsystem.html', date: null, checked: '2026-12-03'
    },
    'ep-kansas-pdf': {
      title: 'Expanding Boundaries of Medical Innovation (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-university-of-kansas-health-system.pdf', date: '2023-01', checked: '2026-12-03'
    },
    'ep-atlantic': {
      title: 'A Prescription for 100% Uptime and Quality Patient Care',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/atlantic-health-system.html', date: null, checked: '2026-12-03'
    },
    'ep-atlantic-pdf': {
      title: 'A Prescription for 100% Uptime and Quality Patient Care (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-atlantic-health-system.pdf', date: '2024-04', checked: '2026-12-03'
    },
    'ep-intermountain': {
      title: 'Efficient Digital Foundation for Better Patient Care',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/intermountain-health.html', date: null, checked: '2026-12-03'
    },
    'ep-intermountain-pdf': {
      title: 'Efficient Digital Foundation for Better Patient Care (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-intermountain-health.pdf', date: '2024-04', checked: '2026-12-03'
    },
    'ep-health2030': {
      title: 'Health2030 Advances Genomic Research for Faster Diagnosis',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/health2030-genome-center.html', date: null, checked: '2026-12-03'
    },
    'ep-health2030-pdf': {
      title: 'Health2030 Advances Genomic Research for Faster Diagnosis (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-health2030-genome-center.pdf', date: '2023-02', checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'dubai-ai', viz: 'dots', value: 37, kind: 'context',
      label: { en: 'high-priority AI initiatives launched by Dubai Health under the Dubai AI Strategy for the Health Sector 2025 to 2028', ar: 'مبادرة ذات أولوية عالية في الذكاء الاصطناعي أطلقتها دبي الصحية ضمن استراتيجية دبي للذكاء الاصطناعي في القطاع الصحي 2025 إلى 2028' },
      src: ['dmo-dubai-health-2025'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the CM's four challenges, in order: the visible framework */
    key: [
      { icon: 'clock', title: { en: 'Continuous clinical system availability', ar: 'استمرارية إتاحة الأنظمة السريرية' },
        text: { en: 'Wards, emergency departments and theatres work around the clock. When the record or the imaging system is unavailable, care falls back to paper and downtime procedures.', ar: 'تعمل الأجنحة وأقسام الطوارئ وغرف العمليات على مدار الساعة، وإذا تعذّر الوصول إلى السجل الصحي أو نظام التصوير عادت الرعاية إلى الورق وإجراءات التوقف.' } },
      { icon: 'stack', title: { en: 'Growing imaging and research data', ar: 'تنامي بيانات التصوير والبحث العلمي' },
        text: { en: 'Higher-resolution scans, digital pathology and whole genome sequencing add large files every day, and they must stay retrievable for years.', ar: 'تضيف الصور الأعلى دقة وعلم الأمراض الرقمي وتسلسل الجينوم الكامل ملفات كبيرة كل يوم، ويجب أن تبقى قابلة للاسترجاع لسنوات.' } },
      { icon: 'shield', title: { en: 'Sensitive patient data protection', ar: 'حماية بيانات المرضى الحساسة' },
        text: { en: 'Health data is among the most sensitive personal data there is. Hospitals are frequent ransomware targets, and recovery depends on copies an attacker could not change.', ar: 'البيانات الصحية من أكثر البيانات الشخصية حساسية، والمستشفيات هدف متكرر لبرامج الفدية، ويعتمد التعافي على نسخ لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'aispark', title: { en: 'AI and high-performance research demand', ar: 'متطلبات الذكاء الاصطناعي والبحث عالي الأداء' },
        text: { en: 'Imaging AI, genomics and drug discovery need data delivered fast enough to keep GPU and HPC clusters busy, under the organisation’s research governance.', ar: 'يحتاج الذكاء الاصطناعي للتصوير والجينوم واكتشاف الأدوية إلى بيانات تصل بسرعة كافية لإبقاء مجموعات GPU والحوسبة عالية الأداء مشغولة، ضمن حوكمة البحث لدى المؤسسة.' } }
    ],
    priorities: [
      { icon: 'user', title: { en: 'More time with patients', ar: 'وقت أطول مع المرضى' },
        text: { en: 'Give clinicians the record, the images and the results when they open them, so time goes to care rather than waiting.', ar: 'تمكين الأطباء من الوصول إلى السجل والصور والنتائج عند فتحها، ليذهب الوقت إلى الرعاية لا إلى الانتظار.' } },
      { icon: 'network', title: { en: 'Connected care across providers', ar: 'رعاية متصلة بين مقدمي الخدمة' },
        text: { en: 'Share records between hospitals, clinics and national health information exchanges under agreed policies, so the record follows the patient.', ar: 'تبادل السجلات بين المستشفيات والعيادات ومنصات تبادل المعلومات الصحية الوطنية وفق سياسات متفق عليها، ليرافق السجل المريض أينما ذهب.' } },
      { icon: 'lab', title: { en: 'Precision medicine and research', ar: 'الطب الدقيق والبحث العلمي' },
        text: { en: 'Turn genomic, imaging and clinical data into research and personalised treatment, with consent and governance built in.', ar: 'تحويل البيانات الجينومية وبيانات التصوير والبيانات السريرية إلى أبحاث وعلاج مخصص، مع الموافقة والحوكمة منذ البداية.' } },
      { icon: 'aispark', title: { en: 'AI that supports clinicians', ar: 'ذكاء اصطناعي يدعم الأطباء' },
        text: { en: 'Introduce AI into diagnosis and operations under clinical governance, with clinicians making every clinical decision.', ar: 'إدخال الذكاء الاصطناعي في التشخيص والعمليات ضمن الحوكمة السريرية، مع بقاء كل قرار سريري بيد الطبيب.' } },
      { icon: 'shield', title: { en: 'Patient privacy and trust', ar: 'خصوصية المرضى والثقة' },
        text: { en: 'Health data is governed by national health data and residency rules, and patients expect it to be handled with care.', ar: 'تخضع البيانات الصحية لتشريعات وطنية للبيانات الصحية وإقامتها داخل الدولة، ويتوقع المرضى التعامل معها بعناية.' } }
    ],
    infra: [
      { icon: 'pulse', title: { en: 'Predictable response for the record', ar: 'استجابة ثابتة للسجل الصحي' },
        text: { en: 'EHR vendors set strict performance requirements, and every chart, order and note is a read or write while a clinician waits.', ar: 'يضع موردو أنظمة السجلات الصحية الإلكترونية متطلبات أداء صارمة، وكل فتح لملف أو طلب أو ملاحظة عملية قراءة أو كتابة والطبيب ينتظر.' } },
      { icon: 'clock', title: { en: 'Upgrades around the clock', ar: 'ترقيات في بيئة تعمل على مدار الساعة' },
        text: { en: 'There is no quiet night in a hospital, so refreshes and expansions have to be planned around care rather than the other way round.', ar: 'لا توجد ليلة هادئة في المستشفى، لذا يجب التخطيط للتحديثات والتوسعات حول الرعاية لا العكس.' } },
      { icon: 'alert', title: { en: 'Ransomware aimed at hospitals', ar: 'برامج فدية تستهدف المستشفيات' },
        text: { en: 'Downtime in a hospital is costly and visible, which makes it a target. Recovery plans need protected copies and rehearsed clinical downtime procedures.', ar: 'التوقف في المستشفى مكلف وظاهر، مما يجعله هدفاً. وتحتاج خطط التعافي إلى نسخ محمية وإجراءات توقف سريرية مجرَّبة.' } },
      { icon: 'layers', title: { en: 'Silos from decades of systems', ar: 'جزر بيانات من أنظمة عقود متتالية' },
        text: { en: 'The EHR, PACS, laboratory and departmental systems often sit on separate storage, and each refresh means a planned migration.', ar: 'كثيراً ما تعمل أنظمة السجل الصحي والتصوير والمختبر والأقسام على وحدات تخزين منفصلة، وكل تحديث يعني ترحيلاً مخططاً.' } },
      { icon: 'cube', title: { en: 'Cloud-native digital health', ar: 'الصحة الرقمية السحابية الأصلية' },
        text: { en: 'Patient apps, telehealth and research platforms are built on containers and Kubernetes, and still need persistent, protected data in the country.', ar: 'تُبنى تطبيقات المرضى والرعاية عن بُعد ومنصات البحث على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية داخل الدولة.' } }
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
        { icon: 'doc', label: { en: 'Electronic health records', ar: 'السجلات الصحية الإلكترونية' }, v: [3, 2, 3, 3] },
        { icon: 'camera', label: { en: 'Medical images', ar: 'الصور الطبية' }, v: [2, 3, 3, 3] },
        { icon: 'lab', label: { en: 'Genomic and research data', ar: 'البيانات الجينومية والبحثية' }, v: [2, 3, 3, 3] },
        { icon: 'antenna', label: { en: 'Connected device data', ar: 'بيانات الأجهزة المتصلة' }, v: [2, 3, 2, 3] },
        { icon: 'cube', label: { en: 'Digital health app data', ar: 'بيانات تطبيقات الصحة الرقمية' }, v: [2, 2, 2, 3] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM's eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'healthcare-01', kind: 'proposed', icon: 'doc', products: ['flasharray-x', 'flasharray-xl', 'activecluster', 'evergreen'],
      title: { en: 'Electronic Health Records (EHR)', ar: 'السجلات الصحية الإلكترونية (EHR)' },
      summary: { en: 'Better application availability and access to clinical data, for every chart, order and note.', ar: 'إتاحة أفضل للتطبيق ووصول أيسر إلى البيانات السريرية، في كل ملف وطلب وملاحظة.' },
      challenge: { en: 'Ensure responsive access to clinical records. The hospital’s EHR, from vendors such as Epic or Oracle Health, runs on databases that every clinician touches all day. The vendor sets performance requirements, and any slowdown or outage reaches the bedside.', ar: 'ضمان وصول سريع الاستجابة إلى السجلات السريرية. يعمل السجل الصحي الإلكتروني لدى المستشفى، من موردين مثل Epic أو Oracle Health، على قواعد بيانات يستخدمها كل طبيب طوال اليوم. ويحدد المورد متطلبات الأداء، وأي بطء أو انقطاع يصل أثره إلى سرير المريض.' },
      requirements: [
        { en: 'Low-latency databases', ar: 'قواعد بيانات منخفضة زمن الاستجابة' },
        { en: 'A configuration supported by the clinical platform vendor', ar: 'تكوين يدعمه مورد المنصة السريرية' },
        { en: 'Resilience, with replication between two sites', ar: 'قدرة على الصمود، مع نسخ متماثل بين موقعين' },
        { en: 'Upgrades and expansion planned around care, including at shift change and month end', ar: 'ترقيات وتوسعات مخططة حول الرعاية، بما في ذلك عند تبديل المناوبات ونهاية الشهر' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the EHR databases on performance-oriented all-flash block storage; the model and size follow the EHR vendor’s sizing.', ar: 'يستضيف قواعد بيانات السجل الصحي على تخزين كتل بالفلاش موجّه للأداء، ويتبع الطراز والحجم دراسة التحجيم لدى مورد السجل الصحي.' } },
        { p: 'flasharray-xl', how: { en: 'Where the estate is large, consolidates the EHR and its ancillary databases on the largest FlashArray.', ar: 'في البيئات الكبيرة، يجمع قواعد بيانات السجل الصحي والأنظمة المساندة على أكبر طرازات FlashArray.' } },
        { p: 'activecluster', how: { en: 'Replicates the clinical databases synchronously between two sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'ينسخ قواعد البيانات السريرية بشكل متزامن بين موقعين لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيق على المنظومة كاملة.' } },
        { p: 'evergreen', how: { en: 'Keeps the arrays current through planned, non-disruptive upgrades, under the contract’s terms.', ar: 'يُبقي المصفوفات محدّثة عبر ترقيات مخططة دون انقطاع، وفق شروط العقد.' } }
      ],
      value: [
        { en: 'The EHR gets a predictable response from its data, day and night', ar: 'يحصل السجل الصحي على استجابة ثابتة من بياناته، ليلاً ونهاراً' },
        { en: 'Fewer planned downtimes, so fewer shifts working on paper', ar: 'توقفات مخططة أقل، ومن ثم مناوبات أقل تعمل على الورق' }
      ] },

    { id: 'healthcare-02', kind: 'proposed', icon: 'camera', products: ['flasharray', 'flashblade-s', 'flashblade-e'],
      title: { en: 'Medical Imaging & PACS', ar: 'التصوير الطبي وأنظمة PACS' },
      summary: { en: 'Scalable imaging repositories and responsive retrieval for radiologists.', ar: 'مستودعات تصوير قابلة للتوسع واسترجاع سريع الاستجابة لأخصائيي الأشعة.' },
      challenge: { en: 'Manage growing MRI, CT and X-ray repositories. Every study adds large files to the hospital’s PACS and enterprise imaging archive; radiologists need them on screen quickly, and prior studies must stay retrievable for comparison.', ar: 'إدارة مستودعات متنامية لصور الرنين المغناطيسي والتصوير المقطعي والأشعة السينية. تضيف كل دراسة ملفات كبيرة إلى نظام PACS وأرشيف التصوير لدى المستشفى، ويحتاج أخصائيو الأشعة إلى عرضها بسرعة، ويجب أن تبقى الدراسات السابقة قابلة للاسترجاع للمقارنة.' },
      requirements: [
        { en: 'PACS-compatible storage', ar: 'تخزين متوافق مع نظام PACS' },
        { en: 'Parallel image retrieval by many workstations at once', ar: 'استرجاع متوازٍ للصور من محطات عمل عديدة في الوقت نفسه' },
        { en: 'An archive tier and retention policies', ar: 'طبقة أرشفة وسياسات احتفاظ' },
        { en: 'Low latency for the PACS database and image index', ar: 'زمن استجابة منخفض لقاعدة بيانات PACS وفهرس الصور' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Runs the PACS database and other transactional imaging workloads; the FlashArray model is chosen by sizing.', ar: 'يشغّل قاعدة بيانات PACS وغيرها من أحمال التصوير التشغيلية، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'flashblade-s', how: { en: 'Holds current image studies on scale-out file and object storage designed to serve many viewers in parallel.', ar: 'يحتفظ بدراسات التصوير الحالية على تخزين ملفات وكائنات قابل للتوسع أفقياً، مصمم لخدمة شاشات عرض عديدة بالتوازي.' } },
        { p: 'flashblade-e', how: { en: 'Keeps the long-term image archive online at scale, as a capacity-oriented tier.', ar: 'يُبقي أرشيف الصور طويل الأمد متاحاً على نطاق واسع، كطبقة موجّهة للسعة.' } }
      ],
      value: [
        { en: 'Radiologists spend their time reading images, not waiting for them to load', ar: 'يقضي أخصائيو الأشعة وقتهم في قراءة الصور لا في انتظار تحميلها' },
        { en: 'Prior studies stay online for comparison as the archive grows', ar: 'تبقى الدراسات السابقة متاحة للمقارنة مع نمو الأرشيف' }
      ] },

    { id: 'healthcare-03', kind: 'proposed', icon: 'aispark', products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'AI-Powered Diagnostics', ar: 'التشخيص المدعوم بالذكاء الاصطناعي' },
      summary: { en: 'Scalable training and inference infrastructure for the provider’s own imaging and clinical AI.', ar: 'بنية قابلة للتوسع للتدريب والاستدلال، لنماذج الذكاء الاصطناعي الخاصة بمقدم الرعاية في التصوير والدعم السريري.' },
      challenge: { en: 'Enable imaging AI and clinical support workloads. Hospitals and their partners train and validate models, for example for image triage or early warning of deterioration, on de-identified data that stays under the hospital’s governance. The models and their clinical use belong to the provider’s applications.', ar: 'تمكين أحمال الذكاء الاصطناعي للتصوير والدعم السريري. تدرّب المستشفيات وشركاؤها النماذج وتتحقق منها، مثل نماذج فرز الصور أو الإنذار المبكر بتدهور الحالة، على بيانات مجهولة الهوية تبقى تحت حوكمة المستشفى. وتعود النماذج واستخدامها السريري إلى تطبيقات مقدم الرعاية.' },
      requirements: [
        { en: 'GPU data throughput', ar: 'إنتاجية بيانات تواكب وحدات GPU' },
        { en: 'Access to model and training data', ar: 'وصول إلى بيانات النماذج والتدريب' },
        { en: 'Persistent workloads for the machine learning platform', ar: 'أحمال دائمة لمنصة تعلم الآلة' },
        { en: 'Controlled, versioned copies of de-identified training data', ar: 'نسخ مضبوطة ومرقّمة من بيانات التدريب مجهولة الهوية' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds training and validation data, including images, to the GPU servers.', ar: 'يغذي خوادم GPU ببيانات التدريب والتحقق، بما فيها الصور.' } },
        { p: 'airi', how: { en: 'Combines supported GPU compute with Everpure storage as integrated AI infrastructure; the configuration is selected per project.', ar: 'يجمع حوسبة GPU مدعومة مع تخزين Everpure في بنية متكاملة للذكاء الاصطناعي، ويُحدَّد التكوين لكل مشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent data services for the machine learning and inference platform on Kubernetes.', ar: 'يوفر خدمات بيانات دائمة لمنصة تعلم الآلة والاستدلال على Kubernetes.' } }
      ],
      value: [
        { en: 'Models are trained where the data is, under the hospital’s governance', ar: 'تُدرَّب النماذج حيث توجد البيانات، تحت حوكمة المستشفى' },
        { en: 'Training runs are less likely to be held back by data access', ar: 'يقل احتمال تأخر التدريب بسبب الوصول إلى البيانات' }
      ],
      note: { en: 'The models, their validation and their clinical use are the provider’s; clinicians make the decisions. Everpure provides the data infrastructure, and no clinical or regulatory certification is implied.', ar: 'النماذج والتحقق منها واستخدامها السريري تعود إلى مقدم الرعاية، والقرار للأطباء. وتوفر Everpure بنية البيانات، دون أي إيحاء باعتماد سريري أو تنظيمي.' } },

    { id: 'healthcare-04', kind: 'proposed', icon: 'lab', products: ['flashblade-s', 'flashblade-exa', 'airi'],
      title: { en: 'Genomics & Precision Medicine', ar: 'الجينوم والطب الدقيق' },
      summary: { en: 'Scalable research data processing for sequencing and precision medicine pipelines.', ar: 'معالجة قابلة للتوسع للبيانات البحثية في مسارات التسلسل الجيني والطب الدقيق.' },
      challenge: { en: 'Process large genomic datasets. Sequencers produce very large files, and bioinformatics pipelines read and write them many times. Volumes rise and fall with each study, and results must reach clinicians and researchers quickly.', ar: 'معالجة مجموعات بيانات جينومية كبيرة. تنتج أجهزة التسلسل ملفات ضخمة، وتقرؤها مسارات المعلوماتية الحيوية وتكتبها مرات عديدة. وترتفع الأحجام وتنخفض مع كل دراسة، ويجب أن تصل النتائج إلى الأطباء والباحثين بسرعة.' },
      requirements: [
        { en: 'Parallel file access for many pipeline jobs', ar: 'وصول متوازٍ إلى الملفات لعدد كبير من مهام المسارات' },
        { en: 'Metadata performance for millions of small and large files', ar: 'أداء عالٍ للبيانات الوصفية لملايين الملفات الصغيرة والكبيرة' },
        { en: 'Integration with HPC and GPU compute', ar: 'تكامل مع الحوسبة عالية الأداء ووحدات GPU' },
        { en: 'Long retention of raw and analysed data under research governance', ar: 'احتفاظ طويل بالبيانات الخام والمحللة وفق حوكمة البحث العلمي' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves sequencing and analysis data to the compute cluster on file and object storage.', ar: 'يقدّم بيانات التسلسل والتحليل إلى مجموعة الحوسبة عبر تخزين الملفات والكائنات.' } },
        { p: 'flashblade-exa', how: { en: 'For national or very large programmes only, provides storage at the scale of large AI and HPC clusters.', ar: 'للبرامج الوطنية أو الكبيرة جداً فقط، يوفر تخزيناً بحجم مجموعات الذكاء الاصطناعي والحوسبة عالية الأداء الكبيرة.' } },
        { p: 'airi', how: { en: 'Provides integrated AI infrastructure for GPU-accelerated genomic analysis, in a configuration selected per project.', ar: 'يوفر بنية متكاملة للذكاء الاصطناعي للتحليل الجينومي المسرَّع بوحدات GPU، بتكوين يُحدَّد لكل مشروع.' } },
        { p: 'evergreen-one', add: true, how: { en: 'Genomic capacity swings with each project. A subscription lets capacity follow demand, as the Health 2030 Genome Center reports doing with FlashBlade.', ar: 'تتقلب سعة البيانات الجينومية مع كل مشروع، ويتيح الاشتراك للسعة أن تتبع الطلب، كما يذكر Health 2030 Genome Center في تجربته مع FlashBlade.' } }
      ],
      value: [
        { en: 'Analysis results reach clinicians and researchers sooner', ar: 'تصل نتائج التحليل إلى الأطباء والباحثين في وقت أقرب' },
        { en: 'One data platform that grows with sequencing programmes', ar: 'منصة بيانات واحدة تنمو مع برامج التسلسل الجيني' }
      ] },

    { id: 'healthcare-05', kind: 'proposed', icon: 'pulse', products: ['flasharray', 'flashblade', 'portworx'],
      title: { en: 'Digital Hospitals & Connected Healthcare', ar: 'المستشفيات الرقمية والرعاية الصحية المتصلة' },
      summary: { en: 'Scalable infrastructure for connected devices, patient apps and telehealth.', ar: 'بنية قابلة للتوسع للأجهزة المتصلة وتطبيقات المرضى والرعاية عن بُعد.' },
      challenge: { en: 'Support connected devices and digital health applications. Bedside monitors, infusion pumps and wearables stream readings, while patient portals, telehealth and appointment services are built as containerised microservices that still hold appointments, messages and consultation data.', ar: 'دعم الأجهزة المتصلة وتطبيقات الصحة الرقمية. ترسل أجهزة المراقبة بجانب السرير ومضخات التسريب والأجهزة القابلة للارتداء قراءاتها باستمرار، فيما تُبنى بوابات المرضى والرعاية عن بُعد وخدمات المواعيد كخدمات مصغّرة في حاويات تظل تحتفظ بالمواعيد والرسائل وبيانات الاستشارات.' },
      requirements: [
        { en: 'Resilient databases for clinical and operational applications', ar: 'قواعد بيانات قادرة على الصمود للتطبيقات السريرية والتشغيلية' },
        { en: 'Repositories for IoT and device data', ar: 'مستودعات لبيانات إنترنت الأشياء والأجهزة' },
        { en: 'Persistent Kubernetes workloads', ar: 'أحمال Kubernetes دائمة' },
        { en: 'Backup and recovery for containerised services with their data', ar: 'نسخ احتياطي وتعافٍ للخدمات المعبأة في حاويات مع بياناتها' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Hosts the databases behind digital hospital applications; the model is chosen by sizing.', ar: 'يستضيف قواعد البيانات التي تعتمد عليها تطبيقات المستشفى الرقمي، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'Stores device readings, logs and other unstructured connected-health data on scale-out file and object storage.', ar: 'يخزّن قراءات الأجهزة والسجلات وغيرها من بيانات الصحة المتصلة غير المهيكلة على تخزين ملفات وكائنات قابل للتوسع أفقياً.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for patient apps and telehealth services on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً لتطبيقات المرضى وخدمات الرعاية عن بُعد على Kubernetes.' } }
      ],
      value: [
        { en: 'Digital teams release patient services without waiting for storage requests', ar: 'تطلق فرق التحول الرقمي خدمات المرضى دون انتظار طلبات التخزين' },
        { en: 'Device and application data grow on one platform rather than in silos', ar: 'تنمو بيانات الأجهزة والتطبيقات على منصة واحدة بدلاً من جزر منفصلة' }
      ] },

    { id: 'healthcare-06', kind: 'proposed', icon: 'network', products: ['flasharray', 'flashblade', 'fusion'],
      title: { en: 'National Health Data Platforms', ar: 'منصات البيانات الصحية الوطنية' },
      summary: { en: 'Simpler infrastructure operations and scalable repositories for shared health data.', ar: 'تشغيل أبسط للبنية التحتية ومستودعات قابلة للتوسع للبيانات الصحية المشتركة.' },
      challenge: { en: 'Support sharing and consolidation across providers. Health authorities connect hospitals and clinics through health information exchanges, such as Dubai’s NABIDH, and combine records, laboratory and registry data for population health and planning, under approved access policies.', ar: 'دعم تبادل البيانات ودمجها بين مقدمي الخدمة. تربط الجهات الصحية المستشفيات والعيادات عبر منصات تبادل المعلومات الصحية، مثل منصة نابض في دبي، وتجمع السجلات وبيانات المختبرات والسجلات الوطنية لأغراض صحة السكان والتخطيط، وفق سياسات وصول معتمدة.' },
      requirements: [
        { en: 'Approved interoperability services', ar: 'خدمات تشغيل بيني معتمدة' },
        { en: 'Data access policies', ar: 'سياسات للوصول إلى البيانات' },
        { en: 'Scalable storage for records and analytics data', ar: 'تخزين قابل للتوسع للسجلات وبيانات التحليل' },
        { en: 'Consistent data placement and protection policies across sites', ar: 'سياسات موحدة لتوزيع البيانات وحمايتها عبر المواقع' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Hosts the platform’s transactional databases, such as the exchange’s record index; the model is chosen by sizing.', ar: 'يستضيف قواعد البيانات التشغيلية للمنصة، مثل فهرس السجلات في منصة التبادل، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'Holds documents, images and analytics data on unified file and object storage.', ar: 'يحتفظ بالمستندات والصور وبيانات التحليل على تخزين موحد للملفات والكائنات.' } },
        { p: 'fusion', how: { en: 'Applies the same placement and protection policies across arrays and sites as a managed fleet.', ar: 'يطبق سياسات التوزيع والحماية نفسها عبر المصفوفات والمواقع كأسطول مُدار.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Discover and classify sensitive data in supported healthcare repositories.', ar: 'اكتشاف البيانات الحساسة وتصنيفها في مستودعات الرعاية الصحية المدعومة.' } }
      ],
      value: [
        { en: 'One operating model for storage across the platform’s sites', ar: 'نموذج تشغيل واحد للتخزين عبر مواقع المنصة' },
        { en: 'Repositories that grow as more providers join', ar: 'مستودعات تنمو مع انضمام مزيد من مقدمي الخدمة' }
      ],
      note: { en: 'Data sharing, consent and access decisions belong to the health authority and its approved services.', ar: 'قرارات تبادل البيانات والموافقة والوصول تعود إلى الجهة الصحية وخدماتها المعتمدة.' } },

    { id: 'healthcare-07', kind: 'proposed', icon: 'analytics', products: ['flashblade-exa', 'flashblade-s', 'airi', 'portworx'],
      title: { en: 'Pharmaceutical Research & Drug Discovery', ar: 'البحث الدوائي واكتشاف الأدوية' },
      summary: { en: 'Scalable research infrastructure and data access for simulation and AI.', ar: 'بنية بحثية قابلة للتوسع ووصول إلى البيانات لأغراض المحاكاة والذكاء الاصطناعي.' },
      challenge: { en: 'Support computational simulations and AI research. Drug discovery teams run molecular simulations, protein structure prediction and AI screening on shared GPU and HPC clusters, with large datasets read in parallel and long jobs that write regular checkpoints.', ar: 'دعم المحاكاة الحاسوبية وأبحاث الذكاء الاصطناعي. تجري فرق اكتشاف الأدوية محاكاة جزيئية وتنبؤاً ببنية البروتينات وفرزاً بالذكاء الاصطناعي على مجموعات مشتركة من وحدات GPU والحوسبة عالية الأداء، مع مجموعات بيانات كبيرة تُقرأ بالتوازي ومهام طويلة تكتب نقاط حفظ منتظمة.' },
      requirements: [
        { en: 'HPC and GPU integration', ar: 'تكامل مع الحوسبة عالية الأداء ووحدات GPU' },
        { en: 'Parallel datasets', ar: 'مجموعات بيانات تُقرأ بالتوازي' },
        { en: 'Checkpoint storage for long training and simulation runs', ar: 'تخزين لنقاط الحفظ في عمليات التدريب والمحاكاة الطويلة' },
        { en: 'Persistent data for research tools on Kubernetes', ar: 'بيانات دائمة لأدوات البحث على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade-exa', how: { en: 'For very large clusters only, provides storage at the scale of large AI and HPC environments.', ar: 'للمجموعات الكبيرة جداً فقط، يوفر تخزيناً بحجم بيئات الذكاء الاصطناعي والحوسبة عالية الأداء الكبيرة.' } },
        { p: 'flashblade-s', how: { en: 'Serves research datasets and checkpoints to the compute cluster for most research environments.', ar: 'يقدّم مجموعات البيانات البحثية ونقاط الحفظ لمجموعة الحوسبة في معظم البيئات البحثية.' } },
        { p: 'airi', how: { en: 'Provides integrated AI infrastructure for model training and screening, in a configuration selected per project.', ar: 'يوفر بنية متكاملة للذكاء الاصطناعي لتدريب النماذج والفرز، بتكوين يُحدَّد لكل مشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent data services for research notebooks, pipelines and tools on Kubernetes.', ar: 'يوفر خدمات بيانات دائمة لدفاتر البحث والمسارات والأدوات على Kubernetes.' } }
      ],
      value: [
        { en: 'Researchers spend less time waiting for data and more time on science', ar: 'يقضي الباحثون وقتاً أقل في انتظار البيانات ووقتاً أطول في العلم' },
        { en: 'One data platform from simulation to AI', ar: 'منصة بيانات واحدة من المحاكاة إلى الذكاء الاصطناعي' }
      ] },

    { id: 'healthcare-08', kind: 'proposed', icon: 'shield', products: ['safemode', 'activecluster', 'activedr', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Healthcare Cyber Resilience & Business Continuity', ar: 'الصمود السيبراني واستمرارية الأعمال في الرعاية الصحية' },
      summary: { en: 'Improved continuity and recovery readiness for the systems care depends on.', ar: 'استمرارية أفضل وجاهزية أعلى للتعافي في الأنظمة التي تعتمد عليها الرعاية.' },
      challenge: { en: 'Recover critical systems after cyber incidents or outages. If ransomware reaches clinical systems, the hospital falls back to downtime procedures and may divert patients. It needs to restore from data it can trust, starting with the record and imaging.', ar: 'استعادة الأنظمة الحيوية بعد الحوادث السيبرانية أو الانقطاعات. إذا وصلت برامج الفدية إلى الأنظمة السريرية، يعود المستشفى إلى إجراءات التوقف وقد يحوّل المرضى. ويحتاج إلى الاستعادة من بيانات يمكنه الوثوق بها، بدءاً بالسجل الصحي والتصوير.' },
      requirements: [
        { en: 'Protected backup', ar: 'نسخ احتياطي محمي' },
        { en: 'Replication to a second site', ar: 'نسخ متماثل إلى موقع ثانٍ' },
        { en: 'Tested clinical downtime procedures', ar: 'إجراءات توقف سريرية مجرَّبة' },
        { en: 'The same protection for containerised services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Keeps protected snapshots that, subject to platform and configuration, are designed to resist deletion or change; it complements independent backups.', ar: 'يحتفظ بلقطات محمية مصممة، وفق المنصة والتكوين، لمقاومة الحذف أو التغيير، وتُكمّل النسخ الاحتياطي المستقل.' } },
        { p: 'activecluster', how: { en: 'Replicates the most critical databases synchronously between two nearby sites, for storage-layer availability.', ar: 'ينسخ قواعد البيانات الأكثر أهمية بشكل متزامن بين موقعين متقاربين، لإتاحة طبقة التخزين.' } },
        { p: 'activedr', how: { en: 'Replicates asynchronously to a remote site for recovery; recovery points and times depend on the deployment.', ar: 'ينسخ بشكل غير متزامن إلى موقع بعيد للتعافي، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
        { p: 'portworx-backup', how: { en: 'Backs up and restores Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'portworx-dr', how: { en: 'Provides configured recovery of Kubernetes applications across clusters, subject to mode, licensing and prerequisites.', ar: 'يوفر تعافياً مُهيّأً لتطبيقات Kubernetes عبر المجموعات، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Eligible VMware and FlashArray cyber recovery, with orchestrated recovery into isolated environments.', ar: 'تعافٍ سيبراني لبيئات VMware وFlashArray المؤهلة، مع تعافٍ منسّق في بيئات معزولة.' } }
      ],
      value: [
        { en: 'Protected recovery points for clinical data, held apart from what an attacker can reach', ar: 'نقاط استعادة محمية للبيانات السريرية، بمعزل عما يستطيع المهاجم الوصول إليه' },
        { en: 'Recovery plans that can be rehearsed alongside clinical downtime procedures', ar: 'خطط تعافٍ يمكن التمرن عليها إلى جانب إجراءات التوقف السريرية' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (CM: medical imaging, healthcare-02)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). The layout reads as the imaging lifecycle:
     acquire (left), store (centre), read (right, top) and protect (right, bottom). */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'healthcare-02',
    title: { en: 'Medical imaging storage and retrieval', ar: 'تخزين الصور الطبية واسترجاعها' },
    scenario: { en: 'An anonymised, illustrative study moves through its lifecycle: it is acquired, stored and indexed, read by the radiologist and protected. The PACS and viewer are the hospital’s; Everpure holds the data.', ar: 'دراسة تصوير توضيحية مجهولة الهوية تمر بدورة حياتها: تُلتقط، ثم تُخزَّن وتُفهرَس، ثم يقرؤها أخصائي الأشعة، ثم تُحمى. نظام PACS والعارض ملك للمستشفى، وتحفظ Everpure البيانات.' },
    zones: [
      { label: { en: '1 Acquire: imaging department', ar: '1 الالتقاط: قسم التصوير' }, tone: 'site', x: 20, y: 75, w: 300, h: 310 },
      { label: { en: '2 Store: Everpure data layer', ar: '2 التخزين: طبقة بيانات Everpure' }, tone: 'data', x: 365, y: 145, w: 270, h: 325 },
      { label: { en: '3 Read: reporting', ar: '3 القراءة: إعداد التقارير' }, tone: 'human', x: 680, y: 145, w: 300, h: 130 },
      { label: { en: '4 Protect: recovery', ar: '4 الحماية: التعافي' }, tone: 'protect', x: 680, y: 345, w: 300, h: 130 }
    ],
    nodes: [
      { id: 'scan', kind: 'source', icon: 'camera', x: 170, y: 140,
        name: { en: 'Imaging modality', ar: 'جهاز التصوير' }, sub: { en: 'CT, MRI, X-ray', ar: 'مقطعي، رنين، أشعة' },
        role: { en: 'A CT, MRI or X-ray scanner produces the images the clinician ordered and sends them as a DICOM study.', ar: 'ينتج جهاز التصوير المقطعي أو الرنين المغناطيسي أو الأشعة السينية الصور التي طلبها الطبيب، ويرسلها دراسةً بصيغة DICOM.' },
        holds: { en: 'Image series of one study', ar: 'سلاسل صور دراسة واحدة' } },
      { id: 'pacs', kind: 'app', icon: 'layers', x: 170, y: 330,
        name: { en: 'PACS application', ar: 'تطبيق PACS' }, sub: { en: 'Hospital’s imaging system', ar: 'نظام التصوير لدى المستشفى' },
        role: { en: 'The hospital’s picture archiving and communication system indexes and manages medical images and routes them to storage.', ar: 'يفهرس نظام أرشفة الصور ونقلها لدى المستشفى الصور الطبية ويديرها ويوجهها إلى التخزين.' },
        holds: { en: 'Study index, metadata and image routing', ar: 'فهرس الدراسات والبيانات الوصفية وتوجيه الصور' } },
      { id: 'array', kind: 'everpure', icon: 'stack', x: 500, y: 220, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'PACS database', ar: 'قاعدة بيانات PACS' },
        role: { en: 'Holds the PACS database and other eligible transactional workloads; the model is chosen by sizing.', ar: 'يحتفظ بقاعدة بيانات PACS وغيرها من الأحمال التشغيلية المؤهلة، ويُحدَّد الطراز وفق دراسة التحجيم.' },
        holds: { en: 'Study index and metadata', ar: 'فهرس الدراسات والبيانات الوصفية' } },
      { id: 'blade', kind: 'everpure', icon: 'data', x: 500, y: 420, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Imaging repository', ar: 'مستودع الصور' },
        role: { en: 'An eligible imaging repository on scale-out file and object storage; the model and any archive tier are chosen by sizing.', ar: 'مستودع صور مؤهل على تخزين ملفات وكائنات قابل للتوسع أفقياً، ويُحدَّد الطراز وأي طبقة أرشفة وفق دراسة التحجيم.' },
        holds: { en: 'Image files of current and prior studies', ar: 'ملفات صور الدراسات الحالية والسابقة' } },
      { id: 'viewer', kind: 'app', icon: 'search', x: 830, y: 220,
        name: { en: 'Clinical viewer', ar: 'العارض السريري' }, sub: { en: 'Radiologist’s workstation', ar: 'محطة عمل أخصائي الأشعة' },
        role: { en: 'The hospital’s viewer, through which an authorised radiologist or clinician retrieves and reads the study. Reading and diagnosis belong to the clinician.', ar: 'عارض المستشفى الذي يسترجع من خلاله أخصائي الأشعة أو الطبيب المخوّل الدراسة ويقرؤها. والقراءة والتشخيص من مسؤولية الطبيب.' },
        holds: { en: 'Displays studies; stores nothing of its own', ar: 'يعرض الدراسات ولا يخزّن شيئاً منها' } },
      { id: 'backup', kind: 'protect', icon: 'shield', x: 830, y: 420, products: ['safemode'],
        name: { en: 'Protected recovery', ar: 'التعافي المحمي' }, sub: { en: 'Snapshots and backup', ar: 'لقطات ونسخ احتياطي' },
        role: { en: 'Configured snapshots and backup of the imaging repository, with SafeMode where the platform and configuration support it. The backup software and schedule are the hospital’s choice.', ar: 'لقطات ونسخ احتياطي مُهيّأة لمستودع الصور، مع SafeMode حيث تدعمه المنصة والتكوين. ويختار المستشفى برنامج النسخ الاحتياطي وجدوله.' },
        holds: { en: 'Recovery copies of the image repository', ar: 'نسخ التعافي لمستودع الصور' } }
    ],
    edges: [
      { id: 'e1', from: 'scan', to: 'pacs', label: { en: 'DICOM ingest', ar: 'استقبال DICOM' } },
      { id: 'e2', from: 'pacs', to: 'array', label: { en: 'Index and metadata', ar: 'الفهرس والبيانات الوصفية' } },
      { id: 'e3', from: 'pacs', to: 'blade', label: { en: 'Image data', ar: 'بيانات الصور' } },
      { id: 'e4', from: 'array', to: 'viewer', label: { en: 'Search', ar: 'البحث' } },
      { id: 'e5', from: 'blade', to: 'viewer', label: { en: 'Retrieve image', ar: 'استرجاع الصورة' } },
      { id: 'e6', from: 'blade', to: 'backup', label: { en: 'Recovery copy', ar: 'نسخة التعافي' } }
    ],
    steps: [
      { title: { en: 'Create study', ar: 'إنشاء الدراسة' },
        text: { en: 'An imaging device sends an anonymised, illustrative study to the PACS as DICOM images.', ar: 'يرسل جهاز التصوير دراسة توضيحية مجهولة الهوية إلى نظام PACS على شكل صور DICOM.' },
        nodes: ['scan', 'pacs'], edges: ['e1'] },
      { title: { en: 'Store and index', ar: 'التخزين والفهرسة' },
        text: { en: 'The PACS routes image data and metadata to compatible storage: the index to FlashArray and the images to FlashBlade.', ar: 'يوجّه نظام PACS بيانات الصور والبيانات الوصفية إلى تخزين متوافق: الفهرس إلى FlashArray والصور إلى FlashBlade.' },
        nodes: ['pacs', 'array', 'blade'], edges: ['e2', 'e3'] },
      { title: { en: 'Retrieve images', ar: 'استرجاع الصور' },
        text: { en: 'The authorised clinical viewer requests a study through the application: it searches the index, then retrieves the images for reading.', ar: 'يطلب العارض السريري المخوّل دراسة عبر التطبيق: يبحث في الفهرس ثم يسترجع الصور لقراءتها.' },
        nodes: ['array', 'blade', 'viewer'], edges: ['e4', 'e5'] },
      { title: { en: 'Protect data', ar: 'حماية البيانات' },
        text: { en: 'Configured backup and recovery policies protect the imaging repository with recovery copies kept apart from production.', ar: 'تحمي سياسات النسخ الاحتياطي والتعافي المُهيّأة مستودع الصور بنسخ تعافٍ منفصلة عن بيئة الإنتاج.' },
        nodes: ['blade', 'backup'], edges: ['e6'] }
    ],
    limitations: { en: 'PACS and DICOM compatibility, patient consent, privacy, clinical validation and clinical downtime procedures are separate requirements, owned by the hospital and its imaging vendor. The backup software, schedule and recovery objectives depend on each deployment, and the study shown is anonymised and illustrative.', ar: 'توافق PACS وDICOM وموافقة المرضى والخصوصية والتحقق السريري وإجراءات التوقف السريرية متطلبات مستقلة يتولاها المستشفى ومورد نظام التصوير. ويعتمد برنامج النسخ الاحتياطي وجدوله وأهداف التعافي على كل عملية نشر، والدراسة المعروضة توضيحية ومجهولة الهوية.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (healthcare, all direct) */
  const STORIES = [
    { id: 'kansas', kind: 'documented', scope: 'direct', date: '2023-01',
      region: { en: 'North America (Kansas City metro area)', ar: 'أمريكا الشمالية (منطقة كانساس سيتي الكبرى)' },
      customer: { en: 'The University of Kansas Health System', ar: 'The University of Kansas Health System' },
      title: { en: 'Faster Epic reports and database recovery in minutes', ar: 'تقارير Epic أسرع وتعافٍ لقواعد البيانات خلال دقائق' },
      products: ['flasharray-x', 'flasharray-c', 'safemode', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashArray//X, FlashArray//C, Evergreen//Forever and Pure1, with SafeMode snapshots described in the text.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وFlashArray//C وEvergreen//Forever وPure1، مع لقطات SafeMode الواردة في النص.' },
      challenge: { en: 'An academic medical centre treating complex conditions needed a storage foundation for growth and future threats. Performance, cost, ease of management and security were top considerations, and database recovery time put the hospital at risk in a cyber attack.', ar: 'احتاج مركز طبي أكاديمي يعالج الحالات المعقدة إلى أساس تخزين يدعم النمو ويواجه التهديدات المستقبلية. وكانت الأداء والكلفة وسهولة الإدارة والأمن أهم الاعتبارات، فيما كان زمن تعافي قواعد البيانات يعرّض المستشفى للخطر عند أي هجوم سيبراني.' },
      solution: { en: 'FlashArray//X supports the Epic Caché and SQL databases and 100 ancillary applications. FlashArray//C serves less demanding virtualised jobs and is the backup target, SafeMode snapshots add immutable copies, and Evergreen//Forever covers software and controller upgrades.', ar: 'يدعم FlashArray//X قواعد بيانات Epic Caché وSQL و100 تطبيق مساند. ويخدم FlashArray//C المهام الافتراضية الأقل تطلباً ويُستخدم وجهةً للنسخ الاحتياطي، وتضيف لقطات SafeMode نسخاً غير قابلة للتغيير، ويغطي Evergreen//Forever ترقيات البرمجيات ووحدات التحكم.' },
      results: [
        { en: '93% reduction in time to run Epic reports', ar: 'خفض زمن تشغيل تقارير Epic بنسبة 93%', src: 'ep-kansas' },
        { en: 'Slashes database recovery time to minutes, instead of days or hours', ar: 'تقليص زمن تعافي قواعد البيانات إلى دقائق، بدلاً من أيام أو ساعات', src: 'ep-kansas' },
        { en: 'Data center footprint reduced from five racks to half a rack', ar: 'تقلّصت المساحة في مركز البيانات من خمس خزائن إلى نصف خزانة', src: 'ep-kansas-pdf' }
      ],
      relevance: { en: 'Epic EHR databases and their protection at an academic health system: the EHR and cyber resilience use cases here.', ar: 'قواعد بيانات السجل الصحي Epic وحمايتها في منظومة صحية أكاديمية، وهو جوهر حالتي السجل الصحي والصمود السيبراني هنا.' },
      src: ['ep-kansas', 'ep-kansas-pdf'] },

    { id: 'atlantic', kind: 'documented', scope: 'direct', date: '2024-04',
      region: { en: 'North America (New Jersey, Pennsylvania and New York)', ar: 'أمريكا الشمالية (نيوجيرسي وبنسلفانيا ونيويورك)' },
      customer: { en: 'Atlantic Health System', ar: 'Atlantic Health System' },
      title: { en: 'Epic EHR, virtual desktops and imaging on one platform', ar: 'السجل الصحي Epic وأسطح المكتب الافتراضية والتصوير على منصة واحدة' },
      products: ['flasharray-x', 'flasharray-xl', 'flashblade', 'safemode', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//XL, FlashBlade, Evergreen//Forever and Pure1, with SafeMode snapshots described in the text.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//XL وFlashBlade وEvergreen//Forever وPure1، مع لقطات SafeMode الواردة في النص.' },
      challenge: { en: 'Clinicians needed uninterrupted access to patient records and other critical systems. The Epic EHR has stringent performance and security requirements that legacy storage could not meet, and the system set an uptime goal with protection from cyber threats.', ar: 'احتاج الأطباء إلى وصول دون انقطاع إلى سجلات المرضى وغيرها من الأنظمة الحيوية. وللسجل الصحي Epic متطلبات صارمة للأداء والأمن لم يستطع التخزين القديم تلبيتها، فوضعت المؤسسة هدفاً للإتاحة مع الحماية من التهديدات السيبرانية.' },
      solution: { en: 'Most of production runs on FlashArray, including Epic, virtual desktops, the interface engine, laboratory systems and PACS. Commvault writes backups to FlashBlade, SafeMode keeps immutable snapshots of the replicated copy, and Evergreen//Forever keeps the arrays current.', ar: 'تعمل معظم بيئة الإنتاج على FlashArray، بما فيها Epic وأسطح المكتب الافتراضية ومحرك التكامل وأنظمة المختبر ونظام PACS. ويكتب Commvault النسخ الاحتياطية على FlashBlade، ويحتفظ SafeMode بلقطات غير قابلة للتغيير من النسخة المتماثلة، ويُبقي Evergreen//Forever المصفوفات محدّثة.' },
      results: [
        { en: '100% uptime, including non-disruptive upgrades, exceeding Epic standards', ar: 'إتاحة بنسبة 100%، بما في ذلك الترقيات دون انقطاع، بما يتجاوز معايير Epic', src: 'ep-atlantic' },
        { en: 'One clinical report used to take eight hours, but now takes significantly less time', ar: 'تقرير سريري كان يستغرق ثماني ساعات بات يستغرق وقتاً أقل بكثير', src: 'ep-atlantic' },
        { en: 'FlashArray//XL will underpin a new VDI initiative that supports up to 7,000 concurrent users', ar: 'سيدعم FlashArray//XL مبادرة جديدة لأسطح المكتب الافتراضية تخدم ما يصل إلى 7,000 مستخدم متزامن', src: 'ep-atlantic' },
        { en: 'Pure1 “offers the three employees who oversee storage a glimpse into utilization and performance, as well as snapshot history”', ar: 'يمنح Pure1 الموظفين الثلاثة المشرفين على التخزين رؤية للاستخدام والأداء وسجل اللقطات', src: 'ep-atlantic' }
      ],
      relevance: { en: 'The EHR, imaging and ransomware recovery of a multi-hospital system on one platform: the core of this industry’s use cases.', ar: 'السجل الصحي والتصوير والتعافي من برامج الفدية لمنظومة مستشفيات متعددة على منصة واحدة، وهي جوهر حالات الاستخدام في هذا القطاع.' },
      src: ['ep-atlantic', 'ep-atlantic-pdf'] },

    { id: 'intermountain', kind: 'documented', scope: 'direct', date: '2024-04',
      region: { en: 'North America (western and central United States)', ar: 'أمريكا الشمالية (غرب الولايات المتحدة ووسطها)' },
      customer: { en: 'Intermountain Health', ar: 'Intermountain Health' },
      title: { en: 'Faster medical images across two regions', ar: 'صور طبية أسرع عبر منطقتين' },
      products: ['flasharray-x', 'flashblade', 'safemode', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashBlade, Evergreen//Forever and Pure1, with SafeMode snapshots described in the text.', ar: 'مدرجة في القصة: FlashArray//X وFlashBlade وEvergreen//Forever وPure1، مع لقطات SafeMode الواردة في النص.' },
      challenge: { en: 'Legacy spinning-disk storage struggled when pushed past 80% capacity, slowing clinical processes. Frequent upgrades needed complicated coordination between application teams and vendors and led to unnecessary downtime.', ar: 'كان التخزين القديم بالأقراص الدوارة يتعثر عند تجاوز 80% من سعته، مما أبطأ العمليات السريرية. وتطلبت الترقيات المتكررة تنسيقاً معقداً بين فرق التطبيقات والموردين، وأدت إلى توقفات غير ضرورية.' },
      solution: { en: 'FlashBlade serves the Picture Archiving and Communication System (PACS); FlashArray//X supports all other systems, from electronic medical records to billing and virtual workstations. SafeMode adds immutable snapshots, and Evergreen//Forever provides non-disruptive controller upgrades.', ar: 'يخدم FlashBlade نظام أرشفة الصور ونقلها (PACS)، ويدعم FlashArray//X جميع الأنظمة الأخرى، من السجلات الطبية الإلكترونية إلى الفوترة ومحطات العمل الافتراضية. ويضيف SafeMode لقطات غير قابلة للتغيير، ويوفر Evergreen//Forever ترقيات لوحدات التحكم دون انقطاع.' },
      results: [
        { en: 'Clinicians can fully load even the largest PACS images in five seconds or less, down from 20 seconds with spinning-disk storage', ar: 'يستطيع الأطباء تحميل أكبر صور PACS بالكامل في خمس ثوانٍ أو أقل، بعد أن كانت تستغرق 20 ثانية على الأقراص الدوارة', src: 'ep-intermountain' },
        { en: '7PB of data managed with just two full time employees', ar: 'إدارة 7 بيتابايت من البيانات بموظفَين اثنين فقط بدوام كامل', src: 'ep-intermountain' },
        { en: '“In the eight years since we’ve been on Everpure, we’ve had zero outages”', ar: '«خلال السنوات الثماني منذ انتقالنا إلى Everpure، لم نشهد أي انقطاع»', src: 'ep-intermountain' },
        { en: 'Storage footprint reduced from a full rack to just 3U, a 93% space savings, with power savings of over $37,000 annually', ar: 'تقلّصت مساحة التخزين من خزانة كاملة إلى 3U فقط، أي توفير 93% في المساحة، مع وفورات في الطاقة تتجاوز 37,000 دولار سنوياً', src: 'ep-intermountain' }
      ],
      relevance: { en: 'Imaging on FlashBlade and medical records on FlashArray at a large hospital system: the same split as the imaging architecture shown here.', ar: 'التصوير على FlashBlade والسجلات الطبية على FlashArray في منظومة مستشفيات كبيرة، وهو التقسيم نفسه المعروض في بنية التصوير هنا.' },
      src: ['ep-intermountain', 'ep-intermountain-pdf'] },

    { id: 'health2030', kind: 'documented', scope: 'direct', date: '2023-02',
      region: { en: 'Switzerland (EMEA)', ar: 'سويسرا (أوروبا والشرق الأوسط وأفريقيا)' },
      customer: { en: 'Health 2030 Genome Center', ar: 'Health 2030 Genome Center' },
      title: { en: 'Genomic analysis data available ten times faster', ar: 'بيانات التحليل الجينومي متاحة أسرع بعشر مرات' },
      products: ['flashblade', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashBlade, delivered via Evergreen//One, and Pure1.', ar: 'مدرجة في دراسة الحالة: FlashBlade عبر اشتراك Evergreen//One، وPure1.' },
      challenge: { en: 'The centre manages the platform clinicians use to analyse genomic data for diagnosis. A single sample can reach 200 GB, and storage needs can swing from zero to 200 TB and back, depending on the projects under way.', ar: 'يدير المركز المنصة التي يستخدمها الأطباء لتحليل البيانات الجينومية لأغراض التشخيص. وقد يصل حجم العينة الواحدة إلى 200 غيغابايت، وقد تتقلب احتياجات التخزين من الصفر إلى 200 تيرابايت وبالعكس، تبعاً للمشاريع الجارية.' },
      solution: { en: 'After a two-month proof of concept, the centre chose FlashBlade delivered through an Evergreen//One subscription, so capacity follows changing needs, with Pure1 for day-to-day management.', ar: 'بعد إثبات مفهوم استمر شهرين، اختار المركز FlashBlade عبر اشتراك Evergreen//One، لتتبع السعة الاحتياجات المتغيرة، مع Pure1 للإدارة اليومية.' },
      results: [
        { en: '10x faster availability of analysis data to the clinical genomic community', ar: 'إتاحة بيانات التحليل لمجتمع الجينوم السريري أسرع بعشر مرات', src: 'ep-health2030' },
        { en: '2x faster transfers of large data from the DNA sequencing platform to researchers', ar: 'نقل البيانات الكبيرة من منصة تسلسل الحمض النووي إلى الباحثين أسرع بمرتين', src: 'ep-health2030' },
        { en: 'Less time spent on storage management and administration', ar: 'وقت أقل في إدارة التخزين وتشغيله', src: 'ep-health2030' },
        { en: '“We don’t have to pay for 500TB of data on a permanent basis, which we only use occasionally”', ar: '«لم نعد مضطرين إلى الدفع بشكل دائم مقابل 500 تيرابايت من البيانات لا نستخدمها إلا أحياناً»', src: 'ep-health2030-pdf' }
      ],
      relevance: { en: 'Genomic data that clinicians use for diagnosis, with volumes that change by project: the profile of the genomics use case here.', ar: 'بيانات جينومية يعتمد عليها الأطباء في التشخيص، بأحجام تتغير بحسب المشروع، وهو ملف حالة الجينوم والطب الدقيق هنا.' },
      src: ['ep-health2030', 'ep-health2030-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting the CM horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Records that follow the patient', ar: 'سجلات ترافق المريض' },
      text: { en: 'National and emirate-level exchanges, such as Dubai’s NABIDH, connect more hospitals and clinics, so a patient’s record is available wherever they are treated.', ar: 'تربط منصات التبادل الوطنية وعلى مستوى الإمارات، مثل منصة نابض في دبي، مزيداً من المستشفيات والعيادات، ليكون سجل المريض متاحاً أينما عولج.' },
      data: { en: 'More clinical data exchanged between providers, and higher expectations of availability for the EHR.', ar: 'مزيد من البيانات السريرية المتبادلة بين مقدمي الخدمة، وتوقعات أعلى لإتاحة السجل الصحي.' }, src: ['dmo-nabidh-2023'] },
    { h: 'near', kind: 'indicative', title: { en: 'Enterprise imaging and digital pathology', ar: 'التصوير المؤسسي وعلم الأمراض الرقمي' },
      text: { en: 'More departments, including pathology, move to digital images in one enterprise archive.', ar: 'تنتقل أقسام أكثر، منها علم الأمراض، إلى الصور الرقمية في أرشيف مؤسسي واحد.' },
      data: { en: 'Much larger image volumes that must stay quick to open and online for years.', ar: 'أحجام صور أكبر بكثير يجب أن تبقى سريعة الفتح ومتاحة لسنوات.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI in clinical workflows, under clinician control', ar: 'الذكاء الاصطناعي في المسارات السريرية، تحت إشراف الأطباء' },
      text: { en: 'Health systems roll out AI for triage, diagnosis support and operations, with clinicians making the decisions.', ar: 'تطبّق المنظومات الصحية الذكاء الاصطناعي في الفرز ودعم التشخيص والعمليات، مع بقاء القرار للأطباء.' },
      data: { en: 'Governed, AI-ready data pipelines that keep patient data under the provider’s control.', ar: 'مسارات بيانات محوكمة وجاهزة للذكاء الاصطناعي تُبقي بيانات المرضى تحت سيطرة مقدم الرعاية.' }, src: ['dmo-dubai-health-2025'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Shared research computing', ar: 'حوسبة بحثية مشتركة' },
      text: { en: 'Hospitals, universities and pharmaceutical partners share GPU and HPC capacity for imaging AI, genomics and drug discovery.', ar: 'تتشارك المستشفيات والجامعات وشركاء القطاع الدوائي قدرات GPU والحوسبة عالية الأداء للذكاء الاصطناعي في التصوير والجينوم واكتشاف الأدوية.' },
      data: { en: 'Parallel datasets and checkpoints that have to reach the compute quickly and stay under research governance.', ar: 'مجموعات بيانات متوازية ونقاط حفظ يجب أن تصل إلى الحوسبة بسرعة وأن تبقى ضمن حوكمة البحث.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Health data services across providers', ar: 'خدمات بيانات صحية بين مقدمي الرعاية' },
      text: { en: 'Providers and health authorities explore shared, governed data services for care and research across organisations.', ar: 'يستكشف مقدمو الرعاية والجهات الصحية خدمات بيانات مشتركة ومحوكمة للرعاية والبحث عبر المؤسسات.' },
      data: { en: 'Placement, access and protection policies applied consistently across many sites and data owners.', ar: 'سياسات للتوزيع والوصول والحماية تُطبَّق بشكل موحد عبر مواقع ومالكي بيانات متعددين.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Genomic medicine at population scale', ar: 'الطب الجينومي على مستوى السكان' },
      text: { en: 'National genome programmes, such as the UAE’s National Genome Strategy, bring genomic insight into everyday prevention and treatment.', ar: 'تُدخل برامج الجينوم الوطنية، مثل الاستراتيجية الوطنية للجينوم في دولة الإمارات، المعرفة الجينومية في الوقاية والعلاج اليومي.' },
      data: { en: 'Very large, long-lived genomic data sets, kept in the country and linked to care under consent and governance.', ar: 'مجموعات بيانات جينومية ضخمة وطويلة الأمد، تُحفظ داخل الدولة وترتبط بالرعاية وفق الموافقة والحوكمة.' }, src: ['dmo-genome-2023'] }
  ];

  return {
    id: 'healthcare', reviewed: '2026-12-03',
    intro: {
      en: 'Data infrastructure supporting clinical applications, imaging, research and healthcare service continuity.',
      ar: 'بنية بيانات تدعم التطبيقات السريرية والتصوير الطبي والبحث العلمي واستمرارية خدمات الرعاية الصحية.'
    },
    sources: SOURCES, stats: STATS,
    challenges: CHALLENGES,
    useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Modernise EHR and imaging repositories.', ar: 'تحديث مستودعات السجلات الصحية الإلكترونية والصور الطبية.' },
      mid: { en: 'Scale governed clinical AI and research pipelines.', ar: 'توسيع مسارات الذكاء الاصطناعي السريري والبحث العلمي ضمن إطار محوكم.' },
      long: { en: 'Explore integrated precision medicine and multi-provider data services.', ar: 'استكشاف الطب الدقيق المتكامل وخدمات البيانات المشتركة بين مقدمي الرعاية.' }
    },
    outlook: OUTLOOK
  };
});
