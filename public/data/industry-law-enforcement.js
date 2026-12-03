/* =====================================================================
   EVERPURE EXPERIENCE: LAW ENFORCEMENT & PUBLIC SAFETY

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by third parties (the European Commission's
     Directorate-General for Migration and Home Affairs, and the Government of Dubai Media
     Office reporting Dubai Police data) and link to their source. Each figure was checked on
     the source page on 3 December 2026.
   - Customer stories were searched on everpuredata.com on 3 December 2026. Two are published
     Everpure implementations in the justice and law enforcement sector (a government justice
     department and Scotland's prosecution service). The third is a city government whose
     platform also serves its police department, labelled as adjacent. Results are quoted from
     Everpure's own customer pages and case-study PDFs.
   - Police forces, prosecutors and their solution partners own the applications, AI models
     and decisions. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'ec-lawful-access-2025': {
      title: 'Commission presents Roadmap for effective and lawful access to data for law enforcement',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/news/commission-presents-roadmap-effective-and-lawful-access-data-law-enforcement-2025-06-24_en', date: '2025-06-24', checked: '2026-12-03'
    },
    'dxb-police-q4-2025': {
      title: 'Dubai Police’s Command-and-Control Centre handles more than 1.4 million calls during Q4 of 2025',
      publisher: { en: 'Government of Dubai Media Office', ar: 'المكتب الإعلامي لحكومة دبي' },
      url: 'https://www.mediaoffice.ae/en/news/2026/january/25--01/dubai-police-record-strong-emergency-response-with-14-million-calls-answered-in-q4-2025', date: '2026-01-25', checked: '2026-12-03'
    },
    'ec-europol': {
      title: 'Cooperation with Europol',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/policies/internal-security/law-enforcement-cooperation/cooperation-europol_en', date: '2026-12-01', checked: '2026-12-03'
    },
    'ec-e-evidence': {
      title: 'E-evidence',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/policies/internal-security/cybercrime/e-evidence_en', date: '2026-09-30', checked: '2026-12-03'
    },
    'ec-info-exchange': {
      title: 'Information exchange (the Prüm II framework)',
      publisher: { en: 'European Commission, Migration and Home Affairs', ar: 'المفوضية الأوروبية، الهجرة والشؤون الداخلية' },
      url: 'https://home-affairs.ec.europa.eu/policies/internal-security/law-enforcement-cooperation/information-exchange_en', date: '2025-06-16', checked: '2026-12-03'
    },
    'ep-fighting-crime': {
      title: 'Fighting Crime with a Modern IT Backbone',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/fighting-crime-with-a-modern-it-backbone.html', date: null, checked: '2026-12-03'
    },
    'ep-fighting-crime-pdf': {
      title: 'Fighting Crime with a Modern IT Backbone (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-fighting-crime-with-modern-it-backbone.pdf', date: '2024-02', checked: '2026-12-03'
    },
    'ep-copfs': {
      title: 'COPFS Secures Data for Scotland’s Justice System',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/copfs.html', date: null, checked: '2026-12-03'
    },
    'ep-copfs-pdf': {
      title: 'COPFS Turns to Pure to Bring Its Data to Justice (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-copfs.pdf', date: '2022-05', checked: '2026-12-03'
    },
    'ep-phoenix': {
      title: 'How Phoenix powers 1.6M residents with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/city-of-phoenix.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'eu-e-evidence', viz: 'ring', value: 85, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of criminal investigations in the EU rely on electronic evidence', ar: 'من التحقيقات الجنائية في الاتحاد الأوروبي تعتمد على الأدلة الإلكترونية' },
      src: ['ec-lawful-access-2025'] },
    { id: 'dxb-calls', viz: 'count', value: 1.46, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'calls handled by Dubai Police’s Command-and-Control Centre in the fourth quarter of 2025, with 99.5% answered in under 10 seconds', ar: 'مكالمة تعامل معها مركز القيادة والسيطرة في شرطة دبي خلال الربع الأخير من 2025، وأُجيب عن 99.5% منها في أقل من 10 ثوانٍ' },
      src: ['dxb-police-q4-2025'] },
    { id: 'eu-siena', viz: 'count', value: 3800, approx: true, unit: { en: 'authorities', ar: 'جهة' }, kind: 'context',
      label: { en: 'law enforcement authorities connected to Europol’s secure channel for exchanging criminal information (SIENA)', ar: 'من جهات إنفاذ القانون مرتبطة بقناة يوروبول الآمنة لتبادل المعلومات الجنائية (SIENA)' },
      src: ['ec-europol'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'clock', title: { en: 'Faster response to every call', ar: 'استجابة أسرع لكل بلاغ' },
        text: { en: 'Answer emergency calls in seconds and put the right unit on scene sooner, with the full picture of the incident.', ar: 'الرد على بلاغات الطوارئ في ثوانٍ وإيصال الوحدة المناسبة إلى الموقع بشكل أسرع، مع صورة كاملة عن الحادث.' } },
      { icon: 'video', title: { en: 'Digital evidence at scale', ar: 'الأدلة الرقمية على نطاق واسع' },
        text: { en: 'Body-worn cameras, CCTV, phones and computers now feed most investigations, and the volume keeps growing.', ar: 'أصبحت الكاميرات المحمولة على الجسم وكاميرات المراقبة والهواتف والحواسيب مصدراً لمعظم التحقيقات، وحجمها في نمو مستمر.' } },
      { icon: 'search', title: { en: 'Investigations that connect the dots', ar: 'تحقيقات تربط الخيوط ببعضها' },
        text: { en: 'Bring records, video and seized data together so investigators find leads quickly and build stronger cases.', ar: 'جمع السجلات والفيديو والبيانات المضبوطة في مكان واحد ليصل المحققون إلى الخيوط بسرعة ويبنوا قضايا أقوى.' } },
      { icon: 'link', title: { en: 'Evidence that stands up in court', ar: 'أدلة تصمد أمام القضاء' },
        text: { en: 'Prove where each item came from and that it has not changed, from collection to trial.', ar: 'إثبات مصدر كل دليل وأنه لم يتغير، منذ جمعه وحتى المحاكمة.' } },
      { icon: 'network', title: { en: 'Sharing with partners', ar: 'تبادل المعلومات مع الشركاء' },
        text: { en: 'Exchange information securely with prosecutors, courts, other forces and international partners.', ar: 'تبادل المعلومات بأمان مع النيابة العامة والمحاكم وأجهزة الشرطة الأخرى والشركاء الدوليين.' } }
    ],
    infra: [
      { icon: 'pulse', title: { en: 'Always on, every hour', ar: 'جاهزية دائمة على مدار الساعة' },
        text: { en: 'Command and control systems cannot stop for maintenance, upgrades or a site failure. When dispatch stops, help is delayed.', ar: 'لا يمكن لأنظمة القيادة والسيطرة أن تتوقف للصيانة أو الترقية أو عند تعطل أحد المواقع. وإذا توقف توجيه الدوريات تأخرت المساعدة.' } },
      { icon: 'stack', title: { en: 'Explosive growth in video', ar: 'نمو هائل في بيانات الفيديو' },
        text: { en: 'Every new camera adds footage that must be ingested, searched and kept for the retention period set by law.', ar: 'تضيف كل كاميرا جديدة تسجيلات يجب استقبالها والبحث فيها والاحتفاظ بها طوال المدة التي يحددها القانون.' } },
      { icon: 'doc', title: { en: 'Long, defensible retention', ar: 'احتفاظ طويل وقابل للإثبات' },
        text: { en: 'Case files and evidence may be needed years later, for appeals or reopened cases, and must still be intact.', ar: 'قد تكون ملفات القضايا والأدلة مطلوبة بعد سنوات، في الطعون أو القضايا المعاد فتحها، ويجب أن تبقى سليمة.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Police systems are a target. Recovery has to be fast and from copies an attacker could not change or delete.', ar: 'أنظمة الشرطة هدف للهجمات. ويجب أن يكون التعافي سريعاً ومن نسخ لم يتمكن المهاجم من تغييرها أو حذفها.' } },
      { icon: 'layers', title: { en: 'Silos across units and sites', ar: 'جزر بيانات بين الوحدات والمواقع' },
        text: { en: 'Separate systems for dispatch, records, evidence and forensics each have their own storage, which makes data hard to bring together.', ar: 'لكل نظام من أنظمة التوجيه والسجلات والأدلة والأدلة الجنائية تخزينه الخاص، مما يصعّب جمع البيانات معاً.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native applications', ar: 'الانتقال إلى التطبيقات السحابية الأصلية' },
        text: { en: 'New public-safety applications run on containers and Kubernetes, and still need persistent, protected data kept under national control.', ar: 'تعمل تطبيقات السلامة العامة الجديدة على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية تبقى تحت السيطرة الوطنية.' } }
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
        { icon: 'radar', label: { en: 'Incident and dispatch data', ar: 'بيانات الحوادث والتوجيه' }, v: [3, 2, 2, 3] },
        { icon: 'video', label: { en: 'Body-worn and CCTV video', ar: 'فيديو الكاميرات المحمولة والمراقبة' }, v: [2, 3, 3, 3] },
        { icon: 'data', label: { en: 'Digital forensic images', ar: 'نسخ الأدلة الجنائية الرقمية' }, v: [2, 3, 3, 3] },
        { icon: 'face', label: { en: 'Criminal records and biometrics', ar: 'السجلات الجنائية والقياسات الحيوية' }, v: [3, 2, 3, 3] },
        { icon: 'doc', label: { en: 'Case files and documents', ar: 'ملفات القضايا والوثائق' }, v: [2, 2, 3, 3] },
        { icon: 'aispark', label: { en: 'Analytics and AI data', ar: 'بيانات التحليل والذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: seven use cases (proposed applications) */
  const USE_CASES = [
    { id: 'digital-evidence', icon: 'data', kind: 'proposed', products: ['flashblade-s', 'flasharray-e', 'safemode'],
      title: { en: 'Digital evidence management', ar: 'إدارة الأدلة الرقمية' },
      summary: { en: 'One protected place for the files, images and extractions behind every case.', ar: 'مكان واحد ومحمي للملفات والصور والبيانات المستخرجة التي تقوم عليها كل قضية.' },
      challenge: { en: 'Phones, computers and cameras produce terabytes of evidence per case. It has to be ingested quickly, examined by several teams and kept intact for years.', ar: 'تُنتج الهواتف والحواسيب والكاميرات تيرابايتات من الأدلة في كل قضية. ويجب استقبالها بسرعة، وفحصها من فرق عدة، والحفاظ عليها سليمة لسنوات.' },
      requirements: [
        { en: 'Fast ingest and shared access for forensic and investigation tools', ar: 'استقبال سريع ووصول مشترك لأدوات الأدلة الجنائية والتحقيق' },
        { en: 'Retention for the life of a case, and beyond for appeals', ar: 'احتفاظ طوال عمر القضية، وما بعده لمراحل الطعن' },
        { en: 'Copies that cannot be altered or deleted', ar: 'نسخ لا يمكن تعديلها أو حذفها' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds active evidence on unified file and object storage, shared by the force’s forensic and review tools.', ar: 'يحتفظ بالأدلة النشطة على تخزين موحد للملفات والكائنات، تتشاركه أدوات الفحص والمراجعة لدى الجهاز.' } },
        { p: 'flasharray-e', how: { en: 'Keeps evidence from closed cases for its retention period at disk economics, still on flash.', ar: 'يحتفظ بأدلة القضايا المغلقة طوال مدة الاحتفاظ بتكلفة تقارب الأقراص، مع بقائها على الفلاش.' } },
        { p: 'safemode', how: { en: 'Takes immutable snapshots of the evidence store.', ar: 'يلتقط لقطات غير قابلة للتغيير من مخزن الأدلة.' } }
      ],
      value: [
        { en: 'Forensic teams work on the same data instead of copying it between systems', ar: 'تعمل فرق الأدلة الجنائية على البيانات نفسها بدلاً من نسخها بين الأنظمة' },
        { en: 'Older evidence stays retrievable without a slow, separate archive', ar: 'تبقى الأدلة القديمة قابلة للاسترجاع دون أرشيف بطيء ومنفصل' }
      ],
      note: { en: 'Chain of custody and evidence rules are applied by the force’s evidence application; Everpure provides the storage underneath it.', ar: 'يطبّق تطبيق الأدلة لدى الجهاز قواعد سلسلة الحيازة والأدلة؛ وتوفر Everpure التخزين الذي يعمل عليه.' } },

    { id: 'video', icon: 'video', kind: 'proposed', products: ['flashblade-s', 'flasharray-e', 'evergreen-one'],
      title: { en: 'Body-worn and CCTV video', ar: 'فيديو الكاميرات المحمولة على الجسم وكاميرات المراقبة' },
      summary: { en: 'Continuous ingest of officer and city camera footage, ready to search and review.', ar: 'استقبال مستمر لتسجيلات كاميرات الضباط وكاميرات المدينة، جاهزة للبحث والمراجعة.' },
      challenge: { en: 'Thousands of cameras upload footage every shift. Investigators need to find and review clips quickly, while footage is kept for periods set by law.', ar: 'ترفع آلاف الكاميرات تسجيلاتها في كل مناوبة. ويحتاج المحققون إلى إيجاد المقاطع ومراجعتها بسرعة، مع الاحتفاظ بالتسجيلات للمدد التي يحددها القانون.' },
      requirements: [
        { en: 'Sustained ingest from many cameras at once, at shift change', ar: 'استقبال متواصل من عدد كبير من الكاميرات في الوقت نفسه، عند تبديل المناوبات' },
        { en: 'Video analytics reading the same data while it is written', ar: 'قراءة أدوات تحليل الفيديو للبيانات نفسها أثناء كتابتها' },
        { en: 'Capacity that grows with the camera estate, without large up-front purchases', ar: 'سعة تنمو مع عدد الكاميرات، دون مشتريات كبيرة مسبقة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Takes in the footage and serves the video management and analytics tools from one file and object platform.', ar: 'يستقبل التسجيلات ويخدم أدوات إدارة الفيديو وتحليله من منصة واحدة للملفات والكائنات.' } },
        { p: 'flasharray-e', how: { en: 'Keeps older footage for its retention period on all-flash capacity.', ar: 'يحتفظ بالتسجيلات الأقدم طوال مدة الاحتفاظ بسعة فلاش بالكامل.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow the number of cameras as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع عدد الكاميرات كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Investigators review footage without waiting for it to be restored from tape', ar: 'يراجع المحققون التسجيلات دون انتظار استعادتها من الأشرطة' },
        { en: 'New cameras are added without redesigning the storage', ar: 'تُضاف كاميرات جديدة دون إعادة تصميم التخزين' }
      ] },

    { id: 'investigations', icon: 'analytics', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-x'],
      title: { en: 'Investigation analytics and AI', ar: 'تحليلات التحقيق والذكاء الاصطناعي' },
      summary: { en: 'Fast data for the force’s own analytics and AI tools, on infrastructure it controls.', ar: 'بيانات سريعة لأدوات التحليل والذكاء الاصطناعي الخاصة بالجهاز، على بنية تحتية يتحكم بها.' },
      challenge: { en: 'Analysts search across records, video, call data and seized material to find links. Their tools, often running on Kubernetes, slow down when data access is slow.', ar: 'يبحث المحللون في السجلات والفيديو وبيانات الاتصالات والمواد المضبوطة لإيجاد الروابط. وتتباطأ أدواتهم، التي تعمل غالباً على Kubernetes، عندما يكون الوصول إلى البيانات بطيئاً.' },
      requirements: [
        { en: 'High throughput for many analytics and AI jobs at once', ar: 'إنتاجية عالية لعدد كبير من مهام التحليل والذكاء الاصطناعي في الوقت نفسه' },
        { en: 'Persistent data and recovery for analytics platforms on Kubernetes', ar: 'بيانات دائمة وتعافٍ لمنصات التحليل العاملة على Kubernetes' },
        { en: 'Sensitive data kept on national infrastructure', ar: 'إبقاء البيانات الحساسة على بنية تحتية وطنية' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds analytics and AI tools with video, documents and extracted data at high throughput.', ar: 'يغذي أدوات التحليل والذكاء الاصطناعي بالفيديو والوثائق والبيانات المستخرجة بإنتاجية عالية.' } },
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and recovery for the analytics platform on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً لمنصة التحليل العاملة على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant, space-efficient copies of records databases for analysis and testing.', ar: 'يوفر نسخاً فورية وموفرة للمساحة من قواعد بيانات السجلات للتحليل والاختبار.' } }
      ],
      value: [
        { en: 'Analysis finishes sooner, so leads reach investigators while they still matter', ar: 'ينتهي التحليل أسرع، فتصل الخيوط إلى المحققين في وقتها' },
        { en: 'Analytics run where the data is, without moving it to a public cloud', ar: 'تعمل التحليلات حيث توجد البيانات، دون نقلها إلى سحابة عامة' }
      ],
      note: { en: 'The analytics, models and conclusions are the force’s; investigators make the decisions. Everpure provides the data infrastructure.', ar: 'التحليلات والنماذج والاستنتاجات تعود إلى الجهاز، والقرار للمحققين. وتوفر Everpure بنية البيانات.' } },

    { id: 'command-control', icon: 'antenna', kind: 'proposed', products: ['flasharray-x', 'evergreen-forever', 'pure1'],
      title: { en: 'Command and control and emergency dispatch', ar: 'القيادة والسيطرة وتوجيه الطوارئ' },
      summary: { en: 'Always-on data for the systems that answer calls and send help.', ar: 'بيانات متاحة دائماً للأنظمة التي تستقبل البلاغات وترسل المساعدة.' },
      challenge: { en: 'Every second counts between a call and a unit on scene. The dispatch and incident databases must respond instantly and stay up through failures, maintenance and upgrades.', ar: 'كل ثانية مهمة بين البلاغ ووصول الوحدة إلى الموقع. ويجب أن تستجيب قواعد بيانات التوجيه والحوادث فوراً وأن تبقى تعمل أثناء الأعطال والصيانة والترقيات.' },
      requirements: [
        { en: 'Consistently low latency for incident and dispatch databases, at peak', ar: 'زمن استجابة منخفض وثابت لقواعد بيانات الحوادث والتوجيه في أوقات الذروة' },
        { en: 'No data loss and no downtime if a site fails', ar: 'عدم فقدان البيانات وعدم التوقف عند تعطل أحد المواقع' },
        { en: 'Upgrades without a maintenance window', ar: 'ترقيات دون نافذة صيانة' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the command and control databases, with synchronous replication between two sites.', ar: 'يستضيف قواعد بيانات القيادة والسيطرة، مع نسخ متماثل متزامن بين موقعين.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, so the control room never goes offline for a refresh.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، فلا تتوقف غرفة العمليات بسبب أي تحديث.' } },
        { p: 'pure1', how: { en: 'Shows capacity and performance trends ahead of major events and seasonal peaks.', ar: 'يعرض اتجاهات السعة والأداء قبل الفعاليات الكبرى ومواسم الذروة.' } }
      ],
      value: [
        { en: 'The dispatch application gets a predictable response from its data, on the busiest night of the year', ar: 'يحصل تطبيق التوجيه على استجابة ثابتة من بياناته، حتى في أكثر ليالي العام ازدحاماً' },
        { en: 'The control room stays in service through maintenance and site failures', ar: 'تبقى غرفة العمليات في الخدمة أثناء الصيانة وتعطل المواقع' }
      ] },

    { id: 'records-biometrics', icon: 'face', kind: 'proposed', products: ['flasharray-xl', 'safemode', 'fusion'],
      title: { en: 'Criminal records and biometric identification', ar: 'السجلات الجنائية والتعرف بالقياسات الحيوية' },
      summary: { en: 'The national systems of record for people, offences and fingerprints, fast and protected.', ar: 'أنظمة السجلات الوطنية للأشخاص والجرائم والبصمات، سريعة ومحمية.' },
      challenge: { en: 'Officers on the street and in custody suites check identities against records and fingerprints in moments. These are large, shared databases that must never lose a record.', ar: 'يتحقق الضباط في الميدان وفي مراكز الاحتجاز من الهويات مقابل السجلات والبصمات في لحظات. وهي قواعد بيانات كبيرة ومشتركة لا يجوز أن تفقد أي سجل.' },
      requirements: [
        { en: 'Low latency for identity and records queries from every site', ar: 'زمن استجابة منخفض لاستعلامات الهوية والسجلات من كل موقع' },
        { en: 'Room to consolidate large national databases on one platform', ar: 'سعة تكفي لدمج قواعد بيانات وطنية كبيرة على منصة واحدة' },
        { en: 'Consistent protection and immutable recovery points across sites', ar: 'حماية موحدة ونقاط استعادة غير قابلة للتغيير عبر المواقع' }
      ],
      fit: [
        { p: 'flasharray-xl', how: { en: 'Consolidates large records and biometric databases on high-performance block storage.', ar: 'يدمج قواعد بيانات السجلات والقياسات الحيوية الكبيرة على تخزين كتل عالي الأداء.' } },
        { p: 'safemode', how: { en: 'Keeps immutable recovery points of the records.', ar: 'يحتفظ بنقاط استعادة غير قابلة للتغيير للسجلات.' } },
        { p: 'fusion', how: { en: 'Applies the same protection and placement policies across arrays and sites.', ar: 'يطبق سياسات الحماية والتوزيع نفسها عبر المصفوفات والمواقع.' } }
      ],
      value: [
        { en: 'Identity checks return in moments, wherever the officer is', ar: 'تعود نتائج التحقق من الهوية في لحظات، أينما كان الضابط' },
        { en: 'Fewer, larger systems to run, with less floor space and power', ar: 'أنظمة أقل وأكبر، بمساحة وطاقة أقل' }
      ] },

    { id: 'cloud-native', icon: 'cube', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Cloud-native public-safety applications', ar: 'تطبيقات السلامة العامة السحابية الأصلية' },
      summary: { en: 'Persistent, protected data for officer apps, citizen reporting and case services on Kubernetes.', ar: 'بيانات دائمة ومحمية لتطبيقات الضباط وبلاغات الجمهور وخدمات القضايا على Kubernetes.' },
      challenge: { en: 'Mobile apps for officers, online crime reporting and case portals are built as containerized services. They must scale with demand, change quickly and still hold case data safely.', ar: 'تُبنى تطبيقات الضباط على الأجهزة المحمولة والإبلاغ الإلكتروني عن الجرائم وبوابات القضايا كخدمات في حاويات. ويجب أن تتوسع مع الطلب وأن تتغير بسرعة، مع حفظ بيانات القضايا بأمان.' },
      requirements: [
        { en: 'Persistent storage for stateful applications on Kubernetes', ar: 'تخزين دائم للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Backup and disaster recovery for applications together with their data', ar: 'نسخ احتياطي وتعافٍ من الكوارث للتطبيقات مع بياناتها' },
        { en: 'Self-service for development teams, consistent on-premises and in a sovereign cloud', ar: 'خدمة ذاتية لفرق التطوير، بشكل موحد في البيئة المحلية والسحابة السيادية' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow demand as a subscription.', ar: 'يتيح للسعة أن تتبع الطلب كاشتراك.' } }
      ],
      value: [
        { en: 'New services reach officers and the public without waiting for storage requests', ar: 'تصل الخدمات الجديدة إلى الضباط والجمهور دون انتظار طلبات التخزين' },
        { en: 'Containerized services recover with their data, not only their code', ar: 'تتعافى الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', portworx: true, products: ['safemode', 'portworx', 'pure1'],
      title: { en: 'Cyber resilience for police and justice systems', ar: 'المرونة السيبرانية لأنظمة الشرطة والعدالة' },
      summary: { en: 'Recovery points an attacker cannot change, for dispatch, records and evidence.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، لأنظمة التوجيه والسجلات والأدلة.' },
      challenge: { en: 'If ransomware reaches police systems, the force must keep answering calls, restore quickly and show that evidence was not tampered with.', ar: 'إذا وصلت برامج الفدية إلى أنظمة الشرطة، يجب أن يواصل الجهاز استقبال البلاغات وأن يتعافى بسرعة وأن يثبت أن الأدلة لم يُعبث بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'Fast restore at scale, starting with the most critical services', ar: 'استعادة سريعة على نطاق واسع، بدءاً بالخدمات الأكثر أهمية' },
        { en: 'The same protection for containerized applications', ar: 'الحماية نفسها للتطبيقات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'portworx', how: { en: 'Backs up and recovers Kubernetes applications together with their data.', ar: 'ينسخ تطبيقات Kubernetes احتياطياً ويستعيدها مع بياناتها.' } },
        { p: 'pure1', how: { en: 'Gives the operations team one view of the storage estate during an incident.', ar: 'يمنح فريق العمليات رؤية موحدة لبيئة التخزين أثناء الحادث.' } }
      ],
      value: [
        { en: 'A clean copy of records and evidence is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة من السجلات والأدلة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to public services after an incident', ar: 'تعطل أقصر للخدمات المقدمة للجمهور بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'From emergency call to evidence, investigation and records', ar: 'من بلاغ الطوارئ إلى الأدلة والتحقيق والسجلات' },
    scenario: { en: 'A member of the public calls the emergency number to report a robbery. Follow the data from the call to the evidence, the investigation and the case record, and how it is protected.', ar: 'يتصل أحد أفراد الجمهور برقم الطوارئ للإبلاغ عن عملية سطو. تابع البيانات من البلاغ إلى الأدلة والتحقيق وسجل القضية، وكيف تُحمى.' },
    nodes: [
      { id: 'call', kind: 'source', x: 150, y: 70, icon: 'mic', name: { en: 'Emergency call', ar: 'بلاغ الطوارئ' },
        role: { en: 'The caller’s report, number and location reach the control room.', ar: 'يصل البلاغ ورقم المتصل وموقعه إلى غرفة العمليات.' },
        holds: { en: 'Call details, location, recording', ar: 'تفاصيل المكالمة والموقع والتسجيل' } },
      { id: 'cameras', kind: 'source', x: 500, y: 70, icon: 'camera', name: { en: 'Body-worn and CCTV cameras', ar: 'الكاميرات المحمولة وكاميرات المراقبة' },
        role: { en: 'Officers’ cameras and city CCTV record the scene.', ar: 'تسجل كاميرات الضباط وكاميرات المراقبة في المدينة مسرح الحادث.' },
        holds: { en: 'Video footage and metadata', ar: 'تسجيلات الفيديو وبياناتها الوصفية' } },
      { id: 'devices', kind: 'source', x: 850, y: 70, icon: 'search', name: { en: 'Seized devices', ar: 'الأجهزة المضبوطة' },
        role: { en: 'Phones and computers examined by the force’s digital forensics team.', ar: 'هواتف وحواسيب يفحصها فريق الأدلة الجنائية الرقمية لدى الجهاز.' },
        holds: { en: 'Forensic extractions and images', ar: 'البيانات المستخرجة والنسخ الجنائية' } },
      { id: 'dispatch', kind: 'app', x: 150, y: 215, icon: 'radar', name: { en: 'Command and control', ar: 'القيادة والسيطرة' },
        role: { en: 'The force’s dispatch application creates the incident and helps control-room staff assign the nearest unit.', ar: 'ينشئ تطبيق التوجيه لدى الجهاز الحادث ويساعد موظفي غرفة العمليات على تكليف أقرب وحدة.' },
        holds: { en: 'Reads and writes incident records', ar: 'يقرأ سجلات الحوادث ويكتبها' } },
      { id: 'evidence', kind: 'app', x: 500, y: 215, icon: 'video', name: { en: 'Digital evidence management', ar: 'إدارة الأدلة الرقمية' },
        role: { en: 'The force’s evidence application catalogues every item and records its chain of custody.', ar: 'يفهرس تطبيق الأدلة لدى الجهاز كل دليل ويسجل سلسلة حيازته.' },
        holds: { en: 'Video, extractions, custody log', ar: 'الفيديو والبيانات المستخرجة وسجل الحيازة' } },
      { id: 'analytics', kind: 'app', x: 850, y: 215, icon: 'analytics', name: { en: 'Investigation analytics', ar: 'تحليلات التحقيق' },
        role: { en: 'The force’s analytics and AI tools, running on Kubernetes, search records and evidence for links.', ar: 'تبحث أدوات التحليل والذكاء الاصطناعي لدى الجهاز، العاملة على Kubernetes، في السجلات والأدلة عن الروابط.' },
        holds: { en: 'Reads evidence and records, writes leads', ar: 'تقرأ الأدلة والسجلات وتكتب الخيوط' } },
      { id: 'investigator', kind: 'human', x: 675, y: 140, icon: 'user', name: { en: 'Investigating officer', ar: 'ضابط التحقيق' },
        role: { en: 'Reviews the evidence and leads, and decides the next steps in the case.', ar: 'يراجع الأدلة والخيوط ويقرر الخطوات التالية في القضية.' },
        holds: { en: 'Sees the case as the applications present it', ar: 'يطّلع على القضية كما تعرضها التطبيقات' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Incidents and records', ar: 'الحوادث والسجلات' },
        role: { en: 'Low-latency block storage for the command and control, records and case databases, replicated synchronously to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقواعد بيانات القيادة والسيطرة والسجلات والقضايا، مع نسخ متماثل متزامن إلى موقع ثانٍ.' },
        holds: { en: 'Incident, criminal and case records', ar: 'سجلات الحوادث والسجلات الجنائية وسجلات القضايا' } },
      { id: 'fb', kind: 'everpure', x: 500, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Video and digital evidence', ar: 'الفيديو والأدلة الرقمية' },
        role: { en: 'Unified file and object storage for video, forensic extractions and analytics data.', ar: 'تخزين موحد للملفات والكائنات للفيديو والبيانات الجنائية المستخرجة وبيانات التحليل.' },
        holds: { en: 'Footage, extractions, analytics data, backups', ar: 'التسجيلات والبيانات المستخرجة وبيانات التحليل والنسخ الاحتياطية' } },
      { id: 'px', kind: 'portworx', x: 850, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the analytics platform on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث لمنصة التحليل العاملة على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of records and evidence', ar: 'نسخ لحظية من السجلات والأدلة' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A synchronous replica, so the control room keeps working and no record is lost if the first site fails.', ar: 'نسخة متماثلة متزامنة، فتستمر غرفة العمليات في العمل ولا يُفقد أي سجل إذا تعطل الموقع الأول.' },
        holds: { en: 'Replica of incident and case records', ar: 'نسخة متماثلة من سجلات الحوادث والقضايا' } }
    ],
    steps: [
      { edges: [['call', 'dispatch']], text: { en: 'The call reaches the control room. The command and control application opens an incident with the caller’s details and location.', ar: 'يصل البلاغ إلى غرفة العمليات. ويفتح تطبيق القيادة والسيطرة حادثاً ببيانات المتصل وموقعه.' } },
      { edges: [['dispatch', 'fa'], ['fa', 'dispatch']], text: { en: 'The application writes the incident to FlashArray//X and reads previous incidents at the address. Control-room staff assign the nearest unit while the caller is still on the line.', ar: 'يكتب التطبيق الحادث على FlashArray//X ويقرأ الحوادث السابقة في العنوان نفسه. ويكلّف موظفو غرفة العمليات أقرب وحدة والمتصل لا يزال على الخط.' } },
      { edges: [['fa', 'dr']], text: { en: 'Every incident record is replicated synchronously to the second site, so dispatch continues and nothing is lost if a site fails.', ar: 'يُنسخ كل سجل حادث بشكل متزامن إلى الموقع الثاني، فيستمر التوجيه ولا يُفقد شيء إذا تعطل أحد المواقع.' } },
      { edges: [['cameras', 'evidence'], ['evidence', 'fb']], text: { en: 'Body-worn and CCTV footage is uploaded to the evidence application and stored on FlashBlade//S, with its chain of custody recorded by the application.', ar: 'تُرفع تسجيلات الكاميرات المحمولة وكاميرات المراقبة إلى تطبيق الأدلة وتُخزَّن على FlashBlade//S، مع تسجيل التطبيق لسلسلة حيازتها.' } },
      { edges: [['devices', 'evidence']], text: { en: 'A suspect’s phone is seized. The forensics team’s extraction joins the same evidence store, so every team works on one copy.', ar: 'يُضبط هاتف أحد المشتبه بهم. وتنضم البيانات التي يستخرجها فريق الأدلة الجنائية إلى مخزن الأدلة نفسه، فتعمل كل الفرق على نسخة واحدة.' } },
      { edges: [['analytics', 'px'], ['px', 'fb']], text: { en: 'The analytics platform runs on Kubernetes with Portworx volumes, and searches the footage and extractions on FlashBlade//S for links to other cases.', ar: 'تعمل منصة التحليل على Kubernetes بوحدات تخزين Portworx، وتبحث في التسجيلات والبيانات المستخرجة على FlashBlade//S عن روابط بقضايا أخرى.' } },
      { edges: [['analytics', 'investigator'], ['evidence', 'investigator']], text: { en: 'The investigating officer reviews the evidence and the leads, and decides what happens next. The applications and storage support the decision; they do not make it.', ar: 'يراجع ضابط التحقيق الأدلة والخيوط ويقرر الخطوة التالية. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots of records and evidence, and Portworx backs up the analytics platform to object storage. After an attack, systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير من السجلات والأدلة، وينسخ Portworx منصة التحليل احتياطياً إلى تخزين الكائنات. وبعد أي هجوم، تُستعاد الأنظمة من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (justice sector, plus one adjacent city government) */
  const STORIES = [
    { id: 'justice-dept', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government justice department and its law enforcement agencies (unnamed in the story)', ar: 'وزارة عدل حكومية وأجهزة إنفاذ القانون التابعة لها (لم يُذكر اسمها في القصة)' },
      title: { en: 'Fighting crime with a modern IT backbone', ar: 'مكافحة الجريمة ببنية تقنية حديثة' },
      products: ['flasharray-x', 'flasharray-c', 'flashblade-s', 'evergreen-one', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashArray//C, FlashArray//X, FlashBlade, Evergreen//One, Professional Services and Pure1; the case study also describes Evergreen//Forever.', ar: 'مدرجة في دراسة الحالة: FlashArray//C وFlashArray//X وFlashBlade وEvergreen//One والخدمات المهنية وPure1؛ وتذكر دراسة الحالة أيضاً Evergreen//Forever.' },
      challenge: { en: 'Growing volumes of digital evidence from surveillance cameras and mobile devices overloaded aging spinning disk storage, slowing investigations; in some cases evidence could not be captured at all. Biometric background checks had to complete within 15 minutes.', ar: 'أثقلت الكميات المتزايدة من الأدلة الرقمية القادمة من كاميرات المراقبة والأجهزة المحمولة التخزين القديم بالأقراص الدوارة فأبطأت التحقيقات، بل تعذّر أحياناً حفظ الأدلة أصلاً. وكان يجب إنجاز عمليات التحقق من الخلفية بالقياسات الحيوية خلال 15 دقيقة.' },
      solution: { en: 'Around 400 arrays serve hundreds of sites. Investigative workloads run on FlashArray//X; FlashArray//C holds long-term justice data, video analytics and file shares; FlashBlade provides backup and recovery. Storage is both owned and consumed as an Evergreen//One subscription, which is being rolled out for video surveillance.', ar: 'تخدم نحو 400 مصفوفة مئات المواقع. تعمل أحمال التحقيق على FlashArray//X؛ ويحتفظ FlashArray//C ببيانات العدالة طويلة الأمد وتحليلات الفيديو ومشاركات الملفات؛ ويوفر FlashBlade النسخ الاحتياطي والاستعادة. ويُستخدم التخزين بالتملك وباشتراك Evergreen//One معاً، ويجري توسيع الاشتراك ليشمل المراقبة بالفيديو.' },
      results: [
        { en: '15% improvement in storage management productivity across more than 200 sites', ar: 'تحسن بنسبة 15% في إنتاجية إدارة التخزين عبر أكثر من 200 موقع', src: 'ep-fighting-crime' },
        { en: 'Sub-millisecond response times, and data restored in minutes', ar: 'زمن استجابة أقل من جزء من الألف من الثانية، واستعادة البيانات في دقائق', src: 'ep-fighting-crime' },
        { en: 'A fingerprint collection that once filled a purpose-built data center of several floors now takes up a single rack', ar: 'مجموعة بصمات كانت تشغل مركز بيانات مخصصاً من عدة طوابق أصبحت تشغل خزانة واحدة', src: 'ep-fighting-crime-pdf' },
        { en: 'Purchasing times cut by months with subscription storage', ar: 'تقليص مدد الشراء بأشهر بفضل التخزين بالاشتراك', src: 'ep-fighting-crime' }
      ],
      relevance: { en: 'Surveillance video, digital evidence, biometric checks and investigations at a national justice and law enforcement organisation: the core use cases of this industry.', ar: 'فيديو المراقبة والأدلة الرقمية والتحقق بالقياسات الحيوية والتحقيقات لدى جهة وطنية للعدالة وإنفاذ القانون، وهي الحالات الأساسية في هذا القطاع.' },
      src: ['ep-fighting-crime', 'ep-fighting-crime-pdf'] },

    { id: 'copfs', kind: 'documented', region: { en: 'Scotland, United Kingdom', ar: 'اسكتلندا، المملكة المتحدة' },
      customer: { en: 'Crown Office and Procurator Fiscal Service (COPFS), Scotland’s prosecution service', ar: 'مكتب التاج والمدعي العام (COPFS)، جهاز النيابة العامة في اسكتلندا' },
      title: { en: 'Securing case data for Scotland’s justice system', ar: 'تأمين بيانات القضايا لمنظومة العدالة في اسكتلندا' },
      products: ['flasharray-x', 'evergreen-forever', 'safemode'],
      productsNote: { en: 'Listed in the case study as FlashArray//X and Evergreen//Forever; the case study also describes SafeMode immutable snapshots.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وEvergreen//Forever؛ وتذكر دراسة الحالة أيضاً لقطات SafeMode غير القابلة للتغيير.' },
      challenge: { en: 'Terabytes of case data, including documents, images and CCTV footage, had to be processed, stored and accessed. Power-hungry legacy disk storage had reached its limit, and services faced disruption.', ar: 'كان لا بد من معالجة تيرابايتات من بيانات القضايا، بما فيها الوثائق والصور وتسجيلات كاميرات المراقبة، وتخزينها والوصول إليها. وقد بلغ التخزين القديم بالأقراص، كثيف استهلاك الطاقة، حده الأقصى، وباتت الخدمات معرضة للتعطل.' },
      solution: { en: 'Virtual servers and desktops moved to FlashArray//X first, followed by all the Oracle case management databases. COPFS later upgraded to a higher FlashArray//X model through Evergreen//Forever, without disruption, and uses SafeMode snapshots for cyber readiness.', ar: 'نُقلت الخوادم وأجهزة سطح المكتب الافتراضية إلى FlashArray//X أولاً، ثم كل قواعد بيانات Oracle لإدارة القضايا. ورقّى COPFS لاحقاً إلى طراز أعلى من FlashArray//X عبر Evergreen//Forever دون انقطاع، ويستخدم لقطات SafeMode لتعزيز الجاهزية السيبرانية.' },
      results: [
        { en: '15% improvement in core applications', ar: 'تحسن بنسبة 15% في أداء التطبيقات الأساسية', src: 'ep-copfs' },
        { en: '3:1 data reduction, enabling a smaller environment and lower power consumption', ar: 'تقليل البيانات بنسبة 3:1، مما أتاح بيئة أصغر واستهلاكاً أقل للطاقة', src: 'ep-copfs' },
        { en: 'Capacity expanded fivefold while staying within the same small footprint', ar: 'توسعت السعة خمسة أضعاف مع البقاء ضمن المساحة الصغيرة نفسها', src: 'ep-copfs-pdf' },
        { en: '98% of COPFS’ on-premises environments now run on the platform', ar: '98% من البيئات المحلية لدى COPFS تعمل اليوم على المنصة', src: 'ep-copfs-pdf' }
      ],
      relevance: { en: 'A prosecution service working with the police, holding case files, images and CCTV footage: the end of the evidence and records chain in this industry.', ar: 'جهاز نيابة عامة يعمل مع الشرطة ويحتفظ بملفات القضايا والصور وتسجيلات المراقبة، وهو نهاية سلسلة الأدلة والسجلات في هذا القطاع.' },
      src: ['ep-copfs', 'ep-copfs-pdf'] },

    { id: 'phoenix', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'City of Phoenix, Arizona', ar: 'مدينة فينيكس، ولاية أريزونا' },
      title: { en: 'Always-on infrastructure for city services, including the police department', ar: 'بنية تحتية تعمل دون توقف لخدمات المدينة، بما فيها إدارة الشرطة' },
      products: ['flasharray-x', 'flasharray-c', 'flashblade-s', 'evergreen-one', 'safemode'],
      productsNote: { en: 'Listed on the story as FlashArray//C, FlashArray//X and FlashBlade//S; the story also describes Evergreen//One disaster recovery as a service and SafeMode Snapshots.', ar: 'مدرجة في القصة: FlashArray//C وFlashArray//X وFlashBlade//S؛ وتذكر القصة أيضاً التعافي من الكوارث كخدمة عبر Evergreen//One ولقطات SafeMode.' },
      challenge: { en: 'America’s fifth-largest city had aging legacy systems and needed to add cloud-native applications, while 1.6 million residents rely on its infrastructure for critical services such as water, public safety and transit.', ar: 'كانت خامس أكبر مدينة في الولايات المتحدة تعمل بأنظمة قديمة وتحتاج إلى إضافة تطبيقات سحابية أصلية، في حين يعتمد 1.6 مليون نسمة على بنيتها التحتية في خدمات حيوية مثل المياه والسلامة العامة والنقل.' },
      solution: { en: 'A resilient metro cluster across two data centres, now more than 13 arrays serving central IT and departments including transit, water, courts and the Phoenix Police Department. Data is replicated to a disaster recovery site with Evergreen//One and protected with SafeMode Snapshots.', ar: 'عنقود حضري مرن يمتد عبر مركزي بيانات، يضم اليوم أكثر من 13 مصفوفة تخدم إدارة تقنية المعلومات المركزية وإدارات منها النقل والمياه والمحاكم وإدارة شرطة فينيكس. وتُنسخ البيانات إلى موقع للتعافي من الكوارث عبر Evergreen//One وتُحمى بلقطات SafeMode.' },
      results: [
        { en: '99.999%+ availability', ar: 'إتاحة تتجاوز 99.999%', src: 'ep-phoenix' },
        { en: 'More than $650K saved over five years', ar: 'توفير أكثر من 650 ألف دولار على مدى خمس سنوات', src: 'ep-phoenix' },
        { en: '90% decrease in backup job failures with modernization', ar: 'انخفاض بنسبة 90% في إخفاقات مهام النسخ الاحتياطي بعد التحديث', src: 'ep-phoenix' }
      ],
      relevance: { en: 'Always-on, two-site infrastructure with immutable protection, serving a city’s police department and courts: the pattern behind command and control and cyber resilience here.', ar: 'بنية تحتية تعمل دون توقف عبر موقعين مع حماية غير قابلة للتغيير، تخدم إدارة الشرطة والمحاكم في المدينة، وهو النمط الذي تقوم عليه القيادة والسيطرة والمرونة السيبرانية هنا.' },
      src: ['ep-phoenix'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Faster cross-border electronic evidence', ar: 'أدلة إلكترونية عابرة للحدود بشكل أسرع' },
      text: { en: 'New EU rules let a judicial authority obtain electronic evidence directly from a service provider in another Member State, within 10 days, or 8 hours in an emergency.', ar: 'تتيح القواعد الأوروبية الجديدة للسلطة القضائية الحصول على الأدلة الإلكترونية مباشرة من مزود خدمة في دولة عضو أخرى خلال 10 أيام، أو 8 ساعات في الحالات الطارئة.' },
      data: { en: 'More electronic evidence arriving faster, which must be ingested, kept intact and made available to investigators.', ar: 'مزيد من الأدلة الإلكترونية يصل بسرعة أكبر، ويجب استقباله والحفاظ على سلامته وإتاحته للمحققين.' }, src: ['ec-e-evidence'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Real-time operations centres', ar: 'مراكز عمليات تعمل بالوقت الفعلي' },
      text: { en: 'Control rooms combine calls, live video, drones and sensors into one operational picture.', ar: 'تجمع غرف العمليات البلاغات والفيديو المباشر والطائرات المسيّرة والحساسات في صورة تشغيلية واحدة.' },
      data: { en: 'Continuous streams that must be written, read and kept at the same time, without downtime.', ar: 'تدفقات مستمرة يجب كتابتها وقراءتها والاحتفاظ بها في الوقت نفسه، دون توقف.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI-assisted investigation, under human control', ar: 'تحقيقات بمساعدة الذكاء الاصطناعي، تحت إشراف بشري' },
      text: { en: 'Forces use more AI to search video and seized data and to prioritise leads, with investigators making the decisions.', ar: 'تستخدم أجهزة الشرطة الذكاء الاصطناعي بشكل أكبر للبحث في الفيديو والبيانات المضبوطة وترتيب أولويات الخيوط، مع بقاء القرار للمحققين.' },
      data: { en: 'AI-ready data pipelines that stay on national infrastructure.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي تبقى على البنية التحتية الوطنية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Automated exchange of biometrics and police records', ar: 'تبادل آلي للقياسات الحيوية وسجلات الشرطة' },
      text: { en: 'Frameworks such as the EU’s Prüm II add automated exchange of facial images and police records between countries, with follow-up within 48 hours of a confirmed biometric match.', ar: 'تضيف أطر مثل إطار Prüm II الأوروبي تبادلاً آلياً لصور الوجوه وسجلات الشرطة بين الدول، مع متابعة خلال 48 ساعة من تأكيد أي تطابق في القياسات الحيوية.' },
      data: { en: 'Records and biometric databases that answer partners quickly, with each state keeping control of its own data.', ar: 'قواعد بيانات للسجلات والقياسات الحيوية تستجيب للشركاء بسرعة، مع احتفاظ كل دولة بالتحكم في بياناتها.' }, src: ['ec-info-exchange'] }
  ];

  return {
    id: 'law-enforcement', reviewed: '2026-12-03',
    intro: {
      en: 'Police and public-safety organisations answer calls, gather evidence, investigate and keep records, around the clock. The applications and decisions are the organisation’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تستقبل أجهزة الشرطة والسلامة العامة البلاغات وتجمع الأدلة وتحقق وتحفظ السجلات على مدار الساعة. التطبيقات والقرارات ملك للجهة نفسها؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    storiesScope: 'adjacent', // two stories are from the justice sector; Phoenix is a city government whose platform also serves its police department
    storiesNote: {
      en: 'The first two stories come from the justice and law enforcement sector. The third is a city government whose Everpure platform also serves its police department and courts.',
      ar: 'تأتي القصتان الأوليان من قطاع العدالة وإنفاذ القانون. أما الثالثة فمن حكومة مدينة تخدم منصتها من Everpure إدارة الشرطة والمحاكم أيضاً.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
