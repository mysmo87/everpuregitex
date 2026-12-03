/* =====================================================================
   EVERPURE EXPERIENCE: GOVERNMENT & PUBLIC SECTOR

   Content for the industry template (industry.js). It follows the client’s Everpure Industry
   Content Master v1 (CM): the overview, the four key challenges, the eight use cases with their
   technology baseline, the shared cloud architecture and the three outlook horizons are the
   CM’s. Our own verified research supports them (supporting challenges, requirements, outlook
   items). Every item declares its kind (see KINDS in data/industries.js): proposed applications,
   documented customer implementations and illustrative architecture are always labelled.

   - Hero: one third-party figure, the UAE PASS registered-user count reported by the Emirates
     News Agency (WAM) on 20 July 2026, re-checked on 3 December 2026.
   - Stories (all direct references, re-fetched on 3 December 2026 from everpuredata.com):
     Maryland Department of Information Technology, a Singapore government ministry, the
     Scottish Government’s Agriculture and Rural Economy Directorate (Portworx), APIS IT
     (Croatia’s government cloud) and the Louisiana Office of Technology Services. They were
     chosen because each is a government organisation or a government’s shared IT provider.
     Results are quoted from Everpure’s customer pages and case-study PDFs; products are named
     only at the level the source names them. Dates are those shown on the source, or null.
   - Governments, ministries and their solution partners own the applications, AI models and
     decisions. Everpure provides the data infrastructure underneath them.
   Reviewed 3 December 2026.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'wam-uaepass-2026': {
      title: 'World Economic Forum recognises UAE PASS as global digital government model',
      publisher: { en: 'Emirates News Agency (WAM)', ar: 'وكالة أنباء الإمارات (وام)' },
      url: 'https://www.wam.ae/en/article/c1betiw-world-economic-forum-recognises-uae-pass-global', date: '2026-07-20', checked: '2026-12-03'
    },
    'ep-maryland': {
      title: 'Maryland Department of IT (DoIT): Building a modern, resilient storage platform',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/maryland-doit.html', date: null, checked: '2026-12-03'
    },
    'ep-sg-ministry': {
      title: 'Empowering Singapore’s Public Sector to be AI-Ready',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/uk/customers/singapore-government-ministry.html', date: null, checked: '2026-12-03'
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
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-apis-it.pdf', date: '2024-10', checked: '2026-12-03'
    },
    'ep-la-ots': {
      title: 'Building cyber resilience for key public services',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/louisiana-office-of-technology-services.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'uae-pass', viz: 'count', value: 12, unit: { en: 'million+', ar: 'مليون+' }, kind: 'context',
      label: { en: 'registered users of UAE PASS, the unified national digital identity used across hundreds of government and private sector services', ar: 'مستخدم مسجّل في UAE PASS، الهوية الرقمية الوطنية الموحدة المعتمدة في مئات الخدمات الحكومية والخاصة' },
      src: ['wam-uaepass-2026'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    /* the Content Master’s four challenges, in its order */
    key: [
      { icon: 'layers', title: { en: 'Fragmented agency infrastructure', ar: 'تشتت البنية التحتية بين الجهات' },
        text: { en: 'Each ministry and authority built its own systems and storage over decades, so capacity is duplicated, every refresh is a separate project and data is hard to share.', ar: 'بنت كل وزارة وهيئة أنظمتها وتخزينها على مدى عقود، فتكررت السعة، وصار كل تحديث مشروعاً مستقلاً، وصعُب تبادل البيانات.' } },
      { icon: 'users', title: { en: 'Citizen service continuity', ar: 'استمرارية الخدمات للمواطنين' },
        text: { en: 'Portals and registers serve people around the clock and peak at tax, benefit and registration deadlines. Outages and cyber incidents stop services that citizens depend on.', ar: 'تخدم البوابات والسجلات الناس على مدار الساعة، ويبلغ الطلب ذروته عند مواعيد الضرائب والإعانات والتسجيل. وأي انقطاع أو حادث سيبراني يوقف خدمات يعتمد عليها المواطنون.' } },
      { icon: 'aispark', title: { en: 'Sovereign AI and data governance', ar: 'الذكاء الاصطناعي السيادي وحوكمة البيانات' },
        text: { en: 'Governments want AI assistants and analytics on national data, kept in the country, under national control and with governed access.', ar: 'تريد الحكومات مساعدين ذكيين وتحليلات تعمل على البيانات الوطنية، داخل الدولة وتحت سيطرتها، مع وصول محكوم.' } },
      { icon: 'spark', title: { en: 'Energy and lifecycle efficiency', ar: 'كفاءة الطاقة ودورة الحياة' },
        text: { en: 'Public budgets and sustainability targets limit data centre power, floor space and large capital refreshes.', ar: 'تحدّ الميزانيات العامة وأهداف الاستدامة من الطاقة والمساحة في مراكز البيانات ومن دورات التحديث الرأسمالية الكبيرة.' } }
    ],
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
        text: { en: 'Citizens’ personal data must be protected and services must stay available, or trust in digital government erodes.', ar: 'يجب حماية البيانات الشخصية للمواطنين والحفاظ على استمرار الخدمات، وإلا تراجعت الثقة في الحكومة الرقمية.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Round-the-clock services with peak deadlines', ar: 'خدمات على مدار الساعة ومواعيد نهائية مزدحمة' },
        text: { en: 'Portals run around the clock, and demand surges at tax, benefit and registration deadlines. Upgrades have to be planned around them.', ar: 'تعمل البوابات على مدار الساعة، ويرتفع الطلب بشدة عند مواعيد الضرائب والإعانات والتسجيل، ويجب التخطيط للترقيات بما لا يعطّلها.' } },
      { icon: 'alert', title: { en: 'Ransomware against public services', ar: 'برامج الفدية ضد الخدمات العامة' },
        text: { en: 'Government systems are frequent targets. Recovery has to work at scale, from copies an attacker could not change.', ar: 'الأنظمة الحكومية هدف متكرر للهجمات. ويجب أن ينجح التعافي على نطاق واسع ومن نسخ لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'cube', title: { en: 'Cloud-native and hybrid by design', ar: 'سحابية أصلية وهجينة بطبيعتها' },
        text: { en: 'New services are built on containers and Kubernetes, and must move between national data centres and approved clouds with their data.', ar: 'تُبنى الخدمات الجديدة على الحاويات وKubernetes، ويجب أن تتنقل مع بياناتها بين مراكز البيانات الوطنية والسحابات المعتمدة.' } },
      { icon: 'pin', title: { en: 'Growing city and sensor data', ar: 'نمو بيانات المدن والحساسات' },
        text: { en: 'Traffic, utility, environmental and camera data grow every year, and digital twins need both live feeds and long histories.', ar: 'تنمو بيانات المرور والمرافق والبيئة والكاميرات عاماً بعد عام، وتحتاج التوائم الرقمية إلى البيانات الحية والسجل التاريخي الطويل معاً.' } },
      { icon: 'book', title: { en: 'Records kept for decades', ar: 'سجلات تُحفظ لعقود' },
        text: { en: 'Civil, land, financial and legal records must be kept, findable and authentic for decades, some permanently.', ar: 'يجب الاحتفاظ بالسجلات المدنية والعقارية والمالية والقانونية لعقود، وبعضها بشكل دائم، مع سهولة الوصول إليها وضمان أصالتها.' } }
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
        { icon: 'briefcase', label: { en: 'Finance, HR and procurement', ar: 'المالية والموارد البشرية والمشتريات' }, v: [3, 1, 3, 3] },
        { icon: 'doc', label: { en: 'Documents and archives', ar: 'الوثائق والأرشيف' }, v: [1, 3, 3, 2] },
        { icon: 'pin', label: { en: 'City sensor and geospatial data', ar: 'بيانات الحساسات والبيانات الجغرافية للمدن' }, v: [2, 3, 2, 2] },
        { icon: 'analytics', label: { en: 'Analytics and AI data', ar: 'بيانات التحليلات والذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the CM’s eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'government-01', kind: 'proposed', icon: 'users', products: ['flasharray-x', 'activecluster', 'portworx'],
      title: { en: 'Digital Government & Citizen Services', ar: 'الحكومة الرقمية وخدمات المواطنين' },
      summary: { en: 'Designed to improve the responsiveness and availability of high-volume government portals.', ar: 'مصممة لتحسين سرعة استجابة البوابات الحكومية عالية الاستخدام وإتاحة خدماتها.' },
      challenge: { en: 'High-volume government portals have to stay responsive. National portals and apps carry thousands of services, and demand peaks sharply at tax, benefit and registration deadlines. A slow or unavailable database means abandoned applications and more calls to service centres.', ar: 'يجب أن تبقى البوابات الحكومية عالية الاستخدام سريعة الاستجابة. فهي تحمل آلاف الخدمات، ويرتفع الطلب عليها بحدة عند مواعيد الضرائب والإعانات والتسجيل. وأي بطء أو انقطاع في قواعد البيانات يعني طلبات غير مكتملة واتصالات إضافية بمراكز الخدمة.' },
      requirements: [
        { en: 'Transactional databases with consistently low latency for identity, transaction and payment data', ar: 'قواعد بيانات تشغيلية بزمن استجابة منخفض وثابت لبيانات الهوية والمعاملات والمدفوعات' },
        { en: 'Redundant services across two data centres', ar: 'خدمات مكررة عبر مركزي بيانات' },
        { en: 'Kubernetes storage for containerised e-services, as needed', ar: 'تخزين Kubernetes للخدمات الإلكترونية المعبأة في حاويات، عند الحاجة' },
        { en: 'Upgrades and expansion planned without a service window', ar: 'ترقيات وتوسعات مخطط لها دون نافذة توقف للخدمة' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the portal’s identity, transaction and payment databases on performance-oriented all-flash block storage.', ar: 'يستضيف قواعد بيانات الهوية والمعاملات والمدفوعات للبوابة على تخزين كتل بالفلاش بالكامل موجّه للأداء.' } },
        { p: 'activecluster', how: { en: 'Replicates those volumes synchronously between two sites for storage-layer availability. Service continuity also depends on the application, database and network design.', ar: 'ينسخ وحدات التخزين هذه بشكل متزامن بين موقعين لإتاحة طبقة التخزين. وتعتمد استمرارية الخدمة أيضاً على تصميم التطبيق وقاعدة البيانات والشبكة.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for e-services built as containers on Kubernetes, where the portal uses them.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً واستعادة للخدمات الإلكترونية المبنية بالحاويات على Kubernetes، حيث تستخدمها البوابة.' } }
      ],
      value: [
        { en: 'Portal databases designed to respond as consistently on deadline day as on a quiet evening', ar: 'قواعد بيانات للبوابة مصممة لتستجيب في يوم الموعد النهائي بالثبات نفسه الذي تستجيب به في مساء هادئ' },
        { en: 'Storage upgrades planned as non-disruptive, so maintenance windows shrink', ar: 'ترقيات تخزين مخطط لها دون انقطاع، فتتقلص نوافذ الصيانة' }
      ] },

    { id: 'government-02', kind: 'proposed', icon: 'hub', products: ['flasharray', 'flashblade', 'fusion', 'portworx'],
      title: { en: 'Government Shared Cloud Infrastructure', ar: 'البنية التحتية السحابية الحكومية المشتركة' },
      summary: { en: 'Simpler management of shared storage services for every agency.', ar: 'إدارة أبسط لخدمات التخزين المشتركة لكل جهة حكومية.' },
      challenge: { en: 'Fragmented agency infrastructure needs to be consolidated. Shared-services providers and national cloud operators serve many ministries at once. Each expects self-service, predictable performance and its own policies, and the data must stay in the country.', ar: 'يجب دمج البنية التحتية المشتتة بين الجهات. فجهات الخدمات المشتركة ومشغلو السحابة الوطنية يخدمون وزارات عديدة في آن واحد، وتتوقع كل جهة خدمة ذاتية وأداءً متوقعاً وسياسات خاصة بها، مع بقاء البيانات داخل الدولة.' },
      requirements: [
        { en: 'Shared block, file and object services', ar: 'خدمات مشتركة للكتل والملفات والكائنات' },
        { en: 'Tenant isolation between agencies', ar: 'عزل بين الجهات المستفيدة' },
        { en: 'Policy-based provisioning from an approved service catalogue', ar: 'تجهيز قائم على السياسات من كتالوج خدمات معتمد' },
        { en: 'Capacity that follows demand, without large capital refreshes', ar: 'سعة تتبع الطلب دون دورات تحديث رأسمالية كبيرة' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Provides shared block and file services for agency databases and virtual machines. The FlashArray model is chosen by sizing.', ar: 'يوفر خدمات مشتركة للكتل والملفات لقواعد بيانات الجهات وأجهزتها الافتراضية. ويُحدَّد طراز FlashArray وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'Provides shared file and object services for agencies’ unstructured data, backups and analytics.', ar: 'يوفر خدمات مشتركة للملفات والكائنات للبيانات غير المهيكلة لدى الجهات ونسخها الاحتياطية وتحليلاتها.' } },
        { p: 'fusion', how: { en: 'Lets the platform team define storage classes and policies once, then provision supported arrays across the fleet from them.', ar: 'يتيح لفريق المنصة تعريف فئات التخزين وسياساته مرة واحدة، ثم تجهيز المصفوفات المدعومة عبر الأسطول وفقها.' } },
        { p: 'portworx', how: { en: 'Provides Kubernetes data services for agencies building containerised applications on the shared platform.', ar: 'يوفر خدمات بيانات Kubernetes للجهات التي تبني تطبيقات معبأة في حاويات على المنصة المشتركة.' } },
        { p: 'evergreen-one', add: true, how: { en: 'Proposed because shared-services providers often fund capacity agency by agency: Evergreen//One delivers storage as a subscription, so capacity can grow with demand. Contract and service terms apply.', ar: 'مقترح لأن جهات الخدمات المشتركة كثيراً ما تموّل السعة لكل جهة على حدة: يقدم Evergreen//One التخزين كاشتراك، فتنمو السعة مع الطلب. وتسري شروط العقد والخدمة.' } }
      ],
      value: [
        { en: 'Agencies request storage from a catalogue rather than through a procurement cycle', ar: 'تطلب الجهات التخزين من كتالوج بدلاً من دورة شراء كاملة' },
        { en: 'One fleet and one set of policies to run, instead of a separate estate in every agency', ar: 'أسطول واحد ومجموعة سياسات واحدة، بدلاً من بيئة منفصلة لدى كل جهة' }
      ] },

    { id: 'government-03', kind: 'proposed', icon: 'aispark', products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'Sovereign AI & Government LLM Platforms', ar: 'الذكاء الاصطناعي السيادي ومنصات النماذج اللغوية الحكومية' },
      summary: { en: 'Scalable data infrastructure for locally controlled AI.', ar: 'بنية بيانات قابلة للتوسع لذكاء اصطناعي يبقى تحت السيطرة الوطنية.' },
      challenge: { en: 'Governments want to enable locally hosted assistants and AI agents. Ministries are piloting assistants for staff and citizens, and agents that search, draft and summarise. The models, documents and conversation state have to stay on national infrastructure, with access governed by the government.', ar: 'تسعى الحكومات إلى تشغيل مساعدين ذكيين ووكلاء ذكاء اصطناعي مستضافين محلياً. وتجرّب الوزارات مساعدين للموظفين والمواطنين، ووكلاء يبحثون ويصوغون ويلخصون. ويجب أن تبقى النماذج والوثائق وسجل المحادثات على بنية تحتية وطنية، مع وصول تحكمه الحكومة.' },
      requirements: [
        { en: 'GPU data pipelines', ar: 'مسارات بيانات لوحدات معالجة الرسوميات' },
        { en: 'Local deployment in national data centres', ar: 'نشر محلي في مراكز بيانات وطنية' },
        { en: 'Governed access and persistent state for assistants and agents', ar: 'وصول محكوم وحالة دائمة للمساعدين والوكلاء الذكيين' },
        { en: 'Throughput for training, fine-tuning and retrieval at the same time', ar: 'إنتاجية تكفي للتدريب والضبط الدقيق والاسترجاع في آن واحد' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the document collections, training data and model checkpoints, and feeds GPU servers from unified file and object storage.', ar: 'يحتفظ بمجموعات الوثائق وبيانات التدريب ونقاط حفظ النماذج، ويغذي خوادم وحدات معالجة الرسوميات من تخزين موحد للملفات والكائنات.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure that combines supported compute with Everpure storage. The configuration is chosen per project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة مدعومة مع تخزين Everpure، ويُحدَّد تكوينها لكل مشروع.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes for the vector databases, model-serving and agent services the government runs on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة لقواعد البيانات المتجهية وخدمات تشغيل النماذج والوكلاء التي تشغّلها الحكومة على Kubernetes.' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Context and governance for approved government AI data.', ar: 'سياق وحوكمة لبيانات الذكاء الاصطناعي الحكومية المعتمدة.' } },
        { p: 'data-stream', how: { en: 'Prepare approved unstructured content for sovereign AI, subject to deployment review.', ar: 'تجهيز المحتوى غير المهيكل المعتمد للذكاء الاصطناعي السيادي، رهناً بمراجعة النشر.' } }
      ],
      value: [
        { en: 'AI runs where the data is, in national data centres', ar: 'يعمل الذكاء الاصطناعي حيث توجد البيانات، في مراكز بيانات وطنية' },
        { en: 'One data platform for several assistants and agents, rather than one copy per project', ar: 'منصة بيانات واحدة لعدة مساعدين ووكلاء، بدلاً من نسخة لكل مشروع' }
      ],
      note: { en: 'The AI models, assistants and the decisions they support belong to the government and its partners; Everpure provides the data infrastructure.', ar: 'النماذج والمساعدون الذكيون والقرارات التي يدعمونها ملك للحكومة وشركائها؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'government-04', kind: 'proposed', icon: 'pin', products: ['flashblade', 'flasharray', 'portworx'],
      title: { en: 'Smart Cities & Digital Twins', ar: 'المدن الذكية والتوائم الرقمية' },
      summary: { en: 'Scalable infrastructure for urban analytics and digital twins.', ar: 'بنية قابلة للتوسع لتحليلات المدن والتوائم الرقمية.' },
      challenge: { en: 'Cities have to support growing IoT, geospatial and environmental data. Municipalities collect data from traffic, utilities, environmental sensors, cameras and service requests, and build digital twins of districts and networks. Operations centres need it in near real time; planners need years of history.', ar: 'على المدن استيعاب بيانات متنامية من إنترنت الأشياء والمصادر الجغرافية والبيئية. فالبلديات تجمع البيانات من المرور والمرافق وحساسات البيئة والكاميرات وطلبات الخدمة، وتبني توائم رقمية للأحياء والشبكات. وتحتاج مراكز العمليات هذه البيانات بشكل شبه فوري، ويحتاج المخططون سجلها لسنوات.' },
      requirements: [
        { en: 'Streaming and historical storage', ar: 'تخزين للبيانات المتدفقة والتاريخية' },
        { en: 'Parallel analytics on the same data', ar: 'تحليلات متوازية على البيانات نفسها' },
        { en: 'Resilient services for the city’s operations centre', ar: 'خدمات مرنة لمركز عمليات المدينة' },
        { en: 'Capacity that grows with new districts and devices', ar: 'سعة تنمو مع إضافة أحياء وأجهزة جديدة' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'Takes in sensor, geospatial and video data and serves analytics and digital-twin workloads from one file and object platform.', ar: 'يستقبل بيانات الحساسات والبيانات الجغرافية والفيديو، ويخدم التحليلات وأحمال التوائم الرقمية من منصة واحدة للملفات والكائنات.' } },
        { p: 'flasharray', how: { en: 'Runs the municipal service, asset and GIS databases. The model is chosen by sizing.', ar: 'يشغّل قواعد بيانات الخدمات والأصول البلدية ونظم المعلومات الجغرافية، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'portworx', how: { en: 'Provides persistent data for the city’s containerised IoT and analytics services on Kubernetes.', ar: 'يوفر بيانات دائمة لخدمات إنترنت الأشياء والتحليلات المعبأة في حاويات لدى المدينة على Kubernetes.' } }
      ],
      value: [
        { en: 'Operations centres and planners work from the same data, without copying it', ar: 'تعمل مراكز العمليات والمخططون على البيانات نفسها دون نسخها' },
        { en: 'New sensors and districts are added without redesigning the storage', ar: 'تُضاف حساسات وأحياء جديدة دون إعادة تصميم التخزين' }
      ] },

    { id: 'government-05', kind: 'proposed', icon: 'analytics', products: ['flashblade-s', 'flashblade-e', 'flasharray'],
      title: { en: 'National Data Platforms & Advanced Analytics', ar: 'منصات البيانات الوطنية والتحليلات المتقدمة' },
      summary: { en: 'High-throughput data access, with capacity that scales as national data grows.', ar: 'وصول عالي الإنتاجية إلى البيانات، مع سعة تتوسع مع نمو البيانات الوطنية.' },
      challenge: { en: 'Statistics offices and policy units have to support cross-agency statistics and policy analytics. They join data from tax, labour, health and population sources, run many analytics jobs at once and keep long histories, under strict access rules.', ar: 'على هيئات الإحصاء ووحدات السياسات دعم الإحصاءات وتحليلات السياسات المشتركة بين الجهات. فهي تربط بيانات الضرائب والعمل والصحة والسكان، وتشغّل مهام تحليل عديدة في وقت واحد، وتحتفظ بسجلات طويلة، وفق قواعد وصول صارمة.' },
      requirements: [
        { en: 'Shared analytical repositories', ar: 'مستودعات تحليلية مشتركة' },
        { en: 'Data integration services feeding them from agency systems', ar: 'خدمات تكامل بيانات تغذيها من أنظمة الجهات' },
        { en: 'Access governance per data set and per agency', ar: 'حوكمة للوصول لكل مجموعة بيانات ولكل جهة' },
        { en: 'High throughput for many concurrent jobs', ar: 'إنتاجية عالية لمهام متزامنة عديدة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the active analytical repository and feeds many concurrent analytics and machine learning jobs.', ar: 'يحتضن المستودع التحليلي النشط ويغذي مهام عديدة متزامنة للتحليلات وتعلم الآلة.' } },
        { p: 'flashblade-e', how: { en: 'Keeps large, less active historical data sets on capacity-oriented flash.', ar: 'يحتفظ بمجموعات البيانات التاريخية الكبيرة الأقل نشاطاً على تخزين فلاش موجّه للسعة.' } },
        { p: 'flasharray', how: { en: 'Runs the integration and metadata databases, and provides space-efficient copies of source databases for analysis without loading live services.', ar: 'يشغّل قواعد بيانات التكامل والبيانات الوصفية، ويوفر نسخاً موفرة للمساحة من قواعد البيانات المصدر للتحليل دون إثقال الخدمات الحية.' } }
      ],
      value: [
        { en: 'Analysts work from one governed repository instead of many extracts', ar: 'يعمل المحللون من مستودع واحد محكوم بدلاً من مستخلصات متعددة' },
        { en: 'Capacity grows with national data without a redesign', ar: 'تنمو السعة مع البيانات الوطنية دون إعادة تصميم' }
      ],
      note: { en: 'The analyses, models and policy decisions are the government’s; Everpure provides the data infrastructure.', ar: 'التحليلات والنماذج وقرارات السياسات تعود إلى الحكومة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'government-06', kind: 'proposed', icon: 'briefcase', products: ['flasharray-x', 'flasharray-xl', 'activecluster'],
      title: { en: 'Government ERP & Financial Systems', ar: 'أنظمة تخطيط الموارد والأنظمة المالية الحكومية' },
      summary: { en: 'Consistent performance and operational availability for financial, HR and procurement systems.', ar: 'أداء ثابت وإتاحة تشغيلية للأنظمة المالية وأنظمة الموارد البشرية والمشتريات.' },
      challenge: { en: 'Governments are modernising financial, HR and procurement systems, often consolidating many agencies onto one ERP. Month-end and year-end closes, payroll runs and budget cycles put heavy load on the databases, and salaries and suppliers have to be paid on time.', ar: 'تعمل الحكومات على تحديث أنظمتها المالية وأنظمة الموارد البشرية والمشتريات، وكثيراً ما تدمج جهات عديدة في نظام واحد لتخطيط الموارد. وتفرض عمليات الإقفال الشهري والسنوي ومسيرات الرواتب ودورات الموازنة أحمالاً كبيرة على قواعد البيانات، ويجب صرف الرواتب ومستحقات الموردين في مواعيدها.' },
      requirements: [
        { en: 'Low-latency transactional storage', ar: 'تخزين تشغيلي منخفض زمن الاستجابة' },
        { en: 'Application-aware availability across two sites', ar: 'إتاحة تراعي التطبيقات عبر موقعين' },
        { en: 'Space-efficient copies for testing, upgrades and reporting', ar: 'نسخ موفرة للمساحة للاختبار والترقيات والتقارير' },
        { en: 'Protected recovery points for financial records', ar: 'نقاط استعادة محمية للسجلات المالية' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the ERP, payroll and procurement databases on performance-oriented all-flash block storage.', ar: 'يشغّل قواعد بيانات تخطيط الموارد والرواتب والمشتريات على تخزين كتل بالفلاش بالكامل موجّه للأداء.' } },
        { p: 'flasharray-xl', how: { en: 'Consolidates the largest shared ERP environments, where sizing calls for it.', ar: 'يدمج أكبر بيئات تخطيط الموارد المشتركة، حين تستدعي دراسة التحجيم ذلك.' } },
        { p: 'activecluster', how: { en: 'Replicates the databases synchronously between two sites for storage-layer availability. Application availability depends on the ERP and database design.', ar: 'ينسخ قواعد البيانات بشكل متزامن بين موقعين لإتاحة طبقة التخزين، وتعتمد إتاحة التطبيقات على تصميم نظام تخطيط الموارد وقاعدة البيانات.' } },
        { p: 'safemode', add: true, how: { en: 'Proposed because financial systems are frequent ransomware targets: SafeMode keeps protected snapshots as recovery points, alongside independent backups.', ar: 'مقترح لأن الأنظمة المالية هدف متكرر لبرامج الفدية: يحتفظ SafeMode بلقطات محمية كنقاط استعادة، إلى جانب النسخ الاحتياطي المستقل.' } }
      ],
      value: [
        { en: 'Closes, payroll runs and budget cycles run on consistent database performance', ar: 'تجري عمليات الإقفال ومسيرات الرواتب ودورات الموازنة على أداء ثابت لقواعد البيانات' },
        { en: 'Testing and upgrades use space-efficient copies rather than long data copies', ar: 'يعتمد الاختبار والترقيات على نسخ موفرة للمساحة بدلاً من عمليات نسخ طويلة' }
      ] },

    { id: 'government-07', kind: 'proposed', icon: 'spark', products: ['directflash', 'flasharray', 'flashblade', 'evergreen'],
      title: { en: 'Sustainable Data Centre Modernisation', ar: 'تحديث مراكز البيانات بشكل مستدام' },
      summary: { en: 'Potential footprint and lifecycle efficiency gains, measured against the starting point.', ar: 'مكاسب محتملة في المساحة وكفاءة دورة الحياة، تُقاس مقارنة بنقطة الانطلاق.' },
      challenge: { en: 'Government data centres need to reduce power, space and refresh complexity. Disk arrays and older systems take racks of floor space and power, and each refresh is a migration project, while sustainability targets and public budgets tighten.', ar: 'تحتاج مراكز البيانات الحكومية إلى خفض استهلاك الطاقة والمساحة وتعقيد دورات التحديث. فالمصفوفات القرصية والأنظمة القديمة تشغل خزائن كاملة وتستهلك طاقة كبيرة، وكل تحديث مشروع ترحيل، في حين تشتد أهداف الاستدامة وقيود الميزانيات العامة.' },
      requirements: [
        { en: 'Capacity and performance sizing against the current estate', ar: 'تحجيم السعة والأداء مقارنة بالبيئة الحالية' },
        { en: 'Energy monitoring and reporting', ar: 'مراقبة استهلاك الطاقة والإبلاغ عنه' },
        { en: 'Planned lifecycle updates without data migrations', ar: 'تحديثات مخطط لها لدورة الحياة دون ترحيل البيانات' },
        { en: 'Consolidation of older arrays', ar: 'دمج المصفوفات القديمة' }
      ],
      fit: [
        { p: 'directflash', how: { en: 'Everpure’s flash architecture, designed for dense, power-efficient capacity. Savings depend on the workload and the systems replaced.', ar: 'بنية Everpure لتخزين الفلاش، المصممة لسعة كثيفة وموفرة للطاقة. وتعتمد الوفورات على الحمل والأنظمة المستبدلة.' } },
        { p: 'flasharray', how: { en: 'Consolidates block and file workloads from older arrays. The model is chosen by sizing.', ar: 'يدمج أحمال الكتل والملفات من المصفوفات القديمة، ويُحدَّد الطراز وفق دراسة التحجيم.' } },
        { p: 'flashblade', how: { en: 'Consolidates file and object data, backups and archives onto dense flash.', ar: 'يدمج بيانات الملفات والكائنات والنسخ الاحتياطية والأرشيف على تخزين فلاش كثيف.' } },
        { p: 'evergreen', how: { en: 'Provides lifecycle modernisation and consumption options, so controllers and capacity are updated in place rather than replaced in large refreshes. Contract terms apply.', ar: 'يوفر خيارات لتحديث دورة الحياة والاستهلاك، فتُحدَّث وحدات التحكم والسعة في مكانها بدلاً من استبدالها في دورات تحديث كبيرة. وتسري شروط العقد.' } },
        { p: 'pure1', add: true, how: { en: 'Proposed because the requirements include energy monitoring: Pure1 gives capacity, performance and power-related insight across the fleet, which helps track progress against targets.', ar: 'مقترح لأن المتطلبات تشمل مراقبة الطاقة: يقدم Pure1 رؤى حول السعة والأداء واستهلاك الطاقة عبر الأسطول، مما يساعد في متابعة التقدم نحو الأهداف.' } }
      ],
      value: [
        { en: 'Less power and floor space for the same data, measured against the actual starting point', ar: 'طاقة ومساحة أقل للبيانات نفسها، تُقاس مقارنة بنقطة الانطلاق الفعلية' },
        { en: 'Fewer migration projects across the life of the platform', ar: 'مشاريع ترحيل أقل طوال عمر المنصة' }
      ] },

    { id: 'government-08', kind: 'proposed', icon: 'shield', products: ['safemode', 'activedr', 'activecluster', 'portworx-backup', 'portworx-dr'],
      title: { en: 'National Cyber Resilience & Disaster Recovery', ar: 'المرونة السيبرانية الوطنية والتعافي من الكوارث' },
      summary: { en: 'Improved readiness to recover essential services after cyber incidents and site failures.', ar: 'جاهزية أفضل لاستعادة الخدمات الأساسية بعد الحوادث السيبرانية وتعطل المواقع.' },
      challenge: { en: 'Governments have to maintain essential services through cyber incidents and site failures. If ransomware reaches tax, benefit or registry systems, citizens cannot be served until data is restored. Recovery has to work at scale, from copies the government can trust, and be tested regularly.', ar: 'على الحكومات الحفاظ على الخدمات الأساسية خلال الحوادث السيبرانية وتعطل المواقع. فإذا وصلت برامج الفدية إلى أنظمة الضرائب أو الإعانات أو السجلات، يتعذر خدمة المواطنين حتى تُستعاد البيانات. ويجب أن ينجح التعافي على نطاق واسع، ومن نسخ يمكن للحكومة الوثوق بها، وأن يُختبر بانتظام.' },
      requirements: [
        { en: 'Protected backups and recovery points', ar: 'نسخ احتياطية ونقاط استعادة محمية' },
        { en: 'Site replication', ar: 'نسخ متماثل بين المواقع' },
        { en: 'Tested service recovery', ar: 'استعادة مُختبرة للخدمات' },
        { en: 'The same protection for containerised services', ar: 'الحماية نفسها للخدمات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Keeps protected snapshots, subject to platform and configuration, as recovery points alongside independent backups.', ar: 'يحتفظ بلقطات محمية، وفق المنصة والتكوين، كنقاط استعادة إلى جانب النسخ الاحتياطي المستقل.' } },
        { p: 'activedr', how: { en: 'Replicates FlashArray data asynchronously to a recovery site. Recovery points and times depend on the deployment.', ar: 'ينسخ بيانات FlashArray بشكل غير متزامن إلى موقع للتعافي، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
        { p: 'activecluster', how: { en: 'Replicates the most critical databases synchronously between two sites for storage-layer availability.', ar: 'ينسخ أهم قواعد البيانات بشكل متزامن بين موقعين لإتاحة طبقة التخزين.' } },
        { p: 'portworx-backup', how: { en: 'Backs up and restores Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'portworx-dr', how: { en: 'Provides configured recovery of Kubernetes applications across clusters, subject to mode, licensing and prerequisites.', ar: 'يوفر تعافياً مُهيّأً لتطبيقات Kubernetes عبر المجموعات، وفق النمط والترخيص والمتطلبات المسبقة.' } },
        { p: 'flashblade', add: true, how: { en: 'Proposed as a fast, protected target for the government’s backup software, so large restores can run at scale. The Louisiana Office of Technology Services story documents this pattern.', ar: 'مقترح كوجهة سريعة ومحمية لبرامج النسخ الاحتياطي لدى الحكومة، لتتم عمليات الاستعادة الكبيرة على نطاق واسع. وتوثّق قصة مكتب خدمات التكنولوجيا في ولاية لويزيانا هذا النمط.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Eligible VMware and FlashArray cyber recovery.', ar: 'تعافٍ سيبراني لبيئات VMware وFlashArray المؤهلة.' } }
      ],
      value: [
        { en: 'Recovery points the government can restore from after an attack', ar: 'نقاط استعادة يمكن للحكومة الاعتماد عليها بعد أي هجوم' },
        { en: 'Recovery plans tested at storage, application and site level', ar: 'خطط تعافٍ مُختبرة على مستوى التخزين والتطبيقات والمواقع' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (the CM’s flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). A hub and spoke: agencies request at the top,
     Everpure Fusion is the hub of the shared fleet in the middle, and the shared operations team sits at the
     bottom, watching every storage service. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'government-02',
    title: { en: 'Government shared cloud modernisation', ar: 'تحديث السحابة الحكومية المشتركة' },
    scenario: { en: 'A shared-services provider runs one storage platform for many government agencies. Follow a request from an agency, through the service catalogue, to the right storage service, and see how the platform is operated and protected.', ar: 'تشغّل جهة خدمات مشتركة منصة تخزين واحدة لعدد كبير من الجهات الحكومية. تابع طلب إحدى الجهات عبر كتالوج الخدمات حتى خدمة التخزين المناسبة، وشاهد كيف تُشغَّل المنصة وتُحمى.' },
    zones: [
      { label: { en: 'Agencies and self-service catalogue', ar: 'الجهات وكتالوج الخدمة الذاتية' }, tone: 'site', x: 0, y: 6, w: 650, h: 150 },
      { label: { en: 'Shared data platform for every agency', ar: 'منصة بيانات مشتركة لكل الجهات' }, tone: 'data', x: 0, y: 196, w: 1000, h: 334 }
    ],
    nodes: [
      { id: 'agencies', kind: 'source', icon: 'building', x: 165, y: 92,
        name: { en: 'Government agencies', ar: 'الجهات الحكومية' }, sub: { en: 'Ministries and authorities', ar: 'وزارات وهيئات' },
        role: { en: 'Independent service owners: ministries, authorities and municipalities that run their own services on the shared platform.', ar: 'جهات مستقلة تملك خدماتها: وزارات وهيئات وبلديات تشغّل خدماتها على المنصة المشتركة.' },
        holds: { en: 'Their own applications and data', ar: 'تطبيقاتها وبياناتها الخاصة' } },
      { id: 'portal', kind: 'app', icon: 'list', x: 500, y: 92,
        name: { en: 'Service catalogue', ar: 'كتالوج الخدمات' }, sub: { en: 'Self-service portal', ar: 'بوابة الخدمة الذاتية' },
        role: { en: 'Approved workload and storage requests: agencies choose from service classes the platform team has approved.', ar: 'طلبات الأحمال والتخزين المعتمدة: تختار الجهات من فئات خدمة اعتمدها فريق المنصة.' },
        holds: { en: 'Service classes, requests and approvals', ar: 'فئات الخدمة والطلبات والموافقات' } },
      { id: 'array', kind: 'everpure', icon: 'stack', x: 165, y: 285, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Transactional storage', ar: 'تخزين تشغيلي' },
        role: { en: 'Transactional storage for agency databases and virtual machines. The model is chosen by sizing.', ar: 'تخزين تشغيلي لقواعد بيانات الجهات وأجهزتها الافتراضية، ويُحدَّد الطراز وفق دراسة التحجيم.' },
        holds: { en: 'Databases and virtual machine volumes', ar: 'قواعد البيانات ووحدات تخزين الأجهزة الافتراضية' } },
      { id: 'fusion', kind: 'everpure', icon: 'hub', x: 500, y: 285, products: ['fusion'],
        name: { en: 'Everpure Fusion', ar: 'Everpure Fusion' }, sub: { en: 'Fleet policies', ar: 'سياسات الأسطول' },
        role: { en: 'Policy-based fleet provisioning: turns an approved request into storage on supported arrays, following the policies of its service class.', ar: 'تجهيز الأسطول وفق السياسات: يحوّل الطلب المعتمد إلى تخزين على المصفوفات المدعومة، وفق سياسات فئة الخدمة.' },
        holds: { en: 'Storage classes and policies', ar: 'فئات التخزين وسياساته' } },
      { id: 'px', kind: 'portworx', icon: 'cube', x: 835, y: 285, products: ['portworx'],
        name: { en: 'Portworx', ar: 'Portworx' }, sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Kubernetes data services: persistent volumes, backup and recovery for agencies’ containerised applications.', ar: 'خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخ احتياطي واستعادة لتطبيقات الجهات المعبأة في حاويات.' },
        holds: { en: 'Container volumes', ar: 'وحدات تخزين الحاويات' } },
      { id: 'blade', kind: 'everpure', icon: 'layers', x: 500, y: 465, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Unstructured data', ar: 'بيانات غير مهيكلة' },
        role: { en: 'Unstructured data: shared file and object services for documents, backups and analytics.', ar: 'البيانات غير المهيكلة: خدمات مشتركة للملفات والكائنات للوثائق والنسخ الاحتياطية والتحليلات.' },
        holds: { en: 'Files, objects and backup copies', ar: 'الملفات والكائنات والنسخ الاحتياطية' } },
      { id: 'ops', kind: 'app', icon: 'analytics', x: 835, y: 465,
        name: { en: 'Operations', ar: 'العمليات' }, sub: { en: 'Shared operations team', ar: 'فريق العمليات المشترك' },
        role: { en: 'Monitoring and protection policies: the shared operations team watches capacity, health and protection across the fleet. Agency access is governed separately.', ar: 'المراقبة وسياسات الحماية: يتابع فريق العمليات المشترك السعة والحالة والحماية عبر الأسطول، ويُحكم وصول الجهات بشكل منفصل.' },
        holds: { en: 'Telemetry, alerts and protection policies', ar: 'بيانات القياس والتنبيهات وسياسات الحماية' } }
    ],
    edges: [
      { id: 'e1', from: 'agencies', to: 'portal', label: { en: 'Request', ar: 'طلب' } },
      { id: 'e2', from: 'portal', to: 'fusion', label: { en: 'Storage policy', ar: 'سياسة التخزين' } },
      { id: 'e3', from: 'fusion', to: 'array', label: { en: 'Provision eligible array storage', ar: 'تجهيز تخزين المصفوفات المؤهلة' } },
      { id: 'e4', from: 'fusion', to: 'blade', label: { en: 'Manage supported fleet services', ar: 'إدارة خدمات الأسطول المدعومة' } },
      { id: 'e5', from: 'portal', to: 'px', label: { en: 'Kubernetes storage request', ar: 'طلب تخزين Kubernetes' } },
      { id: 'e6', from: 'array', to: 'ops', label: { en: 'Telemetry and protection', ar: 'القياس والحماية' } },
      { id: 'e7', from: 'blade', to: 'ops', label: { en: 'Telemetry and protection', ar: 'القياس والحماية' } },
      { id: 'e8', from: 'px', to: 'ops', label: { en: 'Platform monitoring', ar: 'مراقبة المنصة' } }
    ],
    steps: [
      { title: { en: 'Request a service', ar: 'طلب خدمة' }, nodes: ['agencies', 'portal'], edges: ['e1'],
        text: { en: 'An agency selects an approved service class in the catalogue, for example a database tier or a file share.', ar: 'تختار إحدى الجهات فئة خدمة معتمدة من الكتالوج، مثل مستوى لقواعد البيانات أو مساحة ملفات مشتركة.' } },
      { title: { en: 'Apply policies', ar: 'تطبيق السياسات' }, nodes: ['portal', 'fusion', 'px'], edges: ['e2', 'e5'],
        text: { en: 'Supported array provisioning uses Everpure Fusion and the class’s storage policy. Kubernetes provisioning follows its own approved path through Portworx.', ar: 'يمر تجهيز المصفوفات المدعومة عبر Everpure Fusion وسياسة التخزين الخاصة بالفئة، أما تجهيز Kubernetes فيتبع مساره المعتمد عبر Portworx.' } },
      { title: { en: 'Match workloads', ar: 'مواءمة الأحمال' }, nodes: ['fusion', 'array', 'blade', 'px'], edges: ['e3', 'e4'],
        text: { en: 'Transactional and unstructured workloads use appropriately sized storage services: FlashArray for databases, FlashBlade for files and objects, Portworx for containers.', ar: 'تستخدم الأحمال التشغيلية وغير المهيكلة خدمات تخزين بحجم مناسب: FlashArray لقواعد البيانات، وFlashBlade للملفات والكائنات، وPortworx للحاويات.' } },
      { title: { en: 'Operate and protect', ar: 'التشغيل والحماية' }, nodes: ['array', 'blade', 'px', 'ops'], edges: ['e6', 'e7', 'e8'],
        text: { en: 'Shared operations monitor infrastructure and apply protection policies, while each agency’s access remains governed separately.', ar: 'يراقب فريق العمليات المشترك البنية التحتية ويطبق سياسات الحماية، بينما يبقى وصول كل جهة محكوماً بشكل منفصل.' } }
    ],
    limitations: { en: 'Agency isolation, service levels, governance and data residency depend on the full architecture and on the policies each government sets. The diagram does not show identity and access controls, network segmentation or the agencies’ own applications. Everpure Fusion manages supported arrays only, and Kubernetes provisioning follows its own path.', ar: 'يعتمد عزل الجهات ومستويات الخدمة والحوكمة وإقامة البيانات على البنية الكاملة وعلى السياسات التي تضعها كل حكومة. ولا يعرض المخطط ضوابط الهوية والوصول أو تقسيم الشبكة أو تطبيقات الجهات نفسها. ويدير Everpure Fusion المصفوفات المدعومة فقط، ويتبع تجهيز Kubernetes مساره الخاص.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (all direct references) */
  const STORIES = [
    { id: 'maryland-doit', kind: 'documented', scope: 'direct', date: null, region: { en: 'United States', ar: 'الولايات المتحدة' },
      customer: { en: 'Maryland Department of Information Technology (DoIT)', ar: 'إدارة تكنولوجيا المعلومات في ولاية ماريلاند (DoIT)' },
      title: { en: 'A modern shared storage platform for a state’s agencies', ar: 'منصة تخزين مشتركة حديثة لجهات الولاية' },
      products: ['evergreen-one', 'evergreen-forever', 'flasharray-x', 'pure1'],
      productsNote: { en: 'Named on the story: Evergreen//One, Evergreen//Forever, FlashArray//X (FlashArray//X20 and //X70) and Pure1. FlashArray//C is planned for the NAS environment.', ar: 'مذكورة في القصة: Evergreen//One وEvergreen//Forever وFlashArray//X (الطرازان FlashArray//X20 و//X70) وPure1. ومن المخطط استخدام FlashArray//C لبيئة NAS.' },
      challenge: { en: 'DoIT is the shared IT services provider for the State of Maryland, offering infrastructure-as-a-service and backup-as-a-service to state agencies. One of its key storage environments, a mix of disk arrays, solid-state drives and hyperconverged systems, was reaching end of life and had become costly and time-consuming to manage and scale.', ar: 'تعدّ DoIT مزود الخدمات التقنية المشتركة لولاية ماريلاند، وتقدم البنية التحتية كخدمة والنسخ الاحتياطي كخدمة لجهات الولاية. وكانت إحدى بيئات التخزين الرئيسية لديها، المكوّنة من مصفوفات قرصية وأقراص حالة صلبة وأنظمة متقاربة، تقترب من نهاية عمرها وأصبحت مكلفة ومستهلكة للوقت في الإدارة والتوسع.' },
      solution: { en: 'Evergreen//One underpins the backup-as-a-service environment, and FlashArray//X20 and //X70 systems underpin infrastructure-as-a-service, managed from a single point of control with Purity and monitored with Pure1.', ar: 'يدعم Evergreen//One بيئة النسخ الاحتياطي كخدمة، وتدعم أنظمة FlashArray//X20 و//X70 خدمة البنية التحتية، مع إدارتها من نقطة تحكم واحدة عبر Purity ومراقبتها عبر Pure1.' },
      results: [
        { en: '50% less time spent on storage management', ar: 'وقت أقل بنسبة 50% في إدارة التخزين', src: 'ep-maryland' },
        { en: '75% decrease in storage latency', ar: 'انخفاض زمن استجابة التخزين بنسبة 75%', src: 'ep-maryland' },
        { en: '94% reduction in data center energy consumption for storage', ar: 'خفض استهلاك الطاقة للتخزين في مركز البيانات بنسبة 94%', src: 'ep-maryland' },
        { en: 'Savings in excess of $1 million over a five-year period', ar: 'وفورات تتجاوز مليون دولار على مدى خمس سنوات', src: 'ep-maryland' },
        { en: 'Tier 0/1 storage footprint cut from 77U to just 3U', ar: 'تقليص مساحة تخزين المستويين 0 و1 من 77 وحدة خزانة إلى 3 وحدات فقط', src: 'ep-maryland' }
      ],
      relevance: { en: 'A state government’s shared IT provider offering storage as a service to many agencies: the shared cloud infrastructure and sustainable modernisation use cases in this industry.', ar: 'مزود خدمات تقنية مشتركة لحكومة ولاية يقدم التخزين كخدمة لجهات عديدة، وهو ما يجسد حالتي البنية السحابية المشتركة والتحديث المستدام في هذا القطاع.' },
      src: ['ep-maryland'] },

    { id: 'sg-ministry', kind: 'documented', scope: 'direct', date: null, portworx: true, region: { en: 'Singapore', ar: 'سنغافورة' },
      customer: { en: 'A government ministry in Singapore, with technology services partner NCS', ar: 'وزارة حكومية في سنغافورة، مع شريك الخدمات التقنية NCS' },
      title: { en: 'Preparing a ministry’s infrastructure for AI', ar: 'تهيئة البنية التحتية لوزارة حكومية لعصر الذكاء الاصطناعي' },
      products: ['flasharray', 'flashblade', 'portworx', 'safemode'],
      productsNote: { en: 'The story names FlashArray and FlashBlade (its product list shows FlashArray//X), Portworx and SafeMode. NCS implemented the environment.', ar: 'تذكر القصة FlashArray وFlashBlade (وتُظهر قائمة المنتجات فيها FlashArray//X)، وPortworx وSafeMode. وتولّت NCS تنفيذ البيئة.' },
      challenge: { en: 'Facing pressure to support an AI and cloud strategy, the ministry’s legacy storage had performance limits, a large physical footprint, management complexity and high power use. Stretched IT staff meant app development took years, and the ministry lacked a simple way to run containerised applications and protect data from ransomware.', ar: 'في ظل الضغط لدعم استراتيجية للذكاء الاصطناعي والسحابة، كان التخزين القديم لدى الوزارة محدود الأداء وكبير المساحة ومعقد الإدارة ومرتفع استهلاك الطاقة. ومع ضغط العمل على فريق التقنية، كان تطوير التطبيقات يستغرق سنوات، ولم تكن لدى الوزارة طريقة بسيطة لتشغيل التطبيقات المعبأة في حاويات وحماية البيانات من برامج الفدية.' },
      solution: { en: 'Virtual machines, production workloads and containerised environments run on FlashArray, with FlashBlade alongside. Portworx simplifies the containerised environments, and SafeMode keeps immutable snapshots for restores.', ar: 'تعمل الأجهزة الافتراضية وأحمال الإنتاج والبيئات المعبأة في حاويات على FlashArray، إلى جانب FlashBlade. ويبسّط Portworx إدارة بيئات الحاويات، ويحتفظ SafeMode بلقطات غير قابلة للتغيير للاستعادة.' },
      results: [
        { en: '94% savings in physical storage space: four racks of legacy storage reduced to less than a fourth of a rack', ar: 'توفير 94% من المساحة المادية للتخزين: تقليص أربع خزائن من التخزين القديم إلى أقل من ربع خزانة', src: 'ep-sg-ministry' },
        { en: '93% faster app development with more available IT resources', ar: 'تطوير التطبيقات أسرع بنسبة 93% بفضل توفر موارد تقنية أكبر', src: 'ep-sg-ministry' },
        { en: 'Data reduction of up to 7:1', ar: 'تقليص البيانات بنسبة تصل إلى 7:1', src: 'ep-sg-ministry' },
        { en: 'The typical seven-day training for new staff now takes just two hours', ar: 'التدريب المعتاد للموظفين الجدد انخفض من سبعة أيام إلى ساعتين', src: 'ep-sg-ministry' }
      ],
      relevance: { en: 'A national government ministry modernising for AI and containers on national infrastructure: the sovereign AI and shared cloud use cases in this industry.', ar: 'وزارة حكومية وطنية تحدّث بنيتها للذكاء الاصطناعي والحاويات على بنية تحتية وطنية، وهو ما يجسد حالتي الذكاء الاصطناعي السيادي والسحابة المشتركة في هذا القطاع.' },
      src: ['ep-sg-ministry'] },

    { id: 'scottish-govt', kind: 'documented', scope: 'direct', date: '2023-08', portworx: true, region: { en: 'United Kingdom', ar: 'المملكة المتحدة' },
      customer: { en: 'Scottish Government, Agriculture and Rural Economy (ARE) Directorate', ar: 'الحكومة الاسكتلندية، مديرية الزراعة والاقتصاد الريفي (ARE)' },
      title: { en: 'Cloud-native public services, free to move between clouds with Portworx', ar: 'خدمات عامة سحابية أصلية تتنقل بحرية بين السحابات مع Portworx' },
      products: ['portworx', 'flasharray'],
      productsNote: { en: 'The story names FlashArray (in use since 2015) and Portworx; the case study names Portworx Enterprise. The date is that of the case study.', ar: 'تذكر القصة FlashArray (قيد الاستخدام منذ 2015) وPortworx؛ وتذكر دراسة الحالة Portworx Enterprise. والتاريخ هو تاريخ دراسة الحالة.' },
      challenge: { en: 'The directorate assesses and pays around £750 million in subsidies a year. Its systems had to absorb spikes in web traffic as farmers’ application deadlines approached, and it wanted to follow the government’s cloud-first policy without being locked in to one cloud provider, although all its applications are stateful.', ar: 'تتولى المديرية تقييم ودفع إعانات تبلغ نحو 750 مليون جنيه إسترليني سنوياً. وكان على أنظمتها استيعاب ارتفاعات حركة الموقع مع اقتراب مواعيد تقديم طلبات المزارعين، وأرادت تطبيق سياسة الحكومة «السحابة أولاً» دون الارتهان لمزود سحابي واحد، رغم أن جميع تطبيقاتها ذات حالة.' },
      solution: { en: 'FlashArray runs in the primary data centre, and Portworx is a key pillar of the application development strategy, giving containerised applications and their data the freedom to move between clouds and on premises.', ar: 'يعمل FlashArray في مركز البيانات الرئيسي، ويمثل Portworx ركيزة أساسية في استراتيجية تطوير التطبيقات، إذ يمنح التطبيقات المعبأة في حاويات وبياناتها حرية التنقل بين السحابات والبيئة المحلية.' },
      results: [
        { en: 'A core application moved from on premises to AWS, then Azure, and back on premises in less than a minute and a half', ar: 'انتقل تطبيق أساسي من البيئة المحلية إلى AWS ثم إلى Azure وعاد إلى البيئة المحلية في أقل من دقيقة ونصف', src: 'ep-scottish-govt-pdf' },
        { en: 'Portworx rollout completed within two weeks', ar: 'اكتمل تطبيق Portworx خلال أسبوعين', src: 'ep-scottish-govt-pdf' },
        { en: 'Saves an average of 20 hours per month, now focused on process efficiencies', ar: 'توفير 20 ساعة شهرياً في المتوسط، تُوجَّه الآن إلى رفع كفاءة العمليات', src: 'ep-scottish-govt' },
        { en: 'Eliminates downtime with non-disruptive upgrades, failover and replication', ar: 'القضاء على التوقف بفضل الترقيات دون انقطاع والتحويل عند الأعطال والنسخ المتماثل', src: 'ep-scottish-govt' }
      ],
      relevance: { en: 'A government directorate running deadline-driven citizen services as containers, with the data free to move between clouds: the digital government and shared cloud use cases in this industry.', ar: 'مديرية حكومية تشغّل خدمات للمواطنين مرتبطة بمواعيد نهائية على الحاويات، مع حرية نقل البيانات بين السحابات، وهو ما يجسد حالتي الحكومة الرقمية والسحابة المشتركة في هذا القطاع.' },
      src: ['ep-scottish-govt', 'ep-scottish-govt-pdf'] },

    { id: 'apis-it', kind: 'documented', scope: 'direct', date: '2024-10', region: { en: 'Croatia', ar: 'كرواتيا' },
      customer: { en: 'APIS IT, IT services provider to the Croatian government', ar: 'APIS IT، مزود الخدمات التقنية للحكومة الكرواتية' },
      title: { en: 'Building a national government cloud', ar: 'بناء سحابة حكومية وطنية' },
      products: ['flasharray-x', 'flasharray-c', 'flasharray-e', 'flashblade-s', 'activecluster'],
      productsNote: { en: 'Listed on the story as FlashArray//X, FlashArray//C, FlashArray//E, FlashBlade//S and Portworx, with ActiveCluster for synchronous replication; the story says APIS IT plans to use Portworx in its Kubernetes environment. The date is that of the case study.', ar: 'مدرجة في القصة: FlashArray//X وFlashArray//C وFlashArray//E وFlashBlade//S وPortworx، مع ActiveCluster للنسخ المتماثل المتزامن؛ وتذكر القصة أن APIS IT تخطط لاستخدام Portworx في بيئة Kubernetes لديها. والتاريخ هو تاريخ دراسة الحالة.' },
      challenge: { en: 'APIS IT runs nearly 90% of the government’s critical systems and develops Croatia’s government cloud. It needed consolidated, secure storage that could start small and grow with smart city and other workloads, with VMware and Oracle environments recoverable quickly after a natural disaster or ransomware attack.', ar: 'تشغّل APIS IT قرابة 90% من الأنظمة الحيوية للحكومة وتطوّر السحابة الحكومية في كرواتيا. واحتاجت إلى تخزين موحد وآمن يبدأ صغيراً وينمو مع أحمال المدن الذكية وغيرها، مع إمكانية استعادة بيئات VMware وOracle بسرعة بعد كارثة طبيعية أو هجوم فدية.' },
      solution: { en: 'FlashArray//X and FlashArray//C hold general data, FlashArray//E an active data repository and FlashBlade//S real-time analytics, used heavily by municipalities building smart city applications. Synchronous replication with ActiveCluster between two data centres protects the government cloud.', ar: 'يحتفظ FlashArray//X وFlashArray//C بالبيانات العامة، وFlashArray//E بمستودع بيانات نشط، وFlashBlade//S بالتحليلات الفورية التي تستخدمها البلديات بكثافة لبناء تطبيقات المدن الذكية. ويحمي النسخ المتماثل المتزامن عبر ActiveCluster بين مركزي بيانات السحابة الحكومية.' },
      results: [
        { en: '500 separate servers consolidated into two data centres that form the backbone of the government cloud', ar: 'دمج 500 خادم منفصل في مركزي بيانات يشكلان العمود الفقري للسحابة الحكومية', src: 'ep-apis-it' },
        { en: 'New cloud services provisioned in as little as 45 minutes, where it previously took days', ar: 'تجهيز خدمات سحابية جديدة في 45 دقيقة فقط، بعد أن كان ذلك يستغرق أياماً', src: 'ep-apis-it' },
        { en: 'All workloads can switch to an available data centre in less than a minute', ar: 'إمكانية تحويل جميع الأحمال إلى مركز بيانات متاح في أقل من دقيقة', src: 'ep-apis-it' },
        { en: '80% smaller storage footprint: three petabytes in six rack units, compared with three full racks before', ar: 'مساحة تخزين أصغر بنسبة 80%: ثلاثة بيتابايت في ست وحدات خزانة، مقارنة بثلاث خزائن كاملة سابقاً', src: 'ep-apis-it' }
      ],
      relevance: { en: 'A national government cloud serving registers, health systems, GIS and smart city analytics: the shared cloud, smart city and cyber resilience use cases in this industry.', ar: 'سحابة حكومية وطنية تخدم السجلات والأنظمة الصحية ونظم المعلومات الجغرافية وتحليلات المدن الذكية، وهو ما يجسد حالات السحابة المشتركة والمدن الذكية والمرونة السيبرانية في هذا القطاع.' },
      src: ['ep-apis-it', 'ep-apis-it-pdf'] },

    { id: 'la-ots', kind: 'documented', scope: 'direct', date: null, region: { en: 'United States', ar: 'الولايات المتحدة' },
      customer: { en: 'Louisiana Office of Technology Services (LA OTS)', ar: 'مكتب خدمات التكنولوجيا في ولاية لويزيانا (LA OTS)' },
      title: { en: 'Cyber resilience for a state’s shared public services', ar: 'المرونة السيبرانية للخدمات العامة المشتركة في الولاية' },
      products: ['flashblade', 'flasharray-x', 'flasharray-xl', 'flasharray-c', 'safemode', 'evergreen-one', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed on the story as FlashBlade, FlashArray//X, FlashArray//XL, FlashArray//C, Evergreen//One, Evergreen//Forever and Pure1, with SafeMode Snapshots; backup software and orchestrated recovery are from partner Commvault.', ar: 'مدرجة في القصة: FlashBlade وFlashArray//X وFlashArray//XL وFlashArray//C وEvergreen//One وEvergreen//Forever وPure1، مع لقطات SafeMode؛ أما برامج النسخ الاحتياطي والتعافي المنسق فمن الشريك Commvault.' },
      challenge: { en: 'After a major cyberattack in 2019, the state’s shared IT provider, which serves agencies from education to SNAP and Medicaid, needed to recover large volumes of data faster. On legacy disk, refreshing its 11TB Medicaid database took up to 36 hours.', ar: 'بعد هجوم سيبراني كبير عام 2019، احتاج مزود الخدمات التقنية المشتركة في الولاية، الذي يخدم جهات من التعليم إلى برنامجي SNAP وMedicaid، إلى استعادة كميات كبيرة من البيانات بسرعة أكبر. وعلى الأقراص القديمة، كان تحديث قاعدة بيانات Medicaid بحجم 11 تيرابايت يستغرق حتى 36 ساعة.' },
      solution: { en: 'FlashBlade is the primary backup target for Commvault, with SafeMode Snapshots protecting the storage layer. FlashArray//C, //X and //XL were added for databases, file storage and long-term archives, protecting around 10,000 databases and 3,000 virtual machines.', ar: 'يعمل FlashBlade كوجهة النسخ الاحتياطي الرئيسية لبرنامج Commvault، مع لقطات SafeMode لحماية طبقة التخزين. وأُضيفت FlashArray//C و//X و//XL لقواعد البيانات وتخزين الملفات والأرشيف طويل الأمد، لحماية نحو 10,000 قاعدة بيانات و3,000 جهاز افتراضي.' },
      results: [
        { en: 'Recovery point objective shortened by 99% and recovery time objective by 92%', ar: 'تقليص هدف نقطة الاستعادة بنسبة 99% وهدف زمن الاستعادة بنسبة 92%', src: 'ep-la-ots' },
        { en: 'Database refreshes cut from up to 36 hours to 15 minutes', ar: 'تقليص زمن تحديث قواعد البيانات من 36 ساعة إلى 15 دقيقة', src: 'ep-la-ots' },
        { en: 'Zero downtime during storage upgrades and updates', ar: 'صفر توقف أثناء ترقيات التخزين وتحديثاته', src: 'ep-la-ots' }
      ],
      relevance: { en: 'Shared infrastructure behind benefits, health and education services, rebuilt for faster recovery after a real attack: the cyber resilience and disaster recovery use case in this industry.', ar: 'بنية تحتية مشتركة تقف خلف خدمات الإعانات والصحة والتعليم، أُعيد بناؤها لتعافٍ أسرع بعد هجوم فعلي، وهو ما يجسد حالة المرونة السيبرانية والتعافي من الكوارث في هذا القطاع.' },
      src: ['ep-la-ots'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting the CM’s three horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Shared national digital infrastructure', ar: 'بنية رقمية وطنية مشتركة' },
      text: { en: 'Governments build shared, reusable platforms, such as a national digital identity, instead of separate systems in every entity.', ar: 'تبني الحكومات منصات مشتركة قابلة لإعادة الاستخدام، مثل الهوية الرقمية الوطنية، بدلاً من أنظمة منفصلة في كل جهة.' },
      data: { en: 'More services depend on the same core data, so its availability and protection matter more.', ar: 'تعتمد خدمات أكثر على البيانات الأساسية نفسها، فتزداد أهمية إتاحتها وحمايتها.' }, src: ['wam-uaepass-2026'] },
    { h: 'near', kind: 'indicative', title: { en: 'Consolidation onto shared storage', ar: 'الدمج في تخزين مشترك' },
      text: { en: 'Shared-services providers retire agency-by-agency arrays and offer storage as a catalogue of services.', ar: 'تستغني جهات الخدمات المشتركة عن المصفوفات المنفصلة لكل جهة، وتقدم التخزين ككتالوج من الخدمات.' },
      data: { en: 'Fewer, denser platforms with common protection policies and one view of capacity.', ar: 'منصات أقل عدداً وأعلى كثافة، بسياسات حماية موحدة ورؤية واحدة للسعة.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'From digital to agentic government', ar: 'من الحكومة الرقمية إلى الحكومة الوكيلة' },
      text: { en: 'Governments pilot AI assistants and agents that carry out routine tasks and help run operations, with people overseeing them.', ar: 'تجرّب الحكومات مساعدين ووكلاء ذكيين ينفذون المهام الروتينية ويساعدون في إدارة العمليات، تحت إشراف بشري.' },
      data: { en: 'AI-ready data pipelines on national infrastructure, with a clear audit of what each agent used.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي على بنية تحتية وطنية، مع تدقيق واضح لما استخدمه كل وكيل ذكي.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Proactive, once-only services', ar: 'خدمات استباقية تُقدَّم فيها البيانات مرة واحدة' },
      text: { en: 'Services start from life events and data the government already holds, rather than from forms.', ar: 'تنطلق الخدمات من أحداث الحياة ومن البيانات المتوفرة لدى الحكومة، لا من النماذج.' },
      data: { en: 'Fast, governed sharing between ministries, each keeping control of its own data.', ar: 'تبادل سريع ومحكوم بين الجهات، مع احتفاظ كل جهة بالتحكم في بياناتها.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Sovereign AI on national data', ar: 'ذكاء اصطناعي سيادي على البيانات الوطنية' },
      text: { en: 'Governments train and run their own models on national data, in national data centres.', ar: 'تدرّب الحكومات نماذجها وتشغّلها على البيانات الوطنية، في مراكز بيانات وطنية.' },
      data: { en: 'Large, protected data platforms with the throughput for training and the controls for public accountability.', ar: 'منصات بيانات كبيرة ومحمية، بإنتاجية تكفي للتدريب وضوابط تحقق المساءلة العامة.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Data services defined by policy', ar: 'خدمات بيانات تحددها السياسات' },
      text: { en: 'Agencies ask for an outcome, such as a protected database in the country, and policies place the data across approved environments.', ar: 'تطلب الجهات نتيجة محددة، مثل قاعدة بيانات محمية داخل الدولة، وتتولى السياسات توزيع البيانات عبر البيئات المعتمدة.' },
      data: { en: 'Consistent policies for placement, protection and residency across on-premises and approved cloud environments.', ar: 'سياسات موحدة لتوزيع البيانات وحمايتها وإقامتها عبر البيئات المحلية والسحابية المعتمدة.' } }
  ];

  return {
    id: 'government', reviewed: '2026-12-03',
    intro: {
      en: 'Shared, resilient infrastructure for digital public services, sovereign AI, smart cities and government-wide modernisation.',
      ar: 'بنية تحتية مشتركة ومرنة للخدمات العامة الرقمية والذكاء الاصطناعي السيادي والمدن الذكية وتحديث العمل الحكومي بأكمله.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Consolidate shared storage and improve data protection.', ar: 'دمج التخزين المشترك وتعزيز حماية البيانات.' },
      mid: { en: 'Scale governed sovereign AI and self-service platforms.', ar: 'توسيع الذكاء الاصطناعي السيادي المحكوم ومنصات الخدمة الذاتية.' },
      long: { en: 'Move toward policy-driven government data services across approved environments.', ar: 'التوجه نحو خدمات بيانات حكومية تقودها السياسات عبر البيئات المعتمدة.' }
    },
    outlook: OUTLOOK
  };
});
