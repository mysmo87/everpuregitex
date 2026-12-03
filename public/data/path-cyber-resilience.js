/* =====================================================================
   EVERPURE EXPERIENCE: LEARNING PATH 04, CYBER RESILIENCE & DATA PROTECTION

   Content for the learning path template (learning.js): four modules (threats; snapshots,
   backup and replication; HA, DR, RPO and RTO; SafeMode and cyber recovery architecture),
   one illustrative ransomware recovery scenario, a three-question knowledge check and
   official resources.

   - Sources: official Everpure pages on everpuredata.com, fetched 3 December 2026 (see SOURCES).
     Product statements follow those pages: SafeMode (read-only snapshots designed to resist
     deletion, modification or encryption with compromised administrator credentials; multi-party
     authorisation and an eradication timer to delete or weaken them), ActiveCluster (synchronous,
     active-active replication), ActiveDR (continuous replication, near-zero RPO, DR testing),
     Everpure Resilience (orchestrated cyber recovery and isolated recovery environments for
     VMware and FlashArray) and Pure1 (protection posture visibility).
   - The scenario is illustrative: it does not describe a real organisation or incident.
   - Rules followed: Everpure provides the data infrastructure; applications, recovery
     environments, incident response and decisions belong to the organisation. No guarantees,
     no recovery times or data-loss figures as promises, no certification language, British
     spelling, no em dashes, English and Arabic everywhere.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.EP_PATH_CONTENT = root.EP_PATH_CONTENT || {}; const c = factory(); root.EP_PATH_CONTENT[c.id] = c; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'snap-backup-repl': {
      title: { en: 'Snapshots vs. Backups vs. Replication: What’s the Difference?', ar: 'اللقطات والنسخ الاحتياطي والنسخ المتماثل: ما الفرق؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Explains snapshots, backups, synchronous and asynchronous replication, RPO and RTO.', ar: 'يشرح اللقطات والنسخ الاحتياطي والنسخ المتماثل المتزامن وغير المتزامن، وRPO وRTO.' },
      url: 'https://www.everpuredata.com/knowledge/snapshots-vs-backups-vs-replication.html', type: 'guide', checked: '2026-12-03'
    },
    'immutable-snapshots': {
      title: { en: 'What Are Immutable Snapshots?', ar: 'ما اللقطات غير القابلة للتغيير؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Immutability versus indelibility, and how SafeMode protects snapshots from deletion.', ar: 'الفرق بين عدم القابلية للتغيير وعدم القابلية للحذف، وكيف يحمي SafeMode اللقطات من الحذف.' },
      url: 'https://www.everpuredata.com/knowledge/what-are-immutable-snapshots.html', type: 'guide', checked: '2026-12-03'
    },
    'purity-protect': {
      title: { en: 'Purity Protect: protection and business continuity', ar: 'Purity Protect: الحماية واستمرارية الأعمال' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'SafeMode, ActiveCluster, ActiveDR, snapshot backup and DR integration on the platform.', ar: 'SafeMode وActiveCluster وActiveDR والنسخ الاحتياطي باللقطات والتكامل مع التعافي من الكوارث على المنصة.' },
      url: 'https://www.everpuredata.com/products/array-management/protect.html', type: 'product', checked: '2026-12-03'
    },
    'safemode': {
      title: { en: 'Ransomware Mitigation with SafeMode Snapshots', ar: 'الحد من أثر برامج الفدية بلقطات SafeMode' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'How a ransomware attack unfolds, and how SafeMode snapshots help with recovery.', ar: 'كيف يجري هجوم برامج الفدية، وكيف تساعد لقطات SafeMode في التعافي.' },
      url: 'https://www.everpuredata.com/solutions/cyber-resilience/ransomware/safemode.html', type: 'guide', checked: '2026-12-03'
    },
    'cyber-recovery': {
      title: { en: 'What Is Cyber Recovery?', ar: 'ما التعافي السيبراني؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Isolated copies, cleanroom validation, recovery testing and recovery priorities.', ar: 'النسخ المعزولة والتحقق في بيئة نظيفة واختبار التعافي وأولويات الاستعادة.' },
      url: 'https://www.everpuredata.com/knowledge/cyber-recovery.html', type: 'guide', checked: '2026-12-03'
    },
    'everpure-resilience': {
      title: { en: 'Everpure Resilience', ar: 'Everpure Resilience' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Orchestrated cyber recovery and isolated recovery environments for VMware and FlashArray.', ar: 'تعافٍ سيبراني منسّق وبيئات تعافٍ معزولة لبيئات VMware وFlashArray.' },
      url: 'https://www.everpuredata.com/products/cyber-recovery.html', type: 'product', checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ module 1: what can go wrong, and the goal */
  const M1 = {
    id: 'cyber-risks', icon: 'alert', minutes: 1,
    title: { en: 'Understanding Data Protection and Cyber Risks', ar: 'فهم حماية البيانات والمخاطر السيبرانية' },
    lead: { en: 'Data can be lost or locked in many ways, from a failed drive to a deliberate attack. Each threat calls for a different kind of copy and plan.', ar: 'قد تُفقد البيانات أو يُمنع الوصول إليها بطرق عديدة، من تعطل قرص إلى هجوم متعمّد. ولكل تهديد نوع مختلف من النسخ وخطة مختلفة.' },
    visual: {
      type: 'cards',
      items: [
        { icon: 'disk', tone: 'risk', label: { en: 'Hardware failure', ar: 'تعطل الأجهزة' }, tag: { en: 'Component', ar: 'مكوّن' },
          text: { en: 'Drives, controllers and power supplies fail. Redundancy inside the system and a second copy elsewhere keep a single fault from stopping services.', ar: 'تتعطل الأقراص ووحدات التحكم ومزودات الطاقة. وتحدّ الوفرة داخل النظام ووجود نسخة ثانية في مكان آخر من أن يوقف عطل واحد الخدمات.' } },
        { icon: 'user', tone: 'risk', label: { en: 'Human error', ar: 'الخطأ البشري' }, tag: { en: 'Accidental', ar: 'غير متعمّد' },
          text: { en: 'A deleted volume or a faulty script can damage data as surely as an attack. Recent point-in-time copies make it possible to roll back.', ar: 'قد يُلحق حذف وحدة تخزين أو نص برمجي خاطئ ضرراً بالبيانات لا يقل عن الهجوم. وتتيح النسخ اللحظية الحديثة العودة إلى حالة سابقة.' } },
        { icon: 'sites', tone: 'risk', label: { en: 'Site outage', ar: 'تعطل الموقع' }, tag: { en: 'Disaster', ar: 'كارثة' },
          text: { en: 'Fire, flood or a power or network loss can take a whole data centre offline. Recovery then depends on copies held at another site.', ar: 'قد يُخرج حريق أو فيضان أو انقطاع في الطاقة أو الشبكة مركز بيانات كاملاً عن الخدمة. ويعتمد التعافي حينها على نسخ محفوظة في موقع آخر.' } },
        { icon: 'bug', tone: 'risk', label: { en: 'Ransomware', ar: 'برامج الفدية' }, tag: { en: 'Deliberate', ar: 'متعمّد' },
          text: { en: 'Ransomware encrypts data and demands payment. Attackers also try to delete or encrypt snapshots and backups, so the organisation has nothing to restore from.', ar: 'تشفّر برامج الفدية البيانات وتطالب بمقابل مالي. ويسعى المهاجمون أيضاً إلى حذف اللقطات والنسخ الاحتياطية أو تشفيرها، حتى لا يبقى لدى الجهة ما تستعيد منه.' } },
        { icon: 'lock', tone: 'risk', label: { en: 'Stolen credentials', ar: 'بيانات اعتماد مسروقة' }, tag: { en: 'Insider or intruder', ar: 'من الداخل أو الخارج' },
          text: { en: 'With an administrator’s login, an intruder or a malicious insider acts as the rightful owner. Protection that one account can switch off is not enough.', ar: 'بحساب مسؤول النظام، يتصرف المتسلل أو الموظف المسيء كأنه المالك الشرعي. ولا تكفي حماية يستطيع حساب واحد إيقافها.' } },
        { icon: 'shield', tone: 'protect', label: { en: 'Protect, detect, recover', ar: 'احمِ، اكتشف، تعافَ' }, tag: { en: 'The goal', ar: 'الهدف' },
          text: { en: 'Resilience combines three abilities: protect copies so they survive, detect incidents early, and recover clean data in a planned, tested way.', ar: 'تجمع المرونة ثلاث قدرات: حماية النسخ لتصمد، واكتشاف الحوادث مبكراً، واستعادة بيانات سليمة بطريقة مخططة ومُختبَرة.' } }
      ],
      caption: { en: 'Tap a threat to see why it matters for recovery.', ar: 'اضغط على أي تهديد لترى أثره على التعافي.' }
    },
    points: [
      { en: 'Failures, mistakes, disasters and attacks each need a different kind of copy and plan.', ar: 'الأعطال والأخطاء والكوارث والهجمات يحتاج كلٌّ منها نوعاً مختلفاً من النسخ وخطة مختلفة.' },
      { en: 'Ransomware targets recovery copies as well as production data, so copies need protection too.', ar: 'تستهدف برامج الفدية نسخ التعافي كما تستهدف بيانات الإنتاج، لذا تحتاج النسخ نفسها إلى حماية.' },
      { en: 'Cyber resilience means being able to recover, not only trying to block every attack.', ar: 'المرونة السيبرانية تعني القدرة على التعافي، لا مجرد محاولة صد كل هجوم.' }
    ]
  };

  /* ------------------------------------------------------------------ module 2: three kinds of copy */
  const M2 = {
    id: 'copies', icon: 'snapshot', minutes: 2,
    title: { en: 'Snapshots, Backup and Replication', ar: 'اللقطات والنسخ الاحتياطي والنسخ المتماثل' },
    lead: { en: 'Three kinds of copy, often confused. Each answers a different question: how fast can I roll back, how long can I keep data, and can another site take over?', ar: 'ثلاثة أنواع من النسخ كثيراً ما يُخلط بينها. ويجيب كلٌّ منها عن سؤال مختلف: ما سرعة العودة إلى حالة سابقة؟ وكم مدة الاحتفاظ بالبيانات؟ وهل يمكن لموقع آخر أن يتولى العمل؟' },
    visual: {
      type: 'compare',
      items: [
        { icon: 'snapshot', tone: 'protect', label: { en: 'Snapshot', ar: 'اللقطة' }, tag: { en: 'Point in time', ar: 'لحظة زمنية' },
          text: { en: 'A point-in-time copy kept on the same storage system. It is quick to create and to restore, but it shares the system with production, so it is not a full answer on its own.', ar: 'نسخة لحظية تُحفظ على نظام التخزين نفسه. إنشاؤها واستعادتها سريعان، لكنها تشارك النظام مع بيئة الإنتاج، لذا لا تكفي وحدها.' },
          facts: [
            { en: 'Kept on the same array', ar: 'تُحفظ على المصفوفة نفسها' },
            { en: 'Quick to create and restore', ar: 'سريعة الإنشاء والاستعادة' },
            { en: 'Best for frequent recovery points', ar: 'الأنسب لنقاط تعافٍ متكررة' }
          ] },
        { icon: 'disk', tone: 'protect', label: { en: 'Backup', ar: 'النسخ الاحتياطي' }, tag: { en: 'Separate copy', ar: 'نسخة منفصلة' },
          text: { en: 'A separate copy, usually written by backup software to another system or location. It is kept for longer, often for months or years, and survives the loss of the primary system.', ar: 'نسخة منفصلة يكتبها عادةً برنامج النسخ الاحتياطي على نظام أو موقع آخر. وتُحفظ لمدة أطول، غالباً لأشهر أو سنوات، وتبقى عند فقدان النظام الرئيسي.' },
          facts: [
            { en: 'Held on another system', ar: 'تُحفظ على نظام آخر' },
            { en: 'Longer retention', ar: 'مدة احتفاظ أطول' },
            { en: 'Restores can take longer', ar: 'قد تستغرق الاستعادة وقتاً أطول' }
          ] },
        { icon: 'sites', tone: 'protect', label: { en: 'Replication', ar: 'النسخ المتماثل' }, tag: { en: 'Another array or site', ar: 'مصفوفة أو موقع آخر' },
          text: { en: 'A copy kept up to date on another array, usually at another site. Synchronous replication confirms each write at both sites; asynchronous replication sends changes shortly after.', ar: 'نسخة تُحدَّث باستمرار على مصفوفة أخرى، غالباً في موقع آخر. يؤكد النسخ المتزامن كل عملية كتابة في الموقعين، بينما يرسل النسخ غير المتزامن التغييرات بعد وقت قصير.' },
          facts: [
            { en: 'Synchronous or asynchronous', ar: 'متزامن أو غير متزامن' },
            { en: 'Lets another site take over', ar: 'يتيح لموقع آخر تولي العمل' },
            { en: 'Also copies errors and encryption', ar: 'ينسخ الأخطاء والتشفير أيضاً' }
          ] }
      ],
      caption: { en: 'Most organisations combine all three.', ar: 'تجمع معظم الجهات بين الأنواع الثلاثة.' }
    },
    points: [
      { en: 'Snapshots give frequent, quick recovery points; backups give separate, long-term copies.', ar: 'توفر اللقطات نقاط تعافٍ متكررة وسريعة، ويوفر النسخ الاحتياطي نسخاً منفصلة طويلة الأمد.' },
      { en: 'Replication keeps a second site ready, but it copies corruption and encryption too.', ar: 'يُبقي النسخ المتماثل موقعاً ثانياً جاهزاً، لكنه ينسخ التلف والتشفير أيضاً.' },
      { en: 'Recovery from an attack needs copies the attacker cannot change, kept as point-in-time history.', ar: 'يتطلب التعافي من الهجمات نسخاً لا يستطيع المهاجم تغييرها، محفوظة كسجل من نقاط زمنية.' }
    ],
    products: ['flasharray', 'flashblade'],
    src: ['snap-backup-repl', 'purity-protect']
  };

  /* ------------------------------------------------------------------ module 3: HA, DR, RPO and RTO around an incident */
  const M3 = {
    id: 'ha-dr', icon: 'clock', minutes: 2,
    title: { en: 'High Availability, Disaster Recovery, RPO and RTO', ar: 'الإتاحة العالية والتعافي من الكوارث وRPO وRTO' },
    lead: { en: 'High availability keeps services running through component failures. Disaster recovery restores them at another site. RPO and RTO set the targets.', ar: 'تُبقي الإتاحة العالية الخدمات قائمة رغم تعطل المكونات، ويعيد التعافي من الكوارث تشغيلها في موقع آخر. ويحدد RPO وRTO الأهداف المطلوبة.' },
    visual: {
      type: 'timeline',
      items: [
        { icon: 'snapshot', tone: 'protect', label: { en: 'Last good copy', ar: 'آخر نسخة سليمة' }, tag: { en: 'Recovery point', ar: 'نقطة التعافي' },
          text: { en: 'The most recent copy you can restore from. How often copies are taken decides how far back you may have to go.', ar: 'أحدث نسخة يمكن الاستعادة منها. ويحدد تكرار أخذ النسخ إلى أي مدى قد تضطر للعودة إلى الوراء.' } },
        { icon: 'prev', tone: 'risk', label: { en: 'RPO', ar: 'RPO' }, tag: { en: 'Data you can lose', ar: 'البيانات التي يمكن فقدانها' },
          text: { en: 'Recovery point objective: the most data you can afford to lose, measured back in time from the incident. An RPO of one hour needs a usable copy at least every hour.', ar: 'هدف نقطة التعافي: أقصى قدر من البيانات يمكن تحمّل فقدانه، مقيساً بالزمن إلى الوراء من لحظة الحادث. فهدف ساعة واحدة يتطلب نسخة صالحة كل ساعة على الأقل.' } },
        { icon: 'alert', tone: 'risk', label: { en: 'Incident', ar: 'الحادث' }, tag: { en: 'Time zero', ar: 'اللحظة صفر' },
          text: { en: 'A failure, outage or attack stops the service. Both targets are measured from this moment.', ar: 'عطل أو انقطاع أو هجوم يوقف الخدمة. ويُقاس الهدفان كلاهما من هذه اللحظة.' } },
        { icon: 'next', tone: 'plain', label: { en: 'RTO', ar: 'RTO' }, tag: { en: 'Time to recover', ar: 'زمن التعافي' },
          text: { en: 'Recovery time objective: how long the service may be down before the impact is unacceptable. It covers data, compute, network, applications and checks.', ar: 'هدف زمن التعافي: المدة التي يمكن أن تتوقف فيها الخدمة قبل أن يصبح الأثر غير مقبول. ويشمل البيانات والحوسبة والشبكة والتطبيقات وعمليات التحقق.' } },
        { icon: 'check', tone: 'protect', label: { en: 'Service restored', ar: 'استعادة الخدمة' }, tag: { en: 'Target met?', ar: 'هل تحقق الهدف؟' },
          text: { en: 'The service is back and validated. Rehearsing recovery is the only way to know whether the RTO can be met.', ar: 'عادت الخدمة وجرى التحقق منها. والتمرين على التعافي هو السبيل الوحيد لمعرفة ما إذا كان RTO قابلاً للتحقيق.' } }
      ],
      caption: { en: 'RPO looks back from the incident; RTO looks forward.', ar: 'ينظر RPO إلى الوراء من لحظة الحادث، وينظر RTO إلى الأمام.' }
    },
    points: [
      { en: 'ActiveCluster: synchronous, active-active replication between two FlashArray systems, for high availability.', ar: 'ActiveCluster: نسخ متزامن بنمط نشط-نشط بين نظامي FlashArray، لتحقيق الإتاحة العالية.' },
      { en: 'ActiveDR: continuous replication over longer distances, designed for near-zero RPO and DR testing.', ar: 'ActiveDR: نسخ مستمر عبر مسافات أطول، مصمم لتحقيق RPO قريب من الصفر ولاختبار التعافي من الكوارث.' },
      { en: 'Tighter RPO and RTO targets cost more, so set them per service, based on business impact.', ar: 'كلما تشددت أهداف RPO وRTO ارتفعت التكلفة، لذا تُحدَّد لكل خدمة حسب أثرها على الأعمال.' }
    ],
    products: ['activecluster', 'activedr', 'flasharray'],
    note: { en: 'Recovery points and times depend on the design, configuration and the complete stack.', ar: 'تعتمد نقاط التعافي وأزمنته على التصميم والتكوين والمنظومة كاملة.' },
    src: ['purity-protect', 'snap-backup-repl']
  };

  /* ------------------------------------------------------------------ module 4: SafeMode and layered cyber recovery */
  const M4 = {
    id: 'safemode', icon: 'shield', minutes: 2,
    title: { en: 'SafeMode and Cyber Recovery Architecture', ar: 'SafeMode وبنية التعافي السيبراني' },
    lead: { en: 'Cyber recovery is built in layers, so that no single compromise removes every way back. SafeMode protects the snapshot layer against stolen administrator credentials.', ar: 'تُبنى منظومة التعافي السيبراني على طبقات، حتى لا يقضي اختراق واحد على كل طرق العودة. ويحمي SafeMode طبقة اللقطات من بيانات اعتماد المسؤولين المسروقة.' },
    visual: {
      type: 'stack',
      items: [
        { icon: 'stack', tone: 'everpure', label: { en: 'Production data', ar: 'بيانات الإنتاج' }, tag: { en: 'FlashArray, FlashBlade', ar: 'FlashArray وFlashBlade' },
          text: { en: 'The live data behind business services. It is the first target of an attack, so it should never be the only copy.', ar: 'البيانات الحية التي تعمل عليها خدمات الأعمال. وهي أول ما يستهدفه الهجوم، لذا لا ينبغي أن تكون النسخة الوحيدة.' } },
        { icon: 'lock', tone: 'protect', label: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, tag: { en: 'Immutable, indelible', ar: 'غير قابلة للتغيير أو الحذف' },
          text: { en: 'Read-only snapshots designed so they cannot be modified, encrypted or deleted with compromised admin credentials alone. Deleting or weakening them needs multi-party authorisation and an eradication timer.', ar: 'لقطات للقراءة فقط، مصممة بحيث لا يمكن تعديلها أو تشفيرها أو حذفها ببيانات اعتماد مسؤول مخترقة وحدها. ويتطلب حذفها أو إضعاف حمايتها تفويضاً متعدد الأطراف ومؤقّتاً للحذف النهائي.' } },
        { icon: 'sites', tone: 'protect', label: { en: 'Replicated copies', ar: 'النسخ المتماثلة' }, tag: { en: 'Second site', ar: 'موقع ثانٍ' },
          text: { en: 'Copies on another array or site, for example through ActiveDR, help when the primary system or site is unavailable. Protected snapshots there add a second line of defence.', ar: 'نسخ على مصفوفة أو موقع آخر، عبر ActiveDR مثلاً، تساعد عند تعذّر الوصول إلى النظام أو الموقع الرئيسي. وتضيف اللقطات المحمية هناك خط دفاع ثانياً.' } },
        { icon: 'lab', tone: 'third', label: { en: 'Isolated recovery', ar: 'بيئة تعافٍ معزولة' }, tag: { en: 'Clean room', ar: 'بيئة نظيفة' },
          text: { en: 'A separate environment, cut off from production, where data is restored and scanned before it goes back. Everpure Resilience can help provision one for supported VMware and FlashArray setups.', ar: 'بيئة منفصلة معزولة عن الإنتاج، تُستعاد فيها البيانات وتُفحص قبل إعادتها. ويمكن أن تساعد Everpure Resilience في تهيئتها لبيئات VMware وFlashArray المدعومة.' } },
        { icon: 'check', tone: 'protect', label: { en: 'Validated restore', ar: 'استعادة مُتحقَّق منها' }, tag: { en: 'Back to service', ar: 'العودة إلى الخدمة' },
          text: { en: 'Only data that passes scans and application tests returns to production, in the order the recovery plan sets. Restoring infected data would restart the attack.', ar: 'لا تعود إلى الإنتاج إلا البيانات التي تجتاز الفحص واختبارات التطبيقات، وبالترتيب الذي تحدده خطة التعافي. فاستعادة بيانات مصابة تعيد إطلاق الهجوم.' } }
      ],
      caption: { en: 'Each layer covers a gap the others leave.', ar: 'تسد كل طبقة ثغرة تتركها الطبقات الأخرى.' }
    },
    points: [
      { en: 'SafeMode snapshots are designed to survive an attacker who holds administrator credentials.', ar: 'صُممت لقطات SafeMode لتصمد أمام مهاجم يملك بيانات اعتماد المسؤول.' },
      { en: 'Recovery points need checking: the last snapshot may already hold the attacker’s changes.', ar: 'يجب فحص نقاط التعافي، فقد تحمل آخر لقطة تغييرات أجراها المهاجم مسبقاً.' },
      { en: 'Restore into an isolated environment and validate before anything returns to production.', ar: 'تُستعاد البيانات في بيئة معزولة ويُتحقق منها قبل أن يعود أي شيء إلى الإنتاج.' }
    ],
    products: ['safemode', 'flasharray', 'flashblade', 'everpure-resilience', 'pure1'],
    note: { en: 'SafeMode must be enabled and configured; capabilities vary by platform and release. No product prevents an attack.', ar: 'يجب تفعيل SafeMode وتهيئته، وتختلف القدرات حسب المنصة والإصدار. ولا يمنع أي منتج وقوع الهجوم.' },
    src: ['immutable-snapshots', 'safemode', 'everpure-resilience', 'cyber-recovery']
  };

  /* ------------------------------------------------------------------ flagship scenario: ransomware incident and controlled recovery
     Three columns in a 1000 × 560 box, mirrored in Arabic. Left: the primary site (services,
     production FlashArray, SafeMode snapshots). Middle: the attacker (top) and the replicated
     copy at a second site (centre). Right: the security and recovery team (top) and the
     isolated recovery environment (bottom). Clean data flows snapshot → isolated environment
     → production. */
  const SCENARIO = {
    kind: 'illustrative',
    title: { en: 'Recovering from a ransomware incident', ar: 'التعافي من حادث برامج الفدية' },
    intro: { en: 'Ransomware encrypts production data. Follow how protected copies, an isolated recovery environment and a controlled restore help bring services back.', ar: 'تشفّر برامج الفدية بيانات الإنتاج. تابع كيف تساعد النسخ المحمية وبيئة التعافي المعزولة والاستعادة المضبوطة في إعادة الخدمات.' },
    zones: [
      { label: { en: 'Business services', ar: 'خدمات الأعمال' }, tone: 'plain', x: 20, y: 22, w: 320, h: 156 },
      { label: { en: 'Threat', ar: 'التهديد' }, tone: 'edge', x: 350, y: 22, w: 300, h: 156 },
      { label: { en: 'Security operations', ar: 'العمليات الأمنية' }, tone: 'human', x: 660, y: 22, w: 320, h: 156 },
      { label: { en: 'Primary site', ar: 'الموقع الرئيسي' }, tone: 'site', x: 20, y: 192, w: 320, h: 346 },
      { label: { en: 'Isolated recovery', ar: 'التعافي المعزول' }, tone: 'protect', x: 660, y: 362, w: 320, h: 176 },
      { label: { en: 'Second site', ar: 'الموقع الثاني' }, tone: 'data', x: 350, y: 214, w: 300, h: 134 }
    ],
    nodes: [
      { id: 'apps', kind: 'app', icon: 'grid', x: 180, y: 110,
        name: { en: 'Business services', ar: 'خدمات الأعمال' }, sub: { en: 'The organisation’s apps', ar: 'تطبيقات الجهة' },
        role: { en: 'The organisation’s own applications and databases, which read and write data on the production storage.', ar: 'تطبيقات الجهة وقواعد بياناتها، التي تقرأ البيانات وتكتبها على تخزين الإنتاج.' },
        holds: { en: 'Transactions and records', ar: 'المعاملات والسجلات' } },
      { id: 'attacker', kind: 'risk', icon: 'bug', x: 500, y: 110,
        name: { en: 'Ransomware', ar: 'برنامج الفدية' }, sub: { en: 'Stolen admin login', ar: 'حساب مسؤول مسروق' },
        role: { en: 'An intruder using stolen administrator credentials encrypts production data and tries to delete the recovery copies.', ar: 'متسلل يستخدم بيانات اعتماد مسؤول مسروقة يشفّر بيانات الإنتاج ويحاول حذف نسخ التعافي.' } },
      { id: 'team', kind: 'human', icon: 'users', x: 820, y: 110,
        name: { en: 'Security and recovery team', ar: 'فريق الأمن والتعافي' }, sub: { en: 'Incident response', ar: 'الاستجابة للحوادث' },
        role: { en: 'The organisation’s security and IT teams detect and contain the attack, choose the recovery point and decide when services return.', ar: 'فرق الأمن وتقنية المعلومات لدى الجهة تكتشف الهجوم وتحتويه، وتختار نقطة التعافي، وتقرر موعد عودة الخدمات.' } },
      { id: 'prod', kind: 'everpure', icon: 'stack', x: 180, y: 290, products: ['flasharray'],
        name: { en: 'Production storage', ar: 'تخزين الإنتاج' }, sub: { en: 'FlashArray', ar: 'FlashArray' },
        role: { en: 'FlashArray holds the live data the business services use, and takes the scheduled snapshots.', ar: 'يحتفظ FlashArray بالبيانات الحية التي تستخدمها خدمات الأعمال، ويأخذ اللقطات المجدولة.' },
        holds: { en: 'Production volumes', ar: 'وحدات تخزين الإنتاج' } },
      { id: 'snaps', kind: 'protect', icon: 'lock', x: 180, y: 455, products: ['safemode'],
        name: { en: 'Protected snapshots', ar: 'اللقطات المحمية' }, sub: { en: 'SafeMode', ar: 'SafeMode' },
        role: { en: 'SafeMode snapshots on a schedule the organisation sets, designed to resist deletion or change with compromised admin credentials.', ar: 'لقطات SafeMode وفق جدول تحدده الجهة، مصممة لمقاومة الحذف أو التغيير ببيانات اعتماد مسؤول مخترقة.' },
        holds: { en: 'Point-in-time recovery copies', ar: 'نسخ تعافٍ لحظية' } },
      { id: 'replica', kind: 'protect', icon: 'sites', x: 500, y: 292, products: ['flasharray', 'activedr'],
        name: { en: 'Replicated copy', ar: 'النسخة المتماثلة' }, sub: { en: 'Second-site array', ar: 'مصفوفة الموقع الثاني' },
        role: { en: 'A copy on a second FlashArray at another site, kept current by the configured replication, for example ActiveDR.', ar: 'نسخة على FlashArray ثانٍ في موقع آخر، تُحدَّث عبر النسخ المتماثل المُهيّأ، مثل ActiveDR.' },
        holds: { en: 'Replica and its own snapshots', ar: 'النسخة المتماثلة ولقطاتها' } },
      { id: 'ire', kind: 'compute', icon: 'lab', x: 820, y: 455,
        name: { en: 'Isolated environment', ar: 'البيئة المعزولة' }, sub: { en: 'Clean room', ar: 'بيئة نظيفة' },
        role: { en: 'Organisation-owned compute, network and storage, cut off from production, where restored data is scanned and tested.', ar: 'حوسبة وشبكة وتخزين تملكها الجهة، معزولة عن الإنتاج، تُفحص فيها البيانات المستعادة وتُختبر.' },
        holds: { en: 'Restored copy under test', ar: 'نسخة مستعادة قيد الاختبار' } }
    ],
    edges: [
      { id: 'e1', from: 'apps', to: 'prod', label: { en: 'Reads and writes', ar: 'قراءة وكتابة' } },
      { id: 'e2', from: 'prod', to: 'snaps', label: { en: 'Scheduled snapshots', ar: 'لقطات مجدولة' } },
      { id: 'e3', from: 'prod', to: 'replica', label: { en: 'Replication', ar: 'نسخ متماثل' } },
      { id: 'e4', from: 'attacker', to: 'prod', label: { en: 'Encrypts data', ar: 'يشفّر البيانات' } },
      { id: 'e5', from: 'team', to: 'attacker', label: { en: 'Contain', ar: 'احتواء' } },
      { id: 'e6', from: 'snaps', to: 'ire', label: { en: 'Clean copy', ar: 'نسخة سليمة' } },
      { id: 'e7', from: 'team', to: 'ire', label: { en: 'Scan and test', ar: 'فحص واختبار' } },
      { id: 'e8', from: 'ire', to: 'prod', label: { en: 'Controlled restore', ar: 'استعادة مضبوطة' } }
    ],
    steps: [
      { title: { en: 'Normal operation', ar: 'التشغيل الاعتيادي' },
        text: { en: 'Services run on FlashArray. SafeMode snapshots are taken on a schedule, and a copy is replicated to a second site.', ar: 'تعمل الخدمات على FlashArray، وتُؤخذ لقطات SafeMode وفق جدول، وتُنسخ نسخة إلى موقع ثانٍ.' },
        nodes: ['apps', 'prod', 'snaps', 'replica'], edges: ['e1', 'e2', 'e3'] },
      { title: { en: 'Ransomware strikes', ar: 'هجوم برامج الفدية' },
        text: { en: 'Using stolen admin credentials, the attacker encrypts production data and tries to delete the snapshots. SafeMode snapshots are designed to resist that deletion.', ar: 'يشفّر المهاجم بيانات الإنتاج مستخدماً بيانات اعتماد مسؤول مسروقة، ويحاول حذف اللقطات. وقد صُممت لقطات SafeMode لمقاومة هذا الحذف.' },
        nodes: ['attacker', 'prod', 'snaps'], edges: ['e4'] },
      { title: { en: 'Detect and contain', ar: 'الاكتشاف والاحتواء' },
        text: { en: 'The security team detects the attack, isolates affected systems and revokes the stolen credentials before any recovery starts.', ar: 'يكتشف فريق الأمن الهجوم، ويعزل الأنظمة المتأثرة، ويُلغي بيانات الاعتماد المسروقة قبل بدء أي تعافٍ.' },
        nodes: ['team', 'attacker', 'prod'], edges: ['e5'] },
      { title: { en: 'Find a clean recovery point', ar: 'تحديد نقطة تعافٍ سليمة' },
        text: { en: 'The team picks a snapshot taken before the intrusion, not simply the latest one. The second-site copy offers another option.', ar: 'يختار الفريق لقطة أُخذت قبل الاختراق، وليس بالضرورة أحدث لقطة. وتوفر نسخة الموقع الثاني خياراً إضافياً.' },
        nodes: ['team', 'snaps', 'replica'], edges: [] },
      { title: { en: 'Restore and validate', ar: 'الاستعادة والتحقق' },
        text: { en: 'The chosen copy is restored into the isolated environment, scanned for malware and tested with the applications.', ar: 'تُستعاد النسخة المختارة في البيئة المعزولة، وتُفحص بحثاً عن البرمجيات الخبيثة، وتُختبر مع التطبيقات.' },
        nodes: ['snaps', 'ire', 'team'], edges: ['e6', 'e7'] },
      { title: { en: 'Controlled restoration', ar: 'الاستعادة المضبوطة' },
        text: { en: 'Validated data returns to production in the planned order, and the team decides when each service reopens.', ar: 'تعود البيانات المُتحقق منها إلى الإنتاج بالترتيب المخطط، ويقرر الفريق موعد إعادة فتح كل خدمة.' },
        nodes: ['ire', 'prod', 'apps', 'team'], edges: ['e8', 'e1'] }
    ],
    limitations: { en: 'This scenario is illustrative. It does not show detection tooling, forensics or the organisation’s incident response process. Recovery time and data loss depend on snapshot schedules, retention, configuration and validation. SafeMode must be enabled and configured, and no product prevents an attack.', ar: 'هذا السيناريو توضيحي، ولا يعرض أدوات الاكتشاف أو التحليل الجنائي أو إجراءات الاستجابة للحوادث لدى الجهة. ويعتمد زمن التعافي وحجم البيانات المفقودة على جداول اللقطات ومدة الاحتفاظ والتكوين والتحقق. ويجب تفعيل SafeMode وتهيئته، ولا يمنع أي منتج وقوع الهجوم.' }
  };

  /* ------------------------------------------------------------------ knowledge check */
  const QUIZ = [
    { q: { en: 'Production data is encrypted by ransomware. Why might replication alone not be enough to recover?', ar: 'شفّرت برامج الفدية بيانات الإنتاج. لماذا قد لا يكفي النسخ المتماثل وحده للتعافي؟' },
      options: [
        { en: 'Replication only works within one site', ar: 'لأن النسخ المتماثل يعمل داخل موقع واحد فقط' },
        { en: 'The encrypted data can be replicated to the second site too', ar: 'لأن البيانات المشفّرة قد تُنسخ إلى الموقع الثاني أيضاً' },
        { en: 'Replicated copies cannot be read by applications', ar: 'لأن التطبيقات لا تستطيع قراءة النسخ المتماثلة' }
      ], answer: 1,
      explain: { en: 'Replication copies changes, including encryption and corruption. Point-in-time copies such as protected snapshots let you go back to before the attack.', ar: 'ينسخ النسخ المتماثل التغييرات بما فيها التشفير والتلف. أما النسخ اللحظية مثل اللقطات المحمية فتتيح العودة إلى ما قبل الهجوم.' } },
    { q: { en: 'A service has an RPO of 15 minutes. What does that mean?', ar: 'لخدمة ما RPO مقداره 15 دقيقة. ماذا يعني ذلك؟' },
      options: [
        { en: 'The service must be back within 15 minutes', ar: 'يجب أن تعود الخدمة خلال 15 دقيقة' },
        { en: 'Copies are kept for 15 minutes', ar: 'تُحفظ النسخ لمدة 15 دقيقة' },
        { en: 'At most 15 minutes of data may be lost', ar: 'يمكن فقدان بيانات 15 دقيقة كحد أقصى' },
        { en: 'The attack must be detected in 15 minutes', ar: 'يجب اكتشاف الهجوم خلال 15 دقيقة' }
      ], answer: 2,
      explain: { en: 'RPO measures acceptable data loss back in time from the incident. How long recovery may take is the RTO.', ar: 'يقيس RPO حجم الفقد المقبول في البيانات بالزمن إلى الوراء من لحظة الحادث، أما المدة المسموح بها للتعافي فهي RTO.' } },
    { q: { en: 'Why restore into an isolated environment before returning data to production?', ar: 'لماذا تُستعاد البيانات في بيئة معزولة قبل إعادتها إلى الإنتاج؟' },
      options: [
        { en: 'To check the copy is clean before it returns', ar: 'للتأكد من سلامة النسخة قبل إعادتها' },
        { en: 'Because snapshots cannot be restored to the original array', ar: 'لأن اللقطات لا يمكن استعادتها إلى المصفوفة الأصلية' },
        { en: 'To make the restore faster', ar: 'لتسريع عملية الاستعادة' }
      ], answer: 0,
      explain: { en: 'A recovery point may already hold malware or the attacker’s changes. Scanning and testing in isolation helps avoid re-infecting production.', ar: 'قد تحتوي نقطة التعافي على برمجيات خبيثة أو تغييرات أجراها المهاجم. ويساعد الفحص والاختبار في بيئة معزولة على تجنب إعادة إصابة الإنتاج.' } }
  ];

  return {
    id: 'cyber-resilience', reviewed: '2026-12-03',
    intro: { en: 'Discover how snapshots, replication and protected copies help organisations recover from failures, disasters and ransomware.', ar: 'اكتشف كيف تساعد اللقطات والنسخ المتماثل والنسخ المحمية الجهات على التعافي من الأعطال والكوارث وبرامج الفدية.' },
    objectives: [
      { en: 'Distinguish snapshots, backup and replication', ar: 'التمييز بين اللقطات والنسخ الاحتياطي والنسخ المتماثل' },
      { en: 'Explain RPO and RTO around an incident', ar: 'شرح RPO وRTO حول الحادث' },
      { en: 'Recognise the layers of a cyber recovery architecture', ar: 'التعرّف على طبقات بنية التعافي السيبراني' }
    ],
    modules: [M1, M2, M3, M4],
    scenario: SCENARIO,
    quiz: QUIZ,
    resources: ['snap-backup-repl', 'immutable-snapshots', 'purity-protect', 'safemode', 'cyber-recovery', 'everpure-resilience'],
    sources: SOURCES
  };
});
