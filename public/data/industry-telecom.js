/* =====================================================================
   EVERPURE EXPERIENCE: TELECOMMUNICATIONS

   Content for the industry template (industry.js), reconciled with the client’s Everpure
   Industry Content Master v1 (CM) on 3 December 2026. Every item declares its kind (see KINDS
   in data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Overview, the four key challenges, the eight use cases (ids, titles, order and technology
     baseline), the architecture scenario (components, flows and steps) and the three outlook
     horizons follow the CM. Supporting text comes from our earlier verified research.
   - The hero shows no statistics: the du figures used before were removed by client decision,
     and content counts are never shown as statistics.
   - Stories are published Everpure and Portworx implementations at telecommunications
     operators, all direct references: T-Mobile and KPN (Portworx), 5G Networks and Virgin
     Media O2. Each page was fetched on 3 December 2026 and its results are quoted as published
     on everpuredata.com, portworx.com, the Everpure blog and Everpure case-study PDFs. A story
     shows a publication date only where its source shows one.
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
    'ep-t-mobile': {
      title: 'Accelerating Application Development with Portworx at T-Mobile',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/t-mobile.html', date: null, checked: '2026-12-03'
    },
    'px-t-mobile': {
      title: 'Portworx at T-Mobile: Accelerating Application Development',
      publisher: { en: 'Portworx by Everpure, customer story', ar: 'Portworx by Everpure، قصة عميل' },
      url: 'https://portworx.com/customers/t-mobile/', date: null, checked: '2026-12-03'
    },
    'px-kpn': {
      title: 'KPN Delivers a Sovereign, Self-Service Kubernetes Platform',
      publisher: { en: 'Portworx by Everpure, customer story', ar: 'Portworx by Everpure، قصة عميل' },
      url: 'https://portworx.com/customers/kpn/', date: null, checked: '2026-12-03'
    },
    'ep-kpn': {
      title: 'KPN Transforms Data in the Netherlands',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/kpn.html', date: null, checked: '2026-12-03'
    },
    'ep-kpn-blog': {
      title: 'From Homes to Healthcare: KPN Keeps Digital Services Running (guest post by KPN)',
      publisher: { en: 'Everpure blog', ar: 'مدونة Everpure' },
      url: 'https://blog.everpuredata.com/perspectives/from-homes-to-healthcare-kpn-keeps-digital-services-running/', date: '2021-09-09', checked: '2026-12-03'
    },
    'ep-5g-networks': {
      title: '5G Networks: Consolidating Data Centers for Top Performance',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/5g-networks.html', date: null, checked: '2026-12-03'
    },
    'ep-5g-networks-pdf': {
      title: '5G Networks Consolidates Data Centres for Top Performance (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-5g-networks.pdf', date: null, checked: '2026-12-03'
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

  /* ------------------------------------------------------------------ hero: no statistics (client decision D5) */
  const STATS = [];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the CM’s four challenges, in order: the visible framework */
    key: [
      { icon: 'cube', title: { en: 'Stateful cloud-native network workloads', ar: 'أحمال الشبكة السحابية الأصلية ذات الحالة' },
        text: { en: 'Network functions are moving from dedicated appliances to containers on Kubernetes, yet many still hold subscriber and session state. Their data has to move, replicate and recover with them.', ar: 'تنتقل وظائف الشبكة من الأجهزة المخصصة إلى حاويات على Kubernetes، لكن كثيراً منها لا يزال يحتفظ ببيانات المشتركين وحالة الجلسات، ويجب أن تنتقل بياناتها وتُنسخ وتُستعاد معها.' } },
      { icon: 'list', title: { en: 'OSS/BSS availability', ar: 'إتاحة أنظمة OSS/BSS' },
        text: { en: 'Charging, billing, provisioning and service assurance run around the clock. Upgrades and modernisation have to be planned around them, not at their expense.', ar: 'تعمل أنظمة الاحتساب والفوترة والتجهيز وضمان الخدمة على مدار الساعة، ويجب أن تُخطَّط الترقيات ومشاريع التحديث حولها لا على حسابها.' } },
      { icon: 'pulse', title: { en: 'Growing telemetry and edge data', ar: 'تنامي بيانات القياس عن بعد وبيانات المواقع الطرفية' },
        text: { en: 'Every cell, router and network function streams telemetry, and more services run at edge sites with no local IT staff. The volume grows with every new site and service.', ar: 'ترسل كل خلية وموجّه ووظيفة شبكة بيانات قياس متواصلة، وتعمل خدمات أكثر في مواقع طرفية بلا فرق تقنية محلية، ويزداد الحجم مع كل موقع وخدمة جديدة.' } },
      { icon: 'flame', title: { en: 'Recovery and data centre efficiency', ar: 'التعافي وكفاءة مراكز البيانات' },
        text: { en: 'Operators are critical national infrastructure and a constant target for cyber attacks, while power and floor space are among their largest costs. Both shape how data is stored and protected.', ar: 'يُعد المشغلون بنية تحتية وطنية حيوية وهدفاً دائماً للهجمات السيبرانية، فيما تُعد الطاقة والمساحة من أكبر تكاليفهم، وكلاهما يحدد طريقة تخزين البيانات وحمايتها.' } }
    ],
    priorities: [
      { icon: 'antenna', title: { en: 'Monetising 5G standalone', ar: 'تحقيق العائد من شبكات 5G المستقلة' },
        text: { en: 'Turn 5G investment into new revenue: network slicing, private networks and differentiated services for enterprises.', ar: 'تحويل الاستثمار في 5G إلى إيرادات جديدة: تقسيم الشبكة إلى شرائح، والشبكات الخاصة، وخدمات مميزة للمؤسسات.' } },
      { icon: 'cube', title: { en: 'Cloud-native networks', ar: 'شبكات سحابية أصلية' },
        text: { en: 'Move network functions from dedicated appliances to containers on Kubernetes, so services are released and scaled like software.', ar: 'نقل وظائف الشبكة من الأجهزة المخصصة إلى حاويات على Kubernetes، لتُطلق الخدمات وتتوسع كما تتوسع البرمجيات.' } },
      { icon: 'users', title: { en: 'A better subscriber experience', ar: 'تجربة أفضل للمشتركين' },
        text: { en: 'Know each customer, bill accurately in real time and resolve issues before customers notice them.', ar: 'معرفة كل عميل، والفوترة بدقة في الوقت الفعلي، ومعالجة المشكلات قبل أن يلاحظها العملاء.' } },
      { icon: 'aispark', title: { en: 'AI-assisted network operations', ar: 'عمليات شبكة مدعومة بالذكاء الاصطناعي' },
        text: { en: 'Use telemetry and AI to predict faults and plan capacity, with engineers in control of every change.', ar: 'استخدام بيانات القياس عن بعد والذكاء الاصطناعي للتنبؤ بالأعطال وتخطيط السعة، مع بقاء كل تغيير بيد المهندسين.' } },
      { icon: 'globe', title: { en: 'Sovereign cloud and enterprise services', ar: 'السحابة السيادية وخدمات المؤسسات' },
        text: { en: 'Grow beyond connectivity with cloud, data centre, AI and edge services that keep customer data in the country.', ar: 'النمو بما يتجاوز الاتصال عبر خدمات السحابة ومراكز البيانات والذكاء الاصطناعي والحوسبة الطرفية التي تُبقي بيانات العملاء داخل الدولة.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Very high availability targets', ar: 'مستهدفات إتاحة مرتفعة جداً' },
        text: { en: 'Calls, data sessions and emergency services run all year round, so maintenance and upgrades have to be designed around them.', ar: 'تعمل المكالمات وجلسات البيانات وخدمات الطوارئ طوال العام، لذا يجب تصميم أعمال الصيانة والترقيات بما لا يعطّلها.' } },
      { icon: 'cube', title: { en: 'Stateful data on Kubernetes', ar: 'بيانات ذات حالة على Kubernetes' },
        text: { en: 'Containerised network functions still keep subscriber and session state. Their data has to move, recover and replicate with them.', ar: 'تحتفظ وظائف الشبكة المعبأة في حاويات ببيانات المشتركين والجلسات، ويجب أن تنتقل بياناتها وتتعافى وتُنسخ معها.' } },
      { icon: 'pulse', title: { en: 'Telemetry at network scale', ar: 'بيانات قياس على مستوى الشبكة' },
        text: { en: 'Every cell, router and network function streams telemetry and usage records, and the volume grows with every new site and service.', ar: 'كل خلية وموجّه ووظيفة شبكة ترسل بيانات قياس وسجلات استخدام، ويزداد الحجم مع كل موقع وخدمة جديدة.' } },
      { icon: 'sites', title: { en: 'Many sites, few hands', ar: 'مواقع كثيرة وفرق محدودة' },
        text: { en: 'Core data centres, regional sites and edge locations have to be run the same way, mostly remotely.', ar: 'يجب تشغيل مراكز البيانات الرئيسية والمواقع الإقليمية والمواقع الطرفية بالأسلوب نفسه، وغالباً عن بعد.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Operators are critical national infrastructure and a constant target. Recovery has to start from copies an attacker could not change.', ar: 'المشغلون بنية تحتية وطنية حيوية وهدف دائم للهجمات، ويجب أن ينطلق التعافي من نسخ لم يتمكن المهاجم من تغييرها.' } },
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
        { icon: 'sites', label: { en: 'Edge site data', ar: 'بيانات المواقع الطرفية' }, v: [2, 3, 1, 2] },
        { icon: 'aispark', label: { en: 'AI training data', ar: 'بيانات تدريب الذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM’s eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'telecom-01', kind: 'proposed', icon: 'antenna', portworx: true, products: ['flasharray', 'portworx-enterprise'],
      title: { en: '5G & Next-Generation Network Infrastructure', ar: 'البنية التحتية لشبكات 5G والجيل التالي' },
      summary: { en: 'Scalable data infrastructure supporting network modernisation.', ar: 'بنية بيانات قابلة للتوسع تدعم تحديث الشبكة.' },
      challenge: { en: 'Support data growth and latency-sensitive network workloads. As operators densify 5G and move towards standalone cores, more network platform, assurance and virtualised workloads need persistent storage close to the compute that runs them, sized for each workload rather than one design for all.', ar: 'دعم نمو البيانات وأحمال الشبكة الحساسة لزمن الاستجابة. ومع تكثيف المشغلين لشبكات 5G وانتقالهم نحو النوى المستقلة، تحتاج أحمال منصات الشبكة وضمان الخدمة والأحمال الافتراضية إلى تخزين دائم قريب من الحوسبة التي تشغّلها، يُحجَّم لكل حمل بدلاً من تصميم واحد للجميع.' },
      requirements: [
        { en: 'Workload-specific persistent storage', ar: 'تخزين دائم مصمم لكل حمل عمل' },
        { en: 'Network and compute integration', ar: 'تكامل مع الشبكة والحوسبة' },
        { en: 'Consistent provisioning for virtual machines and containers', ar: 'تجهيز موحد للأجهزة الافتراضية والحاويات' },
        { en: 'Capacity that grows with new sites and services without a redesign', ar: 'سعة تنمو مع المواقع والخدمات الجديدة دون إعادة تصميم' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'FlashArray provides block and file storage for network platform, assurance and virtualised workloads. The model is chosen by sizing for each workload.', ar: 'يوفر FlashArray تخزين الكتل والملفات لأحمال منصات الشبكة وضمان الخدمة والأحمال الافتراضية، ويُحدَّد الطراز لكل حمل وفق دراسة التحجيم.' } },
        { p: 'portworx-enterprise', how: { en: 'Portworx Enterprise provides persistent volumes for containerised network workloads on Kubernetes, with replication and high availability configured per workload.', ar: 'يوفر Portworx Enterprise وحدات تخزين دائمة لأحمال الشبكة المعبأة في حاويات على Kubernetes، مع نسخ متماثل وإتاحة عالية يُضبطان لكل حمل.' } }
      ],
      value: [
        { en: 'One data platform for virtualised and containerised network workloads', ar: 'منصة بيانات واحدة لأحمال الشبكة الافتراضية والمعبأة في حاويات' },
        { en: 'Storage sized and grown with the network, workload by workload', ar: 'تخزين يُحجَّم وينمو مع الشبكة، حملاً بعد حمل' }
      ],
      note: { en: 'The network functions and their vendors are the operator’s choice; Everpure provides the data infrastructure.', ar: 'اختيار وظائف الشبكة ومورديها يعود إلى المشغل، وتوفر Everpure بنية البيانات.' } },

    { id: 'telecom-02', kind: 'proposed', icon: 'cube', portworx: true, products: ['portworx-enterprise', 'flasharray', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Cloud-Native Network Functions (CNFs)', ar: 'وظائف الشبكة السحابية الأصلية (CNFs)' },
      summary: { en: 'Persistent data services and workload resilience.', ar: 'خدمات بيانات دائمة ومرونة لأحمال العمل.' },
      challenge: { en: 'Modernise eligible stateful network functions. Functions that hold subscriber and session data are moving to containers on Kubernetes, and their data has to stay with them through pod restarts, node failures, upgrades and site incidents.', ar: 'تحديث وظائف الشبكة المؤهلة ذات الحالة. فالوظائف التي تحمل بيانات المشتركين والجلسات تنتقل إلى حاويات على Kubernetes، ويجب أن تبقى بياناتها معها عند إعادة تشغيل الحاويات وتعطل العقد والترقيات وحوادث المواقع.' },
      requirements: [
        { en: 'Kubernetes persistent volumes', ar: 'وحدات تخزين دائمة على Kubernetes' },
        { en: 'A supported CNF stack: network function, Kubernetes distribution and storage validated together', ar: 'حزمة CNF مدعومة: وظيفة الشبكة وتوزيعة Kubernetes والتخزين معتمدة معاً' },
        { en: 'Replication and backup', ar: 'النسخ المتماثل والنسخ الاحتياطي' },
        { en: 'Consistently low latency for state stores', ar: 'زمن استجابة منخفض وثابت لمخازن الحالة' }
      ],
      fit: [
        { p: 'portworx-enterprise', how: { en: 'Portworx Enterprise provides the Kubernetes data layer for the network functions: persistent volumes, high availability and replication between nodes.', ar: 'يوفر Portworx Enterprise طبقة بيانات Kubernetes لوظائف الشبكة: وحدات تخزين دائمة وإتاحة عالية ونسخ متماثل بين العقد.' } },
        { p: 'flasharray', how: { en: 'FlashArray provides all-flash storage underneath the Kubernetes clusters where the design calls for a shared array. The model is chosen by sizing.', ar: 'يوفر FlashArray تخزين الفلاش بالكامل تحت مجموعات Kubernetes حين يتطلب التصميم مصفوفة مشتركة، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx-backup', how: { en: 'Portworx Backup takes application-aware backups of the functions’ volumes and configuration, and restores them to the same or another cluster.', ar: 'يأخذ Portworx Backup نسخاً احتياطية مدركة للتطبيقات من وحدات تخزين الوظائف وإعداداتها، ويستعيدها إلى المجموعة نفسها أو إلى مجموعة أخرى.' } },
        { p: 'portworx-dr', how: { en: 'Portworx Disaster Recovery replicates eligible volumes to a second cluster and runs the recovery workflow the operator has configured, subject to mode, licensing and prerequisites.', ar: 'ينسخ Portworx Disaster Recovery وحدات التخزين المؤهلة إلى مجموعة ثانية وينفّذ مسار التعافي الذي ضبطه المشغل، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      value: [
        { en: 'Network functions keep their data when pods move or nodes fail', ar: 'تحتفظ وظائف الشبكة ببياناتها عند انتقال الحاويات أو تعطل العقد' },
        { en: 'A tested path to bring functions up on a second cluster', ar: 'مسار مُختبر لتشغيل الوظائف على مجموعة ثانية' }
      ],
      note: { en: 'The network functions and their vendors are the operator’s choice; Everpure provides the data infrastructure.', ar: 'اختيار وظائف الشبكة ومورديها يعود إلى المشغل، وتوفر Everpure بنية البيانات.' } },

    { id: 'telecom-03', kind: 'proposed', icon: 'list', products: ['flasharray-x', 'flasharray-xl', 'activecluster', 'evergreen'],
      title: { en: 'OSS/BSS Modernisation', ar: 'تحديث أنظمة دعم العمليات والأعمال (OSS/BSS)' },
      summary: { en: 'Improved transaction and service availability.', ar: 'تحسين إتاحة المعاملات والخدمات.' },
      challenge: { en: 'Maintain billing, provisioning and service assurance systems. Charging has to keep pace with every session and billing runs have to finish on schedule, while many operators rebuild these systems around large databases that stay at their heart.', ar: 'الحفاظ على أنظمة الفوترة والتجهيز وضمان الخدمة. إذ يجب أن يواكب الاحتساب كل جلسة وأن تنتهي دورات الفوترة في موعدها، في حين يعيد كثير من المشغلين بناء هذه الأنظمة حول قواعد بيانات كبيرة تبقى في قلبها.' },
      requirements: [
        { en: 'Transactional database performance', ar: 'أداء عالٍ لقواعد البيانات التشغيلية' },
        { en: 'Redundant application architecture', ar: 'بنية تطبيقات متكررة المكونات' },
        { en: 'Upgrades and hardware refreshes planned without long service windows', ar: 'ترقيات وتحديثات للأجهزة مخطط لها دون نوافذ توقف طويلة' },
        { en: 'Copies of production data for testing new releases', ar: 'نسخ من بيانات الإنتاج لاختبار الإصدارات الجديدة' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'FlashArray//X runs the charging, billing and customer databases that need consistently low latency, with space-efficient copies for testing.', ar: 'يشغّل FlashArray//X قواعد بيانات الاحتساب والفوترة والعملاء التي تحتاج إلى زمن استجابة منخفض وثابت، مع نسخ موفرة للمساحة لأغراض الاختبار.' } },
        { p: 'flasharray-xl', how: { en: 'FlashArray//XL suits the largest consolidated OSS/BSS estates, where scale and performance justify it after sizing.', ar: 'يناسب FlashArray//XL أكبر بيئات OSS/BSS الموحدة، حين يبرر الحجم والأداء ذلك بعد دراسة التحجيم.' } },
        { p: 'activecluster', how: { en: 'ActiveCluster replicates synchronously between two arrays at metro distance, so storage stays available if one array or site is lost. Application continuity also depends on the database and application design.', ar: 'ينسخ ActiveCluster البيانات بشكل متزامن بين مصفوفتين على مسافة حضرية، فيبقى التخزين متاحاً إذا فُقدت إحدى المصفوفتين أو أحد الموقعين. وتعتمد استمرارية التطبيقات أيضاً على تصميم قواعد البيانات والتطبيقات.' } },
        { p: 'evergreen', how: { en: 'Evergreen architecture and subscriptions are designed for controller and capacity upgrades without migrating data; contract and service terms apply.', ar: 'صُممت بنية Evergreen واشتراكاتها لترقية وحدات التحكم والسعة دون ترحيل البيانات، وتسري شروط العقد والخدمة.' } },
        { p: 'safemode', add: true, how: { en: 'Billing and customer databases are a prime ransomware target. SafeMode protected snapshots add a recovery layer on the same arrays, alongside independent backups.', ar: 'تُعد قواعد بيانات الفوترة والعملاء هدفاً رئيسياً لبرامج الفدية. وتضيف لقطات SafeMode المحمية طبقة تعافٍ على المصفوفات نفسها، إلى جانب النسخ الاحتياطية المستقلة.' } }
      ],
      value: [
        { en: 'Billing runs finish within their window, and charging keeps pace with traffic', ar: 'تنتهي دورات الفوترة ضمن نافذتها، ويواكب الاحتساب حركة البيانات' },
        { en: 'Platform upgrades planned without long outages for subscribers', ar: 'ترقيات للمنصة مخطط لها دون انقطاعات طويلة للمشتركين' }
      ] },

    { id: 'telecom-04', kind: 'proposed', icon: 'pulse', portworx: true, products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'AI-Powered Network Operations (AIOps)', ar: 'عمليات الشبكة المدعومة بالذكاء الاصطناعي (AIOps)' },
      summary: { en: 'Scalable AI and network analytics infrastructure.', ar: 'بنية قابلة للتوسع للذكاء الاصطناعي وتحليلات الشبكة.' },
      challenge: { en: 'Analyse network telemetry and anomalies. Operators train and run their own models on telemetry to detect anomalies, predict faults and plan capacity. The models need large, recent data sets, and engineers must be able to trace what the models saw.', ar: 'تحليل بيانات القياس عن بعد للشبكة والحالات الشاذة. يدرّب المشغلون نماذجهم ويشغلونها على بيانات القياس لرصد الحالات الشاذة والتنبؤ بالأعطال وتخطيط السعة، وتحتاج النماذج إلى مجموعات بيانات كبيرة وحديثة، ويجب أن يتمكن المهندسون من تتبع البيانات التي اعتمدت عليها.' },
      requirements: [
        { en: 'Parallel historical data access', ar: 'وصول متوازٍ إلى البيانات التاريخية' },
        { en: 'GPU compute', ar: 'حوسبة بوحدات معالجة الرسوميات' },
        { en: 'Persistent AI services', ar: 'خدمات ذكاء اصطناعي دائمة' },
        { en: 'Sustained ingest of streaming telemetry', ar: 'استقبال متواصل لبيانات القياس المتدفقة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'FlashBlade//S takes in telemetry and serves months of history to training and inference in parallel, from one file and object platform.', ar: 'يستقبل FlashBlade//S بيانات القياس ويقدّم أشهراً من البيانات التاريخية للتدريب والاستدلال بالتوازي، من منصة واحدة للملفات والكائنات.' } },
        { p: 'airi', how: { en: 'AIRI combines Everpure storage with supported third-party GPU compute and networking as integrated AI infrastructure; the configuration is chosen per deployment.', ar: 'يجمع AIRI تخزين Everpure مع حوسبة رسوميات وشبكات مدعومة من أطراف أخرى في بنية متكاملة للذكاء الاصطناعي، ويُحدَّد التكوين لكل تطبيق.' } },
        { p: 'portworx', how: { en: 'Portworx provides persistent volumes for the operator’s containerised AI and analytics services on Kubernetes, such as pipelines, feature stores and vector databases.', ar: 'يوفر Portworx وحدات تخزين دائمة لخدمات الذكاء الاصطناعي والتحليلات المعبأة في حاويات لدى المشغل على Kubernetes، مثل مسارات البيانات ومخازن الخصائص وقواعد البيانات المتجهية.' } }
      ],
      value: [
        { en: 'Models train on recent data without copying it between systems', ar: 'تُدرَّب النماذج على بيانات حديثة دون نسخها بين الأنظمة' },
        { en: 'Engineers get earlier warnings, and keep the final say', ar: 'يحصل المهندسون على تنبيهات مبكرة، ويبقى القرار النهائي لهم' }
      ],
      note: { en: 'The models and the operational decisions are the operator’s; Everpure provides the data infrastructure.', ar: 'النماذج والقرارات التشغيلية تعود إلى المشغل، وتوفر Everpure بنية البيانات.' } },

    { id: 'telecom-05', kind: 'proposed', icon: 'sites', portworx: true, products: ['portworx-edge', 'flasharray'],
      title: { en: 'Telecom Edge Computing & IoT', ar: 'الحوسبة الطرفية وإنترنت الأشياء في الاتصالات' },
      summary: { en: 'Simplified distributed application data management.', ar: 'إدارة مبسطة لبيانات التطبيقات الموزعة.' },
      challenge: { en: 'Manage distributed workloads and data at edge sites. Low-latency services such as user plane functions, video analytics, IoT platforms and private 5G run close to customers at many small sites with no local IT staff.', ar: 'إدارة أحمال العمل والبيانات الموزعة في المواقع الطرفية. فالخدمات منخفضة زمن الاستجابة، مثل وظائف مستوى المستخدم وتحليلات الفيديو ومنصات إنترنت الأشياء وشبكات 5G الخاصة، تعمل قرب العملاء في مواقع صغيرة كثيرة بلا فرق تقنية محلية.' },
      requirements: [
        { en: 'Local persistent storage', ar: 'تخزين دائم محلي' },
        { en: 'Constrained footprint', ar: 'مساحة وتجهيزات محدودة' },
        { en: 'Intermittent-connectivity planning', ar: 'تخطيط لانقطاع الاتصال المتقطع' },
        { en: 'Central policy, monitoring and backup for many sites', ar: 'سياسات ومراقبة ونسخ احتياطي مركزية لعدد كبير من المواقع' }
      ],
      fit: [
        { p: 'portworx-edge', how: { en: 'Portworx Edge provides software-defined Kubernetes storage on small edge clusters, run with the same policies at every site.', ar: 'يوفر Portworx Edge تخزيناً معرّفاً بالبرمجيات لـ Kubernetes على المجموعات الطرفية الصغيرة، ويُشغَّل بالسياسات نفسها في كل موقع.' } },
        { p: 'flasharray', how: { en: 'Where a regional or larger edge site justifies a shared array, FlashArray holds local data and backups. The model is chosen by sizing.', ar: 'حين يبرر موقع إقليمي أو طرفي أكبر وجود مصفوفة مشتركة، يحتفظ FlashArray بالبيانات المحلية والنسخ الاحتياطية، ويُحدَّد الطراز وفق دراسة التحجيم.' } }
      ],
      value: [
        { en: 'Edge services deploy the same way at every site', ar: 'تُنشر الخدمات الطرفية بالطريقة نفسها في كل موقع' },
        { en: 'Fewer site visits to manage and restore edge data', ar: 'زيارات ميدانية أقل لإدارة بيانات المواقع الطرفية واستعادتها' }
      ] },

    { id: 'telecom-06', kind: 'proposed', icon: 'globe', portworx: true, products: ['flasharray', 'flashblade', 'portworx', 'fusion', 'airi'],
      title: { en: 'Telco Cloud & Sovereign AI Services', ar: 'سحابة المشغل وخدمات الذكاء الاصطناعي السيادية' },
      summary: { en: 'Infrastructure supporting new managed services.', ar: 'بنية تحتية تدعم خدمات مُدارة جديدة.' },
      challenge: { en: 'Provide managed enterprise cloud and locally governed AI offerings. Operators sell cloud, data centre and AI services to customers who must keep data in the country, with clear service classes per tenant and capacity that follows demand.', ar: 'تقديم خدمات سحابية مُدارة للمؤسسات وعروض ذكاء اصطناعي تخضع لحوكمة محلية. إذ يبيع المشغلون خدمات السحابة ومراكز البيانات والذكاء الاصطناعي لعملاء يجب أن تبقى بياناتهم داخل الدولة، بفئات خدمة واضحة لكل مستأجر وسعة تتبع الطلب.' },
      requirements: [
        { en: 'Tenant isolation', ar: 'عزل المستأجرين' },
        { en: 'GPU data throughput', ar: 'إنتاجية بيانات تواكب وحدات معالجة الرسوميات' },
        { en: 'Policy provisioning and persistent volumes', ar: 'تجهيز قائم على السياسات ووحدات تخزين دائمة' },
        { en: 'Customer data kept on infrastructure in the country', ar: 'بقاء بيانات العملاء على بنية تحتية داخل الدولة' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'FlashArray hosts tenants’ virtual machines and databases on block storage with per-tenant isolation. The model is chosen by sizing.', ar: 'يستضيف FlashArray الأجهزة الافتراضية وقواعد البيانات للمستأجرين على تخزين كتل مع عزل لكل مستأجر، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'FlashBlade provides file and object storage for tenants’ unstructured data and AI data sets. The model is chosen by sizing.', ar: 'يوفر FlashBlade تخزين الملفات والكائنات لبيانات المستأجرين غير المهيكلة ومجموعات بيانات الذكاء الاصطناعي، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx', how: { en: 'Portworx provides persistent volumes for the container platforms the operator offers to tenants.', ar: 'يوفر Portworx وحدات تخزين دائمة لمنصات الحاويات التي يقدمها المشغل للمستأجرين.' } },
        { p: 'fusion', how: { en: 'Everpure Fusion applies service classes and placement policies across arrays and data centres, so tenants are provisioned from a catalogue.', ar: 'يطبق Everpure Fusion فئات الخدمة وسياسات التوزيع عبر المصفوفات ومراكز البيانات، فيُجهَّز المستأجرون من قائمة خدمات جاهزة.' } },
        { p: 'airi', how: { en: 'AIRI combines Everpure storage with supported third-party GPU compute for the operator’s sovereign AI services; the configuration is chosen per deployment.', ar: 'يجمع AIRI تخزين Everpure مع حوسبة رسوميات مدعومة من أطراف أخرى لخدمات الذكاء الاصطناعي السيادية لدى المشغل، ويُحدَّد التكوين لكل تطبيق.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Context and governance for eligible enterprise AI services: discovering and classifying the data tenants bring. It does not replace application authorisation.', ar: 'سياق وحوكمة لخدمات الذكاء الاصطناعي المؤسسية المؤهلة، عبر اكتشاف البيانات التي يجلبها المستأجرون وتصنيفها، ولا يحل محل صلاحيات التطبيقات.' } }
      ],
      value: [
        { en: 'New tenants onboarded from a catalogue of service classes', ar: 'إضافة المستأجرين الجدد من قائمة فئات خدمة جاهزة' },
        { en: 'Customer data and AI workloads stay on infrastructure in the country', ar: 'تبقى بيانات العملاء وأحمال الذكاء الاصطناعي على بنية تحتية داخل الدولة' }
      ] },

    { id: 'telecom-07', kind: 'proposed', icon: 'flame', products: ['directflash', 'evergreen', 'flasharray', 'flashblade'],
      title: { en: 'Sustainable Data Centre Consolidation', ar: 'دمج مراكز البيانات بكفاءة واستدامة' },
      summary: { en: 'Potential efficiency and operational simplicity.', ar: 'كفاءة محتملة وبساطة في التشغيل.' },
      challenge: { en: 'Reduce power, footprint and lifecycle complexity. Energy is one of an operator’s largest costs, and many still run storage spread across leased and ageing facilities. Consolidating it is a chance to cut power, space and cooling, provided the migration does not disrupt customer services.', ar: 'خفض استهلاك الطاقة والمساحة وتعقيد دورة حياة الأجهزة. فالطاقة من أكبر تكاليف المشغل، ولا يزال كثير من المشغلين يوزعون التخزين على مرافق مستأجرة وقديمة. ويتيح دمجها فرصة لخفض الطاقة والمساحة والتبريد، شرط ألا يعطّل الترحيل خدمات العملاء.' },
      requirements: [
        { en: 'Workload consolidation', ar: 'دمج أحمال العمل' },
        { en: 'Energy measurement', ar: 'قياس استهلاك الطاقة' },
        { en: 'Non-disruptive lifecycle plan', ar: 'خطة لدورة الحياة دون تعطيل' },
        { en: 'A measured baseline of today’s power, space and cooling', ar: 'خط أساس مُقاس للطاقة والمساحة والتبريد الحالية' }
      ],
      fit: [
        { p: 'directflash', how: { en: 'DirectFlash manages raw flash directly for dense capacity in fewer rack units; efficiency benefits depend on the workload and the baseline replaced.', ar: 'تدير DirectFlash ذاكرة الفلاش مباشرة لتوفير سعة عالية الكثافة في وحدات رفوف أقل، وتعتمد مكاسب الكفاءة على الحمل وعلى ما تحل محله.' } },
        { p: 'evergreen', how: { en: 'Evergreen is designed to refresh controllers and capacity in place, so the consolidated estate is not rebuilt every few years; contract terms apply.', ar: 'صُممت Evergreen لتحديث وحدات التحكم والسعة في مكانها، فلا يُعاد بناء البيئة الموحدة كل بضع سنوات، وتسري شروط العقد.' } },
        { p: 'flasharray', how: { en: 'FlashArray consolidates block workloads such as databases and virtual machines onto fewer arrays. The model is chosen by sizing.', ar: 'يدمج FlashArray أحمال الكتل، مثل قواعد البيانات والأجهزة الافتراضية، على عدد أقل من المصفوفات، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'FlashBlade consolidates file and object data, such as telemetry, logs and backups, onto one scale-out platform. The model is chosen by sizing.', ar: 'يدمج FlashBlade بيانات الملفات والكائنات، مثل بيانات القياس والسجلات والنسخ الاحتياطية، على منصة واحدة قابلة للتوسع أفقياً، ويُحدَّد الطراز وفق دراسة التحجيم.' } }
      ],
      value: [
        { en: 'Potential reductions in power, space and cooling, measured against the operator’s own baseline', ar: 'خفض محتمل في الطاقة والمساحة والتبريد، يُقاس مقارنة بخط الأساس لدى المشغل' },
        { en: 'Fewer platforms to run and refresh', ar: 'منصات أقل للتشغيل والتحديث' }
      ] },

    { id: 'telecom-08', kind: 'proposed', icon: 'shield', portworx: true, products: ['safemode', 'activecluster', 'activedr', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Telecom Cyber Resilience & Business Continuity', ar: 'المرونة السيبرانية واستمرارية الأعمال في الاتصالات' },
      summary: { en: 'Improved recoverability.', ar: 'قدرة أفضل على التعافي.' },
      challenge: { en: 'Protect subscriber data and critical applications. If ransomware or a site incident reaches billing, customer or operations systems, the operator has to keep the network running and restore from copies it can trust, for virtual machines, databases and containers alike.', ar: 'حماية بيانات المشتركين والتطبيقات الحيوية. فإذا وصلت برامج الفدية أو حادثة في أحد المواقع إلى أنظمة الفوترة أو العملاء أو العمليات، يجب أن يحافظ المشغل على عمل الشبكة وأن يستعيد من نسخ يمكنه الوثوق بها، للأجهزة الافتراضية وقواعد البيانات والحاويات على حد سواء.' },
      requirements: [
        { en: 'Protected backups', ar: 'نسخ احتياطية محمية' },
        { en: 'Storage replication', ar: 'نسخ متماثل على مستوى التخزين' },
        { en: 'Kubernetes recovery plans', ar: 'خطط تعافٍ لبيئات Kubernetes' },
        { en: 'Recovery tested regularly, in an isolated environment where possible', ar: 'اختبار التعافي بانتظام، في بيئة معزولة حيثما أمكن' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'SafeMode keeps protected snapshots that cannot be deleted or altered through normal administrative access, subject to platform and configuration. It complements independent backups.', ar: 'يحتفظ SafeMode بلقطات محمية لا يمكن حذفها أو تعديلها عبر صلاحيات الإدارة المعتادة، وفق المنصة والإعدادات، وهو مكمّل للنسخ الاحتياطية المستقلة.' } },
        { p: 'activecluster', how: { en: 'ActiveCluster replicates synchronously between two arrays at metro distance for storage-layer availability; application continuity depends on the complete stack.', ar: 'ينسخ ActiveCluster البيانات بشكل متزامن بين مصفوفتين على مسافة حضرية لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على الحزمة بأكملها.' } },
        { p: 'activedr', how: { en: 'ActiveDR replicates FlashArray data asynchronously to a remote site for recovery; actual recovery points and times depend on the deployment.', ar: 'ينسخ ActiveDR بيانات FlashArray بشكل غير متزامن إلى موقع بعيد لأغراض التعافي، وتعتمد نقاط التعافي وأزمنته الفعلية على التطبيق.' } },
        { p: 'portworx-backup', how: { en: 'Portworx Backup backs up containerised applications with their volumes and configuration, and restores them to a chosen cluster.', ar: 'ينسخ Portworx Backup التطبيقات المعبأة في حاويات احتياطياً مع وحدات تخزينها وإعداداتها، ويستعيدها إلى المجموعة المختارة.' } },
        { p: 'portworx-dr', how: { en: 'Portworx Disaster Recovery runs configured cross-cluster recovery for eligible Kubernetes applications, subject to mode, licensing and prerequisites.', ar: 'ينفّذ Portworx Disaster Recovery تعافياً مضبوطاً بين المجموعات لتطبيقات Kubernetes المؤهلة، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Orchestrated cyber recovery for eligible VMware and FlashArray workloads, including isolated recovery environments. It is separate from Portworx Disaster Recovery.', ar: 'تعافٍ سيبراني منسق لأحمال VMware وFlashArray المؤهلة، يشمل بيئات تعافٍ معزولة، وهو منفصل عن Portworx Disaster Recovery.' } }
      ],
      value: [
        { en: 'Recovery starts from protected copies, whatever the attacker changed in production', ar: 'ينطلق التعافي من نسخ محمية، أياً كان ما غيّره المهاجم في بيئة الإنتاج' },
        { en: 'One recovery approach across arrays, virtual machines and Kubernetes', ar: 'نهج تعافٍ واحد عبر المصفوفات والأجهزة الافتراضية وKubernetes' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (the CM scenario)
     Two Kubernetes clusters side by side, each with Portworx, under a band for the service and its
     traffic. Coordinates are in a 1000 × 560 box (mirrored in Arabic). */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'telecom-02',
    title: { en: 'Kubernetes application disaster recovery', ar: 'التعافي من الكوارث لتطبيقات Kubernetes' },
    scenario: { en: 'An eligible stateful network service runs on a primary Kubernetes cluster. Follow how Portworx keeps a recovery copy on a secondary cluster, and how the service is brought up and checked there in a simulated incident.', ar: 'تعمل خدمة شبكة مؤهلة ذات حالة على مجموعة Kubernetes رئيسية. تابع كيف يحتفظ Portworx بنسخة للتعافي على مجموعة ثانوية، وكيف تُشغَّل الخدمة هناك ويُتحقق منها في حادثة محاكاة.' },
    zones: [
      { label: { en: 'Service traffic', ar: 'حركة الخدمة' }, tone: 'plain', x: 20, y: 4, w: 960, h: 136 },
      { label: { en: 'Primary site: Kubernetes cluster', ar: 'الموقع الرئيسي: مجموعة Kubernetes' }, tone: 'site', x: 20, y: 160, w: 370, h: 345 },
      { label: { en: 'Recovery site: Kubernetes cluster', ar: 'موقع التعافي: مجموعة Kubernetes' }, tone: 'protect', x: 610, y: 160, w: 370, h: 345 }
    ],
    nodes: [
      { id: 'service', kind: 'app', icon: 'network', x: 205, y: 80,
        name: { en: 'Stateful telecom app', ar: 'تطبيق اتصالات ذو حالة' }, sub: { en: 'Eligible CNF or service', ar: 'وظيفة شبكة أو خدمة مؤهلة' },
        role: { en: 'An eligible CNF or service workload that keeps state, such as session or subscriber data. It belongs to the operator and its network vendors.', ar: 'وظيفة شبكة سحابية أصلية أو خدمة مؤهلة تحتفظ بحالة، مثل بيانات الجلسات أو المشتركين، وهي ملك للمشغل ولموردي الشبكة لديه.' },
        holds: { en: 'Session and service state, written to persistent volumes', ar: 'حالة الجلسات والخدمة، تُكتب في وحدات تخزين دائمة' } },
      { id: 'verify', kind: 'app', icon: 'check', x: 795, y: 80,
        name: { en: 'Service verification', ar: 'التحقق من الخدمة' }, sub: { en: 'Checks before traffic', ar: 'فحوص قبل تحويل الحركة' },
        role: { en: 'The operator’s checks validate application state and then redirect traffic, under the control of authorised engineers.', ar: 'تتحقق فحوص المشغل من حالة التطبيق ثم تعيد توجيه الحركة، تحت إشراف مهندسين مخولين.' },
        holds: { en: 'Health checks and routing decisions, owned by the operator', ar: 'فحوص السلامة وقرارات التوجيه، وهي ملك للمشغل' } },
      { id: 'cluster', kind: 'compute', icon: 'grid', x: 205, y: 300,
        name: { en: 'Primary Kubernetes', ar: 'Kubernetes الرئيسية' }, sub: { en: 'Production cluster', ar: 'مجموعة الإنتاج' },
        role: { en: 'Runs the application pods and their persistent volumes at the primary site.', ar: 'تشغّل حاويات التطبيق ووحدات تخزينه الدائمة في الموقع الرئيسي.' },
        holds: { en: 'Application pods and persistent volume claims', ar: 'حاويات التطبيق وطلبات وحدات التخزين الدائمة' } },
      { id: 'px', kind: 'portworx', icon: 'layers', x: 205, y: 450, products: ['portworx-enterprise'],
        name: { en: 'Portworx Enterprise', ar: 'Portworx Enterprise' }, sub: { en: 'Persistent data management', ar: 'إدارة البيانات الدائمة' },
        role: { en: 'Provides and manages the persistent volumes the application writes to, with replication and snapshots configured per workload.', ar: 'يوفر وحدات التخزين الدائمة التي يكتب فيها التطبيق ويديرها، مع نسخ متماثل ولقطات تُضبط لكل حمل.' },
        holds: { en: 'The application’s volumes at the primary site', ar: 'وحدات تخزين التطبيق في الموقع الرئيسي' } },
      { id: 'dr', kind: 'portworx', icon: 'sites', x: 795, y: 450, products: ['portworx-dr'],
        name: { en: 'Portworx DR', ar: 'Portworx DR' }, sub: { en: 'Configured recovery workflow', ar: 'مسار تعافٍ مضبوط' },
        role: { en: 'Replicates eligible volumes and application configuration to the secondary cluster, and runs the recovery workflow the operator configured, subject to mode, licensing and prerequisites.', ar: 'ينسخ وحدات التخزين المؤهلة وإعدادات التطبيق إلى المجموعة الثانوية، وينفّذ مسار التعافي الذي ضبطه المشغل، وفق النمط والترخيص والمتطلبات المسبقة.' },
        holds: { en: 'Replicated volumes and the recovery plan', ar: 'وحدات التخزين المنسوخة وخطة التعافي' } },
      { id: 'secondary', kind: 'compute', icon: 'grid', x: 795, y: 300,
        name: { en: 'Secondary Kubernetes', ar: 'Kubernetes الثانوية' }, sub: { en: 'Recovery cluster', ar: 'مجموعة التعافي' },
        role: { en: 'Holds the recovery resources and target volumes, ready to start the application when the recovery plan is run.', ar: 'تحتفظ بموارد التعافي ووحدات التخزين المستهدفة، جاهزة لتشغيل التطبيق عند تنفيذ خطة التعافي.' },
        holds: { en: 'Recovery resources and target volumes', ar: 'موارد التعافي ووحدات التخزين المستهدفة' } }
    ],
    edges: [
      { id: 'e1', from: 'service', to: 'cluster', label: { en: 'App traffic', ar: 'حركة التطبيق' } },
      { id: 'e2', from: 'cluster', to: 'px', label: { en: 'Persistent volumes', ar: 'وحدات تخزين دائمة' } },
      { id: 'e3', from: 'px', to: 'dr', label: { en: 'Configured protection', ar: 'حماية مضبوطة' } },
      { id: 'e4', from: 'dr', to: 'secondary', label: { en: 'Replicated data and recovery', ar: 'بيانات منسوخة وتعافٍ' } },
      { id: 'e5', from: 'secondary', to: 'verify', label: { en: 'Service checks', ar: 'فحوص الخدمة' } },
      { id: 'e6', from: 'verify', to: 'service', label: { en: 'Controlled service routing', ar: 'توجيه منضبط للخدمة' } }
    ],
    steps: [
      { title: { en: 'Run stateful application', ar: 'تشغيل التطبيق ذي الحالة' },
        text: { en: 'The app operates on Kubernetes using persistent volumes. Portworx Enterprise provides those volumes at the primary site, so the app keeps its state when pods restart or move between nodes.', ar: 'يعمل التطبيق على Kubernetes مستخدماً وحدات تخزين دائمة، يوفرها Portworx Enterprise في الموقع الرئيسي، فيحتفظ التطبيق بحالته عند إعادة تشغيل الحاويات أو انتقالها بين العقد.' },
        nodes: ['service', 'cluster', 'px'], edges: ['e1', 'e2'] },
      { title: { en: 'Maintain recovery readiness', ar: 'الحفاظ على الجاهزية للتعافي' },
        text: { en: 'Configured Portworx DR replicates eligible data to the secondary cluster, according to the mode and schedule the operator has chosen.', ar: 'ينسخ Portworx DR المضبوط البيانات المؤهلة إلى المجموعة الثانوية، وفق النمط والجدول اللذين اختارهما المشغل.' },
        nodes: ['px', 'dr', 'secondary'], edges: ['e3', 'e4'] },
      { title: { en: 'Simulate primary failure', ar: 'محاكاة تعطل الموقع الرئيسي' },
        text: { en: 'In this simulation the primary cluster is lost. The incident triggers the approved recovery plan; no live systems are changed.', ar: 'في هذه المحاكاة تُفقد المجموعة الرئيسية، فتبدأ خطة التعافي المعتمدة، دون أي تغيير على الأنظمة الحية.' },
        nodes: ['cluster', 'dr'], edges: [] },
      { title: { en: 'Recover and validate', ar: 'التعافي والتحقق' },
        text: { en: 'Bring up the app at the secondary site and verify its state before restoring traffic. Engineers decide when the service is routed to the recovered cluster.', ar: 'يُشغَّل التطبيق في الموقع الثانوي ويُتحقق من حالته قبل إعادة الحركة إليه، ويقرر المهندسون متى تُوجَّه الخدمة إلى المجموعة المستعادة.' },
        nodes: ['secondary', 'verify', 'service'], edges: ['e5', 'e6'] }
    ],
    limitations: { en: 'This shows one eligible stateful application, not the entire 5G core. The disaster recovery mode, licensing and supported versions are chosen and validated for each deployment, as are the network and traffic routing. Failover is not automatic in this walkthrough, and recovery objectives depend on the design.', ar: 'يعرض هذا المخطط تطبيقاً واحداً مؤهلاً ذا حالة، لا نواة 5G بأكملها. ويُحدَّد نمط التعافي من الكوارث والترخيص والإصدارات المدعومة ويُتحقق منها لكل تطبيق، وكذلك الشبكة وتوجيه الحركة. ولا يتم التحويل تلقائياً في هذا العرض، وتعتمد أهداف التعافي على التصميم.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (telecommunications operators, all direct) */
  const STORIES = [
    { id: 't-mobile', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'T-Mobile', ar: 'T-Mobile' },
      title: { en: 'Accelerating application development with Portworx', ar: 'تسريع تطوير التطبيقات مع Portworx' },
      products: ['portworx'],
      productsNote: { en: 'Listed on the story as Portworx.', ar: 'مدرج في القصة: Portworx.' },
      challenge: { en: 'After embracing Kubernetes, T-Mobile needed a simple way to store stateful data safely and carry out routine maintenance without affecting developers, for both containers and virtual machines, reliably and at scale.', ar: 'بعد تبني Kubernetes، احتاجت T-Mobile إلى طريقة بسيطة لتخزين البيانات ذات الحالة بأمان وإجراء الصيانة الدورية دون التأثير على المطورين، للحاويات والأجهزة الافتراضية معاً، بموثوقية وعلى نطاق واسع.' },
      solution: { en: 'Portworx provides persistent storage for stateful applications across a development environment of several hundred clusters and tens of thousands of nodes, on virtualised environments and bare metal. Developers simply pick a storage class for containers or VMs.', ar: 'يوفر Portworx تخزيناً دائماً للتطبيقات ذات الحالة عبر بيئة تطوير تضم عدة مئات من المجموعات وعشرات الآلاف من العقد، في البيئات الافتراضية والخوادم المادية، ويكتفي المطورون باختيار فئة التخزين للحاويات أو الأجهزة الافتراضية.' },
      results: [
        { en: 'A scalable development environment with several hundred clusters, tens of thousands of nodes', ar: 'بيئة تطوير قابلة للتوسع تضم عدة مئات من المجموعات وعشرات الآلاف من العقد', src: 'ep-t-mobile' },
        { en: 'Provides highly reliable data platform even during maintenance', ar: 'منصة بيانات عالية الموثوقية حتى أثناء الصيانة', src: 'px-t-mobile' },
        { en: 'Reduces replicas without slowing down storage workloads', ar: 'تقليل عدد النسخ المتماثلة دون إبطاء أحمال التخزين', src: 'px-t-mobile' },
        { en: 'Enables thousands of T-Mobile developers to use Portworx every day with little documentation', ar: 'يستخدم آلاف المطورين في T-Mobile منصة Portworx يومياً مع حد أدنى من التوثيق', src: 'px-t-mobile' },
        { en: '“The majority of our applications now run within Kubernetes”, according to T-Mobile’s platform architect', ar: '«تعمل غالبية تطبيقاتنا الآن داخل Kubernetes»، بحسب مهندس المنصات في T-Mobile', src: 'ep-t-mobile' }
      ],
      relevance: { en: 'A national 5G operator running most of its applications on Kubernetes with Portworx: the data foundation for cloud-native network and IT services.', ar: 'مشغل وطني لشبكات 5G يشغّل معظم تطبيقاته على Kubernetes مع Portworx، وهو أساس البيانات للخدمات السحابية الأصلية في الشبكة وتقنية المعلومات.' },
      src: ['ep-t-mobile', 'px-t-mobile'] },

    { id: 'kpn', kind: 'documented', scope: 'direct', date: '2021-09-09', portworx: true, region: { en: 'Europe (Netherlands)', ar: 'أوروبا (هولندا)' },
      customer: { en: 'KPN', ar: 'KPN' },
      title: { en: 'A sovereign, self-service Kubernetes platform with replication between clusters', ar: 'منصة Kubernetes سيادية بخدمة ذاتية ونسخ متماثل بين المجموعات' },
      products: ['portworx'],
      productsNote: { en: 'Listed on the stories as Portworx.', ar: 'مدرج في القصص: Portworx.' },
      challenge: { en: 'KPN serves internal developers and external customers on its own on-premises Kubernetes platform, including demanding database workloads. Its early, homegrown storage made backup and restore manual: restoring even small amounts of data meant restoring whole virtual machines, and customers had to call the KPN team.', ar: 'تخدم KPN مطوريها الداخليين وعملاءها الخارجيين على منصة Kubernetes خاصة بها داخل مقارها، بما في ذلك أحمال قواعد بيانات كثيفة. وكانت أدوات التخزين الداخلية الأولى تجعل النسخ الاحتياطي والاستعادة يدويين: فاستعادة كمية صغيرة من البيانات كانت تعني استعادة أجهزة افتراضية كاملة، وكان على العملاء الاتصال بفريق KPN.' },
      solution: { en: 'Portworx is the single storage layer across KPN’s Kubernetes clusters, with self-service data protection and storage provisioning on infrastructure KPN controls. KPN runs a pair of full Kubernetes clusters with Portworx managing replication between them.', ar: 'أصبح Portworx طبقة التخزين الموحدة عبر مجموعات Kubernetes لدى KPN، مع حماية للبيانات وتجهيز للتخزين بالخدمة الذاتية على بنية تتحكم بها KPN. وتشغّل KPN مجموعتي Kubernetes كاملتين يتولى Portworx النسخ المتماثل بينهما.' },
      results: [
        { en: 'Reduced restore times from hours or days down to just minutes', ar: 'تقليص أزمنة الاستعادة من ساعات أو أيام إلى دقائق معدودة', src: 'px-kpn' },
        { en: 'Customers manage their own backups and storage provisioning without KPN intervention', ar: 'يدير العملاء نسخهم الاحتياطية وتجهيز التخزين بأنفسهم دون تدخل من KPN', src: 'px-kpn' },
        { en: 'Delivers faster recovery time with replication between two clusters', ar: 'وقت تعافٍ أسرع بفضل النسخ المتماثل بين مجموعتين', src: 'ep-kpn' },
        { en: 'Simplifies backups with the ability to backup single data volumes', ar: 'نسخ احتياطي أبسط مع إمكانية نسخ وحدات بيانات منفردة', src: 'ep-kpn' },
        { en: 'Customers can double storage capacity with a click', ar: 'يمكن للعملاء مضاعفة سعة التخزين بنقرة واحدة', src: 'ep-kpn' }
      ],
      relevance: { en: 'An operator running sovereign customer services on Kubernetes, with Portworx replication between two clusters: the pattern shown in this page’s architecture.', ar: 'مشغل يقدّم خدمات سيادية لعملائه على Kubernetes مع نسخ متماثل عبر Portworx بين مجموعتين، وهو النمط المعروض في مخطط هذه الصفحة.' },
      src: ['px-kpn', 'ep-kpn', 'ep-kpn-blog'] },

    { id: '5g-networks', kind: 'documented', scope: 'direct', date: null, region: { en: 'Australia', ar: 'أستراليا' },
      customer: { en: '5G Networks', ar: '5G Networks' },
      title: { en: 'Consolidating data centres for top performance', ar: 'دمج مراكز البيانات لتحقيق أفضل أداء' },
      products: [],
      productsNote: { en: 'The customer page does not name the products used. The downloadable case study lists FlashArray//X and Pure1.', ar: 'لا تذكر صفحة العميل المنتجات المستخدمة، فيما تذكر دراسة الحالة القابلة للتنزيل منتجَي FlashArray//X وPure1.' },
      challenge: { en: 'A licensed carrier serving corporate and government clients across Australia, 5G Networks decided to consolidate two leased data centres into one built-for-purpose facility. It had to set up the new data centre while minimising customer impact, reduce the environmental impact of its data centres and spend less time managing storage manually.', ar: 'قررت 5G Networks، وهي مشغل اتصالات مرخص يخدم الشركات والجهات الحكومية في أنحاء أستراليا، دمج مركزي بيانات مستأجرين في منشأة واحدة مصممة لهذا الغرض. وكان عليها إنشاء مركز البيانات الجديد بأقل أثر على العملاء، وخفض الأثر البيئي لمراكز بياناتها، وتقليل الوقت المخصص للإدارة اليدوية للتخزين.' },
      solution: { en: 'As part of the consolidation, 5G Networks adopted Everpure, migrating 1.5 petabytes of data and thousands of live customer services to the new facility while reducing its storage footprint, power consumption and management burden.', ar: 'في إطار عملية الدمج، اعتمدت 5G Networks على Everpure، فرحّلت 1.5 بيتابايت من البيانات وآلاف خدمات العملاء العاملة إلى المنشأة الجديدة، مع تقليص مساحة التخزين واستهلاك الطاقة وعبء الإدارة.' },
      results: [
        { en: 'Migrated 1.5 petabytes of data in half the expected time', ar: 'ترحيل 1.5 بيتابايت من البيانات في نصف الوقت المتوقع', src: 'ep-5g-networks' },
        { en: 'Decreased rack footprint by 65%, reducing power and cooling', ar: 'خفض المساحة المشغولة في الرفوف بنسبة 65%، مع خفض الطاقة والتبريد', src: 'ep-5g-networks' },
        { en: 'Migrated thousands of live customer services with little to no service interruptions', ar: 'ترحيل آلاف خدمات العملاء العاملة مع انقطاعات طفيفة أو معدومة في الخدمة', src: 'ep-5g-networks' },
        { en: 'Consolidate two leased data centers into a single, built-for-purpose data center', ar: 'دمج مركزي بيانات مستأجرين في مركز بيانات واحد مصمم لهذا الغرض', src: 'ep-5g-networks' }
      ],
      relevance: { en: 'A telecommunications carrier and data centre provider consolidating its storage while keeping customer services running: close to the sustainable data centre consolidation use case.', ar: 'مشغل اتصالات ومزود لمراكز البيانات يدمج بيئة التخزين لديه مع استمرار خدمات العملاء، وهو قريب من حالة دمج مراكز البيانات بكفاءة واستدامة.' },
      src: ['ep-5g-networks', 'ep-5g-networks-pdf'] },

    { id: 'vmo2', kind: 'documented', scope: 'direct', date: '2023-06', region: { en: 'Europe (United Kingdom)', ar: 'أوروبا (المملكة المتحدة)' },
      customer: { en: 'Virgin Media O2', ar: 'Virgin Media O2' },
      title: { en: 'Mobile customer analytics with a much smaller footprint', ar: 'تحليلات عملاء الهاتف المتحرك بمساحة أصغر بكثير' },
      products: ['flasharray-x', 'evergreen-forever'],
      productsNote: { en: 'Listed in the case study as FlashArray//X and Evergreen//Forever.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وEvergreen//Forever.' },
      challenge: { en: 'With 47 million customers, ever-growing data volumes were stressing legacy storage that was reaching end of life, and upgrading it risked service outages. The company also aims for net zero emissions across its value chain by 2040.', ar: 'مع 47 مليون عميل، أثقلت أحجام البيانات المتزايدة التخزين القديم الذي اقترب من نهاية عمره، وكانت ترقيته تنطوي على خطر انقطاع الخدمات. كما تستهدف الشركة صافي انبعاثات صفرياً عبر سلسلة القيمة بحلول 2040.' },
      solution: { en: 'FlashArray is the home for the O2 mobile business unit’s customer analytics, with Evergreen architecture for upgrades without disruption.', ar: 'أصبح FlashArray مقر تحليلات العملاء لوحدة أعمال O2 للهاتف المتحرك، مع بنية Evergreen للترقية دون تعطيل.' },
      results: [
        { en: '96% reduction in power consumption after moving to FlashArray', ar: 'خفض استهلاك الطاقة بنسبة 96% بعد الانتقال إلى FlashArray', src: 'ep-vmo2' },
        { en: 'Reduced data center footprint to 3U from previous 42U legacy deployments', ar: 'تقليص مساحة مركز البيانات إلى 3U بدلاً من 42U في البيئات القديمة', src: 'ep-vmo2' },
        { en: 'Handles four petabytes of customer data on just 20 FlashArray units', ar: 'إدارة أربعة بيتابايت من بيانات العملاء على 20 وحدة FlashArray فقط', src: 'ep-vmo2' },
        { en: 'Experienced zero Priority One alerts and delivered non-disruptive upgrades', ar: 'لم تُسجَّل أي تنبيهات من الأولوية القصوى، ونُفذت الترقيات دون تعطيل', src: 'ep-vmo2' }
      ],
      relevance: { en: 'A major mobile operator running subscriber analytics on flash, with a large cut in power and space: close to the OSS/BSS and data centre efficiency challenges here.', ar: 'مشغل رئيسي للهاتف المتحرك يشغّل تحليلات المشتركين على الفلاش مع خفض كبير في الطاقة والمساحة، وهو قريب من تحديات أنظمة OSS/BSS وكفاءة مراكز البيانات في هذا القطاع.' },
      src: ['ep-vmo2', 'ep-vmo2-pdf'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting the CM horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Standalone 5G cores on Kubernetes', ar: 'نوى 5G مستقلة على Kubernetes' },
      text: { en: 'Operators move to standalone 5G cores and offer network slices to enterprises.', ar: 'ينتقل المشغلون إلى نوى 5G مستقلة ويقدمون شرائح الشبكة للمؤسسات.' },
      data: { en: 'More stateful network functions on Kubernetes, each needing persistent, replicated data.', ar: 'مزيد من وظائف الشبكة ذات الحالة على Kubernetes، وكل منها يحتاج إلى بيانات دائمة ومنسوخة.' } },
    { h: 'near', kind: 'indicative', title: { en: 'OSS/BSS rebuilt around modern platforms', ar: 'إعادة بناء أنظمة OSS/BSS على منصات حديثة' },
      text: { en: 'Charging and billing move to microservices while their core databases are refreshed.', ar: 'ينتقل الاحتساب والفوترة إلى الخدمات المصغّرة بينما تُحدَّث قواعد البيانات الأساسية لديهما.' },
      data: { en: 'Transactional databases and containerised services sharing one data platform during the transition.', ar: 'قواعد بيانات تشغيلية وخدمات معبأة في حاويات تتشارك منصة بيانات واحدة خلال مرحلة الانتقال.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Edge services at scale', ar: 'خدمات طرفية على نطاق واسع' },
      text: { en: 'Edge sites host low-latency services for industry, cities and IoT, close to users.', ar: 'تستضيف المواقع الطرفية خدمات منخفضة زمن الاستجابة للصناعة والمدن وإنترنت الأشياء، قرب المستخدمين.' },
      data: { en: 'Hundreds of small sites with the same data services, managed and protected centrally.', ar: 'مئات المواقع الصغيرة بخدمات البيانات نفسها، تُدار وتُحمى مركزياً.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Managed cloud and sovereign AI services', ar: 'خدمات سحابية مُدارة وذكاء اصطناعي سيادي' },
      text: { en: 'Operators offer GPU and AI services to enterprises and government, with data kept in the country.', ar: 'يقدم المشغلون خدمات وحدات معالجة الرسوميات والذكاء الاصطناعي للمؤسسات والجهات الحكومية، مع بقاء البيانات داخل الدولة.' },
      data: { en: 'Multi-tenant platforms that feed GPUs and keep each tenant’s data isolated.', ar: 'منصات متعددة المستأجرين تغذي وحدات معالجة الرسوميات وتعزل بيانات كل مستأجر.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Towards 6G and AI-native networks', ar: 'نحو 6G والشبكات القائمة على الذكاء الاصطناعي' },
      text: { en: 'Networks that sense, compute and adapt, with AI built into how they run and engineers in control.', ar: 'شبكات تستشعر وتعالج وتتكيف، والذكاء الاصطناعي جزء من طريقة تشغيلها، مع بقاء التحكم بيد المهندسين.' },
      data: { en: 'Data platforms that span core, edge and cloud, with one set of policies and protection.', ar: 'منصات بيانات تمتد عبر النواة والأطراف والسحابة، بمجموعة واحدة من السياسات والحماية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Policy-driven data services', ar: 'خدمات بيانات قائمة على السياسات' },
      text: { en: 'Storage is requested by service class and placed by policy, rather than configured array by array.', ar: 'يُطلب التخزين وفق فئة الخدمة ويُوزَّع وفق السياسات، بدلاً من ضبطه لكل مصفوفة على حدة.' },
      data: { en: 'Placement, protection and retention set once and applied across the fleet.', ar: 'التوزيع والحماية ومدة الاحتفاظ تُحدَّد مرة واحدة وتُطبَّق على جميع الأنظمة.' } }
  ];

  return {
    id: 'telecom', reviewed: '2026-12-03',
    intro: {
      en: 'Data infrastructure for cloud-native telecom services, network analytics and enterprise cloud offerings.',
      ar: 'بنية بيانات لخدمات الاتصالات السحابية الأصلية وتحليلات الشبكة والعروض السحابية للمؤسسات.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Modernise OSS/BSS and stateful Kubernetes storage.', ar: 'تحديث أنظمة OSS/BSS والتخزين الدائم لتطبيقات Kubernetes ذات الحالة.' },
      mid: { en: 'Expand distributed edge and managed AI/cloud services.', ar: 'التوسع في الحوسبة الطرفية الموزعة وخدمات الذكاء الاصطناعي والسحابة المُدارة.' },
      long: { en: 'Explore policy-driven data services for future network and AI workloads.', ar: 'استكشاف خدمات بيانات قائمة على السياسات لأحمال الشبكات والذكاء الاصطناعي المستقبلية.' }
    },
    outlook: OUTLOOK
  };
});
