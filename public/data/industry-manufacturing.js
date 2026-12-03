/* =====================================================================
   EVERPURE EXPERIENCE: MANUFACTURING & INDUSTRIAL

   Content for the industry template (industry.js), reconciled with the client’s Everpure Industry
   Content Master v1 (CM) on 3 December 2026. Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - The overview, the four key challenges, the eight use cases (ids, titles, order and technology
     baseline), the architecture scenario (nodes, flows and steps) and the three outlook horizons
     follow the CM. Supporting text comes from our earlier verified research. Technologies added
     beyond the CM baseline are flagged `add: true` and shown for technical review.
   - The hero shows no statistics: the earlier third-party figures were removed by client decision.
     Two government sources remain, cited only in the outlook (Government of Dubai Media Office,
     on the Dubai Industry 4.0 Boost Programme and the UAE’s Operation 300bn), re-checked 3 December 2026.
   - Stories: published Everpure and Portworx implementations at manufacturers, all direct
     references: Nissan Australia and Ford Motor Company (named in the CM), plus Rivian Automotive,
     Silicon Labs and DENSO (kept from our research). Every story page was fetched on
     3 December 2026; results are quoted as published, and a model is named only where the page
     names it. None of the pages shows a publication date, so dates are null.
   - Manufacturers and their solution partners own the applications (ERP, MES, PLM, quality and
     maintenance systems), the AI models and the decisions; quality and safety decisions stay with
     authorised operators. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'dubai-i40-2026': {
      title: 'Dubai’s Industry 4.0 Boost Programme identifies over AED3 billion in potential revenue gains for manufacturers',
      publisher: { en: 'Government of Dubai Media Office, reporting the Dubai Department of Economy and Tourism', ar: 'المكتب الإعلامي لحكومة دبي، نقلاً عن دائرة الاقتصاد والسياحة في دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2026/novemebr/26-11/dubai-industry-boost-programme', date: '2026-11-26', checked: '2026-12-03'
    },
    'uae-op300-2021': {
      title: 'Mohammed bin Rashid launches Operation 300Bn to raise industrial sector’s contribution to Dh300 billion',
      publisher: { en: 'Government of Dubai Media Office, on the UAE Ministry of Industry and Advanced Technology strategy', ar: 'المكتب الإعلامي لحكومة دبي، حول استراتيجية وزارة الصناعة والتكنولوجيا المتقدمة في الإمارات' },
      url: 'https://www.mediaoffice.ae/en/news/2021/march/22-03/mohammed-bin-rashid', date: '2021-03-22', checked: '2026-12-03'
    },
    'ep-nissan': {
      title: 'Nissan Australia Sets the Pace for IT Performance',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/nissan-australia.html', date: null, checked: '2026-12-03'
    },
    'ep-ford': {
      title: 'Increasing Developer Velocity with Portworx at Ford Motor Company',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/ford-motor-company.html', date: null, checked: '2026-12-03'
    },
    'px-ford': {
      title: 'Ford Motor Company Increases Developer Velocity with Portworx',
      publisher: { en: 'Portworx by Everpure, case study', ar: 'Portworx من Everpure، دراسة حالة' },
      url: 'https://portworx.com/customers/ford-motor-company/', date: null, checked: '2026-12-03'
    },
    'ep-rivian': {
      title: 'Accelerating Development in the Fast Lane',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/rivian.html', date: null, checked: '2026-12-03'
    },
    'ep-silicon-labs': {
      title: 'How Silicon Labs accelerates IoT innovation at scale',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/silicon-laboratories.html', date: null, checked: '2026-12-03'
    },
    'ep-denso': {
      title: 'DENSO Transforms to a Sustainable IT Platform',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/denso.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: no statistics (client decision D5) */
  const STATS = [];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the CM’s four challenges, in order: the visible framework */
    key: [
      { icon: 'camera', title: { en: 'High-volume inspection imagery', ar: 'أحجام كبيرة من صور الفحص' },
        text: { en: 'Cameras photograph parts at every inspection station. Images and results are kept to retrain models and support traceability, and volumes grow with every camera and line.', ar: 'تصوّر الكاميرات القطع في كل محطة فحص، ويُحتفظ بالصور والنتائج لإعادة تدريب النماذج ودعم التتبع، فيتضاعف حجمها مع كل كاميرا وكل خط إنتاج.' } },
      { icon: 'cube', title: { en: 'Engineering simulation data growth', ar: 'نمو بيانات المحاكاة الهندسية' },
        text: { en: 'CAD, CAE and EDA tools create very large numbers of files and heavy metadata traffic. When storage cannot keep up, simulation jobs queue and programmes slip.', ar: 'تُنتج أدوات التصميم والمحاكاة الهندسية وأتمتة التصميم الإلكتروني أعداداً هائلة من الملفات وحركة كثيفة للبيانات الوصفية، وحين يعجز التخزين عن مواكبتها تتراكم مهام المحاكاة وتتأخر البرامج.' } },
      { icon: 'sites', title: { en: 'Distributed factory applications', ar: 'تطبيقات موزعة على المصانع' },
        text: { en: 'Plant applications increasingly run on containers and Kubernetes beside the line, across many sites and often without local IT teams, yet still need persistent, protected data.', ar: 'تعمل تطبيقات المصانع بصورة متزايدة على الحاويات وKubernetes بجوار خطوط الإنتاج، في مواقع عديدة وغالباً دون فرق تقنية محلية، لكنها تظل بحاجة إلى بيانات دائمة ومحمية.' } },
      { icon: 'shield', title: { en: 'Production continuity and cyber recovery', ar: 'استمرارية الإنتاج والتعافي السيبراني' },
        text: { en: 'An attack on IT systems can stop the systems that schedule and record production. Manufacturers need protected recovery points and a rehearsed way to restore them.', ar: 'قد يُوقف هجوم على أنظمة تقنية المعلومات الأنظمة التي تجدول الإنتاج وتسجّله، لذا تحتاج الشركات المصنعة إلى نقاط استعادة محمية وإجراءات استعادة مجرَّبة.' } }
    ],
    priorities: [
      { icon: 'factory', title: { en: 'Lines that keep running', ar: 'خطوط إنتاج مستمرة في العمل' },
        text: { en: 'Every hour a line stands still is lost output. Plants want higher equipment effectiveness and fewer unplanned stops.', ar: 'كل ساعة يتوقف فيها الخط إنتاج ضائع، لذا تسعى المصانع إلى رفع كفاءة المعدات وتقليل التوقفات غير المخططة.' } },
      { icon: 'check', title: { en: 'Quality right first time', ar: 'جودة صحيحة من المرة الأولى' },
        text: { en: 'Find defects at the station where they occur, with traceability of every part, batch and supplier.', ar: 'اكتشاف العيوب في المحطة التي تظهر فيها، مع تتبع كل قطعة ودفعة ومورد.' } },
      { icon: 'cube', title: { en: 'Faster product development', ar: 'تطوير أسرع للمنتجات' },
        text: { en: 'Shorten design and simulation cycles, so new products reach production sooner.', ar: 'تقصير دورات التصميم والمحاكاة، لتصل المنتجات الجديدة إلى الإنتاج في وقت أبكر.' } },
      { icon: 'network', title: { en: 'Connected, data-driven plants', ar: 'مصانع مترابطة تقودها البيانات' },
        text: { en: 'Bring machine, production and engineering data together, so plants can be monitored, modelled and improved.', ar: 'جمع بيانات الآلات والإنتاج والهندسة معاً، لمتابعة المصانع ونمذجتها وتحسينها.' } },
      { icon: 'aispark', title: { en: 'AI and automation on the plant floor', ar: 'الذكاء الاصطناعي والأتمتة في المصنع' },
        text: { en: 'Use vision, sensor and process data to improve productivity, with engineers and operators keeping control of the decisions.', ar: 'توظيف بيانات الرؤية والحساسات والعمليات لرفع الإنتاجية، مع بقاء القرار بيد المهندسين والمشغّلين.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Short maintenance windows', ar: 'نوافذ صيانة قصيرة' },
        text: { en: 'Plants run in shifts around the clock. Storage refreshes and data migrations have to fit into holidays and planned shutdowns, or be designed to run while production continues.', ar: 'تعمل المصانع بنظام المناوبات على مدار الساعة، فيجب أن تتم تحديثات التخزين وترحيل البيانات في العطلات وفترات التوقف المخططة، أو أن تُصمَّم لتجري أثناء استمرار الإنتاج.' } },
      { icon: 'pulse', title: { en: 'Predictable response for production systems', ar: 'استجابة ثابتة لأنظمة الإنتاج' },
        text: { en: 'MES and ERP transactions sit on the critical path of the line. A slow database means stations waiting.', ar: 'تقع معاملات أنظمة تنفيذ التصنيع وتخطيط الموارد على المسار الحرج للخط، وبطء قاعدة البيانات يعني محطات تنتظر.' } },
      { icon: 'stack', title: { en: 'Fast-growing unstructured data', ar: 'نمو سريع للبيانات غير المهيكلة' },
        text: { en: 'Simulation results, inspection images and sensor streams grow with every product and line, and must stay accessible for analysis and traceability.', ar: 'تنمو نتائج المحاكاة وصور الفحص وتدفقات الحساسات مع كل منتج وكل خط، ويجب أن تبقى في المتناول للتحليل والتتبع.' } },
      { icon: 'alert', title: { en: 'Ransomware reaching production', ar: 'وصول برامج الفدية إلى الإنتاج' },
        text: { en: 'An attack on IT can stop operational systems and lines. Recovery depends on protected copies and a restore process that has been tested.', ar: 'قد يؤدي هجوم على أنظمة تقنية المعلومات إلى إيقاف الأنظمة التشغيلية والخطوط، ويعتمد التعافي على نسخ محمية وعملية استعادة مختبرة مسبقاً.' } },
      { icon: 'sites', title: { en: 'Many plants, few IT staff on site', ar: 'مصانع كثيرة وكوادر تقنية محدودة في الموقع' },
        text: { en: 'Plants and engineering sites are spread across regions, often without dedicated IT teams, yet need consistent performance and protection.', ar: 'تتوزع المصانع ومواقع الهندسة على مناطق متعددة، وغالباً دون فرق تقنية مخصصة، لكنها تحتاج إلى أداء وحماية متسقين.' } },
      { icon: 'grid', title: { en: 'Cloud-native applications at the edge', ar: 'تطبيقات سحابية أصلية على الحافة' },
        text: { en: 'New factory applications are built on containers and Kubernetes, close to the line, and still need persistent, protected data.', ar: 'تُبنى تطبيقات المصانع الجديدة على الحاويات وKubernetes بالقرب من الخط، وتظل بحاجة إلى بيانات دائمة ومحمية.' } }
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
        { icon: 'camera', label: { en: 'Inspection images', ar: 'صور الفحص' }, v: [3, 3, 2, 2] },
        { icon: 'cube', label: { en: 'Design and simulation data', ar: 'بيانات التصميم والمحاكاة' }, v: [3, 3, 3, 3] },
        { icon: 'grid', label: { en: 'Factory edge application data', ar: 'بيانات تطبيقات الحافة في المصانع' }, v: [2, 2, 2, 2] },
        { icon: 'briefcase', label: { en: 'ERP and MES records', ar: 'سجلات تخطيط الموارد وتنفيذ التصنيع' }, v: [3, 2, 3, 3] },
        { icon: 'pulse', label: { en: 'Machine and sensor data', ar: 'بيانات الآلات والحساسات' }, v: [2, 3, 2, 2] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM’s eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'manufacturing-01', kind: 'proposed', icon: 'factory', products: ['flasharray', 'flashblade', 'portworx-edge'],
      title: { en: 'Smart Factory & Industry 4.0', ar: 'المصنع الذكي والثورة الصناعية الرابعة' },
      summary: { en: 'Scalable data infrastructure for connected production and industrial IoT data.', ar: 'بنية بيانات قابلة للتوسع لبيانات الإنتاج المترابط وإنترنت الأشياء الصناعي.' },
      challenge: { en: 'Manage connected production and industrial IoT data. Machines, controllers and sensors report status, settings and measurements continuously. Plants need that data close to production for their operational systems, and kept over time for analysis, traceability and improvement.', ar: 'إدارة بيانات الإنتاج المترابط وإنترنت الأشياء الصناعي. ترسل الآلات ووحدات التحكم والحساسات الحالة والإعدادات والقياسات باستمرار، وتحتاج المصانع إلى هذه البيانات قريبة من الإنتاج لأنظمتها التشغيلية، ومحفوظة عبر الزمن للتحليل والتتبع والتحسين.' },
      requirements: [
        { en: 'Operational databases for production and plant systems', ar: 'قواعد بيانات تشغيلية لأنظمة الإنتاج والمصنع' },
        { en: 'Historical repositories for machine and process data', ar: 'مستودعات تاريخية لبيانات الآلات والعمليات' },
        { en: 'Persistent volumes for eligible edge applications', ar: 'وحدات تخزين دائمة لتطبيقات الحافة المؤهلة' },
        { en: 'The same standards and policies across every plant', ar: 'المعايير والسياسات نفسها في جميع المصانع' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Hosts the operational databases of production and plant systems on FlashArray, with the model chosen by sizing.', ar: 'يستضيف قواعد البيانات التشغيلية لأنظمة الإنتاج والمصنع على FlashArray، ويُحدَّد الطراز وفق التحجيم.' } },
        { p: 'flashblade', how: { en: 'Keeps historical machine and process data on scale-out file and object storage shared by the manufacturer’s analytics tools.', ar: 'يحفظ البيانات التاريخية للآلات والعمليات على تخزين للملفات والكائنات قابل للتوسع، تتشاركه أدوات التحليل لدى الشركة المصنعة.' } },
        { p: 'portworx-edge', how: { en: 'Provides persistent volumes for eligible containerised plant applications running at the edge.', ar: 'يوفر وحدات تخزين دائمة لتطبيقات المصنع المؤهلة المعبأة في حاويات والعاملة على الحافة.' } }
      ],
      value: [
        { en: 'One data foundation that can grow as more machines are connected', ar: 'أساس بيانات واحد قابل للنمو مع ربط مزيد من الآلات' },
        { en: 'Operational and historical data available to the manufacturer’s analytics and engineering teams', ar: 'بيانات تشغيلية وتاريخية في متناول فرق التحليل والهندسة لدى الشركة المصنعة' }
      ] },

    { id: 'manufacturing-02', kind: 'proposed', icon: 'camera', products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'AI-Powered Visual Quality Inspection', ar: 'الفحص البصري للجودة بالذكاء الاصطناعي' },
      summary: { en: 'High-throughput data infrastructure supporting the manufacturer’s quality inspection.', ar: 'بنية بيانات عالية الإنتاجية تدعم فحص الجودة لدى الشركة المصنعة.' },
      challenge: { en: 'Process high-resolution production images for defect analysis. Cameras photograph parts at inspection stations, and the manufacturer’s vision models flag possible defects within the cycle time. Images and results are kept to retrain the models and support traceability.', ar: 'معالجة صور الإنتاج عالية الدقة لتحليل العيوب. تصوّر الكاميرات القطع في محطات الفحص، وتنبّه نماذج الرؤية لدى الشركة المصنعة إلى العيوب المحتملة ضمن زمن الدورة، ويُحتفظ بالصور والنتائج لإعادة تدريب النماذج ودعم التتبع.' },
      requirements: [
        { en: 'Local inference compute at the line, supplied by the manufacturer or its partners', ar: 'حوسبة استدلال محلية عند الخط، توفرها الشركة المصنعة أو شركاؤها' },
        { en: 'Parallel image repositories', ar: 'مستودعات صور تتيح الوصول المتوازي' },
        { en: 'Model pipeline storage', ar: 'تخزين لمسار تطوير النماذج' },
        { en: 'Backup and recovery of edge inspection applications with their data', ar: 'نسخ احتياطي واستعادة لتطبيقات الفحص على الحافة مع بياناتها' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds inspection images and training data centrally, serving many parallel readers during model training.', ar: 'يحفظ صور الفحص وبيانات التدريب مركزياً، ويخدم قراءات متوازية كثيرة أثناء تدريب النماذج.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure combining supported compute and Everpure storage for training and validating the manufacturer’s models; the configuration is selected per project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة مدعومة وتخزين Everpure لتدريب نماذج الشركة المصنعة والتحقق منها، ويُحدَّد التكوين لكل مشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes and data protection for the inspection applications on Kubernetes at the plant.', ar: 'يوفر وحدات تخزين دائمة وحماية للبيانات لتطبيقات الفحص على Kubernetes في المصنع.' } }
      ],
      value: [
        { en: 'Images from every line available to improve the manufacturer’s models', ar: 'صور كل الخطوط متاحة لتحسين نماذج الشركة المصنعة' },
        { en: 'Inspection applications that can be recovered with their data, not only their code', ar: 'تطبيقات فحص يمكن استعادتها مع بياناتها، لا مع شيفرتها فقط' }
      ],
      note: { en: 'The inspection models and quality decisions belong to the manufacturer and its authorised operators; Everpure provides the data infrastructure.', ar: 'نماذج الفحص وقرارات الجودة تعود إلى الشركة المصنعة ومشغّليها المخوّلين، وتوفر Everpure بنية البيانات.' } },

    { id: 'manufacturing-03', kind: 'proposed', icon: 'pulse', products: ['flashblade-s', 'flasharray', 'airi'],
      title: { en: 'Predictive Maintenance', ar: 'الصيانة التنبؤية' },
      summary: { en: 'Data infrastructure supporting equipment maintenance analytics.', ar: 'بنية بيانات تدعم تحليلات صيانة المعدات.' },
      challenge: { en: 'Analyse machine telemetry and historical records. Vibration, temperature and power readings from many machines are used to anticipate failures before they stop a line; the value comes from long histories, read quickly and combined with maintenance records.', ar: 'تحليل بيانات القياس عن بُعد للآلات وسجلاتها التاريخية. تُستخدم قراءات الاهتزاز والحرارة والطاقة من آلات كثيرة لاستباق الأعطال قبل أن توقف الخط، وتأتي القيمة من سجلات تاريخية طويلة تُقرأ بسرعة وتُربط بسجلات الصيانة.' },
      requirements: [
        { en: 'Historical sensor storage', ar: 'تخزين للبيانات التاريخية للحساسات' },
        { en: 'Operational databases for maintenance and historian systems', ar: 'قواعد بيانات تشغيلية لأنظمة الصيانة والسجل التاريخي' },
        { en: 'GPU data access for model training', ar: 'وصول وحدات GPU إلى البيانات لتدريب النماذج' },
        { en: 'Efficient capacity for data that grows every year', ar: 'سعة فعالة لبيانات تنمو كل عام' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the sensor data lake on file and object storage shared by the analytics and training tools.', ar: 'يحتفظ ببحيرة بيانات الحساسات على تخزين للملفات والكائنات تتشاركه أدوات التحليل والتدريب.' } },
        { p: 'flasharray', how: { en: 'Serves the historian and maintenance databases; the FlashArray model is chosen by sizing.', ar: 'يخدم قواعد بيانات السجل التاريخي والصيانة، ويُحدَّد طراز FlashArray وفق التحجيم.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure for training the manufacturer’s maintenance models, with the configuration selected per project.', ar: 'بنية متكاملة للذكاء الاصطناعي لتدريب نماذج الصيانة لدى الشركة المصنعة، ويُحدَّد التكوين لكل مشروع.' } }
      ],
      value: [
        { en: 'Maintenance analytics can read years of history from one shared copy', ar: 'تستطيع تحليلات الصيانة قراءة سنوات من البيانات من نسخة واحدة مشتركة' },
        { en: 'Infrastructure that grows with the number of connected machines', ar: 'بنية تنمو مع عدد الآلات المتصلة' }
      ],
      note: { en: 'Maintenance models and decisions belong to the manufacturer’s engineers.', ar: 'نماذج الصيانة وقراراتها تعود إلى مهندسي الشركة المصنعة.' } },

    { id: 'manufacturing-04', kind: 'proposed', icon: 'cube', products: ['flashblade-s', 'flashblade-exa', 'hpc-infra'],
      title: { en: 'Engineering Simulation & Product Design', ar: 'المحاكاة الهندسية وتصميم المنتجات' },
      summary: { en: 'Shared, scalable data for engineering workflows.', ar: 'بيانات مشتركة وقابلة للتوسع لسير العمل الهندسي.' },
      challenge: { en: 'Support CAD, CAE, EDA and simulation workloads. Engineering teams run tools that create very large numbers of small files and heavy metadata traffic. When storage cannot keep up, simulations queue and product launches slip.', ar: 'دعم أحمال التصميم بالحاسوب والمحاكاة الهندسية وأتمتة التصميم الإلكتروني. تشغّل الفرق الهندسية أدوات تنتج أعداداً هائلة من الملفات الصغيرة وحركة كثيفة للبيانات الوصفية، وحين يعجز التخزين عن المواكبة تتراكم المحاكاة في الانتظار وتتأخر إطلاقات المنتجات.' },
      requirements: [
        { en: 'Shared file access for engineering teams and tools', ar: 'وصول مشترك إلى الملفات للفرق والأدوات الهندسية' },
        { en: 'High metadata throughput', ar: 'إنتاجية عالية للبيانات الوصفية' },
        { en: 'HPC checkpoint storage', ar: 'تخزين لنقاط الحفظ في الحوسبة عالية الأداء' },
        { en: 'Design data kept on premises, under the manufacturer’s control', ar: 'بقاء بيانات التصميم داخل المنشأة وتحت سيطرة الشركة المصنعة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves design, simulation and engineering files from one performance-oriented file and object platform.', ar: 'يخدم ملفات التصميم والمحاكاة والهندسة من منصة واحدة للملفات والكائنات موجّهة للأداء.' } },
        { p: 'flashblade-exa', how: { en: 'For very large-scale simulation and HPC environments only; not the default for ordinary engineering workloads.', ar: 'لبيئات المحاكاة والحوسبة عالية الأداء واسعة النطاق جداً فقط، وليس الخيار الافتراضي للأحمال الهندسية المعتادة.' } },
        { p: 'hpc-infra', how: { en: 'The HPC clusters that run the solvers are supplied by the manufacturer or its partners, not by Everpure; they write checkpoints and results to FlashBlade.', ar: 'توفر الشركة المصنعة أو شركاؤها مجموعات الحوسبة عالية الأداء التي تشغّل برامج الحل، وليس Everpure، وتكتب هذه المجموعات نقاط الحفظ والنتائج على FlashBlade.' } },
        { p: 'flasharray', add: true, how: { en: 'PLM and engineering databases are transactional block workloads that file storage does not serve well; FlashArray, with the model chosen by sizing, would host them beside the simulation data.', ar: 'قواعد بيانات إدارة دورة حياة المنتج والهندسة أحمال كتل تشغيلية لا يخدمها تخزين الملفات جيداً، ويمكن لـ FlashArray، مع تحديد الطراز وفق التحجيم، أن يستضيفها إلى جانب بيانات المحاكاة.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Discover and classify supported engineering repositories.', ar: 'اكتشاف المستودعات الهندسية المدعومة وتصنيفها.' } }
      ],
      value: [
        { en: 'Simulation tools less often held back by data access', ar: 'أدوات محاكاة أقل تأخراً بسبب الوصول إلى البيانات' },
        { en: 'Engineering workflows that scale with project size', ar: 'سير عمل هندسي يتوسع مع حجم المشاريع' }
      ] },

    { id: 'manufacturing-05', kind: 'proposed', icon: 'layers', products: ['flashblade', 'flasharray', 'portworx'],
      title: { en: 'Manufacturing Digital Twins', ar: 'التوائم الرقمية في التصنيع' },
      summary: { en: 'Scalable infrastructure for simulation and optimisation of lines and plants.', ar: 'بنية قابلة للتوسع لمحاكاة الخطوط والمصانع وتحسينها.' },
      challenge: { en: 'Combine production, engineering and sensor data. Manufacturers model lines and plants to test changes before they are made on the floor. A twin needs engineering models, historical sensor data and current production data together, and its applications increasingly run as containerised services.', ar: 'الجمع بين بيانات الإنتاج والهندسة والحساسات. تحاكي الشركات المصنعة الخطوط والمصانع لاختبار التغييرات قبل تنفيذها في الموقع، ويحتاج التوأم الرقمي إلى النماذج الهندسية والبيانات التاريخية للحساسات وبيانات الإنتاج الحالية معاً، فيما تعمل تطبيقاته بصورة متزايدة كخدمات معبأة في حاويات.' },
      requirements: [
        { en: 'Historical repositories', ar: 'مستودعات للبيانات التاريخية' },
        { en: 'Low-latency operational data', ar: 'بيانات تشغيلية منخفضة زمن الاستجابة' },
        { en: 'Persistent application state', ar: 'حالة دائمة للتطبيقات' },
        { en: 'Data mobility between plant clusters and the data centre', ar: 'تنقّل البيانات بين مجموعات المصانع ومركز البيانات' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'Keeps historical engineering and sensor data on scale-out file and object storage; the model is chosen by sizing.', ar: 'يحفظ البيانات الهندسية وبيانات الحساسات التاريخية على تخزين للملفات والكائنات قابل للتوسع، ويُحدَّد الطراز وفق التحجيم.' } },
        { p: 'flasharray', how: { en: 'Serves the low-latency operational data the twin reads from production systems.', ar: 'يخدم البيانات التشغيلية منخفضة زمن الاستجابة التي يقرؤها التوأم من أنظمة الإنتاج.' } },
        { p: 'portworx', how: { en: 'Provides persistent state, backup and mobility for the containerised twin applications.', ar: 'يوفر حالة دائمة ونسخاً احتياطياً وتنقلاً لتطبيقات التوأم المعبأة في حاويات.' } }
      ],
      value: [
        { en: 'A scalable foundation for simulation and optimisation', ar: 'أساس قابل للتوسع للمحاكاة والتحسين' },
        { en: 'Engineering, sensor and production data brought together for the manufacturer’s models', ar: 'بيانات الهندسة والحساسات والإنتاج مجتمعة لنماذج الشركة المصنعة' }
      ],
      note: { en: 'The digital twin applications and models are the manufacturer’s; Everpure provides the data infrastructure.', ar: 'تطبيقات التوائم الرقمية ونماذجها ملك للشركة المصنعة، وتوفر Everpure بنية البيانات.' } },

    { id: 'manufacturing-06', kind: 'proposed', icon: 'briefcase', products: ['flasharray-x', 'activecluster', 'evergreen'],
      title: { en: 'ERP & MES Modernisation', ar: 'تحديث أنظمة تخطيط الموارد وتنفيذ التصنيع' },
      summary: { en: 'Improved performance and availability for production, inventory and planning applications.', ar: 'أداء وإتاحة أفضل لتطبيقات الإنتاج والمخزون والتخطيط.' },
      challenge: { en: 'Maintain responsive production, inventory and planning applications. The ERP runs orders, materials planning, inventory and finance; the MES records every step, setting and material so each part can be traced, writing continuously while the line runs. A slow or unavailable database holds up planning runs and stations.', ar: 'الحفاظ على استجابة تطبيقات الإنتاج والمخزون والتخطيط. يدير نظام تخطيط الموارد الطلبات وتخطيط المواد والمخزون والمالية، ويسجّل نظام تنفيذ التصنيع كل خطوة وإعداد ومادة لتتبع كل قطعة، ويكتب باستمرار أثناء تشغيل الخط، وأي بطء أو انقطاع في قاعدة البيانات يعطّل دورات التخطيط والمحطات.' },
      requirements: [
        { en: 'Low-latency databases', ar: 'قواعد بيانات منخفضة زمن الاستجابة' },
        { en: 'Supported application availability and backup', ar: 'إتاحة مدعومة للتطبيقات ونسخ احتياطي لها' },
        { en: 'Space-efficient copies for testing, upgrades and reporting', ar: 'نسخ موفرة للمساحة للاختبار والترقيات والتقارير' },
        { en: 'Long retention of genealogy records for audits and recalls', ar: 'احتفاظ طويل بسجلات تتبع المنشأ لأغراض التدقيق والاستدعاء' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the ERP and MES databases on performance-oriented block storage, with snapshots for test and upgrade copies.', ar: 'يستضيف قواعد بيانات تخطيط الموارد وتنفيذ التصنيع على تخزين كتل موجّه للأداء، مع لقطات لنسخ الاختبار والترقية.' } },
        { p: 'activecluster', how: { en: 'Synchronous replication between two FlashArray sites for storage-layer availability; application continuity depends on the complete ERP and MES stack.', ar: 'نسخ متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة الكاملة لنظامي تخطيط الموارد وتنفيذ التصنيع.' } },
        { p: 'evergreen', how: { en: 'Lifecycle modernisation and consumption options, so arrays can be kept current through planned upgrades; contract and service terms apply.', ar: 'خيارات لتحديث دورة الحياة والاستهلاك، تُبقي المصفوفات محدّثة عبر ترقيات مخططة، وتسري شروط العقد والخدمة.' } },
        { p: 'safemode', add: true, how: { en: 'The CM asks for backup of these systems: protected snapshots would add recovery points for the ERP and MES data, alongside independent backups rather than in place of them.', ar: 'يطلب المرجع نسخاً احتياطياً لهذه الأنظمة، وتضيف اللقطات المحمية نقاط استعادة لبيانات تخطيط الموارد وتنفيذ التصنيع، إلى جانب النسخ الاحتياطية المستقلة لا بديلاً عنها.' } }
      ],
      value: [
        { en: 'Planning and month-end runs supported by consistent database response', ar: 'دورات تخطيط وإقفال شهري تدعمها استجابة ثابتة لقواعد البيانات' },
        { en: 'Storage refreshes planned without long migration projects', ar: 'تحديثات تخزين مخططة دون مشاريع ترحيل طويلة' }
      ] },

    { id: 'manufacturing-07', kind: 'proposed', icon: 'sites', products: ['portworx-edge', 'portworx-enterprise', 'fusion'],
      title: { en: 'Factory Edge & Cloud-Native Modernisation', ar: 'حافة المصنع والتحديث السحابي الأصلي' },
      summary: { en: 'Consistent data services and simpler deployment for factory applications.', ar: 'خدمات بيانات متسقة ونشر أبسط لتطبيقات المصانع.' },
      challenge: { en: 'Manage distributed factory applications. Manufacturers are rebuilding plant applications and dashboards as containerised services deployed to many sites. Development teams need storage on demand, and the services must be recoverable at every plant.', ar: 'إدارة تطبيقات المصانع الموزعة. تعيد الشركات المصنعة بناء تطبيقات المصانع ولوحات المتابعة كخدمات معبأة في حاويات تُنشر في مواقع عديدة، وتحتاج فرق التطوير إلى التخزين عند الطلب، ويجب أن تكون الخدمات قابلة للاستعادة في كل مصنع.' },
      requirements: [
        { en: 'Local persistent storage', ar: 'تخزين دائم محلي' },
        { en: 'Centrally managed deployment policies', ar: 'سياسات نشر تُدار مركزياً' },
        { en: 'Recovery plans', ar: 'خطط للاستعادة' },
        { en: 'Self-service storage for development teams on Kubernetes', ar: 'تخزين بالخدمة الذاتية لفرق التطوير على Kubernetes' }
      ],
      fit: [
        { p: 'portworx-edge', how: { en: 'Software-defined Kubernetes storage for eligible applications running at each plant.', ar: 'تخزين معرّف بالبرمجيات على Kubernetes للتطبيقات المؤهلة العاملة في كل مصنع.' } },
        { p: 'portworx-enterprise', how: { en: 'Persistent data services for the central Kubernetes clusters where plant applications are built and managed.', ar: 'خدمات بيانات دائمة لمجموعات Kubernetes المركزية التي تُبنى فيها تطبيقات المصانع وتُدار.' } },
        { p: 'fusion', how: { en: 'Policy-driven fleet operations, applying the same deployment policies across a supported central fleet.', ar: 'تشغيل للأسطول وفق السياسات، يطبق سياسات النشر نفسها على أسطول مركزي مدعوم.' } },
        { p: 'portworx-backup', add: true, how: { en: 'The CM lists recovery plans as a requirement but no backup technology: Kubernetes-aware backup would restore each plant application together with its data.', ar: 'يدرج المرجع خطط الاستعادة ضمن المتطلبات دون تقنية للنسخ الاحتياطي، والنسخ الاحتياطي المتوافق مع Kubernetes يستعيد كل تطبيق في المصنع مع بياناته.' } }
      ],
      value: [
        { en: 'The same data services at every plant, managed by policy', ar: 'خدمات البيانات نفسها في كل مصنع، تُدار وفق السياسات' },
        { en: 'Development teams deploy plant applications without waiting for storage requests', ar: 'تنشر فرق التطوير تطبيقات المصانع دون انتظار طلبات التخزين' }
      ] },

    { id: 'manufacturing-08', kind: 'proposed', icon: 'shield', products: ['safemode', 'activedr', 'activecluster', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Manufacturing Cyber Resilience & Disaster Recovery', ar: 'المرونة السيبرانية والتعافي من الكوارث في التصنيع' },
      summary: { en: 'Improved production recovery readiness.', ar: 'جاهزية أفضل لتعافي الإنتاج.' },
      challenge: { en: 'Recover critical manufacturing data and applications. When ransomware reaches the systems that schedule and record production, lines can stop for days. The manufacturer needs protected copies, a second site and a restore process it can validate before production resumes.', ar: 'استعادة بيانات التصنيع وتطبيقاته الحيوية. حين تصل برامج الفدية إلى الأنظمة التي تجدول الإنتاج وتسجّله، قد تتوقف الخطوط لأيام، لذا تحتاج الشركة المصنعة إلى نسخ محمية وموقع ثانٍ وعملية استعادة يمكن التحقق منها قبل استئناف الإنتاج.' },
      requirements: [
        { en: 'Protected backups', ar: 'نسخ احتياطية محمية' },
        { en: 'Replication', ar: 'نسخ متماثل' },
        { en: 'Isolated restore and validation', ar: 'استعادة وتحقق في بيئة معزولة' },
        { en: 'The same protection for containerised plant applications', ar: 'الحماية نفسها لتطبيقات المصانع المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Protected snapshots of ERP, MES and engineering data, subject to platform and configuration; not a substitute for independent backups.', ar: 'لقطات محمية لبيانات تخطيط الموارد وتنفيذ التصنيع والهندسة، وفق المنصة والتكوين، ولا تغني عن النسخ الاحتياطية المستقلة.' } },
        { p: 'activedr', how: { en: 'Continuous asynchronous FlashArray replication to a recovery site; recovery points and times depend on the deployment.', ar: 'نسخ غير متزامن مستمر بين مصفوفات FlashArray إلى موقع للتعافي، وتعتمد نقاط الاستعادة وأزمنتها على التصميم.' } },
        { p: 'activecluster', how: { en: 'Synchronous replication between two FlashArray sites for storage-layer availability of the most critical systems.', ar: 'نسخ متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين للأنظمة الأكثر أهمية.' } },
        { p: 'portworx-backup', how: { en: 'Kubernetes-aware backup and restore of plant applications together with their data.', ar: 'نسخ احتياطي واستعادة لتطبيقات المصانع مع بياناتها بما يراعي بنية Kubernetes.' } },
        { p: 'portworx-dr', how: { en: 'Configured recovery of containerised applications across Kubernetes clusters, subject to mode, licensing and prerequisites.', ar: 'تعافٍ مُهيّأ للتطبيقات المعبأة في حاويات عبر مجموعات Kubernetes، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Cyber recovery for eligible VMware and FlashArray environments.', ar: 'تعافٍ سيبراني لبيئات VMware وFlashArray المؤهلة.' } }
      ],
      value: [
        { en: 'Recovery steps the manufacturer can plan and rehearse', ar: 'خطوات تعافٍ يمكن للشركة المصنعة تخطيطها والتدرّب عليها' },
        { en: 'Protection for both traditional and containerised production systems', ar: 'حماية لأنظمة الإنتاج التقليدية والمعبأة في حاويات على حد سواء' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (the CM scenario)
     Box 1000 × 560 (mirrored in Arabic). Read top to bottom, edge to core: the production line on the
     plant floor, the plant’s edge cluster below it, and the core data centre at the bottom. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'manufacturing-02',
    title: { en: 'AI-powered visual quality inspection', ar: 'الفحص البصري للجودة بالذكاء الاصطناعي' },
    scenario: { en: 'A component passes an inspection camera on the production line. Follow its image from the plant floor, where the manufacturer’s model checks it, to the core data centre, where approved data trains the next model version.', ar: 'تمر قطعة أمام كاميرا فحص على خط الإنتاج. تابع صورتها من أرض المصنع، حيث يفحصها نموذج الشركة المصنعة، إلى مركز البيانات الرئيسي، حيث تُدرَّب النسخة التالية من النموذج على بيانات معتمدة.' },
    zones: [
      { label: { en: 'Plant floor: production line', ar: 'أرض المصنع: خط الإنتاج' }, tone: 'edge', x: 20, y: 20, w: 960, h: 150 },
      { label: { en: 'Plant edge cluster', ar: 'مجموعة الحافة في المصنع' }, tone: 'portworx', x: 170, y: 200, w: 320, h: 155 },
      { label: { en: 'Core data centre', ar: 'مركز البيانات الرئيسي' }, tone: 'data', x: 150, y: 385, w: 670, h: 160 }
    ],
    nodes: [
      { id: 'camera', kind: 'source', icon: 'camera', x: 165, y: 105,
        name: { en: 'Production camera', ar: 'كاميرا الإنتاج' }, sub: { en: 'Inspection station', ar: 'محطة الفحص' },
        role: { en: 'Captures an image of each component as it passes the inspection station.', ar: 'تلتقط صورة لكل قطعة أثناء مرورها بمحطة الفحص.' },
        holds: { en: 'Component images', ar: 'صور القطع' } },
      { id: 'edge', kind: 'compute', icon: 'aispark', x: 500, y: 105,
        name: { en: 'Edge inference service', ar: 'خدمة الاستدلال على الحافة' }, sub: { en: 'Manufacturer’s vision model', ar: 'نموذج الرؤية لدى المصنع' },
        role: { en: 'External computer vision inference: the manufacturer’s model checks each image beside the line and flags possible defects. It is not supplied by Everpure.', ar: 'استدلال خارجي بالرؤية الحاسوبية: يفحص نموذج الشركة المصنعة كل صورة بجوار الخط وينبّه إلى العيوب المحتملة، وهو ليس من Everpure.' },
        holds: { en: 'Reads images, writes inspection results', ar: 'يقرأ الصور ويكتب نتائج الفحص' } },
      { id: 'review', kind: 'human', icon: 'user', x: 835, y: 105,
        name: { en: 'Quality operator', ar: 'مشغّل الجودة' }, sub: { en: 'Authorised reviewer', ar: 'مراجع مخوّل' },
        role: { en: 'Reviews each flagged component and decides on it according to factory procedures.', ar: 'يراجع كل قطعة منبَّه عليها ويتخذ القرار بشأنها وفق إجراءات المصنع.' },
        holds: { en: 'Sees the evidence the inspection application presents', ar: 'يطّلع على الأدلة كما يعرضها تطبيق الفحص' } },
      { id: 'px', kind: 'portworx', icon: 'cube', x: 330, y: 290, products: ['portworx-edge'],
        name: { en: 'Portworx Edge', ar: 'Portworx Edge' }, sub: { en: 'Local persistent data', ar: 'بيانات دائمة محلية' },
        role: { en: 'Local persistent data for eligible container workloads at the plant, including the inspection application’s state and results.', ar: 'بيانات دائمة محلية لأحمال الحاويات المؤهلة في المصنع، بما فيها حالة تطبيق الفحص ونتائجه.' },
        holds: { en: 'Inspection results, application state, retained images', ar: 'نتائج الفحص وحالة التطبيق والصور المحتفظ بها' } },
      { id: 'blade', kind: 'everpure', icon: 'layers', x: 330, y: 470, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Image and training repository', ar: 'مستودع الصور والتدريب' },
        role: { en: 'Central image and training repository: approved images and results from every line, on scale-out file and object storage.', ar: 'مستودع مركزي للصور والتدريب: الصور والنتائج المعتمدة من كل الخطوط، على تخزين للملفات والكائنات قابل للتوسع.' },
        holds: { en: 'Approved images, labels, training data sets', ar: 'الصور المعتمدة والتصنيفات ومجموعات بيانات التدريب' } },
      { id: 'ai', kind: 'compute', icon: 'analytics', x: 670, y: 470,
        name: { en: 'AI training platform', ar: 'منصة تدريب الذكاء الاصطناعي' }, sub: { en: 'External GPU compute', ar: 'حوسبة GPU خارجية' },
        role: { en: 'External GPU model training and validation, run by the manufacturer’s data scientists. It is not supplied by Everpure.', ar: 'تدريب النماذج على وحدات GPU خارجية والتحقق منها، بإدارة علماء البيانات لدى الشركة المصنعة، وهي ليست من Everpure.' },
        holds: { en: 'Training jobs, candidate models', ar: 'مهام التدريب والنماذج المرشحة' } }
    ],
    edges: [
      { id: 'e1', from: 'camera', to: 'edge', label: { en: 'Image', ar: 'الصورة' } },
      { id: 'e2', from: 'edge', to: 'px', label: { en: 'Persist local data', ar: 'حفظ البيانات محلياً' } },
      { id: 'e3', from: 'px', to: 'blade', label: { en: 'Approved transfer by application pipeline', ar: 'نقل معتمد عبر مسار التطبيق' } },
      { id: 'e4', from: 'blade', to: 'ai', label: { en: 'Training data', ar: 'بيانات التدريب' } },
      { id: 'e5', from: 'ai', to: 'edge', label: { en: 'Approved model deployment', ar: 'نشر النموذج المعتمد' } },
      { id: 'e6', from: 'edge', to: 'review', label: { en: 'Inspection result', ar: 'نتيجة الفحص' } }
    ],
    steps: [
      { title: { en: 'Capture and infer', ar: 'الالتقاط والاستدلال' },
        text: { en: 'A sample component image is processed by an external inspection model running beside the line.', ar: 'يعالج نموذج فحص خارجي يعمل بجوار الخط صورة قطعة نموذجية.' },
        nodes: ['camera', 'edge'], edges: ['e1'] },
      { title: { en: 'Retain inspection data', ar: 'الاحتفاظ ببيانات الفحص' },
        text: { en: 'Eligible local state is persisted at the plant with Portworx Edge; approved data moves centrally to FlashBlade through the manufacturer’s application pipeline.', ar: 'تُحفظ الحالة المحلية المؤهلة في المصنع عبر Portworx Edge، وتنتقل البيانات المعتمدة إلى FlashBlade مركزياً عبر مسار التطبيق لدى الشركة المصنعة.' },
        nodes: ['edge', 'px', 'blade'], edges: ['e2', 'e3'] },
      { title: { en: 'Improve the model', ar: 'تحسين النموذج' },
        text: { en: 'Approved training data feeds external GPU compute; validated models are deployed back to the line separately, under the manufacturer’s change control.', ar: 'تغذي بيانات التدريب المعتمدة حوسبة GPU خارجية، وتُنشر النماذج بعد التحقق منها إلى الخط بشكل منفصل، وفق ضوابط التغيير لدى الشركة المصنعة.' },
        nodes: ['blade', 'ai', 'edge'], edges: ['e4', 'e5'] },
      { title: { en: 'Review the result', ar: 'مراجعة النتيجة' },
        text: { en: 'Quality personnel review the illustrative defect flag according to factory procedures; the decision is theirs.', ar: 'يراجع موظفو الجودة التنبيه التوضيحي بوجود عيب وفق إجراءات المصنع، والقرار لهم.' },
        nodes: ['edge', 'review'], edges: ['e6'] }
    ],
    limitations: { en: 'The inspection model, the inference and training compute and the factory controls belong to the manufacturer and its partners. The defect flag is illustrative: safety-critical and quality decisions need independent validation and stay with authorised operators under factory procedures. Data moves to the core only through the manufacturer’s approved pipeline, and model updates follow its own validation and release process.', ar: 'نموذج الفحص وحوسبة الاستدلال والتدريب وأنظمة التحكم في المصنع ملك للشركة المصنعة وشركائها. والتنبيه بوجود عيب توضيحي فقط: تحتاج قرارات السلامة والجودة الحرجة إلى تحقق مستقل، وتبقى بيد المشغّلين المخوّلين وفق إجراءات المصنع. ولا تنتقل البيانات إلى المركز إلا عبر المسار المعتمد لدى الشركة المصنعة، وتخضع تحديثات النماذج لعمليات التحقق والإصدار الخاصة بها.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (all direct) */
  const STORIES = [
    { id: 'nissan-australia', kind: 'documented', scope: 'direct', date: null, region: { en: 'Australia', ar: 'أستراليا' },
      customer: { en: 'Nissan Australia', ar: 'Nissan Australia' },
      title: { en: 'Nissan Australia sets the pace for IT performance', ar: 'Nissan Australia ترفع وتيرة أداء تقنية المعلومات' },
      products: ['flasharray-x', 'flashblade'],
      productsNote: { en: 'The story’s embedded video description names FlashArray//X (failover across two data centres) and FlashBlade (S3 object storage); the page’s product tags list the same two. The story text itself names no product.', ar: 'يذكر وصف الفيديو المضمّن في القصة FlashArray//X (التحويل التلقائي بين مركزي بيانات) وFlashBlade (تخزين كائنات S3)، وتدرج وسوم المنتجات في الصفحة المنتجين نفسيهما، ولا يسمّي نص القصة أي منتج.' },
      challenge: { en: 'The plant’s energy-intensive manufacturing processes were prone to outages, incurring hours of downtime, and IT upgrades risked taking manufacturing offline. Nissan Australia also wanted greater protection from ransomware for key sales, after-sales and supply chain processes.', ar: 'كانت عمليات التصنيع كثيفة استهلاك الطاقة في المصنع عرضة للانقطاعات التي تسبب ساعات من التوقف، وكانت ترقيات تقنية المعلومات تهدد بإيقاف التصنيع. كما أرادت Nissan Australia حماية أكبر من برامج الفدية لعمليات المبيعات وخدمات ما بعد البيع وسلسلة الإمداد.' },
      solution: { en: 'The vehicle component manufacturer chose Everpure for its core applications and data protection: FlashArray//X across two data centres for manufacturing processes, and FlashBlade for object storage, with backup and recovery for key data.', ar: 'اختارت الشركة المصنعة لمكونات المركبات Everpure لتطبيقاتها الأساسية وحماية بياناتها: FlashArray//X عبر مركزي بيانات لعمليات التصنيع، وFlashBlade لتخزين الكائنات، مع النسخ الاحتياطي والاستعادة للبيانات الرئيسية.' },
      results: [
        { en: 'Incurs zero downtime when scaling capacity and upgrading arrays', ar: 'دون أي توقف عند توسيع السعة وترقية المصفوفات', src: 'ep-nissan' },
        { en: 'Reduces data center footprint for backup to 1/5 of a rack', ar: 'تقليص مساحة النسخ الاحتياطي في مركز البيانات إلى خُمس خزانة', src: 'ep-nissan' },
        { en: 'Provides efficient backup and rapid recovery for key data', ar: 'نسخ احتياطي فعال واستعادة سريعة للبيانات الرئيسية', src: 'ep-nissan' }
      ],
      relevance: { en: 'A vehicle component plant whose production depends on stable IT through upgrades and outages: the profile of the ERP and MES, and cyber resilience use cases here.', ar: 'مصنع لمكونات المركبات يعتمد إنتاجه على استقرار تقنية المعلومات خلال الترقيات والانقطاعات، وهو ملف حالتي تحديث أنظمة تخطيط الموارد وتنفيذ التصنيع والمرونة السيبرانية هنا.' },
      src: ['ep-nissan'] },

    { id: 'ford', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'Global', ar: 'عالمي' },
      customer: { en: 'Ford Motor Company', ar: 'Ford Motor Company' },
      title: { en: 'Increasing developer velocity with Portworx', ar: 'تسريع وتيرة المطورين مع Portworx' },
      products: ['portworx'],
      productsNote: { en: 'Listed on the story as Portworx.', ar: 'مدرج في القصة: Portworx.' },
      challenge: { en: 'Ford needed persistent storage management in its Kubernetes environment for the business continuity of its stateful cloud-native applications. Coding for storage operations was a burden on developers, and the company wanted faster delivery while keeping strict quality and cost control.', ar: 'احتاجت Ford إلى إدارة التخزين الدائم في بيئة Kubernetes لديها لاستمرارية أعمال تطبيقاتها السحابية الأصلية ذات الحالة. وكانت برمجة عمليات التخزين عبئاً على المطورين، فيما أرادت الشركة تسريع التسليم مع الحفاظ على ضوابط صارمة للجودة والتكلفة.' },
      solution: { en: 'The vehicle manufacturer uses Portworx as the cornerstone of its application development stack, for persistent storage, data protection and disaster recovery of its stateful data on Kubernetes.', ar: 'تعتمد الشركة المصنعة للمركبات Portworx ركيزةً لمنظومة تطوير التطبيقات لديها، للتخزين الدائم وحماية البيانات والتعافي من الكوارث لبياناتها ذات الحالة على Kubernetes.' },
      results: [
        { en: 'Supports business continuity with persistent storage in the Kubernetes environment', ar: 'دعم استمرارية الأعمال بالتخزين الدائم في بيئة Kubernetes', src: 'px-ford' },
        { en: 'Enables developers to focus on adding value on top of the basic building blocks of Kubernetes by reducing the cognitive load associated with storage', ar: 'تمكين المطورين من التركيز على إضافة القيمة فوق اللبنات الأساسية لـ Kubernetes بتخفيف العبء الذهني المرتبط بالتخزين', src: 'px-ford' },
        { en: 'Drives sustained innovation with an improved developer experience', ar: 'ابتكار مستدام بفضل تجربة أفضل للمطورين', src: 'px-ford' },
        { en: 'Portworx takes care of managing persistent storage, supporting business continuity and accelerating time-to-value while protecting Ford’s reputation for quality.', ar: 'يتولى Portworx إدارة التخزين الدائم، بما يدعم استمرارية الأعمال ويسرّع تحقيق القيمة مع حماية سمعة Ford في الجودة.', src: 'ep-ford' }
      ],
      relevance: { en: 'A vehicle manufacturer running stateful cloud-native applications on Kubernetes with Portworx: the pattern of the factory edge and cloud-native use case here.', ar: 'شركة لتصنيع المركبات تشغّل تطبيقات سحابية أصلية ذات حالة على Kubernetes مع Portworx، وهو نمط حالة حافة المصنع والتحديث السحابي الأصلي هنا.' },
      src: ['ep-ford', 'px-ford'] },

    { id: 'rivian', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Rivian Automotive', ar: 'Rivian Automotive' },
      title: { en: 'Accelerating development in the fast lane', ar: 'تسريع التطوير في المسار السريع' },
      products: ['portworx', 'flashblade', 'flasharray-x', 'evergreen-one'],
      productsNote: { en: 'Listed on the story as Portworx, Portworx Data Services, FlashBlade, FlashArray//X and Evergreen//One.', ar: 'مدرجة في القصة: Portworx وPortworx Data Services وFlashBlade وFlashArray//X وEvergreen//One.' },
      challenge: { en: 'Traditional monolithic manufacturing databases and applications limited speed, scale and flexibility. Downtime could delay production, even shutting down assembly lines, and slow storage provisioning lengthened development cycles.', ar: 'حدّت قواعد البيانات والتطبيقات التصنيعية التقليدية الأحادية من السرعة والتوسع والمرونة. وكان أي توقف قد يؤخر الإنتاج، بل قد يوقف خطوط التجميع، فيما أطال بطء توفير التخزين دورات التطوير.' },
      solution: { en: 'The electric vehicle maker containerised its applications, with Portworx as its Kubernetes data services platform. It also uses FlashBlade, consumed through an Evergreen//One subscription, and FlashArray across the company.', ar: 'نقلت الشركة المصنعة للمركبات الكهربائية تطبيقاتها إلى الحاويات، مع Portworx منصةً لخدمات بيانات Kubernetes. وتستخدم أيضاً FlashBlade عبر اشتراك Evergreen//One، وFlashArray في أنحاء الشركة.' },
      results: [
        { en: 'Development environments spun up in minutes, instead of days', ar: 'تجهيز بيئات التطوير في دقائق بدلاً من أيام', src: 'ep-rivian' },
        { en: 'Zero extra work with self-service deployments', ar: 'لا عمل إضافي مع النشر بالخدمة الذاتية', src: 'ep-rivian' },
        { en: 'Faster time to market with a modern application strategy', ar: 'وصول أسرع إلى السوق باستراتيجية تطبيقات حديثة', src: 'ep-rivian' },
        { en: 'Less downtime during vehicle key provisioning', ar: 'توقف أقل أثناء تجهيز مفاتيح المركبات', src: 'ep-rivian' }
      ],
      relevance: { en: 'A vehicle manufacturer running production applications on Kubernetes with Portworx: the pattern of the smart factory and factory edge use cases here.', ar: 'شركة لتصنيع المركبات تشغّل تطبيقات الإنتاج على Kubernetes مع Portworx، وهو نمط حالتي المصنع الذكي وحافة المصنع هنا.' },
      src: ['ep-rivian'] },

    { id: 'silicon-labs', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Silicon Labs', ar: 'Silicon Labs' },
      title: { en: 'Accelerating IoT chip design and simulation at scale', ar: 'تسريع تصميم رقائق إنترنت الأشياء ومحاكاتها على نطاق واسع' },
      products: ['flashblade', 'flasharray-x', 'portworx', 'evergreen-forever'],
      productsNote: { en: 'Listed on the story as FlashBlade, FlashArray//X, Portworx and Evergreen//Forever.', ar: 'مدرجة في القصة: FlashBlade وFlashArray//X وPortworx وEvergreen//Forever.' },
      challenge: { en: 'Electronic design automation generates billions of small files for each semiconductor project. These metadata-intensive workloads created bottlenecks on legacy storage, while AI initiatives and simulation requirements kept growing.', ar: 'تولّد أتمتة التصميم الإلكتروني مليارات الملفات الصغيرة لكل مشروع رقائق. وأحدثت هذه الأحمال الكثيفة بالبيانات الوصفية اختناقات في التخزين القديم، بينما استمرت مبادرات الذكاء الاصطناعي ومتطلبات المحاكاة في النمو.' },
      solution: { en: 'FlashBlade is the unified pool for design, simulation and AI workloads, consolidated with business and manufacturing workloads. FlashArray serves SQL databases and virtual machines, and Portworx automates data protection tasks for cloud-native workloads.', ar: 'يمثل FlashBlade المخزن الموحد لأحمال التصميم والمحاكاة والذكاء الاصطناعي، مدمجةً مع أحمال الأعمال والتصنيع. ويخدم FlashArray قواعد بيانات SQL والأجهزة الافتراضية، ويؤتمت Portworx مهام حماية البيانات للأحمال السحابية الأصلية.' },
      results: [
        { en: 'Performance gains of up to 40 times faster for some simulation workloads compared to legacy infrastructure', ar: 'مكاسب في الأداء تصل إلى 40 ضعفاً لبعض أحمال المحاكاة مقارنة بالبنية التحتية القديمة', src: 'ep-silicon-labs' },
        { en: '85% reduction in data center footprint', ar: 'خفض مساحة مركز البيانات بنسبة 85%', src: 'ep-silicon-labs' },
        { en: '50% lower cost per terabyte for core EDA functions', ar: 'تكلفة أقل بنسبة 50% لكل تيرابايت لوظائف التصميم الإلكتروني الأساسية', src: 'ep-silicon-labs' },
        { en: 'Since deployment, Silicon Labs has reported zero production outages', ar: 'لم تُبلغ Silicon Labs عن أي انقطاع في الإنتاج منذ التشغيل', src: 'ep-silicon-labs' }
      ],
      relevance: { en: 'A semiconductor manufacturer running design simulation, AI and manufacturing workloads on one platform: close to the engineering simulation and product design use case here.', ar: 'شركة لتصنيع أشباه الموصلات تشغّل محاكاة التصميم والذكاء الاصطناعي وأحمال التصنيع على منصة واحدة، وهي قريبة من حالة المحاكاة الهندسية وتصميم المنتجات هنا.' },
      src: ['ep-silicon-labs'] },

    { id: 'denso', kind: 'documented', scope: 'direct', date: null, region: { en: 'Japan', ar: 'اليابان' },
      customer: { en: 'DENSO Corporation', ar: 'DENSO Corporation' },
      title: { en: 'A sustainable private cloud for design, analysis and production systems', ar: 'سحابة خاصة مستدامة لأنظمة التصميم والتحليل والإنتاج' },
      products: ['flasharray-x', 'flasharray-xl', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//XL, Evergreen//One and Pure1.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//XL وEvergreen//One وPure1.' },
      challenge: { en: 'The automotive supplier’s private cloud had grown with different hardware at each expansion. Operations were complex, and annual refreshes brought long data migrations with a risk of data loss.', ar: 'نمت السحابة الخاصة لدى مورد قطع السيارات بأجهزة مختلفة في كل توسعة، فأصبحت العمليات معقدة، وجلبت التحديثات السنوية عمليات ترحيل طويلة للبيانات مع خطر فقدانها.' },
      solution: { en: 'DENSO standardised its private cloud on FlashArray with an Evergreen//One subscription, at two locations that back each other up. It supports product design, analysis and production management systems, with Pure1 for monitoring.', ar: 'وحّدت DENSO سحابتها الخاصة على FlashArray مع اشتراك Evergreen//One، في موقعين يدعم كل منهما الآخر احتياطياً. وتدعم المنصة أنظمة تصميم المنتجات والتحليل وإدارة الإنتاج، مع Pure1 للمراقبة.' },
      results: [
        { en: 'Migration period 65% shorter than before Everpure adoption', ar: 'فترة ترحيل أقصر بنسبة 65% مقارنة بما قبل اعتماد Everpure', src: 'ep-denso' },
        { en: 'Zero data migration required during server updates', ar: 'لا حاجة إلى ترحيل البيانات أثناء تحديث الخوادم', src: 'ep-denso' },
        { en: 'Zero increase in power consumption', ar: 'دون أي زيادة في استهلاك الطاقة', src: 'ep-denso' },
        { en: 'Nondisruptive operations, and a shift from CAPEX to OPEX with Evergreen//One', ar: 'عمليات دون انقطاع، وتحول من النفقات الرأسمالية إلى التشغيلية مع Evergreen//One', src: 'ep-denso' }
      ],
      relevance: { en: 'A global manufacturer whose design, analysis and production systems cannot stop for long refreshes: the profile of the ERP and MES modernisation use case here.', ar: 'شركة تصنيع عالمية لا تحتمل أنظمة التصميم والتحليل والإنتاج لديها توقفاً طويلاً للتحديث، وهو ملف حالة تحديث أنظمة تخطيط الموارد وتنفيذ التصنيع هنا.' },
      src: ['ep-denso'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook, under the CM horizons */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'From assessment to Industry 4.0 roadmap', ar: 'من التقييم إلى خارطة طريق الثورة الصناعية الرابعة' },
      text: { en: 'Programmes such as Dubai’s Industry 4.0 Boost help factories assess their operations and plan which technologies to adopt.', ar: 'تساعد برامج مثل برنامج دبي لتعزيز الثورة الصناعية الرابعة المصانع على تقييم عملياتها وتخطيط التقنيات التي تعتمدها.' },
      data: { en: 'Core ERP and MES data moved to platforms that can be refreshed without long migrations.', ar: 'نقل البيانات الأساسية لأنظمة تخطيط الموارد وتنفيذ التصنيع إلى منصات يمكن تحديثها دون عمليات ترحيل طويلة.' }, src: ['dubai-i40-2026'] },
    { h: 'near', kind: 'indicative', title: { en: 'Inspection images kept, not discarded', ar: 'صور الفحص تُحفظ ولا تُهمل' },
      text: { en: 'Plants keep more inspection images and results, to retrain models and to support traceability.', ar: 'تحتفظ المصانع بمزيد من صور الفحص ونتائجه، لإعادة تدريب النماذج ودعم التتبع.' },
      data: { en: 'Image repositories that grow with every camera and line.', ar: 'مستودعات صور تنمو مع كل كاميرا وكل خط.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI inspection on more lines, under human control', ar: 'فحص ذكي على مزيد من الخطوط، تحت إشراف بشري' },
      text: { en: 'Vision inspection moves from pilot lines to whole plants, with operators deciding on every flagged part.', ar: 'ينتقل الفحص البصري من خطوط تجريبية إلى مصانع كاملة، مع بقاء القرار للمشغّلين في كل قطعة منبَّه عليها.' },
      data: { en: 'Edge clusters at each plant, and pipelines that move approved data to central training.', ar: 'مجموعات حافة في كل مصنع، ومسارات تنقل البيانات المعتمدة إلى التدريب المركزي.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Connected factory data pipelines', ar: 'مسارات بيانات مترابطة للمصانع' },
      text: { en: 'Machine, production and quality data are connected across lines and plants for analysis.', ar: 'تُربط بيانات الآلات والإنتاج والجودة عبر الخطوط والمصانع لأغراض التحليل.' },
      data: { en: 'More containerised plant applications that need persistent, protected data.', ar: 'مزيد من تطبيقات المصانع المعبأة في حاويات التي تحتاج إلى بيانات دائمة ومحمية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Governed digital twins across plants', ar: 'توائم رقمية خاضعة للحوكمة عبر المصانع' },
      text: { en: 'Manufacturers explore twins that model several plants, to test changes before they are made on the floor.', ar: 'تستكشف الشركات المصنعة توائم رقمية تحاكي عدة مصانع، لاختبار التغييرات قبل تنفيذها في الموقع.' },
      data: { en: 'Engineering, sensor and production data brought together, with clear ownership and access rules.', ar: 'بيانات الهندسة والحساسات والإنتاج مجتمعة، مع قواعد واضحة للملكية والوصول.' } },
    { h: 'long', kind: 'indicative', title: { en: 'A larger, technology-led industrial base', ar: 'قاعدة صناعية أكبر تقودها التقنية' },
      text: { en: 'National strategies such as the UAE’s Operation 300bn aim to grow industry through advanced technology and Fourth Industrial Revolution solutions.', ar: 'تهدف استراتيجيات وطنية مثل مشروع 300 مليار في الإمارات إلى تنمية الصناعة عبر التقنيات المتقدمة وحلول الثورة الصناعية الرابعة.' },
      data: { en: 'More plants and engineering centres, and more data kept in the country and protected.', ar: 'مزيد من المصانع والمراكز الهندسية، ومزيد من البيانات المحفوظة داخل الدولة والمحمية.' }, src: ['uae-op300-2021'] }
  ];

  return {
    id: 'manufacturing', reviewed: '2026-12-03',
    intro: {
      en: 'Data infrastructure for connected manufacturing, engineering, visual inspection and production continuity.',
      ar: 'بنية بيانات للتصنيع المترابط والهندسة والفحص البصري واستمرارية الإنتاج.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Modernise ERP/MES data and scalable inspection storage.', ar: 'تحديث بيانات أنظمة تخطيط الموارد وتنفيذ التصنيع، وتخزين قابل للتوسع لبيانات الفحص.' },
      mid: { en: 'Expand edge AI and connected factory data pipelines.', ar: 'توسيع الذكاء الاصطناعي على الحافة ومسارات البيانات المترابطة في المصانع.' },
      long: { en: 'Explore governed multi-factory digital twins and AI-enabled engineering.', ar: 'استكشاف توائم رقمية خاضعة للحوكمة عبر مصانع متعددة، وهندسة مدعومة بالذكاء الاصطناعي.' }
    },
    outlook: OUTLOOK
  };
});
