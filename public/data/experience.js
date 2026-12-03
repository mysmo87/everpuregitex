'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: CONTENT MODEL
   This file defines the structure the experience renders. Every entry marked
   `placeholder: true` is a slot to be filled in a later phase:
     (industries now live in data/industries.js and data/industry-<id>.js)
     - learningPaths: learning paths phase (topics as agreed in the Phase 1 brief)
     - copilot:       AI Copilot configuration phase
   Titles and text here are English; Arabic lives in i18n.js (meaning-based, provisional).
   ===================================================================== */
(function () {
  const EXPERIENCE = {
    meta: { name: 'Everpure Experience', phase: 3, contentStatus: 'industries ready for review' },

    /* The landing page has exactly three primary sections (card text kept to one short line). */
    sections: [
      { id: 'industries', view: 'industries', icon: 'building', title: 'Explore Industries',
        text: 'Challenges and mission-critical workloads, by sector.' },
      { id: 'learning', view: 'learning', icon: 'openbook', title: 'Explore Learning Paths',
        text: 'From enterprise storage to business continuity.' },
      { id: 'copilot', view: 'ask', icon: 'aispark', title: 'Ask AI Copilot',
        text: 'Answers on technologies and architectures.' }
    ],

    /* Endorsed sub-brands. Portworx appears only on relevant solution and learning pages, never on the landing page. */
    subBrands: {
      portworx: { name: 'Portworx', endorsement: 'by Everpure' }
    },


    /* Learning path topics from the Phase 1 brief; modules and materials come in the learning paths phase.
       endorsedBy marks the paths where the Portworx endorsement is shown. */
    learningPaths: [
      { id: 'enterprise-storage', icon: 'stack', title: 'Enterprise Storage', placeholder: true },
      { id: 'ai-infrastructure', icon: 'agent', title: 'AI Infrastructure', placeholder: true },
      { id: 'cloud-native', icon: 'layers', title: 'Cloud-Native Technologies', placeholder: true, endorsedBy: 'portworx' },
      { id: 'kubernetes', icon: 'grid', title: 'Kubernetes', placeholder: true, endorsedBy: 'portworx' },
      { id: 'data-protection', icon: 'shield', title: 'Data Protection', placeholder: true, endorsedBy: 'portworx' },
      { id: 'disaster-recovery', icon: 'reset', title: 'Disaster Recovery', placeholder: true, endorsedBy: 'portworx' },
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
