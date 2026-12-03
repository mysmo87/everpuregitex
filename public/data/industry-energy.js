/* =====================================================================
   EVERPURE EXPERIENCE: ENERGY, OIL & GAS

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by a third party (the Government of Dubai
     Media Office, reporting figures from Dubai Electricity and Water Authority, DEWA) and
     link to their source.
   - The stories are published Everpure implementations in the energy industry (searched
     3 December 2026): a pipeline inspection company serving energy operators, a multi-company
     energy distributor and a natural gas distributor. Their results are quoted from Everpure’s
     own customer pages and case-study PDFs.
   - Operators and their solution partners own the applications, models and operational
     decisions. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'dmo-dewa-agm-2026': {
      title: 'DEWA’s general assembly approves AED 3.1B dividend for H2 2025',
      publisher: { en: 'Government of Dubai Media Office, reporting Dubai Electricity and Water Authority (DEWA)', ar: 'المكتب الإعلامي لحكومة دبي، نقلاً عن هيئة كهرباء ومياه دبي (ديوا)' },
      url: 'https://www.mediaoffice.ae/en/news/2026/april/02-04/dewa-general-assembly-approves-aed-3b-dividend-for-h2-2025', date: '2026-04-02', checked: '2026-12-03'
    },
    'dmo-dewa-ai-2025': {
      title: 'DEWA deploys AI in energy distribution to enhance network efficiency and service reliability',
      publisher: { en: 'Government of Dubai Media Office, reporting Dubai Electricity and Water Authority (DEWA)', ar: 'المكتب الإعلامي لحكومة دبي، نقلاً عن هيئة كهرباء ومياه دبي (ديوا)' },
      url: 'https://www.mediaoffice.ae/en/news/2025/july/10-07/dewa-deploys-ai-in-energy-distribution-to-enhance-network-efficiency-and-service-reliability', date: '2025-07-10', checked: '2026-12-03'
    },
    'ep-rosen': {
      title: 'ROSEN Group Innovates Pipeline Inspections with AI, Powered by the Everpure Platform',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/rosen-group.html', date: null, checked: '2026-12-03'
    },
    'ep-ugi': {
      title: 'Unifying a global energy business (UGI Corporation)',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/ugi-corporation.html', date: null, checked: '2026-12-03'
    },
    'ep-metrogas': {
      title: 'MetroGAS Fuels Services with Data',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/metrogas.html', date: null, checked: '2026-12-03'
    },
    'ep-metrogas-pdf': {
      title: 'MetroGAS Becomes a Data-Driven Utility Provider (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-metrogas.pdf', date: '2022-01', checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'dubai-clean', viz: 'ring', value: 21.5, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of Dubai’s installed power capacity was clean energy at the end of 2025', ar: 'من القدرة المركّبة لتوليد الكهرباء في دبي كانت من الطاقة النظيفة بنهاية 2025' },
      src: ['dmo-dewa-agm-2026'] },
    { id: 'dubai-grid-data', viz: 'count', value: 15, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'units of data collected every day from Dubai’s electricity distribution network and analysed by DEWA', ar: 'وحدة بيانات تُجمع يومياً من شبكة توزيع الكهرباء في دبي وتحللها هيئة كهرباء ومياه دبي' },
      src: ['dmo-dewa-ai-2025'] },
    { id: 'dubai-meters', viz: 'count', value: 1.2, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'smart electricity meters deployed across Dubai, with every customer on a smart meter', ar: 'عداد كهرباء ذكي مركّب في أنحاء دبي، ويستخدم جميع المتعاملين العدادات الذكية' },
      src: ['dmo-dewa-ai-2025'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'flame', title: { en: 'Safe, reliable operations', ar: 'عمليات آمنة وموثوقة' },
        text: { en: 'Keep wells, plants, pipelines and grids running safely, and spot problems before they become incidents.', ar: 'الحفاظ على تشغيل الآبار والمحطات وخطوط الأنابيب والشبكات بأمان، ورصد المشكلات قبل أن تتحول إلى حوادث.' } },
      { icon: 'radar', title: { en: 'Better subsurface decisions', ar: 'قرارات أدق تحت السطح' },
        text: { en: 'Turn seismic surveys and reservoir models into better decisions on where to drill and how to produce.', ar: 'تحويل المسوحات الزلزالية ونماذج المكامن إلى قرارات أفضل بشأن مواقع الحفر وأساليب الإنتاج.' } },
      { icon: 'network', title: { en: 'Modern, data-driven grids', ar: 'شبكات حديثة تقودها البيانات' },
        text: { en: 'Use smart meters and network sensors to balance demand, cut losses and restore supply faster.', ar: 'الاستفادة من العدادات الذكية وحساسات الشبكة لموازنة الطلب وخفض الفاقد واستعادة الإمداد بسرعة أكبر.' } },
      { icon: 'horizon', title: { en: 'The energy transition', ar: 'التحول في قطاع الطاقة' },
        text: { en: 'Add renewable capacity and lower emissions while keeping supply secure and affordable.', ar: 'إضافة قدرات من الطاقة المتجددة وخفض الانبعاثات مع الحفاظ على أمن الإمداد وكلفته المعقولة.' } },
      { icon: 'aispark', title: { en: 'AI in engineering and operations', ar: 'الذكاء الاصطناعي في الهندسة والتشغيل' },
        text: { en: 'Apply AI to inspection, maintenance and forecasting, with engineers keeping the final say.', ar: 'توظيف الذكاء الاصطناعي في الفحص والصيانة والتنبؤ، مع بقاء القرار الأخير للمهندسين.' } }
    ],
    infra: [
      { icon: 'analytics', title: { en: 'Throughput for high-performance computing', ar: 'إنتاجية تواكب الحوسبة عالية الأداء' },
        text: { en: 'Seismic processing and reservoir simulation run on large compute clusters that sit idle when storage cannot keep up.', ar: 'تعمل معالجة البيانات الزلزالية ومحاكاة المكامن على مجموعات حوسبة ضخمة تتعطل إذا لم يواكبها التخزين.' } },
      { icon: 'stack', title: { en: 'Data that grows by the petabyte', ar: 'بيانات تنمو بالبيتابايت' },
        text: { en: 'Surveys, inspection runs and sensor histories add petabytes, and much of it must be kept for the life of the asset.', ar: 'تضيف المسوحات وعمليات الفحص وسجلات الحساسات بيتابايتات من البيانات، ويجب الاحتفاظ بمعظمها طوال عمر الأصل.' } },
      { icon: 'clock', title: { en: 'Operations that never stop', ar: 'عمليات لا تتوقف' },
        text: { en: 'Control rooms, historians and billing run around the clock. Upgrades and maintenance cannot interrupt them.', ar: 'تعمل غرف التحكم وأنظمة أرشفة البيانات التشغيلية والفوترة على مدار الساعة، ولا يجوز أن تقطعها الترقيات أو الصيانة.' } },
      { icon: 'alert', title: { en: 'Cyber threats across OT and IT', ar: 'تهديدات سيبرانية تطال التشغيل والمعلوماتية' },
        text: { en: 'Energy is critical national infrastructure, and a target. Recovery has to be fast and from data an attacker could not change.', ar: 'الطاقة بنية تحتية وطنية حيوية وهدف للهجمات. ويجب أن يكون التعافي سريعاً ومن بيانات لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'sites', title: { en: 'Remote sites, central data', ar: 'مواقع بعيدة وبيانات مركزية' },
        text: { en: 'Data starts at fields, platforms and substations far from the data centre, and has to reach the core reliably.', ar: 'تنشأ البيانات في الحقول والمنصات ومحطات التحويل البعيدة عن مركز البيانات، ويجب أن تصل إلى المركز بشكل موثوق.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native platforms', ar: 'الانتقال إلى المنصات السحابية الأصلية' },
        text: { en: 'New analytics and edge applications are built on containers and Kubernetes, and still need persistent, protected data.', ar: 'تُبنى تطبيقات التحليل والتطبيقات الطرفية الجديدة على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية.' } }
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
        { icon: 'radar', label: { en: 'Seismic survey data', ar: 'بيانات المسوحات الزلزالية' }, v: [3, 3, 3, 2] },
        { icon: 'layers', label: { en: 'Reservoir models and simulations', ar: 'نماذج المكامن والمحاكاة' }, v: [3, 2, 3, 3] },
        { icon: 'pulse', label: { en: 'Sensor and SCADA historian data', ar: 'بيانات الحساسات وسجلات SCADA' }, v: [3, 3, 2, 2] },
        { icon: 'pin', label: { en: 'Pipeline inspection data', ar: 'بيانات فحص خطوط الأنابيب' }, v: [2, 3, 3, 2] },
        { icon: 'grid', label: { en: 'Smart meter data', ar: 'بيانات العدادات الذكية' }, v: [2, 3, 2, 3] },
        { icon: 'briefcase', label: { en: 'ERP and customer records', ar: 'أنظمة تخطيط الموارد وسجلات العملاء' }, v: [3, 1, 3, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'seismic', icon: 'radar', kind: 'proposed', products: ['flashblade-s', 'flashblade-e', 'pure1'],
      title: { en: 'Seismic processing and interpretation', ar: 'معالجة البيانات الزلزالية وتفسيرها' },
      summary: { en: 'Survey data fed to compute clusters fast enough to keep every node busy.', ar: 'بيانات المسوحات تصل إلى مجموعات الحوسبة بسرعة تُبقي كل عقدة مشغولة.' },
      challenge: { en: 'A single survey can run to petabytes. Processing reads it many times over, and slow storage leaves expensive compute clusters waiting.', ar: 'قد يبلغ حجم المسح الواحد بيتابايتات، وتقرأ المعالجة هذه البيانات مرات عديدة، وأي بطء في التخزين يترك مجموعات الحوسبة المكلفة في حالة انتظار.' },
      requirements: [
        { en: 'High, sustained throughput for many processing jobs at once', ar: 'إنتاجية عالية ومستدامة لعدد كبير من مهام المعالجة في الوقت نفسه' },
        { en: 'File and object access to the same data for processing and interpretation tools', ar: 'وصول بصيغتي الملفات والكائنات إلى البيانات نفسها لأدوات المعالجة والتفسير' },
        { en: 'Years of survey archives kept online for reprocessing', ar: 'الإبقاء على أرشيف المسوحات لسنوات متاحاً لإعادة المعالجة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves active survey and processing data to the compute cluster on unified, high-performance file and object storage.', ar: 'يخدم بيانات المسوحات والمعالجة النشطة لمجموعة الحوسبة على تخزين موحد عالي الأداء للملفات والكائنات.' } },
        { p: 'flashblade-e', how: { en: 'Keeps completed surveys and processed volumes online at archive scale.', ar: 'يُبقي المسوحات المكتملة والأحجام المعالجة متاحة على نطاق الأرشيف.' } },
        { p: 'pure1', how: { en: 'Tracks throughput and capacity as new surveys arrive.', ar: 'يتابع الإنتاجية والسعة مع وصول مسوحات جديدة.' } }
      ],
      value: [
        { en: 'The operator’s processing software is not held back by data access', ar: 'لا تتأخر برامج المعالجة لدى المشغّل بسبب الوصول إلى البيانات' },
        { en: 'Older surveys can be reprocessed without a long restore from tape', ar: 'يمكن إعادة معالجة المسوحات القديمة دون استعادة طويلة من الأشرطة' }
      ] },

    { id: 'reservoir', icon: 'layers', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Reservoir modelling and simulation', ar: 'نمذجة المكامن ومحاكاتها' },
      summary: { en: 'Fast data for simulation runs and the project databases behind them.', ar: 'بيانات سريعة لعمليات المحاكاة وقواعد بيانات المشاريع التي تقف خلفها.' },
      challenge: { en: 'Engineers run many simulation cases to compare development options. Each run writes large results, and project databases must stay responsive for the whole team.', ar: 'يشغّل المهندسون حالات محاكاة عديدة للمقارنة بين خيارات التطوير، وكل تشغيل يكتب نتائج كبيرة، ويجب أن تبقى قواعد بيانات المشاريع سريعة الاستجابة للفريق بأكمله.' },
      requirements: [
        { en: 'Throughput for parallel simulation runs on the compute cluster', ar: 'إنتاجية تواكب عمليات المحاكاة المتوازية على مجموعة الحوسبة' },
        { en: 'Low latency for interpretation and project databases', ar: 'زمن استجابة منخفض لقواعد بيانات التفسير والمشاريع' },
        { en: 'Capacity that follows project peaks', ar: 'سعة تتبع ذروات المشاريع' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds simulation inputs and results, shared by the cluster and the engineers’ tools.', ar: 'يحتفظ بمدخلات المحاكاة ونتائجها، وتتشاركها مجموعة الحوسبة وأدوات المهندسين.' } },
        { p: 'flasharray-x', how: { en: 'Runs the project and interpretation databases on low-latency block storage.', ar: 'يشغّل قواعد بيانات المشاريع والتفسير على تخزين كتل منخفض زمن الاستجابة.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow project demand as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع طلب المشاريع كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'More simulation cases fit into each study', ar: 'تتسع كل دراسة لعدد أكبر من حالات المحاكاة' },
        { en: 'Project teams work from one copy of the data', ar: 'تعمل فرق المشاريع على نسخة واحدة من البيانات' }
      ],
      note: { en: 'The simulation software, models and development decisions are the operator’s; Everpure provides the data infrastructure.', ar: 'برامج المحاكاة والنماذج وقرارات التطوير تعود إلى المشغّل؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'historian', icon: 'pulse', kind: 'proposed', products: ['flasharray-x', 'flasharray-e', 'fusion'],
      title: { en: 'Digital oilfield: sensor and SCADA historian data', ar: 'الحقل الرقمي: بيانات الحساسات وسجلات SCADA' },
      summary: { en: 'Every reading from the field captured, kept and ready for the control room.', ar: 'كل قراءة من الحقل تُلتقط وتُحفظ وتبقى جاهزة لغرفة التحكم.' },
      challenge: { en: 'Thousands of sensors on wells, compressors and pipelines report continuously. Historians must take every reading without gaps and answer the control room instantly.', ar: 'ترسل آلاف الحساسات على الآبار والضواغط وخطوط الأنابيب قراءاتها باستمرار، ويجب أن تستقبل أنظمة الأرشفة التشغيلية كل قراءة دون فجوات وأن تستجيب لغرفة التحكم فوراً.' },
      requirements: [
        { en: 'Consistent low latency for continuous time-series writes and queries', ar: 'زمن استجابة منخفض وثابت لعمليات الكتابة والاستعلام المستمرة للسلاسل الزمنية' },
        { en: 'Years of history at an affordable cost', ar: 'سنوات من السجلات بكلفة معقولة' },
        { en: 'The same policies at every regional site', ar: 'السياسات نفسها في كل موقع إقليمي' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the historian and operations databases on all-flash block storage.', ar: 'يشغّل أنظمة الأرشفة التشغيلية وقواعد بيانات العمليات على تخزين كتل بالفلاش بالكامل.' } },
        { p: 'flasharray-e', how: { en: 'Keeps long-term sensor history for engineering studies at disk economics.', ar: 'يحتفظ بسجلات الحساسات طويلة الأمد للدراسات الهندسية بكلفة تضاهي الأقراص.' } },
        { p: 'fusion', how: { en: 'Applies the same placement and protection policies across field and data centre arrays.', ar: 'يطبق سياسات التوزيع والحماية نفسها عبر مصفوفات الحقول ومركز البيانات.' } }
      ],
      value: [
        { en: 'The control room sees current data without delay', ar: 'ترى غرفة التحكم البيانات الحالية دون تأخير' },
        { en: 'Engineers can study years of history in one place', ar: 'يستطيع المهندسون دراسة سنوات من السجلات في مكان واحد' }
      ] },

    { id: 'pipeline-integrity', icon: 'pin', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-c'],
      title: { en: 'Pipeline integrity and inspection data', ar: 'سلامة خطوط الأنابيب وبيانات الفحص' },
      summary: { en: 'Inspection runs analysed quickly, with AI pipelines on Kubernetes.', ar: 'تحليل سريع لعمليات الفحص، مع مسارات ذكاء اصطناعي على Kubernetes.' },
      challenge: { en: 'In-line inspection tools record large data sets on every run. Integrity teams and their analytics must assess them quickly and compare them with earlier runs.', ar: 'تسجل أدوات الفحص الداخلي مجموعات بيانات كبيرة في كل عملية، وعلى فرق السلامة وأدوات التحليل لديها تقييمها بسرعة ومقارنتها بالعمليات السابقة.' },
      requirements: [
        { en: 'Throughput for AI and analytics on large inspection data sets', ar: 'إنتاجية للذكاء الاصطناعي والتحليلات على مجموعات بيانات الفحص الكبيرة' },
        { en: 'Self-service persistent storage for analytics on Kubernetes', ar: 'تخزين دائم بالخدمة الذاتية لتطبيقات التحليل على Kubernetes' },
        { en: 'Every earlier run kept for comparison over the life of the pipeline', ar: 'الاحتفاظ بكل عملية فحص سابقة للمقارنة طوال عمر خط الأنابيب' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds inspection data and feeds the training and analysis jobs.', ar: 'يحتفظ ببيانات الفحص ويغذي مهام التدريب والتحليل.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for the analytics and machine learning platform on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً لمنصة التحليل وتعلم الآلة على Kubernetes.' } },
        { p: 'flasharray-c', how: { en: 'Keeps historical inspection runs online on capacity flash.', ar: 'يُبقي عمليات الفحص التاريخية متاحة على سعة فلاش.' } }
      ],
      value: [
        { en: 'Findings reach integrity engineers sooner', ar: 'تصل النتائج إلى مهندسي السلامة في وقت أقرب' },
        { en: 'Data teams provision storage themselves, without tickets', ar: 'تجهّز فرق البيانات التخزين بنفسها، دون طلبات دعم' }
      ],
      note: { en: 'The inspection analytics, models and dig decisions are the operator’s and its inspection partner’s.', ar: 'تحليلات الفحص والنماذج وقرارات الحفر والإصلاح تعود إلى المشغّل وشريكه في الفحص.' } },

    { id: 'smart-grid', icon: 'grid', kind: 'proposed', products: ['flasharray-x', 'flashblade-s', 'evergreen-one'],
      title: { en: 'Smart grid and meter data', ar: 'بيانات الشبكة الذكية والعدادات' },
      summary: { en: 'Meter and network data stored for billing, operations and analytics.', ar: 'تخزين بيانات العدادات والشبكة للفوترة والتشغيل والتحليل.' },
      challenge: { en: 'Smart meters and network sensors report many times a day for every customer. Utilities use the same data for billing, outage response and demand forecasting.', ar: 'ترسل العدادات الذكية وحساسات الشبكة قراءاتها مرات عديدة يومياً لكل متعامل، وتستخدم شركات المرافق البيانات نفسها للفوترة والاستجابة للانقطاعات والتنبؤ بالطلب.' },
      requirements: [
        { en: 'Low latency for meter data management and billing runs', ar: 'زمن استجابة منخفض لإدارة بيانات العدادات وعمليات الفوترة' },
        { en: 'Analytics on years of interval data', ar: 'تحليلات على سنوات من بيانات القراءات الدورية' },
        { en: 'Capacity that grows as meters and sensors are added', ar: 'سعة تنمو مع إضافة العدادات والحساسات' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the meter data management and billing databases.', ar: 'يشغّل قواعد بيانات إدارة العدادات والفوترة.' } },
        { p: 'flashblade-s', how: { en: 'Holds interval data for the utility’s forecasting and grid analytics.', ar: 'يحتفظ ببيانات القراءات الدورية لأدوات التنبؤ وتحليلات الشبكة لدى شركة المرافق.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow meter roll-outs as a subscription.', ar: 'يتيح للسعة أن تتبع مراحل تركيب العدادات كاشتراك.' } }
      ],
      value: [
        { en: 'Billing runs finish within their windows as data volumes grow', ar: 'تنتهي عمليات الفوترة ضمن نوافذها الزمنية رغم نمو البيانات' },
        { en: 'Operations and analytics use the same trusted data', ar: 'تستخدم فرق التشغيل والتحليل البيانات الموثوقة نفسها' }
      ] },

    { id: 'erp', icon: 'briefcase', kind: 'proposed', products: ['flasharray-x', 'safemode', 'evergreen-forever'],
      title: { en: 'ERP and SAP for energy', ar: 'أنظمة تخطيط موارد المؤسسة وSAP لقطاع الطاقة' },
      summary: { en: 'Fast, protected data for the systems that run assets, supply and customers.', ar: 'بيانات سريعة ومحمية للأنظمة التي تدير الأصول والإمداد والعملاء.' },
      challenge: { en: 'Maintenance, supply chain, finance and customer billing run on ERP systems such as SAP. Slow batch jobs and maintenance outages affect the whole business.', ar: 'تعمل الصيانة وسلاسل الإمداد والمالية وفوترة العملاء على أنظمة تخطيط موارد المؤسسة مثل SAP، وأي بطء في المهام المجمّعة أو توقف للصيانة يؤثر في المؤسسة بأكملها.' },
      requirements: [
        { en: 'Low latency for ERP databases and batch jobs', ar: 'زمن استجابة منخفض لقواعد بيانات تخطيط الموارد والمهام المجمّعة' },
        { en: 'Fast copies of production for testing and upgrades', ar: 'نسخ سريعة من بيئة الإنتاج للاختبار والترقيات' },
        { en: 'Upgrades without planned downtime', ar: 'ترقيات دون توقف مخطط' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs ERP databases, with instant, space-efficient copies for test and development.', ar: 'يشغّل قواعد بيانات تخطيط الموارد، مع نسخ فورية موفرة للمساحة للاختبار والتطوير.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of the ERP environment.', ar: 'يحتفظ بلقطات غير قابلة للتغيير لبيئة تخطيط الموارد.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع.' } }
      ],
      value: [
        { en: 'Batch jobs and month-end runs finish on time', ar: 'تنتهي المهام المجمّعة وعمليات نهاية الشهر في موعدها' },
        { en: 'No downtime windows for storage upgrades', ar: 'لا حاجة إلى نوافذ توقف لترقيات التخزين' }
      ] },

    { id: 'edge-to-core', icon: 'hub', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'pure1'],
      title: { en: 'Edge-to-core data on Kubernetes', ar: 'بيانات من الحافة إلى المركز على Kubernetes' },
      summary: { en: 'Containerized applications at fields and substations, with their data managed to the core.', ar: 'تطبيقات في حاويات في الحقول ومحطات التحويل، مع إدارة بياناتها حتى المركز.' },
      challenge: { en: 'Operators run more applications at remote sites on small Kubernetes clusters. Their data has to persist locally, be protected, and move to the core for wider analysis.', ar: 'يشغّل المشغّلون مزيداً من التطبيقات في المواقع البعيدة على مجموعات Kubernetes صغيرة، ويجب أن تبقى بياناتها محفوظة محلياً ومحمية، وأن تنتقل إلى المركز لتحليل أوسع.' },
      requirements: [
        { en: 'Persistent storage for stateful applications at the edge and in the data centre', ar: 'تخزين دائم للتطبيقات ذات الحالة في المواقع الطرفية وفي مركز البيانات' },
        { en: 'Backup, recovery and data mobility between clusters', ar: 'نسخ احتياطي وتعافٍ وتنقل للبيانات بين المجموعات' },
        { en: 'Central visibility of many small sites', ar: 'رؤية مركزية لعدد كبير من المواقع الصغيرة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services at every site: persistent volumes, backup, disaster recovery and data mobility.', ar: 'يوفر خدمات بيانات Kubernetes في كل موقع: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the core Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes المركزية.' } },
        { p: 'pure1', how: { en: 'Monitors the storage estate from one place.', ar: 'يراقب بيئة التخزين من مكان واحد.' } }
      ],
      value: [
        { en: 'Field applications keep running if the link to the core drops', ar: 'تستمر التطبيقات الميدانية في العمل إذا انقطع الاتصال بالمركز' },
        { en: 'One way to manage container data from the edge to the core', ar: 'أسلوب واحد لإدارة بيانات الحاويات من الحافة إلى المركز' }
      ] },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'portworx', 'fusion'],
      title: { en: 'OT/IT cyber resilience and recovery', ar: 'المرونة السيبرانية والتعافي في أنظمة التشغيل والمعلومات' },
      summary: { en: 'Recovery points an attacker cannot change, for operational and business systems.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، للأنظمة التشغيلية وأنظمة الأعمال.' },
      challenge: { en: 'If ransomware reaches historians, ERP or grid systems, the operator must keep supply flowing and restore quickly, from data it can trust.', ar: 'إذا وصلت برامج الفدية إلى أنظمة الأرشفة التشغيلية أو تخطيط الموارد أو الشبكة، يجب أن يحافظ المشغّل على استمرار الإمداد وأن يتعافى بسرعة، من بيانات يمكنه الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'The same protection for containerized applications', ar: 'الحماية نفسها للتطبيقات المعبأة في حاويات' },
        { en: 'Consistent policies across sites', ar: 'سياسات موحدة عبر المواقع' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'fusion', how: { en: 'Applies the same protection policies across arrays and sites.', ar: 'يطبق سياسات الحماية نفسها عبر المصفوفات والمواقع.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to operations after an incident', ar: 'تعطل أقصر للعمليات بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'From the field to the decision: the data path of a producing asset', ar: 'من الحقل إلى القرار: مسار البيانات لأصل منتج' },
    scenario: { en: 'An operator monitors a producing field, plans new wells from fresh seismic and inspects its export pipeline. Follow the data from sensors and surveys to the engineers who decide, and how it is protected.', ar: 'يراقب مشغّل حقلاً منتجاً، ويخطط لآبار جديدة بناءً على مسح زلزالي حديث، ويفحص خط أنابيب التصدير. تابع البيانات من الحساسات والمسوحات إلى المهندسين الذين يتخذون القرار، وكيف تُحمى.' },
    nodes: [
      { id: 'field', kind: 'source', x: 150, y: 70, icon: 'antenna', name: { en: 'Field sensors and SCADA', ar: 'حساسات الحقل وأنظمة SCADA' },
        role: { en: 'Sensors on wells, compressors and pipelines report pressures, flows and temperatures.', ar: 'ترسل الحساسات على الآبار والضواغط وخطوط الأنابيب قراءات الضغط والتدفق والحرارة.' },
        holds: { en: 'Live readings and alarms', ar: 'القراءات المباشرة والإنذارات' } },
      { id: 'seismic', kind: 'source', x: 500, y: 70, icon: 'radar', name: { en: 'Seismic survey', ar: 'المسح الزلزالي' },
        role: { en: 'A new survey over the field, delivered by the acquisition contractor.', ar: 'مسح جديد فوق الحقل يسلّمه مقاول الاستكشاف.' },
        holds: { en: 'Raw survey data', ar: 'بيانات المسح الأولية' } },
      { id: 'inspect', kind: 'source', x: 850, y: 70, icon: 'pin', name: { en: 'Pipeline inspection run', ar: 'عملية فحص خط الأنابيب' },
        role: { en: 'An in-line inspection tool records the condition of the export pipeline.', ar: 'تسجل أداة الفحص الداخلي حالة خط أنابيب التصدير.' },
        holds: { en: 'Inspection measurements', ar: 'قياسات الفحص' } },
      { id: 'ops', kind: 'app', x: 150, y: 215, icon: 'pulse', name: { en: 'Historian and operations', ar: 'الأرشفة التشغيلية والعمليات' },
        role: { en: 'The operator’s historian, control room and ERP applications.', ar: 'تطبيقات الأرشفة التشغيلية وغرفة التحكم وتخطيط الموارد لدى المشغّل.' },
        holds: { en: 'Writes time-series data, reads asset and work-order records', ar: 'تكتب بيانات السلاسل الزمنية وتقرأ سجلات الأصول وأوامر العمل' } },
      { id: 'subsurface', kind: 'app', x: 500, y: 215, icon: 'layers', name: { en: 'Seismic and reservoir', ar: 'المعالجة الزلزالية والمكامن' },
        role: { en: 'The operator’s processing, interpretation and simulation software on a compute cluster.', ar: 'برامج المعالجة والتفسير والمحاكاة لدى المشغّل على مجموعة حوسبة.' },
        holds: { en: 'Reads survey data, writes models and simulation results', ar: 'تقرأ بيانات المسح وتكتب النماذج ونتائج المحاكاة' } },
      { id: 'integrity', kind: 'app', x: 850, y: 215, icon: 'cube', name: { en: 'Integrity analytics', ar: 'تحليلات السلامة' },
        role: { en: 'The inspection partner’s analytics and AI models, running on Kubernetes.', ar: 'تحليلات شريك الفحص ونماذج الذكاء الاصطناعي لديه، وتعمل على Kubernetes.' },
        holds: { en: 'Reads inspection data, writes findings', ar: 'تقرأ بيانات الفحص وتكتب النتائج' } },
      { id: 'engineer', kind: 'human', x: 675, y: 140, icon: 'user', name: { en: 'Asset engineer', ar: 'مهندس الأصول' },
        role: { en: 'Reviews simulation results and integrity findings and makes the decision.', ar: 'يراجع نتائج المحاكاة ونتائج السلامة ويتخذ القرار.' },
        holds: { en: 'Sees what the applications present', ar: 'يطّلع على ما تعرضه التطبيقات' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Operations and business systems', ar: 'أنظمة التشغيل والأعمال' },
        role: { en: 'Low-latency block storage for the historian, operations and ERP databases, replicated to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات الأرشفة التشغيلية والعمليات وتخطيط الموارد، مع نسخ متماثل إلى موقع ثانٍ.' },
        holds: { en: 'Sensor history, asset records, work orders', ar: 'سجلات الحساسات وسجلات الأصول وأوامر العمل' } },
      { id: 'fb', kind: 'everpure', x: 500, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Seismic, simulation and AI data', ar: 'بيانات المسوحات والمحاكاة والذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage that feeds the compute cluster and the AI training jobs.', ar: 'تخزين موحد للملفات والكائنات يغذي مجموعة الحوسبة ومهام تدريب الذكاء الاصطناعي.' },
        holds: { en: 'Surveys, models, inspection data, backups', ar: 'المسوحات والنماذج وبيانات الفحص والنسخ الاحتياطية' } },
      { id: 'px', kind: 'portworx', x: 850, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the analytics on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث للتحليلات العاملة على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A replica of the operational records, so operations continue if the first site fails.', ar: 'نسخة متماثلة من السجلات التشغيلية، لتستمر العمليات إذا تعطل الموقع الأول.' },
        holds: { en: 'Replica of operations and business data', ar: 'نسخة متماثلة من بيانات التشغيل والأعمال' } }
    ],
    steps: [
      { edges: [['field', 'ops']], text: { en: 'Sensors across the field stream readings through SCADA to the operator’s historian and control room applications.', ar: 'ترسل الحساسات في أنحاء الحقل قراءاتها عبر أنظمة SCADA إلى تطبيقات الأرشفة التشغيلية وغرفة التحكم لدى المشغّل.' } },
      { edges: [['ops', 'fa'], ['fa', 'ops']], text: { en: 'The historian writes every reading to FlashArray//X and answers the control room’s queries, with ERP and work orders on the same platform.', ar: 'يكتب نظام الأرشفة كل قراءة على FlashArray//X ويجيب عن استعلامات غرفة التحكم، مع أنظمة تخطيط الموارد وأوامر العمل على المنصة نفسها.' } },
      { edges: [['seismic', 'subsurface'], ['subsurface', 'fb'], ['fb', 'subsurface']], text: { en: 'The new survey is loaded onto FlashBlade//S. The operator’s processing and simulation software reads it in parallel across the compute cluster and writes back models and results.', ar: 'يُحمَّل المسح الجديد على FlashBlade//S، وتقرأه برامج المعالجة والمحاكاة لدى المشغّل بالتوازي عبر مجموعة الحوسبة، ثم تكتب النماذج والنتائج.' } },
      { edges: [['inspect', 'integrity'], ['integrity', 'px']], text: { en: 'Inspection data reaches the integrity analytics on Kubernetes. Portworx gives each job the persistent volumes it requests.', ar: 'تصل بيانات الفحص إلى تحليلات السلامة على Kubernetes، ويوفر Portworx لكل مهمة وحدات التخزين الدائمة التي تطلبها.' } },
      { edges: [['px', 'fb']], text: { en: 'The analytics and AI models compare the run with earlier inspections, reading the history and training data held on FlashBlade//S.', ar: 'تقارن التحليلات ونماذج الذكاء الاصطناعي عملية الفحص بالعمليات السابقة، بقراءة السجلات وبيانات التدريب المحفوظة على FlashBlade//S.' } },
      { edges: [['subsurface', 'engineer'], ['integrity', 'engineer']], text: { en: 'The asset engineer reviews the simulation cases and the integrity findings, then decides where to drill and which sections to repair. The applications and storage support the decision; they do not make it.', ar: 'يراجع مهندس الأصول حالات المحاكاة ونتائج السلامة، ثم يقرر مواقع الحفر والأجزاء التي تحتاج إلى إصلاح. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['fa', 'dr']], text: { en: 'Operational records are replicated to a second site, and Everpure Fusion applies the same policies to both, so operations continue if a site fails.', ar: 'تُنسخ السجلات التشغيلية إلى موقع ثانٍ، ويطبق Everpure Fusion السياسات نفسها على الموقعين، فتستمر العمليات إذا تعطل أحدهما.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots, and Portworx backs up the containerized analytics to object storage. After an attack, systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير، وينسخ Portworx التحليلات المعبأة في حاويات احتياطياً إلى تخزين الكائنات. وبعد أي هجوم، تُستعاد الأنظمة من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (energy industry) */
  const STORIES = [
    { id: 'rosen', kind: 'documented', portworx: true, region: { en: 'Europe, Middle East and Africa', ar: 'أوروبا والشرق الأوسط وأفريقيا' },
      customer: { en: 'ROSEN Group, with managed services partner Concat', ar: 'مجموعة ROSEN، مع شريك الخدمات المُدارة Concat' },
      title: { en: 'AI for pipeline inspection, with containers on Portworx', ar: 'الذكاء الاصطناعي لفحص خطوط الأنابيب، مع حاويات على Portworx' },
      products: ['flasharray-c', 'flasharray-x', 'flashblade-s', 'portworx'],
      productsNote: { en: 'Listed on the story as FlashArray//C, FlashArray//X, FlashBlade//S and Portworx.', ar: 'مدرجة في القصة: FlashArray//C وFlashArray//X وFlashBlade//S وPortworx.' },
      challenge: { en: 'Having inspected and mapped a vast majority of the world’s pipelines over 40 years, and amassed around 20 petabytes of data, ROSEN Group set out to build an AI platform. It needed fast, highly available, scalable storage that supported a containerized approach.', ar: 'بعد أن فحصت مجموعة ROSEN ورسمت خرائط الغالبية العظمى من خطوط الأنابيب في العالم على مدى 40 عاماً، وجمعت نحو 20 بيتابايت من البيانات، شرعت في بناء منصة للذكاء الاصطناعي. واحتاجت إلى تخزين سريع وعالي الإتاحة وقابل للتوسع يدعم نهج الحاويات.' },
      solution: { en: 'Portworx provides storage for the container platform, so teams request and deploy storage as needed, and provisions clusters across regional cloud environments. FlashArray and FlashBlade provide the all-flash storage for the AI platform and everyday needs.', ar: 'يوفر Portworx التخزين لمنصة الحاويات، فتطلب الفرق التخزين وتنشره عند الحاجة، كما يجهّز المجموعات عبر بيئات سحابية إقليمية. ويوفر FlashArray وFlashBlade تخزين الفلاش بالكامل لمنصة الذكاء الاصطناعي والاحتياجات اليومية.' },
      results: [
        { en: 'Around 99% of the platform automated and managed as code', ar: 'أتمتة نحو 99% من المنصة وإدارتها كشيفرة برمجية', src: 'ep-rosen' },
        { en: 'Storage requests from about 1,000 ports, each requesting 50 persistent volume claims (PVCs) every five minutes, deployed on FlashBlade in under a second', ar: 'طلبات تخزين من نحو 1,000 منفذ، يطلب كل منها 50 مطالبة بوحدات تخزين دائمة (PVC) كل خمس دقائق، تُنشر على FlashBlade في أقل من ثانية', src: 'ep-rosen' },
        { en: 'The pilot phase generated 150 terabytes of data that multiple specialists can evaluate simultaneously', ar: 'أنتجت المرحلة التجريبية 150 تيرابايت من البيانات يمكن لعدة مختصين تقييمها في الوقت نفسه', src: 'ep-rosen' }
      ],
      relevance: { en: 'A pipeline inspection company running AI on Kubernetes over petabytes of inspection data: the pattern of the pipeline integrity and edge-to-core use cases here.', ar: 'شركة لفحص خطوط الأنابيب تشغّل الذكاء الاصطناعي على Kubernetes فوق بيتابايتات من بيانات الفحص، وهو نمط حالتي سلامة خطوط الأنابيب والبيانات من الحافة إلى المركز هنا.' },
      src: ['ep-rosen'] },

    { id: 'ugi', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'UGI Corporation', ar: 'UGI Corporation' },
      title: { en: 'One cyber-resilient storage approach across a group of energy companies', ar: 'نهج تخزين واحد يتمتع بالمرونة السيبرانية عبر مجموعة من شركات الطاقة' },
      products: ['flasharray-x', 'flashblade-s', 'evergreen-forever', 'pure1', 'safemode'],
      productsNote: { en: 'Listed on the story as Evergreen//Forever, FlashArray//X, FlashBlade, Pure1 and Purity; the story also describes SafeMode on FlashBlade, used with Commvault backup.', ar: 'مدرجة في القصة: Evergreen//Forever وFlashArray//X وFlashBlade وPure1 وPurity؛ وتصف القصة أيضاً استخدام SafeMode على FlashBlade مع نسخ Commvault الاحتياطي.' },
      challenge: { en: 'Each of UGI’s five companies, supplying natural gas, liquefied petroleum gas, electricity and renewables, ran its own storage, mostly aging disk systems. Upgrades meant outages of up to 48 hours for core systems, including SAP ERP.', ar: 'كانت كل شركة من شركات UGI الخمس، التي توفر الغاز الطبيعي وغاز البترول المسال والكهرباء والطاقة المتجددة، تدير تخزينها الخاص، ومعظمه أنظمة أقراص متقادمة. وكانت الترقيات تعني توقفاً يصل إلى 48 ساعة للأنظمة الأساسية، ومنها SAP ERP.' },
      solution: { en: 'Eight racks of disk were consolidated onto FlashArray//X in 6U, with Evergreen//Forever for non-disruptive upgrades. FlashBlade with SafeMode serves as the Commvault backup target, ActiveCluster replication protects core workloads, and Pure1 gives every IT team one view.', ar: 'جرى دمج ثماني خزائن من الأقراص في FlashArray//X بحجم 6U، مع Evergreen//Forever للترقيات دون انقطاع. ويعمل FlashBlade مع SafeMode وجهةً للنسخ الاحتياطي عبر Commvault، ويحمي النسخ المتماثل ActiveCluster الأحمال الأساسية، ويمنح Pure1 كل فرق تقنية المعلومات رؤية موحدة.' },
      results: [
        { en: 'Zero downtime during storage upgrades and maintenance, replacing 48-hour downtime windows', ar: 'صفر توقف أثناء ترقيات التخزين وصيانته، بدلاً من نوافذ توقف تبلغ 48 ساعة', src: 'ep-ugi' },
        { en: '87% reduction in data center rack space', ar: 'خفض مساحة الخزائن في مركز البيانات بنسبة 87%', src: 'ep-ugi' },
        { en: 'Backup jobs around 20% faster, with backup windows 60% shorter', ar: 'مهام نسخ احتياطي أسرع بنحو 20%، ونوافذ نسخ احتياطي أقصر بنسبة 60%', src: 'ep-ugi' }
      ],
      relevance: { en: 'An energy group running SAP and core operations across several companies, with immutable backups: the profile of the ERP and cyber resilience use cases here.', ar: 'مجموعة طاقة تشغّل SAP والعمليات الأساسية عبر عدة شركات، مع نسخ احتياطية غير قابلة للتغيير، وهو ملف حالتي تخطيط الموارد والمرونة السيبرانية هنا.' },
      src: ['ep-ugi'] },

    { id: 'metrogas', kind: 'documented', region: { en: 'Latin America (Argentina)', ar: 'أمريكا اللاتينية (الأرجنتين)' },
      customer: { en: 'MetroGAS', ar: 'MetroGAS' },
      title: { en: 'Billing, SAP and IoT network data for a gas distributor', ar: 'بيانات الفوترة وSAP وشبكة إنترنت الأشياء لموزع غاز' },
      products: ['flasharray-x', 'flasharray-c', 'pure1', 'safemode'],
      productsNote: { en: 'Listed in the case study as FlashArray//X, FlashArray//C and Pure1; the case study also describes SafeMode snapshots for backup and recovery.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وFlashArray//C وPure1؛ وتصف الدراسة أيضاً لقطات SafeMode للنسخ الاحتياطي والاستعادة.' },
      challenge: { en: 'Argentina’s largest gas distributor by number of clients had to move to monthly invoicing under new regulation, maintain an aging gas network more proactively and meet rising expectations for digital services.', ar: 'كان على أكبر موزع للغاز في الأرجنتين من حيث عدد العملاء الانتقال إلى الفوترة الشهرية بموجب لوائح جديدة، وصيانة شبكة غاز متقادمة بشكل أكثر استباقية، وتلبية التوقعات المتزايدة للخدمات الرقمية.' },
      solution: { en: 'FlashArray//X handles day-to-day customer workloads such as billing, FlashArray//C supports core processes such as CRM, and SafeMode snapshots protect network and customer data. Data from IoT sensors on the pipelines sits on the same platform.', ar: 'يتولى FlashArray//X أحمال العملاء اليومية مثل الفوترة، ويدعم FlashArray//C العمليات الأساسية مثل إدارة علاقات العملاء، وتحمي لقطات SafeMode بيانات الشبكة والعملاء. وتُحفظ بيانات حساسات إنترنت الأشياء على خطوط الأنابيب على المنصة نفسها.' },
      results: [
        { en: 'Batch processing times for invoices reduced by 40%: 140,000 invoice documents now processed in half the time once needed for 70,000', ar: 'خفض زمن المعالجة المجمّعة للفواتير بنسبة 40%: تُعالج الآن 140,000 فاتورة في نصف الوقت الذي كانت تستغرقه 70,000 فاتورة', src: 'ep-metrogas-pdf' },
        { en: 'Time to clone and test new SAP processes reduced from hours to minutes', ar: 'تقليص وقت استنساخ عمليات SAP الجديدة واختبارها من ساعات إلى دقائق', src: 'ep-metrogas' },
        { en: 'Network data secured with IoT sensor monitoring', ar: 'تأمين بيانات الشبكة مع مراقبتها بحساسات إنترنت الأشياء', src: 'ep-metrogas' },
        { en: 'Data centre footprint cut from four racks to one', ar: 'تقليص المساحة في مركز البيانات من أربع خزائن إلى خزانة واحدة', src: 'ep-metrogas-pdf' }
      ],
      relevance: { en: 'A gas utility with pipeline sensor data, SAP and regulated billing on one platform: close to the historian, smart grid and ERP use cases here.', ar: 'شركة مرافق للغاز تجمع بيانات حساسات خطوط الأنابيب وSAP والفوترة الخاضعة للتنظيم على منصة واحدة، وهي قريبة من حالات الأرشفة التشغيلية والشبكة الذكية وتخطيط الموارد هنا.' },
      src: ['ep-metrogas', 'ep-metrogas-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'AI in inspection and maintenance', ar: 'الذكاء الاصطناعي في الفحص والصيانة' },
      text: { en: 'Operators and their partners use more AI to review inspection runs and sensor data, with engineers deciding what to act on.', ar: 'يستخدم المشغّلون وشركاؤهم الذكاء الاصطناعي بشكل أكبر لمراجعة عمليات الفحص وبيانات الحساسات، مع بقاء قرار التنفيذ للمهندسين.' },
      data: { en: 'Inspection and sensor histories become training data, and need fast, shared access.', ar: 'تتحول سجلات الفحص والحساسات إلى بيانات تدريب، وتحتاج إلى وصول سريع ومشترك.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Grids with more renewables', ar: 'شبكات بحصة أكبر من الطاقة المتجددة' },
      text: { en: 'More solar and wind on the grid make forecasting and balancing more data-intensive.', ar: 'يزيد دخول مزيد من الطاقة الشمسية وطاقة الرياح إلى الشبكة من اعتماد التنبؤ والموازنة على البيانات.' },
      data: { en: 'Higher-frequency meter and network data, analysed closer to real time.', ar: 'بيانات عدادات وشبكة بوتيرة أعلى، تُحلل في وقت أقرب إلى اللحظي.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Edge computing in the field', ar: 'الحوسبة الطرفية في الحقل' },
      text: { en: 'More applications run on Kubernetes at fields, platforms and substations.', ar: 'يعمل مزيد من التطبيقات على Kubernetes في الحقول والمنصات ومحطات التحويل.' },
      data: { en: 'Container data managed and protected the same way from the edge to the core.', ar: 'إدارة بيانات الحاويات وحمايتها بالأسلوب نفسه من الحافة إلى المركز.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Digital twins of whole assets', ar: 'توائم رقمية لأصول كاملة' },
      text: { en: 'Subsurface, facility and network data combine into models engineers use to plan and operate.', ar: 'تجتمع بيانات ما تحت السطح والمنشآت والشبكات في نماذج يستخدمها المهندسون للتخطيط والتشغيل.' },
      data: { en: 'Decades of data kept online, connected and protected for the life of the asset.', ar: 'عقود من البيانات تبقى متاحة ومترابطة ومحمية طوال عمر الأصل.' } }
  ];

  return {
    id: 'energy', reviewed: '2026-12-03',
    intro: {
      en: 'Energy companies explore, produce, transport and distribute around the clock, guided by seismic, sensor and operations data. The applications, models and operational decisions are the operator’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تعمل شركات الطاقة في الاستكشاف والإنتاج والنقل والتوزيع على مدار الساعة، مسترشدة ببيانات المسوحات الزلزالية والحساسات والعمليات. التطبيقات والنماذج والقرارات التشغيلية ملك للمشغّل نفسه؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
