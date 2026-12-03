'use strict';
/* News sources for the ticker. Add, remove or disable sources here.
   (Or point NEWS_SOURCES_FILE at a JSON file with the same fields to override this list.)

   Fields
     id        short unique id
     name      publisher name shown in the ticker (nameAr for Arabic items)
     tier      'official' (Everpure's own channels: always relevant), 'regional' or 'global'
     brand     official sources only: 'everpure' or 'portworx' (the ticker label)
     scope     'tech'    a technology publication: an item is relevant if its title or summary matches a topic
               'general' a general news outlet: the title itself must match a topic (stricter)
     lang      'en' or 'ar'
     site      the publisher's homepage (used for RSS autodiscovery)
     hosts     article links must be on these domains (subdomains allowed), so a feed can't point elsewhere
     feeds     official RSS/Atom feed URLs to try
     discover  also look for the feed the homepage itself declares (<link rel="alternate" type="application/rss+xml">)
     enabled   false to switch a source off; `status` and `note` then say why (shown by /api/news/sources)

   Only headlines, links, publisher names and dates are used: no article text is stored or shown,
   and every headline links to the publisher's own page. */
module.exports = [
  // Everpure's own channels (checked December 2026: both feeds answer with RSS)
  { id: 'everpure-blog', name: 'Everpure Blog', tier: 'official', brand: 'everpure', scope: 'tech', lang: 'en', site: 'https://blog.everpuredata.com', hosts: ['blog.everpuredata.com', 'everpuredata.com'], feeds: ['https://blog.everpuredata.com/feed/'], discover: false, enabled: true },
  { id: 'portworx-blog', name: 'Portworx', tier: 'official', brand: 'portworx', scope: 'tech', lang: 'en', site: 'https://portworx.com', hosts: ['portworx.com'], feeds: ['https://portworx.com/feed/'], discover: false, enabled: true },
  { id: 'everpure-newsroom', name: 'Everpure Newsroom', tier: 'official', brand: 'everpure', scope: 'tech', lang: 'en', site: 'https://www.everpuredata.com/company/newsroom.html', hosts: ['everpuredata.com'], feeds: [], discover: false, enabled: false,
    status: 'needs_config', note: 'The newsroom page declares no RSS feed (checked December 2026). Add a press-release feed URL to feeds and set enabled: true.' },
  // Regional news (UAE and the Gulf): the title must be about technology, data or AI in the region
  { id: 'gulfnews', name: 'Gulf News', tier: 'regional', scope: 'general', lang: 'en', site: 'https://gulfnews.com', hosts: ['gulfnews.com'], feeds: ['https://gulfnews.com/feed'], discover: true, enabled: true },
  { id: 'khaleejtimes', name: 'Khaleej Times', tier: 'regional', scope: 'general', lang: 'en', site: 'https://www.khaleejtimes.com', hosts: ['khaleejtimes.com'], feeds: ['https://www.khaleejtimes.com/api/v1/collections/business.rss'], discover: true, enabled: true },
  { id: 'arabianbusiness', name: 'Arabian Business', tier: 'regional', scope: 'general', lang: 'en', site: 'https://www.arabianbusiness.com', hosts: ['arabianbusiness.com'], feeds: ['https://www.arabianbusiness.com/feed'], discover: true, enabled: true },
  // Global technology: AI infrastructure, data, cloud-native and cyber resilience
  { id: 'dcd', name: 'Data Center Dynamics', tier: 'global', scope: 'tech', lang: 'en', site: 'https://www.datacenterdynamics.com', hosts: ['datacenterdynamics.com'], feeds: ['https://www.datacenterdynamics.com/en/rss/'], discover: true, enabled: true },
  { id: 'cncf', name: 'CNCF', tier: 'global', scope: 'tech', lang: 'en', site: 'https://www.cncf.io', hosts: ['cncf.io'], feeds: ['https://www.cncf.io/feed/'], discover: false, enabled: true },
  { id: 'mittr', name: 'MIT Technology Review', tier: 'global', scope: 'tech', lang: 'en', site: 'https://www.technologyreview.com', hosts: ['technologyreview.com'], feeds: ['https://www.technologyreview.com/feed/'], discover: true, enabled: true },
  { id: 'techcrunch', name: 'TechCrunch', tier: 'global', scope: 'general', lang: 'en', site: 'https://techcrunch.com', hosts: ['techcrunch.com'], feeds: ['https://techcrunch.com/category/artificial-intelligence/feed/'], discover: false, enabled: true }
];
