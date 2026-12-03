'use strict';
/* =====================================================================
   AI COPILOT ENGINE (Phase 1 placeholder)
   Reuses the GDRFA chat framework's reply format, so the chat interface in app.js
   is unchanged:
     { blocks: [['p', text] | ['ul', [items]] | ['note', text]], actions: [{ label, action, view, gold }], follow: [questions] }
   Phase 1 knows only how to guide visitors around this experience. It holds no product,
   customer or industry knowledge. The configuration phase replaces `answer` with a
   knowledge-backed engine (for example a server endpoint) that returns the same shape.
   Questions arrive in English or Arabic; replies use tr() for the current language.

   CONTEXT: answer(question, context) also receives what the visitor is looking at, so the
   configured copilot can answer about the right industry and use case:
     { industryId: 'immigration', industry: { en, ar },
       useCaseId: 'immigration-01' | null (the Content Master use-case id), useCase: { en, ar } | null,
       tab: 'challenges' | 'usecases' | 'architecture' | 'stories' | 'outlook' }
   or, on a learning path:
     { kind: 'learning', pathId: 'cyber-resilience', path: { en, ar },
       moduleId: 'safemode' | null, module: { en, ar } | null,
       section: 'module' | 'scenario' | 'quiz' | 'resources', sectionTitle: { en, ar } | null }
   context is null when nothing is open. A backend gets the same object with the question.
   ===================================================================== */
(function () {
  const norm = s => ' ' + String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9&'\s؀-ۿ-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const has = (t, list) => list.some(k => t.includes(' ' + k + ' ') || (/[؀-ۿ]/.test(k) && t.includes(k)));
  const P = text => ['p', text], UL = items => ['ul', items], NOTE = text => ['note', text];

  const WORDS = {
    greet: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'مرحبا', 'مرحباً', 'السلام عليكم', 'اهلا', 'أهلا'],
    thanks: ['thank', 'thanks', 'thank you', 'شكرا', 'شكراً'],
    industries: ['industry', 'industries', 'sector', 'sectors', 'قطاع', 'القطاعات', 'قطاعات', 'صناعة', 'الصناعات'],
    learning: ['learn', 'learning', 'learning path', 'learning paths', 'path', 'paths', 'course', 'courses', 'training', 'storage', 'kubernetes', 'cloud native', 'data protection', 'disaster recovery', 'business continuity', 'ai infrastructure', 'تعلم', 'التعلم', 'مسار', 'مسارات'],
    help: ['help', 'what can you do', 'who are you', 'how does this work', 'what can you help me with', 'مساعدة', 'ماذا يمكنك', 'من أنت']
  };

  function create({ tr, data, pick = o => (o && o.en) || '' }) {
    const welcomeFollow = () => data.copilot.suggestions;
    const R = {
      welcome: () => ({ blocks: [P(tr('Hello, I’m the AI Copilot for the Everpure Experience.')), P(tr('I will answer questions about Everpure technologies, products, architectures and industry applications. My knowledge base is still being prepared, so for now I can guide you around this experience.'))] }),
      greet: () => ({ blocks: [P(tr('Hello! How can I help you explore the Everpure Experience?'))], follow: welcomeFollow() }),
      thanks: () => ({ blocks: [P(tr('You’re welcome. Is there anything else I can help you find?'))], follow: welcomeFollow() }),
      help: () => ({ blocks: [P(tr('Here is what I can do today:')), UL([tr('Take you to Explore Industries'), tr('Take you to Explore Learning Paths'), tr('Answer detailed questions once my Everpure knowledge base is connected')])],
        actions: [{ label: tr('Explore Industries'), action: 'nav', view: 'industries' }, { label: tr('Explore Learning Paths'), action: 'nav', view: 'learning' }], follow: welcomeFollow() }),
      industries: () => ({ blocks: [P(tr('Explore Industries shows how Everpure technologies can support different industries, their business challenges and their mission-critical workloads.'))],
        actions: [{ label: tr('Explore Industries'), action: 'nav', view: 'industries', gold: true }], follow: welcomeFollow() }),
      learning: () => ({ blocks: [P(tr('Four short, interactive learning paths:')), UL(data.learningPaths.map(p => tr(p.title)))],
        actions: [{ label: tr('Explore Learning Paths'), action: 'nav', view: 'learning', gold: true }], follow: welcomeFollow() }),
      /* with an industry or use case on screen: say what the copilot will use, without inventing an answer */
      context: ctx => ({ blocks: [P(ctx.useCase ? tr('You are exploring “{u}” in {i}.', { u: pick(ctx.useCase), i: pick(ctx.industry) }) : tr('You are exploring {i}.', { i: pick(ctx.industry) })),
        P(tr('Once my Everpure knowledge base is connected, I will answer with this as context: the challenges, the architecture and the relevant Everpure technologies.')),
        NOTE(tr('Until then, the industry page has the details, with their sources.'))],
        actions: [{ label: tr('Back to the industry page'), action: 'nav', view: 'industries', gold: true }], follow: welcomeFollow() }),
      /* in a learning path: say what the copilot will use, without inventing an answer */
      learningContext: ctx => ({ blocks: [P(ctx.module ? tr('You are exploring “{m}” in the {p} learning path.', { m: pick(ctx.module), p: pick(ctx.path) }) : tr('You are exploring the {p} learning path.', { p: pick(ctx.path) })),
        P(tr('Once my Everpure knowledge base is connected, I will answer with this module as context, and point you to the official documentation.')),
        NOTE(tr('Until then, the learning path has the explanations, the scenario and the official resources.'))],
        actions: [{ label: tr('Back to the learning path'), action: 'nav', view: 'learning', gold: true }], follow: welcomeFollow() }),
      fallback: () => ({ blocks: [P(tr('I can’t answer that yet: my Everpure knowledge base has not been connected. Once it is, I will answer questions about technologies, products, architectures and industry applications.')), NOTE(tr('Placeholder assistant: answers are limited until the AI Copilot is configured.'))], follow: welcomeFollow() })
    };

    function answer(q, ctx) {
      const t = norm(q), words = t.trim().split(' ');
      if (ctx && ctx.industry && /^tell me how everpure supports this (use case|industry)$/i.test(String(q).trim())) return R.context(ctx);
      if (ctx && ctx.kind === 'learning' && /^tell me more about this learning path$/i.test(String(q).trim())) return R.learningContext(ctx);
      if (has(t, WORDS.greet) && words.length <= 4) return R.greet();
      if (has(t, WORDS.thanks)) return R.thanks();
      if (has(t, WORDS.help)) return R.help();
      if (has(t, WORDS.industries)) return R.industries();
      if (has(t, WORDS.learning)) return R.learning();
      return ctx && ctx.industry ? R.context(ctx) : ctx && ctx.kind === 'learning' ? R.learningContext(ctx) : R.fallback();
    }
    return { answer, welcome: R.welcome, mode: 'placeholder' };
  }

  const COPILOT = { create };
  if (typeof module === 'object' && module.exports) module.exports = COPILOT; else window.EP_COPILOT = COPILOT;
})();
