/* =====================================================================
   EVERPURE EXPERIENCE: AVIATION & TRANSPORTATION

   Content for the industry template (industry.js), reconciled with the client's Everpure Industry
   Content Master v1 (CM) and the approved decisions of 3 December 2026. Every item declares its
   kind (see KINDS in data/industries.js): proposed applications, documented customer
   implementations and illustrative architecture are always labelled as such.

   - The overview, the four key challenges, the eight use cases (ids, titles, order and technology
     baseline), the architecture scenario (AI-assisted aircraft maintenance, aviation-04) and the
     three outlook horizons follow the CM. Supporting detail comes from our own research; any
     technology beyond the CM baseline is marked for technical review.
   - The hero shows no statistics: the IATA June 2026 figures were removed and the client will
     supply new, verified figures. IATA's baggage tracking page supports one outlook item.
   - Stories: no published Everpure or Portworx implementation at an airline or airport was found
     (searched 3 December 2026). CSX (rail), ARDOT (state transportation) and VIA (public transit)
     are direct transportation references; Despegar (online travel) is adjacent. Results are
     quoted from Everpure's and Portworx's own customer pages (fetched 3 December 2026); no page
     shows a publication date, so dates are null.
   - Airlines, airports, operators and their partners own the applications, AI models and
     decisions; maintenance and airworthiness decisions stay with licensed engineers and the
     operator's approved systems. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'iata-baggage-tracking': {
      title: 'Baggage Tracking (IATA Resolution 753)',
      publisher: { en: 'International Air Transport Association (IATA)', ar: 'الاتحاد الدولي للنقل الجوي (إياتا)' },
      url: 'https://www.iata.org/en/programs/ops-infra/baggage/baggage-tracking/', date: null, checked: '2026-12-03'
    },
    'px-csx': {
      title: 'How CSX is Moving Rail Infrastructure from VMs to Kubernetes',
      publisher: { en: 'Portworx by Everpure, customer story', ar: 'Portworx من Everpure، قصة عميل' },
      url: 'https://portworx.com/customers/csx/', date: null, checked: '2026-12-03'
    },
    'ep-ardot': {
      title: 'Arkansas DOT Modernizes Highway Data',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/ardot.html', date: null, checked: '2026-12-03'
    },
    'ep-via': {
      title: 'VIA Powers Reliable Mass Transit with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/viametropolitantransit.html', date: null, checked: '2026-12-03'
    },
    'ep-despegar': {
      title: 'Despegar.com Adopts OpenStack with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/despegar.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: no statistics until the client supplies verified figures */
  const STATS = [];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the CM's four challenges, in order: the visible framework */
    key: [
      { icon: 'clock', title: { en: 'Always-on airport and airline applications', ar: 'تطبيقات مطارات وشركات طيران تعمل على مدار الساعة' },
        text: { en: 'Flight information, baggage, check-in and operations control run around the clock, and when they slow down, aircraft and passengers wait. Availability depends on the whole stack, from storage to the application.', ar: 'تعمل أنظمة معلومات الرحلات والأمتعة وإنهاء الإجراءات والتحكم التشغيلي على مدار الساعة، وأي تباطؤ فيها يُبقي الطائرات والمسافرين في الانتظار. وتعتمد الإتاحة على المنظومة كاملة، من التخزين إلى التطبيق.' } },
      { icon: 'pulse', title: { en: 'High-volume engineering and telemetry data', ar: 'بيانات هندسية وبيانات قياس عن بُعد بأحجام كبيرة' },
        text: { en: 'Aircraft, engines, vehicles, cameras and airport sensors add data every day, and engineers need years of it online for analysis.', ar: 'تضيف الطائرات والمحركات والمركبات والكاميرات وحساسات المطار بيانات جديدة كل يوم، ويحتاج المهندسون إلى سنوات منها متاحة للتحليل.' } },
      { icon: 'target', title: { en: 'Maintenance and operational optimisation', ar: 'تحسين الصيانة والعمليات' },
        text: { en: 'With thin margins, maintenance checks, stands, gates, crews and fleets are planned closely, using data drawn from many separate systems.', ar: 'مع هوامش ربح محدودة، تُخطَّط فحوص الصيانة ومواقف الطائرات والبوابات والطواقم والأساطيل بدقة، اعتماداً على بيانات من أنظمة متفرقة كثيرة.' } },
      { icon: 'sites', title: { en: 'Recovery across distributed facilities', ar: 'التعافي عبر مرافق موزعة' },
        text: { en: 'Hubs, outstations, hangars, depots and data centres are spread out. After a cyber attack or a site failure, services are restored from protected copies by a tested plan.', ar: 'تنتشر المطارات المحورية والمحطات الخارجية وحظائر الصيانة والمستودعات ومراكز البيانات على مواقع متباعدة. وبعد أي هجوم سيبراني أو تعطل موقع، تُستعاد الخدمات من نسخ محمية وفق خطة مُختبرة.' } }
    ],
    priorities: [
      { icon: 'clock', title: { en: 'On-time operations and fast recovery', ar: 'عمليات في موعدها وتعافٍ سريع' },
        text: { en: 'Keep flights, trains and turnarounds on schedule, and recover quickly when weather, airspace or a technical fault disrupts the day.', ar: 'الحفاظ على انتظام الرحلات والقطارات وعمليات تجهيز الطائرات، والتعافي بسرعة عندما يُربك الطقس أو المجال الجوي أو عطل فني يوم التشغيل.' } },
      { icon: 'user', title: { en: 'A smooth passenger journey', ar: 'رحلة سلسة للمسافر' },
        text: { en: 'Booking, check-in, boarding, bags and updates on the passenger’s own phone, accurate at every step.', ar: 'الحجز وإنهاء الإجراءات والصعود إلى الطائرة والأمتعة والتحديثات على هاتف المسافر نفسه، بدقة في كل خطوة.' } },
      { icon: 'shield', title: { en: 'Safety and airworthiness', ar: 'السلامة وصلاحية الطيران' },
        text: { en: 'Maintenance records and aircraft data must be complete, traceable and kept for the life of each aircraft. Licensed engineers make the airworthiness decisions.', ar: 'يجب أن تكون سجلات الصيانة وبيانات الطائرات مكتملة وقابلة للتتبع، ومحفوظة طوال عمر كل طائرة. ويتخذ المهندسون المرخّصون قرارات صلاحية الطيران.' } },
      { icon: 'network', title: { en: 'Sharing data with partners', ar: 'مشاركة البيانات مع الشركاء' },
        text: { en: 'Airlines, airports, ground handlers, MRO providers and transport authorities all work from shared, timely data.', ar: 'تعمل شركات الطيران والمطارات ومقدمو الخدمات الأرضية ومراكز الصيانة وهيئات النقل جميعاً على بيانات مشتركة وفي وقتها.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Operations run around the clock', ar: 'عمليات على مدار الساعة' },
        text: { en: 'Hubs and networks run day and night, so maintenance and upgrades have to be planned around live operational systems.', ar: 'تعمل المطارات المحورية وشبكات النقل ليلاً ونهاراً، لذا يجب تخطيط الصيانة والترقيات حول أنظمة تشغيلية قيد العمل.' } },
      { icon: 'pulse', title: { en: 'Predictable response at the peak', ar: 'استجابة ثابتة في أوقات الذروة' },
        text: { en: 'A wave of arrivals or a disrupted morning multiplies updates at once, and databases have to keep up at that moment.', ar: 'موجة من الرحلات القادمة أو صباح مضطرب يضاعف التحديثات في اللحظة نفسها، ويجب أن تواكبها قواعد البيانات حينها.' } },
      { icon: 'stack', title: { en: 'Fast-growing sensor, image and video data', ar: 'نمو سريع لبيانات الحساسات والصور والفيديو' },
        text: { en: 'Engine data, inspection imagery and airport video grow every year, and much of it must be kept for years.', ar: 'تنمو بيانات المحركات وصور الفحص وفيديو المطارات كل عام، ويجب الاحتفاظ بكثير منها لسنوات.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Transport is critical national infrastructure, and a target. Recovery needs protected copies an attacker could not change.', ar: 'النقل بنية تحتية وطنية حيوية وهدف للهجمات، ويتطلب التعافي نسخاً محمية لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native services', ar: 'الانتقال إلى الخدمات السحابية الأصلية' },
        text: { en: 'Passenger apps, operations and AI pipelines are built on containers and Kubernetes, and still need persistent, protected data.', ar: 'تُبنى تطبيقات المسافرين وخدمات التشغيل ومسارات الذكاء الاصطناعي على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية.' } }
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
        { icon: 'grid', label: { en: 'Flight and airport operational data', ar: 'بيانات تشغيل الرحلات والمطارات' }, v: [3, 2, 2, 2] },
        { icon: 'user', label: { en: 'Passenger and booking records', ar: 'سجلات المسافرين والحجوزات' }, v: [3, 2, 2, 3] },
        { icon: 'pulse', label: { en: 'Aircraft and engine sensor data', ar: 'بيانات حساسات الطائرات والمحركات' }, v: [2, 3, 3, 2] },
        { icon: 'doc', label: { en: 'Maintenance records and manuals', ar: 'سجلات الصيانة وأدلتها' }, v: [2, 2, 3, 3] },
        { icon: 'video', label: { en: 'Airport video', ar: 'فيديو المطارات' }, v: [2, 3, 2, 3] },
        { icon: 'pin', label: { en: 'Baggage, cargo and fleet tracking', ar: 'تتبع الأمتعة والشحنات والأساطيل' }, v: [3, 3, 2, 2] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM's eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'aviation-01', kind: 'proposed', icon: 'grid', products: ['flasharray-x', 'activecluster', 'evergreen'],
      title: { en: 'Airport Operational Systems', ar: 'الأنظمة التشغيلية للمطار' },
      summary: { en: 'Infrastructure designed to improve the availability of flight information, baggage and resource systems.', ar: 'بنية مصممة لتحسين إتاحة أنظمة معلومات الرحلات والأمتعة والموارد.' },
      challenge: { en: 'Maintain flight information, baggage and resource systems. The airport operational database (AODB), flight displays, baggage handling and resource planning update stands, gates, belts and staff with every schedule change, and a slow or unavailable database leaves aircraft waiting for a stand.', ar: 'الحفاظ على أنظمة معلومات الرحلات والأمتعة والموارد. فقاعدة البيانات التشغيلية للمطار (AODB) وشاشات الرحلات ومناولة الأمتعة وتخطيط الموارد تُحدّث مواقف الطائرات والبوابات والسيور والموظفين مع كل تغيير في الجدول، وأي بطء أو انقطاع في قاعدة البيانات يُبقي الطائرات في انتظار موقف.' },
      requirements: [
        { en: 'Resilient transactional databases', ar: 'قواعد بيانات تشغيلية مرنة' },
        { en: 'A supported availability architecture', ar: 'بنية إتاحة مدعومة' },
        { en: 'Consistent response during arrival waves and disrupted days', ar: 'استجابة ثابتة أثناء موجات الوصول والأيام المضطربة' },
        { en: 'Upgrades planned without taking operational systems offline', ar: 'ترقيات مخططة لا تتطلب إيقاف الأنظمة التشغيلية' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the AODB, flight information and baggage databases on performance-oriented all-flash block storage.', ar: 'يستضيف قاعدة البيانات التشغيلية وقواعد بيانات معلومات الرحلات والأمتعة على تخزين كتل بالفلاش بالكامل موجّه للأداء.' } },
        { p: 'activecluster', how: { en: 'Replicates the operational volumes synchronously between two FlashArray sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'ينسخ وحدات التخزين التشغيلية بشكل متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة كاملة.' } },
        { p: 'evergreen', how: { en: 'Lifecycle and consumption options designed to keep the arrays current through planned, non-disruptive upgrades; contract and service terms apply.', ar: 'خيارات لدورة الحياة والاستهلاك مصممة لإبقاء المصفوفات محدّثة عبر ترقيات مخططة دون انقطاع، وتسري شروط العقد والخدمة.' } }
      ],
      value: [
        { en: 'The airport’s planning tools get a predictable response from their data, in the peak hour as at night', ar: 'تحصل أدوات التخطيط لدى المطار على استجابة ثابتة من بياناتها، في ساعة الذروة كما في الليل' },
        { en: 'Storage maintenance and upgrades planned around live operations', ar: 'صيانة التخزين وترقياته مخططة حول العمليات القائمة' }
      ] },

    { id: 'aviation-02', kind: 'proposed', icon: 'globe', products: ['flashblade-s', 'flasharray', 'portworx'],
      title: { en: 'Intelligent Airport & Digital Twin', ar: 'المطار الذكي والتوأم الرقمي' },
      summary: { en: 'Scalable infrastructure for airport analytics and simulations.', ar: 'بنية قابلة للتوسع لتحليلات المطار ومحاكاته.' },
      challenge: { en: 'Analyse operational, sensor and geospatial data. A digital twin combines flight movements, operational events, baggage scans, building and equipment sensors and geospatial models of the airfield and terminals, so planners can study stands, queues and maintenance before they change them.', ar: 'تحليل البيانات التشغيلية وبيانات الحساسات والبيانات الجغرافية المكانية. فالتوأم الرقمي يجمع حركة الرحلات والأحداث التشغيلية ومسح الأمتعة وحساسات المباني والمعدات والنماذج الجغرافية لساحات الطيران والمباني، ليدرس المخططون المواقف والطوابير والصيانة قبل تغييرها.' },
      requirements: [
        { en: 'Streaming integration of operational and sensor events', ar: 'تكامل متدفق للأحداث التشغيلية وأحداث الحساسات' },
        { en: 'High-throughput access to historical datasets', ar: 'وصول عالي الإنتاجية إلى مجموعات البيانات التاريخية' },
        { en: 'Persistent services for the twin’s containerised components', ar: 'خدمات دائمة لمكونات التوأم الرقمي المعبأة في حاويات' },
        { en: 'Shared access for operations, engineering and planning teams, under access controls', ar: 'وصول مشترك لفرق التشغيل والهندسة والتخطيط ضمن ضوابط الصلاحيات' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds sensor history, geospatial models and simulation outputs on performance-oriented file and object storage shared by the analytics tools.', ar: 'يحتفظ بتاريخ الحساسات والنماذج الجغرافية ومخرجات المحاكاة على تخزين للملفات والكائنات موجّه للأداء تتشاركه أدوات التحليل.' } },
        { p: 'flasharray', how: { en: 'Runs the operational and geospatial databases the twin reads from; the FlashArray model is chosen by sizing.', ar: 'يشغّل قواعد البيانات التشغيلية والجغرافية التي يقرأ منها التوأم الرقمي، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for the streaming and twin services on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً لخدمات التدفق والتوأم الرقمي على Kubernetes.' } }
      ],
      value: [
        { en: 'Simulations and analytics can draw on the airport’s full history, not samples', ar: 'تستطيع المحاكاة والتحليلات الاعتماد على التاريخ الكامل للمطار لا على عينات منه' },
        { en: 'One data platform for operations, engineering and planning teams', ar: 'منصة بيانات واحدة لفرق التشغيل والهندسة والتخطيط' }
      ],
      note: { en: 'The digital twin software, models and planning decisions belong to the airport and its partners.', ar: 'برمجيات التوأم الرقمي ونماذجه وقرارات التخطيط ملك للمطار وشركائه.' } },

    { id: 'aviation-03', kind: 'proposed', icon: 'pulse', products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'Aircraft Predictive Maintenance', ar: 'الصيانة التنبؤية للطائرات' },
      summary: { en: 'Infrastructure supporting maintenance predictions.', ar: 'بنية تدعم التنبؤات الخاصة بالصيانة.' },
      challenge: { en: 'Analyse aircraft telemetry and maintenance history. Every flight adds engine and system parameters that the operator’s engineering models compare with the fleet history, to anticipate component wear and plan work into scheduled checks.', ar: 'تحليل بيانات القياس عن بُعد للطائرات وتاريخ صيانتها. فكل رحلة تضيف مؤشرات للمحركات والأنظمة تقارنها النماذج الهندسية لدى المشغّل بتاريخ الأسطول، لتوقع تآكل المكونات وإدراج الأعمال ضمن الفحوص المجدولة.' },
      requirements: [
        { en: 'Parallel dataset access', ar: 'وصول متوازٍ إلى مجموعات البيانات' },
        { en: 'GPU infrastructure', ar: 'بنية وحدات معالجة الرسوميات (GPU)' },
        { en: 'Scalable model pipelines', ar: 'مسارات نماذج قابلة للتوسع' },
        { en: 'Sensor history kept for the life of each aircraft', ar: 'تاريخ الحساسات محفوظ طوال عمر كل طائرة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves telemetry and maintenance history in parallel to training and evaluation jobs, on performance-oriented file and object storage.', ar: 'يقدّم بيانات القياس وتاريخ الصيانة بشكل متوازٍ لمهام التدريب والتقييم، على تخزين للملفات والكائنات موجّه للأداء.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure combining supported GPU compute and Everpure storage; the configuration is selected for the project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة GPU مدعومة وتخزين Everpure، ويُحدَّد تكوينها وفق المشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the machine learning pipeline on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمسار تعلم الآلة على Kubernetes.' } }
      ],
      value: [
        { en: 'Models are trained on the full fleet history, where the data already is', ar: 'تُدرَّب النماذج على التاريخ الكامل للأسطول، حيث توجد البيانات أصلاً' },
        { en: 'Engineers get earlier indications to plan work into scheduled checks', ar: 'يحصل المهندسون على مؤشرات مبكرة لإدراج الأعمال ضمن الفحوص المجدولة' }
      ],
      note: { en: 'Predictions are advisory. Maintenance and airworthiness decisions stay with licensed engineers and the operator’s approved maintenance programme; no safety certification is implied.', ar: 'التنبؤات استشارية، وتبقى قرارات الصيانة وصلاحية الطيران للمهندسين المرخّصين ولبرنامج الصيانة المعتمد لدى المشغّل، ولا يُقصد بذلك أي اعتماد للسلامة.' } },

    { id: 'aviation-04', kind: 'proposed', icon: 'openbook', products: ['flashblade', 'flasharray', 'airi', 'portworx'],
      title: { en: 'Intelligent MRO & Engineering', ar: 'الصيانة والإصلاح والعمرة الذكية والهندسة' },
      summary: { en: 'Responsive engineering data access and AI workflow support.', ar: 'وصول سريع الاستجابة إلى البيانات الهندسية ودعم لمسارات عمل الذكاء الاصطناعي.' },
      challenge: { en: 'Manage manuals, inspection imagery and maintenance workflows. Engineers work from revised manuals, task cards, inspection photos and borescope video, work orders and parts records, and need the right revision and evidence for each task, kept for audits.', ar: 'إدارة الأدلة وصور الفحص ومسارات عمل الصيانة. فالمهندسون يعملون انطلاقاً من أدلة مُراجَعة وبطاقات مهام وصور فحص ومقاطع فحص بالمنظار وأوامر عمل وسجلات قطع الغيار، ويحتاجون إلى النسخة الصحيحة والأدلة المناسبة لكل مهمة، محفوظة لأغراض التدقيق.' },
      requirements: [
        { en: 'Document and image storage', ar: 'تخزين للمستندات والصور' },
        { en: 'Database performance', ar: 'أداء قواعد البيانات' },
        { en: 'Governed AI data pipelines', ar: 'مسارات بيانات محوكمة للذكاء الاصطناعي' },
        { en: 'Long retention and fast retrieval of maintenance records for audits', ar: 'احتفاظ طويل بسجلات الصيانة واسترجاع سريع لها لأغراض التدقيق' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'Keeps manuals, inspection images and video in a scale-out file and object repository; the FlashBlade model is chosen by sizing.', ar: 'يحتفظ بالأدلة وصور الفحص والفيديو في مستودع للملفات والكائنات قابل للتوسع أفقياً، ويُحدَّد طراز FlashBlade وفق دراسة التحجيم.' } },
        { p: 'flasharray', how: { en: 'Runs the MRO work order, parts and tooling databases; the FlashArray model is chosen by sizing.', ar: 'يشغّل قواعد بيانات أوامر العمل وقطع الغيار والأدوات في نظام الصيانة، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure for the operator’s retrieval and assistant workloads; the configuration is selected for the project.', ar: 'بنية متكاملة للذكاء الاصطناعي لأحمال الاسترجاع والمساعدة الذكية لدى المشغّل، ويُحدَّد تكوينها وفق المشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent data services for containerised MRO and AI pipeline components on Kubernetes.', ar: 'يوفر خدمات بيانات دائمة لمكونات الصيانة ومسارات الذكاء الاصطناعي المعبأة في حاويات على Kubernetes.' } }
      ],
      extensions: [
        { p: 'data-stream', how: { en: 'Prepare approved maintenance manuals and records for search and AI.', ar: 'تجهيز أدلة الصيانة وسجلاتها المعتمدة للبحث والذكاء الاصطناعي.' } }
      ],
      value: [
        { en: 'Engineers find the right revision and evidence for a task faster', ar: 'يجد المهندسون النسخة الصحيحة والأدلة المناسبة للمهمة بشكل أسرع' },
        { en: 'AI assistants draw only on approved, governed records', ar: 'تعتمد أدوات المساعدة الذكية على السجلات المعتمدة والمحوكمة فقط' }
      ],
      note: { en: 'AI output is advisory: release-to-service decisions stay with licensed engineers and the operator’s approved systems.', ar: 'مخرجات الذكاء الاصطناعي استشارية، وتبقى قرارات إعادة الطائرة إلى الخدمة للمهندسين المرخّصين وللأنظمة المعتمدة لدى المشغّل.' } },

    { id: 'aviation-05', kind: 'proposed', icon: 'user', products: ['flasharray-x', 'flasharray-xl', 'activecluster', 'portworx'],
      title: { en: 'Airline Digital Services & Reservation Systems', ar: 'الخدمات الرقمية وأنظمة الحجز لشركات الطيران' },
      summary: { en: 'Infrastructure designed for transactional performance and availability.', ar: 'بنية مصممة لأداء المعاملات وإتاحتها.' },
      challenge: { en: 'Handle high-volume booking, check-in and ticketing. Apps, websites and notifications have to scale with demand, especially when a disruption sends every passenger to their phone at once, while new services are built as containerised microservices that still hold bookings, profiles and messages.', ar: 'التعامل مع أحجام كبيرة من الحجز وإنهاء الإجراءات وإصدار التذاكر. إذ يجب أن تتوسع التطبيقات والمواقع والإشعارات مع الطلب، خاصة عندما يدفع أي اضطراب جميع المسافرين إلى هواتفهم في اللحظة نفسها، بينما تُبنى الخدمات الجديدة كخدمات مصغّرة في حاويات تظل تحتفظ بالحجوزات والملفات الشخصية والرسائل.' },
      requirements: [
        { en: 'Low-latency databases', ar: 'قواعد بيانات منخفضة زمن الاستجابة' },
        { en: 'Availability and application scaling', ar: 'الإتاحة وتوسيع التطبيقات' },
        { en: 'Persistent storage, backup and recovery for containerised services', ar: 'تخزين دائم ونسخ احتياطي وتعافٍ للخدمات المعبأة في حاويات' },
        { en: 'Headroom for seasonal and disruption peaks', ar: 'سعة احتياطية لذروات المواسم والاضطرابات' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs booking, check-in and loyalty databases on performance-oriented all-flash block storage.', ar: 'يشغّل قواعد بيانات الحجز وإنهاء الإجراءات وبرامج الولاء على تخزين كتل بالفلاش بالكامل موجّه للأداء.' } },
        { p: 'flasharray-xl', how: { en: 'Consolidates the largest reservation and ticketing databases where sizing calls for it.', ar: 'يدمج أكبر قواعد بيانات الحجز والتذاكر حين تتطلب دراسة التحجيم ذلك.' } },
        { p: 'activecluster', how: { en: 'Replicates the transactional volumes synchronously between two FlashArray sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'ينسخ وحدات التخزين التشغيلية بشكل متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة كاملة.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and disaster recovery for passenger apps and services on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث لتطبيقات المسافرين وخدماتهم على Kubernetes.' } }
      ],
      value: [
        { en: 'Booking and check-in services respond predictably at peak demand', ar: 'تستجيب خدمات الحجز وإنهاء الإجراءات بشكل ثابت في ذروة الطلب' },
        { en: 'Containerised services recover with their data, not only their code', ar: 'تتعافى الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'aviation-06', kind: 'proposed', icon: 'video', products: ['flashblade-s', 'flashblade-e', 'ai-infra'],
      title: { en: 'Airport Video Analytics & Security', ar: 'تحليلات الفيديو والأمن في المطارات' },
      summary: { en: 'Scalable video repositories and analytical data access.', ar: 'مستودعات فيديو قابلة للتوسع ووصول تحليلي إلى البيانات.' },
      challenge: { en: 'Store continuous video and support authorised analytics. Cameras across terminals, aprons and the perimeter record around the clock; footage is kept for periods set by the airport’s policy and regulators, and analysed only by authorised security teams.', ar: 'تخزين الفيديو المستمر ودعم التحليلات المصرّح بها. إذ تسجّل الكاميرات في المباني والساحات والمحيط الخارجي على مدار الساعة، وتُحفظ اللقطات للمدد التي تحددها سياسة المطار والجهات التنظيمية، ولا تحللها إلا فرق الأمن المخوّلة.' },
      requirements: [
        { en: 'Sustained ingestion', ar: 'استيعاب متواصل للبيانات' },
        { en: 'Retention capacity', ar: 'سعة للاحتفاظ' },
        { en: 'GPU access', ar: 'وصول إلى وحدات معالجة الرسوميات (GPU)' },
        { en: 'Access controls and an audit trail of who uses the footage', ar: 'ضوابط للصلاحيات وسجل تدقيق لمن يستخدم اللقطات' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Takes in the camera streams and keeps recent footage on performance-oriented storage for authorised analytics.', ar: 'يستوعب تدفقات الكاميرات ويحتفظ باللقطات الحديثة على تخزين موجّه للأداء للتحليلات المصرّح بها.' } },
        { p: 'flashblade-e', how: { en: 'Keeps retained footage on capacity-oriented storage for the periods the policy sets.', ar: 'يحتفظ باللقطات المحفوظة على تخزين موجّه للسعة للمدد التي تحددها السياسة.' } },
        { p: 'ai-infra', how: { en: 'GPU compute supplied by the airport or its partners, not by Everpure, runs the authorised video analytics.', ar: 'حوسبة GPU يوفرها المطار أو شركاؤه، وليس Everpure، تشغّل تحليلات الفيديو المصرّح بها.' } }
      ],
      value: [
        { en: 'Video repositories grow with the camera estate without re-architecting', ar: 'تنمو مستودعات الفيديو مع شبكة الكاميرات دون إعادة تصميم' },
        { en: 'Authorised analysts reach retained footage without waiting for restores', ar: 'يصل المحللون المخوّلون إلى اللقطات المحفوظة دون انتظار عمليات الاستعادة' }
      ],
      note: { en: 'The video management and analytics software, and every use of footage, belong to the airport’s security function under its legal authority and privacy rules.', ar: 'برمجيات إدارة الفيديو وتحليله، وكل استخدام للقطات، من مسؤولية جهاز الأمن في المطار وفق صلاحياته القانونية وقواعد الخصوصية.' } },

    { id: 'aviation-07', kind: 'proposed', icon: 'hub', products: ['flasharray', 'flashblade', 'portworx'],
      title: { en: 'Intelligent Transportation & Logistics', ar: 'النقل والخدمات اللوجستية الذكية' },
      summary: { en: 'Scalable fleet and logistics data infrastructure.', ar: 'بنية بيانات قابلة للتوسع للأساطيل والخدمات اللوجستية.' },
      challenge: { en: 'Process fleet telemetry, cargo and rail data. Bags and shipments are scanned at every handover, buses and trains report their position continually, and rail, metro and cargo operators run dispatch, tracking and fare systems that many now deploy as containers.', ar: 'معالجة بيانات القياس للأساطيل وبيانات الشحن والسكك الحديدية. إذ تُمسح الأمتعة والشحنات عند كل عملية تسليم، وتُبلغ الحافلات والقطارات عن مواقعها باستمرار، ويشغّل مشغلو السكك الحديدية والمترو والشحن أنظمة للتوجيه والتتبع والأجرة يُنشر كثير منها اليوم في حاويات.' },
      requirements: [
        { en: 'Operational databases', ar: 'قواعد بيانات تشغيلية' },
        { en: 'Historical telemetry', ar: 'بيانات قياس تاريخية' },
        { en: 'Cloud-native applications', ar: 'تطبيقات سحابية أصلية' },
        { en: 'Protected recovery points for fare, cargo and tracking records', ar: 'نقاط استعادة محمية لسجلات الأجرة والشحن والتتبع' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Runs the tracking, dispatch and fare databases; the FlashArray model is chosen by sizing.', ar: 'يشغّل قواعد بيانات التتبع والتوجيه والأجرة، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'Keeps historical fleet telemetry and event history for analysis on scale-out file and object storage; the model is chosen by sizing.', ar: 'يحتفظ ببيانات القياس التاريخية للأساطيل وسجل الأحداث للتحليل على تخزين للملفات والكائنات قابل للتوسع أفقياً، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and disaster recovery for the operator’s cloud-native services on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث للخدمات السحابية الأصلية لدى المشغّل على Kubernetes.' } },
        { p: 'safemode', add: true, how: { en: 'Protected snapshots of the fare, cargo and tracking databases on FlashArray, as one recovery layer alongside independent backups. Proposed because these records are a likely ransomware target and the baseline mapping has no protection layer for them.', ar: 'لقطات محمية لقواعد بيانات الأجرة والشحن والتتبع على FlashArray، كطبقة تعافٍ إضافية إلى جانب النسخ الاحتياطي المستقل. مقترحة لأن هذه السجلات هدف محتمل لبرامج الفدية، ولا تتضمن المواءمة الأساسية طبقة حماية لها.' } }
      ],
      value: [
        { en: 'Riders, shippers and dispatchers work from current tracking data', ar: 'يعمل الركاب والشاحنون ومسؤولو التوجيه على بيانات تتبع محدّثة' },
        { en: 'One telemetry history for operations, planning and partners', ar: 'سجل قياس واحد للعمليات والتخطيط والشركاء' }
      ] },

    { id: 'aviation-08', kind: 'proposed', icon: 'shield', products: ['safemode', 'activecluster', 'activedr', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Aviation Cyber Resilience & Business Continuity', ar: 'المرونة السيبرانية واستمرارية الأعمال في الطيران' },
      summary: { en: 'Infrastructure designed to improve operational recoverability.', ar: 'بنية مصممة لتحسين القدرة على التعافي التشغيلي.' },
      challenge: { en: 'Recover critical transport applications and data. If ransomware or a site failure reaches operational systems, flights and services stop, and the organisation has to restore from copies it can trust, in an order its continuity plan has tested.', ar: 'استعادة تطبيقات النقل الحيوية وبياناتها. فإذا وصلت برامج الفدية أو تعطل موقع إلى الأنظمة التشغيلية توقفت الرحلات والخدمات، ويتعين على المؤسسة الاستعادة من نسخ يمكنها الوثوق بها، وبالترتيب الذي اختبرته خطة الاستمرارية.' },
      requirements: [
        { en: 'Protected snapshots', ar: 'لقطات محمية' },
        { en: 'Replicated storage', ar: 'تخزين منسوخ بين المواقع' },
        { en: 'Validated service recovery', ar: 'تعافٍ مُتحقَّق منه للخدمات' },
        { en: 'Consistent protection policies and rehearsed recovery runbooks', ar: 'سياسات حماية موحدة وأدلة تعافٍ تُجرى عليها التمارين' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Protected snapshots of critical data sets, subject to platform and configuration; not a substitute for independent backups.', ar: 'لقطات محمية لمجموعات البيانات الحيوية وفق المنصة والتكوين، ولا تغني عن النسخ الاحتياطي المستقل.' } },
        { p: 'activecluster', how: { en: 'Synchronous replication between two FlashArray sites for storage-layer availability of the most critical systems.', ar: 'نسخ متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين للأنظمة الأكثر حيوية.' } },
        { p: 'activedr', how: { en: 'Continuous asynchronous replication to a remote site for recovery; recovery points and times depend on the deployment.', ar: 'نسخ غير متزامن مستمر إلى موقع بعيد للتعافي، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
        { p: 'portworx-backup', how: { en: 'Kubernetes-aware backup and restore of containerised transport services with their data.', ar: 'نسخ احتياطي واستعادة للخدمات المعبأة في حاويات مع بياناتها بما يراعي بنية Kubernetes.' } },
        { p: 'portworx-dr', how: { en: 'Configured recovery of Kubernetes applications across clusters, subject to mode, licensing and prerequisites.', ar: 'تعافٍ مُهيّأ لتطبيقات Kubernetes عبر المجموعات، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Eligible VMware/FlashArray cyber recovery.', ar: 'تعافٍ سيبراني لبيئات VMware وFlashArray المؤهلة.' } }
      ],
      value: [
        { en: 'Recovery starts from protected copies rather than from whatever survived', ar: 'يبدأ التعافي من نسخ محمية لا مما تبقى سليماً بالمصادفة' },
        { en: 'Recovery plans that are tested across sites and platforms', ar: 'خطط تعافٍ مُختبرة عبر المواقع والمنصات' }
      ],
      note: { en: 'Recovery objectives depend on the design, and recovery also needs compute, network, application orchestration and validation by the operator.', ar: 'تعتمد أهداف التعافي على التصميم، ويحتاج التعافي أيضاً إلى الحوسبة والشبكة وتنسيق التطبيقات والتحقق من قبل المشغّل.' } }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (CM scenario for aviation-04)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). The shape is a maintenance data loop:
     records come in at the top, are stored in the Everpure data layer in the middle, and return as
     advisory output to the licensed engineer at the bottom, who closes the loop. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'aviation-04',
    title: { en: 'AI-assisted aircraft maintenance workflow', ar: 'مسار عمل صيانة الطائرات بمساعدة الذكاء الاصطناعي' },
    scenario: { en: 'A synthetic work order for an engine inspection. Follow the approved records from the hangar into storage, out to the operator’s AI service as context, and back to the licensed engineer who decides.', ar: 'أمر عمل افتراضي لفحص محرك. تابع السجلات المعتمدة من حظيرة الصيانة إلى التخزين، ثم إلى خدمة الذكاء الاصطناعي لدى المشغّل بوصفها سياقاً، وعودتها إلى المهندس المرخّص صاحب القرار.' },
    zones: [
      { label: { en: 'Hangar and records', ar: 'حظيرة الصيانة والسجلات' }, tone: 'site', x: 10, y: 22, w: 330, h: 152 },
      { label: { en: 'Operator’s MRO systems', ar: 'أنظمة الصيانة لدى المشغّل' }, tone: 'plain', x: 470, y: 22, w: 340, h: 152 },
      { label: { en: 'Everpure data layer', ar: 'طبقة بيانات Everpure' }, tone: 'data', x: 270, y: 212, w: 720, h: 128 },
      { label: { en: 'Licensed engineer', ar: 'المهندس المرخّص' }, tone: 'human', x: 10, y: 385, w: 330, h: 155 },
      { label: { en: 'AI on supported compute', ar: 'ذكاء اصطناعي على حوسبة مدعومة' }, tone: 'edge', x: 360, y: 385, w: 450, h: 155 }
    ],
    nodes: [
      { id: 'input', kind: 'source', icon: 'doc', x: 170, y: 105,
        name: { en: 'Maintenance data', ar: 'بيانات الصيانة' }, sub: { en: 'Manuals and inspections', ar: 'الأدلة والفحوص' },
        role: { en: 'Manuals, inspections and work orders: approved documentation, inspection photos and task cards from the hangar and line stations.', ar: 'الأدلة والفحوص وأوامر العمل: الوثائق المعتمدة وصور الفحص وبطاقات المهام من حظيرة الصيانة ومحطات الخط.' },
        holds: { en: 'Synthetic examples only', ar: 'أمثلة افتراضية فقط' } },
      { id: 'ingest', kind: 'app', icon: 'list', x: 640, y: 105,
        name: { en: 'MRO application', ar: 'تطبيق الصيانة' }, sub: { en: 'Operator’s system', ar: 'نظام المشغّل' },
        role: { en: 'Ingest approved records: the operator’s MRO application accepts only approved records and links each work order to its manuals and inspection evidence.', ar: 'استيعاب السجلات المعتمدة: لا يقبل تطبيق الصيانة لدى المشغّل إلا السجلات المعتمدة، ويربط كل أمر عمل بأدلته وأدلة الفحص الخاصة به.' },
        holds: { en: 'Work order and its references', ar: 'أمر العمل ومراجعه' } },
      { id: 'array', kind: 'everpure', icon: 'stack', x: 440, y: 275, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Work orders and parts', ar: 'أوامر العمل وقطع الغيار' },
        role: { en: 'Work order and parts database: block storage for the transactional MRO records. The FlashArray model is chosen by sizing.', ar: 'قاعدة بيانات أوامر العمل وقطع الغيار: تخزين كتل لسجلات الصيانة التشغيلية، ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' },
        holds: { en: 'Work orders, parts and tooling records', ar: 'أوامر العمل وسجلات قطع الغيار والأدوات' } },
      { id: 'blade', kind: 'everpure', icon: 'layers', x: 830, y: 275, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Documents and imagery', ar: 'المستندات والصور' },
        role: { en: 'Document and imagery repository: scale-out file and object storage for manuals, inspection photos and borescope video. The FlashBlade model is chosen by sizing.', ar: 'مستودع المستندات والصور: تخزين للملفات والكائنات قابل للتوسع أفقياً للأدلة وصور الفحص ومقاطع الفحص بالمنظار، ويُحدَّد طراز FlashBlade وفق دراسة التحجيم.' },
        holds: { en: 'Manual revisions, images and video', ar: 'نسخ الأدلة والصور والفيديو' } },
      { id: 'ai', kind: 'compute', icon: 'aispark', x: 640, y: 460,
        name: { en: 'AI service', ar: 'خدمة الذكاء الاصطناعي' }, sub: { en: 'Not Everpure', ar: 'ليست من Everpure' },
        role: { en: 'External retrieval and AI application on supported compute, owned by the operator or its partner. It reads only authorised records.', ar: 'تطبيق خارجي للاسترجاع والذكاء الاصطناعي يعمل على حوسبة مدعومة، يملكه المشغّل أو شريكه، ولا يقرأ إلا السجلات المصرّح بها.' },
        holds: { en: 'Retrieved context and its references', ar: 'السياق المسترجع ومراجعه' } },
      { id: 'human', kind: 'human', icon: 'user', x: 170, y: 460,
        name: { en: 'Maintenance engineer', ar: 'مهندس الصيانة' }, sub: { en: 'Licensed, decides', ar: 'مرخّص وصاحب القرار' },
        role: { en: 'Reviews evidence and approves actions: the licensed engineer checks the advisory output against approved data and decides the next step.', ar: 'يراجع الأدلة ويعتمد الإجراءات: يتحقق المهندس المرخّص من المخرجات الاستشارية مقابل البيانات المعتمدة ويقرر الخطوة التالية.' },
        holds: { en: 'Sees the output with its sources', ar: 'يطّلع على المخرجات مع مصادرها' } }
    ],
    edges: [
      { id: 'e1', from: 'input', to: 'ingest', label: { en: 'Approved data', ar: 'بيانات معتمدة' } },
      { id: 'e2', from: 'ingest', to: 'blade', label: { en: 'Documents and images', ar: 'مستندات وصور' } },
      { id: 'e3', from: 'ingest', to: 'array', label: { en: 'Work order records', ar: 'سجلات أوامر العمل' } },
      { id: 'e4', from: 'blade', to: 'ai', label: { en: 'Authorised context', ar: 'سياق مصرّح به' } },
      { id: 'e5', from: 'array', to: 'ai', label: { en: 'Operational context', ar: 'سياق تشغيلي' } },
      { id: 'e6', from: 'ai', to: 'human', label: { en: 'Advisory output', ar: 'مخرجات استشارية' } }
    ],
    steps: [
      { title: { en: 'Collect maintenance context', ar: 'جمع سياق الصيانة' },
        text: { en: 'An illustrative work order is associated with approved manuals and inspection records, and the MRO application takes in only what is approved.', ar: 'يُربط أمر عمل توضيحي بالأدلة وسجلات الفحص المعتمدة، ولا يستوعب تطبيق الصيانة إلا ما هو معتمد.' },
        nodes: ['input', 'ingest'], edges: ['e1'] },
      { title: { en: 'Store the data', ar: 'تخزين البيانات' },
        text: { en: 'Separate transactional records and unstructured engineering content where appropriate: work orders and parts on FlashArray, manuals, images and video on FlashBlade.', ar: 'فصل السجلات التشغيلية عن المحتوى الهندسي غير المهيكل حيث يكون ذلك مناسباً: أوامر العمل وقطع الغيار على FlashArray، والأدلة والصور والفيديو على FlashBlade.' },
        nodes: ['ingest', 'blade', 'array'], edges: ['e2', 'e3'] },
      { title: { en: 'Prepare AI context', ar: 'تجهيز سياق الذكاء الاصطناعي' },
        text: { en: 'The external AI service retrieves authorised records from suitable data infrastructure, combining manual extracts and images with the work order history.', ar: 'تسترجع خدمة الذكاء الاصطناعي الخارجية السجلات المصرّح بها من بنية البيانات المناسبة، فتجمع مقتطفات الأدلة والصور مع تاريخ أوامر العمل.' },
        nodes: ['blade', 'array', 'ai'], edges: ['e4', 'e5'] },
      { title: { en: 'Engineer reviews', ar: 'مراجعة المهندس' },
        text: { en: 'Qualified personnel verify the recommendation and decide the next action. The decision and its evidence go back into the maintenance record, closing the loop.', ar: 'يتحقق الموظفون المؤهلون من التوصية ويقررون الإجراء التالي، ويعود القرار وأدلته إلى سجل الصيانة، فتكتمل الحلقة.' },
        nodes: ['ai', 'human'], edges: ['e6'] }
    ],
    limitations: { en: 'AI output is advisory. Approved maintenance documentation, approved tools and qualified, licensed personnel govern actual maintenance and release-to-service decisions. The diagram does not show the operator’s quality system, model validation or access controls, and it implies no safety certification. Sizing and integration need review for each deployment.', ar: 'مخرجات الذكاء الاصطناعي استشارية. وتحكم وثائق الصيانة المعتمدة والأدوات المعتمدة والموظفون المؤهلون والمرخّصون قرارات الصيانة الفعلية وإعادة الطائرة إلى الخدمة. ولا يعرض المخطط نظام الجودة لدى المشغّل أو التحقق من النماذج أو ضوابط الصلاحيات، ولا يُقصد به أي اعتماد للسلامة. ويتطلب التحجيم والتكامل مراجعة لكل عملية نشر.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (direct first) */
  const STORIES = [
    { id: 'csx', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'CSX', ar: 'CSX' },
      title: { en: 'Moving rail infrastructure from VMs to Kubernetes', ar: 'نقل البنية التحتية للسكك الحديدية من الأجهزة الافتراضية إلى Kubernetes' },
      products: ['portworx'],
      productsNote: { en: 'The story names Portworx with Red Hat OpenShift Virtualization. It also says CSX selected Portworx and Everpure, without naming an Everpure storage product.', ar: 'تذكر القصة Portworx مع Red Hat OpenShift Virtualization، وتذكر أيضاً أن CSX اختارت Portworx وEverpure دون تسمية منتج تخزين من Everpure.' },
      challenge: { en: 'One of North America’s most critical rail operators runs Tier 0 systems such as Positive Train Control (PTC) and rail dispatch. When shifts in the virtualisation landscape threatened to lock it into a single vendor, it needed resilient, performant storage to run VMs on Kubernetes across a hybrid environment.', ar: 'تشغّل CSX، إحدى أهم شركات تشغيل السكك الحديدية في أمريكا الشمالية، أنظمة من الفئة الصفرية مثل التحكم الإيجابي في القطارات (PTC) وتوجيه حركة القطارات. وعندما هددت تحولات سوق الافتراضية بحصرها في مورّد واحد، احتاجت إلى تخزين مرن وعالي الأداء لتشغيل الأجهزة الافتراضية على Kubernetes عبر بيئة هجينة.' },
      solution: { en: 'With Red Hat and Portworx, CSX built a platform for running VMs on Kubernetes with OpenShift Virtualization across on-premises and cloud environments, after a proof of concept that benchmarked several storage options.', ar: 'بالشراكة مع Red Hat وPortworx، بنت CSX منصة لتشغيل الأجهزة الافتراضية على Kubernetes باستخدام OpenShift Virtualization عبر البيئات المحلية والسحابية، بعد إثبات مفهوم قارن بين عدة خيارات للتخزين.' },
      results: [
        { en: 'Selected Portworx and Everpure after tests proved it outperformed ODF, local disk, and NetApp in speed benchmarks', ar: 'اختارت Portworx وEverpure بعد أن أثبتت الاختبارات تفوقها على ODF والأقراص المحلية وNetApp في اختبارات السرعة', src: 'px-csx' },
        { en: 'Established the resilience and performance bar needed to eventually bring Tier 0 workloads (Positive Train Control and rail dispatch) onto Kubernetes', ar: 'وضعت معيار المرونة والأداء اللازم لنقل أحمال الفئة الصفرية (التحكم الإيجابي في القطارات وتوجيه حركة القطارات) إلى Kubernetes مستقبلاً', src: 'px-csx' },
        { en: 'Kept operations lean with a small team leveraging existing OpenShift expertise, with no costly retraining required', ar: 'حافظت على عمليات رشيقة بفريق صغير يستفيد من خبرته القائمة في OpenShift، دون الحاجة إلى إعادة تدريب مكلفة', src: 'px-csx' },
        { en: 'Positioned 400+ cloud-native applications, from safety systems to ShipCSX, for future persistent volume adoption across multi-region deployments', ar: 'هيّأت أكثر من 400 تطبيق سحابي أصلي، من أنظمة السلامة إلى ShipCSX، لاعتماد وحدات التخزين الدائمة مستقبلاً عبر عمليات نشر متعددة المناطق', src: 'px-csx' }
      ],
      relevance: { en: 'A rail operator moving safety-critical transport systems onto Kubernetes with Portworx: the pattern of the transportation, logistics and cyber resilience use cases here.', ar: 'مشغّل سكك حديدية ينقل أنظمة نقل حساسة للسلامة إلى Kubernetes مع Portworx، وهو نمط حالات النقل والخدمات اللوجستية والمرونة السيبرانية هنا.' },
      src: ['px-csx'] },

    { id: 'ardot', kind: 'documented', scope: 'direct', date: null, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Arkansas Department of Transportation (ARDOT)', ar: 'وزارة النقل في ولاية أركنساس (ARDOT)' },
      title: { en: 'Reliable infrastructure for 24/7 traffic management and emergency response', ar: 'بنية تحتية موثوقة لإدارة حركة المرور والاستجابة للطوارئ على مدار الساعة' },
      products: ['evergreen-one', 'flasharray-c', 'flasharray-x', 'flashblade-e', 'flashblade-s', 'safemode'],
      productsNote: { en: 'Listed on the story as Evergreen//One, FlashArray//C, FlashArray//X, FlashBlade//E and FlashBlade//S; the text also describes FlashArray with SafeMode Snapshots.', ar: 'مدرجة في القصة: Evergreen//One وFlashArray//C وFlashArray//X وFlashBlade//E وFlashBlade//S؛ ويذكر النص أيضاً FlashArray مع لقطات SafeMode.' },
      challenge: { en: 'Critical traffic management systems run 24/7. Legacy disaster recovery was slow, costly and complicated, growing cyber threats demanded immutable backups, and IT costs were hard to forecast.', ar: 'تعمل أنظمة إدارة حركة المرور الحيوية على مدار الساعة. وكان التعافي من الكوارث القديم بطيئاً ومكلفاً ومعقداً، وتطلبت التهديدات السيبرانية المتزايدة نسخاً احتياطية غير قابلة للتغيير، وكان التنبؤ بتكاليف تقنية المعلومات صعباً.' },
      solution: { en: 'Evergreen//One for storage as a service and disaster recovery as a service, with FlashArray and SafeMode Snapshots, and FlashBlade//S for backups and analytics, including road sensor and drone imagery data.', ar: 'Evergreen//One للتخزين كخدمة وللتعافي من الكوارث كخدمة، مع FlashArray ولقطات SafeMode، وFlashBlade//S للنسخ الاحتياطية والتحليلات، بما في ذلك بيانات حساسات الطرق وصور الطائرات المسيّرة.' },
      results: [
        { en: 'Zero support tickets opened since Everpure deployment', ar: 'صفر طلبات دعم منذ نشر Everpure', src: 'ep-ardot' },
        { en: 'Disaster recovery time under four hours for critical systems', ar: 'زمن تعافٍ من الكوارث أقل من أربع ساعات للأنظمة الحيوية', src: 'ep-ardot' },
        { en: 'Millions of dollars saved by eliminating need for second data center', ar: 'توفير ملايين الدولارات بالاستغناء عن مركز بيانات ثانٍ', src: 'ep-ardot' },
        { en: 'All maintenance and upgrades are nondisruptive, performed during business hours', ar: 'جميع أعمال الصيانة والترقيات تتم دون انقطاع وخلال ساعات العمل', src: 'ep-ardot' }
      ],
      relevance: { en: 'A state transportation department running around-the-clock operational systems, sensor and imagery data, and protected recovery: the pattern of the operational systems and cyber resilience use cases here.', ar: 'وزارة نقل تشغّل أنظمة تشغيلية على مدار الساعة وبيانات حساسات وصور وتعافياً من نسخ محمية، وهو نمط حالات الأنظمة التشغيلية والمرونة السيبرانية هنا.' },
      src: ['ep-ardot'] },

    { id: 'via', kind: 'documented', scope: 'direct', date: null, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'VIA Metropolitan Transit', ar: 'VIA Metropolitan Transit' },
      title: { en: 'Reliable mass transit data for riders across every channel', ar: 'بيانات موثوقة للنقل العام تصل إلى الركاب عبر كل القنوات' },
      products: ['flasharray', 'evergreen'],
      productsNote: { en: 'Named on the story as Everpure FlashArray and the Evergreen Storage subscription model; no model is named.', ar: 'تذكر القصة Everpure FlashArray ونموذج الاشتراك Evergreen Storage، دون تسمية طراز محدد.' },
      challenge: { en: 'Smart transit services in San Antonio depend on fast, accurate schedule and location data for riders, and on internal systems that must keep running through upgrades.', ar: 'تعتمد خدمات النقل الذكي في سان أنطونيو على بيانات جداول ومواقع سريعة ودقيقة للركاب، وعلى أنظمة داخلية يجب أن تستمر في العمل أثناء الترقيات.' },
      solution: { en: 'Critical systems run on FlashArray, delivering schedules and GPS locations to riders across channels and supporting VDI, payroll and other internal systems, with storage upgrades under the Evergreen Storage subscription model.', ar: 'تعمل الأنظمة الحيوية على FlashArray، فتوصل الجداول ومواقع GPS إلى الركاب عبر القنوات، وتدعم البيئات الافتراضية لأجهزة المستخدمين والرواتب وأنظمة داخلية أخرى، مع ترقيات التخزين ضمن نموذج الاشتراك Evergreen Storage.' },
      results: [
        { en: 'Runs critical systems on Everpure FlashArray, supporting nearly 100,000 rides each day by delivering schedules and GPS locations to riders across channels', ar: 'يشغّل الأنظمة الحيوية على Everpure FlashArray، داعماً قرابة 100,000 رحلة يومياً بإيصال الجداول ومواقع GPS إلى الركاب عبر القنوات', src: 'ep-via' },
        { en: 'Collects millions of data points every day from hundreds of buses and vans', ar: 'يجمع ملايين نقاط البيانات يومياً من مئات الحافلات والمركبات', src: 'ep-via' },
        { en: 'Captures GPS data every six seconds, up from data refreshing every few minutes', ar: 'يلتقط بيانات GPS كل ست ثوانٍ، بعد أن كان تحديث البيانات يتم كل بضع دقائق', src: 'ep-via' },
        { en: 'Completed non-disruptive storage upgrade with minimal time and resources with the Evergreen Storage subscription model', ar: 'أنجز ترقية للتخزين دون انقطاع وبأقل وقت وموارد ضمن نموذج الاشتراك Evergreen Storage', src: 'ep-via' }
      ],
      relevance: { en: 'A public transport operator serving live vehicle data to riders on every channel: the pattern of the transportation and digital services use cases here.', ar: 'مشغّل نقل عام يقدّم بيانات المركبات اللحظية للركاب عبر كل القنوات، وهو نمط حالات النقل والخدمات الرقمية هنا.' },
      src: ['ep-via'] },

    { id: 'despegar', kind: 'documented', scope: 'adjacent', date: null, region: { en: 'Latin America', ar: 'أمريكا اللاتينية' },
      customer: { en: 'Despegar.com', ar: 'Despegar.com' },
      title: { en: 'Faster releases and lower latency for an online travel platform', ar: 'إصدارات أسرع وزمن استجابة أقل لمنصة سفر إلكترونية' },
      products: [],
      productsNote: { en: 'The story refers to “integrated Everpure arrays” with a KVM OpenStack platform, supporting Oracle, MySQL and Cassandra databases; it does not name a product.', ar: 'تشير القصة إلى “مصفوفات Everpure المتكاملة” مع منصة KVM OpenStack، لدعم قواعد بيانات Oracle وMySQL وCassandra؛ ولا تذكر اسم منتج.' },
      challenge: { en: 'Latin America’s leading travel website, where customers book airline tickets, hotels and more, had to add features continually. An aging infrastructure limited new applications, and rising storage latency threatened the responsiveness of the website.', ar: 'كان على موقع السفر الرائد في أمريكا اللاتينية، حيث يحجز العملاء تذاكر الطيران والفنادق وغيرها، أن يضيف ميزات باستمرار. وكانت البنية القديمة تحدّ من التطبيقات الجديدة، وهدد ارتفاع زمن استجابة التخزين سرعة استجابة الموقع.' },
      solution: { en: 'A new KVM OpenStack-based infrastructure with integrated Everpure arrays, supporting the company’s Oracle, MySQL and Cassandra databases.', ar: 'بنية تحتية جديدة قائمة على KVM OpenStack مع مصفوفات Everpure متكاملة، تدعم قواعد بيانات Oracle وMySQL وCassandra لدى الشركة.' },
      results: [
        { en: 'A new KVM OpenStack-based IT infrastructure has enabled updates and new application deployments from 3-5 a week to 2,000', ar: 'أتاحت بنية تقنية جديدة قائمة على KVM OpenStack رفع التحديثات ونشر التطبيقات الجديدة من 3 إلى 5 أسبوعياً إلى 2,000', src: 'ep-despegar' },
        { en: 'Latencies have been slashed from 50 ms to less than 1 ms', ar: 'انخفض زمن الاستجابة من 50 جزءاً من الألف من الثانية إلى أقل من جزء واحد', src: 'ep-despegar' },
        { en: 'Data-reduction features have streamlined data center space allocated to storage by 45%', ar: 'قلّصت ميزات تقليل البيانات مساحة مركز البيانات المخصصة للتخزين بنسبة 45%', src: 'ep-despegar' }
      ],
      relevance: { en: 'Adjacent reference from online travel, not an airline or airport deployment: a platform selling airline tickets whose customer-facing services must stay fast while features change, the pattern of airline digital services here.', ar: 'مرجع من مجال قريب هو السفر الإلكتروني، وليس تطبيقاً لدى شركة طيران أو مطار: منصة تبيع تذاكر الطيران يجب أن تبقى خدماتها للعملاء سريعة مع تغيّر الميزات، وهو نمط الخدمات الرقمية لشركات الطيران هنا.' },
      src: ['ep-despegar'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting the CM horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Every bag tracked at every handover', ar: 'تتبع كل حقيبة عند كل عملية تسليم' },
      text: { en: 'IATA Resolution 753 asks airlines to track baggage at four points, acceptance, load, transfer and arrival, and to share that data.', ar: 'يطلب قرار إياتا رقم 753 من شركات الطيران تتبع الأمتعة في أربع نقاط، هي القبول والتحميل والتحويل والوصول، ومشاركة هذه البيانات.' },
      data: { en: 'More tracking events, written as they happen and shared between airlines and airports.', ar: 'مزيد من أحداث التتبع تُكتب لحظة وقوعها وتُشارك بين شركات الطيران والمطارات.' }, src: ['iata-baggage-tracking'] },
    { h: 'near', kind: 'indicative', title: { en: 'Operational and maintenance systems on resilient foundations', ar: 'أنظمة التشغيل والصيانة على أسس مرنة' },
      text: { en: 'Airports and operators review the availability design of the AODB, baggage and MRO systems as they modernise them.', ar: 'تراجع المطارات والمشغلون تصميم الإتاحة لقاعدة البيانات التشغيلية وأنظمة الأمتعة والصيانة أثناء تحديثها.' },
      data: { en: 'Replicated, protected databases with upgrades planned around live operations.', ar: 'قواعد بيانات منسوخة ومحمية مع ترقيات مخططة حول العمليات القائمة.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Digital twins of the airport', ar: 'توائم رقمية للمطار' },
      text: { en: 'Planners simulate stands, queues and equipment maintenance on a live model of the airport before changing the real one.', ar: 'يحاكي المخططون المواقف والطوابير وصيانة المعدات على نموذج حي للمطار قبل تغيير الواقع.' },
      data: { en: 'Streaming sensor data and long histories, shared by many teams under access controls.', ar: 'بيانات حساسات متدفقة وتواريخ طويلة تتشاركها فرق كثيرة ضمن ضوابط الصلاحيات.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Governed AI in maintenance', ar: 'ذكاء اصطناعي محوكم في الصيانة' },
      text: { en: 'More engine and component data analysed after every flight, and AI assistants that draw on approved manuals, with licensed engineers deciding.', ar: 'تحليل مزيد من بيانات المحركات والمكونات بعد كل رحلة، وأدوات مساعدة ذكية تعتمد على الأدلة المعتمدة، مع بقاء القرار للمهندسين المرخّصين.' },
      data: { en: 'Sensor history kept for the life of each aircraft, and AI-ready pipelines over approved records.', ar: 'تاريخ حساسات محفوظ طوال عمر كل طائرة، ومسارات بيانات جاهزة للذكاء الاصطناعي تعمل على السجلات المعتمدة.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Connected, multimodal transport networks', ar: 'شبكات نقل متصلة متعددة الوسائط' },
      text: { en: 'Air, rail, road and cargo operators exchange engineering and operational data to plan journeys and assets across the network.', ar: 'يتبادل مشغلو النقل الجوي والسكك الحديدية والطرق والشحن البيانات الهندسية والتشغيلية لتخطيط الرحلات والأصول عبر الشبكة.' },
      data: { en: 'Secure data exchange between operators, with each keeping control of its own data.', ar: 'تبادل آمن للبيانات بين المشغلين، مع احتفاظ كل منهم بالتحكم في بياناته.' } }
  ];

  return {
    id: 'aviation', reviewed: '2026-12-03',
    intro: {
      en: 'Resilient data infrastructure for airports, airlines, aircraft maintenance and transport networks.',
      ar: 'بنية بيانات مرنة للمطارات وشركات الطيران وصيانة الطائرات وشبكات النقل.'
    },
    storiesNote: {
      en: 'No published Everpure implementation at an airline or airport was found. The direct references come from rail, road and public transportation; the online travel story is an adjacent reference.',
      ar: 'لم يُعثر على تطبيق منشور لـ Everpure لدى شركة طيران أو مطار. وتأتي المراجع المباشرة من السكك الحديدية والطرق والنقل العام، أما قصة السفر الإلكتروني فهي مرجع من مجال قريب.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Improve availability of airport and maintenance systems.', ar: 'تحسين إتاحة أنظمة المطارات والصيانة.' },
      mid: { en: 'Scale digital twins and governed maintenance AI.', ar: 'توسيع التوائم الرقمية والذكاء الاصطناعي المحوكم في الصيانة.' },
      long: { en: 'Explore connected engineering and operational data services across transport networks.', ar: 'استكشاف خدمات بيانات هندسية وتشغيلية متصلة عبر شبكات النقل.' }
    },
    outlook: OUTLOOK
  };
});
