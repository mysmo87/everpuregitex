'use strict';
/* =====================================================================
   AI COPILOT: welcome message and the local offline guide

   Answers come from the server (POST /api/copilot/chat, server/copilot.js): the Claude API,
   grounded in this experience's content, or the server's offline mode when no API key is
   configured. This file only provides:
     - the welcome message (live or offline wording)
     - a local guide used when the server cannot be reached at all (page opened from disk,
       network down). It is clearly labelled, never presented as an AI answer, and only
       points to sections of the experience.
   Reply format for the chat interface in app.js:
     { blocks: [['p', text] | ['note', text]], actions: [{ label, action, view, gold }], follow: [questions] }

   CONTEXT: the chat sends what the visitor is looking at with every question, so they never
   repeat it. Industries: { industryId, industry, useCaseId, useCase, tab }. Learning paths:
     { kind: 'learning', pathId, path, moduleId, module, section, sectionTitle }.
   The server resolves the ids against the content and ignores the titles.
   ===================================================================== */
(function () {
  const norm = s => ' ' + String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9&'\s؀-ۿ-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const has = (t, list) => list.some(k => t.includes(' ' + k + ' ') || (/[؀-ۿ]/.test(k) && t.includes(k)));
  const P = text => ['p', text], NOTE = text => ['note', text];
  const WORDS = {
    industries: ['industry', 'industries', 'sector', 'sectors', 'challenge', 'use case', 'use cases', 'قطاع', 'القطاعات', 'قطاعات', 'صناعة', 'تحدي'],
    learning: ['learn', 'learning', 'path', 'paths', 'module', 'technology', 'technologies', 'storage', 'kubernetes', 'ai', 'ransomware', 'تعلم', 'التعلّم', 'مسار', 'تقنيات']
  };

  function create({ tr, data }) {
    const starters = () => data.copilot.suggestions;
    const offlineNote = () => NOTE(tr('Offline guide: AI answers are not available right now. I can still point you to the right pages of this experience.'));
    function welcome(mode) {
      return { blocks: [P(tr('Hello, I’m the Everpure AI Copilot, your advisor on data infrastructure, Everpure technologies and their use across industries.')),
        P(tr('Choose a starting point below, or ask me a question. I can also open the right page of this experience for you.')),
        ...(mode === 'live' ? [] : [offlineNote()])],
        follow: starters() };
    }
    /* used only when the server cannot be reached */
    function answer(q) {
      const t = norm(q);
      const toInd = { label: tr('Explore Industries'), action: 'nav', view: 'industries' }, toLearn = { label: tr('Explore Learning Paths'), action: 'nav', view: 'learning' };
      if (has(t, WORDS.industries)) return { blocks: [P(tr('Explore Industries shows eight industries, their challenges, proposed use cases, interactive architectures and published customer stories.')), offlineNote()], actions: [{ ...toInd, gold: true }, toLearn], follow: starters() };
      if (has(t, WORDS.learning)) return { blocks: [P(tr('The four learning paths explain the technologies step by step, with interactive scenarios and official resources.')), offlineNote()], actions: [{ ...toLearn, gold: true }, toInd], follow: starters() };
      return { blocks: [P(tr('Please explore the industries or the learning paths, or ask the Everpure team at the stand.')), offlineNote()], actions: [toInd, toLearn], follow: starters() };
    }
    return { welcome, answer };
  }

  const COPILOT = { create };
  if (typeof module === 'object' && module.exports) module.exports = COPILOT; else window.EP_COPILOT = COPILOT;
})();
