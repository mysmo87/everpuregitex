'use strict';
/* =====================================================================
   LANGUAGES: English (default) and Arabic. Framework reused from the GDRFA project.
   tr('English text', { name: value }) returns the text in the current language, filling {name} placeholders.
   The English text is the key: a string without an Arabic entry is shown in English, never blank.
   Arabic is a meaning-based adaptation, not a literal translation. It is PROVISIONAL and is reviewed
   with the final Everpure messaging. The brand name stays in Latin script.
   test/i18n.test.js checks that every interface string has an Arabic entry.
   ===================================================================== */
(function () {
  const AR = {
    // navigation and shell
    "Home": "الرئيسية",
    "Industries": "القطاعات",
    "Learning Paths": "مسارات التعلّم",
    "AI Copilot": "المساعد الذكي",
    "Main navigation": "التنقّل الرئيسي",
    "Quick navigation": "التنقّل السريع",
    "Reset experience": "إعادة ضبط التجربة",
    "Switch to Arabic": "التبديل إلى العربية",
    "Switch to English": "التبديل إلى الإنجليزية",
    "Placeholder": "محتوى مؤقت",
    "Close": "إغلاق",
    "Cancel": "إلغاء",
    "Reset": "إعادة الضبط",

    // news bar
    "Latest news": "آخر الأخبار",
    "Live feed · updated {t}": "بث مباشر · آخر تحديث {t}",
    "Cached headlines": "عناوين محفوظة",
    "last update {t}": "آخر تحديث {t}",
    "Loading the latest headlines…": "جارٍ تحميل آخر العناوين…",
    "Headlines will appear here when the kiosk is online.": "تظهر العناوين هنا عند اتصال الجهاز بالإنترنت.",

    // home (Concept D)
    "Powering the data behind every industry.": "نُمكّن البيانات التي تقود كل قطاع.",
    "See how Everpure supports the workloads every industry depends on.": "اكتشف كيف تدعم Everpure الأعمال الحيوية التي يعتمد عليها كل قطاع.",
    "Main sections": "الأقسام الرئيسية",
    "Explore Industries": "استكشف القطاعات",
    "Challenges and mission-critical workloads, by sector.": "التحديات والأعمال الحيوية لكل قطاع.",
    "Explore Learning Paths": "استكشف مسارات التعلّم",
    "From enterprise storage to business continuity.": "من تخزين المؤسسات إلى استمرارية الأعمال.",
    "Ask AI Copilot": "اسأل المساعد الذكي",
    "Answers on technologies and architectures.": "إجابات حول التقنيات والبنى المعمارية.",

    // industries
    "Explore": "استكشف",
    "Context": "السياق",
    "Clear context": "مسح السياق",
    "How does Everpure support “{u}”?": "كيف تدعم Everpure «{u}»؟",
    "How does Everpure support {i}?": "كيف تدعم Everpure قطاع {i}؟",
    "You are exploring “{u}” in {i}.": "أنت تستكشف «{u}» في قطاع {i}.",
    "You are exploring {i}.": "أنت تستكشف قطاع {i}.",
    "Once my Everpure knowledge base is connected, I will answer with this as context: the challenges, the architecture and the relevant Everpure technologies.": "عند ربط قاعدة معرفة Everpure، سأجيب انطلاقاً من هذا السياق: التحديات والبنية وتقنيات Everpure ذات الصلة.",
    "Until then, the industry page has the details, with their sources.": "إلى ذلك الحين، تجد التفاصيل في صفحة القطاع مع مصادرها.",
    "Back to the industry page": "العودة إلى صفحة القطاع",

    // learning paths
    "Learn": "تعلّم",
    "Structured paths through the technologies behind modern data infrastructure.": "مسارات منظّمة عبر التقنيات التي تقوم عليها البنية التحتية الحديثة للبيانات.",
    "Enterprise Storage": "تخزين المؤسسات",
    "AI Infrastructure": "بنية الذكاء الاصطناعي التحتية",
    "Cloud-Native Technologies": "التقنيات السحابية الأصلية",
    "Kubernetes": "Kubernetes",
    "Data Protection": "حماية البيانات",
    "Disaster Recovery": "التعافي من الكوارث",
    "Business Continuity": "استمرارية الأعمال",
    "Learning materials are being prepared.": "مواد التعلّم قيد الإعداد.",
    "Coming in the learning paths phase": "يُضاف في مرحلة مسارات التعلّم",
    "Learning modules and levels": "وحدات التعلّم ومستوياته",
    "Key concepts and architectures": "المفاهيم الأساسية والبنى المعمارية",
    "Links to industry use cases": "الربط بحالات الاستخدام في القطاعات",

    // AI Copilot interface
    "Try asking": "جرّب أن تسأل",
    "How this assistant works": "كيف يعمل هذا المساعد",
    "The AI Copilot is in setup. It can guide you around this experience; its Everpure knowledge base is connected in a later phase. No conversation is stored.": "المساعد الذكي قيد الإعداد. يمكنه إرشادك داخل هذه التجربة، وتُربط قاعدة معارف Everpure به في مرحلة لاحقة. لا تُحفظ أي محادثة.",
    "In setup · guides you around this experience": "قيد الإعداد · يرشدك داخل هذه التجربة",
    "Start a new conversation": "بدء محادثة جديدة",
    "New conversation": "محادثة جديدة",
    "Conversation": "المحادثة",
    "Suggested questions": "أسئلة مقترحة",
    "Voice input (not enabled yet)": "الإدخال الصوتي (غير مفعّل بعد)",
    "Voice input is not enabled yet": "الإدخال الصوتي غير مفعّل بعد",
    "Ask a question": "اطرح سؤالاً",
    "Ask about technologies, architectures, industries…": "اسأل عن التقنيات والبنى المعمارية والقطاعات…",
    "Send question": "إرسال السؤال",
    "Conversations are not stored": "لا تُحفظ المحادثات",
    "One moment, the assistant is still answering.": "لحظة من فضلك، المساعد ما زال يجيب.",
    "The assistant is typing": "المساعد يكتب",
    "Voice input is not enabled yet. Please type your question or tap a suggestion.": "الإدخال الصوتي غير مفعّل بعد. اكتب سؤالك أو اختر أحد الاقتراحات.",
    "What can you help me with?": "بماذا يمكنك مساعدتي؟",
    "Show me the industries": "اعرض لي القطاعات",
    "Show me the learning paths": "اعرض لي مسارات التعلّم",

    // AI Copilot replies (copilot.js)
    "Hello, I’m the AI Copilot for the Everpure Industry Navigator.": "مرحباً، أنا المساعد الذكي في Everpure Industry Navigator.",
    "I will answer questions about Everpure technologies, products, architectures and industry applications. My knowledge base is still being prepared, so for now I can guide you around this experience.": "سأجيب عن أسئلتك حول تقنيات Everpure ومنتجاتها وبنيتها المعمارية وتطبيقاتها في القطاعات. قاعدة معارفي ما زالت قيد الإعداد، لذا يمكنني حالياً إرشادك داخل هذه التجربة.",
    "Hello! How can I help you explore the Everpure Industry Navigator?": "أهلاً بك! كيف يمكنني مساعدتك في استكشاف Everpure Industry Navigator؟",
    "You’re welcome. Is there anything else I can help you find?": "على الرحب والسعة. هل هناك ما يمكنني مساعدتك في الوصول إليه؟",
    "Here is what I can do today:": "هذا ما يمكنني تقديمه حالياً:",
    "Take you to Explore Industries": "اصطحابك إلى استكشاف القطاعات",
    "Take you to Explore Learning Paths": "اصطحابك إلى استكشاف مسارات التعلّم",
    "Answer detailed questions once my Everpure knowledge base is connected": "الإجابة عن الأسئلة التفصيلية بعد ربط قاعدة معارف Everpure",
    "Explore Industries shows how Everpure technologies can support different industries, their business challenges and their mission-critical workloads.": "يعرض قسم استكشاف القطاعات كيف يمكن لتقنيات Everpure دعم مختلف القطاعات في مواجهة تحدياتها وتشغيل أعمالها الحيوية.",
    "The learning paths will cover:": "ستغطي مسارات التعلّم:",
    "Four short, interactive learning paths:": "أربعة مسارات تعلّم تفاعلية قصيرة:",
    "Modern Data Infrastructure": "البنية التحتية الحديثة للبيانات",
    "AI & Data Intelligence": "الذكاء الاصطناعي وذكاء البيانات",
    "Cloud-Native & Kubernetes": "التطبيقات السحابية الأصلية وKubernetes",
    "Cyber Resilience & Data Protection": "المرونة السيبرانية وحماية البيانات",
    "Tell me more about “{m}”": "أخبرني المزيد عن «{m}»",
    "Tell me more about {p}": "أخبرني المزيد عن {p}",
    "You are exploring “{m}” in the {p} learning path.": "أنت تستكشف «{m}» ضمن مسار {p}.",
    "You are exploring the {p} learning path.": "أنت تستكشف مسار {p}.",
    "Once my Everpure knowledge base is connected, I will answer with this module as context, and point you to the official documentation.": "عند ربط قاعدة معارف Everpure، سأجيب مستنداً إلى هذه الوحدة، وأرشدك إلى الوثائق الرسمية.",
    "Until then, the learning path has the explanations, the scenario and the official resources.": "حتى ذلك الحين، يتضمن المسار الشروحات والسيناريو والمصادر الرسمية.",
    "Back to the learning path": "العودة إلى مسار التعلّم",
    "I can’t answer that yet: my Everpure knowledge base has not been connected. Once it is, I will answer questions about technologies, products, architectures and industry applications.": "لا يمكنني الإجابة عن ذلك بعد، فقاعدة معارف Everpure لم تُربط حتى الآن. بعد ربطها سأجيب عن أسئلتك حول التقنيات والمنتجات والبنى المعمارية وتطبيقات القطاعات.",
    "Placeholder assistant: answers are limited until the AI Copilot is configured.": "مساعد مؤقت: الإجابات محدودة إلى حين إعداد المساعد الذكي.",

    // reset and inactivity
    "Reset the experience?": "إعادة ضبط التجربة؟",
    "This clears the conversation and returns to the start screen.": "سيؤدي ذلك إلى مسح المحادثة والعودة إلى شاشة البداية.",
    "Experience reset. Ready for the next visitor.": "تمت إعادة ضبط التجربة، وهي جاهزة للزائر التالي.",
    "Session cleared after inactivity.": "تم مسح الجلسة بعد فترة من عدم النشاط.",
    "Are you still there?": "هل ما زلت هنا؟",
    "For privacy, this experience will clear your session and return to the start screen.": "حفاظاً على خصوصيتك، ستُمسح جلستك وتعود التجربة إلى شاشة البداية.",
    // AI Copilot (Phase 5)
    "Start here": "ابدأ من هنا",
    "Sources": "المصادر",
    "Scan to open the source on your phone": "امسح الرمز لفتح المصدر على هاتفك",
    "Technical detail": "التفاصيل التقنية",
    "AI-generated from Everpure Industry Navigator content. Please confirm important details with the Everpure team.": "إجابة مولَّدة بالذكاء الاصطناعي من محتوى Everpure Industry Navigator. يُرجى التأكد من التفاصيل المهمة مع فريق Everpure.",
    "Offline guide": "دليل دون اتصال",
    "These pages of the experience match your question.": "هذه صفحات من التجربة تتعلق بسؤالك.",
    "Please explore the industries or the learning paths, or ask the Everpure team at the stand.": "يمكنك استكشاف القطاعات أو مسارات التعلّم، أو التحدث إلى فريق Everpure في الجناح.",
    "Offline guide: AI answers are not available right now. I can still point you to the right pages of this experience.": "دليل دون اتصال: إجابات الذكاء الاصطناعي غير متاحة حالياً، لكن يمكنني إرشادك إلى الصفحات المناسبة في هذه التجربة.",
    "Hello, I’m the Everpure AI Copilot, your advisor on data infrastructure, Everpure technologies and their use across industries.": "مرحباً، أنا المساعد الذكي من Everpure، مستشارك في البنية التحتية للبيانات وتقنيات Everpure وتطبيقاتها في مختلف القطاعات.",
    "Choose a starting point below, or ask me a question. I can also open the right page of this experience for you.": "اختر نقطة بداية أدناه أو اطرح سؤالك، ويمكنني أيضاً أن أفتح لك الصفحة المناسبة في هذه التجربة.",
    "Explore Industries shows eight industries, their challenges, proposed use cases, interactive architectures and published customer stories.": "يعرض قسم استكشاف القطاعات ثمانية قطاعات بتحدياتها وحالات الاستخدام المقترحة والبنى التفاعلية وقصص العملاء المنشورة.",
    "The four learning paths explain the technologies step by step, with interactive scenarios and official resources.": "تشرح مسارات التعلّم الأربعة التقنيات خطوة بخطوة، مع سيناريوهات تفاعلية ومصادر رسمية.",
    "Explore Industry": "استكشف القطاع",
    "View Use Case": "اعرض حالة الاستخدام",
    "Explore Interactive Architecture": "استكشف البنية التفاعلية",
    "View Customer Success Story": "اعرض قصة نجاح العميل",
    "Open Learning Path": "افتح مسار التعلّم",
    "Open Learning Module": "افتح وحدة التعلّم",
    "Explore Learning Scenario": "استكشف سيناريو التعلّم",
    "Proposed use case": "حالة استخدام مقترحة",
    "Documented customer story": "قصة عميل موثّقة",
    "Illustrative scenario": "سيناريو توضيحي",
    "The AI service is busy right now. Please try again in a moment.": "خدمة الذكاء الاصطناعي مشغولة حالياً. يُرجى المحاولة بعد قليل.",
    "The answer took too long. Please try again.": "استغرقت الإجابة وقتاً أطول من المعتاد. يُرجى المحاولة مرة أخرى.",
    "The AI service cannot be reached right now.": "يتعذر الوصول إلى خدمة الذكاء الاصطناعي حالياً.",
    "The AI service is not available right now.": "خدمة الذكاء الاصطناعي غير متاحة حالياً.",
    "Something went wrong. Please try again.": "حدث خطأ ما. يُرجى المحاولة مرة أخرى.",
    "The answer was interrupted. Please ask again.": "انقطعت الإجابة. يُرجى طرح السؤال مجدداً.",
    "I can’t help with that here. Please ask about Everpure, data infrastructure, the industries or the learning paths.": "لا يمكنني المساعدة في ذلك هنا. يمكنك السؤال عن Everpure أو البنية التحتية للبيانات أو القطاعات أو مسارات التعلّم.",
    "Many visitors are asking at once. Please try again in a moment.": "يطرح عدد كبير من الزوار أسئلتهم في الوقت نفسه. يُرجى المحاولة بعد قليل.",
    "You have asked many questions in a short time. Please wait a moment.": "طرحت أسئلة كثيرة في وقت قصير. يُرجى الانتظار قليلاً.",
    "AI answers are not available right now. These pages of the experience match your question.": "إجابات الذكاء الاصطناعي غير متاحة حالياً. هذه صفحات من التجربة تتعلق بسؤالك.",
    "Explore My Industry": "استكشف قطاعي",
    "Discover Technologies": "اكتشف التقنيات",
    "Solve a Business Challenge": "حلّ تحدياً في أعمالي",
    "Learn Something New": "تعلّم شيئاً جديداً",
    "Grounded in the Everpure Industry Navigator content": "يستند إلى محتوى Everpure Industry Navigator",
    "Offline guide · AI answers are not available": "دليل دون اتصال · إجابات الذكاء الاصطناعي غير متاحة",
    "The AI Copilot answers from the content of this experience: the industries, use cases, architectures, customer stories and learning paths. It is AI-generated, so please confirm important details with the Everpure team. Please do not share personal or confidential information. Nothing is stored.": "يجيب المساعد الذكي من محتوى هذه التجربة: القطاعات وحالات الاستخدام والبنى وقصص العملاء ومسارات التعلّم. إجاباته مولَّدة بالذكاء الاصطناعي، لذا يُرجى التأكد من التفاصيل المهمة مع فريق Everpure. لا تشارك أي معلومات شخصية أو سرية، ولا يُحفظ أي شيء.",
    "The AI Copilot is offline. It shows the pages of this experience that match your question, without AI-generated answers. Nothing is stored.": "المساعد الذكي غير متصل حالياً. يعرض صفحات هذه التجربة المتعلقة بسؤالك، دون إجابات مولَّدة بالذكاء الاصطناعي. لا يُحفظ أي شيء.",
    "Reset now": "إعادة الضبط الآن",
    "I'm still here": "ما زلت هنا"
  };
  const I18N = {
    lang: 'en',
    AR,
    tr(s, vars) {
      let out = I18N.lang === 'ar' && Object.prototype.hasOwnProperty.call(AR, s) ? AR[s] : String(s == null ? '' : s);
      if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m));
      return out;
    },
    setLang(lang) { I18N.lang = lang === 'ar' ? 'ar' : 'en'; return I18N.lang; }
  };
  if (typeof module === 'object' && module.exports) module.exports = I18N; else window.I18N = I18N;
})();
