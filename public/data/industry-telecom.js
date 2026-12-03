/* =====================================================================
   EVERPURE EXPERIENCE: TELECOMMUNICATIONS

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are third-party and link to their source: the Government of
     Dubai Media Office (du’s first-quarter 2026 results, and a Dubai Chamber release citing
     GSMA). GSMA, ITU and Ericsson pages could not be reached from the authoring environment
     on 3 December 2026, so no figure from them is used directly.
   - Stories are published Everpure and Portworx implementations at telecommunications
     operators (searched 3 December 2026): T-Mobile and KPN (Portworx) and Virgin Media O2
     (FlashArray). Their results are quoted from Everpure’s customer pages, case-study PDF and
     blog.
   - Operators own their network functions, applications, AI models and decisions.
     Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'dmo-du-q1-2026': {
      title: 'du reports Q1 2026 Results delivering a strong start to the year',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2026/april/23-04/du-reports', date: '2026-04-23', checked: '2026-12-03'
    },
    'dmo-dubai-chamber-2023': {
      title: 'Dubai Chamber of Commerce in collaboration with Dubai Chamber of Digital Economy launches six digital business groups (citing GSMA)',
      publisher: { en: 'Government of Dubai Media Office, citing GSMA', ar: 'المكتب الإعلامي لحكومة دبي، نقلاً عن GSMA' },
      url: 'https://www.mediaoffice.ae/en/news/2023/march/01-03/dubai-chamber-of-commerce', date: '2023-03-01', checked: '2026-12-03'
    },
    'ep-t-mobile': {
      title: 'Accelerating Application Development with Portworx at T-Mobile',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/t-mobile.html', date: null, checked: '2026-12-03'
    },
    'ep-kpn': {
      title: 'KPN Transforms Data in the Netherlands',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/kpn.html', date: null, checked: '2026-12-03'
    },
    'ep-kpn-blog': {
      title: 'From Homes to Healthcare: KPN Keeps Digital Services Running (guest post by KPN)',
      publisher: { en: 'Everpure blog', ar: 'مدونة Everpure' },
      url: 'https://blog.everpuredata.com/perspectives/from-homes-to-healthcare-kpn-keeps-digital-services-running/', date: null, checked: '2026-12-03'
    },
    'ep-vmo2': {
      title: 'Virgin Media O2 Aims for Zero Emissions with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/virgin-media.html', date: null, checked: '2026-12-03'
    },
    'ep-vmo2-pdf': {
      title: 'Virgin Media O2 Aims for Zero Emissions (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-virgin-media-o2.pdf', date: '2023-06', checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'uae-5g-speed', viz: 'count', value: 516, approx: true, unit: { en: 'Mbps', ar: 'ميغابت/ث' }, kind: 'context',
      label: { en: 'median 5G download speed in the UAE, one of the fastest in the world, according to GSMA', ar: 'متوسط سرعة التنزيل عبر شبكات 5G في الإمارات، وهي من الأسرع عالمياً بحسب GSMA' },
      src: ['dmo-dubai-chamber-2023'] },
    { id: 'du-mobile', viz: 'count', value: 9.7, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'mobile customers on du’s network in the first quarter of 2026, up 6.1% in a year', ar: 'مشترك في خدمات الهاتف المتحرك على شبكة du في الربع الأول من 2026، بنمو 6.1% خلال عام' },
      src: ['dmo-du-q1-2026'] },
    { id: 'du-capex', viz: 'ring', value: 9.4, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of du’s first-quarter 2026 revenue reinvested as capital spending, focused on mobile network densification, fibre and data centres', ar: 'من إيرادات du في الربع الأول من 2026 أُعيد استثمارها في الإنفاق الرأسمالي، مع التركيز على تكثيف شبكة الهاتف المتحرك والألياف الضوئية ومراكز البيانات' },
      src: ['dmo-du-q1-2026'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'antenna', title: { en: 'Monetising 5G standalone', ar: 'تحقيق العائد من شبكات 5G المستقلة' },
        text: { en: 'Turn 5G investment into new revenue: network slicing, private networks and guaranteed services for enterprises.', ar: 'تحويل الاستثمار في 5G إلى إيرادات جديدة: تقسيم الشبكة إلى شرائح، والشبكات الخاصة، وخدمات مضمونة الأداء للمؤسسات.' } },
      { icon: 'cube', title: { en: 'Cloud-native networks', ar: 'شبكات سحابية أصلية' },
        text: { en: 'Move network functions from dedicated appliances to containers on Kubernetes, so services are released and scaled like software.', ar: 'نقل وظائف الشبكة من الأجهزة المخصصة إلى حاويات على Kubernetes، لتُطلق الخدمات وتتوسع كما تتوسع البرمجيات.' } },
      { icon: 'users', title: { en: 'A better subscriber experience', ar: 'تجربة أفضل للمشتركين' },
        text: { en: 'Know each customer, bill accurately in real time and resolve issues before customers notice them.', ar: 'معرفة كل عميل، والفوترة بدقة في الوقت الفعلي، ومعالجة المشكلات قبل أن يلاحظها العملاء.' } },
      { icon: 'aispark', title: { en: 'AI-assisted network operations', ar: 'عمليات شبكة مدعومة بالذكاء الاصطناعي' },
        text: { en: 'Use telemetry and AI to predict faults and plan capacity, with engineers in control of every change.', ar: 'استخدام بيانات القياس عن بعد والذكاء الاصطناعي للتنبؤ بالأعطال وتخطيط السعة، مع بقاء كل تغيير بيد المهندسين.' } },
      { icon: 'globe', title: { en: 'Sovereign cloud and enterprise services', ar: 'السحابة السيادية وخدمات المؤسسات' },
        text: { en: 'Grow beyond connectivity with cloud, data centre and edge services that keep customer data in the country.', ar: 'النمو بما يتجاوز الاتصال عبر خدمات السحابة ومراكز البيانات والحوسبة الطرفية التي تُبقي بيانات العملاء داخل الدولة.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Five-nines availability', ar: 'إتاحة بمستوى خمس تسعات' },
        text: { en: 'Calls, data sessions and emergency services run every second of the year. Maintenance and upgrades cannot interrupt them.', ar: 'تعمل المكالمات وجلسات البيانات وخدمات الطوارئ كل ثانية من العام، ولا يجوز أن تقطعها الصيانة أو الترقيات.' } },
      { icon: 'cube', title: { en: 'Stateful data on Kubernetes', ar: 'بيانات ذات حالة على Kubernetes' },
        text: { en: 'Containerised network functions still keep subscriber and session state. Their data has to move, recover and replicate with them.', ar: 'تحتفظ وظائف الشبكة المعبأة في حاويات ببيانات المشتركين والجلسات، ويجب أن تنتقل بياناتها وتتعافى وتُنسخ معها.' } },
      { icon: 'pulse', title: { en: 'Telemetry at network scale', ar: 'بيانات قياس على مستوى الشبكة' },
        text: { en: 'Every cell, router and network function streams telemetry and usage records, and the volume grows with every new site and service.', ar: 'كل خلية وموجه ووظيفة شبكة ترسل بيانات قياس وسجلات استخدام، ويزداد الحجم مع كل موقع وخدمة جديدة.' } },
      { icon: 'sites', title: { en: 'Many sites, few hands', ar: 'مواقع كثيرة وفرق محدودة' },
        text: { en: 'Core data centres, regional sites and edge locations have to be run the same way, mostly remotely.', ar: 'يجب تشغيل مراكز البيانات الرئيسية والمواقع الإقليمية والمواقع الطرفية بالأسلوب نفسه، وغالباً عن بعد.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Operators are critical national infrastructure and a constant target. Recovery has to be fast and from data an attacker could not change.', ar: 'المشغلون بنية تحتية وطنية حيوية وهدف دائم للهجمات، ويجب أن يكون التعافي سريعاً ومن بيانات لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'flame', title: { en: 'Power and space', ar: 'الطاقة والمساحة' },
        text: { en: 'Energy is one of an operator’s largest costs, and data centre floor space is finite, at the core as at the edge.', ar: 'الطاقة من أكبر تكاليف المشغل، ومساحة مراكز البيانات محدودة، في المواقع الرئيسية كما في المواقع الطرفية.' } }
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
        { icon: 'network', label: { en: 'Network function and session state', ar: 'حالة وظائف الشبكة والجلسات' }, v: [3, 2, 1, 3] },
        { icon: 'user', label: { en: 'Subscriber profiles', ar: 'ملفات المشتركين' }, v: [3, 2, 3, 3] },
        { icon: 'list', label: { en: 'Charging and billing records', ar: 'سجلات الاحتساب والفوترة' }, v: [3, 3, 3, 3] },
        { icon: 'pulse', label: { en: 'Network telemetry', ar: 'بيانات القياس عن بعد للشبكة' }, v: [2, 3, 2, 2] },
        { icon: 'video', label: { en: 'Media and content libraries', ar: 'مكتبات الوسائط والمحتوى' }, v: [2, 3, 2, 1] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: '5g-core', icon: 'network', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'pure1'],
      title: { en: 'Cloud-native 5G core and network functions on Kubernetes', ar: 'نواة 5G السحابية الأصلية ووظائف الشبكة على Kubernetes' },
      summary: { en: 'Persistent, replicated data for the stateful network functions behind every subscriber session.', ar: 'بيانات دائمة ومنسوخة لوظائف الشبكة ذات الحالة التي تقف خلف كل جلسة مشترك.' },
      challenge: { en: 'Operators are moving their 5G core to containers on Kubernetes. Functions that hold subscriber and session data must keep it through pod restarts, node failures, upgrades and site outages, without breaking a session.', ar: 'ينقل المشغلون نواة شبكة 5G إلى حاويات على Kubernetes. ويجب أن تحتفظ الوظائف التي تحمل بيانات المشتركين والجلسات بهذه البيانات عند إعادة تشغيل الحاويات أو تعطل العقد أو الترقيات أو انقطاع المواقع، دون قطع أي جلسة.' },
      requirements: [
        { en: 'Persistent volumes for stateful network functions, with consistently low latency', ar: 'وحدات تخزين دائمة لوظائف الشبكة ذات الحالة، بزمن استجابة منخفض وثابت' },
        { en: 'Replication and failover of data between clusters and sites', ar: 'نسخ متماثل للبيانات وتحويل تلقائي بين المجموعات والمواقع' },
        { en: 'Upgrades of the platform and its storage without a service window', ar: 'ترقية المنصة والتخزين دون نافذة توقف للخدمة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data layer for the operator’s network functions: persistent volumes, high availability, replication between clusters, backup and disaster recovery.', ar: 'يوفر طبقة بيانات Kubernetes لوظائف الشبكة لدى المشغل: وحدات تخزين دائمة وإتاحة عالية ونسخ متماثل بين المجموعات ونسخ احتياطي وتعافٍ من الكوارث.' } },
        { p: 'flasharray-x', how: { en: 'Provides the low-latency all-flash storage underneath the Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل منخفض زمن الاستجابة الذي تعمل عليه مجموعات Kubernetes.' } },
        { p: 'pure1', how: { en: 'Monitors capacity and performance across every cluster and array from one view.', ar: 'يراقب السعة والأداء عبر جميع المجموعات والمصفوفات من واجهة واحدة.' } }
      ],
      value: [
        { en: 'Network functions keep their data when pods move, nodes fail or a site is lost', ar: 'تحتفظ وظائف الشبكة ببياناتها عند انتقال الحاويات أو تعطل العقد أو فقدان أحد المواقع' },
        { en: 'Network teams release and scale functions without waiting for storage', ar: 'تطلق فرق الشبكة الوظائف وتوسعها دون انتظار التخزين' }
      ],
      note: { en: 'The network functions and their vendors are the operator’s choice; Everpure provides the data infrastructure.', ar: 'اختيار وظائف الشبكة ومورديها يعود إلى المشغل؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'edge-mec', icon: 'sites', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-c', 'pure1'],
      title: { en: 'Edge computing and multi-access edge (MEC) sites', ar: 'الحوسبة الطرفية ومواقع الحوسبة الطرفية متعددة الوصول (MEC)' },
      summary: { en: 'The same Kubernetes data services at hundreds of edge sites as in the core, run centrally.', ar: 'خدمات بيانات Kubernetes نفسها في مئات المواقع الطرفية كما في النواة، وتُدار مركزياً.' },
      challenge: { en: 'Low-latency services, such as user plane functions, video analytics and private 5G, run close to customers at many small sites with no local IT staff.', ar: 'تعمل الخدمات منخفضة زمن الاستجابة، مثل وظائف مستوى المستخدم وتحليلات الفيديو وشبكات 5G الخاصة، قرب العملاء في مواقع صغيرة كثيرة دون فرق تقنية محلية.' },
      requirements: [
        { en: 'Lightweight, consistent data services on small Kubernetes clusters', ar: 'خدمات بيانات خفيفة وموحدة على مجموعات Kubernetes صغيرة' },
        { en: 'Central policy, monitoring and backup for many sites', ar: 'سياسات ومراقبة ونسخ احتياطي مركزية لعدد كبير من المواقع' },
        { en: 'Moving applications and their data between edge and core', ar: 'نقل التطبيقات وبياناتها بين الأطراف والنواة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Runs the same data services on every edge cluster, with backup to the core and data mobility between sites.', ar: 'يشغّل خدمات البيانات نفسها على كل مجموعة طرفية، مع نسخ احتياطي إلى النواة وتنقل للبيانات بين المواقع.' } },
        { p: 'flasharray-c', how: { en: 'Holds edge backups and shared data at regional aggregation sites, on dense all-flash capacity.', ar: 'يحتفظ بالنسخ الاحتياطية للمواقع الطرفية والبيانات المشتركة في المواقع الإقليمية التجميعية، بسعة فلاش عالية الكثافة.' } },
        { p: 'pure1', how: { en: 'Gives one view of health and capacity across all sites.', ar: 'يمنح رؤية واحدة للحالة والسعة عبر جميع المواقع.' } }
      ],
      value: [
        { en: 'Edge services deploy the same way at every site', ar: 'تُنشر الخدمات الطرفية بالطريقة نفسها في كل موقع' },
        { en: 'An edge site can be rebuilt with its data, without a visit', ar: 'يمكن إعادة بناء الموقع الطرفي مع بياناته دون زيارة ميدانية' }
      ] },

    { id: 'oss-bss', icon: 'list', kind: 'proposed', portworx: true, products: ['flasharray-x', 'portworx', 'safemode'],
      title: { en: 'OSS/BSS, charging and billing', ar: 'أنظمة دعم العمليات والأعمال (OSS/BSS) والاحتساب والفوترة' },
      summary: { en: 'Fast, protected data for the systems that charge, bill and serve every subscriber.', ar: 'بيانات سريعة ومحمية للأنظمة التي تحتسب وتفوتر وتخدم كل مشترك.' },
      challenge: { en: 'Charging must keep up with every session in real time, and billing runs must finish on schedule. Many operators are rebuilding these systems as microservices while large databases remain at their heart.', ar: 'يجب أن يواكب الاحتساب كل جلسة في الوقت الفعلي، وأن تنتهي دورات الفوترة في موعدها. ويعيد كثير من المشغلين بناء هذه الأنظمة كخدمات مصغّرة، بينما تبقى قواعد البيانات الكبيرة في قلبها.' },
      requirements: [
        { en: 'Low latency and high transaction rates for charging and customer databases', ar: 'زمن استجابة منخفض ومعدلات معاملات عالية لقواعد بيانات الاحتساب والعملاء' },
        { en: 'Persistent storage and recovery for cloud-native OSS/BSS services', ar: 'تخزين دائم وتعافٍ لخدمات OSS/BSS السحابية الأصلية' },
        { en: 'Recovery points that cannot be altered', ar: 'نقاط استعادة لا يمكن تعديلها' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the charging, billing and customer databases, with instant copies for testing and replication between sites.', ar: 'يشغّل قواعد بيانات الاحتساب والفوترة والعملاء، مع نسخ فورية للاختبار ونسخ متماثل بين المواقع.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and disaster recovery for the OSS/BSS microservices on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث لخدمات OSS/BSS المصغّرة على Kubernetes.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of billing and customer data.', ar: 'يحتفظ بلقطات غير قابلة للتغيير لبيانات الفوترة والعملاء.' } }
      ],
      value: [
        { en: 'Billing runs finish within their window, and charging keeps pace with traffic', ar: 'تنتهي دورات الفوترة ضمن نافذتها، ويواكب الاحتساب حركة البيانات' },
        { en: 'Legacy and cloud-native systems share one data platform during the transition', ar: 'تتشارك الأنظمة القديمة والسحابية الأصلية منصة بيانات واحدة خلال مرحلة الانتقال' }
      ] },

    { id: 'subscriber-analytics', icon: 'analytics', kind: 'proposed', products: ['flashblade-s', 'flashblade-e', 'pure1'],
      title: { en: 'Subscriber data and usage record analytics', ar: 'تحليلات بيانات المشتركين وسجلات الاستخدام' },
      summary: { en: 'Billions of usage records available to the operator’s analytics, and kept for as long as rules require.', ar: 'مليارات من سجلات الاستخدام متاحة لتحليلات المشغل، ومحفوظة طوال المدة التي تفرضها القواعد.' },
      challenge: { en: 'Call detail and usage records feed customer insight, churn analysis and regulatory reporting. Volumes grow every year, and records must be retained under national rules.', ar: 'تغذي سجلات تفاصيل المكالمات والاستخدام تحليلات العملاء ودراسة فقدانهم والتقارير التنظيمية. ويزداد حجمها كل عام، ويجب الاحتفاظ بها وفق التشريعات الوطنية.' },
      requirements: [
        { en: 'High throughput for many analytics jobs at once', ar: 'إنتاجية عالية لعدد كبير من مهام التحليل في الوقت نفسه' },
        { en: 'Large, efficient capacity for long retention', ar: 'سعة كبيرة وفعالة للاحتفاظ الطويل' },
        { en: 'File and object access for the analytics tools', ar: 'وصول إلى الملفات والكائنات لأدوات التحليل' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the active analytics data on unified, high-performance file and object storage.', ar: 'يحتفظ ببيانات التحليل النشطة على تخزين موحد عالي الأداء للملفات والكائنات.' } },
        { p: 'flashblade-e', how: { en: 'Keeps older records for their retention period at scale.', ar: 'يحتفظ بالسجلات الأقدم طوال مدة الاحتفاظ على نطاق واسع.' } },
        { p: 'pure1', how: { en: 'Forecasts capacity as record volumes grow.', ar: 'يتنبأ باحتياجات السعة مع نمو أحجام السجلات.' } }
      ],
      value: [
        { en: 'Analysts query recent and older records without moving data between silos', ar: 'يستعلم المحللون في السجلات الحديثة والأقدم دون نقل البيانات بين جزر منفصلة' },
        { en: 'Retention obligations are met without slow, separate tiers', ar: 'تُلبّى متطلبات الاحتفاظ دون طبقات تخزين بطيئة ومنفصلة' }
      ] },

    { id: 'aiops', icon: 'pulse', kind: 'proposed', products: ['flashblade-s', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Network telemetry and AI operations', ar: 'بيانات القياس عن بعد للشبكة والعمليات بالذكاء الاصطناعي' },
      summary: { en: 'The data pipelines behind the operator’s own AI for fault prediction and capacity planning.', ar: 'مسارات البيانات التي تعتمد عليها نماذج الذكاء الاصطناعي الخاصة بالمشغل للتنبؤ بالأعطال وتخطيط السعة.' },
      challenge: { en: 'Operators train and run models on network telemetry to detect anomalies, predict faults and plan capacity. The models need large, fresh data sets, and engineers must be able to trace what the models saw.', ar: 'يدرّب المشغلون النماذج ويشغلونها على بيانات القياس عن بعد لرصد الحالات الشاذة والتنبؤ بالأعطال وتخطيط السعة. وتحتاج النماذج إلى مجموعات بيانات كبيرة وحديثة، ويجب أن يتمكن المهندسون من تتبع البيانات التي اعتمدت عليها.' },
      requirements: [
        { en: 'Sustained ingest of streaming telemetry, read by analytics as it arrives', ar: 'استقبال متواصل لبيانات القياس المتدفقة، وقراءتها من أدوات التحليل لحظة وصولها' },
        { en: 'Throughput that keeps GPUs busy during training', ar: 'إنتاجية تُبقي وحدات معالجة الرسوميات مشغولة أثناء التدريب' },
        { en: 'Capacity that grows with the network, as a service', ar: 'سعة تنمو مع الشبكة، كخدمة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Takes in telemetry and feeds training and inference from the same file and object platform.', ar: 'يستقبل بيانات القياس ويغذي التدريب والاستدلال من منصة الملفات والكائنات نفسها.' } },
        { p: 'flasharray-x', how: { en: 'Runs the inventory, topology and ticketing databases the operations tools rely on.', ar: 'يشغّل قواعد بيانات الأصول وطوبولوجيا الشبكة والبلاغات التي تعتمد عليها أدوات العمليات.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow telemetry growth as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع نمو بيانات القياس كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Models train on recent data without copying it between systems', ar: 'تُدرَّب النماذج على بيانات حديثة دون نسخها بين الأنظمة' },
        { en: 'Engineers get earlier warnings, and keep the final say', ar: 'يحصل المهندسون على تنبيهات مبكرة، ويبقى القرار النهائي لهم' }
      ],
      note: { en: 'The models and the operational decisions are the operator’s; Everpure provides the data infrastructure.', ar: 'النماذج والقرارات التشغيلية تعود إلى المشغل؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'media-delivery', icon: 'video', kind: 'proposed', products: ['flashblade-s', 'flasharray-e'],
      title: { en: 'Media and content delivery', ar: 'الوسائط وتوصيل المحتوى' },
      summary: { en: 'Content libraries and origin storage for the operator’s TV, video and streaming services.', ar: 'مكتبات المحتوى وتخزين المصدر لخدمات التلفزيون والفيديو والبث لدى المشغل.' },
      challenge: { en: 'TV and streaming services have to serve live and on-demand content to many viewers at once, from libraries that keep growing.', ar: 'يجب أن تقدم خدمات التلفزيون والبث المحتوى المباشر وعند الطلب لعدد كبير من المشاهدين في الوقت نفسه، من مكتبات تتوسع باستمرار.' },
      requirements: [
        { en: 'High read throughput for origin servers and transcoding', ar: 'إنتاجية قراءة عالية لخوادم المصدر والتحويل بين الصيغ' },
        { en: 'Efficient capacity for large, long-lived libraries', ar: 'سعة فعالة للمكتبات الكبيرة طويلة العمر' },
        { en: 'Growth without a redesign', ar: 'نمو دون إعادة تصميم' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Serves origin, packaging and transcoding workloads from shared file and object storage.', ar: 'يخدم أحمال المصدر والتغليف والتحويل بين الصيغ من تخزين مشترك للملفات والكائنات.' } },
        { p: 'flasharray-e', how: { en: 'Keeps the long tail of the library on all-flash capacity at disk economics.', ar: 'يحتفظ بالجزء الأقل طلباً من المكتبة بسعة فلاش بالكامل وبتكلفة تقارب الأقراص.' } }
      ],
      value: [
        { en: 'Peaks such as live events are served from the same platform', ar: 'تُخدم ذروات الطلب، مثل البث المباشر للفعاليات، من المنصة نفسها' },
        { en: 'Lower power and floor space than spinning disk for the same library', ar: 'استهلاك أقل للطاقة والمساحة مقارنة بالأقراص الدوارة للمكتبة نفسها' }
      ] },

    { id: 'sovereign-cloud', icon: 'globe', kind: 'proposed', products: ['flasharray-xl', 'evergreen-one', 'fusion'],
      title: { en: 'Sovereign cloud services for enterprises and government', ar: 'خدمات السحابة السيادية للمؤسسات والجهات الحكومية' },
      summary: { en: 'Multi-tenant storage services for the operator’s cloud, with data that stays in the country.', ar: 'خدمات تخزين متعددة المستأجرين لسحابة المشغل، مع بقاء البيانات داخل الدولة.' },
      challenge: { en: 'Operators offer cloud and data centre services to customers who must keep data in the country. They need to sell storage as a service, with clear service levels per tenant, while capacity follows demand.', ar: 'يقدم المشغلون خدمات السحابة ومراكز البيانات لعملاء يجب أن تبقى بياناتهم داخل الدولة. ويحتاجون إلى بيع التخزين كخدمة بمستويات خدمة واضحة لكل مستأجر، مع سعة تتبع الطلب.' },
      requirements: [
        { en: 'Large consolidated platforms with isolation between tenants', ar: 'منصات موحدة كبيرة مع عزل بين المستأجرين' },
        { en: 'Policy-driven provisioning across arrays and sites', ar: 'تجهيز قائم على السياسات عبر المصفوفات والمواقع' },
        { en: 'Costs that follow revenue', ar: 'تكاليف تتبع الإيرادات' }
      ],
      fit: [
        { p: 'flasharray-xl', how: { en: 'Consolidates many tenants’ workloads on large, high-performance arrays.', ar: 'يجمع أحمال عدد كبير من المستأجرين على مصفوفات كبيرة عالية الأداء.' } },
        { p: 'evergreen-one', how: { en: 'Lets the operator consume capacity as a subscription, in step with customer demand.', ar: 'يتيح للمشغل استهلاك السعة كاشتراك، بما يتماشى مع طلب العملاء.' } },
        { p: 'fusion', how: { en: 'Applies service classes and placement policies across arrays and data centres.', ar: 'يطبق فئات الخدمة وسياسات التوزيع عبر المصفوفات ومراكز البيانات.' } }
      ],
      value: [
        { en: 'New tenants are onboarded from a catalogue of service classes', ar: 'يُضاف المستأجرون الجدد من قائمة فئات خدمة جاهزة' },
        { en: 'Customer data stays on infrastructure in the country', ar: 'تبقى بيانات العملاء على بنية تحتية داخل الدولة' }
      ] },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', products: ['safemode', 'fusion', 'pure1'],
      title: { en: 'Cyber resilience for critical network and IT systems', ar: 'المرونة السيبرانية لأنظمة الشبكة وتقنية المعلومات الحيوية' },
      summary: { en: 'Recovery points an attacker cannot change, for every critical operator system.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، لكل الأنظمة الحيوية لدى المشغل.' },
      challenge: { en: 'If ransomware reaches billing, customer or operations systems, the operator must keep the network running and restore quickly, from data it can trust.', ar: 'إذا وصلت برامج الفدية إلى أنظمة الفوترة أو العملاء أو العمليات، يجب أن يحافظ المشغل على استمرار الشبكة وأن يتعافى بسرعة، من بيانات يمكنه الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'The same protection policies across all arrays and sites', ar: 'سياسات الحماية نفسها عبر جميع المصفوفات والمواقع' },
        { en: 'Fast restore at scale', ar: 'استعادة سريعة على نطاق واسع' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'fusion', how: { en: 'Applies protection policies consistently across the fleet.', ar: 'يطبق سياسات الحماية بشكل موحد عبر جميع المصفوفات.' } },
        { p: 'pure1', how: { en: 'Gives the security and operations teams one view of the storage estate during an incident.', ar: 'يمنح فرق الأمن والعمليات رؤية موحدة لبيئة التخزين أثناء الحادث.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to customers after an incident', ar: 'تعطل أقصر للعملاء بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (operator or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'A subscriber session on a cloud-native 5G core', ar: 'جلسة مشترك على نواة 5G سحابية أصلية' },
    scenario: { en: 'A subscriber starts a video call on the operator’s 5G network. Follow the data from the network functions on Kubernetes to charging, analytics and the network engineer, and how it is protected.', ar: 'يبدأ مشترك مكالمة فيديو على شبكة 5G لدى المشغل. تابع البيانات من وظائف الشبكة على Kubernetes إلى الاحتساب والتحليلات ومهندس الشبكة، وكيف تُحمى.' },
    nodes: [
      { id: 'ran', kind: 'source', x: 150, y: 70, icon: 'antenna', name: { en: 'Radio network', ar: 'شبكة الراديو' },
        role: { en: 'Cell sites connect the subscriber’s device to the 5G core.', ar: 'تربط مواقع الخلايا جهاز المشترك بنواة شبكة 5G.' },
        holds: { en: 'Device attach and session requests', ar: 'طلبات اتصال الأجهزة والجلسات' } },
      { id: 'channels', kind: 'source', x: 500, y: 70, icon: 'chat', name: { en: 'Digital channels', ar: 'القنوات الرقمية' },
        role: { en: 'The operator’s app and portal, where customers check usage and pay bills.', ar: 'تطبيق المشغل وبوابته، حيث يطّلع العملاء على الاستهلاك ويسددون الفواتير.' },
        holds: { en: 'Account and usage requests', ar: 'طلبات الحساب والاستهلاك' } },
      { id: 'probes', kind: 'source', x: 850, y: 70, icon: 'pulse', name: { en: 'Network telemetry', ar: 'بيانات القياس عن بعد' },
        role: { en: 'Counters, events and logs streamed from cells, routers and network functions.', ar: 'عدادات وأحداث وسجلات تُرسل من الخلايا والموجهات ووظائف الشبكة.' },
        holds: { en: 'Performance and fault data', ar: 'بيانات الأداء والأعطال' } },
      { id: 'core', kind: 'app', x: 150, y: 215, icon: 'network', name: { en: '5G core network functions', ar: 'وظائف نواة شبكة 5G' },
        role: { en: 'The operator’s containerised network functions on Kubernetes authenticate the subscriber and manage the session.', ar: 'تتحقق وظائف الشبكة المعبأة في حاويات لدى المشغل على Kubernetes من المشترك وتدير الجلسة.' },
        holds: { en: 'Reads subscriber profiles, writes session state and usage', ar: 'تقرأ ملفات المشتركين وتكتب حالة الجلسات والاستهلاك' } },
      { id: 'bss', kind: 'app', x: 500, y: 215, icon: 'list', name: { en: 'Charging and billing (BSS)', ar: 'الاحتساب والفوترة (BSS)' },
        role: { en: 'The operator’s charging and billing systems rate each session in real time.', ar: 'تحتسب أنظمة الاحتساب والفوترة لدى المشغل كل جلسة في الوقت الفعلي.' },
        holds: { en: 'Balances, usage records, invoices', ar: 'الأرصدة وسجلات الاستهلاك والفواتير' } },
      { id: 'aiops', kind: 'app', x: 850, y: 215, icon: 'analytics', name: { en: 'Network analytics and AIOps', ar: 'تحليلات الشبكة وعمليات الذكاء الاصطناعي' },
        role: { en: 'The operator’s analytics and AI models watch the network and flag anomalies.', ar: 'تراقب تحليلات المشغل ونماذج الذكاء الاصطناعي لديه الشبكة وتنبّه إلى الحالات الشاذة.' },
        holds: { en: 'Reads telemetry and usage records, writes alerts and forecasts', ar: 'تقرأ بيانات القياس وسجلات الاستخدام، وتكتب التنبيهات والتوقعات' } },
      { id: 'engineer', kind: 'human', x: 675, y: 140, icon: 'user', name: { en: 'Network operations engineer', ar: 'مهندس عمليات الشبكة' },
        role: { en: 'Reviews every alert and decides what to change in the network.', ar: 'يراجع كل تنبيه ويقرر ما يجب تغييره في الشبكة.' },
        holds: { en: 'Sees the situation the analytics present', ar: 'يطّلع على الوضع كما تعرضه التحليلات' } },
      { id: 'px', kind: 'portworx', x: 150, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, high availability, replication and backup for the network functions on Kubernetes.', ar: 'وحدات تخزين دائمة وإتاحة عالية ونسخ متماثل ونسخ احتياطي لوظائف الشبكة على Kubernetes.' },
        holds: { en: 'Subscriber data and session state volumes', ar: 'وحدات تخزين بيانات المشتركين وحالة الجلسات' } },
      { id: 'fa', kind: 'everpure', x: 500, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Charging and customer databases', ar: 'قواعد بيانات الاحتساب والعملاء' },
        role: { en: 'Low-latency block storage for the charging, billing and customer databases.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات الاحتساب والفوترة والعملاء.' },
        holds: { en: 'Balances, rated usage, customer accounts', ar: 'الأرصدة والاستهلاك المحتسب وحسابات العملاء' } },
      { id: 'fb', kind: 'everpure', x: 850, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Telemetry, analytics and AI data', ar: 'بيانات القياس والتحليل والذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage for telemetry, usage records and AI training data.', ar: 'تخزين موحد للملفات والكائنات لبيانات القياس وسجلات الاستخدام وبيانات تدريب الذكاء الاصطناعي.' },
        holds: { en: 'Telemetry, usage records, training data, backups', ar: 'بيانات القياس وسجلات الاستخدام وبيانات التدريب والنسخ الاحتياطية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second core site', ar: 'موقع النواة الثاني' }, products: ['portworx'],
        role: { en: 'Portworx replicates the network functions’ volumes to a second site and backs them up, so the core can restart there with its data.', ar: 'ينسخ Portworx وحدات تخزين وظائف الشبكة إلى موقع ثانٍ وينسخها احتياطياً، فتعيد النواة التشغيل هناك مع بياناتها.' },
        holds: { en: 'Replicas and backups of the core’s volumes', ar: 'نسخ متماثلة ونسخ احتياطية من وحدات تخزين النواة' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } }
    ],
    steps: [
      { edges: [['ran', 'core']], text: { en: 'The subscriber starts a video call. The radio network passes the request to the operator’s 5G core, whose network functions run as containers on Kubernetes.', ar: 'يبدأ المشترك مكالمة فيديو. تمرر شبكة الراديو الطلب إلى نواة 5G لدى المشغل، التي تعمل وظائفها كحاويات على Kubernetes.' } },
      { edges: [['core', 'px'], ['px', 'core']], text: { en: 'The network functions read the subscriber profile and write session state to Portworx volumes. If a pod or node fails, the function restarts elsewhere and its data follows it.', ar: 'تقرأ وظائف الشبكة ملف المشترك وتكتب حالة الجلسة في وحدات تخزين Portworx. وإذا تعطلت حاوية أو عقدة، تعيد الوظيفة التشغيل في مكان آخر وتنتقل بياناتها معها.' } },
      { edges: [['core', 'bss'], ['bss', 'fa']], text: { en: 'Usage is sent to the operator’s charging system, which rates the session in real time against balances held on FlashArray//X.', ar: 'يُرسل الاستهلاك إلى نظام الاحتساب لدى المشغل، الذي يحتسب الجلسة في الوقت الفعلي مقابل الأرصدة المحفوظة على FlashArray//X.' } },
      { edges: [['channels', 'bss']], text: { en: 'The subscriber opens the operator’s app and sees up-to-date usage, read from the same billing data.', ar: 'يفتح المشترك تطبيق المشغل ويرى استهلاكه محدّثاً، مقروءاً من بيانات الفوترة نفسها.' } },
      { edges: [['probes', 'aiops'], ['aiops', 'fb']], text: { en: 'Telemetry from cells and network functions streams into the operator’s analytics, which store and analyse it on FlashBlade//S.', ar: 'تتدفق بيانات القياس من الخلايا ووظائف الشبكة إلى تحليلات المشغل، التي تخزنها وتحللها على FlashBlade//S.' } },
      { edges: [['aiops', 'engineer']], text: { en: 'The analytics flag rising congestion in one area. A network engineer reviews the evidence and decides what to change. The models and storage support the decision; they do not make it.', ar: 'تنبّه التحليلات إلى ازدحام متزايد في إحدى المناطق. يراجع مهندس الشبكة الأدلة ويقرر ما يجب تغييره. تدعم النماذج والتخزين القرار ولا تتخذه.' } },
      { edges: [['px', 'dr']], text: { en: 'Portworx replicates the core’s volumes to a second site. If the first site is lost, the network functions restart there with their subscriber and session data.', ar: 'ينسخ Portworx وحدات تخزين النواة إلى موقع ثانٍ. وإذا فُقد الموقع الأول، تعيد وظائف الشبكة التشغيل هناك مع بيانات المشتركين والجلسات.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'dr']], text: { en: 'SafeMode keeps immutable snapshots of billing and analytics data, and Portworx backs up the containerised functions. After an attack, systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير لبيانات الفوترة والتحليلات، وينسخ Portworx الوظائف المعبأة في حاويات احتياطياً. وبعد أي هجوم، تُستعاد الأنظمة من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (telecommunications operators) */
  const STORIES = [
    { id: 't-mobile', kind: 'documented', portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'T-Mobile', ar: 'T-Mobile' },
      title: { en: 'Accelerating application development with Portworx', ar: 'تسريع تطوير التطبيقات مع Portworx' },
      products: ['portworx'],
      productsNote: { en: 'Listed on the story as Portworx.', ar: 'مدرج في القصة: Portworx.' },
      challenge: { en: 'After embracing Kubernetes, T-Mobile needed a simple way to store stateful data safely and carry out routine maintenance without affecting developers, for both containers and virtual machines, reliably and at scale.', ar: 'بعد تبني Kubernetes، احتاجت T-Mobile إلى طريقة بسيطة لتخزين البيانات ذات الحالة بأمان وإجراء الصيانة الدورية دون التأثير على المطورين، للحاويات والأجهزة الافتراضية معاً، بموثوقية وعلى نطاق واسع.' },
      solution: { en: 'Portworx provides persistent storage for stateful applications across a development environment of several hundred clusters and tens of thousands of nodes, on virtualised environments and bare metal. Developers simply pick a storage class for containers or VMs.', ar: 'يوفر Portworx تخزيناً دائماً للتطبيقات ذات الحالة عبر بيئة تطوير تضم عدة مئات من المجموعات وعشرات الآلاف من العقد، في البيئات الافتراضية والخوادم المادية. ويكتفي المطورون باختيار فئة التخزين للحاويات أو الأجهزة الافتراضية.' },
      results: [
        { en: 'A scalable development environment with several hundred clusters and tens of thousands of nodes', ar: 'بيئة تطوير قابلة للتوسع تضم عدة مئات من المجموعات وعشرات الآلاف من العقد', src: 'ep-t-mobile' },
        { en: '“The majority of our applications now run within Kubernetes”, according to T-Mobile’s platform architect', ar: '«تعمل غالبية تطبيقاتنا الآن داخل Kubernetes»، بحسب مهندس المنصات في T-Mobile', src: 'ep-t-mobile' },
        { en: 'Developers operate independently and seldom need the platform team for storage', ar: 'يعمل المطورون باستقلالية ونادراً ما يحتاجون إلى فريق المنصة للحصول على التخزين', src: 'ep-t-mobile' },
        { en: 'Thousands of developers use Portworx every day, with very little documentation', ar: 'يستخدم آلاف المطورين Portworx يومياً، مع حد أدنى من التوثيق', src: 'ep-t-mobile' }
      ],
      relevance: { en: 'A national 5G operator running most of its applications on Kubernetes with Portworx: the data foundation for cloud-native network and IT services.', ar: 'مشغل وطني لشبكات 5G يشغّل معظم تطبيقاته على Kubernetes مع Portworx، وهو أساس البيانات للخدمات السحابية الأصلية في الشبكة وتقنية المعلومات.' },
      src: ['ep-t-mobile'] },

    { id: 'kpn', kind: 'documented', portworx: true, region: { en: 'Europe (Netherlands)', ar: 'أوروبا (هولندا)' },
      customer: { en: 'KPN', ar: 'KPN' },
      title: { en: 'Modern storage and disaster recovery for a multi-tenant Kubernetes platform', ar: 'تخزين حديث وتعافٍ من الكوارث لمنصة Kubernetes متعددة المستأجرين' },
      products: ['portworx'],
      productsNote: { en: 'Listed on the story as Portworx.', ar: 'مدرج في القصة: Portworx.' },
      challenge: { en: 'After moving customer data services to a multi-tenant Kubernetes platform, KPN found its storage model lacked the performance, backup and recovery it wanted. Customers could not add volumes themselves, and disaster recovery meant rebuilding a storage server.', ar: 'بعد نقل خدمات بيانات العملاء إلى منصة Kubernetes متعددة المستأجرين، وجدت KPN أن نموذج التخزين لديها يفتقر إلى الأداء والنسخ الاحتياطي والتعافي المطلوب. ولم يكن بوسع العملاء إضافة وحدات تخزين بأنفسهم، وكان التعافي من الكوارث يعني إعادة بناء خادم تخزين.' },
      solution: { en: 'Portworx is the single storage layer across KPN’s Kubernetes clusters. KPN now runs a pair of full Kubernetes clusters with Portworx managing replication between them.', ar: 'أصبح Portworx طبقة التخزين الموحدة عبر مجموعات Kubernetes لدى KPN. وتشغّل KPN الآن مجموعتي Kubernetes كاملتين يتولى Portworx النسخ المتماثل بينهما.' },
      results: [
        { en: 'Faster recovery time with replication between two clusters', ar: 'وقت تعافٍ أسرع بفضل النسخ المتماثل بين مجموعتين', src: 'ep-kpn' },
        { en: 'Simpler backups, with the ability to back up single data volumes', ar: 'نسخ احتياطي أبسط مع إمكانية نسخ وحدات بيانات منفردة', src: 'ep-kpn' },
        { en: 'Customers can double storage capacity with a click', ar: 'يمكن للعملاء مضاعفة سعة التخزين بنقرة واحدة', src: 'ep-kpn' },
        { en: 'A single storage layer streamlines processes across multiple clusters', ar: 'طبقة تخزين واحدة تبسّط العمليات عبر مجموعات متعددة', src: 'ep-kpn' }
      ],
      relevance: { en: 'An operator running customer services on Kubernetes, with Portworx replication between clusters: the pattern for resilient cloud-native network and cloud services.', ar: 'مشغل يقدّم خدمات عملائه على Kubernetes مع نسخ متماثل عبر Portworx بين المجموعات، وهو نمط الخدمات السحابية الأصلية المرنة للشبكة والسحابة.' },
      src: ['ep-kpn', 'ep-kpn-blog'] },

    { id: 'vmo2', kind: 'documented', region: { en: 'Europe (United Kingdom)', ar: 'أوروبا (المملكة المتحدة)' },
      customer: { en: 'Virgin Media O2', ar: 'Virgin Media O2' },
      title: { en: 'Mobile customer analytics with a much smaller footprint', ar: 'تحليلات عملاء الهاتف المتحرك بمساحة أصغر بكثير' },
      products: ['flasharray-x', 'evergreen-forever'],
      productsNote: { en: 'Listed in the case study as FlashArray//X and Evergreen//Forever.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وEvergreen//Forever.' },
      challenge: { en: 'With 47 million customers, ever-growing data volumes were stressing legacy storage that was reaching end of life, and upgrading it risked service outages. The company also aims for net zero emissions across its value chain by 2040.', ar: 'مع 47 مليون عميل، أثقلت أحجام البيانات المتزايدة التخزين القديم الذي اقترب من نهاية عمره، وكانت ترقيته تنطوي على خطر انقطاع الخدمات. كما تستهدف الشركة صافي انبعاثات صفرياً عبر سلسلة القيمة بحلول 2040.' },
      solution: { en: 'FlashArray is the home for the O2 mobile business unit’s customer analytics, with Evergreen architecture for upgrades without disruption.', ar: 'أصبح FlashArray مقر تحليلات العملاء لوحدة أعمال O2 للهاتف المتحرك، مع بنية Evergreen للترقية دون انقطاع.' },
      results: [
        { en: '96% reduction in power consumption after moving to FlashArray', ar: 'خفض استهلاك الطاقة بنسبة 96% بعد الانتقال إلى FlashArray', src: 'ep-vmo2' },
        { en: 'Data centre footprint reduced to 3U from previous 42U legacy deployments', ar: 'تقلّصت مساحة مركز البيانات إلى 3U بدلاً من 42U في البيئات القديمة', src: 'ep-vmo2' },
        { en: 'Four petabytes of customer data handled on 20 FlashArray units', ar: 'إدارة أربعة بيتابايت من بيانات العملاء على 20 وحدة FlashArray', src: 'ep-vmo2' },
        { en: 'Zero Priority One alerts, and non-disruptive upgrades', ar: 'لا تنبيهات من الأولوية القصوى، وترقيات دون انقطاع', src: 'ep-vmo2-pdf' }
      ],
      relevance: { en: 'A major mobile operator running subscriber analytics on flash with upgrades that never interrupt service: close to the subscriber analytics and power challenges here.', ar: 'مشغل رئيسي للهاتف المتحرك يشغّل تحليلات المشتركين على الفلاش مع ترقيات لا تقطع الخدمة، وهو قريب من تحليلات المشتركين وتحديات الطاقة في هذا القطاع.' },
      src: ['ep-vmo2', 'ep-vmo2-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: '5G standalone and network slicing', ar: 'شبكات 5G المستقلة وتقسيم الشبكة إلى شرائح' },
      text: { en: 'Operators move to standalone 5G cores and sell slices with guaranteed performance to enterprises.', ar: 'ينتقل المشغلون إلى نوى 5G مستقلة ويقدمون للمؤسسات شرائح شبكة بأداء مضمون.' },
      data: { en: 'More stateful network functions on Kubernetes, each needing persistent, replicated data.', ar: 'مزيد من وظائف الشبكة ذات الحالة على Kubernetes، وكل منها يحتاج إلى بيانات دائمة ومنسوخة.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Edge services at scale', ar: 'خدمات طرفية على نطاق واسع' },
      text: { en: 'Edge sites host low-latency services for industry, cities and media, close to users.', ar: 'تستضيف المواقع الطرفية خدمات منخفضة زمن الاستجابة للصناعة والمدن والإعلام، قرب المستخدمين.' },
      data: { en: 'Hundreds of small sites with the same data services, managed and protected centrally.', ar: 'مئات المواقع الصغيرة بخدمات البيانات نفسها، تُدار وتُحمى مركزياً.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI-assisted operations, under engineers’ control', ar: 'عمليات بمساعدة الذكاء الاصطناعي، تحت إشراف المهندسين' },
      text: { en: 'Operators use more AI to predict faults and plan capacity, with engineers approving the changes.', ar: 'يستخدم المشغلون الذكاء الاصطناعي بشكل أكبر للتنبؤ بالأعطال وتخطيط السعة، مع بقاء اعتماد التغييرات بيد المهندسين.' },
      data: { en: 'Telemetry kept longer and fed to models, on infrastructure the operator controls.', ar: 'بيانات قياس تُحفظ لمدة أطول وتُغذّى بها النماذج، على بنية تحتية يتحكم بها المشغل.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Towards 6G and AI-native networks', ar: 'نحو 6G والشبكات القائمة على الذكاء الاصطناعي' },
      text: { en: 'Networks that sense, compute and adapt, with AI built into how they run.', ar: 'شبكات تستشعر وتعالج وتتكيف، والذكاء الاصطناعي جزء من طريقة تشغيلها.' },
      data: { en: 'Data platforms that span core, edge and cloud, with one set of policies and protection.', ar: 'منصات بيانات تمتد عبر النواة والأطراف والسحابة، بمجموعة واحدة من السياسات والحماية.' } }
  ];

  return {
    id: 'telecom', reviewed: '2026-12-03',
    intro: {
      en: 'Operators run the networks that connect people, businesses and governments, every second of the day, and are moving them onto cloud-native platforms. The network functions, applications and decisions are the operator’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for Kubernetes and AI.',
      ar: 'يشغّل المشغلون الشبكات التي تربط الأفراد والمؤسسات والحكومات في كل ثانية من اليوم، وينقلونها إلى منصات سحابية أصلية. وظائف الشبكة والتطبيقات والقرارات ملك للمشغل نفسه؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة لـ Kubernetes والذكاء الاصطناعي.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
