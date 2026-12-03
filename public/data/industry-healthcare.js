/* =====================================================================
   EVERPURE EXPERIENCE: HEALTHCARE & LIFE SCIENCES

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by the Government of Dubai Media Office
     (releases from Dubai Health and the Emirates Genome Council) and link to their source.
   - The stories are published Everpure implementations at healthcare organisations (searched
     3 December 2026): two hospital systems (EHR, virtual desktops, imaging) and a genome
     centre. Their results are quoted from Everpure's own customer pages and case-study PDFs.
     No published Portworx implementation at a healthcare organisation was found.
   - Hospitals, research centres and their vendors own the clinical applications, AI models
     and decisions; clinical decisions belong to clinicians. Everpure provides the data
     infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'dmo-epic-2025': {
      title: 'Dubai Health earns highest Epic Gold Stars rating for its Electronic Medical Record system',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2025/september/17-09/dubai-health-earns-highest-epic-gold-stars-rating-for-its-electronic-medical-record-system', date: '2025-09-17', checked: '2026-12-03'
    },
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
    'ep-atlantic': {
      title: 'A Prescription for 100% Uptime and Quality Patient Care',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/atlantic-health-system.html', date: null, checked: '2026-12-03'
    },
    'ep-atlantic-pdf': {
      title: 'A Prescription for 100% Uptime and Quality Patient Care (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-atlantic-health-system.pdf', date: null, checked: '2026-12-03'
    },
    'ep-intermountain': {
      title: 'Efficient Digital Foundation for Better Patient Care',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/intermountain-health.html', date: null, checked: '2026-12-03'
    },
    'ep-intermountain-pdf': {
      title: 'Efficient Digital Foundation for Better Patient Care (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-intermountain-health.pdf', date: null, checked: '2026-12-03'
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
    { id: 'epic-level10', viz: 'ring', value: 95, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'is the bar Dubai Health’s electronic medical record cleared for Epic’s highest rating, Level 10, in 2025: more than 95% of Gold Star features in use', ar: 'هو الحد الذي تجاوزه السجل الطبي الإلكتروني في دبي الصحية لنيل أعلى تصنيف من Epic، المستوى العاشر، في 2025: استخدام أكثر من 95% من ميزات النجوم الذهبية' },
      src: ['dmo-epic-2025'] },
    { id: 'dubai-ai', viz: 'dots', value: 37, kind: 'context',
      label: { en: 'high-priority AI initiatives launched by Dubai Health under the Dubai AI Strategy for the Health Sector 2025 to 2028', ar: 'مبادرة ذات أولوية عالية في الذكاء الاصطناعي أطلقتها دبي الصحية ضمن استراتيجية دبي للذكاء الاصطناعي في القطاع الصحي 2025 إلى 2028' },
      src: ['dmo-dubai-health-2025'] },
    { id: 'uae-genomes', viz: 'count', value: 400, approx: true, unit: { en: 'thousand', ar: 'ألف' }, kind: 'context',
      label: { en: 'citizens’ whole genome sequencing data held in the Emirati Genome Programme database when the National Genome Strategy launched in 2023', ar: 'مواطن تضم قاعدة بيانات البرنامج الإماراتي للجينوم بيانات تسلسل جينومهم الكامل، عند إطلاق الاستراتيجية الوطنية للجينوم في 2023' },
      src: ['dmo-genome-2023'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'user', title: { en: 'More time with patients', ar: 'وقت أطول مع المرضى' },
        text: { en: 'Give clinicians the record, the images and the results the moment they open them, so time goes to care rather than waiting.', ar: 'تمكين الأطباء من الوصول إلى السجل والصور والنتائج لحظة فتحها، ليذهب الوقت إلى الرعاية لا إلى الانتظار.' } },
      { icon: 'network', title: { en: 'Connected care across providers', ar: 'رعاية متصلة بين مقدمي الخدمة' },
        text: { en: 'Share records safely between hospitals, clinics and national health information exchanges, so the record follows the patient.', ar: 'تبادل السجلات بأمان بين المستشفيات والعيادات ومنصات تبادل المعلومات الصحية الوطنية، ليرافق السجل المريض أينما ذهب.' } },
      { icon: 'lab', title: { en: 'Precision medicine and research', ar: 'الطب الدقيق والبحث العلمي' },
        text: { en: 'Turn genomic, imaging and clinical data into research and personalised treatment, with consent and governance built in.', ar: 'تحويل البيانات الجينومية وبيانات التصوير والبيانات السريرية إلى أبحاث وعلاج مخصص، مع الموافقة والحوكمة منذ البداية.' } },
      { icon: 'aispark', title: { en: 'AI that supports clinicians', ar: 'ذكاء اصطناعي يدعم الأطباء' },
        text: { en: 'Introduce AI into diagnosis and operations under clinical governance, with clinicians making every clinical decision.', ar: 'إدخال الذكاء الاصطناعي في التشخيص والعمليات ضمن الحوكمة السريرية، مع بقاء كل قرار سريري بيد الطبيب.' } },
      { icon: 'shield', title: { en: 'Patient privacy and trust', ar: 'خصوصية المرضى والثقة' },
        text: { en: 'Health data is among the most sensitive personal data there is, and is governed by national health data and residency rules.', ar: 'البيانات الصحية من أكثر البيانات الشخصية حساسية، وتخضع لتشريعات وطنية للبيانات الصحية وإقامتها داخل الدولة.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Care never stops', ar: 'الرعاية لا تتوقف' },
        text: { en: 'Wards, emergency departments and theatres work around the clock. When the record is down, care falls back to paper, and upgrades cannot interrupt it.', ar: 'تعمل الأجنحة وأقسام الطوارئ وغرف العمليات على مدار الساعة. وإذا توقف السجل عادت الرعاية إلى الورق، ولا يجوز أن تقطعها الترقيات.' } },
      { icon: 'pulse', title: { en: 'Predictable response for the record', ar: 'استجابة ثابتة للسجل الصحي' },
        text: { en: 'EHR vendors set strict performance requirements, and every chart, order and note is a read or write while a clinician waits.', ar: 'يضع موردو أنظمة السجلات الصحية الإلكترونية متطلبات أداء صارمة، وكل فتح لملف أو طلب أو ملاحظة عملية قراءة أو كتابة والطبيب ينتظر.' } },
      { icon: 'stack', title: { en: 'Imaging and genomic data growth', ar: 'نمو بيانات التصوير والجينوم' },
        text: { en: 'Higher-resolution scans and whole genome sequencing add large files every day, and they must stay retrievable for years.', ar: 'تضيف الصور الأعلى دقة وتسلسل الجينوم الكامل ملفات كبيرة كل يوم، ويجب أن تبقى قابلة للاسترجاع لسنوات.' } },
      { icon: 'alert', title: { en: 'Ransomware aimed at hospitals', ar: 'برامج فدية تستهدف المستشفيات' },
        text: { en: 'Hospitals are a frequent target because downtime is so costly. Recovery has to be fast and from copies an attacker could not change.', ar: 'المستشفيات هدف متكرر لأن كلفة التوقف فيها عالية جداً. ويجب أن يكون التعافي سريعاً ومن نسخ لم يتمكن المهاجم من تغييرها.' } },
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
        { icon: 'grid', label: { en: 'Clinician virtual desktops', ar: 'أسطح المكتب الافتراضية للأطباء' }, v: [3, 1, 1, 2] },
        { icon: 'cube', label: { en: 'Digital health app data', ar: 'بيانات تطبيقات الصحة الرقمية' }, v: [2, 2, 2, 3] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'ehr', icon: 'doc', kind: 'proposed', products: ['flasharray-x', 'evergreen-forever', 'pure1'],
      title: { en: 'Electronic health record databases', ar: 'قواعد بيانات السجلات الصحية الإلكترونية' },
      summary: { en: 'The database behind every chart, order and note, fast and available at every hour of care.', ar: 'قاعدة البيانات التي تقف خلف كل ملف وطلب وملاحظة، سريعة ومتاحة في كل ساعة من ساعات الرعاية.' },
      challenge: { en: 'The hospital’s EHR, from vendors such as Epic or Oracle Health, runs on a database that every clinician touches all day. Its vendor sets performance requirements, and any slowdown or outage reaches the bedside.', ar: 'يعمل السجل الصحي الإلكتروني لدى المستشفى، من موردين مثل Epic أو Oracle Health، على قاعدة بيانات يستخدمها كل طبيب طوال اليوم. ويضع المورد متطلبات الأداء، وأي بطء أو انقطاع يصل أثره إلى سرير المريض.' },
      requirements: [
        { en: 'Consistently low latency that meets the EHR vendor’s requirements, including at shift change and month end', ar: 'زمن استجابة منخفض وثابت يلبي متطلبات مورد السجل الصحي، بما في ذلك عند تبديل المناوبات ونهاية الشهر' },
        { en: 'Continuous availability, with replication between two sites', ar: 'إتاحة مستمرة مع النسخ المتماثل بين موقعين' },
        { en: 'Upgrades and expansion without planned downtime', ar: 'ترقيات وتوسعات دون توقف مخطط' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the EHR database on all-flash block storage, with synchronous replication between two sites and instant copies for reporting and testing.', ar: 'يستضيف قاعدة بيانات السجل الصحي على تخزين كتل بالفلاش بالكامل، مع نسخ متماثل متزامن بين موقعين ونسخ فورية لأغراض التقارير والاختبار.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, so a refresh never needs an EHR downtime window.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، فلا يحتاج أي تحديث إلى نافذة توقف للسجل الصحي.' } },
        { p: 'pure1', how: { en: 'Shows performance and capacity trends, so the team can plan ahead of growth and new hospitals joining.', ar: 'يعرض اتجاهات الأداء والسعة، ليخطط الفريق مسبقاً للنمو وانضمام مستشفيات جديدة.' } }
      ],
      value: [
        { en: 'The hospital’s EHR gets a predictable response from its data, day and night', ar: 'يحصل السجل الصحي لدى المستشفى على استجابة ثابتة من بياناته، ليلاً ونهاراً' },
        { en: 'Fewer planned downtimes, so fewer shifts working on paper', ar: 'توقفات مخططة أقل، ومن ثم مناوبات أقل تعمل على الورق' }
      ] },

    { id: 'imaging', icon: 'camera', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'flashblade-e'],
      title: { en: 'Medical imaging and PACS', ar: 'التصوير الطبي وأنظمة أرشفة الصور (PACS)' },
      summary: { en: 'Large images that open in seconds for the radiologist, and stay available for years.', ar: 'صور كبيرة تُفتح في ثوانٍ لأخصائي الأشعة، وتبقى متاحة لسنوات.' },
      challenge: { en: 'Every CT, MRI and digital pathology study adds large files to the hospital’s PACS and enterprise imaging archive. Radiologists need them on screen quickly, and prior studies must be retrievable for comparison.', ar: 'تضيف كل دراسة تصوير مقطعي أو رنين مغناطيسي أو علم أمراض رقمي ملفات كبيرة إلى نظام PACS وأرشيف التصوير لدى المستشفى. ويحتاج أخصائيو الأشعة إلى عرضها بسرعة، ويجب أن تبقى الدراسات السابقة قابلة للاسترجاع للمقارنة.' },
      requirements: [
        { en: 'High throughput for large image files, read by many workstations at once', ar: 'إنتاجية عالية لملفات الصور الكبيرة، تقرؤها محطات عمل عديدة في الوقت نفسه' },
        { en: 'Low latency for the PACS database and image cache', ar: 'زمن استجابة منخفض لقاعدة بيانات PACS وذاكرة الصور المؤقتة' },
        { en: 'Long retention at scale, without moving images to slow tiers', ar: 'احتفاظ طويل على نطاق واسع، دون نقل الصور إلى طبقات تخزين بطيئة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Stores current images on unified file and object storage that serves many viewers at once.', ar: 'يخزّن الصور الحالية على تخزين موحد للملفات والكائنات يخدم عدداً كبيراً من شاشات العرض في الوقت نفسه.' } },
        { p: 'flasharray-x', how: { en: 'Runs the PACS database and image cache with consistently low latency.', ar: 'يشغّل قاعدة بيانات PACS وذاكرة الصور المؤقتة بزمن استجابة منخفض وثابت.' } },
        { p: 'flashblade-e', how: { en: 'Keeps the long-term image archive online at scale.', ar: 'يُبقي أرشيف الصور طويل الأمد متاحاً على نطاق واسع.' } }
      ],
      value: [
        { en: 'Radiologists spend their time reading images, not waiting for them to load', ar: 'يقضي أخصائيو الأشعة وقتهم في قراءة الصور لا في انتظار تحميلها' },
        { en: 'Prior studies stay online for comparison, however old', ar: 'تبقى الدراسات السابقة متاحة للمقارنة مهما كان عمرها' }
      ] },

    { id: 'clinician-vdi', icon: 'grid', kind: 'proposed', products: ['flasharray-xl', 'evergreen-forever', 'pure1'],
      title: { en: 'Virtual desktops for clinicians', ar: 'أسطح مكتب افتراضية للأطباء' },
      summary: { en: 'A clinician’s desktop that follows them from ward to clinic, and logs in quickly at every shift change.', ar: 'سطح مكتب يرافق الطبيب من الجناح إلى العيادة، ويسجّل الدخول بسرعة عند كل تبديل للمناوبة.' },
      challenge: { en: 'Clinicians move between shared workstations all day. Thousands of virtual desktops start at once at shift change, and a slow login delays care.', ar: 'يتنقل الأطباء بين محطات عمل مشتركة طوال اليوم. وتبدأ آلاف أسطح المكتب الافتراضية معاً عند تبديل المناوبات، وأي بطء في تسجيل الدخول يؤخر الرعاية.' },
      requirements: [
        { en: 'Consistent performance during login storms at shift change', ar: 'أداء ثابت أثناء ذروة تسجيل الدخول عند تبديل المناوبات' },
        { en: 'Scale for thousands of concurrent users on one platform', ar: 'قابلية التوسع لآلاف المستخدمين المتزامنين على منصة واحدة' },
        { en: 'Expansion and upgrades without disrupting clinical sessions', ar: 'توسعات وترقيات دون تعطيل الجلسات السريرية' }
      ],
      fit: [
        { p: 'flasharray-xl', how: { en: 'Consolidates thousands of virtual desktops on a single large all-flash array.', ar: 'يجمع آلاف أسطح المكتب الافتراضية على مصفوفة فلاش واحدة كبيرة.' } },
        { p: 'evergreen-forever', how: { en: 'Upgrades controllers and capacity without taking desktops offline.', ar: 'يرقّي وحدات التحكم والسعة دون إيقاف أسطح المكتب.' } },
        { p: 'pure1', how: { en: 'Shows login-storm performance and capacity trends in one view.', ar: 'يعرض أداء ذروة تسجيل الدخول واتجاهات السعة في واجهة واحدة.' } }
      ],
      value: [
        { en: 'Clinicians log in and reach the record quickly, wherever they are', ar: 'يسجّل الأطباء الدخول ويصلون إلى السجل بسرعة أينما كانوا' },
        { en: 'One platform to run instead of desktop silos per site', ar: 'منصة واحدة للتشغيل بدلاً من جزر أسطح المكتب في كل موقع' }
      ] },

    { id: 'genomics', icon: 'lab', kind: 'proposed', products: ['flashblade-s', 'flashblade-e', 'evergreen-one'],
      title: { en: 'Genomics and research data', ar: 'بيانات الجينوم والبحث العلمي' },
      summary: { en: 'Fast storage for sequencing pipelines, and room for data volumes that swing with each project.', ar: 'تخزين سريع لمسارات التسلسل الجيني، ومساحة لأحجام بيانات تتقلب مع كل مشروع.' },
      challenge: { en: 'Sequencers produce very large files, and bioinformatics pipelines read and write them many times. Volumes rise and fall with each study, and results must reach clinicians and researchers quickly.', ar: 'تنتج أجهزة التسلسل ملفات كبيرة جداً، وتقرؤها مسارات المعلوماتية الحيوية وتكتبها مرات عديدة. وترتفع الأحجام وتنخفض مع كل دراسة، ويجب أن تصل النتائج إلى الأطباء والباحثين بسرعة.' },
      requirements: [
        { en: 'High throughput for many parallel pipeline jobs', ar: 'إنتاجية عالية لعدد كبير من مهام المسارات المتوازية' },
        { en: 'Capacity that can grow and shrink with research projects', ar: 'سعة يمكن أن تتوسع وتتقلص مع المشاريع البحثية' },
        { en: 'Long retention of raw and analysed data under research governance', ar: 'احتفاظ طويل بالبيانات الخام والمحللة وفق حوكمة البحث العلمي' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves sequencing and analysis data to the compute cluster on file and object storage.', ar: 'يقدّم بيانات التسلسل والتحليل إلى مجموعة الحوسبة عبر تخزين الملفات والكائنات.' } },
        { p: 'flashblade-e', how: { en: 'Archives raw sequencing data at scale, still online for re-analysis.', ar: 'يؤرشف بيانات التسلسل الخام على نطاق واسع، مع بقائها متاحة لإعادة التحليل.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow project demand as a subscription.', ar: 'يتيح للسعة أن تتبع طلب المشاريع كاشتراك.' } }
      ],
      value: [
        { en: 'Analysis results reach clinicians and researchers sooner', ar: 'تصل نتائج التحليل إلى الأطباء والباحثين في وقت أقرب' },
        { en: 'The centre pays for the capacity it uses, as projects change', ar: 'يدفع المركز مقابل السعة التي يستخدمها مع تغير المشاريع' }
      ] },

    { id: 'clinical-ai', icon: 'aispark', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-x'],
      title: { en: 'AI-ready data for clinical AI', ar: 'بيانات جاهزة للذكاء الاصطناعي السريري' },
      summary: { en: 'The data pipelines behind the hospital’s own AI models, on infrastructure it controls.', ar: 'مسارات البيانات التي تعتمد عليها نماذج الذكاء الاصطناعي الخاصة بالمستشفى، على بنية يتحكم بها.' },
      challenge: { en: 'Hospitals and their partners train and validate models, for example for image triage or early warning of deterioration, on de-identified patient data that must stay under the hospital’s governance.', ar: 'تدرّب المستشفيات وشركاؤها النماذج وتتحقق منها، مثل نماذج فرز الصور أو الإنذار المبكر بتدهور الحالة، على بيانات مرضى مجهولة الهوية يجب أن تبقى تحت حوكمة المستشفى.' },
      requirements: [
        { en: 'Throughput that keeps GPUs busy during training', ar: 'إنتاجية تُبقي وحدات معالجة الرسوميات مشغولة أثناء التدريب' },
        { en: 'Controlled, versioned copies of training data', ar: 'نسخ مضبوطة ومرقّمة من بيانات التدريب' },
        { en: 'Data services for the machine learning platform on Kubernetes', ar: 'خدمات بيانات لمنصة تعلم الآلة على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds training and validation data, including images, to the GPU servers.', ar: 'يغذي خوادم وحدات معالجة الرسوميات ببيانات التدريب والتحقق، بما فيها الصور.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the machine learning platform on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمنصة تعلم الآلة على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant, space-efficient copies of clinical databases for de-identification and testing.', ar: 'يوفر نسخاً فورية وموفرة للمساحة من قواعد البيانات السريرية لإخفاء الهوية والاختبار.' } }
      ],
      value: [
        { en: 'Models are trained where the data is, without moving patient data to a public cloud', ar: 'تُدرَّب النماذج حيث توجد البيانات، دون نقل بيانات المرضى إلى سحابة عامة' },
        { en: 'Training runs are not held back by data access', ar: 'لا يتأخر التدريب بسبب الوصول إلى البيانات' }
      ],
      note: { en: 'The models, their validation and their clinical use are the hospital’s; clinicians make the decisions. Everpure provides the data infrastructure.', ar: 'النماذج والتحقق منها واستخدامها السريري تعود إلى المستشفى؛ والقرار للأطباء. وتوفر Everpure بنية البيانات.' } },

    { id: 'digital-health', icon: 'cube', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Cloud-native digital health services', ar: 'خدمات الصحة الرقمية السحابية الأصلية' },
      summary: { en: 'Persistent, protected data for patient apps, telehealth and booking services on Kubernetes.', ar: 'بيانات دائمة ومحمية لتطبيقات المرضى والرعاية عن بُعد وخدمات الحجز على Kubernetes.' },
      challenge: { en: 'Patient portals, telehealth and appointment services must scale with demand and change quickly. They are built as containerised microservices, which still hold appointments, messages and consultation data.', ar: 'يجب أن تتوسع بوابات المرضى والرعاية عن بُعد وخدمات المواعيد مع الطلب وأن تتغير بسرعة. وتُبنى كخدمات مصغّرة في حاويات، لكنها تظل تحتفظ بالمواعيد والرسائل وبيانات الاستشارات.' },
      requirements: [
        { en: 'Persistent storage for stateful applications on Kubernetes', ar: 'تخزين دائم للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Backup and disaster recovery for containerised applications with their data', ar: 'نسخ احتياطي وتعافٍ من الكوارث للتطبيقات المعبأة في حاويات مع بياناتها' },
        { en: 'Self-service for development teams, consistent across on-premises and cloud', ar: 'خدمة ذاتية لفرق التطوير، بشكل موحد بين البيئة المحلية والسحابة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow demand as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع الطلب كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Digital teams release patient services without waiting for storage requests', ar: 'تطلق فرق التحول الرقمي خدمات المرضى دون انتظار طلبات التخزين' },
        { en: 'Containerised services recover with their data, not only their code', ar: 'تتعافى الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'ransomware', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'portworx', 'pure1'],
      title: { en: 'Ransomware resilience for hospitals', ar: 'الصمود أمام برامج الفدية في المستشفيات' },
      summary: { en: 'Recovery points an attacker cannot change, for the record, the images and the apps.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، للسجل والصور والتطبيقات.' },
      challenge: { en: 'If ransomware reaches clinical systems, the hospital falls back to downtime procedures and may divert patients. It must restore quickly, from data it can trust.', ar: 'إذا وصلت برامج الفدية إلى الأنظمة السريرية، يعود المستشفى إلى إجراءات التوقف وقد يحوّل المرضى إلى مستشفيات أخرى. ويجب أن يتعافى بسرعة، من بيانات يمكنه الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for the EHR, PACS and other critical data', ar: 'نقاط استعادة غير قابلة للتغيير للسجل الصحي وأنظمة الصور وغيرها من البيانات الحيوية' },
        { en: 'Fast restore at scale, starting with the systems care depends on', ar: 'استعادة سريعة على نطاق واسع، بدءاً بالأنظمة التي تعتمد عليها الرعاية' },
        { en: 'The same protection for containerised services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'pure1', how: { en: 'Gives the infrastructure team one view of the storage estate during an incident.', ar: 'يمنح فريق البنية التحتية رؤية موحدة لبيئة التخزين أثناء الحادث.' } }
      ],
      value: [
        { en: 'A clean copy of clinical data is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة من البيانات السريرية، مهما غيّر المهاجم' },
        { en: 'Shorter time on paper and diversion after an incident', ar: 'وقت أقصر على الورق وفي تحويل المرضى بعد أي حادث' }
      ] },

    { id: 'population-health', icon: 'analytics', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'fusion'],
      title: { en: 'Population health analytics', ar: 'تحليلات صحة السكان' },
      summary: { en: 'One place for the data behind population health and public health reporting.', ar: 'مكان واحد للبيانات التي تقوم عليها تحليلات صحة السكان وتقارير الصحة العامة.' },
      challenge: { en: 'Health systems and authorities combine records, claims, laboratory and registry data to find at-risk groups and plan services. Their analytics tools need to read large data sets without slowing the clinical systems.', ar: 'تجمع الأنظمة والجهات الصحية بين السجلات والمطالبات وبيانات المختبرات والسجلات الوطنية لتحديد الفئات الأكثر عرضة للخطر وتخطيط الخدمات. وتحتاج أدوات التحليل لديها إلى قراءة مجموعات بيانات كبيرة دون إبطاء الأنظمة السريرية.' },
      requirements: [
        { en: 'High throughput for analytics on structured and unstructured data', ar: 'إنتاجية عالية لتحليل البيانات المهيكلة وغير المهيكلة' },
        { en: 'Copies of clinical data for analytics that do not affect production', ar: 'نسخ من البيانات السريرية للتحليل لا تؤثر في بيئة الإنتاج' },
        { en: 'Consistent data placement and protection policies across sites', ar: 'سياسات موحدة لتوزيع البيانات وحمايتها عبر المواقع' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the analytics data on unified file and object storage shared by the analytics tools.', ar: 'يحتفظ ببيانات التحليل على تخزين موحد للملفات والكائنات تتشاركه أدوات التحليل.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant copies of the clinical databases for extraction, away from production.', ar: 'يوفر نسخاً فورية من قواعد البيانات السريرية لاستخراج البيانات بعيداً عن بيئة الإنتاج.' } },
        { p: 'fusion', how: { en: 'Applies the same placement and protection policies across arrays and sites.', ar: 'يطبق سياسات التوزيع والحماية نفسها عبر المصفوفات والمواقع.' } }
      ],
      value: [
        { en: 'Analytics run without slowing the systems clinicians use', ar: 'تعمل التحليلات دون إبطاء الأنظمة التي يستخدمها الأطباء' },
        { en: 'Fewer copies of patient data spread across separate silos', ar: 'نسخ أقل من بيانات المرضى موزعة على جزر منفصلة' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'A patient visit: from admission to imaging to research', ar: 'زيارة مريض: من الدخول إلى التصوير إلى البحث العلمي' },
    scenario: { en: 'A patient is admitted, scanned and treated, and, with consent, their de-identified data supports research. Follow the data through the hospital, and how it is protected.', ar: 'يُدخَل مريض إلى المستشفى ويخضع للتصوير والعلاج، وبموافقته تدعم بياناته مجهولة الهوية البحث العلمي. تابع البيانات عبر المستشفى، وكيف تُحمى.' },
    nodes: [
      { id: 'admit', kind: 'source', x: 150, y: 70, icon: 'building', name: { en: 'Admission and bedside', ar: 'الدخول وسرير المريض' },
        role: { en: 'Registration, orders, observations and notes entered by care teams.', ar: 'التسجيل والطلبات والعلامات الحيوية والملاحظات التي تدخلها فرق الرعاية.' },
        holds: { en: 'Demographics, orders, vital signs', ar: 'البيانات الديموغرافية والطلبات والعلامات الحيوية' } },
      { id: 'scanner', kind: 'source', x: 500, y: 70, icon: 'camera', name: { en: 'Imaging scanners', ar: 'أجهزة التصوير' },
        role: { en: 'CT, MRI and X-ray equipment producing the studies the doctor ordered.', ar: 'أجهزة التصوير المقطعي والرنين المغناطيسي والأشعة التي تنتج الدراسات التي طلبها الطبيب.' },
        holds: { en: 'Image studies', ar: 'دراسات التصوير' } },
      { id: 'sequencer', kind: 'source', x: 850, y: 70, icon: 'lab', name: { en: 'Genomics laboratory', ar: 'مختبر الجينوم' },
        role: { en: 'Sequencers producing genomic data for diagnosis and research.', ar: 'أجهزة تسلسل تنتج بيانات جينومية للتشخيص والبحث.' },
        holds: { en: 'Raw sequencing files', ar: 'ملفات التسلسل الخام' } },
      { id: 'ehr', kind: 'app', x: 150, y: 215, icon: 'doc', name: { en: 'Electronic health record', ar: 'السجل الصحي الإلكتروني' },
        role: { en: 'The hospital’s EHR, from its EHR vendor, holding the patient’s chart and orders.', ar: 'السجل الصحي الإلكتروني لدى المستشفى، من مورد السجل الصحي، ويضم ملف المريض وطلباته.' },
        holds: { en: 'Reads and writes the clinical record', ar: 'يقرأ السجل السريري ويكتب فيه' } },
      { id: 'pacs', kind: 'app', x: 500, y: 215, icon: 'layers', name: { en: 'PACS and imaging viewer', ar: 'نظام PACS وعارض الصور' },
        role: { en: 'The hospital’s imaging system stores studies and shows them to radiologists.', ar: 'يخزّن نظام التصوير لدى المستشفى الدراسات ويعرضها على أخصائيي الأشعة.' },
        holds: { en: 'Reads and writes images and reports', ar: 'يقرأ الصور والتقارير ويكتبها' } },
      { id: 'research', kind: 'app', x: 850, y: 215, icon: 'aispark', name: { en: 'Research and AI platform', ar: 'منصة البحث والذكاء الاصطناعي' },
        role: { en: 'The research team’s pipelines and models, running on Kubernetes.', ar: 'مسارات ونماذج فريق البحث، وتعمل على Kubernetes.' },
        holds: { en: 'Genomic pipelines, de-identified data sets', ar: 'مسارات التحليل الجينومي ومجموعات بيانات مجهولة الهوية' } },
      { id: 'clinician', kind: 'human', x: 325, y: 140, icon: 'user', name: { en: 'Treating clinician', ar: 'الطبيب المعالج' },
        role: { en: 'Reviews the record and the images and makes every clinical decision.', ar: 'يراجع السجل والصور ويتخذ كل قرار سريري.' },
        holds: { en: 'Sees what the clinical applications present', ar: 'يطّلع على ما تعرضه التطبيقات السريرية' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Clinical databases', ar: 'قواعد البيانات السريرية' },
        role: { en: 'Low-latency block storage for the EHR and PACS databases, replicated synchronously to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات السجل الصحي ونظام PACS، مع نسخ متماثل متزامن إلى موقع ثانٍ.' },
        holds: { en: 'EHR database, PACS database and image cache', ar: 'قاعدة بيانات السجل الصحي وقاعدة بيانات PACS وذاكرة الصور المؤقتة' } },
      { id: 'fb', kind: 'everpure', x: 500, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Images, genomics and AI data', ar: 'بيانات الصور والجينوم والذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage for image studies, sequencing data and AI training data.', ar: 'تخزين موحد للملفات والكائنات لدراسات التصوير وبيانات التسلسل وبيانات تدريب الذكاء الاصطناعي.' },
        holds: { en: 'Images, genomic files, training data, backups', ar: 'الصور والملفات الجينومية وبيانات التدريب والنسخ الاحتياطية' } },
      { id: 'px', kind: 'portworx', x: 850, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the research platform and digital services on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث لمنصة البحث والخدمات الرقمية العاملة على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A synchronous replica, so the record stays available if the first data centre fails.', ar: 'نسخة متماثلة متزامنة، فيبقى السجل متاحاً إذا تعطل مركز البيانات الأول.' },
        holds: { en: 'Replica of the clinical databases', ar: 'نسخة متماثلة من قواعد البيانات السريرية' } }
    ],
    steps: [
      { edges: [['admit', 'ehr']], text: { en: 'The patient is admitted. Registration, orders and observations are entered in the hospital’s EHR.', ar: 'يُدخَل المريض إلى المستشفى. وتُسجَّل بيانات التسجيل والطلبات والعلامات الحيوية في السجل الصحي الإلكتروني لدى المستشفى.' } },
      { edges: [['ehr', 'fa'], ['fa', 'ehr']], text: { en: 'Every chart opened and every order placed is a read or write on the EHR database on FlashArray//X, while a clinician waits, so it has to be fast at any hour.', ar: 'كل فتح لملف وكل طلب يُدخل هو عملية قراءة أو كتابة على قاعدة بيانات السجل الصحي على FlashArray//X والطبيب ينتظر، لذا يجب أن تكون سريعة في أي ساعة.' } },
      { edges: [['scanner', 'pacs'], ['pacs', 'fb']], text: { en: 'The ordered scan is performed. The scanner sends the study to the PACS, which stores the images on FlashBlade//S.', ar: 'يُجرى التصوير المطلوب. ويرسل الجهاز الدراسة إلى نظام PACS، الذي يخزّن الصور على FlashBlade//S.' } },
      { edges: [['ehr', 'clinician'], ['pacs', 'clinician']], text: { en: 'The clinician reviews the record and the images and decides on treatment. The applications and storage support the decision; they do not make it.', ar: 'يراجع الطبيب السجل والصور ويقرر العلاج. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['fa', 'dr']], text: { en: 'The record is replicated synchronously to the second site, so it stays available if a data centre fails.', ar: 'يُنسخ السجل بشكل متزامن إلى الموقع الثاني، فيبقى متاحاً إذا تعطل أحد مراكز البيانات.' } },
      { edges: [['sequencer', 'research'], ['research', 'px']], text: { en: 'With the patient’s consent, the genomics laboratory sequences a sample. The research platform runs on Kubernetes, and Portworx gives its pipelines persistent volumes.', ar: 'بموافقة المريض، يُجري مختبر الجينوم تسلسلاً لعينة. وتعمل منصة البحث على Kubernetes، ويوفر Portworx لمساراتها وحدات تخزين دائمة.' } },
      { edges: [['research', 'fb']], text: { en: 'Pipelines and models read genomic files and de-identified images from FlashBlade//S, under the hospital’s research governance.', ar: 'تقرأ المسارات والنماذج الملفات الجينومية والصور مجهولة الهوية من FlashBlade//S، وفق حوكمة البحث لدى المستشفى.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots, and Portworx backs up the containerised services to object storage. After an attack, clinical systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير، وينسخ Portworx الخدمات المعبأة في حاويات احتياطياً إلى تخزين الكائنات. وبعد أي هجوم، تُستعاد الأنظمة السريرية من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (healthcare) */
  const STORIES = [
    { id: 'atlantic', kind: 'documented', region: { en: 'North America (New Jersey, Pennsylvania and New York)', ar: 'أمريكا الشمالية (نيوجيرسي وبنسلفانيا ونيويورك)' },
      customer: { en: 'Atlantic Health System', ar: 'Atlantic Health System' },
      title: { en: '100% uptime for the Epic EHR, virtual desktops and imaging', ar: 'إتاحة بنسبة 100% للسجل الصحي Epic وأسطح المكتب الافتراضية والتصوير' },
      products: ['flasharray-x', 'flasharray-xl', 'flashblade-s', 'safemode', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//XL, FlashBlade, Evergreen//Forever and Pure1, with SafeMode snapshots.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//XL وFlashBlade وEvergreen//Forever وPure1، مع لقطات SafeMode.' },
      challenge: { en: 'Clinicians needed uninterrupted access to patient records and other critical systems. The Epic EHR has stringent performance and security requirements that legacy storage could not meet, and the system set a goal of 100% uptime with protection from cyber threats.', ar: 'احتاج الأطباء إلى وصول دون انقطاع إلى سجلات المرضى وغيرها من الأنظمة الحيوية. وللسجل الصحي Epic متطلبات صارمة للأداء والأمن لم يستطع التخزين القديم تلبيتها، فوضعت المؤسسة هدف إتاحة بنسبة 100% مع الحماية من التهديدات السيبرانية.' },
      solution: { en: 'Most of production runs on FlashArray, including Epic, virtual desktops, the interface engine, laboratory systems and PACS. Commvault writes backups to FlashBlade, SafeMode keeps immutable snapshots of the replicated copy, and Evergreen//Forever keeps the arrays current without disruption.', ar: 'تعمل معظم بيئة الإنتاج على FlashArray، بما فيها Epic وأسطح المكتب الافتراضية ومحرك التكامل وأنظمة المختبر ونظام PACS. ويكتب Commvault النسخ الاحتياطية على FlashBlade، ويحتفظ SafeMode بلقطات غير قابلة للتغيير من النسخة المتماثلة، ويُبقي Evergreen//Forever المصفوفات محدّثة دون انقطاع.' },
      results: [
        { en: '100% uptime, including non-disruptive upgrades, exceeding Epic standards', ar: 'إتاحة بنسبة 100%، بما في ذلك الترقيات دون انقطاع، بما يتجاوز معايير Epic', src: 'ep-atlantic' },
        { en: 'One clinical report that used to take eight hours now takes significantly less time', ar: 'تقرير سريري كان يستغرق ثماني ساعات بات يستغرق وقتاً أقل بكثير', src: 'ep-atlantic' },
        { en: 'FlashArray//XL will underpin a new virtual desktop initiative supporting up to 7,000 concurrent users', ar: 'سيدعم FlashArray//XL مبادرة جديدة لأسطح المكتب الافتراضية تخدم ما يصل إلى 7,000 مستخدم متزامن', src: 'ep-atlantic' },
        { en: 'Three employees oversee the storage fleet, with Pure1 as a single view of utilisation, performance and snapshot history', ar: 'يشرف ثلاثة موظفين على أسطول التخزين، مع Pure1 كواجهة موحدة للاستخدام والأداء وسجل اللقطات', src: 'ep-atlantic' }
      ],
      relevance: { en: 'The EHR, clinician desktops, imaging and ransomware recovery of a multi-hospital system on one platform: the core of this industry’s use cases.', ar: 'السجل الصحي وأسطح مكتب الأطباء والتصوير والتعافي من برامج الفدية لمنظومة مستشفيات متعددة على منصة واحدة، وهي جوهر حالات الاستخدام في هذا القطاع.' },
      src: ['ep-atlantic', 'ep-atlantic-pdf'] },

    { id: 'intermountain', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Intermountain Health', ar: 'Intermountain Health' },
      title: { en: 'Faster medical images and zero outages across two regions', ar: 'صور طبية أسرع ودون أي انقطاع عبر منطقتين' },
      products: ['flasharray-x', 'flashblade-s', 'safemode', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashBlade, Evergreen//Forever and Pure1, with SafeMode snapshots.', ar: 'مدرجة في القصة: FlashArray//X وFlashBlade وEvergreen//Forever وPure1، مع لقطات SafeMode.' },
      challenge: { en: 'Legacy spinning-disk storage struggled when pushed past 80% capacity, slowing clinical processes. Frequent upgrades needed complicated coordination between application teams and vendors and led to unnecessary downtime.', ar: 'كان التخزين القديم بالأقراص الدوارة يتعثر عند تجاوز 80% من سعته، مما أبطأ العمليات السريرية. وتطلبت الترقيات المتكررة تنسيقاً معقداً بين فرق التطبيقات والموردين، وأدت إلى توقفات غير ضرورية.' },
      solution: { en: 'FlashBlade serves the Picture Archiving and Communication System (PACS); FlashArray//X supports all other systems, from electronic medical records to billing and virtual workstations. SafeMode adds immutable snapshots, and Evergreen//Forever provides non-disruptive controller upgrades.', ar: 'يخدم FlashBlade نظام أرشفة الصور ونقلها (PACS)، ويدعم FlashArray//X جميع الأنظمة الأخرى، من السجلات الطبية الإلكترونية إلى الفوترة ومحطات العمل الافتراضية. ويضيف SafeMode لقطات غير قابلة للتغيير، ويوفر Evergreen//Forever ترقيات لوحدات التحكم دون انقطاع.' },
      results: [
        { en: 'The largest PACS images fully load in five seconds or less, down from 20 seconds with spinning disk', ar: 'تُحمَّل أكبر صور PACS بالكامل في خمس ثوانٍ أو أقل، بعد أن كانت تستغرق 20 ثانية على الأقراص الدوارة', src: 'ep-intermountain' },
        { en: '7PB of data managed with just two full-time employees', ar: 'إدارة 7 بيتابايت من البيانات بموظفَين اثنين فقط بدوام كامل', src: 'ep-intermountain' },
        { en: 'Zero outages in eight years on Everpure', ar: 'صفر انقطاعات خلال ثماني سنوات على Everpure', src: 'ep-intermountain' },
        { en: 'Footprint reduced from a full rack to 3U, a 93% space saving, with power savings of over $37,000 a year', ar: 'تقلّصت المساحة من خزانة كاملة إلى 3U، أي توفير 93% في المساحة، مع وفورات في الطاقة تتجاوز 37,000 دولار سنوياً', src: 'ep-intermountain' }
      ],
      relevance: { en: 'Imaging and medical records for a large hospital system, with clinicians feeling the difference: the pattern of the imaging and EHR use cases here.', ar: 'التصوير والسجلات الطبية لمنظومة مستشفيات كبيرة، مع فرق ملموس لدى الأطباء، وهو نمط حالتي التصوير والسجل الصحي هنا.' },
      src: ['ep-intermountain', 'ep-intermountain-pdf'] },

    { id: 'health2030', kind: 'documented', region: { en: 'Switzerland (EMEA)', ar: 'سويسرا (أوروبا والشرق الأوسط وأفريقيا)' },
      customer: { en: 'Health 2030 Genome Center', ar: 'Health 2030 Genome Center' },
      title: { en: 'Genomic analysis data available ten times faster', ar: 'بيانات التحليل الجينومي متاحة أسرع بعشر مرات' },
      products: ['flashblade-s', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashBlade, delivered via Evergreen//One, and Pure1.', ar: 'مدرجة في دراسة الحالة: FlashBlade عبر اشتراك Evergreen//One، وPure1.' },
      challenge: { en: 'The centre manages the platform clinicians use to analyse genomic data for diagnosis. A single sample can reach 200 GB, and storage needs can swing from zero to 200 TB and back, depending on the projects under way.', ar: 'يدير المركز المنصة التي يستخدمها الأطباء لتحليل البيانات الجينومية لأغراض التشخيص. وقد يصل حجم العينة الواحدة إلى 200 غيغابايت، وقد تتقلب احتياجات التخزين من الصفر إلى 200 تيرابايت وبالعكس، تبعاً للمشاريع الجارية.' },
      solution: { en: 'After a two-month proof of concept, the centre chose FlashBlade delivered through an Evergreen//One subscription, so capacity follows changing needs, with Pure1 for day-to-day management.', ar: 'بعد إثبات مفهوم استمر شهرين، اختار المركز FlashBlade عبر اشتراك Evergreen//One، لتتبع السعة الاحتياجات المتغيرة، مع Pure1 للإدارة اليومية.' },
      results: [
        { en: '10x faster availability of analysis data to the clinical genomic community', ar: 'إتاحة بيانات التحليل لمجتمع الجينوم السريري أسرع بعشر مرات', src: 'ep-health2030' },
        { en: '2x faster transfers of large data from the DNA sequencing platform to researchers', ar: 'نقل البيانات الكبيرة من منصة تسلسل الحمض النووي إلى الباحثين أسرع بمرتين', src: 'ep-health2030' },
        { en: 'Less time spent on storage management and administration', ar: 'وقت أقل في إدارة التخزين وتشغيله', src: 'ep-health2030' },
        { en: 'No need to pay permanently for 500TB of capacity used only occasionally', ar: 'لا حاجة إلى الدفع بشكل دائم مقابل 500 تيرابايت من السعة لا تُستخدم إلا أحياناً', src: 'ep-health2030-pdf' }
      ],
      relevance: { en: 'Genomic data that clinicians use for diagnosis, with volumes that change by project: the profile of the genomics and research use cases here.', ar: 'بيانات جينومية يعتمد عليها الأطباء في التشخيص، بأحجام تتغير بحسب المشروع، وهو ملف حالتي الجينوم والبحث العلمي هنا.' },
      src: ['ep-health2030', 'ep-health2030-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Records that follow the patient', ar: 'سجلات ترافق المريض' },
      text: { en: 'National and emirate-level exchanges connect more hospitals and clinics, so a patient’s record is available wherever they are treated.', ar: 'تربط منصات التبادل الوطنية وعلى مستوى الإمارات مزيداً من المستشفيات والعيادات، ليكون سجل المريض متاحاً أينما عولج.' },
      data: { en: 'More clinical data exchanged between providers, and higher expectations of availability.', ar: 'مزيد من البيانات السريرية المتبادلة بين مقدمي الخدمة، وتوقعات أعلى للإتاحة.' }, src: ['dmo-nabidh-2023'] },
    { h: 'mid', kind: 'indicative', title: { en: 'AI in clinical workflows, under clinician control', ar: 'الذكاء الاصطناعي في المسارات السريرية، تحت إشراف الأطباء' },
      text: { en: 'Health systems roll out AI for triage, diagnosis support and operations, with clinicians making the decisions.', ar: 'تطبّق المنظومات الصحية الذكاء الاصطناعي في الفرز ودعم التشخيص والعمليات، مع بقاء القرار للأطباء.' },
      data: { en: 'AI-ready data pipelines that keep patient data under the hospital’s governance.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي تُبقي بيانات المرضى تحت حوكمة المستشفى.' }, src: ['dmo-dubai-health-2025'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Enterprise imaging and digital pathology', ar: 'التصوير المؤسسي وعلم الأمراض الرقمي' },
      text: { en: 'More departments, including pathology, move to digital images in one enterprise archive.', ar: 'تنتقل أقسام أكثر، منها علم الأمراض، إلى الصور الرقمية في أرشيف مؤسسي واحد.' },
      data: { en: 'Much larger image volumes that must stay fast to open and online for years.', ar: 'أحجام صور أكبر بكثير يجب أن تبقى سريعة الفتح ومتاحة لسنوات.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Genomic medicine at population scale', ar: 'الطب الجينومي على مستوى السكان' },
      text: { en: 'National genome programmes bring genomic insight into everyday prevention and treatment.', ar: 'تُدخل برامج الجينوم الوطنية المعرفة الجينومية في الوقاية والعلاج اليومي.' },
      data: { en: 'Very large, long-lived genomic data sets, kept in the country and linked safely to care.', ar: 'مجموعات بيانات جينومية ضخمة وطويلة الأمد، تُحفظ داخل الدولة وترتبط بالرعاية بشكل آمن.' }, src: ['dmo-genome-2023'] }
  ];

  return {
    id: 'healthcare', reviewed: '2026-12-03',
    intro: {
      en: 'Hospitals and research centres keep records, images and genomic data available around the clock, for care that cannot wait. The clinical applications and AI are the hospital’s own, and clinicians make the decisions; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تحافظ المستشفيات ومراكز البحث على إتاحة السجلات والصور والبيانات الجينومية على مدار الساعة، لرعاية لا تحتمل الانتظار. التطبيقات السريرية والذكاء الاصطناعي ملك للمستشفى نفسه، والقرار للأطباء؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
