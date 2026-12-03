/* =====================================================================
   EVERPURE EXPERIENCE: LEARNING PATH 02, AI & DATA INTELLIGENCE (EP_PATH_CONTENT['ai-data-intelligence'])

   Four short modules (the AI data lifecycle, data preparation and AI-ready infrastructure,
   training, inference and RAG, and Everpure’s role in enterprise AI), one illustrative scenario
   (raw data to AI-powered application), a three-question knowledge check and official resources.

   Sources: official Everpure and Portworx pages, fetched 3 December 2026 (listed in SOURCES).
   Product statements follow those pages; general AI concepts (lifecycle, training, inference,
   RAG, vector databases) are explained neutrally and need no source.

   Rules followed: the scenario is illustrative, not a customer deployment or a reference
   architecture. Everpure is shown as the data infrastructure only; GPUs, AI platforms, models,
   vector database software and applications belong to the organisation and its partners (tone
   'third' in visuals, kind 'compute' or 'app' with no products in the scenario). No guarantees,
   no performance figures, no certification language. British English, Arabic adapted for meaning.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.EP_PATH_CONTENT = root.EP_PATH_CONTENT || {}; const c = factory(); root.EP_PATH_CONTENT[c.id] = c; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ official sources (checked 3 December 2026) */
  const SOURCES = {
    'ep-ai': {
      title: { en: 'Everpure for artificial intelligence', ar: 'Everpure للذكاء الاصطناعي' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'How the Everpure Platform supports AI, from AI-ready data to training and inference.', ar: 'كيف تدعم منصة Everpure الذكاء الاصطناعي، من تجهيز البيانات إلى التدريب والاستدلال.' },
      url: 'https://www.everpuredata.com/solutions/ai.html', type: 'product', checked: '2026-12-03' },
    'ep-nvidia': {
      title: { en: 'Everpure and NVIDIA for AI', ar: 'Everpure وNVIDIA للذكاء الاصطناعي' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Reference architectures with NVIDIA for FlashBlade, and Everpure Data Stream for AI data pipelines.', ar: 'بنى مرجعية مع NVIDIA لمنصة FlashBlade، وEverpure Data Stream لمسارات بيانات الذكاء الاصطناعي.' },
      url: 'https://www.everpuredata.com/solutions/ai/nvidia.html', type: 'product', checked: '2026-12-03' },
    'ep-flashblade': {
      title: { en: 'FlashBlade: unstructured data storage', ar: 'FlashBlade: تخزين البيانات غير المهيكلة' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Scale-out file and object storage with native NFS, SMB and S3, including FlashBlade//EXA for large AI and HPC.', ar: 'تخزين ملفات وكائنات قابل للتوسع أفقياً يدعم NFS وSMB وS3، ومنه FlashBlade//EXA للذكاء الاصطناعي والحوسبة عالية الأداء على نطاق واسع.' },
      url: 'https://www.everpuredata.com/products/unstructured-data-storage.html', type: 'product', checked: '2026-12-03' },
    'ep-flasharray': {
      title: { en: 'FlashArray: unified block, file and object storage', ar: 'FlashArray: تخزين موحّد للكتل والملفات والكائنات' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'The FlashArray family for critical applications and databases.', ar: 'عائلة FlashArray للتطبيقات وقواعد البيانات الحيوية.' },
      url: 'https://www.everpuredata.com/products/block-file-object-storage.html', type: 'product', checked: '2026-12-03' },
    'ep-airi': {
      title: { en: 'AIRI: AI reference architecture by Everpure and NVIDIA', ar: 'AIRI: بنية مرجعية للذكاء الاصطناعي من Everpure وNVIDIA' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'A reference architecture combining Everpure storage with NVIDIA compute and Arista networking.', ar: 'بنية مرجعية تجمع تخزين Everpure مع حوسبة NVIDIA وشبكات Arista.' },
      url: 'https://www.everpuredata.com/resources/type-a/airi-ai-reference-architecture-by-pure-storage-and-nvidia-2.html', type: 'guide', checked: '2026-12-03' },
    'ep-data-intelligence': {
      title: { en: 'Everpure Data Intelligence', ar: 'Everpure Data Intelligence' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Discovery, classification and semantic context for enterprise data, wherever it lives.', ar: 'اكتشاف بيانات المؤسسة وتصنيفها وإضفاء السياق الدلالي عليها أينما كانت.' },
      url: 'https://www.everpuredata.com/products/data-intelligence.html', type: 'product', checked: '2026-12-03' },
    'ep-data-stream': {
      title: { en: 'Everpure announces Data Stream', ar: 'Everpure تعلن عن Data Stream' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Announcement of Everpure Data Stream, a GPU-accelerated pipeline that prepares unstructured data for AI.', ar: 'إعلان Everpure Data Stream، مسار معالجة مسرَّع بوحدات GPU يجهّز البيانات غير المهيكلة للذكاء الاصطناعي.' },
      url: 'https://www.everpuredata.com/company/newsroom/press-releases/everpure-announces-data-stream.html', type: 'blog', checked: '2026-12-03' },
    'ep-ai-storage': {
      title: { en: 'What is AI storage?', ar: 'ما تخزين الذكاء الاصطناعي؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'An explainer on what AI workloads ask of storage, from parallel reads to checkpoints.', ar: 'شرح لما تتطلبه أحمال الذكاء الاصطناعي من التخزين، من القراءة المتوازية إلى نقاط الحفظ.' },
      url: 'https://www.everpuredata.com/knowledge/what-is-ai-storage.html', type: 'guide', checked: '2026-12-03' },
    'ep-rag': {
      title: { en: 'What is retrieval-augmented generation (RAG)?', ar: 'ما التوليد المعزَّز بالاسترجاع (RAG)؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'An explainer on how RAG retrieves knowledge to ground a language model’s answers.', ar: 'شرح لكيفية استرجاع RAG للمعرفة لتستند إليها إجابات النموذج اللغوي.' },
      url: 'https://www.everpuredata.com/knowledge/what-is-retrieval-augmented-generation.html', type: 'guide', checked: '2026-12-03' },
    'px-ai': {
      title: { en: 'Portworx for AI and machine learning', ar: 'Portworx للذكاء الاصطناعي وتعلّم الآلة' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'Kubernetes data management for AI training and inference pipelines that run in containers.', ar: 'إدارة بيانات Kubernetes لمسارات تدريب الذكاء الاصطناعي والاستدلال التي تعمل في حاويات.' },
      url: 'https://portworx.com/use-case/ai-ml/', type: 'product', checked: '2026-12-03' }
  };

  /* ------------------------------------------------------------------ the hero */
  const intro = {
    en: 'Follow data from raw source to AI-powered application, and discover what training, inference and RAG ask of the infrastructure underneath.',
    ar: 'تتبّع رحلة البيانات من مصدرها الخام إلى التطبيقات المدعومة بالذكاء الاصطناعي، واكتشف ما يتطلبه التدريب والاستدلال وRAG من البنية التي تقوم عليها.'
  };
  const objectives = [
    { en: 'Explain the stages of the AI data lifecycle', ar: 'شرح مراحل دورة حياة بيانات الذكاء الاصطناعي' },
    { en: 'Distinguish training, inference and RAG', ar: 'التمييز بين التدريب والاستدلال وRAG' },
    { en: 'Recognise what Everpure provides and what partners provide', ar: 'التمييز بين ما توفره Everpure وما يوفره الشركاء' }
  ];

  /* ------------------------------------------------------------------ the four modules */
  const modules = [
    /* 1. the lifecycle: five stages along an axis, with data flowing back */
    { id: 'ai-lifecycle', icon: 'route', minutes: 1,
      title: { en: 'Understanding the AI Data Lifecycle', ar: 'فهم دورة حياة بيانات الذكاء الاصطناعي' },
      lead: { en: 'AI is not a single step. Data moves through a cycle of stages, and each stage reads and writes data in a different way.', ar: 'الذكاء الاصطناعي ليس خطوة واحدة. تمر البيانات بدورة من المراحل، ولكل مرحلة طريقتها في قراءة البيانات وكتابتها.' },
      visual: { type: 'timeline',
        items: [
          { icon: 'data', label: { en: 'Ingest', ar: 'الاستيعاب' }, tag: { en: 'Collect raw data', ar: 'جمع البيانات الخام' }, tone: 'plain',
            text: { en: 'Raw data arrives from many sources: documents, images, logs, sensors and business systems. Much of it is unstructured.', ar: 'تصل البيانات الخام من مصادر متعددة: مستندات وصور وسجلات وأجهزة استشعار وأنظمة أعمال، ومعظمها بيانات غير مهيكلة.' } },
          { icon: 'layers', label: { en: 'Prepare', ar: 'التجهيز' }, tag: { en: 'Clean and shape', ar: 'التنقية والتهيئة' }, tone: 'plain',
            text: { en: 'Data is cleansed, labelled and turned into features or embeddings that a model can use. This stage often takes the most effort.', ar: 'تُنقّى البيانات وتُوسَم وتُحوَّل إلى خصائص أو تضمينات يستطيع النموذج استخدامها، وغالباً ما تستهلك هذه المرحلة الجهد الأكبر.' } },
          { icon: 'cpu', label: { en: 'Train', ar: 'التدريب' }, tag: { en: 'Build the model', ar: 'بناء النموذج' }, tone: 'plain',
            text: { en: 'GPUs read the prepared datasets many times to build or fine-tune a model, saving checkpoints of its progress along the way.', ar: 'تقرأ وحدات GPU مجموعات البيانات المجهّزة مرات عديدة لبناء نموذج أو ضبطه، وتحفظ نقاط تقدّمه على طول الطريق.' } },
          { icon: 'chat', label: { en: 'Infer and serve', ar: 'الاستدلال والخدمة' }, tag: { en: 'Use the model', ar: 'استخدام النموذج' }, tone: 'plain',
            text: { en: 'The trained model answers requests from applications and users, often retrieving enterprise data to ground each answer.', ar: 'يجيب النموذج المدرَّب عن طلبات التطبيقات والمستخدمين، وكثيراً ما يسترجع بيانات المؤسسة لتستند إليها كل إجابة.' } },
          { icon: 'folder', label: { en: 'Archive and retain', ar: 'الأرشفة والاحتفاظ' }, tag: { en: 'Keep what matters', ar: 'حفظ ما يهم' }, tone: 'plain',
            text: { en: 'Datasets, model versions and results are kept for reuse, audit and retraining, under the organisation’s retention policies.', ar: 'تُحفظ مجموعات البيانات وإصدارات النماذج والنتائج لإعادة الاستخدام والتدقيق وإعادة التدريب، وفق سياسات الاحتفاظ لدى المؤسسة.' } }
        ],
        caption: { en: 'The cycle repeats: new results and feedback become data for the next round.', ar: 'تتكرر الدورة: تصبح النتائج الجديدة والملاحظات بيانات للجولة التالية.' } },
      points: [
        { en: 'The AI data lifecycle runs from ingest and preparation through training and inference to retention.', ar: 'تمتد دورة حياة بيانات الذكاء الاصطناعي من الاستيعاب والتجهيز، مروراً بالتدريب والاستدلال، وصولاً إلى الاحتفاظ.' },
        { en: 'Each stage has a different data pattern: large sequential reads, many small reads, or heavy writes.', ar: 'لكل مرحلة نمط مختلف في التعامل مع البيانات: قراءات متتابعة كبيرة، أو قراءات صغيرة كثيرة، أو كتابة مكثفة.' },
        { en: 'Data keeps flowing back, so the same data often serves several stages at once.', ar: 'تعود البيانات باستمرار إلى بداية الدورة، لذا كثيراً ما تخدم البيانات نفسها عدة مراحل في الوقت ذاته.' }
      ],
      src: ['ep-ai-storage'] },

    /* 2. preparation tasks and what AI-ready storage needs */
    { id: 'ai-ready-data', icon: 'layers', minutes: 2,
      title: { en: 'Data Preparation and AI-Ready Infrastructure', ar: 'تجهيز البيانات والبنية الجاهزة للذكاء الاصطناعي' },
      lead: { en: 'Models are only as useful as the data they learn from. Preparing that data, and storing it where GPUs can reach it, shapes every AI project.', ar: 'لا تتجاوز فائدة النموذج جودة البيانات التي يتعلم منها. ويحدد تجهيز هذه البيانات وتخزينها في متناول وحدات GPU مصير أي مشروع للذكاء الاصطناعي.' },
      visual: { type: 'cards',
        items: [
          { icon: 'search', label: { en: 'Cleanse and label', ar: 'التنقية والوسم' }, tag: { en: 'Preparation', ar: 'التجهيز' }, tone: 'plain',
            text: { en: 'Remove duplicates and errors, then label examples so a model learns from accurate, relevant and safe data.', ar: 'إزالة التكرار والأخطاء، ثم وسم الأمثلة ليتعلم النموذج من بيانات دقيقة وملائمة وآمنة.' } },
          { icon: 'grid', label: { en: 'Features and embeddings', ar: 'الخصائص والتضمينات' }, tag: { en: 'Preparation', ar: 'التجهيز' }, tone: 'plain',
            text: { en: 'Turn raw data into numbers a model understands. Embeddings are vectors that capture meaning, so similar content sits close together.', ar: 'تحويل البيانات الخام إلى أرقام يفهمها النموذج. والتضمينات متجهات تلتقط المعنى، فيتقارب المحتوى المتشابه.' } },
          { icon: 'analytics', label: { en: 'Parallel throughput', ar: 'إنتاجية متوازية' }, tag: { en: 'Infrastructure', ar: 'البنية' }, tone: 'plain',
            text: { en: 'Many GPUs read data at the same time. Storage must deliver data in parallel so expensive GPUs are not left waiting.', ar: 'تقرأ وحدات GPU كثيرة البيانات في الوقت نفسه، لذا يجب أن يقدّم التخزين البيانات بالتوازي كي لا تبقى وحدات GPU باهظة الكلفة في انتظارها.' } },
          { icon: 'users', label: { en: 'Many concurrent readers', ar: 'قرّاء متزامنون كثر' }, tag: { en: 'Infrastructure', ar: 'البنية' }, tone: 'plain',
            text: { en: 'Pipelines, training jobs, data scientists and inference services all reach the same data. Shared access avoids risky copies.', ar: 'تصل مسارات المعالجة ومهام التدريب وعلماء البيانات وخدمات الاستدلال جميعها إلى البيانات نفسها، والوصول المشترك يغني عن نسخ محفوفة بالمخاطر.' } },
          { icon: 'expand', label: { en: 'Scale', ar: 'التوسع' }, tag: { en: 'Infrastructure', ar: 'البنية' }, tone: 'plain',
            text: { en: 'Datasets grow from terabytes towards petabytes. Capacity and performance should grow without rebuilding the platform.', ar: 'تنمو مجموعات البيانات من التيرابايت نحو البيتابايت، وينبغي أن تنمو السعة والأداء دون إعادة بناء المنصة.' } },
          { icon: 'shield', label: { en: 'Protection and governance', ar: 'الحماية والحوكمة' }, tag: { en: 'Infrastructure', ar: 'البنية' }, tone: 'protect',
            text: { en: 'Training data and models are valuable assets. They need snapshots, encryption, access controls and clear knowledge of what data is sensitive.', ar: 'بيانات التدريب والنماذج أصول قيّمة، وتحتاج إلى لقطات وتشفير وضوابط وصول ومعرفة واضحة بالبيانات الحساسة.' } }
        ],
        caption: { en: 'Preparation makes data usable; infrastructure keeps it fast, shared, protected and governed.', ar: 'التجهيز يجعل البيانات قابلة للاستخدام، والبنية تُبقيها سريعة ومشتركة ومحمية وخاضعة للحوكمة.' } },
      points: [
        { en: 'Cleansing, labelling and creating features or embeddings turn raw data into AI-ready data.', ar: 'التنقية والوسم وإنشاء الخصائص أو التضمينات هي ما يحوّل البيانات الخام إلى بيانات جاهزة للذكاء الاصطناعي.' },
        { en: 'AI-ready storage serves many parallel readers, scales with the data and protects it.', ar: 'يخدم التخزين الجاهز للذكاء الاصطناعي قرّاء متوازين كثيرين، ويتوسع مع البيانات ويحميها.' },
        { en: 'Everpure Data Stream and Everpure Data Intelligence are designed to help prepare, classify and govern data for AI.', ar: 'صُمّم Everpure Data Stream وEverpure Data Intelligence للمساعدة في تجهيز البيانات وتصنيفها وحوكمتها للذكاء الاصطناعي.' }
      ],
      products: ['flashblade', 'data-stream', 'data-intelligence'],
      note: { en: 'Capabilities vary by model, configuration and subscription.', ar: 'تختلف القدرات حسب الطراز والتهيئة والاشتراك.' },
      src: ['ep-ai-storage', 'ep-flashblade', 'ep-data-stream', 'ep-data-intelligence'] },

    /* 3. training, inference and RAG side by side */
    { id: 'train-infer-rag', icon: 'cpu', minutes: 2,
      title: { en: 'AI Training, Inference and RAG', ar: 'التدريب والاستدلال وRAG في الذكاء الاصطناعي' },
      lead: { en: 'Three ways of working with a model, each with its own data pattern. Tap each to see what it reads, what it writes and why it matters.', ar: 'ثلاث طرق للعمل مع النموذج، ولكل منها نمطها في التعامل مع البيانات. اضغط على كل منها لترى ما تقرؤه وما تكتبه ولماذا يهم ذلك.' },
      visual: { type: 'compare',
        items: [
          { icon: 'cpu', label: { en: 'Training', ar: 'التدريب' }, tag: { en: 'Build the model', ar: 'بناء النموذج' }, tone: 'plain',
            text: { en: 'Training reads large datasets again and again to adjust a model’s parameters. It regularly writes checkpoints, so a long job can resume from its last saved state.', ar: 'يقرأ التدريب مجموعات بيانات كبيرة مرة بعد أخرى لضبط معاملات النموذج، ويكتب نقاط حفظ بانتظام ليتمكن العمل الطويل من الاستئناف من آخر حالة محفوظة.' },
            facts: [
              { en: 'Reads large datasets repeatedly', ar: 'يقرأ مجموعات بيانات كبيرة مراراً' },
              { en: 'Writes checkpoints of model state', ar: 'يكتب نقاط حفظ لحالة النموذج' },
              { en: 'Runs as long jobs on GPU clusters', ar: 'يعمل كمهام طويلة على مجموعات GPU' }
            ] },
          { icon: 'chat', label: { en: 'Inference', ar: 'الاستدلال' }, tag: { en: 'Use the model', ar: 'استخدام النموذج' }, tone: 'plain',
            text: { en: 'Inference serves a trained model to applications. It loads the model, then answers a steady stream of requests where response time matters.', ar: 'يقدّم الاستدلال النموذج المدرَّب للتطبيقات، فيحمّل النموذج ثم يجيب عن سيل متواصل من الطلبات حيث يهم زمن الاستجابة.' },
            facts: [
              { en: 'Loads a trained model', ar: 'يحمّل نموذجاً مدرَّباً' },
              { en: 'Many requests, response time matters', ar: 'طلبات كثيرة وزمن الاستجابة مهم' },
              { en: 'Runs continuously in production', ar: 'يعمل باستمرار في بيئة الإنتاج' }
            ] },
          { icon: 'search', label: { en: 'RAG', ar: 'RAG' }, tag: { en: 'Ground the answer', ar: 'إسناد الإجابة' }, tone: 'plain',
            text: { en: 'Retrieval-augmented generation finds relevant enterprise content, usually through a vector database, and passes it to the model with the question. The answer is grounded in current data without retraining.', ar: 'يعثر التوليد المعزَّز بالاسترجاع على محتوى المؤسسة ذي الصلة، عادةً عبر قاعدة بيانات متجهات، ويمرّره إلى النموذج مع السؤال، فتستند الإجابة إلى بيانات حديثة دون إعادة تدريب.' },
            facts: [
              { en: 'Retrieves enterprise data per question', ar: 'يسترجع بيانات المؤسسة لكل سؤال' },
              { en: 'Searches a vector database by meaning', ar: 'يبحث في قاعدة بيانات متجهات حسب المعنى' },
              { en: 'Grounds answers without retraining', ar: 'يُسند الإجابات دون إعادة تدريب' }
            ] }
        ],
        caption: { en: 'One organisation often runs all three on the same data.', ar: 'كثيراً ما تشغّل المؤسسة الواحدة الأنماط الثلاثة على البيانات نفسها.' } },
      points: [
        { en: 'Training builds a model by reading large datasets many times and saving checkpoints.', ar: 'يبني التدريب النموذج بقراءة مجموعات بيانات كبيرة مرات عديدة وحفظ نقاط التقدّم.' },
        { en: 'Inference puts a trained model to work, answering requests from applications and users.', ar: 'يضع الاستدلال النموذج المدرَّب موضع العمل، فيجيب عن طلبات التطبيقات والمستخدمين.' },
        { en: 'RAG retrieves enterprise data at question time, so answers reflect current, approved information.', ar: 'يسترجع RAG بيانات المؤسسة لحظة طرح السؤال، فتعكس الإجابات معلومات حديثة ومعتمدة.' }
      ],
      src: ['ep-rag', 'ep-ai-storage'] },

    /* 4. what Everpure provides and what partners provide */
    { id: 'everpure-ai-role', icon: 'hub', minutes: 2,
      title: { en: 'Everpure’s Role in Enterprise AI', ar: 'دور Everpure في الذكاء الاصطناعي المؤسسي' },
      lead: { en: 'Enterprise AI is built by several parties. Everpure provides the data infrastructure; the organisation and its partners bring compute, models and applications.', ar: 'يشترك أكثر من طرف في بناء الذكاء الاصطناعي المؤسسي: توفر Everpure بنية البيانات، بينما تقدّم المؤسسة وشركاؤها الحوسبة والنماذج والتطبيقات.' },
      visual: { type: 'split',
        left: { en: 'Everpure data infrastructure', ar: 'بنية Everpure للبيانات' },
        right: { en: 'Organisation and partners', ar: 'المؤسسة وشركاؤها' },
        items: [
          { icon: 'stack', label: { en: 'FlashBlade', ar: 'FlashBlade' }, tag: { en: 'File and object', ar: 'الملفات والكائنات' }, tone: 'everpure',
            text: { en: 'Scale-out file and object storage with native NFS, SMB and S3, for datasets, checkpoints and models. Everpure publishes reference architectures with NVIDIA, and FlashBlade//EXA targets very large AI and HPC.', ar: 'تخزين ملفات وكائنات قابل للتوسع أفقياً يدعم NFS وSMB وS3، لمجموعات البيانات ونقاط الحفظ والنماذج. وتنشر Everpure بنى مرجعية مع NVIDIA، فيما يستهدف FlashBlade//EXA بيئات الذكاء الاصطناعي والحوسبة عالية الأداء الكبيرة جداً.' } },
          { icon: 'disk', label: { en: 'FlashArray', ar: 'FlashArray' }, tag: { en: 'Block, file, object', ar: 'الكتل والملفات والكائنات' }, tone: 'everpure',
            text: { en: 'Unified block, file and object storage for critical applications and databases, which in an AI design can include the database behind a RAG service.', ar: 'تخزين موحّد للكتل والملفات والكائنات للتطبيقات وقواعد البيانات الحيوية، وقد يشمل في تصميم للذكاء الاصطناعي قاعدة البيانات التي تعتمد عليها خدمة RAG.' } },
          { icon: 'container', label: { en: 'Portworx', ar: 'Portworx' }, tag: { en: 'Kubernetes data', ar: 'بيانات Kubernetes' }, tone: 'portworx',
            text: { en: 'Kubernetes data management for AI pipelines that run in containers: persistent storage, data mobility and app-aware protection across clouds and data centres.', ar: 'إدارة بيانات Kubernetes لمسارات الذكاء الاصطناعي العاملة في حاويات: تخزين دائم وتنقّل للبيانات وحماية تراعي التطبيقات عبر السحابات ومراكز البيانات.' } },
          { icon: 'cpu', label: { en: 'GPUs and AI platforms', ar: 'وحدات GPU ومنصات الذكاء الاصطناعي' }, tag: { en: 'Compute', ar: 'الحوسبة' }, tone: 'third',
            text: { en: 'GPU servers, networking and AI software platforms, chosen by the organisation and supplied by partners such as NVIDIA.', ar: 'خوادم GPU والشبكات ومنصات برمجيات الذكاء الاصطناعي، تختارها المؤسسة ويوفرها شركاء مثل NVIDIA.' } },
          { icon: 'spark', label: { en: 'AI models', ar: 'نماذج الذكاء الاصطناعي' }, tag: { en: 'Models and frameworks', ar: 'النماذج والأطر' }, tone: 'third',
            text: { en: 'The models and frameworks the organisation trains, fine-tunes or licenses. Their behaviour and accuracy are the organisation’s responsibility.', ar: 'النماذج والأطر التي تدرّبها المؤسسة أو تضبطها أو ترخّصها، وتبقى طريقة عملها ودقتها من مسؤولية المؤسسة.' } },
          { icon: 'code', label: { en: 'Vector databases and apps', ar: 'قواعد المتجهات والتطبيقات' }, tag: { en: 'Software', ar: 'البرمجيات' }, tone: 'third',
            text: { en: 'Vector database software, RAG services and business applications, built or bought by the organisation. They store their data on the infrastructure below.', ar: 'برمجيات قواعد بيانات المتجهات وخدمات RAG وتطبيقات الأعمال، تبنيها المؤسسة أو تشتريها، وتحفظ بياناتها على البنية التحتية.' } }
        ],
        caption: { en: 'Everpure supplies the data layer. Decisions, models and applications stay with the organisation.', ar: 'توفر Everpure طبقة البيانات، وتبقى القرارات والنماذج والتطبيقات لدى المؤسسة.' } },
      points: [
        { en: 'FlashBlade, FlashArray and Portworx store, serve and protect the data that AI pipelines use.', ar: 'تتولى FlashBlade وFlashArray وPortworx تخزين البيانات التي تستخدمها مسارات الذكاء الاصطناعي وتقديمها وحمايتها.' },
        { en: 'AIRI is a reference architecture by Everpure and NVIDIA that combines Everpure storage with NVIDIA compute.', ar: 'AIRI بنية مرجعية من Everpure وNVIDIA تجمع تخزين Everpure مع حوسبة NVIDIA.' },
        { en: 'GPUs, AI platforms, models, vector database software and applications come from the organisation and its partners.', ar: 'تأتي وحدات GPU ومنصات الذكاء الاصطناعي والنماذج وبرمجيات قواعد المتجهات والتطبيقات من المؤسسة وشركائها.' }
      ],
      products: ['flashblade', 'flashblade-exa', 'flasharray', 'airi', 'portworx', 'data-stream', 'data-intelligence'],
      note: { en: 'Capabilities vary by model, configuration and subscription. Designs are sized for each organisation.', ar: 'تختلف القدرات حسب الطراز والتهيئة والاشتراك، ويُحجَّم كل تصميم وفق احتياجات المؤسسة.' },
      src: ['ep-ai', 'ep-nvidia', 'ep-flashblade', 'ep-flasharray', 'ep-airi', 'px-ai'] }
  ];

  /* ------------------------------------------------------------------ the flagship scenario
     Three bands: data sources and AI platforms on top (not Everpure), the Everpure data layer in the
     middle, AI services, applications and users at the bottom (not Everpure). Data flows down into
     the Everpure layer, out to training, then to inference, RAG retrieval and the application.
     Coordinates in a 1000 × 560 box, mirrored in Arabic. */
  const scenario = {
    kind: 'illustrative',
    title: { en: 'From raw data to an AI-powered application', ar: 'من البيانات الخام إلى تطبيق مدعوم بالذكاء الاصطناعي' },
    intro: { en: 'Follow enterprise data as it is prepared, stored, used to train a model and retrieved to ground answers in a business application. Watch where Everpure sits and where partners take over.', ar: 'تابع بيانات المؤسسة وهي تُجهَّز وتُخزَّن وتُستخدم لتدريب نموذج، ثم تُسترجع لإسناد الإجابات في تطبيق أعمال. لاحظ موقع Everpure وأين يتولى الشركاء الدور.' },
    zones: [
      { label: { en: 'Data sources and AI platforms (not Everpure)', ar: 'مصادر البيانات ومنصات الذكاء الاصطناعي (ليست من Everpure)' }, tone: 'plain', x: 30, y: 12, w: 940, h: 158 },
      { label: { en: 'Everpure data infrastructure', ar: 'بنية Everpure للبيانات' }, tone: 'data', x: 150, y: 188, w: 700, h: 164 },
      { label: { en: 'AI services and applications (not Everpure)', ar: 'خدمات الذكاء الاصطناعي والتطبيقات (ليست من Everpure)' }, tone: 'plain', x: 30, y: 370, w: 940, h: 162 }
    ],
    nodes: [
      { id: 'sources', kind: 'source', icon: 'data', x: 180, y: 110,
        name: { en: 'Data sources', ar: 'مصادر البيانات' }, sub: { en: 'Documents, logs, systems', ar: 'مستندات وسجلات وأنظمة' },
        role: { en: 'The organisation’s own data: documents, images, logs and records from business systems.', ar: 'بيانات المؤسسة نفسها: مستندات وصور وسجلات وبيانات من أنظمة الأعمال.' },
        holds: { en: 'Raw structured and unstructured data', ar: 'بيانات خام مهيكلة وغير مهيكلة' } },
      { id: 'prep', kind: 'compute', icon: 'layers', x: 500, y: 110,
        name: { en: 'Data preparation', ar: 'تجهيز البيانات' }, sub: { en: 'Pipeline tools', ar: 'أدوات مسار المعالجة' },
        role: { en: 'Pipeline software chosen by the organisation cleanses and labels data and creates features and embeddings.', ar: 'برمجيات مسار معالجة تختارها المؤسسة تنقّي البيانات وتسمها وتنشئ الخصائص والتضمينات.' } },
      { id: 'train', kind: 'compute', icon: 'cpu', x: 820, y: 110,
        name: { en: 'GPU training', ar: 'التدريب على GPU' }, sub: { en: 'AI platform', ar: 'منصة ذكاء اصطناعي' },
        role: { en: 'GPU servers and an AI platform from the organisation’s partners train or fine-tune the model.', ar: 'خوادم GPU ومنصة ذكاء اصطناعي من شركاء المؤسسة تتولى تدريب النموذج أو ضبطه.' } },
      { id: 'fa', kind: 'everpure', icon: 'disk', x: 330, y: 290, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Vector database storage', ar: 'تخزين قاعدة المتجهات' },
        role: { en: 'Stores the data of the organisation’s vector database and other application data. The database software is the organisation’s choice.', ar: 'يخزّن بيانات قاعدة بيانات المتجهات لدى المؤسسة وبيانات التطبيقات الأخرى، أما برمجيات قاعدة البيانات فتختارها المؤسسة.' },
        holds: { en: 'Embeddings and application data', ar: 'التضمينات وبيانات التطبيقات' } },
      { id: 'fb', kind: 'everpure', icon: 'stack', x: 670, y: 290, products: ['flashblade'],
        name: { en: 'FlashBlade', ar: 'FlashBlade' }, sub: { en: 'Shared AI data', ar: 'بيانات ذكاء اصطناعي مشتركة' },
        role: { en: 'Scale-out file and object storage that serves prepared datasets to many readers in parallel and keeps checkpoints and model versions.', ar: 'تخزين ملفات وكائنات قابل للتوسع أفقياً يقدّم مجموعات البيانات المجهّزة لقرّاء كثيرين بالتوازي، ويحفظ نقاط الحفظ وإصدارات النماذج.' },
        holds: { en: 'Datasets, checkpoints, model versions', ar: 'مجموعات البيانات ونقاط الحفظ وإصدارات النماذج' } },
      { id: 'users', kind: 'human', icon: 'users', x: 180, y: 460,
        name: { en: 'Users', ar: 'المستخدمون' }, sub: { en: 'Employees and teams', ar: 'الموظفون والفرق' },
        role: { en: 'People who ask questions and act on the answers, using their own judgement.', ar: 'أشخاص يطرحون الأسئلة ويتصرفون بناءً على الإجابات وفق تقديرهم.' } },
      { id: 'app', kind: 'app', icon: 'briefcase', x: 500, y: 460,
        name: { en: 'Business application', ar: 'تطبيق الأعمال' }, sub: { en: 'Assistant or workflow', ar: 'مساعد أو سير عمل' },
        role: { en: 'The organisation’s application, such as an assistant or a workflow tool, that calls the AI service.', ar: 'تطبيق المؤسسة، كمساعد ذكي أو أداة سير عمل، يستدعي خدمة الذكاء الاصطناعي.' } },
      { id: 'infer', kind: 'compute', icon: 'chat', x: 820, y: 460,
        name: { en: 'Inference and RAG', ar: 'الاستدلال وRAG' }, sub: { en: 'Model serving', ar: 'تشغيل النموذج' },
        role: { en: 'The organisation’s inference service runs the trained model and retrieves relevant data to ground each answer.', ar: 'خدمة الاستدلال لدى المؤسسة تشغّل النموذج المدرَّب وتسترجع البيانات ذات الصلة لإسناد كل إجابة.' } }
    ],
    edges: [
      { id: 'e1', from: 'sources', to: 'prep', label: { en: 'Raw data', ar: 'بيانات خام' } },
      { id: 'e2', from: 'prep', to: 'fb', label: { en: 'Prepared datasets', ar: 'بيانات مجهّزة' } },
      { id: 'e3', from: 'prep', to: 'fa', label: { en: 'Embeddings', ar: 'التضمينات' } },
      { id: 'e4', from: 'fb', to: 'train', label: { en: 'Data and checkpoints', ar: 'بيانات ونقاط حفظ' } },
      { id: 'e5', from: 'fb', to: 'infer', label: { en: 'Trained model', ar: 'النموذج المدرَّب' } },
      { id: 'e6', from: 'fa', to: 'infer', label: { en: 'RAG retrieval', ar: 'استرجاع RAG' } },
      { id: 'e7', from: 'infer', to: 'app', label: { en: 'Grounded answers', ar: 'إجابات مُسندة' } },
      { id: 'e8', from: 'app', to: 'users', label: { en: 'Results', ar: 'النتائج' } }
    ],
    steps: [
      { title: { en: 'Ingest raw data', ar: 'استيعاب البيانات الخام' },
        text: { en: 'Documents, logs and records flow from the organisation’s systems into its data preparation pipeline.', ar: 'تتدفق المستندات والسجلات والبيانات من أنظمة المؤسسة إلى مسار تجهيز البيانات لديها.' },
        nodes: ['sources', 'prep'], edges: ['e1'] },
      { title: { en: 'Prepare and store', ar: 'التجهيز والتخزين' },
        text: { en: 'Cleansed, labelled datasets land on FlashBlade. Embeddings go to the vector database, whose data sits on FlashArray.', ar: 'تستقر مجموعات البيانات المنقّاة والموسومة على FlashBlade، وتذهب التضمينات إلى قاعدة بيانات المتجهات المخزّنة على FlashArray.' },
        nodes: ['prep', 'fb', 'fa'], edges: ['e2', 'e3'] },
      { title: { en: 'Train the model', ar: 'تدريب النموذج' },
        text: { en: 'GPU servers read the datasets from FlashBlade in parallel, many times over, and write checkpoints back as training progresses.', ar: 'تقرأ خوادم GPU مجموعات البيانات من FlashBlade بالتوازي مرات عديدة، وتكتب نقاط الحفظ إليه مع تقدّم التدريب.' },
        nodes: ['fb', 'train'], edges: ['e4'] },
      { title: { en: 'Deploy for inference', ar: 'النشر للاستدلال' },
        text: { en: 'The approved model version is loaded from FlashBlade into the inference service.', ar: 'يُحمَّل إصدار النموذج المعتمد من FlashBlade إلى خدمة الاستدلال.' },
        nodes: ['fb', 'infer'], edges: ['e5'] },
      { title: { en: 'Retrieve with RAG', ar: 'الاسترجاع عبر RAG' },
        text: { en: 'For each question, the service searches the vector database for relevant enterprise content and adds it to the model’s prompt.', ar: 'مع كل سؤال، تبحث الخدمة في قاعدة بيانات المتجهات عن محتوى المؤسسة ذي الصلة وتضيفه إلى مُدخلات النموذج.' },
        nodes: ['infer', 'fa'], edges: ['e6'] },
      { title: { en: 'Answer in the application', ar: 'الإجابة داخل التطبيق' },
        text: { en: 'The business application receives grounded answers and presents them to users, who decide what to do with them.', ar: 'يتلقى تطبيق الأعمال الإجابات المُسندة ويعرضها على المستخدمين، وهم من يقررون كيفية الاستفادة منها.' },
        nodes: ['infer', 'app', 'users'], edges: ['e7', 'e8'] },
      { title: { en: 'Feed the next cycle', ar: 'تغذية الدورة التالية' },
        text: { en: 'Feedback and new records, governed by the organisation’s policies, become data for the next round of preparation and training.', ar: 'تصبح الملاحظات والسجلات الجديدة، وفق سياسات المؤسسة، بيانات للجولة التالية من التجهيز والتدريب.' },
        nodes: ['app', 'sources', 'prep'], edges: [] }
    ],
    limitations: { en: 'An illustrative flow for learning. AI models, GPUs, frameworks, vector database software and applications are chosen and run by the organisation and its partners. Performance depends on design and sizing, and this scenario makes no claim about model accuracy. Security, networking and data protection are not shown in detail.', ar: 'مسار توضيحي لأغراض التعلّم. تختار المؤسسة وشركاؤها نماذج الذكاء الاصطناعي ووحدات GPU والأطر وبرمجيات قواعد المتجهات والتطبيقات ويشغّلونها. ويعتمد الأداء على التصميم والتحجيم، ولا يقدّم هذا السيناريو أي ادعاء بشأن دقة النماذج. كما لا يعرض الأمن والشبكات وحماية البيانات بالتفصيل.' }
  };

  /* ------------------------------------------------------------------ knowledge check */
  const quiz = [
    { q: { en: 'In a RAG service, where does the model get the enterprise information used to ground its answer?', ar: 'في خدمة RAG، من أين يحصل النموذج على معلومات المؤسسة التي تستند إليها إجابته؟' },
      options: [
        { en: 'It memorised it during its original training', ar: 'حفظها أثناء تدريبه الأصلي' },
        { en: 'It retrieves it at question time, often from a vector database', ar: 'يسترجعها لحظة طرح السؤال، غالباً من قاعدة بيانات متجهات' },
        { en: 'The storage system writes the answer', ar: 'يكتب نظام التخزين الإجابة' },
        { en: 'It is typed in by the user each time', ar: 'يكتبها المستخدم في كل مرة' }
      ], answer: 1,
      explain: { en: 'RAG retrieves relevant content when the question is asked and passes it to the model, so answers reflect current data without retraining.', ar: 'يسترجع RAG المحتوى ذا الصلة عند طرح السؤال ويمرّره إلى النموذج، فتعكس الإجابات بيانات حديثة دون إعادة تدريب.' } },
    { q: { en: 'Why does AI training place heavy demands on storage?', ar: 'لماذا يفرض تدريب الذكاء الاصطناعي متطلبات كبيرة على التخزين؟' },
      options: [
        { en: 'It only reads a small file once', ar: 'لأنه يقرأ ملفاً صغيراً مرة واحدة فقط' },
        { en: 'It stores the users’ chat history', ar: 'لأنه يخزّن سجل محادثات المستخدمين' },
        { en: 'Many GPUs read large datasets repeatedly, and checkpoints are written', ar: 'لأن وحدات GPU كثيرة تقرأ مجموعات بيانات كبيرة مراراً وتُكتب نقاط الحفظ' }
      ], answer: 2,
      explain: { en: 'Training reads the same large datasets many times in parallel and saves checkpoints, so storage must keep GPUs supplied without stalling them.', ar: 'يقرأ التدريب مجموعات البيانات الكبيرة نفسها مرات عديدة بالتوازي ويحفظ نقاط التقدّم، لذا يجب أن يُبقي التخزين وحدات GPU مزوّدة بالبيانات دون تعطيلها.' } },
    { q: { en: 'In an enterprise AI design, which part does Everpure provide?', ar: 'في تصميم للذكاء الاصطناعي المؤسسي، أي جزء توفره Everpure؟' },
      options: [
        { en: 'Data infrastructure such as FlashBlade, FlashArray and Portworx', ar: 'بنية البيانات مثل FlashBlade وFlashArray وPortworx' },
        { en: 'The AI models and their answers', ar: 'نماذج الذكاء الاصطناعي وإجاباتها' },
        { en: 'The business applications', ar: 'تطبيقات الأعمال' },
        { en: 'The decisions made with AI results', ar: 'القرارات المتخذة بناءً على نتائج الذكاء الاصطناعي' }
      ], answer: 0,
      explain: { en: 'Everpure provides the data layer that stores, serves and protects AI data. Models, GPUs, applications and decisions belong to the organisation and its partners.', ar: 'توفر Everpure طبقة البيانات التي تخزّن بيانات الذكاء الاصطناعي وتقدّمها وتحميها، أما النماذج ووحدات GPU والتطبيقات والقرارات فتعود إلى المؤسسة وشركائها.' } }
  ];

  const resources = ['ep-ai', 'ep-flashblade', 'ep-nvidia', 'px-ai', 'ep-rag', 'ep-ai-storage'];

  return { id: 'ai-data-intelligence', reviewed: '2026-12-03', intro, objectives, modules, scenario, quiz, resources, sources: SOURCES };
});
