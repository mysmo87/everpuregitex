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
    "Experience": "Experience",
    "Main navigation": "التنقّل الرئيسي",
    "Quick navigation": "التنقّل السريع",
    "Reset experience": "إعادة ضبط التجربة",
    "Switch to Arabic": "التبديل إلى العربية",
    "Switch to English": "التبديل إلى الإنجليزية",
    "Placeholder": "محتوى مؤقت",
    "Close": "إغلاق",
    "Cancel": "إلغاء",
    "Reset": "إعادة الضبط",

    // home
    "Industry technology advisory": "استشارات تقنية للقطاعات",
    "Everpure Experience": "تجربة Everpure",
    "See how Everpure technologies support industries, their business challenges and their mission-critical workloads.": "اكتشف كيف تدعم تقنيات Everpure القطاعات المختلفة في مواجهة تحدياتها، وتشغيل أعمالها الحيوية.",
    "Explore Industries": "استكشف القطاعات",
    "Discover how Everpure technologies can enable different industries and address their business and infrastructure challenges.": "تعرّف على كيفية تمكين تقنيات Everpure لمختلف القطاعات، ومعالجة تحدياتها في الأعمال والبنية التحتية.",
    "Explore Learning Paths": "استكشف مسارات التعلّم",
    "Explore enterprise storage, AI infrastructure, cloud-native technologies, Kubernetes, data protection, disaster recovery, and business continuity.": "تعمّق في تخزين المؤسسات، وبنية الذكاء الاصطناعي التحتية، والتقنيات السحابية الأصلية، وKubernetes، وحماية البيانات، والتعافي من الكوارث، واستمرارية الأعمال.",
    "Ask AI Copilot": "اسأل المساعد الذكي",
    "An interactive AI assistant focused on Everpure technologies, products, architectures, and industry applications.": "مساعد ذكي تفاعلي يجيب عن تقنيات Everpure ومنتجاتها وبنيتها المعمارية وتطبيقاتها في القطاعات.",

    // industries
    "Explore": "استكشف",
    "Industry {n}": "القطاع {n}",
    "Industry content is being prepared.": "محتوى القطاعات قيد الإعداد.",
    "Coming in the industry content phase": "يُضاف في مرحلة محتوى القطاعات",
    "Business and infrastructure challenges": "تحديات الأعمال والبنية التحتية",
    "Mission-critical workloads": "الأعمال الحيوية",
    "Relevant Everpure technologies and reference architectures": "تقنيات Everpure ذات الصلة والبنى المعمارية المرجعية",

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
    "Hello, I’m the AI Copilot for the Everpure Experience.": "مرحباً، أنا المساعد الذكي لتجربة Everpure.",
    "I will answer questions about Everpure technologies, products, architectures and industry applications. My knowledge base is still being prepared, so for now I can guide you around this experience.": "سأجيب عن أسئلتك حول تقنيات Everpure ومنتجاتها وبنيتها المعمارية وتطبيقاتها في القطاعات. قاعدة معارفي ما زالت قيد الإعداد، لذا يمكنني حالياً إرشادك داخل هذه التجربة.",
    "Hello! How can I help you explore the Everpure Experience?": "أهلاً بك! كيف يمكنني مساعدتك في استكشاف تجربة Everpure؟",
    "You’re welcome. Is there anything else I can help you find?": "على الرحب والسعة. هل هناك ما يمكنني مساعدتك في الوصول إليه؟",
    "Here is what I can do today:": "هذا ما يمكنني تقديمه حالياً:",
    "Take you to Explore Industries": "اصطحابك إلى استكشاف القطاعات",
    "Take you to Explore Learning Paths": "اصطحابك إلى استكشاف مسارات التعلّم",
    "Answer detailed questions once my Everpure knowledge base is connected": "الإجابة عن الأسئلة التفصيلية بعد ربط قاعدة معارف Everpure",
    "Explore Industries shows how Everpure technologies can support different industries, their business challenges and their mission-critical workloads.": "يعرض قسم استكشاف القطاعات كيف يمكن لتقنيات Everpure دعم مختلف القطاعات في مواجهة تحدياتها وتشغيل أعمالها الحيوية.",
    "The learning paths will cover:": "ستغطي مسارات التعلّم:",
    "I can’t answer that yet: my Everpure knowledge base has not been connected. Once it is, I will answer questions about technologies, products, architectures and industry applications.": "لا يمكنني الإجابة عن ذلك بعد، فقاعدة معارف Everpure لم تُربط حتى الآن. بعد ربطها سأجيب عن أسئلتك حول التقنيات والمنتجات والبنى المعمارية وتطبيقات القطاعات.",
    "Placeholder assistant: answers are limited until the AI Copilot is configured.": "مساعد مؤقت: الإجابات محدودة إلى حين إعداد المساعد الذكي.",

    // reset and inactivity
    "Reset the experience?": "إعادة ضبط التجربة؟",
    "This clears the conversation and returns to the start screen.": "سيؤدي ذلك إلى مسح المحادثة والعودة إلى شاشة البداية.",
    "Experience reset. Ready for the next visitor.": "تمت إعادة ضبط التجربة، وهي جاهزة للزائر التالي.",
    "Session cleared after inactivity.": "تم مسح الجلسة بعد فترة من عدم النشاط.",
    "Are you still there?": "هل ما زلت هنا؟",
    "For privacy, this experience will clear your session and return to the start screen.": "حفاظاً على خصوصيتك، ستُمسح جلستك وتعود التجربة إلى شاشة البداية.",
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
