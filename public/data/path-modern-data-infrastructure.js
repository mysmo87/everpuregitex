/* =====================================================================
   EVERPURE EXPERIENCE: LEARNING PATH 01, MODERN DATA INFRASTRUCTURE

   Content for one learning path, rendered by learning.js (modules, scenario, knowledge check,
   resources). Registers EP_PATH_CONTENT['modern-data-infrastructure'].

   Sources: official Everpure pages on www.everpuredata.com, each fetched on 3 December 2026
   (FlashArray and FlashBlade product pages, Enterprise Data Cloud, the Everpure Platform,
   Everpure Fusion, Evergreen//One, Evergreen//Forever and the "What is" explainers on block,
   file, object and unified storage and on the Evergreen architecture). Product statements
   follow those pages; general storage concepts (block, file, object, protocols) need no source.

   The scenario is illustrative: it shows which storage a workload typically suits, not a
   sizing or a design. Rules followed: English and Arabic everywhere, British spelling, no em
   dashes, no performance figures or guarantees, model families named only where verified,
   Everpure provides data infrastructure only (applications, hypervisors, AI platforms and
   backup software belong to the organisation and its partners), not a certification.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.EP_PATH_CONTENT = root.EP_PATH_CONTENT || {}; const c = factory(); root.EP_PATH_CONTENT[c.id] = c; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    flasharray: {
      title: { en: 'FlashArray', ar: 'FlashArray' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Unified block, file and object storage, the model line-up and typical workloads', ar: 'تخزين موحّد للكتل والملفات والكائنات، وتشكيلة الطرازات والأحمال المعتادة' },
      url: 'https://www.everpuredata.com/products/block-file-object-storage.html', type: 'product', checked: '2026-12-03'
    },
    flashblade: {
      title: { en: 'FlashBlade', ar: 'FlashBlade' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Scale-out file and object storage with native NFS, SMB and S3, and its models', ar: 'تخزين قابل للتوسع أفقياً للملفات والكائنات يدعم NFS وSMB وS3 أصلياً، مع طرازاته' },
      url: 'https://www.everpuredata.com/products/unstructured-data-storage.html', type: 'product', checked: '2026-12-03'
    },
    edc: {
      title: { en: 'Enterprise Data Cloud', ar: 'سحابة بيانات المؤسسة (Enterprise Data Cloud)' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'What an Enterprise Data Cloud is, and how it differs from separate storage silos', ar: 'ما هي سحابة بيانات المؤسسة، وكيف تختلف عن أنظمة التخزين المنفصلة' },
      url: 'https://www.everpuredata.com/enterprise-data-cloud.html', type: 'product', checked: '2026-12-03'
    },
    platform: {
      title: { en: 'The Everpure Platform', ar: 'منصة Everpure' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'The layers of the platform, and how it differs from traditional storage arrays', ar: 'طبقات المنصة، وكيف تختلف عن مصفوفات التخزين التقليدية' },
      url: 'https://www.everpuredata.com/platform.html', type: 'product', checked: '2026-12-03'
    },
    fusion: {
      title: { en: 'Everpure Fusion', ar: 'Everpure Fusion' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Policy-driven fleet operations and workload placement across edge, on-premises and cloud', ar: 'تشغيل الأسطول وفق السياسات وتوزيع الأحمال عبر الحافة والمواقع المحلية والسحابة' },
      url: 'https://www.everpuredata.com/products/automation-orchestration.html', type: 'product', checked: '2026-12-03'
    },
    'evergreen-arch': {
      title: { en: 'What is Evergreen architecture?', ar: 'ما هي بنية Evergreen؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'How non-disruptive upgrades work, and the Evergreen//One, //Flex and //Forever options', ar: 'كيف تتم الترقيات دون تعطيل، وخيارات Evergreen//One وEvergreen//Flex وEvergreen//Forever' },
      url: 'https://www.everpuredata.com/knowledge/what-is-evergreen-architecture.html', type: 'guide', checked: '2026-12-03'
    },
    'evergreen-one': {
      title: { en: 'Evergreen//One', ar: 'Evergreen//One' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Storage as a service: consumption pricing, service levels and what is included', ar: 'التخزين كخدمة: التسعير حسب الاستهلاك ومستويات الخدمة وما يشمله الاشتراك' },
      url: 'https://www.everpuredata.com/products/evergreen-staas.html', type: 'product', checked: '2026-12-03'
    },
    'evergreen-forever': {
      title: { en: 'Evergreen//Forever', ar: 'Evergreen//Forever' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Owned storage with a subscription to continuous software and hardware upgrades', ar: 'تخزين مملوك مع اشتراك في ترقيات مستمرة للبرمجيات والأجهزة' },
      url: 'https://www.everpuredata.com/products/evergreen-staas/forever.html', type: 'product', checked: '2026-12-03'
    },
    unified: {
      title: { en: 'What is unified storage?', ar: 'ما هو التخزين الموحّد؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'How storage moved from block and file silos to one multiprotocol platform', ar: 'كيف انتقل التخزين من أنظمة منفصلة للكتل والملفات إلى منصة واحدة متعددة البروتوكولات' },
      url: 'https://www.everpuredata.com/knowledge/what-is-unified-storage.html', type: 'guide', checked: '2026-12-03'
    },
    block: {
      title: { en: 'What is block storage?', ar: 'ما هو تخزين الكتل؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Blocks and addresses, the protocols (Fibre Channel, iSCSI, NVMe-oF) and typical uses', ar: 'الكتل وعناوينها، والبروتوكولات (Fibre Channel وiSCSI وNVMe-oF) والاستخدامات المعتادة' },
      url: 'https://www.everpuredata.com/knowledge/what-is-block-storage.html', type: 'guide', checked: '2026-12-03'
    },
    file: {
      title: { en: 'What is file storage?', ar: 'ما هو تخزين الملفات؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Folders, paths and file systems, NAS and the NFS and SMB protocols', ar: 'المجلدات والمسارات وأنظمة الملفات، وتخزين NAS وبروتوكولا NFS وSMB' },
      url: 'https://www.everpuredata.com/knowledge/what-is-file-storage.html', type: 'guide', checked: '2026-12-03'
    },
    object: {
      title: { en: 'What is object storage?', ar: 'ما هو تخزين الكائنات؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Objects, keys and metadata, REST APIs such as S3, and how object differs from block and file', ar: 'الكائنات ومفاتيحها وبياناتها الوصفية، وواجهات REST مثل S3، والفرق بينها وبين الكتل والملفات' },
      url: 'https://www.everpuredata.com/knowledge/what-is-object-storage.html', type: 'guide', checked: '2026-12-03'
    }
  };

  const intro = {
    en: 'Discover how enterprise storage evolved, how block, file and object storage differ, and where FlashArray, FlashBlade, Fusion and Evergreen fit.',
    ar: 'اكتشف كيف تطوّر التخزين المؤسسي، وما الفرق بين تخزين الكتل والملفات والكائنات، وأين تقع FlashArray وFlashBlade وFusion وEvergreen.'
  };

  const objectives = [
    { en: 'Describe how storage moved from disk arrays to flash and services', ar: 'وصف انتقال التخزين من مصفوفات الأقراص إلى الفلاش ثم إلى الخدمات' },
    { en: 'Distinguish block, file and object storage and their typical uses', ar: 'التمييز بين تخزين الكتل والملفات والكائنات واستخداماتها المعتادة' },
    { en: 'Recognise where FlashArray, FlashBlade, Fusion and Evergreen fit', ar: 'تحديد موقع FlashArray وFlashBlade وFusion وEvergreen في البنية' }
  ];

  const modules = [
    /* 1. the evolution of enterprise storage: a timeline of four stages, no dates */
    { id: 'evolution', icon: 'horizon', minutes: 1,
      title: { en: 'The Evolution of Enterprise Data Storage', ar: 'تطوّر تخزين البيانات المؤسسي' },
      lead: { en: 'Enterprise storage has changed in four broad stages: first the media moved from spinning disk to flash, then the way storage is run moved towards software, policy and services.', ar: 'مرّ التخزين المؤسسي بأربع مراحل كبرى: انتقلت الوسائط أولاً من الأقراص الدوّارة إلى الفلاش، ثم انتقلت طريقة تشغيل التخزين نحو البرمجيات والسياسات والخدمات.' },
      visual: { type: 'timeline',
        items: [
          { icon: 'disk', tone: 'plain', label: { en: 'Disk arrays', ar: 'مصفوفات الأقراص' }, tag: { en: 'Spinning media', ar: 'وسائط دوّارة' },
            text: { en: 'Arrays of spinning hard drives behind storage controllers. Performance came from adding more drives, and teams tuned RAID groups and tiers by hand.', ar: 'مصفوفات من الأقراص الصلبة الدوّارة خلف وحدات تحكم التخزين. كان الأداء يُكتسب بإضافة مزيد من الأقراص، وكانت الفرق تضبط مجموعات RAID والطبقات يدوياً.' } },
          { icon: 'layers', tone: 'plain', label: { en: 'Hybrid arrays', ar: 'المصفوفات الهجينة' }, tag: { en: 'Flash plus disk', ar: 'فلاش مع أقراص' },
            text: { en: 'A layer of flash in front of hard drives, used as a cache or a fast tier. Frequently used data ran faster, but response times depended on what happened to be in flash.', ar: 'طبقة من الفلاش أمام الأقراص الصلبة، تعمل ذاكرةً مؤقتة أو طبقةً سريعة. أصبحت البيانات كثيرة الاستخدام أسرع، لكن زمن الاستجابة ظل مرهوناً بما يوجد في الفلاش في تلك اللحظة.' } },
          { icon: 'spark', tone: 'plain', label: { en: 'All-flash arrays', ar: 'مصفوفات الفلاش بالكامل' }, tag: { en: 'Flash throughout', ar: 'فلاش في كل الطبقات' },
            text: { en: 'Flash for all data removed the mechanical limits of disk. Block and file workloads could share one platform, and data reduction helped offset the cost of flash.', ar: 'أزال الفلاش لجميع البيانات القيود الميكانيكية للأقراص، فأصبح بإمكان أحمال الكتل والملفات أن تتشارك منصة واحدة، وساعد تقليص البيانات على تعويض تكلفة الفلاش.' } },
          { icon: 'globe', tone: 'plain', label: { en: 'Cloud operating model', ar: 'النموذج التشغيلي السحابي' }, tag: { en: 'Software and services', ar: 'برمجيات وخدمات' },
            text: { en: 'Storage is run through software, policy and APIs, on-premises and in the cloud, and can be consumed as a subscription. Teams ask for capacity and service levels instead of managing individual boxes.', ar: 'يُدار التخزين عبر البرمجيات والسياسات وواجهات API، في المواقع المحلية وفي السحابة، ويمكن استهلاكه باشتراك. تطلب الفرق السعة ومستويات الخدمة بدلاً من إدارة كل جهاز على حدة.' } }
        ],
        caption: { en: 'The stages overlap: many data centres still run several of them side by side.', ar: 'تتداخل هذه المراحل، إذ لا تزال مراكز بيانات كثيرة تشغّل عدداً منها جنباً إلى جنب.' } },
      points: [
        { en: 'Flash removed the mechanical limits of spinning disk, the biggest shift in storage performance.', ar: 'أزال الفلاش القيود الميكانيكية للأقراص الدوّارة، وكان ذلك أكبر تحوّل في أداء التخزين.' },
        { en: 'Unified platforms let block and file workloads share one system instead of separate silos.', ar: 'أتاحت المنصات الموحّدة لأحمال الكتل والملفات أن تتشارك نظاماً واحداً بدلاً من أنظمة منفصلة.' },
        { en: 'The current shift is operational: managing data by policy and consuming storage as a service.', ar: 'التحوّل الحالي تشغيلي: إدارة البيانات وفق السياسات واستهلاك التخزين كخدمة.' }
      ],
      src: ['unified', 'platform'] },

    /* 2. block, file and object: a side-by-side comparison */
    { id: 'block-file-object', icon: 'blocks', minutes: 2,
      title: { en: 'Block, File and Object Storage', ar: 'تخزين الكتل والملفات والكائنات' },
      lead: { en: 'Applications reach stored data in three main ways. Each one addresses data differently, suits different workloads and speaks its own protocols.', ar: 'تصل التطبيقات إلى البيانات المخزّنة بثلاث طرق رئيسية، لكلٍّ منها أسلوبها في تحديد مكان البيانات، وأحمال تناسبها، وبروتوكولات خاصة بها.' },
      visual: { type: 'compare',
        items: [
          { icon: 'blocks', tone: 'plain', label: { en: 'Block', ar: 'الكتل' }, tag: { en: 'Volumes', ar: 'وحدات تخزين' },
            text: { en: 'The server sees a raw volume, like a local disk, and its own file system or database decides what goes in each block. This allows fast, fine-grained reads and writes.', ar: 'يرى الخادم وحدة تخزين خاماً كأنها قرص محلي، ويقرر نظام ملفاته أو قاعدة بياناته ما يوضع في كل كتلة، ما يتيح قراءة وكتابة سريعتين ودقيقتين.' },
            facts: [
              { en: 'Numbered blocks in a volume', ar: 'كتل مرقّمة داخل وحدة تخزين' },
              { en: 'Databases, VM disks', ar: 'قواعد البيانات وأقراص الأجهزة الافتراضية' },
              { en: 'Fibre Channel, iSCSI, NVMe-oF', ar: 'Fibre Channel وiSCSI وNVMe-oF' }
            ] },
          { icon: 'folder', tone: 'plain', label: { en: 'File', ar: 'الملفات' }, tag: { en: 'Folders and paths', ar: 'مجلدات ومسارات' },
            text: { en: 'Data lives in a hierarchy of folders, and many users and servers can open the same files over the network. The storage system manages names, permissions and locking.', ar: 'تُحفظ البيانات في تسلسل هرمي من المجلدات، ويمكن لكثير من المستخدمين والخوادم فتح الملفات نفسها عبر الشبكة، بينما يدير نظام التخزين الأسماء والصلاحيات والأقفال.' },
            facts: [
              { en: 'Files reached by a path', ar: 'ملفات يُوصل إليها عبر مسار' },
              { en: 'Shared folders, media, home drives', ar: 'المجلدات المشتركة والوسائط ومساحات المستخدمين' },
              { en: 'NFS, SMB', ar: 'NFS وSMB' }
            ] },
          { icon: 'cube', tone: 'plain', label: { en: 'Object', ar: 'الكائنات' }, tag: { en: 'Keys and metadata', ar: 'مفاتيح وبيانات وصفية' },
            text: { en: 'Each object is stored with a unique key and its metadata in a flat namespace, and applications read and write it over HTTP. It scales to very large data sets; changing part of an object means rewriting it.', ar: 'يُحفظ كل كائن بمفتاح فريد مع بياناته الوصفية في مساحة أسماء مسطّحة، وتقرؤه التطبيقات وتكتبه عبر HTTP. يتوسع لمجموعات بيانات ضخمة جداً، لكن تعديل جزء من الكائن يعني إعادة كتابته كاملاً.' },
            facts: [
              { en: 'Objects with a key, flat namespace', ar: 'كائنات بمفاتيح في مساحة مسطّحة' },
              { en: 'Backups, archives, data lakes, AI', ar: 'النسخ الاحتياطية والأرشيف وبحيرات البيانات والذكاء الاصطناعي' },
              { en: 'S3 and other REST APIs', ar: 'S3 وواجهات REST الأخرى' }
            ] }
        ],
        caption: { en: 'Many organisations use all three; unified platforms can serve more than one from the same system.', ar: 'تستخدم مؤسسات كثيرة الأنواع الثلاثة، ويمكن للمنصات الموحّدة أن تقدّم أكثر من نوع من النظام نفسه.' } },
      points: [
        { en: 'Block suits structured, latency-sensitive data such as databases and virtual machine disks.', ar: 'يناسب تخزين الكتل البيانات المهيكلة الحساسة لزمن الاستجابة، مثل قواعد البيانات وأقراص الأجهزة الافتراضية.' },
        { en: 'File suits shared access by people and applications through familiar folders and paths.', ar: 'يناسب تخزين الملفات الوصول المشترك للأشخاص والتطبيقات عبر المجلدات والمسارات المألوفة.' },
        { en: 'Object suits very large unstructured data sets that applications reach through S3-style APIs.', ar: 'يناسب تخزين الكائنات مجموعات البيانات غير المهيكلة الضخمة التي تصل إليها التطبيقات عبر واجهات على غرار S3.' }
      ],
      products: ['flasharray', 'flashblade'],
      src: ['block', 'file', 'object'] },

    /* 3. FlashArray and FlashBlade: two families, each with its typical workloads and models */
    { id: 'flasharray-flashblade', icon: 'stack', minutes: 2,
      title: { en: 'Understanding FlashArray and FlashBlade', ar: 'فهم FlashArray وFlashBlade' },
      lead: { en: 'Everpure has two all-flash storage families. FlashArray focuses on structured, latency-sensitive data; FlashBlade focuses on unstructured file and object data at scale.', ar: 'لدى Everpure عائلتان من التخزين بالفلاش بالكامل: تركّز FlashArray على البيانات المهيكلة الحساسة لزمن الاستجابة، وتركّز FlashBlade على بيانات الملفات والكائنات غير المهيكلة على نطاق واسع.' },
      visual: { type: 'cards',
        items: [
          { icon: 'stack', tone: 'everpure', label: { en: 'FlashArray', ar: 'FlashArray' }, tag: { en: 'Block, file, object', ar: 'كتل وملفات وكائنات' },
            text: { en: 'All-flash storage that unifies block, file and object in one system. It is designed for mission-critical workloads, with non-disruptive upgrades and built-in data reduction.', ar: 'تخزين بالفلاش بالكامل يوحّد الكتل والملفات والكائنات في نظام واحد، ومصمَّم للأحمال الحرجة، مع ترقيات دون تعطيل وتقليص مدمج للبيانات.' } },
          { icon: 'data', tone: 'plain', label: { en: 'Structured data', ar: 'البيانات المهيكلة' }, tag: { en: 'Databases, VMs', ar: 'قواعد بيانات وأجهزة افتراضية' },
            text: { en: 'Typical FlashArray workloads include databases such as Oracle and SQL Server, VMware virtual machines and workload consolidation. They need low, consistent latency.', ar: 'من أحمال FlashArray المعتادة قواعد البيانات مثل Oracle وSQL Server، والأجهزة الافتراضية على VMware، ودمج الأحمال. وكلها تحتاج إلى زمن استجابة منخفض وثابت.' } },
          { icon: 'grid', tone: 'everpure', label: { en: 'FlashArray models', ar: 'طرازات FlashArray' }, tag: { en: '//XL, //X, //C, //E', ar: 'XL وX وC وE' },
            text: { en: '//XL and //X are performance-oriented, for databases and consolidation. //C and //E are capacity-oriented, for file repositories, archives and backup. Sizing decides the model.', ar: 'الطرازان FlashArray//XL وFlashArray//X موجّهان للأداء، لقواعد البيانات ودمج الأحمال. والطرازان FlashArray//C وFlashArray//E موجّهان للسعة، لمستودعات الملفات والأرشيف والنسخ الاحتياطي. ودراسة التحجيم هي التي تحدد الطراز.' } },
          { icon: 'layers', tone: 'everpure', label: { en: 'FlashBlade', ar: 'FlashBlade' }, tag: { en: 'Fast file and object', ar: 'ملفات وكائنات سريعة' },
            text: { en: 'Scale-out, all-flash storage for unstructured data. It runs native NFS, SMB and S3 on one operating system, treating files and objects as equals.', ar: 'تخزين بالفلاش بالكامل قابل للتوسع أفقياً للبيانات غير المهيكلة، يشغّل NFS وSMB وS3 أصلياً على نظام تشغيل واحد، ويعامل الملفات والكائنات على قدم المساواة.' } },
          { icon: 'analytics', tone: 'plain', label: { en: 'Unstructured data', ar: 'البيانات غير المهيكلة' }, tag: { en: 'AI, analytics, backup', ar: 'ذكاء اصطناعي وتحليلات ونسخ احتياطي' },
            text: { en: 'Typical FlashBlade workloads include AI training and inference, analytics, high-performance computing and fast restore of backup copies. They need high throughput across many files or objects.', ar: 'من أحمال FlashBlade المعتادة تدريب نماذج الذكاء الاصطناعي والاستدلال، والتحليلات، والحوسبة عالية الأداء، والاستعادة السريعة للنسخ الاحتياطية. وكلها تحتاج إلى إنتاجية عالية عبر عدد كبير من الملفات أو الكائنات.' } },
          { icon: 'grid', tone: 'everpure', label: { en: 'FlashBlade models', ar: 'طرازات FlashBlade' }, tag: { en: '//S, //E, //EXA', ar: 'S وE وEXA' },
            text: { en: '//S is for fast file and object such as AI and analytics, //E for large capacity-oriented repositories and backup, and //EXA for very large-scale AI and HPC.', ar: 'الطراز FlashBlade//S للملفات والكائنات السريعة مثل الذكاء الاصطناعي والتحليلات، وFlashBlade//E للمستودعات الكبيرة الموجّهة للسعة والنسخ الاحتياطي، وFlashBlade//EXA للذكاء الاصطناعي والحوسبة عالية الأداء على نطاق واسع جداً.' } }
        ] },
      points: [
        { en: 'FlashArray unifies block, file and object, and anchors databases, virtual machines and consolidation.', ar: 'توحّد FlashArray الكتل والملفات والكائنات، وتشكّل أساساً لقواعد البيانات والأجهزة الافتراضية ودمج الأحمال.' },
        { en: 'FlashBlade runs native NFS, SMB and S3 on one system for AI, analytics and backup data.', ar: 'تشغّل FlashBlade بروتوكولات NFS وSMB وS3 أصلياً على نظام واحد لبيانات الذكاء الاصطناعي والتحليلات والنسخ الاحتياطي.' },
        { en: 'Both families offer performance and capacity-oriented models; sizing and data services decide the fit.', ar: 'تضم العائلتان طرازات موجّهة للأداء وأخرى للسعة، ويحدد التحجيم وخدمات البيانات الخيار الأنسب.' }
      ],
      products: ['flasharray', 'flashblade'],
      note: { en: 'Capabilities vary by model, configuration and subscription.', ar: 'تختلف القدرات بحسب الطراز والتكوين والاشتراك.' },
      src: ['flasharray', 'flashblade'] },

    /* 4. Enterprise Data Cloud, Fusion and Evergreen: the operating model, top to bottom */
    { id: 'edc-fusion-evergreen', icon: 'hub', minutes: 2,
      title: { en: 'Enterprise Data Cloud, Fusion and Evergreen', ar: 'سحابة بيانات المؤسسة وFusion وEvergreen' },
      lead: { en: 'Beyond individual arrays, Everpure describes a way of running storage: one platform managed by policy across environments, kept current through Evergreen upgrades and subscriptions.', ar: 'تتجاوز Everpure المصفوفات المنفردة إلى طريقة لتشغيل التخزين: منصة واحدة تُدار وفق السياسات عبر البيئات المختلفة، وتبقى محدّثة عبر ترقيات واشتراكات Evergreen.' },
      visual: { type: 'stack',
        items: [
          { icon: 'globe', tone: 'everpure', label: { en: 'Enterprise Data Cloud', ar: 'سحابة بيانات المؤسسة' }, tag: { en: 'Operating model', ar: 'نموذج تشغيلي' },
            text: { en: 'Not a product but an operating model: the Everpure platform run as one system across on-premises, hybrid and cloud environments, with data managed under global policy. It does not require a public cloud.', ar: 'ليست منتجاً بل نموذج تشغيلي: منصة Everpure تعمل كنظام واحد عبر المواقع المحلية والبيئات الهجينة والسحابة، وتُدار البيانات فيها وفق سياسات شاملة، ولا يتطلب ذلك سحابة عامة.' } },
          { icon: 'target', tone: 'everpure', label: { en: 'Everpure Fusion', ar: 'Everpure Fusion' }, tag: { en: 'Fleet control plane', ar: 'طبقة التحكم بالأسطول' },
            text: { en: 'A control plane for the whole fleet of arrays. It gives unified visibility and policy control across edge, on-premises and cloud, and can provision storage from workload definitions.', ar: 'طبقة تحكم لأسطول المصفوفات بأكمله، توفر رؤية موحّدة وتحكماً وفق السياسات عبر الحافة والمواقع المحلية والسحابة، ويمكنها تجهيز التخزين انطلاقاً من تعريفات الأحمال.' } },
          { icon: 'reset', tone: 'everpure', label: { en: 'Evergreen architecture', ar: 'بنية Evergreen' }, tag: { en: 'Upgrade in place', ar: 'ترقية في الموقع' },
            text: { en: 'A modular design built so that controllers, software and flash can be upgraded non-disruptively. It replaces the old cycle of buying, replacing and migrating every few years.', ar: 'تصميم معياري يتيح ترقية وحدات التحكم والبرمجيات ووسائط الفلاش دون تعطيل، ويحل محل الدورة التقليدية القائمة على الشراء والاستبدال ونقل البيانات كل بضع سنوات.' } },
          { icon: 'doc', tone: 'everpure', label: { en: 'Evergreen subscriptions', ar: 'اشتراكات Evergreen' }, tag: { en: '//One, //Forever, //Flex', ar: 'One وForever وFlex' },
            text: { en: 'Evergreen//One delivers storage as a service, paid by use. Evergreen//Forever keeps owned arrays current through upgrades. Evergreen//Flex combines owned hardware with usage-based pricing.', ar: 'تقدّم Evergreen//One التخزين كخدمة تُدفع حسب الاستخدام، وتُبقي Evergreen//Forever المصفوفات المملوكة محدّثة عبر الترقيات، وتجمع Evergreen//Flex بين ملكية الأجهزة والتسعير حسب الاستخدام.' } }
        ],
        caption: { en: 'From the operating model at the top to the way storage is bought at the bottom.', ar: 'من النموذج التشغيلي في الأعلى إلى طريقة اقتناء التخزين في الأسفل.' } },
      points: [
        { en: 'The Enterprise Data Cloud is an operating model, not a product: the platform run as one system under global policy.', ar: 'سحابة بيانات المؤسسة نموذج تشغيلي وليست منتجاً: المنصة تعمل كنظام واحد وفق سياسات شاملة.' },
        { en: 'Everpure Fusion brings unified visibility and policy-driven control to a fleet of arrays.', ar: 'يوفر Everpure Fusion رؤية موحّدة وتحكماً قائماً على السياسات لأسطول من المصفوفات.' },
        { en: 'Evergreen lets systems be upgraded in place, whether owned (//Forever, //Flex) or consumed as a service (//One).', ar: 'تتيح Evergreen ترقية الأنظمة في موقعها، سواء كانت مملوكة عبر Evergreen//Forever وEvergreen//Flex، أو مستهلكة كخدمة عبر Evergreen//One.' }
      ],
      products: ['fusion', 'evergreen', 'evergreen-one', 'evergreen-forever'],
      note: { en: 'Service levels, terms and supported environments depend on the subscription and contract.', ar: 'تعتمد مستويات الخدمة والشروط والبيئات المدعومة على الاشتراك والعقد.' },
      src: ['edc', 'fusion', 'evergreen-arch', 'evergreen-one', 'evergreen-forever'] }
  ];

  /* ------------------------------------------------------------------ flagship scenario: workloads and the storage they typically suit
     Workloads in the left column (the organisation's applications), the Everpure platform in the
     right column: FlashArray at the top, FlashBlade at the bottom, Everpure Fusion between them as
     the management layer. Each chip (step) lights one workload, its storage and the access type.
     Coordinates in a 1000 × 560 box, mirrored in Arabic. */
  const scenario = {
    kind: 'illustrative', chips: true,
    title: { en: 'Which storage suits which workload?', ar: 'أي تخزين يناسب كل حمل عمل؟' },
    intro: { en: 'Tap a workload to see the storage it typically suits, and how it reaches its data: as blocks, files or objects.', ar: 'اختر حمل عمل لترى التخزين الذي يناسبه عادةً، وكيف يصل إلى بياناته: ككتل أو ملفات أو كائنات.' },
    zones: [
      { label: { en: 'Enterprise workloads', ar: 'أحمال عمل المؤسسة' }, tone: 'plain', x: 30, y: 20, w: 390, h: 520 },
      { label: { en: 'Everpure data platform', ar: 'منصة بيانات Everpure' }, tone: 'data', x: 580, y: 20, w: 390, h: 520 }
    ],
    nodes: [
      { id: 'db', kind: 'app', icon: 'data', x: 215, y: 100,
        name: { en: 'Transactional databases', ar: 'قواعد البيانات التشغيلية' }, sub: { en: 'Records and orders', ar: 'السجلات والطلبات' },
        role: { en: 'The organisation’s database applications. They make many small, random reads and writes and need low, consistent latency.', ar: 'تطبيقات قواعد البيانات لدى المؤسسة، وتُجري عدداً كبيراً من عمليات القراءة والكتابة الصغيرة والعشوائية، وتحتاج إلى زمن استجابة منخفض وثابت.' },
        holds: { en: 'Tables, indexes and transaction logs', ar: 'الجداول والفهارس وسجلات المعاملات' } },
      { id: 'vm', kind: 'app', icon: 'vm', x: 215, y: 215,
        name: { en: 'Virtual machines', ar: 'الأجهزة الافتراضية' }, sub: { en: 'Hypervisor clusters', ar: 'مجموعات المشرف الافتراضي' },
        role: { en: 'Hypervisor clusters running many virtual machines. Each VM’s disks live on shared storage, presented as block volumes or file datastores.', ar: 'مجموعات من المشرفات الافتراضية تشغّل أجهزة افتراضية عديدة، وتقع أقراص كل جهاز على تخزين مشترك يُقدَّم كوحدات كتل أو مخازن ملفات.' },
        holds: { en: 'Virtual disks and VM configurations', ar: 'الأقراص الافتراضية وإعدادات الأجهزة' } },
      { id: 'ai', kind: 'app', icon: 'analytics', x: 215, y: 330,
        name: { en: 'AI and analytics', ar: 'الذكاء الاصطناعي والتحليلات' }, sub: { en: 'Training and queries', ar: 'التدريب والاستعلامات' },
        role: { en: 'Analytics engines and AI pipelines run by the organisation and its partners. They read very large numbers of files and objects in parallel.', ar: 'محركات التحليلات ومسارات الذكاء الاصطناعي التي تشغّلها المؤسسة وشركاؤها، وتقرأ أعداداً ضخمة من الملفات والكائنات بالتوازي.' },
        holds: { en: 'Data sets, features, logs and results', ar: 'مجموعات البيانات والسمات والسجلات والنتائج' } },
      { id: 'backup', kind: 'app', icon: 'snapshot', x: 215, y: 445,
        name: { en: 'Backup copies', ar: 'النسخ الاحتياطية' }, sub: { en: 'From backup software', ar: 'من برمجيات النسخ الاحتياطي' },
        role: { en: 'The organisation’s backup software writes copies of data to a backup target and reads them back to restore. Restore speed matters as much as capacity.', ar: 'تكتب برمجيات النسخ الاحتياطي لدى المؤسسة نسخاً من البيانات إلى وجهة النسخ، وتقرؤها عند الاستعادة. وسرعة الاستعادة لا تقل أهمية عن السعة.' },
        holds: { en: 'Backup sets and their catalogues', ar: 'مجموعات النسخ الاحتياطية وفهارسها' } },
      { id: 'fa', kind: 'everpure', icon: 'stack', x: 785, y: 100, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Block, file, object', ar: 'كتل وملفات وكائنات' },
        role: { en: 'Unified all-flash storage for structured, latency-sensitive workloads such as databases and virtual machines.', ar: 'تخزين موحّد بالفلاش بالكامل للأحمال المهيكلة الحساسة لزمن الاستجابة، مثل قواعد البيانات والأجهزة الافتراضية.' },
        holds: { en: 'Database volumes and VM datastores', ar: 'وحدات قواعد البيانات ومخازن الأجهزة الافتراضية' } },
      { id: 'fusion', kind: 'everpure', icon: 'target', x: 785, y: 272, products: ['fusion'],
        name: { en: 'Everpure Fusion', ar: 'Everpure Fusion' }, sub: { en: 'Fleet control plane', ar: 'طبقة التحكم بالأسطول' },
        role: { en: 'Applies policies and workload placement across the fleet of arrays, so storage is provisioned and governed consistently.', ar: 'يطبّق السياسات ويوزّع الأحمال عبر أسطول المصفوفات، ليُجهَّز التخزين ويُحكَم بصورة متسقة.' },
        holds: { en: 'Fleet policies and workload definitions', ar: 'سياسات الأسطول وتعريفات الأحمال' } },
      { id: 'fb', kind: 'everpure', icon: 'layers', x: 785, y: 445, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Fast file and object', ar: 'ملفات وكائنات سريعة' },
        role: { en: 'Scale-out all-flash storage with native NFS, SMB and S3, for unstructured data such as AI data sets, analytics and backup copies.', ar: 'تخزين بالفلاش بالكامل قابل للتوسع أفقياً يدعم NFS وSMB وS3 أصلياً، للبيانات غير المهيكلة مثل بيانات الذكاء الاصطناعي والتحليلات والنسخ الاحتياطية.' },
        holds: { en: 'Files, objects and backup sets', ar: 'الملفات والكائنات ومجموعات النسخ الاحتياطية' } }
    ],
    edges: [
      { id: 'e1', from: 'db', to: 'fa', label: { en: 'Block', ar: 'كتل' } },
      { id: 'e2', from: 'vm', to: 'fa', label: { en: 'Block or file', ar: 'كتل أو ملفات' } },
      { id: 'e3', from: 'ai', to: 'fb', label: { en: 'File and object', ar: 'ملفات وكائنات' } },
      { id: 'e4', from: 'backup', to: 'fb', label: { en: 'Object or file', ar: 'كائنات أو ملفات' } },
      { id: 'e5', from: 'fusion', to: 'fa', label: { en: 'Policy', ar: 'سياسات' } },
      { id: 'e6', from: 'fusion', to: 'fb', label: { en: 'Policy', ar: 'سياسات' } }
    ],
    steps: [
      { title: { en: 'Databases', ar: 'قواعد البيانات' },
        text: { en: 'Databases read and write small blocks at random and need consistent latency, so they typically use block volumes on FlashArray.', ar: 'تقرأ قواعد البيانات كتلاً صغيرة وتكتبها عشوائياً وتحتاج إلى زمن استجابة ثابت، لذا تستخدم عادةً وحدات كتل على FlashArray.' },
        nodes: ['db', 'fa'], edges: ['e1'] },
      { title: { en: 'Virtual machines', ar: 'الأجهزة الافتراضية' },
        text: { en: 'VM disks sit on shared datastores, presented as block volumes or file shares. FlashArray supports both and integrates with VMware vSphere.', ar: 'تقع أقراص الأجهزة الافتراضية على مخازن مشتركة تُقدَّم كوحدات كتل أو مشاركات ملفات، وتدعم FlashArray الخيارين وتتكامل مع VMware vSphere.' },
        nodes: ['vm', 'fa'], edges: ['e2'] },
      { title: { en: 'AI and analytics', ar: 'الذكاء الاصطناعي والتحليلات' },
        text: { en: 'AI pipelines and analytics read huge numbers of files and objects in parallel, a good match for FlashBlade’s native file and object access.', ar: 'تقرأ مسارات الذكاء الاصطناعي والتحليلات أعداداً هائلة من الملفات والكائنات بالتوازي، وهو ما يتوافق مع وصول FlashBlade الأصلي إلى الملفات والكائنات.' },
        nodes: ['ai', 'fb'], edges: ['e3'] },
      { title: { en: 'Backup and recovery', ar: 'النسخ الاحتياطي والاستعادة' },
        text: { en: 'Backup software can write copies to FlashBlade over S3 or file protocols, so large restores read back from flash. Capacity-oriented FlashArray models are another option.', ar: 'يمكن لبرمجيات النسخ الاحتياطي كتابة النسخ على FlashBlade عبر S3 أو بروتوكولات الملفات، فتُقرأ عمليات الاستعادة الكبيرة من الفلاش. وتمثل طرازات FlashArray الموجّهة للسعة خياراً آخر.' },
        nodes: ['backup', 'fb'], edges: ['e4'] },
      { title: { en: 'Fleet management', ar: 'إدارة الأسطول' },
        text: { en: 'Everpure Fusion applies the same policies across FlashArray and FlashBlade systems, instead of each array being managed on its own.', ar: 'يطبّق Everpure Fusion السياسات نفسها على أنظمة FlashArray وFlashBlade، بدلاً من إدارة كل مصفوفة على حدة.' },
        nodes: ['fusion', 'fa', 'fb'], edges: ['e5', 'e6'] }
    ],
    limitations: { en: 'The fit shown is indicative. The right choice depends on sizing, performance needs, data services and the existing environment, and many workloads can run on either platform. Applications, hypervisors, AI platforms and backup software belong to the organisation and its partners.', ar: 'التوافق المعروض استرشادي، إذ يعتمد الخيار الأنسب على التحجيم ومتطلبات الأداء وخدمات البيانات والبيئة القائمة، ويمكن لكثير من الأحمال أن تعمل على أي من المنصتين. أما التطبيقات والمشرفات الافتراضية ومنصات الذكاء الاصطناعي وبرمجيات النسخ الاحتياطي فتعود إلى المؤسسة وشركائها.' }
  };

  const quiz = [
    { q: { en: 'A database makes many small, random reads and writes and needs consistent latency. Which access type typically suits it?', ar: 'تُجري قاعدة بيانات عمليات قراءة وكتابة صغيرة وعشوائية كثيرة، وتحتاج إلى زمن استجابة ثابت. أي نوع وصول يناسبها عادةً؟' },
      options: [
        { en: 'Object storage over S3', ar: 'تخزين الكائنات عبر S3' },
        { en: 'Block storage over Fibre Channel, iSCSI or NVMe-oF', ar: 'تخزين الكتل عبر Fibre Channel أو iSCSI أو NVMe-oF' },
        { en: 'File shares over SMB for each user', ar: 'مشاركات ملفات عبر SMB لكل مستخدم' }
      ],
      answer: 1,
      explain: { en: 'Block storage gives the server a raw volume with fine-grained reads and writes, which suits databases. Changing part of an object means rewriting the whole object.', ar: 'يمنح تخزين الكتل الخادم وحدة تخزين خاماً بقراءة وكتابة دقيقتين، وهذا ما يناسب قواعد البيانات. أما تعديل جزء من كائن فيعني إعادة كتابته كاملاً.' } },
    { q: { en: 'Which Everpure family runs native NFS, SMB and S3 on one system for unstructured data such as AI data sets and backups?', ar: 'أي عائلة من Everpure تشغّل NFS وSMB وS3 أصلياً على نظام واحد للبيانات غير المهيكلة مثل بيانات الذكاء الاصطناعي والنسخ الاحتياطية؟' },
      options: [
        { en: 'FlashBlade', ar: 'FlashBlade' },
        { en: 'Everpure Fusion', ar: 'Everpure Fusion' },
        { en: 'Evergreen//One', ar: 'Evergreen//One' },
        { en: 'FlashArray//XL', ar: 'FlashArray//XL' }
      ],
      answer: 0,
      explain: { en: 'FlashBlade is scale-out file and object storage. Fusion manages the fleet, Evergreen//One is a way to consume storage, and FlashArray//XL targets demanding structured workloads.', ar: 'FlashBlade تخزين للملفات والكائنات قابل للتوسع أفقياً. أما Fusion فيدير الأسطول، وEvergreen//One طريقة لاستهلاك التخزين، وFlashArray//XL موجّه للأحمال المهيكلة الأكثر تطلباً.' } },
    { q: { en: 'What does Everpure Fusion add to a set of FlashArray and FlashBlade systems?', ar: 'ماذا يضيف Everpure Fusion إلى مجموعة من أنظمة FlashArray وFlashBlade؟' },
      options: [
        { en: 'A new storage protocol for each array', ar: 'بروتوكول تخزين جديد لكل مصفوفة' },
        { en: 'A subscription that replaces the hardware', ar: 'اشتراك يحل محل الأجهزة' },
        { en: 'One control plane to apply policies across the fleet', ar: 'طبقة تحكم واحدة لتطبيق السياسات على الأسطول كله' },
        { en: 'The applications that run on the storage', ar: 'التطبيقات التي تعمل على التخزين' }
      ],
      answer: 2,
      explain: { en: 'Fusion is a control plane: it gives unified visibility and applies policies and workload placement across many arrays, so they are not managed one by one.', ar: 'Fusion طبقة تحكم توفر رؤية موحّدة وتطبّق السياسات وتوزيع الأحمال على مصفوفات عديدة، فلا تُدار كل منها على حدة.' } }
  ];

  const resources = ['flasharray', 'flashblade', 'edc', 'fusion', 'evergreen-arch', 'unified'];

  return { id: 'modern-data-infrastructure', reviewed: '2026-12-03', intro, objectives, modules, scenario, quiz, resources, sources: SOURCES };
});
