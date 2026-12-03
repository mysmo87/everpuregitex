'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: CONTENT MODEL
   This file defines the structure the experience renders. Every entry marked
   `placeholder: true` is a slot to be filled in a later phase:
     (industries now live in data/industries.js and data/industry-<id>.js)
     (learning paths now live in data/learning.js and data/path-<id>.js)
     - copilot:       AI Copilot configuration phase
   Titles and text here are English; Arabic lives in i18n.js (meaning-based, provisional).
   ===================================================================== */
(function () {
  const EXPERIENCE = {
    meta: { name: 'Everpure Experience', phase: 4, contentStatus: 'industries and learning paths ready for review' },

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


    /* The four learning paths (content in data/learning.js and data/path-<id>.js; titles here feed the
       copilot's guidance). endorsedBy marks the path where the Portworx endorsement is shown. */
    learningPaths: [
      { id: 'modern-data-infrastructure', icon: 'stack', title: 'Modern Data Infrastructure' },
      { id: 'ai-data-intelligence', icon: 'agent', title: 'AI & Data Intelligence' },
      { id: 'cloud-native-kubernetes', icon: 'layers', title: 'Cloud-Native & Kubernetes', endorsedBy: 'portworx' },
      { id: 'cyber-resilience', icon: 'shield', title: 'Cyber Resilience & Data Protection' }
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
