/* =====================================================================
   EVERPURE EXPERIENCE: LAW ENFORCEMENT & PUBLIC SAFETY

   Content for the industry template (industry.js), reconciled with the client's Everpure Industry
   Content Master v1 (industry id `police`) on 3 December 2026. The overview, the four key
   challenges, the seven use cases (police-01 to police-07, titles and technology baseline), the
   architecture scenario (nodes, flows and steps) and the three outlook horizons follow the
   Content Master. Our own research supports them as clearly labelled detail.

   - Every item declares its kind (see KINDS in data/industries.js): proposed applications,
     documented customer implementations, illustrative architecture and indicative outlook.
   - Hero figures are published by third parties (Government of Dubai Media Office reporting
     Dubai Police data; the European Commission's Directorate-General for Migration and Home
     Affairs) and link to their source. Both were re-checked on the source page on 3 December 2026.
   - Customer stories: the Content Master's City of Davenport reference, plus published Everpure
     stories found on everpuredata.com. Three are direct references (a city police department, a
     government justice department and its law enforcement agencies, and Scotland's prosecution
     service). City of Phoenix is an adjacent reference (a city government whose platform also
     serves its police department) and is labelled as such. Every story page was fetched on
     3 December 2026 and results are quoted as published; dates are those shown on the source.
   - Police forces, prosecutors and their solution partners own the applications, AI models and
     decisions. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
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
    'ep-davenport-pr': {
      title: 'The City of Davenport Optimizes the use of Police Resources to Elevate Public Safety with Everpure and Improves Accessibility of Video Footage',
      publisher: { en: 'Everpure, press release', ar: 'Everpure، بيان صحفي' },
      url: 'https://www.everpuredata.com/company/news-and-events/press/davenport-optimizes-police-resources-with-pure.html', date: '2019-06-18', checked: '2026-12-03'
    },
    'ep-davenport': {
      title: 'City of Davenport: Embracing Future Readiness for IT and City Services',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/cityofdavenport.html', date: null, checked: '2026-12-03'
    },
    'ep-davenport-pdf': {
      title: 'Embracing Future Readiness for IT and City Services (case study PDF)',
      publisher: { en: 'Everpure, case study', ar: 'Everpure، دراسة حالة' },
      url: 'https://www.everpuredata.com/content/dam/pdf/en/case-studies/cs-cityofdavenport.pdf', date: '2023-10', checked: '2026-12-03'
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

  /* ------------------------------------------------------------------ hero: third-party industry context (D5: two verified figures) */
  const STATS = [
    { id: 'dxb-calls', viz: 'count', value: 1.46, approx: true, unit: { en: 'million', ar: 'مليون' }, kind: 'context',
      label: { en: 'calls handled by Dubai Police’s Command-and-Control Centre in the fourth quarter of 2025, with 99.5% answered in under 10 seconds', ar: 'مكالمة تعامل معها مركز القيادة والسيطرة في شرطة دبي خلال الربع الأخير من 2025، وأُجيب عن 99.5% منها في أقل من 10 ثوانٍ' },
      src: ['dxb-police-q4-2025'] },
    { id: 'eu-siena', viz: 'count', value: 3800, approx: true, unit: { en: 'authorities', ar: 'جهة' }, kind: 'context',
      label: { en: 'law enforcement authorities connected to Europol’s secure channel for exchanging criminal information (SIENA)', ar: 'من جهات إنفاذ القانون مرتبطة بقناة يوروبول الآمنة لتبادل المعلومات الجنائية (SIENA)' },
      src: ['ec-europol'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges
     `key` is the Content Master's framework (four challenges, verbatim, in order); the rest is supporting research */
  const CHALLENGES = {
    key: [
      { icon: 'video', title: { en: 'Growing multimedia evidence', ar: 'تنامي الأدلة متعددة الوسائط' },
        text: { en: 'Body-worn and in-car cameras, CCTV and seized phones add terabytes of video, images and extracted data to each investigation, and it must be kept for the life of the case.', ar: 'تضيف الكاميرات المحمولة على الجسم وكاميرات المركبات والمراقبة والهواتف المضبوطة تيرابايتات من الفيديو والصور والبيانات المستخرجة إلى كل تحقيق، ويجب الاحتفاظ بها طوال عمر القضية.' } },
      { icon: 'search', title: { en: 'Fast authorised evidence retrieval', ar: 'استرجاع سريع ومصرّح به للأدلة' },
        text: { en: 'Investigators, analysts and prosecutors need the right item quickly, through the evidence application and only with the access they are authorised for.', ar: 'يحتاج المحققون والمحللون وأعضاء النيابة إلى الدليل المطلوب بسرعة، عبر تطبيق الأدلة وضمن الصلاحيات الممنوحة لهم فقط.' } },
      { icon: 'antenna', title: { en: 'Continuity of dispatch and operational systems', ar: 'استمرارية أنظمة التوجيه والعمليات' },
        text: { en: 'Command and control, dispatch and incident databases support the public around the clock, so maintenance, upgrades and site failures have to be planned for.', ar: 'تخدم أنظمة القيادة والسيطرة والتوجيه وقواعد بيانات الحوادث الجمهور على مدار الساعة، لذا يجب التخطيط مسبقاً للصيانة والترقيات وتعطل المواقع.' } },
      { icon: 'shield', title: { en: 'Evidence integrity and protected recovery', ar: 'سلامة الأدلة والتعافي المحمي' },
        text: { en: 'Evidence must be shown to be unchanged from collection to court, and records and applications must be recoverable after ransomware or other disruption.', ar: 'يجب إثبات أن الأدلة لم تتغير منذ جمعها حتى عرضها أمام المحكمة، وأن السجلات والتطبيقات قابلة للاستعادة بعد هجمات الفدية أو أي تعطل آخر.' } }
    ],
    priorities: [
      { icon: 'clock', title: { en: 'Faster response to every call', ar: 'استجابة أسرع لكل بلاغ' },
        text: { en: 'Answer emergency calls quickly and put the right unit on scene sooner, with the full picture of the incident.', ar: 'الرد على بلاغات الطوارئ بسرعة وإيصال الوحدة المناسبة إلى الموقع في وقت أقصر، مع صورة كاملة عن الحادث.' } },
      { icon: 'video', title: { en: 'Digital evidence at scale', ar: 'الأدلة الرقمية على نطاق واسع' },
        text: { en: 'Body-worn cameras, CCTV, phones and computers now feed most investigations, and the volume keeps growing.', ar: 'أصبحت الكاميرات المحمولة على الجسم وكاميرات المراقبة والهواتف والحواسيب مصدراً لمعظم التحقيقات، وحجمها في نمو مستمر.' } },
      { icon: 'search', title: { en: 'Investigations that connect the dots', ar: 'تحقيقات تربط الخيوط ببعضها' },
        text: { en: 'Bring records, video and seized data together so investigators find leads sooner and build stronger cases.', ar: 'جمع السجلات والفيديو والبيانات المضبوطة ليصل المحققون إلى الخيوط في وقت أقصر ويبنوا قضايا أقوى.' } },
      { icon: 'link', title: { en: 'Evidence that stands up in court', ar: 'أدلة تصمد أمام القضاء' },
        text: { en: 'Prove where each item came from and that it has not changed, from collection to trial.', ar: 'إثبات مصدر كل دليل وأنه لم يتغير، منذ جمعه وحتى المحاكمة.' } },
      { icon: 'network', title: { en: 'Sharing with partners', ar: 'تبادل المعلومات مع الشركاء' },
        text: { en: 'Exchange information securely with prosecutors, courts, other forces and international partners.', ar: 'تبادل المعلومات بأمان مع النيابة العامة والمحاكم وأجهزة الشرطة الأخرى والشركاء الدوليين.' } }
    ],
    infra: [
      { icon: 'pulse', title: { en: 'Continuity around the clock', ar: 'استمرارية على مدار الساعة' },
        text: { en: 'Command and control systems have to keep running through maintenance, upgrades and site failures. When dispatch stops, help is delayed.', ar: 'يجب أن تواصل أنظمة القيادة والسيطرة عملها أثناء الصيانة والترقيات وتعطل المواقع. وإذا توقف التوجيه تأخرت المساعدة.' } },
      { icon: 'stack', title: { en: 'Explosive growth in video', ar: 'نمو هائل في بيانات الفيديو' },
        text: { en: 'Every new camera adds footage that must be ingested, searched and kept for the retention period set by law.', ar: 'تضيف كل كاميرا جديدة تسجيلات يجب استقبالها والبحث فيها والاحتفاظ بها طوال المدة التي يحددها القانون.' } },
      { icon: 'doc', title: { en: 'Long, defensible retention', ar: 'احتفاظ طويل وقابل للإثبات' },
        text: { en: 'Case files and evidence may be needed years later, for appeals or reopened cases, and must still be intact.', ar: 'قد تكون ملفات القضايا والأدلة مطلوبة بعد سنوات، في الطعون أو القضايا المعاد فتحها، ويجب أن تبقى سليمة.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Police systems are a target. Recovery depends on tested copies that an attacker could not change or delete.', ar: 'أنظمة الشرطة هدف للهجمات، ويعتمد التعافي على نسخ مُختبرة لم يتمكن المهاجم من تغييرها أو حذفها.' } },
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
        { icon: 'doc', label: { en: 'Case files and evidence metadata', ar: 'ملفات القضايا والبيانات الوصفية للأدلة' }, v: [2, 2, 3, 3] },
        { icon: 'aispark', label: { en: 'Analytics and AI data', ar: 'بيانات التحليل والذكاء الاصطناعي' }, v: [3, 3, 2, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: the Content Master's seven use cases (proposed applications) */
  const USE_CASES = [
    { id: 'police-01', kind: 'proposed', icon: 'data', products: ['flashblade-s', 'flashblade-e', 'safemode'],
      title: { en: 'Digital Evidence Management', ar: 'إدارة الأدلة الرقمية' },
      summary: { en: 'Scalable evidence repositories with responsive retrieval for authorised users.', ar: 'مستودعات أدلة قابلة للتوسع، واسترجاع سريع الاستجابة للمستخدمين المصرّح لهم.' },
      challenge: { en: 'Manage bodycam, video, images and electronic evidence. Phones, computers and cameras produce terabytes of evidence per case; it has to be ingested from many sources at once, reviewed by several teams and kept intact for years, including for appeals.', ar: 'إدارة تسجيلات الكاميرات المحمولة والفيديو والصور والأدلة الإلكترونية. تُنتج الهواتف والحواسيب والكاميرات تيرابايتات من الأدلة في كل قضية، ويجب استقبالها من مصادر عدة في وقت واحد، ومراجعتها من فرق مختلفة، والحفاظ عليها سليمة لسنوات بما في ذلك مراحل الطعن.' },
      requirements: [
        { en: 'Parallel ingest from many cameras and devices', ar: 'استقبال متوازٍ من عدد كبير من الكاميرات والأجهزة' },
        { en: 'File and object retention for the life of each case', ar: 'احتفاظ بالملفات والكائنات طوال عمر كل قضية' },
        { en: 'Metadata and audit controls held in the evidence system', ar: 'بيانات وصفية وضوابط تدقيق يحتفظ بها نظام الأدلة' },
        { en: 'Protected recovery copies, alongside independent backup', ar: 'نسخ تعافٍ محمية، إلى جانب نسخ احتياطي مستقل' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds active evidence on unified file and object storage, taking in uploads in parallel and serving the agency’s review tools.', ar: 'يحتفظ بالأدلة النشطة على تخزين موحد للملفات والكائنات، يستقبل التحميلات بالتوازي ويخدم أدوات المراجعة لدى الجهة.' } },
        { p: 'flashblade-e', how: { en: 'Capacity-oriented FlashBlade for evidence from closed or older cases kept for its retention period.', ar: 'طراز FlashBlade الموجّه للسعة، لأدلة القضايا المغلقة أو القديمة طوال مدة الاحتفاظ بها.' } },
        { p: 'safemode', how: { en: 'Protected snapshots of the evidence repository, as configured. They complement independent backups and do not replace chain-of-custody controls.', ar: 'لقطات محمية لمستودع الأدلة وفق التكوين، تكمّل النسخ الاحتياطي المستقل ولا تحل محل ضوابط سلسلة الحيازة.' } },
        { p: 'flasharray', add: true, how: { en: 'The evidence system’s metadata and audit database is a transactional block workload; the Content Master’s own architecture for this use case places it on FlashArray (model chosen by sizing).', ar: 'قاعدة البيانات الوصفية وسجلات التدقيق في نظام الأدلة حمل تشغيلي من نوع الكتل، وتضعها بنية Content Master لهذه الحالة نفسها على FlashArray (يُحدَّد الطراز وفق التحجيم).' } }
      ],
      extensions: [
        { p: 'data-intelligence', how: { en: 'Discover and classify supported evidence-related repositories without replacing evidence metadata.', ar: 'اكتشاف المستودعات المدعومة المرتبطة بالأدلة وتصنيفها، دون أن يحل محل البيانات الوصفية للأدلة.' } }
      ],
      value: [
        { en: 'Review teams work from one shared repository instead of copying evidence between systems', ar: 'تعمل فرق المراجعة من مستودع مشترك واحد بدلاً من نسخ الأدلة بين الأنظمة' },
        { en: 'Older evidence stays retrievable without a slow, separate archive', ar: 'تبقى الأدلة القديمة قابلة للاسترجاع دون أرشيف بطيء ومنفصل' }
      ],
      note: { en: 'Chain of custody, hashing, access and retention rules are applied by the agency’s evidence application and procedures; the storage sits underneath it.', ar: 'تُطبَّق قواعد سلسلة الحيازة والتجزئة والوصول والاحتفاظ عبر تطبيق الأدلة وإجراءات الجهة، ويعمل التخزين تحتها.' } },

    { id: 'police-02', kind: 'proposed', icon: 'lab', products: ['flashblade-s', 'flasharray'],
      title: { en: 'Digital Forensics Infrastructure', ar: 'البنية التحتية للأدلة الجنائية الرقمية' },
      summary: { en: 'Faster access to forensic images and parallel processing by examiners.', ar: 'وصول أسرع إلى النسخ الجنائية ومعالجة متوازية من قِبل الفاحصين.' },
      challenge: { en: 'Process large forensic images and device extracts. A single phone can yield photos, videos, messages and location data, and one investigation can reach terabytes. Examiners run several tools over the same images while case databases track every item, so local disks and copies between workstations slow the lab down.', ar: 'معالجة النسخ الجنائية الكبيرة والبيانات المستخرجة من الأجهزة. قد يحتوي هاتف واحد على صور وفيديو ورسائل وبيانات موقع، وقد يبلغ حجم التحقيق الواحد تيرابايتات. ويشغّل الفاحصون أدوات عدة على النسخ نفسها بينما تتابع قواعد بيانات القضايا كل عنصر، فتُبطئ الأقراص المحلية والنسخ بين محطات العمل المختبر.' },
      requirements: [
        { en: 'High-throughput shared storage for images and extracts', ar: 'تخزين مشترك عالي الإنتاجية للنسخ والبيانات المستخرجة' },
        { en: 'Low-latency storage for forensic case databases', ar: 'تخزين منخفض زمن الاستجابة لقواعد بيانات القضايا الجنائية' },
        { en: 'Separate working copies, with original images kept unaltered', ar: 'نسخ عمل منفصلة، مع إبقاء النسخ الأصلية دون تعديل' },
        { en: 'A lab network kept apart from general IT', ar: 'شبكة مختبر منفصلة عن تقنية المعلومات العامة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'A shared repository for forensic images and device extracts that many processing workstations and tools can read in parallel.', ar: 'مستودع مشترك للنسخ الجنائية والبيانات المستخرجة من الأجهزة، تقرأ منه محطات المعالجة والأدوات العديدة بالتوازي.' } },
        { p: 'flasharray', how: { en: 'Hosts the lab’s case-management and processing databases; snapshots can give examiners space-efficient working copies. The model is chosen by sizing.', ar: 'يستضيف قواعد بيانات إدارة القضايا والمعالجة في المختبر، ويمكن للّقطات أن توفر للفاحصين نسخ عمل موفرة للمساحة. يُحدَّد الطراز وفق التحجيم.' } }
      ],
      value: [
        { en: 'Examiners start work from shared storage instead of copying images to local disks', ar: 'يبدأ الفاحصون العمل من تخزين مشترك بدلاً من نسخ الصور إلى أقراص محلية' },
        { en: 'Several tools and examiners can process the same case in parallel', ar: 'يمكن لأدوات وفاحصين عدة معالجة القضية نفسها بالتوازي' }
      ],
      note: { en: 'Forensic soundness, hash verification and tool validation remain the lab’s procedures and accreditation; the storage does not replace them.', ar: 'تبقى سلامة الإجراءات الجنائية والتحقق من التجزئة واعتماد الأدوات من إجراءات المختبر واعتماده، ولا يحل التخزين محلها.' } },

    { id: 'police-03', kind: 'proposed', icon: 'camera', products: ['flashblade', 'flasharray', 'ai-infra'],
      title: { en: 'Video Surveillance & Analytics', ar: 'المراقبة بالفيديو وتحليلاته' },
      summary: { en: 'Scalable video retention with data access for authorised analytics.', ar: 'احتفاظ قابل للتوسع بالفيديو، مع وصول إلى البيانات للتحليلات المصرّح بها.' },
      challenge: { en: 'Handle continuous video ingestion and authorised analysis. Thousands of fixed and body-worn cameras upload footage every shift; investigators need to find and review clips quickly, while footage is kept for the periods set by law.', ar: 'التعامل مع الاستقبال المستمر للفيديو وتحليله المصرّح به. ترفع آلاف الكاميرات الثابتة والمحمولة تسجيلاتها في كل مناوبة، ويحتاج المحققون إلى إيجاد المقاطع ومراجعتها بسرعة، مع الاحتفاظ بالتسجيلات للمدد التي يحددها القانون.' },
      requirements: [
        { en: 'Sustained write throughput from many cameras at once', ar: 'إنتاجية كتابة متواصلة من عدد كبير من الكاميرات في وقت واحد' },
        { en: 'Tiered retention for recent and older footage', ar: 'احتفاظ متدرج بالتسجيلات الحديثة والأقدم' },
        { en: 'Integration with analytics compute', ar: 'تكامل مع حوسبة التحليلات' },
        { en: 'Capacity that grows with the camera estate', ar: 'سعة تنمو مع عدد الكاميرات' }
      ],
      fit: [
        { p: 'flashblade', how: { en: 'Takes in footage and serves the video management and analytics tools from one file and object platform. The model is chosen by sizing.', ar: 'يستقبل التسجيلات ويخدم أدوات إدارة الفيديو وتحليله من منصة واحدة للملفات والكائنات. يُحدَّد الطراز وفق التحجيم.' } },
        { p: 'flasharray', how: { en: 'Hosts the video management system’s databases and, where the workload profile fits, older footage on capacity-oriented models.', ar: 'يستضيف قواعد بيانات نظام إدارة الفيديو، وعند ملاءمة ملف الحمل، التسجيلات الأقدم على طرازات موجّهة للسعة.' } },
        { p: 'ai-infra', how: { en: 'GPU compute for authorised video analytics, supplied by the agency or its partners rather than by Everpure, reading footage from the shared storage.', ar: 'حوسبة GPU للتحليلات المصرّح بها للفيديو، توفرها الجهة أو شركاؤها وليس Everpure، وتقرأ التسجيلات من التخزين المشترك.' } }
      ],
      value: [
        { en: 'Investigators review footage without waiting for it to be restored from an archive', ar: 'يراجع المحققون التسجيلات دون انتظار استعادتها من أرشيف' },
        { en: 'New cameras and analytics tools are added without redesigning the storage', ar: 'تُضاف كاميرات وأدوات تحليل جديدة دون إعادة تصميم التخزين' }
      ],
      note: { en: 'Analytics models, watch lists and their use are the agency’s, under its legal authority; people review the results.', ar: 'نماذج التحليل وقوائم المتابعة واستخدامها من مسؤولية الجهة وضمن صلاحياتها القانونية، ويراجع الأشخاص النتائج.' } },

    { id: 'police-04', kind: 'proposed', icon: 'aispark', portworx: true, products: ['flashblade-s', 'airi', 'portworx'],
      title: { en: 'AI-Powered Investigation Platforms', ar: 'منصات التحقيق المدعومة بالذكاء الاصطناعي' },
      summary: { en: 'Scalable infrastructure for authorised investigative AI.', ar: 'بنية تحتية قابلة للتوسع للذكاء الاصطناعي المصرّح به في التحقيقات.' },
      challenge: { en: 'Support multimodal and document analysis in approved investigative workflows. Analysts search across records, video, call data and case documents to find links; their AI tools often run on Kubernetes and slow down when data access is slow.', ar: 'دعم تحليل الوسائط المتعددة والوثائق ضمن مسارات تحقيق معتمدة. يبحث المحللون في السجلات والفيديو وبيانات الاتصالات ووثائق القضايا لإيجاد الروابط، وتعمل أدواتهم للذكاء الاصطناعي غالباً على Kubernetes وتتباطأ عندما يكون الوصول إلى البيانات بطيئاً.' },
      requirements: [
        { en: 'Data access fast enough to keep GPUs busy', ar: 'وصول إلى البيانات بسرعة تكفي لإبقاء وحدات GPU مشغولة' },
        { en: 'Persistent application state for the investigation platform', ar: 'حالة دائمة لتطبيقات منصة التحقيق' },
        { en: 'Governed data preparation from approved sources', ar: 'تجهيز محكوم للبيانات من مصادر معتمدة' },
        { en: 'Sensitive data kept on infrastructure the agency controls', ar: 'إبقاء البيانات الحساسة على بنية تحتية تتحكم بها الجهة' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds AI tools with video, documents and extracted data at high throughput, and holds the prepared data sets.', ar: 'يغذي أدوات الذكاء الاصطناعي بالفيديو والوثائق والبيانات المستخرجة بإنتاجية عالية، ويحتفظ بمجموعات البيانات المجهّزة.' } },
        { p: 'airi', how: { en: 'Integrated AI infrastructure combining supported compute and Everpure storage; the configuration is selected for the project.', ar: 'بنية متكاملة للذكاء الاصطناعي تجمع حوسبة مدعومة وتخزين Everpure، ويُحدَّد تكوينها وفق المشروع.' } },
        { p: 'portworx', how: { en: 'Persistent volumes, backup and recovery for the investigation platform’s services on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ لخدمات منصة التحقيق العاملة على Kubernetes.' } }
      ],
      extensions: [
        { p: 'data-stream', how: { en: 'Prepare approved case documents for authorised retrieval; live evidence is not used in this kiosk.', ar: 'تجهيز وثائق القضايا المعتمدة للاسترجاع المصرّح به، ولا تُستخدم أدلة حقيقية في هذا العرض.' } }
      ],
      value: [
        { en: 'Analysis finishes sooner, so leads reach investigators while they still matter', ar: 'ينتهي التحليل في وقت أقصر، فتصل الخيوط إلى المحققين في وقتها' },
        { en: 'AI runs where the data is, on infrastructure the agency controls', ar: 'يعمل الذكاء الاصطناعي حيث توجد البيانات، على بنية تحتية تتحكم بها الجهة' }
      ],
      note: { en: 'The models, their outputs and every conclusion belong to the agency; authorised investigators review results and make the decisions.', ar: 'النماذج ومخرجاتها وكل الاستنتاجات تعود إلى الجهة، ويراجع المحققون المصرّح لهم النتائج ويتخذون القرارات.' } },

    { id: 'police-05', kind: 'proposed', icon: 'antenna', portworx: true, products: ['flasharray', 'activecluster', 'portworx'],
      title: { en: 'Police Command & Control Centres', ar: 'مراكز القيادة والسيطرة الشرطية' },
      summary: { en: 'Improved operational availability for dispatch and incident systems.', ar: 'إتاحة تشغيلية أفضل لأنظمة التوجيه والحوادث.' },
      challenge: { en: 'Maintain availability of emergency dispatch and operational systems. Dubai Police’s Command-and-Control Centre alone handled more than 1.46 million calls in the last quarter of 2025; incident databases have to respond predictably at peak and keep running through maintenance and site failures.', ar: 'الحفاظ على إتاحة أنظمة توجيه الطوارئ والعمليات. تعامل مركز القيادة والسيطرة في شرطة دبي وحده مع أكثر من 1.46 مليون مكالمة في الربع الأخير من 2025، ويجب أن تستجيب قواعد بيانات الحوادث بثبات في أوقات الذروة وأن تواصل العمل أثناء الصيانة وتعطل المواقع.' },
      requirements: [
        { en: 'Resilient database storage for incident and dispatch data', ar: 'تخزين مرن لقواعد بيانات الحوادث والتوجيه' },
        { en: 'Redundant application paths across two sites', ar: 'مسارات تطبيقات احتياطية عبر موقعين' },
        { en: 'Continuity plans that are tested regularly', ar: 'خطط استمرارية تُختبر بانتظام' },
        { en: 'Consistent response at peak, such as major events', ar: 'استجابة ثابتة في أوقات الذروة، كالفعاليات الكبرى' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'Hosts the command and control, dispatch and incident databases on low-latency block storage. The model is chosen by sizing.', ar: 'يستضيف قواعد بيانات القيادة والسيطرة والتوجيه والحوادث على تخزين كتل منخفض زمن الاستجابة. يُحدَّد الطراز وفق التحجيم.' } },
        { p: 'activecluster', how: { en: 'Synchronous replication between two FlashArray sites for storage-layer availability; application continuity depends on the complete stack.', ar: 'نسخ متزامن بين موقعين من FlashArray لإتاحة طبقة التخزين، وتعتمد استمرارية التطبيقات على المنظومة كاملة.' } },
        { p: 'portworx', how: { en: 'Persistent data services for containerised control-room and mobile data services on Kubernetes.', ar: 'خدمات بيانات دائمة لخدمات غرفة العمليات والبيانات المتنقلة المعبأة في حاويات على Kubernetes.' } }
      ],
      value: [
        { en: 'Improved operational availability for the systems that answer calls and send help', ar: 'إتاحة تشغيلية أفضل للأنظمة التي تستقبل البلاغات وترسل المساعدة' },
        { en: 'Predictable database response on the busiest nights of the year', ar: 'استجابة ثابتة لقواعد البيانات في أكثر ليالي العام ازدحاماً' }
      ],
      note: { en: 'Failover of the dispatch application, networks and telephony is designed and tested by the agency and its partners.', ar: 'يصمّم الجهاز وشركاؤه الانتقال التلقائي لتطبيق التوجيه والشبكات والاتصالات ويختبرونه.' } },

    { id: 'police-06', kind: 'proposed', icon: 'cube', portworx: true, products: ['flasharray', 'portworx-enterprise', 'fusion'],
      title: { en: 'Cloud-Native Police Modernisation', ar: 'التحديث السحابي الأصلي لأنظمة الشرطة' },
      summary: { en: 'Simpler modernisation and infrastructure operations for police applications.', ar: 'تحديث أبسط لتطبيقات الشرطة وتشغيل أيسر للبنية التحتية.' },
      challenge: { en: 'Move legacy applications toward Kubernetes and private cloud. Officer mobile apps, online crime reporting and case portals are being rebuilt as containerised services that must scale with demand, change often and still hold case data safely.', ar: 'نقل التطبيقات القديمة نحو Kubernetes والسحابة الخاصة. يُعاد بناء تطبيقات الضباط على الأجهزة المحمولة والإبلاغ الإلكتروني عن الجرائم وبوابات القضايا كخدمات في حاويات، يجب أن تتوسع مع الطلب وتتغير باستمرار مع حفظ بيانات القضايا بأمان.' },
      requirements: [
        { en: 'Persistent volumes for stateful applications on Kubernetes', ar: 'وحدات تخزين دائمة للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Policy-based provisioning for development teams', ar: 'توفير الموارد وفق السياسات لفرق التطوير' },
        { en: 'Migration and backup of applications with their data', ar: 'نقل التطبيقات ونسخها احتياطياً مع بياناتها' },
        { en: 'Data kept on national, agency-controlled infrastructure', ar: 'إبقاء البيانات على بنية تحتية وطنية تتحكم بها الجهة' }
      ],
      fit: [
        { p: 'flasharray', how: { en: 'All-flash storage underneath both the remaining virtual machines and the Kubernetes clusters. The model is chosen by sizing.', ar: 'تخزين فلاش بالكامل تعمل عليه الأجهزة الافتراضية المتبقية ومجموعات Kubernetes معاً. يُحدَّد الطراز وفق التحجيم.' } },
        { p: 'portworx-enterprise', how: { en: 'Kubernetes persistent data services for eligible containers and virtual machines, with data mobility between clusters.', ar: 'خدمات بيانات دائمة على Kubernetes للحاويات والأجهزة الافتراضية المؤهلة، مع تنقل البيانات بين المجموعات.' } },
        { p: 'fusion', how: { en: 'Policy-driven provisioning and fleet management, so teams request storage by service level.', ar: 'توفير الموارد وإدارة الأسطول وفق السياسات، فتطلب الفرق التخزين بحسب مستوى الخدمة.' } }
      ],
      value: [
        { en: 'New services reach officers and the public without waiting on storage requests', ar: 'تصل الخدمات الجديدة إلى الضباط والجمهور دون انتظار طلبات التخزين' },
        { en: 'One way to operate storage for legacy and containerised applications', ar: 'طريقة واحدة لتشغيل التخزين للتطبيقات القديمة والمعبأة في حاويات' }
      ] },

    { id: 'police-07', kind: 'proposed', icon: 'shield', portworx: true, products: ['safemode', 'activedr', 'portworx-backup', 'portworx-dr'],
      title: { en: 'Cyber Resilience & Disaster Recovery', ar: 'المرونة السيبرانية والتعافي من الكوارث' },
      summary: { en: 'Improved recoverability for critical records and applications.', ar: 'قدرة أفضل على استعادة السجلات والتطبيقات الحيوية.' },
      challenge: { en: 'Recover critical records and applications after disruption. If ransomware reaches police systems, the force has to keep answering calls, restore in a planned order and show that evidence was not tampered with.', ar: 'استعادة السجلات والتطبيقات الحيوية بعد أي تعطل. إذا وصلت برامج الفدية إلى أنظمة الشرطة، يجب أن يواصل الجهاز استقبال البلاغات، وأن يستعيد أنظمته وفق ترتيب مخطط، وأن يثبت أن الأدلة لم يُعبث بها.' },
      requirements: [
        { en: 'Protected snapshots of critical data sets', ar: 'لقطات محمية لمجموعات البيانات الحيوية' },
        { en: 'Isolated backup, separate from production credentials', ar: 'نسخ احتياطي معزول، منفصل عن صلاحيات بيئة الإنتاج' },
        { en: 'Replication to a recovery site, and validated restore', ar: 'نسخ متماثل إلى موقع للتعافي، واستعادة مُتحقق منها' },
        { en: 'The same protection for containerised applications', ar: 'الحماية نفسها للتطبيقات المعبأة في حاويات' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Protected snapshots of records and evidence volumes, subject to platform and configuration; they complement independent backups.', ar: 'لقطات محمية لوحدات تخزين السجلات والأدلة وفق المنصة والتكوين، وتكمّل النسخ الاحتياطي المستقل.' } },
        { p: 'activedr', how: { en: 'Continuous asynchronous FlashArray replication to a recovery site; recovery points and times depend on the deployment.', ar: 'نسخ غير متزامن مستمر بين مصفوفات FlashArray إلى موقع التعافي، وتعتمد نقاط التعافي وأزمنته على طريقة النشر.' } },
        { p: 'portworx-backup', how: { en: 'Kubernetes-aware backup and restore of containerised applications together with their data.', ar: 'نسخ احتياطي واستعادة للتطبيقات المعبأة في حاويات مع بياناتها، بما يراعي بنية Kubernetes.' } },
        { p: 'portworx-dr', how: { en: 'Configured recovery across Kubernetes clusters, subject to mode, licensing and prerequisites.', ar: 'تعافٍ مُهيّأ عبر مجموعات Kubernetes، وفق النمط والترخيص والمتطلبات المسبقة.' } }
      ],
      extensions: [
        { p: 'everpure-resilience', how: { en: 'Orchestrated cyber recovery for eligible VMware and FlashArray environments.', ar: 'تعافٍ سيبراني منسّق لبيئات VMware وFlashArray المؤهلة.' } }
      ],
      value: [
        { en: 'Improved recoverability for records, evidence and dispatch systems', ar: 'قدرة أفضل على استعادة السجلات والأدلة وأنظمة التوجيه' },
        { en: 'Recovery that is rehearsed, not improvised, after an incident', ar: 'تعافٍ يُتدرَّب عليه مسبقاً بدلاً من الارتجال بعد الحادث' }
      ],
      note: { en: 'Recovery objectives are set and tested for each deployment; incident response remains with the agency’s security team.', ar: 'تُحدَّد أهداف التعافي وتُختبر لكل عملية نشر، وتبقى الاستجابة للحوادث من مسؤولية فريق الأمن لدى الجهة.' } }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (the Content Master's flagship scenario for police-01)
     Box 1000 × 560 (mirrored in Arabic). Read as an evidence chain from left to right:
     capture and registration (agency), the Everpure data layer, then authorised review and protected recovery. */
  const ARCHITECTURE = {
    kind: 'illustrative', useCase: 'police-01',
    title: { en: 'Digital evidence ingestion, storage and retrieval', ar: 'استقبال الأدلة الرقمية وتخزينها واسترجاعها' },
    scenario: { en: 'Body-worn camera footage from a synthetic incident is uploaded at the end of a shift. Follow it from capture into the agency’s evidence system, onto storage, to an authorised investigator, and into protected recovery copies.', ar: 'تُرفع تسجيلات كاميرا محمولة من حادث افتراضي في نهاية المناوبة. تابعها من لحظة التسجيل إلى نظام الأدلة لدى الجهة، ثم إلى التخزين، فإلى محقق مصرّح له، وصولاً إلى نسخ التعافي المحمية.' },
    zones: [
      { label: { en: 'Field capture', ar: 'التسجيل الميداني' }, tone: 'edge', x: 5, y: 25, w: 310, h: 160 },
      { label: { en: 'Agency evidence system', ar: 'نظام الأدلة لدى الجهة' }, tone: 'site', x: 5, y: 245, w: 310, h: 230 },
      { label: { en: 'Everpure data layer', ar: 'طبقة بيانات Everpure' }, tone: 'data', x: 345, y: 140, w: 310, h: 335 },
      { label: { en: 'Protected recovery', ar: 'التعافي المحمي' }, tone: 'protect', x: 685, y: 25, w: 310, h: 160 },
      { label: { en: 'Authorised review', ar: 'المراجعة المصرّح بها' }, tone: 'human', x: 685, y: 245, w: 310, h: 230 }
    ],
    nodes: [
      { id: 'capture', kind: 'source', icon: 'camera', x: 160, y: 110,
        name: { en: 'Evidence capture', ar: 'تسجيل الأدلة' }, sub: { en: 'Bodycam and devices', ar: 'كاميرات وأجهزة' },
        role: { en: 'Body-worn cameras and other approved digital sources, such as in-car video and device extracts, that produce evidence files.', ar: 'الكاميرات المحمولة على الجسم ومصادر رقمية معتمدة أخرى، مثل فيديو المركبات والبيانات المستخرجة من الأجهزة، التي تُنتج ملفات الأدلة.' },
        holds: { en: 'Video, images and extracts awaiting upload', ar: 'فيديو وصور وبيانات مستخرجة بانتظار الرفع' } },
      { id: 'ingest', kind: 'app', icon: 'doc', x: 160, y: 350,
        name: { en: 'Evidence platform', ar: 'منصة الأدلة' }, sub: { en: 'Agency application', ar: 'تطبيق الجهة' },
        role: { en: 'The agency’s evidence management application ingests each item, validates its hash and assigns case metadata. It also records the chain of custody.', ar: 'يستقبل تطبيق إدارة الأدلة لدى الجهة كل دليل، ويتحقق من قيمة التجزئة، ويُسند البيانات الوصفية للقضية، كما يسجّل سلسلة الحيازة.' },
        holds: { en: 'Case metadata, hashes and audit trail', ar: 'البيانات الوصفية للقضايا وقيم التجزئة وسجل التدقيق' } },
      { id: 'blade', kind: 'everpure', icon: 'layers', x: 500, y: 220, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Evidence repository', ar: 'مستودع الأدلة' },
        role: { en: 'File and object evidence repository that takes in uploads in parallel and serves them back for review. The model is chosen by sizing.', ar: 'مستودع أدلة للملفات والكائنات يستقبل التحميلات بالتوازي ويعيدها للمراجعة. يُحدَّد الطراز وفق التحجيم.' },
        holds: { en: 'Evidence files and objects', ar: 'ملفات الأدلة وكائناتها' } },
      { id: 'array', kind: 'everpure', icon: 'stack', x: 500, y: 420, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Metadata database', ar: 'قاعدة البيانات الوصفية' },
        role: { en: 'Low-latency block storage for the evidence system’s operational metadata database. The model is chosen by sizing.', ar: 'تخزين كتل منخفض زمن الاستجابة لقاعدة البيانات الوصفية التشغيلية في نظام الأدلة. يُحدَّد الطراز وفق التحجيم.' },
        holds: { en: 'Case records, item metadata and access logs', ar: 'سجلات القضايا والبيانات الوصفية للأدلة وسجلات الوصول' } },
      { id: 'review', kind: 'human', icon: 'user', x: 840, y: 350,
        name: { en: 'Authorised investigator', ar: 'محقق مصرّح له' }, sub: { en: 'Through the application', ar: 'عبر التطبيق' },
        role: { en: 'Searches and retrieves evidence through the evidence application, which checks authorisation and logs every access. The investigator decides what the evidence means for the case.', ar: 'يبحث عن الأدلة ويسترجعها عبر تطبيق الأدلة الذي يتحقق من الصلاحيات ويسجل كل وصول، ويقرر المحقق دلالة الدليل في القضية.' },
        holds: { en: 'Sees only what the application authorises', ar: 'يطّلع فقط على ما يأذن به التطبيق' } },
      { id: 'protect', kind: 'protect', icon: 'shield', x: 840, y: 110, products: ['safemode'],
        name: { en: 'Protected recovery', ar: 'التعافي المحمي' }, sub: { en: 'SafeMode and backup', ar: 'SafeMode ونسخ احتياطي' },
        role: { en: 'Configured SafeMode snapshots of the repository, together with an independent backup copy, to restore from after an attack or error.', ar: 'لقطات SafeMode مُهيّأة للمستودع، إلى جانب نسخة احتياطية مستقلة، للاستعادة منها بعد هجوم أو خطأ.' },
        holds: { en: 'Point-in-time recovery copies', ar: 'نسخ تعافٍ لحظية' } }
    ],
    edges: [
      { id: 'e1', from: 'capture', to: 'ingest', label: { en: 'Upload', ar: 'رفع' } },
      { id: 'e2', from: 'ingest', to: 'blade', label: { en: 'Evidence bytes', ar: 'محتوى الأدلة' } },
      { id: 'e3', from: 'ingest', to: 'array', label: { en: 'Metadata', ar: 'بيانات وصفية' } },
      { id: 'e4', from: 'blade', to: 'review', label: { en: 'Authorised retrieval', ar: 'استرجاع مصرّح به' } },
      { id: 'e5', from: 'array', to: 'review', label: { en: 'Case lookup', ar: 'بحث في القضية' } },
      { id: 'e6', from: 'blade', to: 'protect', label: { en: 'Protection policy', ar: 'سياسة الحماية' } }
    ],
    steps: [
      { title: { en: 'Capture and register', ar: 'التسجيل والقيد' }, nodes: ['capture', 'ingest'], edges: ['e1'],
        text: { en: 'Evidence enters an authorised evidence management system. The application checks each file’s hash on arrival and links it to a case.', ar: 'تدخل الأدلة إلى نظام معتمد لإدارة الأدلة، ويتحقق التطبيق من قيمة التجزئة لكل ملف عند وصوله ويربطه بقضية.' } },
      { title: { en: 'Store evidence and metadata', ar: 'تخزين الأدلة وبياناتها الوصفية' }, nodes: ['ingest', 'blade', 'array'], edges: ['e2', 'e3'],
        text: { en: 'The application separates evidence content and transactional metadata where appropriate: files go to FlashBlade, case records to FlashArray.', ar: 'يفصل التطبيق محتوى الأدلة عن البيانات الوصفية التشغيلية حيث يلزم: تذهب الملفات إلى FlashBlade وسجلات القضايا إلى FlashArray.' } },
      { title: { en: 'Retrieve for review', ar: 'الاسترجاع للمراجعة' }, nodes: ['blade', 'array', 'review'], edges: ['e4', 'e5'],
        text: { en: 'Approved personnel retrieve evidence using application-level authorisation and audit controls. The storage serves the data; the people decide.', ar: 'يسترجع الموظفون المعتمدون الأدلة عبر صلاحيات التطبيق وضوابط التدقيق فيه. يقدّم التخزين البيانات، والقرار للأشخاص.' } },
      { title: { en: 'Protect recovery copies', ar: 'حماية نسخ التعافي' }, nodes: ['blade', 'protect'], edges: ['e6'],
        text: { en: 'Configured protection safeguards retained recovery data: SafeMode snapshots on the repository, alongside an independent backup.', ar: 'تحمي الضوابط المُهيّأة بيانات التعافي المحتفظ بها: لقطات SafeMode على المستودع، إلى جانب نسخة احتياطية مستقلة.' } }
    ],
    limitations: { en: 'Evidence authenticity, hashes, access logs, retention and chain of custody are enforced by the agency’s evidence system and procedures, not by storage alone. SafeMode protects recovery copies; it is not a substitute for chain-of-custody controls or independent backup. Sizing and recovery objectives depend on each deployment.', ar: 'يفرض نظام الأدلة وإجراءات الجهة أصالة الأدلة وقيم التجزئة وسجلات الوصول والاحتفاظ وسلسلة الحيازة، وليس التخزين وحده. يحمي SafeMode نسخ التعافي، لكنه لا يغني عن ضوابط سلسلة الحيازة أو النسخ الاحتياطي المستقل. ويعتمد التحجيم وأهداف التعافي على كل عملية نشر.' }
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (direct first, then adjacent) */
  const STORIES = [
    { id: 'davenport', kind: 'documented', scope: 'direct', date: '2019-06-18', region: { en: 'Iowa, United States', ar: 'ولاية أيوا، الولايات المتحدة' },
      customer: { en: 'City of Davenport and its police department', ar: 'مدينة دافنبورت وإدارة الشرطة فيها' },
      title: { en: 'Getting police cars back on patrol with faster footage offload', ar: 'إعادة سيارات الشرطة إلى الدوريات بتنزيل أسرع للتسجيلات' },
      products: ['flashblade', 'flasharray-x', 'flasharray-c', 'evergreen-forever'],
      productsNote: { en: 'The press release names FlashBlade. The case study lists FlashArray//C, FlashArray//X, FlashBlade and Evergreen//Forever as products in use.', ar: 'يذكر البيان الصحفي FlashBlade، وتدرج دراسة الحالة FlashArray//C وFlashArray//X وFlashBlade وEvergreen//Forever ضمن المنتجات المستخدمة.' },
      challenge: { en: 'The department had about 15 minutes to turn over police cars between shifts, including downloading six to eight hours of high-definition camera footage per car. Mobile phones from investigations also yielded terabytes of digital evidence each.', ar: 'كان أمام الإدارة نحو 15 دقيقة لتجهيز سيارات الشرطة بين المناوبات، بما في ذلك تنزيل ست إلى ثماني ساعات من تسجيلات الكاميرات عالية الدقة لكل سيارة. كما كانت الهواتف المضبوطة في التحقيقات تحمل تيرابايتات من الأدلة الرقمية لكل منها.' },
      solution: { en: 'FlashBlade supports automatic offload from body-worn and in-car cameras, and an isolated, secure file share on FlashBlade holds digital evidence from phones. FlashArray//X runs the city’s virtual desktops and VMware environment, a FlashArray//C at an off-site location is the backup target, and Evergreen//Forever covers upgrades.', ar: 'يدعم FlashBlade التنزيل التلقائي من الكاميرات المحمولة وكاميرات المركبات، وتحتفظ مشاركة ملفات معزولة وآمنة على FlashBlade بالأدلة الرقمية من الهواتف. ويشغّل FlashArray//X أجهزة سطح المكتب الافتراضية وبيئة VMware للمدينة، ويعمل FlashArray//C في موقع خارجي هدفاً للنسخ الاحتياطي، ويغطي Evergreen//Forever الترقيات.' },
      results: [
        { en: 'Cut the time to download hours of footage from law enforcement officer body and dashboard cameras from 20 minutes to less than two minutes on average', ar: 'تقليص زمن تنزيل ساعات من تسجيلات الكاميرات المحمولة لضباط إنفاذ القانون وكاميرات لوحة القيادة من 20 دقيقة إلى أقل من دقيقتين في المتوسط', src: 'ep-davenport-pr' },
        { en: 'Reduces recovery time objective from two weeks to just one hour', ar: 'خفض هدف زمن التعافي من أسبوعين إلى ساعة واحدة فقط', src: 'ep-davenport' },
        { en: 'Accelerates workloads in a footprint < 10% the size of previous disk storage', ar: 'تسريع الأحمال في مساحة تقل عن 10% من مساحة التخزين بالأقراص السابق', src: 'ep-davenport' }
      ],
      relevance: { en: 'A police department’s body-worn and in-car video, phone evidence and recovery: the evidence chain shown in this industry’s architecture.', ar: 'فيديو الكاميرات المحمولة وكاميرات المركبات وأدلة الهواتف والتعافي في إدارة شرطة، وهي سلسلة الأدلة المعروضة في بنية هذا القطاع.' },
      src: ['ep-davenport-pr', 'ep-davenport', 'ep-davenport-pdf'] },

    { id: 'justice-dept', kind: 'documented', scope: 'direct', date: '2024-02', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'A government justice department and its law enforcement agencies (unnamed in the story)', ar: 'وزارة عدل حكومية وأجهزة إنفاذ القانون التابعة لها (لم يُذكر اسمها في القصة)' },
      title: { en: 'Fighting crime with a modern IT backbone', ar: 'مكافحة الجريمة ببنية تقنية حديثة' },
      products: ['flasharray-x', 'flasharray-c', 'flashblade', 'evergreen-one', 'evergreen-forever', 'pure1'],
      productsNote: { en: 'Listed in the case study as FlashArray//C, FlashArray//X, FlashBlade, Evergreen//One, Professional Services and Pure1; the case study also describes Evergreen//Forever.', ar: 'مدرجة في دراسة الحالة: FlashArray//C وFlashArray//X وFlashBlade وEvergreen//One والخدمات المهنية وPure1؛ وتذكر دراسة الحالة أيضاً Evergreen//Forever.' },
      challenge: { en: 'Growing volumes of digital evidence from surveillance cameras and mobile devices overloaded ageing spinning-disk storage, slowing investigations; in some cases evidence could not be captured at all. Biometric background checks had to complete within 15 minutes.', ar: 'أثقلت الكميات المتزايدة من الأدلة الرقمية القادمة من كاميرات المراقبة والأجهزة المحمولة التخزين القديم بالأقراص الدوارة فأبطأت التحقيقات، بل تعذّر أحياناً حفظ الأدلة أصلاً. وكان يجب إنجاز عمليات التحقق من الخلفية بالقياسات الحيوية خلال 15 دقيقة.' },
      solution: { en: 'Around 400 arrays serve hundreds of sites. Investigative workloads run on FlashArray//X; FlashArray//C holds long-term justice data, video analytics and file shares; FlashBlade provides backup and recovery. Storage is both owned and consumed as an Evergreen//One subscription, which is being rolled out for video surveillance.', ar: 'تخدم نحو 400 مصفوفة مئات المواقع. تعمل أحمال التحقيق على FlashArray//X؛ ويحتفظ FlashArray//C ببيانات العدالة طويلة الأمد وتحليلات الفيديو ومشاركات الملفات؛ ويوفر FlashBlade النسخ الاحتياطي والاستعادة. ويُستخدم التخزين بالتملك وباشتراك Evergreen//One معاً، ويجري توسيع الاشتراك ليشمل المراقبة بالفيديو.' },
      results: [
        { en: '15% improvement in storage management productivity across more than 200 sites', ar: 'تحسن بنسبة 15% في إنتاجية إدارة التخزين عبر أكثر من 200 موقع', src: 'ep-fighting-crime' },
        { en: 'Sub-millisecond response times, and data restored in minutes', ar: 'زمن استجابة أقل من جزء من الألف من الثانية، واستعادة البيانات في دقائق', src: 'ep-fighting-crime' },
        { en: 'A fingerprint collection that once filled a purpose-built data center of several floors now takes up a single rack', ar: 'مجموعة بصمات كانت تشغل مركز بيانات مخصصاً من عدة طوابق أصبحت تشغل خزانة واحدة', src: 'ep-fighting-crime-pdf' },
        { en: 'Purchasing times cut by months with subscription storage', ar: 'تقليص مدد الشراء بأشهر بفضل التخزين بالاشتراك', src: 'ep-fighting-crime' }
      ],
      relevance: { en: 'Surveillance video, digital evidence, biometric checks and investigations at a justice and law enforcement organisation: the core use cases of this industry.', ar: 'فيديو المراقبة والأدلة الرقمية والتحقق بالقياسات الحيوية والتحقيقات لدى جهة للعدالة وإنفاذ القانون، وهي الحالات الأساسية في هذا القطاع.' },
      src: ['ep-fighting-crime', 'ep-fighting-crime-pdf'] },

    { id: 'copfs', kind: 'documented', scope: 'direct', date: '2022-05', region: { en: 'Scotland, United Kingdom', ar: 'اسكتلندا، المملكة المتحدة' },
      customer: { en: 'Crown Office and Procurator Fiscal Service (COPFS), Scotland’s prosecution service', ar: 'مكتب التاج والمدعي العام (COPFS)، جهاز النيابة العامة في اسكتلندا' },
      title: { en: 'Securing case data for Scotland’s justice system', ar: 'تأمين بيانات القضايا لمنظومة العدالة في اسكتلندا' },
      products: ['flasharray-x', 'evergreen-forever', 'safemode'],
      productsNote: { en: 'Listed in the case study as FlashArray//X and Evergreen//Forever; the case study also describes SafeMode immutable snapshots.', ar: 'مدرجة في دراسة الحالة: FlashArray//X وEvergreen//Forever؛ وتذكر دراسة الحالة أيضاً لقطات SafeMode غير القابلة للتغيير.' },
      challenge: { en: 'Terabytes of case data, including documents, images and CCTV footage, had to be processed, stored and accessed. Power-hungry legacy disk storage had reached its limit, and services faced disruption.', ar: 'كان لا بد من معالجة تيرابايتات من بيانات القضايا، بما فيها الوثائق والصور وتسجيلات كاميرات المراقبة، وتخزينها والوصول إليها. وقد بلغ التخزين القديم بالأقراص، كثيف استهلاك الطاقة، حده الأقصى، وباتت الخدمات معرضة للتعطل.' },
      solution: { en: 'Virtual servers and desktops moved to FlashArray//X first, followed by all the Oracle case management databases. COPFS later moved to a higher FlashArray//X model through Evergreen//Forever, and uses SafeMode snapshots for cyber readiness.', ar: 'نُقلت الخوادم وأجهزة سطح المكتب الافتراضية إلى FlashArray//X أولاً، ثم كل قواعد بيانات Oracle لإدارة القضايا. وانتقل COPFS لاحقاً إلى طراز أعلى من FlashArray//X عبر Evergreen//Forever، ويستخدم لقطات SafeMode لتعزيز الجاهزية السيبرانية.' },
      results: [
        { en: '15% improvement in core applications', ar: 'تحسن بنسبة 15% في أداء التطبيقات الأساسية', src: 'ep-copfs' },
        { en: '3:1 data reduction, enabling a smaller environment and lower power consumption', ar: 'تقليل البيانات بنسبة 3:1، مما أتاح بيئة أصغر واستهلاكاً أقل للطاقة', src: 'ep-copfs' },
        { en: 'Capacity expanded fivefold while staying within the same small footprint', ar: 'توسعت السعة خمسة أضعاف مع البقاء ضمن المساحة الصغيرة نفسها', src: 'ep-copfs-pdf' },
        { en: '98% of COPFS’ on-premises environments now run on the platform', ar: '98% من البيئات المحلية لدى COPFS تعمل اليوم على المنصة', src: 'ep-copfs-pdf' }
      ],
      relevance: { en: 'A prosecution service working with the police, holding case files, images and CCTV footage: the end of the evidence and records chain in this industry.', ar: 'جهاز نيابة عامة يعمل مع الشرطة ويحتفظ بملفات القضايا والصور وتسجيلات المراقبة، وهو نهاية سلسلة الأدلة والسجلات في هذا القطاع.' },
      src: ['ep-copfs', 'ep-copfs-pdf'] },

    { id: 'phoenix', kind: 'documented', scope: 'adjacent', date: null, region: { en: 'Arizona, United States', ar: 'ولاية أريزونا، الولايات المتحدة' },
      customer: { en: 'City of Phoenix, Arizona', ar: 'مدينة فينيكس، ولاية أريزونا' },
      title: { en: 'Resilient two-site infrastructure for city services, including the police department', ar: 'بنية تحتية مرنة عبر موقعين لخدمات المدينة، بما فيها إدارة الشرطة' },
      products: ['flasharray-x', 'flasharray-c', 'flashblade-s', 'evergreen-one', 'safemode'],
      productsNote: { en: 'Listed on the story as FlashArray//C, FlashArray//X and FlashBlade//S; the story also describes Evergreen subscriptions, Evergreen//One disaster recovery as a service and SafeMode Snapshots.', ar: 'مدرجة في القصة: FlashArray//C وFlashArray//X وFlashBlade//S؛ وتذكر القصة أيضاً اشتراكات Evergreen والتعافي من الكوارث كخدمة عبر Evergreen//One ولقطات SafeMode.' },
      challenge: { en: 'America’s fifth-largest city had ageing legacy systems and needed to add cloud-native applications, while 1.6 million residents rely on its infrastructure for critical services such as water, public safety and transit.', ar: 'كانت خامس أكبر مدينة في الولايات المتحدة تعمل بأنظمة قديمة وتحتاج إلى إضافة تطبيقات سحابية أصلية، في حين يعتمد 1.6 مليون نسمة على بنيتها التحتية في خدمات حيوية مثل المياه والسلامة العامة والنقل.' },
      solution: { en: 'A metro cluster across two data centres, now more than 13 arrays serving central IT and departments including transit, water, courts and the Phoenix Police Department. Data is replicated to a disaster recovery site and protected with SafeMode Snapshots and Object Lock.', ar: 'عنقود حضري يمتد عبر مركزي بيانات، يضم اليوم أكثر من 13 مصفوفة تخدم إدارة تقنية المعلومات المركزية وإدارات منها النقل والمياه والمحاكم وإدارة شرطة فينيكس. وتُنسخ البيانات إلى موقع للتعافي من الكوارث وتُحمى بلقطات SafeMode وخاصية Object Lock.' },
      results: [
        { en: '99.999%+ availability', ar: 'إتاحة تتجاوز 99.999%', src: 'ep-phoenix' },
        { en: 'More than $650K saved over five years', ar: 'توفير أكثر من 650 ألف دولار على مدى خمس سنوات', src: 'ep-phoenix' },
        { en: '90% decrease in backup job failures with modernization', ar: 'انخفاض بنسبة 90% في إخفاقات مهام النسخ الاحتياطي بعد التحديث', src: 'ep-phoenix' }
      ],
      relevance: { en: 'Adjacent reference: a city government platform that also serves its police department and courts. It is not presented as a law enforcement deployment, but shows the two-site and protected-snapshot pattern behind command and control and cyber resilience here.', ar: 'مرجع من مجال قريب: منصة حكومة مدينة تخدم أيضاً إدارة الشرطة والمحاكم فيها. لا تُعرض بوصفها تطبيقاً في قطاع إنفاذ القانون، لكنها توضح نمط الموقعين واللقطات المحمية الذي تقوم عليه القيادة والسيطرة والمرونة السيبرانية هنا.' },
      src: ['ep-phoenix'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook (supporting the Content Master's three horizons) */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Faster cross-border electronic evidence', ar: 'أدلة إلكترونية عابرة للحدود بشكل أسرع' },
      text: { en: 'New EU rules let a judicial authority obtain electronic evidence directly from a service provider in another Member State, within 10 days, or 8 hours in an emergency.', ar: 'تتيح القواعد الأوروبية الجديدة للسلطة القضائية الحصول على الأدلة الإلكترونية مباشرة من مزود خدمة في دولة عضو أخرى خلال 10 أيام، أو 8 ساعات في الحالات الطارئة.' },
      data: { en: 'More electronic evidence arriving sooner, to be ingested, kept intact and made available to investigators.', ar: 'مزيد من الأدلة الإلكترونية يصل في وقت أقصر، ويجب استقباله والحفاظ على سلامته وإتاحته للمحققين.' }, src: ['ec-e-evidence'] },
    { h: 'near', kind: 'indicative', title: { en: 'Recovery testing as routine', ar: 'اختبار التعافي ممارسةً دورية' },
      text: { en: 'Forces rehearse restoring evidence, records and dispatch systems from protected copies, instead of discovering gaps during an incident.', ar: 'تتدرب أجهزة الشرطة على استعادة الأدلة والسجلات وأنظمة التوجيه من نسخ محمية، بدلاً من اكتشاف الثغرات أثناء الحادث.' },
      data: { en: 'Protected snapshots, isolated backups and documented restore runs for each critical system.', ar: 'لقطات محمية ونسخ احتياطي معزول وتجارب استعادة موثقة لكل نظام حيوي.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI-assisted investigation, under human control', ar: 'تحقيقات بمساعدة الذكاء الاصطناعي، تحت إشراف بشري' },
      text: { en: 'Forces use governed AI to search video, documents and seized data and to prioritise leads, with investigators making the decisions.', ar: 'تستخدم أجهزة الشرطة ذكاءً اصطناعياً محكوماً للبحث في الفيديو والوثائق والبيانات المضبوطة وترتيب أولويات الخيوط، مع بقاء القرار للمحققين.' },
      data: { en: 'AI-ready data pipelines from approved sources, kept on infrastructure the agency controls.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي من مصادر معتمدة، تبقى على بنية تحتية تتحكم بها الجهة.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'Real-time operations centres', ar: 'مراكز عمليات تعمل بالوقت الفعلي' },
      text: { en: 'Control rooms combine calls, live video, drones and sensors into one operational picture.', ar: 'تجمع غرف العمليات البلاغات والفيديو المباشر والطائرات المسيّرة والحساسات في صورة تشغيلية واحدة.' },
      data: { en: 'Continuous streams that must be written, read and retained at the same time, on infrastructure designed for continuity.', ar: 'تدفقات مستمرة يجب كتابتها وقراءتها والاحتفاظ بها في الوقت نفسه، على بنية مصممة للاستمرارية.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Automated exchange of biometrics and police records', ar: 'تبادل آلي للقياسات الحيوية وسجلات الشرطة' },
      text: { en: 'Frameworks such as the EU’s Prüm II add automated exchange of facial images and police records between countries, with follow-up within 48 hours of a confirmed biometric match.', ar: 'تضيف أطر مثل إطار Prüm II الأوروبي تبادلاً آلياً لصور الوجوه وسجلات الشرطة بين الدول، مع متابعة خلال 48 ساعة من تأكيد أي تطابق في القياسات الحيوية.' },
      data: { en: 'Policy-governed evidence and records environments that answer partners while each state keeps control of its own data.', ar: 'بيئات للأدلة والسجلات تحكمها السياسات وتستجيب للشركاء، مع احتفاظ كل دولة بالتحكم في بياناتها.' }, src: ['ec-info-exchange'] }
  ];

  return {
    id: 'law-enforcement', reviewed: '2026-12-03',
    intro: {
      en: 'Data infrastructure for digital evidence, authorised investigations, emergency operations and resilient policing applications.',
      ar: 'بنية بيانات للأدلة الرقمية والتحقيقات المصرّح بها وعمليات الطوارئ وتطبيقات العمل الشرطي المرنة.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES,
    horizons: {
      near: { en: 'Expand scalable evidence repositories and recovery testing.', ar: 'توسيع مستودعات الأدلة القابلة للتوسع وتعزيز اختبارات التعافي.' },
      mid: { en: 'Adopt governed multimodal AI for authorised investigative support.', ar: 'اعتماد ذكاء اصطناعي محكوم متعدد الوسائط لدعم التحقيقات المصرّح بها.' },
      long: { en: 'Explore integrated, policy-governed evidence and intelligence data environments.', ar: 'استكشاف بيئات متكاملة لبيانات الأدلة والمعلومات تحكمها السياسات.' }
    },
    outlook: OUTLOOK
  };
});
