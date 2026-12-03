/* =====================================================================
   EVERPURE EXPERIENCE: ENERGY, OIL & GAS

   Content for the industry template (industry.js), reconciled with the client’s Everpure
   Industry Content Master v1 (CM) on 3 December 2026. Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - The overview, the four key challenges, the eight use cases (ids, order, titles and
     technology baseline), the architecture scenario (components, flows and steps) and the three
     outlook horizons follow the CM. Supporting research (priorities, infrastructure challenges,
     data profile, requirements and outlook items) is our own and is labelled as supporting.
   - Technologies beyond the CM baseline are few, flagged `add: true` and shown "For technical
     review"; optional portfolio extensions are shown only where the CM lists them.
   - Hero figures are published by a third party (Government of Dubai Media Office, reporting
     Dubai Electricity and Water Authority, DEWA, July 2025), re-checked on 3 December 2026.
   - Stories are published Everpure and Portworx implementations in the energy industry, all
     scope 'direct': ROSEN Group (pipeline inspection, the CM's Portworx page added), UGI
     Corporation (energy distribution) and MetroGAS (natural gas distribution). Results are
     quoted from the source pages and case-study PDF, which were fetched on 3 December 2026.
     A model is named only where the source names it; otherwise the family is used.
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
    'px-rosen': {
      title: 'ROSEN Group Innovates Pipeline Inspections with AI, Powered by the Pure Storage Platform',
      publisher: { en: 'Portworx by Everpure, customer story', ar: 'Portworx من Everpure، قصة عميل' },
      url: 'https://portworx.com/customers/rosengroup/', date: null, checked: '2026-12-03'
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
    { id: 'dubai-grid-data', viz: 'count', value: 15, unit: { en: 'million+', ar: 'مليون+' }, kind: 'context',
      label: { en: 'units of data collected every day from Dubai’s electricity distribution network and analysed by DEWA', ar: 'وحدة بيانات تُجمع يومياً من شبكة توزيع الكهرباء في دبي وتحللها هيئة كهرباء ومياه دبي' },
      src: ['dmo-dewa-ai-2025'] },
    { id: 'dubai-meters', viz: 'count', value: 1.2, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'smart electricity meters deployed by DEWA across Dubai', ar: 'عداد كهرباء ذكي ركّبته هيئة كهرباء ومياه دبي في أنحاء الإمارة' },
      src: ['dmo-dewa-ai-2025'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the CM's four challenges, in order: the visible framework */
    key: [
      { icon: 'radar', title: { en: 'Massive seismic and simulation datasets', ar: 'بيانات زلزالية وبيانات محاكاة ضخمة' },
        text: { en: 'A single survey can run to petabytes, and processing and reservoir simulation read it many times over. Storage that cannot keep up leaves costly compute clusters waiting.', ar: 'قد يبلغ المسح الزلزالي الواحد بيتابايتات، وتعيد المعالجة ومحاكاة المكامن قراءته مرات عديدة. وإذا لم يواكب التخزين ذلك، بقيت مجموعات الحوسبة المكلفة في انتظار البيانات.' } },
      { icon: 'pulse', title: { en: 'Industrial telemetry and inspection growth', ar: 'نمو بيانات القياس الصناعي والفحص' },
        text: { en: 'Sensors on wells, plants and pipelines report continuously, and every inspection run adds imagery and measurements that are kept for the life of the asset.', ar: 'ترسل الحساسات على الآبار والمحطات وخطوط الأنابيب قراءاتها باستمرار، وتضيف كل عملية فحص صوراً وقياسات يُحتفظ بها طوال عمر الأصل.' } },
      { icon: 'clock', title: { en: 'Critical operational continuity', ar: 'استمرارية العمليات الحيوية' },
        text: { en: 'Control rooms, historians, ERP and billing run around the clock. Upgrades, outages and cyber incidents all have to be planned for, with recovery that is designed and tested.', ar: 'تعمل غرف التحكم وأنظمة الأرشفة التشغيلية وتخطيط الموارد والفوترة على مدار الساعة، فلا بد من التخطيط للترقيات والانقطاعات والحوادث السيبرانية، مع تعافٍ مصمَّم ومُختبَر مسبقاً.' } },
      { icon: 'horizon', title: { en: 'Infrastructure sustainability', ar: 'استدامة البنية التحتية' },
        text: { en: 'Energy companies report on emissions and power use, including their own data centres. Space, power and hardware refresh cycles are part of that picture.', ar: 'تُفصح شركات الطاقة عن انبعاثاتها واستهلاكها للطاقة، ومنها مراكز بياناتها، وتدخل المساحة والطاقة ودورات تجديد الأجهزة ضمن هذه الصورة.' } }
    ],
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
      { icon: 'clock', title: { en: 'Round-the-clock operations', ar: 'عمليات على مدار الساعة' },
        text: { en: 'Control rooms, historians and billing run day and night, so upgrades and maintenance have to be planned around them.', ar: 'تعمل غرف التحكم وأنظمة الأرشفة التشغيلية والفوترة ليلاً ونهاراً، لذا يجب تخطيط الترقيات والصيانة بما لا يعطّلها.' } },
      { icon: 'alert', title: { en: 'Cyber threats across OT and IT', ar: 'تهديدات سيبرانية تطال التشغيل والمعلوماتية' },
        text: { en: 'Energy is critical national infrastructure, and a target. Recovery plans need protected copies, separation and tested procedures.', ar: 'الطاقة بنية تحتية وطنية حيوية وهدف للهجمات، وتحتاج خطط التعافي إلى نسخ محمية وفصل بين البيئات وإجراءات مُختبَرة.' } },
      { icon: 'sites', title: { en: 'Remote sites, central data', ar: 'مواقع بعيدة وبيانات مركزية' },
        text: { en: 'Data starts at fields, platforms and substations far from the data centre, and has to reach the core reliably.', ar: 'تنشأ البيانات في الحقول والمنصات ومحطات التحويل البعيدة عن مركز البيانات، ويجب أن تصل إلى المركز بشكل موثوق.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native platforms', ar: 'الانتقال إلى المنصات السحابية الأصلية' },
        text: { en: 'New analytics and AI applications are built on containers and Kubernetes, and still need persistent, protected data.', ar: 'تُبنى تطبيقات التحليل والذكاء الاصطناعي الجديدة على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية.' } }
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
        { icon: 'grid', label: { en: 'Smart meter and emissions data', ar: 'بيانات العدادات الذكية والانبعاثات' }, v: [2, 3, 3, 3] },
        { icon: 'briefcase', label: { en: 'ERP and customer records', ar: 'أنظمة تخطيط الموارد وسجلات العملاء' }, v: [3, 1, 3, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM's eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'energy-01', kind: 'proposed', icon: 'radar', products: ['flashblade-s', 'flashblade-exa'],
      title: { en: 'Seismic Data Processing & Exploration', ar: 'معالجة البيانات الزلزالية والاستكشاف' },
      summary: { en: 'Scalable scientific processing infrastructure.', ar: 'بنية قابلة للتوسع للمعالجة العلمية.' },
      challenge: { en: 'Process large geological and seismic datasets. A single survey can run to petabytes, and processing reads it many times over, so slow storage leaves expensive compute clusters waiting.', ar: 'معالجة مجموعات كبيرة من البيانات الجيولوجية والزلزالية. فقد يبلغ المسح الواحد بيتابايتات، وتقرأه المعالجة مرات عديدة، وأي بطء في التخزين يترك مجموعات الحوسبة المكلفة في حالة انتظار.' },
      requirements: [
        { en: 'Parallel read/write throughput', ar: 'إنتاجية قراءة وكتابة متوازية' },
        { en: 'HPC compute integration', ar: 'تكامل مع حوسبة HPC' },
        { en: 'Scratch and checkpoint data', ar: 'بيانات مؤقتة للمعالجة ونقاط حفظ' },
        { en: 'Years of survey archives kept online for reprocessing', ar: 'إبقاء أرشيف المسوحات لسنوات متاحاً لإعادة المعالجة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Performance-oriented file and object storage that serves active survey, scratch and checkpoint data to the processing cluster.', ar: 'تخزين للملفات والكائنات موجّه للأداء، يخدم بيانات المسوحات النشطة والبيانات المؤقتة ونقاط الحفظ لمجموعة المعالجة.' } },
        { p: 'flashblade-exa', how: { en: 'For very large-scale processing environments only, where the size of the cluster and the data justify it after sizing.', ar: 'لبيئات المعالجة الواسعة جداً فقط، حين يبرّر حجم المجموعة والبيانات ذلك بعد دراسة التحجيم.' } },
        { p: 'flashblade-e', add: true, how: { en: 'Capacity-oriented FlashBlade can keep completed surveys and processed volumes online for reprocessing, separate from the performance tier.', ar: 'يمكن لطراز FlashBlade الموجّه للسعة أن يُبقي المسوحات المكتملة والأحجام المعالجة متاحة لإعادة المعالجة، بمعزل عن طبقة الأداء.' } }
      ],
      value: [
        { en: 'The operator’s processing software is less likely to wait on data access', ar: 'تقل احتمالات انتظار برامج المعالجة لدى المشغّل للوصول إلى البيانات' },
        { en: 'Older surveys can be reprocessed without a long restore from tape', ar: 'يمكن إعادة معالجة المسوحات القديمة دون استعادة طويلة من الأشرطة' }
      ],
      note: { en: 'The processing software, compute cluster and interpretation are the operator’s and its partners’.', ar: 'برامج المعالجة ومجموعة الحوسبة والتفسير تعود إلى المشغّل وشركائه.' } },

    { id: 'energy-02', kind: 'proposed', icon: 'layers', products: ['flashblade-exa', 'flasharray', 'hpc-infra'],
      title: { en: 'Reservoir Simulation & Engineering', ar: 'محاكاة المكامن والهندسة' },
      summary: { en: 'Responsive engineering data workflows.', ar: 'مسارات عمل هندسية سريعة الاستجابة للبيانات.' },
      challenge: { en: 'Support compute-intensive reservoir models. Engineers run many simulation cases to compare development options; each run writes large results, and project databases must stay responsive for the whole team.', ar: 'دعم نماذج المكامن كثيفة الحوسبة. يشغّل المهندسون حالات محاكاة عديدة للمقارنة بين خيارات التطوير، وكل تشغيل يكتب نتائج كبيرة، ويجب أن تبقى قواعد بيانات المشاريع سريعة الاستجابة للفريق بأكمله.' },
      requirements: [
        { en: 'Parallel file access', ar: 'وصول متوازٍ إلى الملفات' },
        { en: 'Metadata throughput', ar: 'إنتاجية عالية للبيانات الوصفية' },
        { en: 'Checkpoint storage', ar: 'تخزين نقاط الحفظ' },
        { en: 'Low latency for interpretation and project databases', ar: 'زمن استجابة منخفض لقواعد بيانات التفسير والمشاريع' }
      ],
      fit: [
        { p: 'flashblade-exa', how: { en: 'Large-scale parallel file storage for simulation inputs, checkpoints and results, where the simulation estate is large enough to justify it.', ar: 'تخزين ملفات متوازٍ واسع النطاق لمدخلات المحاكاة ونقاط الحفظ والنتائج، حين تكون بيئة المحاكاة كبيرة بما يبرّر ذلك.' } },
        { p: 'flasharray', how: { en: 'FlashArray, with the model chosen by sizing, for the project, well and interpretation databases.', ar: 'FlashArray، مع تحديد الطراز وفق دراسة التحجيم، لقواعد بيانات المشاريع والآبار والتفسير.' } },
        { p: 'hpc-infra', how: { en: 'The operator’s or partner’s HPC cluster runs the simulator. It is third-party compute, not an Everpure product.', ar: 'تشغّل مجموعة HPC لدى المشغّل أو شريكه برنامج المحاكاة، وهي حوسبة من جهة أخرى وليست من منتجات Everpure.' } }
      ],
      value: [
        { en: 'More simulation cases can fit into each study', ar: 'يمكن أن تتسع كل دراسة لعدد أكبر من حالات المحاكاة' },
        { en: 'Project teams work from one shared copy of the data', ar: 'تعمل فرق المشاريع على نسخة واحدة مشتركة من البيانات' }
      ],
      note: { en: 'The simulation software, models and development decisions are the operator’s.', ar: 'برامج المحاكاة والنماذج وقرارات التطوير تعود إلى المشغّل.' } },

    { id: 'energy-03', kind: 'proposed', icon: 'aispark', products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'AI-Powered Predictive Maintenance', ar: 'الصيانة التنبؤية بالذكاء الاصطناعي' },
      summary: { en: 'Infrastructure supporting maintenance analytics.', ar: 'بنية تحتية تدعم تحليلات الصيانة.' },
      challenge: { en: 'Analyse refinery, rig and production equipment telemetry. Thousands of sensors on pumps, compressors and turbines report continuously, and maintenance models need years of that history to learn from.', ar: 'تحليل بيانات القياس من معدات المصافي ومنصات الحفر والإنتاج. ترسل آلاف الحساسات على المضخات والضواغط والتوربينات قراءاتها باستمرار، وتحتاج نماذج الصيانة إلى سنوات من هذه السجلات لتتعلم منها.' },
      requirements: [
        { en: 'Historical sensor data', ar: 'بيانات الحساسات التاريخية' },
        { en: 'GPU data pipelines', ar: 'مسارات بيانات لوحدات GPU' },
        { en: 'Persistent application volumes', ar: 'وحدات تخزين دائمة للتطبيقات' },
        { en: 'Training data shared between data scientists and production scoring', ar: 'بيانات تدريب مشتركة بين علماء البيانات وتشغيل النماذج في الإنتاج' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the sensor history and training data sets, and feeds the GPU pipelines that train and score maintenance models.', ar: 'يحتفظ بسجلات الحساسات ومجموعات بيانات التدريب، ويغذي مسارات GPU التي تدرّب نماذج الصيانة وتشغّلها.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure combining supported GPU compute and Everpure storage, with the configuration selected for the project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة GPU مدعومة وتخزين Everpure، مع تحديد التكوين وفق المشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes for the containerised analytics and maintenance applications on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة لتطبيقات التحليل والصيانة المعبأة في حاويات على Kubernetes.' } }
      ],
      value: [
        { en: 'Data teams can train on more of the equipment history', ar: 'تستطيع فرق البيانات التدريب على جزء أكبر من سجلات المعدات' },
        { en: 'One data platform from experimentation to production scoring', ar: 'منصة بيانات واحدة من التجربة إلى التشغيل في الإنتاج' }
      ],
      note: { en: 'The maintenance models and the decisions on what to repair are the operator’s and its engineers’.', ar: 'نماذج الصيانة وقرارات الإصلاح تعود إلى المشغّل ومهندسيه.' } },

    { id: 'energy-04', kind: 'proposed', icon: 'pin', products: ['flashblade', 'flasharray', 'portworx'],
      title: { en: 'Pipeline Inspection & Asset Integrity', ar: 'فحص خطوط الأنابيب وسلامة الأصول' },
      summary: { en: 'Scalable inspection analytics and data retrieval.', ar: 'تحليلات فحص قابلة للتوسع واسترجاع سهل للبيانات.' },
      challenge: { en: 'Process inspection imagery and condition data. In-line inspection tools and drones record large data sets on every run, and integrity teams compare each run with earlier ones over the life of the pipeline.', ar: 'معالجة صور الفحص وبيانات الحالة. تسجل أدوات الفحص الداخلي والطائرات المسيّرة مجموعات بيانات كبيرة في كل عملية، وتقارن فرق السلامة كل عملية بما سبقها طوال عمر خط الأنابيب.' },
      requirements: [
        { en: 'Large file/object repository', ar: 'مستودع كبير للملفات والكائنات' },
        { en: 'High-throughput analytics', ar: 'تحليلات عالية الإنتاجية' },
        { en: 'Metadata database', ar: 'قاعدة بيانات للبيانات الوصفية' },
        { en: 'Self-service persistent storage for analytics on Kubernetes', ar: 'تخزين دائم بالخدمة الذاتية لتطبيقات التحليل على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'FlashBlade, with the model chosen by sizing, holds inspection imagery and run data and feeds the analytics and AI jobs.', ar: 'يحتفظ FlashBlade، مع تحديد الطراز وفق دراسة التحجيم، بصور الفحص وبيانات العمليات ويغذي مهام التحليل والذكاء الاصطناعي.' } },
        { p: 'flasharray', how: { en: 'FlashArray, with the model chosen by sizing, runs the metadata and asset-integrity databases.', ar: 'يشغّل FlashArray، مع تحديد الطراز وفق دراسة التحجيم، قواعد البيانات الوصفية وقواعد بيانات سلامة الأصول.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for the inspection analytics platform on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً لمنصة تحليلات الفحص على Kubernetes.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Classify and contextualise supported inspection repositories.', ar: 'تصنيف مستودعات الفحص المدعومة وربطها بسياقها.' } }
      ],
      value: [
        { en: 'Findings can reach integrity engineers sooner', ar: 'يمكن أن تصل النتائج إلى مهندسي السلامة في وقت أقرب' },
        { en: 'Earlier runs stay easy to find and compare', ar: 'تبقى عمليات الفحص السابقة سهلة الإيجاد والمقارنة' }
      ],
      note: { en: 'The inspection analytics, models and repair decisions are the operator’s and its inspection partner’s.', ar: 'تحليلات الفحص والنماذج وقرارات الإصلاح تعود إلى المشغّل وشريكه في الفحص.' } },

    { id: 'energy-05', kind: 'proposed', icon: 'factory', products: ['flasharray', 'flashblade', 'portworx'],
      title: { en: 'Digital Oilfields & Industrial Digital Twins', ar: 'الحقول الرقمية والتوائم الرقمية الصناعية' },
      summary: { en: 'Scalable simulation and operational analytics.', ar: 'محاكاة وتحليلات تشغيلية قابلة للتوسع.' },
      challenge: { en: 'Support virtual models of industrial assets. A digital twin combines live SCADA and historian data with engineering models, so it needs current operational data and years of history in one place.', ar: 'دعم النماذج الافتراضية للأصول الصناعية. يجمع التوأم الرقمي بيانات SCADA وأنظمة الأرشفة التشغيلية الحية مع النماذج الهندسية، لذا يحتاج إلى البيانات التشغيلية الحالية وسنوات من السجلات في مكان واحد.' },
      requirements: [
        { en: 'Operational databases', ar: 'قواعد بيانات تشغيلية' },
        { en: 'IoT history', ar: 'سجلات إنترنت الأشياء' },
        { en: 'Analytics compute and application storage', ar: 'حوسبة للتحليلات وتخزين للتطبيقات' },
        { en: 'Consistent low latency for continuous time-series writes and queries', ar: 'زمن استجابة منخفض وثابت لعمليات الكتابة والاستعلام المستمرة للسلاسل الزمنية' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'FlashArray, with the model chosen by sizing, runs the historian and operational databases the twin reads from.', ar: 'يشغّل FlashArray، مع تحديد الطراز وفق دراسة التحجيم، أنظمة الأرشفة التشغيلية وقواعد البيانات التي يقرأ منها التوأم الرقمي.' } },
        { p: 'flashblade', how: { en: 'FlashBlade, with the model chosen by sizing, keeps long IoT history and simulation outputs for analytics.', ar: 'يحتفظ FlashBlade، مع تحديد الطراز وفق دراسة التحجيم، بسجلات إنترنت الأشياء الطويلة ومخرجات المحاكاة للتحليلات.' } },
        { p: 'portworx', how: { en: 'Provides persistent data services for the containerised twin and analytics applications.', ar: 'يوفر خدمات بيانات دائمة لتطبيقات التوأم الرقمي والتحليلات المعبأة في حاويات.' } }
      ],
      value: [
        { en: 'Engineers can study current and historical data together', ar: 'يستطيع المهندسون دراسة البيانات الحالية والتاريخية معاً' },
        { en: 'Twin applications can scale as more assets are modelled', ar: 'يمكن لتطبيقات التوأم الرقمي أن تتوسع مع نمذجة مزيد من الأصول' }
      ],
      note: { en: 'The twin platform, models and operating decisions are the operator’s and its solution partners’.', ar: 'منصة التوأم الرقمي ونماذجه وقرارات التشغيل تعود إلى المشغّل وشركائه في الحلول.' } },

    { id: 'energy-06', kind: 'proposed', icon: 'analytics', products: ['flashblade', 'flasharray', 'portworx', 'evergreen'],
      title: { en: 'Energy Management & Sustainability Analytics', ar: 'إدارة الطاقة وتحليلات الاستدامة' },
      summary: { en: 'Scalable reporting and potential infrastructure efficiency.', ar: 'تقارير قابلة للتوسع وكفاءة محتملة في البنية التحتية.' },
      challenge: { en: 'Analyse emissions, power consumption and environmental metrics. Utilities and operators combine smart meter, network and plant data: DEWA, for example, reports analysing over 15 million units of distribution network data a day.', ar: 'تحليل الانبعاثات واستهلاك الطاقة والمؤشرات البيئية. تجمع شركات المرافق والمشغّلون بيانات العدادات الذكية والشبكة والمحطات، فهيئة كهرباء ومياه دبي مثلاً تفيد بأنها تحلل أكثر من 15 مليون وحدة بيانات يومياً من شبكة التوزيع.' },
      requirements: [
        { en: 'Historical data repositories', ar: 'مستودعات للبيانات التاريخية' },
        { en: 'Governed reporting pipelines', ar: 'مسارات تقارير خاضعة للحوكمة' },
        { en: 'Efficient storage', ar: 'تخزين عالي الكفاءة' },
        { en: 'Analytics on years of meter interval data', ar: 'تحليلات على سنوات من بيانات القراءات الدورية للعدادات' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'FlashBlade, with the model chosen by sizing, holds meter, sensor and emissions history for the organisation’s analytics.', ar: 'يحتفظ FlashBlade، مع تحديد الطراز وفق دراسة التحجيم، بسجلات العدادات والحساسات والانبعاثات لأدوات التحليل لدى المؤسسة.' } },
        { p: 'flasharray', how: { en: 'FlashArray, with the model chosen by sizing, runs the meter data management and reporting databases.', ar: 'يشغّل FlashArray، مع تحديد الطراز وفق دراسة التحجيم، قواعد بيانات إدارة العدادات والتقارير.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes for containerised reporting pipelines and their backups.', ar: 'يوفر وحدات تخزين دائمة لمسارات التقارير المعبأة في حاويات ونسخها الاحتياطية.' } },
        { p: 'evergreen', how: { en: 'Lifecycle and consumption options that let capacity follow meter and data growth; contract and service terms apply.', ar: 'خيارات لدورة الحياة والاستهلاك تتيح للسعة أن تتبع نمو العدادات والبيانات، وتسري شروط العقد والخدمة.' } },
        { p: 'pure1', add: true, how: { en: 'Reports capacity, utilisation and power-related information for the storage fleet, which can feed the organisation’s own infrastructure reporting.', ar: 'يقدّم معلومات عن السعة والاستخدام والطاقة لأسطول التخزين، يمكن أن تغذي تقارير البنية التحتية لدى المؤسسة.' } }
      ],
      value: [
        { en: 'Reporting can draw on longer, consistent data histories', ar: 'يمكن أن تستند التقارير إلى سجلات بيانات أطول ومتسقة' },
        { en: 'Potential savings in data centre space and power, depending on the starting point', ar: 'وفورات محتملة في مساحة مركز البيانات وطاقته، بحسب نقطة الانطلاق' }
      ],
      note: { en: 'Emissions calculations, reporting methods and disclosures are the organisation’s.', ar: 'حساب الانبعاثات وأساليب التقارير والإفصاحات تعود إلى المؤسسة.' } },

    { id: 'energy-07', kind: 'proposed', icon: 'briefcase', products: ['flasharray-x', 'flasharray-xl', 'fusion', 'evergreen'],
      title: { en: 'Critical Operational Systems Modernisation', ar: 'تحديث الأنظمة التشغيلية الحيوية' },
      summary: { en: 'Improved performance and management simplicity.', ar: 'أداء محسّن وإدارة أبسط.' },
      challenge: { en: 'Modernise ERP, historians and production applications. Maintenance, supply chain, finance and billing run on systems such as SAP, and slow batch jobs or maintenance outages affect the whole business.', ar: 'تحديث أنظمة تخطيط الموارد والأرشفة التشغيلية وتطبيقات الإنتاج. تعمل الصيانة وسلاسل الإمداد والمالية والفوترة على أنظمة مثل SAP، وأي بطء في المهام المجمّعة أو توقف للصيانة يؤثر في المؤسسة بأكملها.' },
      requirements: [
        { en: 'Transactional storage', ar: 'تخزين للأحمال التشغيلية' },
        { en: 'Supported historian integration', ar: 'تكامل مدعوم مع أنظمة الأرشفة التشغيلية' },
        { en: 'Lifecycle management', ar: 'إدارة دورة الحياة' },
        { en: 'Fast, space-efficient copies of production for testing and upgrades', ar: 'نسخ سريعة وموفرة للمساحة من بيئة الإنتاج للاختبار والترقيات' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Performance-oriented block storage for ERP, historian and production databases, with space-efficient copies for test and development.', ar: 'تخزين كتل موجّه للأداء لقواعد بيانات تخطيط الموارد والأرشفة التشغيلية والإنتاج، مع نسخ موفرة للمساحة للاختبار والتطوير.' } },
        { p: 'flasharray-xl', how: { en: 'For consolidating the largest and most demanding block workloads, where sizing points to it.', ar: 'لدمج أكبر أحمال الكتل وأكثرها تطلباً، حين تشير دراسة التحجيم إليه.' } },
        { p: 'fusion', how: { en: 'Applies the same placement and protection policies across arrays and sites.', ar: 'يطبق سياسات التوزيع والحماية نفسها عبر المصفوفات والمواقع.' } },
        { p: 'evergreen', how: { en: 'Lifecycle modernisation through planned, non-disruptive upgrades; contract and service terms apply.', ar: 'تحديث دورة الحياة عبر ترقيات مخططة لا تعطّل العمل، وتسري شروط العقد والخدمة.' } }
      ],
      value: [
        { en: 'Batch jobs and month-end runs are more likely to finish in their windows', ar: 'تزداد فرص انتهاء المهام المجمّعة وعمليات نهاية الشهر ضمن نوافذها الزمنية' },
        { en: 'Fewer storage refresh projects to plan and negotiate', ar: 'عدد أقل من مشاريع تجديد التخزين التي يلزم تخطيطها والتفاوض عليها' }
      ] },

    { id: 'energy-08', kind: 'proposed', icon: 'shield', products: ['safemode', 'activecluster', 'activedr', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Energy Infrastructure Cyber Resilience & DR', ar: 'المرونة السيبرانية والتعافي من الكوارث للبنية التحتية للطاقة' },
      summary: { en: 'Improved recovery readiness.', ar: 'جاهزية أفضل للتعافي.' },
      challenge: { en: 'Recover essential applications and industrial records. If ransomware or a site failure reaches historians, ERP or grid systems, the operator needs protected copies and a recovery plan it has already tested.', ar: 'استعادة التطبيقات الأساسية والسجلات الصناعية. فإذا طالت برامج الفدية أو أعطال المواقع أنظمة الأرشفة التشغيلية أو تخطيط الموارد أو الشبكة، احتاج المشغّل إلى نسخ محمية وخطة تعافٍ اختبرها مسبقاً.' },
      requirements: [
        { en: 'Protected backup', ar: 'نسخ احتياطي محمي' },
        { en: 'Recovery separation', ar: 'فصل بيئة التعافي' },
        { en: 'Site replication and tested procedures', ar: 'نسخ متماثل بين المواقع وإجراءات مُختبَرة' },
        { en: 'The same protection for containerised applications', ar: 'الحماية نفسها للتطبيقات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Protected snapshots, subject to platform and configuration, that sit alongside independent backups.', ar: 'لقطات محمية وفق المنصة والتكوين، تعمل إلى جانب النسخ الاحتياطية المستقلة.' } },
        { p: 'activecluster', how: { en: 'Synchronous replication between two nearby FlashArray sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'نسخ متزامن بين موقعين متقاربين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة كاملة.' } },
        { p: 'activedr', how: { en: 'Continuous asynchronous replication to a remote recovery site; recovery points and times depend on the deployment.', ar: 'نسخ غير متزامن مستمر إلى موقع تعافٍ بعيد، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
        { p: 'portworx-backup', how: { en: 'Kubernetes-aware backup and restore of containerised applications together with their data.', ar: 'نسخ احتياطي واستعادة للتطبيقات المعبأة في حاويات مع بياناتها بما يراعي بنية Kubernetes.' } },
        { p: 'portworx-dr', how: { en: 'Configured recovery across Kubernetes clusters, subject to mode, licensing and prerequisites.', ar: 'تعافٍ مُهيّأ عبر مجموعات Kubernetes، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Eligible VMware/FlashArray cyber recovery.', ar: 'تعافٍ سيبراني لبيئات VMware وFlashArray المؤهلة.' } }
      ],
      value: [
        { en: 'Recovery can start from copies that were protected before the incident', ar: 'يمكن أن يبدأ التعافي من نسخ كانت محمية قبل الحادث' },
        { en: 'Recovery plans that are designed and rehearsed across sites', ar: 'خطط تعافٍ مصمَّمة ومُختبَرة عبر المواقع' }
      ],
      note: { en: 'Recovery objectives depend on the design, and recovery also needs compute, network, application orchestration and validation.', ar: 'تعتمد أهداف التعافي على التصميم، ويحتاج التعافي أيضاً إلى الحوسبة والشبكة وتنسيق التطبيقات والتحقق.' } }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (the CM's flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Shape: a processing pipeline that runs
     down the acquisition column, across into FlashBlade, loops up and down with the external HPC
     cluster (parallel reads, checkpoints and writes), then across to interpretation. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'energy-01',
    title: { en: 'Seismic data processing pipeline', ar: 'مسار معالجة البيانات الزلزالية' },
    scenario: { en: 'A new marine survey arrives for processing. Follow it from staging into shared FlashBlade storage, through repeated read and checkpoint cycles with an external HPC cluster, to the geoscientist who interprets the result.', ar: 'يصل مسح زلزالي بحري جديد للمعالجة. تابِع البيانات من التجهيز إلى تخزين FlashBlade المشترك، مروراً بدورات متكررة من القراءة ونقاط الحفظ مع مجموعة HPC خارجية، وصولاً إلى عالم الجيوفيزياء الذي يفسّر النتائج.' },
    zones: [
      { label: { en: 'Acquisition and staging', ar: 'جمع البيانات والتجهيز' }, tone: 'site', x: 20, y: 60, w: 315, h: 440 },
      { label: { en: 'External HPC cluster', ar: 'مجموعة HPC خارجية' }, tone: 'edge', x: 345, y: 60, w: 310, h: 170 },
      { label: { en: 'Shared data platform', ar: 'منصة البيانات المشتركة' }, tone: 'data', x: 345, y: 310, w: 310, h: 190 },
      { label: { en: 'Interpretation', ar: 'التفسير' }, tone: 'human', x: 665, y: 60, w: 315, h: 440 }
    ],
    nodes: [
      { id: 'survey', kind: 'source', icon: 'radar', x: 178, y: 150,
        name: { en: 'Seismic survey', ar: 'المسح الزلزالي' }, sub: { en: 'Approved field data', ar: 'بيانات ميدانية معتمدة' },
        role: { en: 'Approved geological data from an acquisition campaign, delivered by the survey contractor.', ar: 'بيانات جيولوجية معتمدة من حملة مسح ميداني، يسلّمها مقاول المسح.' },
        holds: { en: 'Raw survey records', ar: 'سجلات المسح الأولية' } },
      { id: 'ingest', kind: 'app', icon: 'check', x: 178, y: 400,
        name: { en: 'Ingestion service', ar: 'خدمة الاستيعاب' }, sub: { en: 'Validate and stage', ar: 'تحقق وتجهيز' },
        role: { en: 'The operator’s service that validates and stages survey data before processing.', ar: 'خدمة لدى المشغّل تتحقق من بيانات المسح وتجهّزها قبل المعالجة.' },
        holds: { en: 'Checks formats and completeness, writes staged files', ar: 'تتحقق من الصيغ والاكتمال، وتكتب الملفات المجهّزة' } },
      { id: 'blade', kind: 'everpure', icon: 'layers', x: 500, y: 400, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Shared datasets', ar: 'بيانات مشتركة' },
        role: { en: 'High-throughput shared storage for survey, scratch and checkpoint data; the model is chosen by sizing.', ar: 'تخزين مشترك عالي الإنتاجية لبيانات المسح والبيانات المؤقتة ونقاط الحفظ، ويُحدَّد الطراز وفق دراسة التحجيم.' },
        holds: { en: 'Staged surveys, intermediate volumes, checkpoints', ar: 'المسوحات المجهّزة والأحجام الوسيطة ونقاط الحفظ' } },
      { id: 'hpc', kind: 'compute', icon: 'analytics', x: 500, y: 150,
        name: { en: 'HPC compute', ar: 'حوسبة HPC' }, sub: { en: 'Not Everpure', ar: 'ليست من Everpure' },
        role: { en: 'External seismic processing jobs on the operator’s or partner’s cluster, running their own algorithms.', ar: 'مهام معالجة زلزالية خارجية على مجموعة المشغّل أو شريكه، بخوارزمياتهم الخاصة.' },
        holds: { en: 'Reads datasets in parallel, writes checkpoints and output', ar: 'تقرأ البيانات بالتوازي، وتكتب نقاط الحفظ والمخرجات' } },
      { id: 'results', kind: 'app', icon: 'grid', x: 822, y: 150,
        name: { en: 'Processed datasets', ar: 'البيانات المعالجة' }, sub: { en: 'Images and volumes', ar: 'صور وأحجام' },
        role: { en: 'Seismic images and interpretation inputs, published to the organisation’s interpretation environment.', ar: 'صور زلزالية ومدخلات للتفسير، تُنشر في بيئة التفسير لدى المؤسسة.' },
        holds: { en: 'Migrated images and attribute volumes', ar: 'صور مُرحّلة وأحجام السمات' } },
      { id: 'expert', kind: 'human', icon: 'user', x: 822, y: 400,
        name: { en: 'Geoscientist', ar: 'عالم الجيوفيزياء' }, sub: { en: 'Authorised reviewer', ar: 'مراجع مخوّل' },
        role: { en: 'Reviews and interprets the scientific results; the conclusions are the geoscientist’s.', ar: 'يراجع النتائج العلمية ويفسّرها، والاستنتاجات تعود إليه.' },
        holds: { en: 'Sees what the interpretation tools present', ar: 'يطّلع على ما تعرضه أدوات التفسير' } }
    ],
    edges: [
      { id: 'e1', from: 'survey', to: 'ingest', label: { en: 'Survey data', ar: 'بيانات المسح' } },
      { id: 'e2', from: 'ingest', to: 'blade', label: { en: 'Stage files', ar: 'تجهيز الملفات' } },
      { id: 'e3', from: 'blade', to: 'hpc', label: { en: 'Parallel reads', ar: 'قراءات متوازية' } },
      { id: 'e4', from: 'hpc', to: 'blade', label: { en: 'Checkpoints and writes', ar: 'نقاط حفظ وكتابة' } },
      { id: 'e5', from: 'hpc', to: 'results', label: { en: 'Processed output', ar: 'المخرجات المعالجة' } },
      { id: 'e6', from: 'results', to: 'expert', label: { en: 'Interpretation', ar: 'التفسير' } }
    ],
    steps: [
      { title: { en: 'Ingest survey data', ar: 'استيعاب بيانات المسح' },
        text: { en: 'Validated survey data enters a shared data repository: the ingestion service checks each delivery and stages it on FlashBlade.', ar: 'تدخل بيانات المسح بعد التحقق منها إلى مستودع بيانات مشترك، إذ تفحص خدمة الاستيعاب كل دفعة وتجهّزها على FlashBlade.' },
        nodes: ['survey', 'ingest', 'blade'], edges: ['e1', 'e2'] },
      { title: { en: 'Feed parallel processing', ar: 'تغذية المعالجة المتوازية' },
        text: { en: 'External HPC jobs read seismic datasets from appropriately sized FlashBlade storage, many nodes at once.', ar: 'تقرأ مهام HPC الخارجية البيانات الزلزالية من تخزين FlashBlade المحجّم وفق الحاجة، من عقد عديدة في الوقت نفسه.' },
        nodes: ['blade', 'hpc'], edges: ['e3'] },
      { title: { en: 'Write intermediate and final data', ar: 'كتابة البيانات الوسيطة والنهائية' },
        text: { en: 'Compute jobs store checkpoints and intermediate volumes back on FlashBlade, and produce processed datasets.', ar: 'تحفظ مهام الحوسبة نقاط الحفظ والأحجام الوسيطة على FlashBlade، وتنتج البيانات المعالجة.' },
        nodes: ['hpc', 'blade', 'results'], edges: ['e4', 'e5'] },
      { title: { en: 'Interpret results', ar: 'تفسير النتائج' },
        text: { en: 'Geoscientists review and interpret the processed outputs. The storage supports their work; the scientific conclusions are theirs.', ar: 'يراجع علماء الجيوفيزياء المخرجات المعالجة ويفسّرونها. يدعم التخزين عملهم، أما الاستنتاجات العلمية فتعود إليهم.' },
        nodes: ['results', 'expert'], edges: ['e6'] }
    ],
    limitations: { en: 'The compute cluster, the seismic processing algorithms and the interpretation are external to Everpure. The diagram states no benchmark or throughput figure: storage is sized to the actual workload, and results depend on the complete design.', ar: 'مجموعة الحوسبة وخوارزميات المعالجة الزلزالية والتفسير كلها خارج نطاق Everpure. ولا يتضمن المخطط أي رقم لقياس الأداء أو الإنتاجية، إذ يُحجَّم التخزين وفق الحمل الفعلي، وتعتمد النتائج على التصميم الكامل.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (all direct: energy industry) */
  const STORIES = [
    { id: 'rosen', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'Europe, Middle East and Africa', ar: 'أوروبا والشرق الأوسط وأفريقيا' },
      customer: { en: 'ROSEN Group', ar: 'مجموعة ROSEN' },
      title: { en: 'AI for pipeline inspection, with containers on Portworx', ar: 'الذكاء الاصطناعي لفحص خطوط الأنابيب، مع حاويات على Portworx' },
      products: ['flasharray-c', 'flasharray-x', 'flashblade-s', 'portworx'],
      productsNote: { en: 'Listed on the Everpure story as FlashArray//C, FlashArray//X, FlashBlade//S and Portworx; the Portworx page names FlashArray, FlashBlade and Portworx.', ar: 'مدرجة في قصة Everpure: FlashArray//C وFlashArray//X وFlashBlade//S وPortworx؛ وتذكر صفحة Portworx كلاً من FlashArray وFlashBlade وPortworx.' },
      challenge: { en: 'Having inspected and mapped a vast majority of the world’s pipelines over 40 years, and amassed around 20 petabytes of data, ROSEN Group set out to build an AI platform. It needed fast, highly available, scalable storage that supported a containerised approach.', ar: 'بعد أن فحصت مجموعة ROSEN ورسمت خرائط الغالبية العظمى من خطوط الأنابيب في العالم على مدى 40 عاماً، وجمعت نحو 20 بيتابايت من البيانات، شرعت في بناء منصة للذكاء الاصطناعي، واحتاجت إلى تخزين سريع وعالي الإتاحة وقابل للتوسع يدعم نهج الحاويات.' },
      solution: { en: 'Portworx provides storage for the container platform, so teams request and deploy storage as needed, and provisions clusters across regional cloud environments. With Kubeflow, it creates persistent volume claims for the platform’s AI jobs. FlashArray and FlashBlade provide the all-flash storage for the AI platform and everyday needs.', ar: 'يوفر Portworx التخزين لمنصة الحاويات، فتطلب الفرق التخزين وتنشره عند الحاجة، كما يجهّز المجموعات عبر بيئات سحابية إقليمية، وينشئ مع Kubeflow مطالبات وحدات التخزين الدائمة لمهام الذكاء الاصطناعي في المنصة. ويوفر FlashArray وFlashBlade تخزين الفلاش بالكامل لمنصة الذكاء الاصطناعي والاحتياجات اليومية.' },
      results: [
        { en: 'A 70% reduction in the time it takes to deliver analyses to customers, reported for the AI platform, which the source describes in the context of its pilot phase', ar: 'خفض بنسبة 70% في الوقت اللازم لتسليم التحليلات إلى العملاء، أُفيد به لمنصة الذكاء الاصطناعي، ويعرضه المصدر في سياق مرحلتها التجريبية', src: 'px-rosen' },
        { en: 'The pilot phase generated 150 terabytes of data that multiple specialists can evaluate simultaneously', ar: 'أنتجت المرحلة التجريبية 150 تيرابايت من البيانات يمكن لعدة مختصين تقييمها في الوقت نفسه', src: 'ep-rosen' },
        { en: 'Around 99% of the platform automated and managed as code', ar: 'أتمتة نحو 99% من المنصة وإدارتها كشيفرة برمجية', src: 'ep-rosen' },
        { en: 'Storage requests from approximately 1,000 ports, each requesting 50 PVCs every five minutes, automatically deployed on FlashBlade in under a second', ar: 'طلبات تخزين من نحو 1,000 منفذ، يطلب كل منها 50 مطالبة بوحدات تخزين دائمة (PVC) كل خمس دقائق، تُنشر تلقائياً على FlashBlade في أقل من ثانية', src: 'ep-rosen' }
      ],
      relevance: { en: 'A pipeline inspection company running AI on Kubernetes over petabytes of inspection data: the pattern of the pipeline inspection and predictive maintenance use cases here.', ar: 'شركة لفحص خطوط الأنابيب تشغّل الذكاء الاصطناعي على Kubernetes فوق بيتابايتات من بيانات الفحص، وهو نمط حالتي فحص خطوط الأنابيب والصيانة التنبؤية هنا.' },
      src: ['ep-rosen', 'px-rosen'] },

    { id: 'ugi', kind: 'documented', scope: 'direct', date: null, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'UGI Corporation', ar: 'UGI Corporation' },
      title: { en: 'One cyber-resilient storage approach across a group of energy companies', ar: 'نهج تخزين واحد يتمتع بالمرونة السيبرانية عبر مجموعة من شركات الطاقة' },
      products: ['flasharray-x', 'flashblade', 'evergreen-forever', 'pure1', 'safemode', 'activecluster'],
      productsNote: { en: 'Listed on the story as Evergreen//Forever, FlashArray//X, FlashBlade, Pure1 and Purity; the story also describes SafeMode on FlashBlade with Commvault backup, and ActiveCluster replication for some core workloads.', ar: 'مدرجة في القصة: Evergreen//Forever وFlashArray//X وFlashBlade وPure1 وPurity؛ وتصف القصة أيضاً SafeMode على FlashBlade مع نسخ Commvault الاحتياطي، والنسخ المتماثل ActiveCluster لبعض الأحمال الأساسية.' },
      challenge: { en: 'Each of UGI’s five companies, supplying natural gas, liquefied petroleum gas, electricity and renewables, ran its own storage, mostly aging disk systems. Upgrades meant outages of up to 48 hours for core systems, including SAP ERP.', ar: 'كانت كل شركة من شركات UGI الخمس، التي توفر الغاز الطبيعي وغاز البترول المسال والكهرباء والطاقة المتجددة، تدير تخزينها الخاص، ومعظمه أنظمة أقراص متقادمة، وكانت الترقيات تعني توقفاً يصل إلى 48 ساعة للأنظمة الأساسية، ومنها SAP ERP.' },
      solution: { en: 'Eight full racks of disk were consolidated onto FlashArray//X in 6U, with Evergreen//Forever for non-disruptive upgrades. FlashBlade with SafeMode serves as the Commvault backup target, ActiveCluster replication protects some core workloads, and Pure1 gives the storage teams one view.', ar: 'جرى دمج ثماني خزائن كاملة من الأقراص في FlashArray//X بحجم 6U، مع Evergreen//Forever للترقيات دون انقطاع. ويعمل FlashBlade مع SafeMode وجهةً للنسخ الاحتياطي عبر Commvault، ويحمي النسخ المتماثل ActiveCluster بعض الأحمال الأساسية، ويمنح Pure1 فرق التخزين رؤية موحدة.' },
      results: [
        { en: '87% reduction in data center rack space', ar: 'خفض مساحة الخزائن في مركز البيانات بنسبة 87%', src: 'ep-ugi' },
        { en: 'Backup jobs accelerated by around 20%, with backup windows 60% shorter', ar: 'تسريع مهام النسخ الاحتياطي بنحو 20%، مع نوافذ نسخ احتياطي أقصر بنسبة 60%', src: 'ep-ugi' },
        { en: 'Zero downtime during storage upgrades and maintenance, replacing 48-hour downtime windows', ar: 'صفر توقف أثناء ترقيات التخزين وصيانته، بدلاً من نوافذ توقف تبلغ 48 ساعة', src: 'ep-ugi' }
      ],
      relevance: { en: 'An energy group running SAP and core operations across several companies, with protected backups and site replication: the profile of the operational modernisation and cyber resilience use cases here.', ar: 'مجموعة طاقة تشغّل SAP والعمليات الأساسية عبر عدة شركات، مع نسخ احتياطية محمية ونسخ متماثل بين المواقع، وهو ملف حالتي تحديث الأنظمة التشغيلية والمرونة السيبرانية هنا.' },
      src: ['ep-ugi'] },

    { id: 'metrogas', kind: 'documented', scope: 'direct', date: '2022-01', region: { en: 'Latin America (Argentina)', ar: 'أمريكا اللاتينية (الأرجنتين)' },
      customer: { en: 'MetroGAS', ar: 'MetroGAS' },
      title: { en: 'Billing, SAP and IoT network data for a gas distributor', ar: 'بيانات الفوترة وSAP وشبكة إنترنت الأشياء لموزع غاز' },
      products: ['flasharray-x', 'flasharray-c', 'pure1', 'safemode'],
      productsNote: { en: 'Listed in the case study as FlashArray//X, FlashArray//C and Pure1; the case study also describes SafeMode snapshots for backup and recovery.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وFlashArray//C وPure1؛ وتصف الدراسة أيضاً لقطات SafeMode للنسخ الاحتياطي والاستعادة.' },
      challenge: { en: 'Argentina’s largest gas distributor by number of clients had to move to monthly invoicing under new regulation, maintain an aging gas network more proactively and meet rising expectations for digital services.', ar: 'كان على أكبر موزع للغاز في الأرجنتين من حيث عدد العملاء الانتقال إلى الفوترة الشهرية بموجب لوائح جديدة، وصيانة شبكة غاز متقادمة بشكل أكثر استباقية، وتلبية التوقعات المتزايدة للخدمات الرقمية.' },
      solution: { en: 'FlashArray//X handles day-to-day customer workloads such as billing, FlashArray//C supports core processes such as CRM, and SafeMode snapshots protect network and customer data. Data from IoT sensors on the pipelines sits on the same platform.', ar: 'يتولى FlashArray//X أحمال العملاء اليومية مثل الفوترة، ويدعم FlashArray//C العمليات الأساسية مثل إدارة علاقات العملاء، وتحمي لقطات SafeMode بيانات الشبكة والعملاء. وتُحفظ بيانات حساسات إنترنت الأشياء على خطوط الأنابيب على المنصة نفسها.' },
      results: [
        { en: 'Batch processing times for invoices reduced by 40%: from 70,000 invoice documents processed in eight hours, MetroGAS now processes 140,000 documents in half the time', ar: 'خفض زمن المعالجة المجمّعة للفواتير بنسبة 40%: فبعد أن كانت تُعالج 70,000 فاتورة في ثماني ساعات، باتت MetroGAS تعالج 140,000 فاتورة في نصف هذا الوقت', src: 'ep-metrogas-pdf' },
        { en: 'Time to clone and test new SAP processes reduced from hours to minutes', ar: 'تقليص وقت استنساخ عمليات SAP الجديدة واختبارها من ساعات إلى دقائق', src: 'ep-metrogas' },
        { en: 'Network data secured with IoT sensor monitoring', ar: 'تأمين بيانات الشبكة مع مراقبتها بحساسات إنترنت الأشياء', src: 'ep-metrogas' },
        { en: 'Data centre footprint cut from four racks down to one', ar: 'تقليص المساحة في مركز البيانات من أربع خزائن إلى خزانة واحدة', src: 'ep-metrogas-pdf' }
      ],
      relevance: { en: 'A gas utility with pipeline sensor data, SAP and regulated billing on one platform: close to the operational modernisation, energy management and digital oilfield use cases here.', ar: 'شركة مرافق للغاز تجمع بيانات حساسات خطوط الأنابيب وSAP والفوترة الخاضعة للتنظيم على منصة واحدة، وهي قريبة من حالات تحديث الأنظمة التشغيلية وإدارة الطاقة والحقول الرقمية هنا.' },
      src: ['ep-metrogas', 'ep-metrogas-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting items under the CM's horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Refreshing seismic and historian storage', ar: 'تحديث تخزين البيانات الزلزالية والأرشفة التشغيلية' },
      text: { en: 'Operators replace aging disk and tape tiers under processing clusters, historians and ERP as surveys and sensor histories grow.', ar: 'يستبدل المشغّلون طبقات الأقراص والأشرطة المتقادمة تحت مجموعات المعالجة وأنظمة الأرشفة التشغيلية وتخطيط الموارد مع نمو المسوحات وسجلات الحساسات.' },
      data: { en: 'Scientific and operational data on platforms sized for throughput and retention.', ar: 'بيانات علمية وتشغيلية على منصات محجّمة للإنتاجية ومدد الاحتفاظ.' } },
    { h: 'near', kind: 'indicative', title: { en: 'AI in inspection and maintenance', ar: 'الذكاء الاصطناعي في الفحص والصيانة' },
      text: { en: 'Operators and their partners use more AI to review inspection runs and sensor data, with engineers deciding what to act on.', ar: 'يستخدم المشغّلون وشركاؤهم الذكاء الاصطناعي بشكل أكبر لمراجعة عمليات الفحص وبيانات الحساسات، مع بقاء قرار التنفيذ للمهندسين.' },
      data: { en: 'Inspection and sensor histories become training data, and need fast, shared access.', ar: 'تتحول سجلات الفحص والحساسات إلى بيانات تدريب، وتحتاج إلى وصول سريع ومشترك.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Digital oilfields at scale', ar: 'الحقول الرقمية على نطاق واسع' },
      text: { en: 'Digital twins and asset integrity platforms extend from pilot assets to whole fields and pipeline networks.', ar: 'تمتد التوائم الرقمية ومنصات سلامة الأصول من أصول تجريبية إلى حقول كاملة وشبكات خطوط أنابيب.' },
      data: { en: 'Live operational data joined with years of history, on containerised platforms.', ar: 'بيانات تشغيلية حية مقرونة بسنوات من السجلات، على منصات معبأة في حاويات.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Grids with more renewables', ar: 'شبكات بحصة أكبر من الطاقة المتجددة' },
      text: { en: 'More solar and wind on the grid make forecasting, balancing and emissions reporting more data-intensive.', ar: 'يزيد دخول مزيد من الطاقة الشمسية وطاقة الرياح إلى الشبكة من اعتماد التنبؤ والموازنة وتقارير الانبعاثات على البيانات.' },
      data: { en: 'Higher-frequency meter and network data, analysed closer to real time.', ar: 'بيانات عدادات وشبكة بوتيرة أعلى، تُحلل في وقت أقرب إلى اللحظي.' } },
    { h: 'long', kind: 'indicative', title: { en: 'HPC and AI on shared data', ar: 'الحوسبة عالية الأداء والذكاء الاصطناعي على بيانات مشتركة' },
      text: { en: 'Physics-based simulation and AI models increasingly work from the same subsurface and operational data, across sites under common governance.', ar: 'تعمل المحاكاة الفيزيائية ونماذج الذكاء الاصطناعي بشكل متزايد على بيانات ما تحت السطح والبيانات التشغيلية نفسها، عبر المواقع وفق حوكمة مشتركة.' },
      data: { en: 'Decades of data kept online, governed and protected for the life of the asset.', ar: 'عقود من البيانات تبقى متاحة وخاضعة للحوكمة ومحمية طوال عمر الأصل.' } }
  ];

  return {
    id: 'energy', reviewed: '2026-12-03',
    intro: {
      en: 'High-throughput scientific and operational data infrastructure across exploration, production, pipelines and energy services.',
      ar: 'بنية بيانات علمية وتشغيلية عالية الإنتاجية تمتد عبر الاستكشاف والإنتاج وخطوط الأنابيب وخدمات الطاقة.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Modernise scientific and operational data storage.', ar: 'تحديث تخزين البيانات العلمية والتشغيلية.' },
      mid: { en: 'Expand AI asset integrity and digital oilfield platforms.', ar: 'توسيع منصات سلامة الأصول بالذكاء الاصطناعي والحقول الرقمية.' },
      long: { en: 'Explore governed cross-site energy data services and HPC/AI convergence.', ar: 'استكشاف خدمات بيانات الطاقة الخاضعة للحوكمة عبر المواقع، وتقارب الحوسبة عالية الأداء مع الذكاء الاصطناعي.' }
    },
    outlook: OUTLOOK
  };
});
