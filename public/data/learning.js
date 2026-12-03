/* =====================================================================
   EVERPURE EXPERIENCE: EXPLORE LEARNING PATHS (shared catalogue)

   The data-driven learning template (learning.js) reads everything from here and from one
   content file per path (data/path-<id>.js, registered in EP_PATH_CONTENT). Nothing about a
   path is written in the page code.

   An interactive discovery experience, not a learning management system: no registration,
   no scores kept after the visit, no certificates. Progress lives in the session only and is
   cleared with the kiosk reset.

   Rules for content files (checked by test/learning.test.js):
     - four modules per path, each with a visual explanation and three key points
     - one illustrative interactive scenario (the shared workflow engine, flow.js)
     - three multiple-choice questions, each with its explanation
     - official Everpure or Portworx resources only, each with the date it was checked
     - Everpure provides data infrastructure only; AI models and applications belong to others
     - no performance, availability or recovery guarantees; never presented as a certification
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EP_LEARNING = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* the four paths, in order; `minutes` is the intended length of the whole path */
  const PATHS = [
    { id: 'modern-data-infrastructure', num: '01', icon: 'stack', accent: '#FF7023', motif: 'layers', minutes: [5, 7],
      title: { en: 'Modern Data Infrastructure', ar: 'البنية التحتية الحديثة للبيانات' },
      tagline: { en: 'How enterprise storage evolved, and where FlashArray, FlashBlade and Evergreen fit.', ar: 'كيف تطور التخزين المؤسسي، وأين تقع FlashArray وFlashBlade وEvergreen.' } },
    { id: 'ai-data-intelligence', num: '02', icon: 'agent', accent: '#FFB891', motif: 'pipeline', minutes: [5, 8],
      title: { en: 'AI & Data Intelligence', ar: 'الذكاء الاصطناعي وذكاء البيانات' },
      tagline: { en: 'The AI data lifecycle, from raw data to applications, and the infrastructure underneath.', ar: 'دورة حياة بيانات الذكاء الاصطناعي من البيانات الخام إلى التطبيقات، والبنية التي تقوم عليها.' } },
    { id: 'cloud-native-kubernetes', num: '03', icon: 'container', accent: '#E9B36E', motif: 'pods', minutes: [5, 7], endorsedBy: 'portworx',
      title: { en: 'Cloud-Native & Kubernetes', ar: 'التطبيقات السحابية الأصلية وKubernetes' },
      tagline: { en: 'From virtual machines to containers, and how stateful applications keep their data.', ar: 'من الأجهزة الافتراضية إلى الحاويات، وكيف تحتفظ التطبيقات ذات الحالة ببياناتها.' } },
    { id: 'cyber-resilience', num: '04', icon: 'shield', accent: '#8FA596', motif: 'shield', minutes: [5, 8],
      title: { en: 'Cyber Resilience & Data Protection', ar: 'المرونة السيبرانية وحماية البيانات' },
      tagline: { en: 'Snapshots, replication and recovery, and how protected copies support recovery from an attack.', ar: 'اللقطات والنسخ المتماثل والتعافي، وكيف تدعم النسخ المحمية التعافي من الهجمات.' } }
  ];

  const UI = {
    kicker: { en: 'Learn', ar: 'تعلّم' },
    hubTitle: { en: 'Explore Learning Paths', ar: 'استكشف مسارات التعلّم' },
    hubText: { en: 'Four short, interactive paths through the technologies behind modern data infrastructure. Start anywhere, skip freely.', ar: 'أربعة مسارات تفاعلية قصيرة عبر التقنيات التي تقوم عليها البنية الحديثة للبيانات. ابدأ من أي نقطة وتنقّل بحرية.' },
    notCert: { en: 'For discovery and learning. Not an official Everpure training course or certification.', ar: 'للاستكشاف والتعلّم، وليست دورة تدريبية رسمية من Everpure ولا شهادة معتمدة.' },
    modulesN: { en: '{n} modules', ar: '{n} وحدات' },
    minutes: { en: '{a} to {b} min', ar: 'من {a} إلى {b} دقائق' },
    minute: { en: '{n} min', ar: '{n} د' },
    start: { en: 'Start', ar: 'ابدأ' },
    continue: { en: 'Continue', ar: 'تابِع' },
    allPaths: { en: 'All learning paths', ar: 'جميع مسارات التعلّم' },
    paths: { en: 'Learning paths', ar: 'مسارات التعلّم' },
    sections: { en: 'Path sections', ar: 'أقسام المسار' },
    objectives: { en: 'You will be able to', ar: 'ستتمكن من' },
    progress: { en: 'Your progress', ar: 'تقدّمك' },
    progressNote: { en: 'Kept for this visit only.', ar: 'يُحفظ خلال هذه الزيارة فقط.' },
    module: { en: 'Module {n}', ar: 'الوحدة {n}' },
    scenario: { en: 'Interactive scenario', ar: 'سيناريو تفاعلي' },
    quiz: { en: 'Knowledge check', ar: 'اختبر معلوماتك' },
    resources: { en: 'Resources', ar: 'المصادر' },
    keyPoints: { en: 'Key points', ar: 'أبرز النقاط' },
    tapToExplore: { en: 'Tap each part of the diagram to explore it.', ar: 'اضغط على كل جزء من المخطط لاستكشافه.' },
    related: { en: 'Related technologies', ar: 'تقنيات ذات صلة' },
    illustrative: { en: 'Illustrative scenario', ar: 'سيناريو توضيحي' },
    scenarioNote: { en: 'An illustrative scenario for learning, not a customer deployment or a reference architecture. Outcomes depend on each environment’s design and configuration.', ar: 'سيناريو توضيحي لأغراض التعلّم، وليس تطبيقاً لدى عميل ولا بنية مرجعية. تعتمد النتائج على تصميم كل بيئة وتهيئتها.' },
    limitations: { en: 'What this scenario does not show', ar: 'ما لا يوضحه هذا السيناريو' },
    question: { en: 'Question {n} of {t}', ar: 'السؤال {n} من {t}' },
    correct: { en: 'Correct', ar: 'إجابة صحيحة' },
    notQuite: { en: 'Not quite', ar: 'ليست الإجابة الأدق' },
    score: { en: '{n} of {t} correct', ar: '{n} من {t} إجابات صحيحة' },
    quizLead: { en: 'Three quick questions. Choose an answer to see the explanation.', ar: 'ثلاثة أسئلة سريعة. اختر إجابة لترى الشرح.' },
    quizNote: { en: 'Answers are not recorded or scored beyond this screen.', ar: 'لا تُسجَّل الإجابات ولا تُحتسب خارج هذه الشاشة.' },
    tryAgain: { en: 'Try again', ar: 'أعد المحاولة' },
    resourcesLead: { en: 'Official Everpure and Portworx pages to continue learning. Scan a code to open one on your phone.', ar: 'صفحات رسمية من Everpure وPortworx لمواصلة التعلّم. امسح الرمز لفتح أي منها على هاتفك.' },
    resType: { docs: { en: 'Documentation', ar: 'وثائق' }, product: { en: 'Product page', ar: 'صفحة منتج' }, guide: { en: 'Guide', ar: 'دليل' }, blog: { en: 'Article', ar: 'مقال' }, training: { en: 'Training', ar: 'تدريب' } },
    open: { en: 'Open', ar: 'فتح' },
    openPage: { en: 'Open page', ar: 'فتح الصفحة' },
    scanToOpen: { en: 'Scan to open on your phone', ar: 'امسح الرمز لفتح الصفحة على هاتفك' },
    publisher: { en: 'Publisher', ar: 'الجهة الناشرة' },
    checked: { en: 'Link checked {d}', ar: 'تم التحقق من الرابط في {d}' },
    source: { en: 'Source', ar: 'المصدر' },
    sourcesUsed: { en: 'Sources for this module', ar: 'مصادر هذه الوحدة' },
    prevItem: { en: 'Previous', ar: 'السابق' },
    nextItem: { en: 'Next', ar: 'التالي' },
    askCopilot: { en: 'Ask AI Copilot about this', ar: 'اسأل AI Copilot عن هذا' },
    done: { en: 'Completed', ar: 'مكتمل' },
    pathDone: { en: 'Path explored. Well done.', ar: 'أكملت استكشاف المسار. أحسنت.' },
    nextPath: { en: 'Next path', ar: 'المسار التالي' },
    step: { en: 'Step {n} of {t}', ar: 'الخطوة {n} من {t}' },
    play: { en: 'Play', ar: 'تشغيل' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    prev: { en: 'Previous step', ar: 'الخطوة السابقة' },
    next: { en: 'Next step', ar: 'الخطوة التالية' },
    restart: { en: 'Restart', ar: 'إعادة من البداية' },
    noFlow: { en: 'No data flow in this step.', ar: 'لا يوجد تدفق للبيانات في هذه الخطوة.' },
    selectNode: { en: 'Select any component to see its role.', ar: 'اختر أي مكوّن لمعرفة دوره.' },
    role: { en: 'Role', ar: 'الدور' },
    legend: { en: 'Legend', ar: 'دليل الرموز' },
    layer: {
      source: { en: 'Data source or user', ar: 'مصدر بيانات أو مستخدم' },
      app: { en: 'Application (not Everpure)', ar: 'تطبيق (ليس من Everpure)' },
      compute: { en: 'Compute or AI platform (not Everpure)', ar: 'منصة حوسبة أو ذكاء اصطناعي (ليست من Everpure)' },
      everpure: { en: 'Everpure data infrastructure', ar: 'بنية Everpure للبيانات' },
      portworx: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      protect: { en: 'Protection and recovery', ar: 'الحماية والتعافي' },
      human: { en: 'Authorised people', ar: 'أشخاص مخوّلون' },
      risk: { en: 'Threat or failure', ar: 'تهديد أو عطل' }
    },
    notEverpure: { en: 'Provided by the organisation or its partners, not by Everpure.', ar: 'تقدمه المؤسسة أو شركاؤها، وليس Everpure.' },
    products: { en: 'Everpure products', ar: 'منتجات Everpure' }
  };

  return { version: 'EP_LEARNING_V1', reviewed: '2026-12-03', ui: UI, paths: PATHS };
});
