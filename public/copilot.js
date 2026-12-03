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

  function create({ tr, data }) {
    const welcomeFollow = () => data.copilot.suggestions;
    const R = {
      welcome: () => ({ blocks: [P(tr('Hello, I’m the AI Copilot for the Everpure Experience.')), P(tr('I will answer questions about Everpure technologies, products, architectures and industry applications. My knowledge base is still being prepared, so for now I can guide you around this experience.'))] }),
      greet: () => ({ blocks: [P(tr('Hello! How can I help you explore the Everpure Experience?'))], follow: welcomeFollow() }),
      thanks: () => ({ blocks: [P(tr('You’re welcome. Is there anything else I can help you find?'))], follow: welcomeFollow() }),
      help: () => ({ blocks: [P(tr('Here is what I can do today:')), UL([tr('Take you to Explore Industries'), tr('Take you to Explore Learning Paths'), tr('Answer detailed questions once my Everpure knowledge base is connected')])],
        actions: [{ label: tr('Explore Industries'), action: 'nav', view: 'industries' }, { label: tr('Explore Learning Paths'), action: 'nav', view: 'learning' }], follow: welcomeFollow() }),
      industries: () => ({ blocks: [P(tr('Explore Industries shows how Everpure technologies can support different industries, their business challenges and their mission-critical workloads.')), NOTE(tr('Industry content is being prepared.'))],
        actions: [{ label: tr('Explore Industries'), action: 'nav', view: 'industries', gold: true }], follow: welcomeFollow() }),
      learning: () => ({ blocks: [P(tr('The learning paths will cover:')), UL(data.learningPaths.map(p => tr(p.title))), NOTE(tr('Learning materials are being prepared.'))],
        actions: [{ label: tr('Explore Learning Paths'), action: 'nav', view: 'learning', gold: true }], follow: welcomeFollow() }),
      fallback: () => ({ blocks: [P(tr('I can’t answer that yet: my Everpure knowledge base has not been connected. Once it is, I will answer questions about technologies, products, architectures and industry applications.')), NOTE(tr('Placeholder assistant: answers are limited until the AI Copilot is configured.'))], follow: welcomeFollow() })
    };

    function answer(q) {
      const t = norm(q), words = t.trim().split(' ');
      if (has(t, WORDS.greet) && words.length <= 4) return R.greet();
      if (has(t, WORDS.thanks)) return R.thanks();
      if (has(t, WORDS.help)) return R.help();
      if (has(t, WORDS.industries)) return R.industries();
      if (has(t, WORDS.learning)) return R.learning();
      return R.fallback();
    }
    return { answer, welcome: R.welcome, mode: 'placeholder' };
  }

  const COPILOT = { create };
  if (typeof module === 'object' && module.exports) module.exports = COPILOT; else window.EP_COPILOT = COPILOT;
})();
