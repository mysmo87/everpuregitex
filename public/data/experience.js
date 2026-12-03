'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: CONTENT MODEL (Phase 1 placeholders)
   This file defines the structure the experience renders. Every entry marked
   `placeholder: true` is a slot to be filled in a later phase:
     - industries:    industry content phase
     - learningPaths: learning paths phase (topics as agreed in the Phase 1 brief)
     - copilot:       AI Copilot configuration phase
   Titles and text here are English; Arabic lives in i18n.js (meaning-based, provisional).
   ===================================================================== */
(function () {
  const EXPERIENCE = {
    meta: { name: 'Everpure Experience', phase: 1, contentStatus: 'placeholder' },

    /* The landing page has exactly three primary sections. */
    sections: [
      { id: 'industries', view: 'industries', icon: 'globe', title: 'Explore Industries',
        text: 'Discover how Everpure technologies can enable different industries and address their business and infrastructure challenges.' },
      { id: 'learning', view: 'learning', icon: 'book', title: 'Explore Learning Paths',
        text: 'Explore enterprise storage, AI infrastructure, cloud-native technologies, Kubernetes, data protection, disaster recovery, and business continuity.' },
      { id: 'copilot', view: 'ask', icon: 'chat', title: 'Ask AI Copilot',
        text: 'An interactive AI assistant focused on Everpure technologies, products, architectures, and industry applications.' }
    ],

    /* Industry slots: names, challenges, workloads and architectures are defined in the industry content phase. */
    industries: [1, 2, 3, 4, 5, 6].map(n => ({ id: 'industry-' + n, slot: n, icon: 'briefcase', placeholder: true })),

    /* Learning path topics from the Phase 1 brief; modules and materials come in the learning paths phase. */
    learningPaths: [
      { id: 'enterprise-storage', icon: 'stack', title: 'Enterprise Storage', placeholder: true },
      { id: 'ai-infrastructure', icon: 'agent', title: 'AI Infrastructure', placeholder: true },
      { id: 'cloud-native', icon: 'layers', title: 'Cloud-Native Technologies', placeholder: true },
      { id: 'kubernetes', icon: 'grid', title: 'Kubernetes', placeholder: true },
      { id: 'data-protection', icon: 'shield', title: 'Data Protection', placeholder: true },
      { id: 'disaster-recovery', icon: 'reset', title: 'Disaster Recovery', placeholder: true },
      { id: 'business-continuity', icon: 'target', title: 'Business Continuity', placeholder: true }
    ],

    /* AI Copilot: interface settings only. No knowledge base is connected in Phase 1. */
    copilot: {
      name: 'AI Copilot',
      knowledge: null,
      suggestions: ['What can you help me with?', 'Show me the industries', 'Show me the learning paths']
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = EXPERIENCE; else window.EP_EXPERIENCE = EXPERIENCE;
})();
