/* =====================================================================
   EVERPURE EXPERIENCE: MANUFACTURING & INDUSTRIAL

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by third parties (the Government of Dubai Media
     Office, reporting the Dubai Department of Economy and Tourism and the UAE Ministry of Industry
     and Advanced Technology) and link to their source.
   - The stories are published Everpure implementations at manufacturers (Rivian Automotive,
     Silicon Labs and DENSO), found on Everpure’s customer pages (searched 3 December 2026). Their
     results are quoted from those pages as published.
   - Manufacturers and their solution partners own the applications (PLM, ERP, MES, quality and
     maintenance systems), the AI models and the decisions. Everpure provides the data
     infrastructure underneath them.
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

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'dubai-productivity', viz: 'ring', value: 30, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'productivity gain that Industry 4.0 assessments found possible at some Dubai factories, against 15 to 20% on average', ar: 'مكسب في الإنتاجية رصدته تقييمات الثورة الصناعية الرابعة لدى بعض مصانع دبي، مقابل 15 إلى 20% في المتوسط' },
      src: ['dubai-i40-2026'] },
    { id: 'dubai-sectors', viz: 'dots', value: 7, kind: 'context',
      label: { en: 'target manufacturing sectors in which Dubai has supported more than 100 factories through its Industry 4.0 Boost Programme', ar: 'قطاعات تصنيع مستهدفة دعمت فيها دبي أكثر من 100 مصنع عبر برنامج تعزيز الثورة الصناعية الرابعة' },
      src: ['dubai-i40-2026'] },
    { id: 'uae-op300', viz: 'count', value: 300, unit: { en: 'billion dirhams', ar: 'مليار درهم' }, kind: 'context',
      label: { en: 'the UAE’s target for the industrial sector’s annual contribution to GDP by 2031, under Operation 300bn', ar: 'مستهدف الإمارات لمساهمة القطاع الصناعي السنوية في الناتج المحلي الإجمالي بحلول 2031، ضمن مشروع 300 مليار' },
      src: ['uae-op300-2021'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'factory', title: { en: 'Lines that keep running', ar: 'خطوط إنتاج لا تتوقف' },
        text: { en: 'Every hour a line stands still is lost output. Plants want higher equipment effectiveness and fewer unplanned stops.', ar: 'كل ساعة يتوقف فيها الخط إنتاج ضائع. وتسعى المصانع إلى رفع كفاءة المعدات وتقليل التوقفات غير المخططة.' } },
      { icon: 'check', title: { en: 'Quality right first time', ar: 'جودة صحيحة من المرة الأولى' },
        text: { en: 'Find defects at the station where they occur, with full traceability of every part, batch and supplier.', ar: 'اكتشاف العيوب في المحطة التي تحدث فيها، مع تتبع كامل لكل قطعة ودفعة ومورد.' } },
      { icon: 'cube', title: { en: 'Faster product development', ar: 'تطوير أسرع للمنتجات' },
        text: { en: 'Shorten design and simulation cycles, so new products reach production sooner.', ar: 'تقصير دورات التصميم والمحاكاة، لتصل المنتجات الجديدة إلى الإنتاج في وقت أبكر.' } },
      { icon: 'network', title: { en: 'Resilient supply chains', ar: 'سلاسل إمداد مرنة' },
        text: { en: 'Plan production against changing demand, supplier risk and costs, with one view of orders, stock and capacity.', ar: 'تخطيط الإنتاج وفق طلب متغير ومخاطر الموردين والتكاليف، برؤية موحدة للطلبات والمخزون والطاقة الإنتاجية.' } },
      { icon: 'aispark', title: { en: 'AI and automation on the plant floor', ar: 'الذكاء الاصطناعي والأتمتة في المصنع' },
        text: { en: 'Use vision, sensor and process data to improve productivity, with engineers keeping control of the decisions.', ar: 'توظيف بيانات الرؤية والحساسات والعمليات لرفع الإنتاجية، مع بقاء القرار بيد المهندسين.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Short maintenance windows', ar: 'نوافذ صيانة قصيرة' },
        text: { en: 'Plants run in shifts around the clock. Storage refreshes and data migrations have to fit into holidays and planned shutdowns, or happen without any stop at all.', ar: 'تعمل المصانع بنظام المناوبات على مدار الساعة. ويجب أن تتم تحديثات التخزين وترحيل البيانات في العطلات وفترات التوقف المخططة، أو دون أي توقف على الإطلاق.' } },
      { icon: 'pulse', title: { en: 'Predictable response for production systems', ar: 'استجابة ثابتة لأنظمة الإنتاج' },
        text: { en: 'MES and ERP transactions sit on the critical path of the line. A slow database means stations waiting.', ar: 'تقع معاملات أنظمة تنفيذ التصنيع وتخطيط الموارد على المسار الحرج للخط. وبطء قاعدة البيانات يعني محطات تنتظر.' } },
      { icon: 'stack', title: { en: 'Fast-growing unstructured data', ar: 'نمو سريع للبيانات غير المهيكلة' },
        text: { en: 'Simulation results, inspection images and sensor streams grow with every product and line, and must stay accessible for analysis and traceability.', ar: 'تنمو نتائج المحاكاة وصور الفحص وتدفقات الحساسات مع كل منتج وكل خط، ويجب أن تبقى متاحة للتحليل والتتبع.' } },
      { icon: 'alert', title: { en: 'Ransomware reaching production', ar: 'وصول برامج الفدية إلى الإنتاج' },
        text: { en: 'An attack on IT can stop operational systems and lines. Recovery has to be fast and from data an attacker could not change.', ar: 'قد يؤدي هجوم على أنظمة تقنية المعلومات إلى إيقاف الأنظمة التشغيلية والخطوط. ويجب أن يكون التعافي سريعاً ومن بيانات لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'sites', title: { en: 'Many plants, few IT staff on site', ar: 'مصانع كثيرة وكوادر تقنية محدودة في الموقع' },
        text: { en: 'Plants and engineering sites are spread across regions, often without dedicated IT teams, yet need the same performance and protection.', ar: 'تتوزع المصانع ومواقع الهندسة على مناطق متعددة، وغالباً دون فرق تقنية مخصصة، لكنها تحتاج إلى الأداء والحماية نفسيهما.' } },
      { icon: 'cube', title: { en: 'Cloud-native applications at the edge', ar: 'تطبيقات سحابية أصلية على الحافة' },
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
        { icon: 'cube', label: { en: 'Design and simulation data', ar: 'بيانات التصميم والمحاكاة' }, v: [3, 3, 3, 3] },
        { icon: 'briefcase', label: { en: 'ERP and MES records', ar: 'سجلات تخطيط الموارد وتنفيذ التصنيع' }, v: [3, 2, 3, 3] },
        { icon: 'pulse', label: { en: 'Machine and sensor data', ar: 'بيانات الآلات والحساسات' }, v: [2, 3, 2, 2] },
        { icon: 'camera', label: { en: 'Inspection images', ar: 'صور الفحص' }, v: [3, 3, 2, 2] },
        { icon: 'network', label: { en: 'Supply chain and planning data', ar: 'بيانات سلسلة الإمداد والتخطيط' }, v: [2, 2, 2, 2] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'design-simulation', icon: 'cube', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'evergreen-forever'],
      title: { en: 'Product design, PLM and CAE simulation', ar: 'تصميم المنتجات وإدارة دورة حياتها ومحاكاة الهندسة' },
      summary: { en: 'Fast, shared data for design, simulation and product lifecycle management, so engineers iterate sooner.', ar: 'بيانات سريعة ومشتركة للتصميم والمحاكاة وإدارة دورة حياة المنتج، ليُكرر المهندسون تصاميمهم أسرع.' },
      challenge: { en: 'Engineering teams run CAD, simulation and design automation tools that create very large numbers of files and heavy metadata traffic. When storage cannot keep up, simulations queue and product launches slip.', ar: 'تشغّل فرق الهندسة أدوات التصميم بالحاسوب والمحاكاة وأتمتة التصميم، التي تنتج أعداداً ضخمة من الملفات وحركة بيانات وصفية كثيفة. وعندما يعجز التخزين عن المواكبة، تتراكم المحاكاة في الانتظار وتتأخر إطلاقات المنتجات.' },
      requirements: [
        { en: 'High throughput for many simulation jobs and small-file workloads at once', ar: 'إنتاجية عالية لعدد كبير من مهام المحاكاة وأحمال الملفات الصغيرة في الوقت نفسه' },
        { en: 'Low latency for the PLM and engineering databases', ar: 'زمن استجابة منخفض لقواعد بيانات إدارة دورة حياة المنتج والهندسة' },
        { en: 'Design data kept on premises, under the manufacturer’s control', ar: 'بقاء بيانات التصميم داخل المنشأة وتحت سيطرة الشركة المصنعة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves simulation, design and engineering files from one high-performance file and object platform.', ar: 'يخدم ملفات المحاكاة والتصميم والهندسة من منصة واحدة عالية الأداء للملفات والكائنات.' } },
        { p: 'flasharray-x', how: { en: 'Runs the PLM and engineering databases on low-latency block storage.', ar: 'يشغّل قواعد بيانات إدارة دورة حياة المنتج والهندسة على تخزين كتل منخفض زمن الاستجابة.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, without refresh migrations during a programme.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، دون عمليات ترحيل أثناء البرامج الهندسية.' } }
      ],
      value: [
        { en: 'The manufacturer’s simulation tools are not held back by data access', ar: 'لا تتأخر أدوات المحاكاة لدى الشركة المصنعة بسبب الوصول إلى البيانات' },
        { en: 'Engineering and production data on fewer platforms, with less to manage', ar: 'بيانات الهندسة والإنتاج على عدد أقل من المنصات، مع إدارة أبسط' }
      ] },

    { id: 'erp', icon: 'briefcase', kind: 'proposed', products: ['flasharray-x', 'safemode', 'evergreen-one'],
      title: { en: 'ERP (SAP) and core business systems', ar: 'تخطيط موارد المؤسسة (SAP) والأنظمة الأساسية' },
      summary: { en: 'The system of record for orders, materials and finance, fast, available and protected.', ar: 'نظام السجل للطلبات والمواد والمالية، سريع ومتاح ومحمي.' },
      challenge: { en: 'Orders, materials planning, inventory and finance run through the ERP. Batch runs must finish on time, and an outage stops the business, not only one plant.', ar: 'تمر الطلبات وتخطيط المواد والمخزون والمالية عبر نظام تخطيط موارد المؤسسة. ويجب أن تنتهي المعالجات الدورية في وقتها، وأي انقطاع يوقف الأعمال بأكملها لا مصنعاً واحداً فقط.' },
      requirements: [
        { en: 'Consistently low latency for the ERP databases, including month-end and planning runs', ar: 'زمن استجابة منخفض وثابت لقواعد بيانات النظام، بما في ذلك إقفال نهاية الشهر ودورات التخطيط' },
        { en: 'Fast, space-efficient copies for testing, upgrades and reporting', ar: 'نسخ سريعة وموفرة للمساحة للاختبار والترقيات والتقارير' },
        { en: 'Recovery points that cannot be altered', ar: 'نقاط استعادة لا يمكن تعديلها' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the ERP databases on all-flash block storage, with instant snapshots for test and upgrade copies.', ar: 'يستضيف قواعد بيانات النظام على تخزين كتل بالفلاش بالكامل، مع لقطات فورية لنسخ الاختبار والترقية.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of the ERP data, ready for recovery after an attack.', ar: 'يحتفظ بلقطات غير قابلة للتغيير لبيانات النظام، جاهزة للاستعادة بعد أي هجوم.' } },
        { p: 'evergreen-one', how: { en: 'Delivers the capacity as a subscription, so it grows with the business without a purchase cycle.', ar: 'يوفر السعة كاشتراك، فتنمو مع الأعمال دون دورة شراء.' } }
      ],
      value: [
        { en: 'Planning and month-end runs finish within their window', ar: 'تنتهي دورات التخطيط وإقفال نهاية الشهر ضمن الوقت المحدد' },
        { en: 'A clean copy of the system of record is always available', ar: 'تتوفر دائماً نسخة سليمة من نظام السجل' }
      ] },

    { id: 'mes-traceability', icon: 'factory', kind: 'proposed', products: ['flasharray-x', 'fusion', 'pure1'],
      title: { en: 'Manufacturing execution and traceability', ar: 'تنفيذ التصنيع والتتبع' },
      summary: { en: 'The data behind every work order and part history, at the pace of the line.', ar: 'البيانات التي تقف خلف كل أمر عمل وسجل كل قطعة، بوتيرة خط الإنتاج.' },
      challenge: { en: 'The MES records every step, setting and material used, so each part can be traced. It writes continuously while the line runs, and a slow or unavailable database stops stations.', ar: 'يسجّل نظام تنفيذ التصنيع كل خطوة وإعداد ومادة مستخدمة، ليُتاح تتبع كل قطعة. ويكتب باستمرار أثناء تشغيل الخط، وأي بطء أو انقطاع في قاعدة البيانات يوقف المحطات.' },
      requirements: [
        { en: 'Predictable response for continuous writes from the line', ar: 'استجابة ثابتة لعمليات الكتابة المستمرة من الخط' },
        { en: 'Long retention of genealogy records for audits and recalls', ar: 'احتفاظ طويل بسجلات تتبع المنشأ لأغراض التدقيق والاستدعاء' },
        { en: 'The same standards and policies across every plant', ar: 'المعايير والسياسات نفسها في كل المصانع' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the MES and genealogy databases on low-latency block storage at each plant or region.', ar: 'يشغّل قواعد بيانات تنفيذ التصنيع وتتبع المنشأ على تخزين كتل منخفض زمن الاستجابة في كل مصنع أو منطقة.' } },
        { p: 'fusion', how: { en: 'Applies the same protection and placement policies across plants and arrays.', ar: 'يطبق سياسات الحماية والتوزيع نفسها عبر المصانع والمصفوفات.' } },
        { p: 'pure1', how: { en: 'Monitors every plant’s arrays from one place, useful where sites have no local IT team.', ar: 'يراقب مصفوفات كل المصانع من مكان واحد، وهو أمر مفيد حيث لا توجد فرق تقنية محلية.' } }
      ],
      value: [
        { en: 'The plant’s MES gets a predictable response at full line speed', ar: 'يحصل نظام تنفيذ التصنيع في المصنع على استجابة ثابتة بأقصى سرعة للخط' },
        { en: 'Traceability records stay available when a recall or audit comes', ar: 'تبقى سجلات التتبع متاحة عند أي استدعاء أو تدقيق' }
      ] },

    { id: 'vision-quality', icon: 'camera', kind: 'proposed', portworx: true, products: ['portworx', 'flashblade-s', 'evergreen-one'],
      title: { en: 'Machine vision quality inspection at the edge', ar: 'الفحص البصري للجودة على حافة الشبكة' },
      summary: { en: 'Persistent data for the manufacturer’s inspection models on Kubernetes beside the line, and a central store to improve them.', ar: 'بيانات دائمة لنماذج الفحص لدى الشركة المصنعة على Kubernetes بجوار الخط، ومخزن مركزي لتحسينها.' },
      challenge: { en: 'Cameras photograph every part, and the manufacturer’s vision models flag possible defects within the cycle time. Images and results must be kept to retrain models and to support traceability.', ar: 'تصوّر الكاميرات كل قطعة، وتنبّه نماذج الرؤية لدى الشركة المصنعة إلى العيوب المحتملة ضمن زمن الدورة. ويجب الاحتفاظ بالصور والنتائج لإعادة تدريب النماذج ودعم التتبع.' },
      requirements: [
        { en: 'Persistent storage for inspection applications on Kubernetes at the plant', ar: 'تخزين دائم لتطبيقات الفحص على Kubernetes في المصنع' },
        { en: 'Sustained ingest of images from many lines into one store', ar: 'استقبال متواصل للصور من خطوط عديدة في مخزن واحد' },
        { en: 'Backup and recovery of edge applications together with their data', ar: 'نسخ احتياطي واستعادة لتطبيقات الحافة مع بياناتها' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for the inspection applications on Kubernetes at each plant.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً واستعادة لتطبيقات الفحص على Kubernetes في كل مصنع.' } },
        { p: 'flashblade-s', how: { en: 'Collects images and results centrally and feeds them to model training.', ar: 'يجمع الصور والنتائج مركزياً ويغذي بها تدريب النماذج.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow the number of cameras and lines as a subscription.', ar: 'يتيح للسعة أن تتبع عدد الكاميرات والخطوط كاشتراك.' } }
      ],
      value: [
        { en: 'Inspection applications recover with their data, not only their code', ar: 'تتعافى تطبيقات الفحص مع بياناتها، وليس مع شيفرتها فقط' },
        { en: 'Images from every line are available to improve the models', ar: 'تتاح صور كل الخطوط لتحسين النماذج' }
      ],
      note: { en: 'The inspection models and the quality decisions are the manufacturer’s; Everpure provides the data infrastructure.', ar: 'نماذج الفحص وقرارات الجودة تعود إلى الشركة المصنعة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'predictive-maintenance', icon: 'pulse', kind: 'proposed', products: ['flashblade-s', 'flasharray-c', 'pure1'],
      title: { en: 'Factory IoT and predictive maintenance', ar: 'إنترنت الأشياء الصناعي والصيانة التنبؤية' },
      summary: { en: 'Years of machine and sensor data, ready for the analytics that predict failures.', ar: 'سنوات من بيانات الآلات والحساسات، جاهزة للتحليلات التي تتنبأ بالأعطال.' },
      challenge: { en: 'Vibration, temperature and power readings from thousands of machines are used to predict failures before they stop a line. The value comes from long histories, read quickly.', ar: 'تُستخدم قراءات الاهتزاز والحرارة والطاقة من آلاف الآلات للتنبؤ بالأعطال قبل أن توقف الخط. وتأتي القيمة من سجلات تاريخية طويلة تُقرأ بسرعة.' },
      requirements: [
        { en: 'Continuous ingest from machines and sensors across plants', ar: 'استقبال مستمر من الآلات والحساسات في جميع المصانع' },
        { en: 'Fast scans over long histories for analytics and model training', ar: 'قراءة سريعة لسجلات تاريخية طويلة للتحليل وتدريب النماذج' },
        { en: 'Efficient capacity for data that grows every year', ar: 'سعة فعالة لبيانات تنمو كل عام' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the sensor data lake on file and object storage shared by the analytics tools.', ar: 'يحتفظ ببحيرة بيانات الحساسات على تخزين للملفات والكائنات تتشاركه أدوات التحليل.' } },
        { p: 'flasharray-c', how: { en: 'Serves historian and maintenance databases that are large but still need flash response.', ar: 'يخدم قواعد بيانات السجل التاريخي والصيانة الكبيرة التي تحتاج إلى استجابة الفلاش.' } },
        { p: 'pure1', how: { en: 'Shows capacity trends as more machines are connected.', ar: 'يعرض اتجاهات السعة مع ربط مزيد من الآلات.' } }
      ],
      value: [
        { en: 'Maintenance teams’ analytics read years of history without waiting', ar: 'تقرأ تحليلات فرق الصيانة سنوات من البيانات التاريخية دون انتظار' },
        { en: 'One copy of the data serves several analytics tools', ar: 'نسخة واحدة من البيانات تخدم عدة أدوات تحليل' }
      ] },

    { id: 'supply-chain', icon: 'network', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'fusion'],
      title: { en: 'Supply chain and planning analytics', ar: 'تحليلات سلسلة الإمداد والتخطيط' },
      summary: { en: 'Order, stock and supplier data brought together for faster planning.', ar: 'بيانات الطلبات والمخزون والموردين مجتمعة لتخطيط أسرع.' },
      challenge: { en: 'Planners need to see orders, inventory, supplier risk and plant capacity together, and to rerun plans quickly when demand or supply changes.', ar: 'يحتاج المخططون إلى رؤية الطلبات والمخزون ومخاطر الموردين والطاقة الإنتاجية للمصانع معاً، وإلى إعادة تشغيل الخطط بسرعة عند تغير الطلب أو الإمداد.' },
      requirements: [
        { en: 'High throughput for planning and analytics jobs running at once', ar: 'إنتاجية عالية لمهام التخطيط والتحليل التي تعمل في الوقت نفسه' },
        { en: 'Fresh copies of ERP and MES data without slowing production systems', ar: 'نسخ حديثة من بيانات تخطيط الموارد وتنفيذ التصنيع دون إبطاء أنظمة الإنتاج' },
        { en: 'Consistent data placement and protection across regions', ar: 'توزيع وحماية موحدان للبيانات عبر المناطق' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Hosts the planning data lake for the manufacturer’s analytics tools.', ar: 'يستضيف بحيرة بيانات التخطيط لأدوات التحليل لدى الشركة المصنعة.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant snapshot copies of production databases for analytics, without load on the source.', ar: 'يوفر نسخاً لحظية فورية من قواعد بيانات الإنتاج للتحليل، دون تحميل على المصدر.' } },
        { p: 'fusion', how: { en: 'Applies placement and protection policies across sites and regions.', ar: 'يطبق سياسات التوزيع والحماية عبر المواقع والمناطق.' } }
      ],
      value: [
        { en: 'Planners work on current data, not last week’s extract', ar: 'يعمل المخططون على بيانات حديثة، لا على مستخرجات الأسبوع الماضي' },
        { en: 'Production systems are not slowed by reporting', ar: 'لا تتباطأ أنظمة الإنتاج بسبب التقارير' }
      ] },

    { id: 'edge-apps', icon: 'grid', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'pure1'],
      title: { en: 'Smart factory applications and digital twins on Kubernetes', ar: 'تطبيقات المصنع الذكي والتوائم الرقمية على Kubernetes' },
      summary: { en: 'Persistent, mobile data for the cloud-native applications that run plants and model them.', ar: 'بيانات دائمة وقابلة للتنقل للتطبيقات السحابية الأصلية التي تدير المصانع وتحاكيها.' },
      challenge: { en: 'Manufacturers are rebuilding plant applications, dashboards and digital twins as containerized services, deployed to many sites. Development teams need storage on demand, and the services must be recoverable at every plant.', ar: 'تعيد الشركات المصنعة بناء تطبيقات المصانع ولوحات المتابعة والتوائم الرقمية كخدمات في حاويات تُنشر في مواقع عديدة. وتحتاج فرق التطوير إلى التخزين عند الطلب، ويجب أن تكون الخدمات قابلة للاستعادة في كل مصنع.' },
      requirements: [
        { en: 'Self-service persistent storage for development teams on Kubernetes', ar: 'تخزين دائم بالخدمة الذاتية لفرق التطوير على Kubernetes' },
        { en: 'Data mobility between plant clusters, the data centre and cloud', ar: 'تنقل البيانات بين مجموعات المصانع ومركز البيانات والسحابة' },
        { en: 'Backup and disaster recovery for containerized services with their data', ar: 'نسخ احتياطي وتعافٍ من الكوارث للخدمات المعبأة في حاويات مع بياناتها' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the central Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes المركزية.' } },
        { p: 'pure1', how: { en: 'Gives one view of storage health and capacity across plants.', ar: 'يمنح رؤية موحدة لسلامة التخزين وسعته عبر المصانع.' } }
      ],
      value: [
        { en: 'Development teams release plant applications without waiting for storage requests', ar: 'تطلق فرق التطوير تطبيقات المصانع دون انتظار طلبات التخزين' },
        { en: 'The same application and its data can be rolled out to the next plant', ar: 'يمكن نشر التطبيق نفسه مع بياناته في المصنع التالي' }
      ],
      note: { en: 'The applications and digital twins are the manufacturer’s; Everpure provides the data infrastructure.', ar: 'التطبيقات والتوائم الرقمية تعود إلى الشركة المصنعة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'ot-resilience', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'portworx', 'flasharray-e'],
      title: { en: 'Ransomware resilience for production systems', ar: 'المرونة في مواجهة برامج الفدية لأنظمة الإنتاج' },
      summary: { en: 'Recovery points an attacker cannot change, for the systems that run the plant.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، للأنظمة التي تدير المصنع.' },
      challenge: { en: 'When ransomware reaches the systems that schedule and record production, lines can stop for days. The manufacturer must restore quickly, from data it can trust.', ar: 'عندما تصل برامج الفدية إلى الأنظمة التي تجدول الإنتاج وتسجله، قد تتوقف الخطوط لأيام. ويجب أن تتعافى الشركة المصنعة بسرعة، من بيانات يمكنها الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for ERP, MES and engineering data', ar: 'نقاط استعادة غير قابلة للتغيير لبيانات تخطيط الموارد وتنفيذ التصنيع والهندسة' },
        { en: 'The same protection for containerized plant applications', ar: 'الحماية نفسها لتطبيقات المصانع المعبأة في حاويات' },
        { en: 'Long retention of backups at low cost', ar: 'احتفاظ طويل بالنسخ الاحتياطية بتكلفة منخفضة' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'flasharray-e', how: { en: 'Keeps backup copies for long periods on all-flash capacity, so restores are fast.', ar: 'يحتفظ بالنسخ الاحتياطية لفترات طويلة على سعة فلاش بالكامل، فتكون الاستعادة سريعة.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter production stops after an incident', ar: 'توقفات أقصر للإنتاج بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'A production line: from order to inspected part', ar: 'خط إنتاج: من الطلب إلى القطعة المفحوصة' },
    scenario: { en: 'A customer order is planned, built and inspected on a production line. Follow the data from the order and the machines to the quality decision, and how it is protected.', ar: 'يُخطَّط طلب عميل ويُصنَّع ويُفحص على خط إنتاج. تابع البيانات من الطلب والآلات حتى قرار الجودة، وكيف تُحمى.' },
    nodes: [
      { id: 'machines', kind: 'source', x: 150, y: 70, icon: 'pulse', name: { en: 'Machines and sensors', ar: 'الآلات والحساسات' },
        role: { en: 'Machines, controllers and sensors on the line report status, settings and measurements.', ar: 'ترسل الآلات ووحدات التحكم والحساسات على الخط الحالة والإعدادات والقياسات.' },
        holds: { en: 'Process data, machine events', ar: 'بيانات العمليات وأحداث الآلات' } },
      { id: 'orders', kind: 'source', x: 500, y: 70, icon: 'list', name: { en: 'Orders and suppliers', ar: 'الطلبات والموردون' },
        role: { en: 'Customer orders, forecasts and supplier deliveries.', ar: 'طلبات العملاء والتوقعات وتوريدات الموردين.' },
        holds: { en: 'Orders, delivery schedules', ar: 'الطلبات وجداول التوريد' } },
      { id: 'cameras', kind: 'source', x: 850, y: 70, icon: 'camera', name: { en: 'Vision cameras', ar: 'كاميرات الرؤية' },
        role: { en: 'Photograph every part at the inspection station.', ar: 'تصوّر كل قطعة في محطة الفحص.' },
        holds: { en: 'Inspection images', ar: 'صور الفحص' } },
      { id: 'mes', kind: 'app', x: 150, y: 215, icon: 'factory', name: { en: 'Manufacturing execution (MES)', ar: 'نظام تنفيذ التصنيع' },
        role: { en: 'The plant’s MES runs work orders, guides each station and records what was built, how and with which materials.', ar: 'يدير نظام تنفيذ التصنيع في المصنع أوامر العمل ويوجّه كل محطة ويسجّل ما صُنع وكيف وبأي مواد.' },
        holds: { en: 'Work orders, genealogy records', ar: 'أوامر العمل وسجلات تتبع المنشأ' } },
      { id: 'erp', kind: 'app', x: 500, y: 215, icon: 'briefcase', name: { en: 'ERP (SAP)', ar: 'تخطيط موارد المؤسسة (SAP)' },
        role: { en: 'The manufacturer’s ERP plans production and materials and records quality holds.', ar: 'يخطط نظام تخطيط الموارد لدى الشركة المصنعة الإنتاج والمواد ويسجّل إيقافات الجودة.' },
        holds: { en: 'Orders, materials, inventory, quality notifications', ar: 'الطلبات والمواد والمخزون وإشعارات الجودة' } },
      { id: 'quality', kind: 'app', x: 850, y: 215, icon: 'aispark', name: { en: 'Quality inspection AI', ar: 'الفحص الذكي للجودة' },
        role: { en: 'The manufacturer’s vision models run on Kubernetes beside the line and flag possible defects.', ar: 'تعمل نماذج الرؤية لدى الشركة المصنعة على Kubernetes بجوار الخط وتنبّه إلى العيوب المحتملة.' },
        holds: { en: 'Reads images, writes inspection results', ar: 'تقرأ الصور وتكتب نتائج الفحص' } },
      { id: 'engineer', kind: 'human', x: 675, y: 140, icon: 'user', name: { en: 'Quality engineer', ar: 'مهندس الجودة' },
        role: { en: 'Reviews every flagged part and decides whether to release, rework or hold the batch.', ar: 'يراجع كل قطعة منبَّه عليها ويقرر الإفراج عن الدفعة أو إعادة تصنيعها أو إيقافها.' },
        holds: { en: 'Sees the evidence the applications present', ar: 'يطّلع على الأدلة كما تعرضها التطبيقات' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'MES and ERP databases', ar: 'قواعد بيانات التصنيع والموارد' },
        role: { en: 'Low-latency block storage for the MES and ERP databases, replicated to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات تنفيذ التصنيع وتخطيط الموارد، مع نسخ متماثل إلى موقع ثانٍ.' },
        holds: { en: 'Work orders, genealogy, orders, inventory', ar: 'أوامر العمل وتتبع المنشأ والطلبات والمخزون' } },
      { id: 'fb', kind: 'everpure', x: 500, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Images, analytics and AI data', ar: 'الصور والتحليلات وبيانات الذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage for inspection images, sensor analytics and model training data.', ar: 'تخزين موحد للملفات والكائنات لصور الفحص وتحليلات الحساسات وبيانات تدريب النماذج.' },
        holds: { en: 'Images, training data, analytics, backups', ar: 'الصور وبيانات التدريب والتحليلات والنسخ الاحتياطية' } },
      { id: 'px', kind: 'portworx', x: 850, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services at the plant', ar: 'خدمات بيانات Kubernetes في المصنع' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the plant applications on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث لتطبيقات المصنع على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A replica of the production databases, so planning and execution continue if the first site fails.', ar: 'نسخة متماثلة من قواعد بيانات الإنتاج، ليستمر التخطيط والتنفيذ إذا تعطل الموقع الأول.' },
        holds: { en: 'Replica of the MES and ERP data', ar: 'نسخة متماثلة من بيانات التصنيع والموارد' } }
    ],
    steps: [
      { edges: [['orders', 'erp'], ['erp', 'fa']], text: { en: 'A customer order reaches the manufacturer’s ERP, which plans materials and capacity. Its database runs on FlashArray//X, so planning runs finish on time.', ar: 'يصل طلب العميل إلى نظام تخطيط الموارد لدى الشركة المصنعة، الذي يخطط المواد والطاقة الإنتاجية. وتعمل قاعدة بياناته على FlashArray//X، فتنتهي دورات التخطيط في وقتها.' } },
      { edges: [['erp', 'mes'], ['machines', 'mes']], text: { en: 'The production order is released to the plant’s MES, which guides each station. Machines and sensors report settings and measurements as the part is built.', ar: 'يُرسل أمر الإنتاج إلى نظام تنفيذ التصنيع في المصنع، الذي يوجّه كل محطة. وترسل الآلات والحساسات الإعدادات والقياسات أثناء تصنيع القطعة.' } },
      { edges: [['mes', 'fa'], ['fa', 'mes']], text: { en: 'The MES writes every step and material to the genealogy record on FlashArray//X. These writes happen while the line runs, so they have to be fast on every shift.', ar: 'يكتب نظام تنفيذ التصنيع كل خطوة ومادة في سجل تتبع المنشأ على FlashArray//X. وتتم عمليات الكتابة هذه أثناء تشغيل الخط، لذا يجب أن تكون سريعة في كل مناوبة.' } },
      { edges: [['cameras', 'quality'], ['quality', 'px']], text: { en: 'At the inspection station, cameras photograph the part and the manufacturer’s vision model checks it. The model runs on Kubernetes beside the line, with Portworx providing its persistent volumes.', ar: 'في محطة الفحص، تصوّر الكاميرات القطعة ويفحصها نموذج الرؤية لدى الشركة المصنعة. ويعمل النموذج على Kubernetes بجوار الخط، ويوفر Portworx وحدات التخزين الدائمة له.' } },
      { edges: [['quality', 'engineer']], text: { en: 'A possible defect is flagged to a quality engineer, who reviews the images and decides to release, rework or hold. The applications and storage support the decision; they do not make it.', ar: 'يُحال العيب المحتمل إلى مهندس الجودة، الذي يراجع الصور ويقرر الإفراج أو إعادة التصنيع أو الإيقاف. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['engineer', 'erp'], ['erp', 'mes']], text: { en: 'The engineer’s decision is recorded as a quality notification in the ERP, and the MES holds the affected batch, traced through the genealogy record.', ar: 'يُسجَّل قرار المهندس كإشعار جودة في نظام تخطيط الموارد، ويوقف نظام تنفيذ التصنيع الدفعة المتأثرة، التي يُستدل عليها عبر سجل تتبع المنشأ.' } },
      { edges: [['px', 'fb'], ['fb', 'px']], text: { en: 'Images and results from every line are collected on FlashBlade//S, where the manufacturer’s data scientists retrain the model. The improved version is deployed back to the plant.', ar: 'تُجمع الصور والنتائج من كل الخطوط على FlashBlade//S، حيث يعيد علماء البيانات لدى الشركة المصنعة تدريب النموذج. ثم تُنشر النسخة المحسّنة مجدداً في المصنع.' } },
      { edges: [['fa', 'dr']], text: { en: 'The MES and ERP databases are replicated to a second site, so planning and execution continue if the first site fails.', ar: 'تُنسخ قواعد بيانات تنفيذ التصنيع وتخطيط الموارد إلى موقع ثانٍ، ليستمر التخطيط والتنفيذ إذا تعطل الموقع الأول.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots, and Portworx backs up the plant applications to object storage. After a ransomware attack, production systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير، وينسخ Portworx تطبيقات المصنع احتياطياً إلى تخزين الكائنات. وبعد أي هجوم ببرامج الفدية، تُستعاد أنظمة الإنتاج من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (manufacturers) */
  const STORIES = [
    { id: 'rivian', kind: 'documented', portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Rivian Automotive', ar: 'Rivian Automotive' },
      title: { en: 'Accelerating development in the fast lane', ar: 'تسريع التطوير في المسار السريع' },
      products: ['portworx', 'flashblade-s', 'flasharray-x', 'evergreen-one'],
      productsNote: { en: 'Listed on the story as Portworx, Portworx Data Services, FlashBlade, FlashArray//X and Evergreen//One.', ar: 'مدرجة في القصة: Portworx وPortworx Data Services وFlashBlade وFlashArray//X وEvergreen//One.' },
      challenge: { en: 'Traditional monolithic manufacturing databases and applications limited speed, scale and flexibility. Downtime could delay production, even shutting down assembly lines, and slow storage provisioning lengthened development cycles.', ar: 'حدّت قواعد البيانات والتطبيقات التصنيعية التقليدية الأحادية من السرعة والتوسع والمرونة. وكان أي توقف قد يؤخر الإنتاج، بل قد يوقف خطوط التجميع، فيما أطال بطء توفير التخزين دورات التطوير.' },
      solution: { en: 'The electric vehicle maker containerized its applications, with Portworx as its Kubernetes data services platform. It also uses FlashBlade, consumed through an Evergreen//One subscription, and FlashArray across the company.', ar: 'نقلت الشركة المصنعة للمركبات الكهربائية تطبيقاتها إلى الحاويات، مع Portworx منصةً لخدمات بيانات Kubernetes. وتستخدم أيضاً FlashBlade عبر اشتراك Evergreen//One، وFlashArray في أنحاء الشركة.' },
      results: [
        { en: 'Development environments spun up in minutes, instead of days', ar: 'تجهيز بيئات التطوير في دقائق بدلاً من أيام', src: 'ep-rivian' },
        { en: 'Zero extra work with self-service deployments', ar: 'لا عمل إضافي مع النشر بالخدمة الذاتية', src: 'ep-rivian' },
        { en: 'Faster time to market with a modern application strategy', ar: 'وصول أسرع إلى السوق باستراتيجية تطبيقات حديثة', src: 'ep-rivian' },
        { en: 'Less downtime during vehicle key provisioning', ar: 'توقف أقل أثناء تجهيز مفاتيح المركبات', src: 'ep-rivian' }
      ],
      relevance: { en: 'A vehicle manufacturer running production applications on Kubernetes with Portworx: the pattern of the smart factory and edge inspection use cases here.', ar: 'شركة لتصنيع المركبات تشغّل تطبيقات الإنتاج على Kubernetes مع Portworx، وهو نمط حالات المصنع الذكي والفحص على الحافة هنا.' },
      src: ['ep-rivian'] },

    { id: 'silicon-labs', kind: 'documented', portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Silicon Labs', ar: 'Silicon Labs' },
      title: { en: 'Accelerating IoT chip design and simulation at scale', ar: 'تسريع تصميم رقائق إنترنت الأشياء ومحاكاتها على نطاق واسع' },
      products: ['flashblade-s', 'flasharray-x', 'portworx', 'evergreen-forever'],
      productsNote: { en: 'Listed on the story as FlashBlade, FlashArray//X, Portworx and Evergreen//Forever.', ar: 'مدرجة في القصة: FlashBlade وFlashArray//X وPortworx وEvergreen//Forever.' },
      challenge: { en: 'Electronic design automation generates billions of small files for each semiconductor project. These metadata-intensive workloads created bottlenecks on legacy storage, while AI initiatives and simulation requirements kept growing.', ar: 'تولّد أتمتة التصميم الإلكتروني مليارات الملفات الصغيرة لكل مشروع رقائق. وأحدثت هذه الأحمال الكثيفة بالبيانات الوصفية اختناقات في التخزين القديم، بينما استمرت مبادرات الذكاء الاصطناعي ومتطلبات المحاكاة في النمو.' },
      solution: { en: 'FlashBlade is the unified pool for design, simulation and AI workloads, consolidated with business and manufacturing workloads. FlashArray serves SQL databases and virtual machines, and Portworx automates data protection tasks for cloud-native workloads.', ar: 'يمثل FlashBlade المخزن الموحد لأحمال التصميم والمحاكاة والذكاء الاصطناعي، مدمجةً مع أحمال الأعمال والتصنيع. ويخدم FlashArray قواعد بيانات SQL والأجهزة الافتراضية، ويؤتمت Portworx مهام حماية البيانات للأحمال السحابية الأصلية.' },
      results: [
        { en: 'Up to 40 times faster performance for some simulation workloads, compared to legacy infrastructure', ar: 'أداء أسرع حتى 40 مرة لبعض أحمال المحاكاة مقارنة بالبنية التحتية القديمة', src: 'ep-silicon-labs' },
        { en: '85% reduction in data center footprint', ar: 'خفض مساحة مركز البيانات بنسبة 85%', src: 'ep-silicon-labs' },
        { en: '50% lower cost per terabyte for core EDA functions', ar: 'تكلفة أقل بنسبة 50% لكل تيرابايت لوظائف التصميم الإلكتروني الأساسية', src: 'ep-silicon-labs' },
        { en: 'Zero production outages reported since deployment', ar: 'لم يُسجَّل أي انقطاع في الإنتاج منذ التشغيل', src: 'ep-silicon-labs' }
      ],
      relevance: { en: 'A manufacturer running design simulation, AI and manufacturing workloads on one platform: close to the product design, simulation and AI use cases here.', ar: 'شركة مصنعة تشغّل محاكاة التصميم والذكاء الاصطناعي وأحمال التصنيع على منصة واحدة، وهي قريبة من حالات تصميم المنتجات والمحاكاة والذكاء الاصطناعي هنا.' },
      src: ['ep-silicon-labs'] },

    { id: 'denso', kind: 'documented', region: { en: 'Japan', ar: 'اليابان' },
      customer: { en: 'DENSO Corporation', ar: 'DENSO Corporation' },
      title: { en: 'A sustainable private cloud for design, analysis and production systems', ar: 'سحابة خاصة مستدامة لأنظمة التصميم والتحليل والإنتاج' },
      products: ['flasharray-x', 'flasharray-xl', 'evergreen-one', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//XL, Evergreen//One and Pure1.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//XL وEvergreen//One وPure1.' },
      challenge: { en: 'The automotive supplier’s private cloud had grown with different hardware at each expansion. Operations were complex, and annual refreshes brought long data migrations that could only be done on holidays, with a risk of data loss.', ar: 'نمت السحابة الخاصة لدى مورد قطع السيارات بأجهزة مختلفة في كل توسعة. فأصبحت العمليات معقدة، وجلبت التحديثات السنوية عمليات ترحيل طويلة للبيانات لا تُنجز إلا في العطلات، مع خطر فقدان البيانات.' },
      solution: { en: 'DENSO standardised its private cloud on FlashArray with an Evergreen//One subscription, at two locations that back each other up. It supports product design, analysis and production management systems, with Pure1 for monitoring.', ar: 'وحّدت DENSO سحابتها الخاصة على FlashArray مع اشتراك Evergreen//One، في موقعين يدعم كل منهما الآخر احتياطياً. وتدعم المنصة أنظمة تصميم المنتجات والتحليل وإدارة الإنتاج، مع Pure1 للمراقبة.' },
      results: [
        { en: 'Migration period 65% shorter than before Everpure adoption', ar: 'فترة ترحيل أقصر بنسبة 65% مقارنة بما قبل اعتماد Everpure', src: 'ep-denso' },
        { en: 'Zero data migration required during server updates', ar: 'لا حاجة إلى ترحيل البيانات أثناء تحديث الخوادم', src: 'ep-denso' },
        { en: 'Zero increase in power consumption', ar: 'دون أي زيادة في استهلاك الطاقة', src: 'ep-denso' },
        { en: 'Non-disruptive operations, and a shift from capital to operating expenditure with Evergreen//One', ar: 'عمليات دون انقطاع، وتحول من النفقات الرأسمالية إلى التشغيلية مع Evergreen//One', src: 'ep-denso' }
      ],
      relevance: { en: 'A global manufacturer whose design, analysis and production systems cannot stop for long refreshes: the profile of the PLM, MES and ERP use cases here.', ar: 'شركة تصنيع عالمية لا تحتمل أنظمة التصميم والتحليل والإنتاج لديها توقفاً طويلاً للتحديث، وهو ملف حالات إدارة دورة حياة المنتج وتنفيذ التصنيع وتخطيط الموارد هنا.' },
      src: ['ep-denso'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'From assessment to Industry 4.0 roadmap', ar: 'من التقييم إلى خارطة طريق الثورة الصناعية الرابعة' },
      text: { en: 'Programmes such as Dubai’s Industry 4.0 Boost help factories benchmark digital maturity and plan which technologies to adopt.', ar: 'تساعد برامج مثل برنامج دبي لتعزيز الثورة الصناعية الرابعة المصانع على قياس نضجها الرقمي وتخطيط التقنيات التي تعتمدها.' },
      data: { en: 'More machine and process data captured, connected and kept for analysis.', ar: 'مزيد من بيانات الآلات والعمليات تُجمع وتُربط ويُحتفظ بها للتحليل.' }, src: ['dubai-i40-2026'] },
    { h: 'mid', kind: 'indicative', title: { en: 'AI inspection on every line, under human control', ar: 'فحص ذكي على كل خط، تحت إشراف بشري' },
      text: { en: 'Vision inspection moves from pilot lines to whole plants, with engineers deciding on every flagged part.', ar: 'ينتقل الفحص البصري من خطوط تجريبية إلى مصانع كاملة، مع بقاء القرار للمهندسين في كل قطعة منبَّه عليها.' },
      data: { en: 'Image volumes that grow with every camera, and pipelines that retrain models across plants.', ar: 'أحجام صور تنمو مع كل كاميرا، ومسارات بيانات تعيد تدريب النماذج عبر المصانع.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Digital twins of lines and plants', ar: 'توائم رقمية للخطوط والمصانع' },
      text: { en: 'Manufacturers model lines and plants to test changes before they are made on the floor.', ar: 'تحاكي الشركات المصنعة الخطوط والمصانع لاختبار التغييرات قبل تنفيذها في الموقع.' },
      data: { en: 'Engineering, sensor and production data brought together and kept current.', ar: 'بيانات الهندسة والحساسات والإنتاج مجتمعة ومحدّثة باستمرار.' } },
    { h: 'long', kind: 'indicative', title: { en: 'A larger, technology-led industrial base', ar: 'قاعدة صناعية أكبر تقودها التقنية' },
      text: { en: 'National strategies such as the UAE’s Operation 300bn aim to grow industry through advanced technology and Fourth Industrial Revolution solutions.', ar: 'تهدف استراتيجيات وطنية مثل مشروع 300 مليار في الإمارات إلى تنمية الصناعة عبر التقنيات المتقدمة وحلول الثورة الصناعية الرابعة.' },
      data: { en: 'More plants, more connected data, and the same need for protection and data kept in the country.', ar: 'مزيد من المصانع والبيانات المترابطة، مع الحاجة نفسها إلى الحماية وبقاء البيانات داخل الدولة.' }, src: ['uae-op300-2021'] }
  ];

  return {
    id: 'manufacturing', reviewed: '2026-12-03',
    intro: {
      en: 'Manufacturers design products, run production lines and inspect quality around the clock. The applications, AI models and decisions are the manufacturer’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تصمم الشركات المصنعة المنتجات وتشغّل خطوط الإنتاج وتفحص الجودة على مدار الساعة. التطبيقات ونماذج الذكاء الاصطناعي والقرارات ملك للشركة المصنعة نفسها؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
