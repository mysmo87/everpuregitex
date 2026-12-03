/* =====================================================================
   EVERPURE EXPERIENCE: AVIATION & TRANSPORTATION

   Content for the industry template (industry.js). Every item declares its kind (see KINDS in
   data/industries.js): proposed applications, documented customer implementations and
   illustrative architecture are always labelled as such.

   - Industry figures in the hero are published by a third party (IATA: its June 2026 industry
     outlook) and link to their source. IATA's baggage tracking page supports one outlook item.
   - No published Everpure or Portworx implementation at an airline or airport was found
     (searched 3 December 2026). The stories are published Everpure implementations at adjacent
     transportation and travel organisations (a public transit operator, a state transportation
     department and an online travel company), labelled as such; their results are quoted from
     Everpure's own customer pages.
   - Airlines, airports, operators and their partners own the applications, AI models and
     decisions. Everpure provides the data infrastructure underneath them.
   ===================================================================== */
(function (root, factory) {
  const content = factory();
  if (typeof module === 'object' && module.exports) module.exports = content;
  else (root.EP_INDUSTRY_CONTENT = root.EP_INDUSTRY_CONTENT || {})[content.id] = content;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'iata-outlook-2026-06': {
      title: 'Middle East Disruptions and High Fuel Prices Halve Airline Industry Profitability (industry outlook, June 2026)',
      publisher: { en: 'International Air Transport Association (IATA)', ar: 'الاتحاد الدولي للنقل الجوي (إياتا)' },
      url: 'https://www.iata.org/en/pressroom/2026-releases/06-07-middle-east-disruptions-high-fuel-prices-halve-airline-industry-profitability/', date: '2026-06-07', checked: '2026-12-03'
    },
    'iata-baggage-tracking': {
      title: 'Baggage Tracking (IATA Resolution 753)',
      publisher: { en: 'International Air Transport Association (IATA)', ar: 'الاتحاد الدولي للنقل الجوي (إياتا)' },
      url: 'https://www.iata.org/en/programs/ops-infra/baggage/baggage-tracking/', date: null, checked: '2026-12-03'
    },
    'ep-ardot': {
      title: 'Arkansas Department of Transportation boosts reliability',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/ardot.html', date: null, checked: '2026-12-03'
    },
    'ep-via': {
      title: 'VIA Powers Reliable Mass Transit with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/viametropolitantransit.html', date: null, checked: '2026-12-03'
    },
    'ep-despegar': {
      title: 'Despegar.com Adopts OpenStack with Everpure',
      publisher: { en: 'Everpure, customer story', ar: 'Everpure، قصة عميل' },
      url: 'https://www.everpuredata.com/customers/despegar.html', date: null, checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero: third-party industry context */
  const STATS = [
    { id: 'iata-pax', viz: 'count', value: 5.1, unit: { en: 'billion', ar: 'مليار' }, kind: 'context',
      label: { en: 'airline passengers expected worldwide in 2026', ar: 'مسافر جواً متوقع حول العالم في 2026' },
      src: ['iata-outlook-2026-06'] },
    { id: 'iata-lf', viz: 'ring', value: 84, unit: { en: '%', ar: '%' }, kind: 'context',
      label: { en: 'of all airline seats expected to be filled in 2026, a record passenger load factor', ar: 'من جميع مقاعد الطيران يُتوقع إشغالها في 2026، وهو معدل إشغال قياسي' },
      src: ['iata-outlook-2026-06'] },
    { id: 'iata-cargo', viz: 'count', value: 71.7, unit: { en: 'million tonnes', ar: 'مليون طن' }, kind: 'context',
      label: { en: 'of air cargo expected to be carried in 2026', ar: 'من الشحن الجوي يُتوقع نقلها في 2026' },
      src: ['iata-outlook-2026-06'] }
  ];

  /* ------------------------------------------------------------------ tab 1: industry challenges */
  const CHALLENGES = {
    priorities: [
      { icon: 'clock', title: { en: 'On-time operations and fast recovery', ar: 'عمليات في موعدها وتعافٍ سريع' },
        text: { en: 'Keep flights, trains and turnarounds on schedule, and recover quickly when weather, airspace or a technical fault disrupts the day.', ar: 'الحفاظ على انتظام الرحلات والقطارات وعمليات تجهيز الطائرات، والتعافي بسرعة عندما يُربك الطقس أو المجال الجوي أو عطل فني يوم التشغيل.' } },
      { icon: 'user', title: { en: 'A seamless passenger journey', ar: 'رحلة سلسة للمسافر' },
        text: { en: 'Booking, check-in, boarding, bags and updates on the passenger’s own phone, accurate at every step.', ar: 'الحجز وإنهاء الإجراءات والصعود إلى الطائرة والأمتعة والتحديثات على هاتف المسافر نفسه، بدقة في كل خطوة.' } },
      { icon: 'shield', title: { en: 'Safety and airworthiness', ar: 'السلامة وصلاحية الطيران' },
        text: { en: 'Maintenance records and aircraft data must be complete, traceable and kept for the life of each aircraft.', ar: 'يجب أن تكون سجلات الصيانة وبيانات الطائرات مكتملة وقابلة للتتبع، ومحفوظة طوال عمر كل طائرة.' } },
      { icon: 'target', title: { en: 'Making the most of every asset', ar: 'الاستفادة القصوى من كل أصل' },
        text: { en: 'With thin margins, aircraft, stands, gates, crews and vehicles have to be planned and reassigned with little slack.', ar: 'مع هوامش ربح محدودة، يجب تخطيط الطائرات ومواقف الطائرات والبوابات والطواقم والمركبات وإعادة توزيعها بأقل قدر من الهدر.' } },
      { icon: 'network', title: { en: 'Sharing data with partners', ar: 'مشاركة البيانات مع الشركاء' },
        text: { en: 'Airlines, airports, ground handlers, air navigation and transport authorities all work from shared, timely data.', ar: 'تعمل شركات الطيران والمطارات ومقدمو الخدمات الأرضية والملاحة الجوية وهيئات النقل جميعاً على بيانات مشتركة وفي وقتها.' } }
    ],
    infra: [
      { icon: 'clock', title: { en: 'Operations never close', ar: 'عمليات لا تتوقف' },
        text: { en: 'Hubs and networks run around the clock. When operational systems stop, aircraft and trains stop. Maintenance and upgrades cannot interrupt them.', ar: 'تعمل المطارات المحورية وشبكات النقل على مدار الساعة؛ وإذا توقفت الأنظمة التشغيلية توقفت الطائرات والقطارات. ولا يجوز أن تقطعها الصيانة أو الترقيات.' } },
      { icon: 'pulse', title: { en: 'Predictable response at the peak', ar: 'استجابة ثابتة في أوقات الذروة' },
        text: { en: 'A wave of arrivals or a disrupted morning multiplies updates at once. Databases must answer just as fast at that moment.', ar: 'موجة من الرحلات القادمة أو صباح مضطرب يضاعف التحديثات في اللحظة نفسها، ويجب أن تستجيب قواعد البيانات بالسرعة ذاتها حينها.' } },
      { icon: 'stack', title: { en: 'Fast-growing sensor data', ar: 'نمو سريع لبيانات الحساسات' },
        text: { en: 'Aircraft, engines, vehicles and infrastructure produce more sensor data every year, and engineers need it for years.', ar: 'تنتج الطائرات والمحركات والمركبات والبنية التحتية مزيداً من بيانات الحساسات كل عام، ويحتاجها المهندسون لسنوات.' } },
      { icon: 'alert', title: { en: 'Ransomware and cyber attacks', ar: 'برامج الفدية والهجمات السيبرانية' },
        text: { en: 'Transport is critical national infrastructure, and a target. Recovery has to be fast and from data an attacker could not change.', ar: 'النقل بنية تحتية وطنية حيوية وهدف للهجمات. ويجب أن يكون التعافي سريعاً ومن بيانات لم يتمكن المهاجم من تغييرها.' } },
      { icon: 'layers', title: { en: 'Silos and disruptive refresh cycles', ar: 'جزر بيانات ودورات تحديث مُربكة' },
        text: { en: 'Operations, maintenance, commercial and ticketing systems sit on separate storage, and each refresh means a planned migration.', ar: 'تعمل أنظمة التشغيل والصيانة والأنظمة التجارية وأنظمة التذاكر على وحدات تخزين منفصلة، وكل تحديث يعني ترحيلاً مخططاً.' } },
      { icon: 'cube', title: { en: 'Moving to cloud-native services', ar: 'الانتقال إلى الخدمات السحابية الأصلية' },
        text: { en: 'Passenger apps and operations services are built on containers and Kubernetes, and still need persistent, protected data.', ar: 'تُبنى تطبيقات المسافرين وخدمات التشغيل على الحاويات وKubernetes، وتظل بحاجة إلى بيانات دائمة ومحمية.' } }
    ],
    /* qualitative profile (1 low, 2 medium, 3 high), shown as an infographic and labelled as not measured */
    profile: {
      columns: [
        { id: 'perf', label: { en: 'Performance-critical', ar: 'حساسية الأداء' } },
        { id: 'growth', label: { en: 'Volume growth', ar: 'نمو الحجم' } },
        { id: 'retention', label: { en: 'Retention', ar: 'مدة الاحتفاظ' } },
        { id: 'sensitivity', label: { en: 'Sensitivity', ar: 'الحساسية' } }
      ],
      rows: [
        { icon: 'grid', label: { en: 'Flight and airport operational data', ar: 'بيانات تشغيل الرحلات والمطارات' }, v: [3, 2, 2, 2] },
        { icon: 'user', label: { en: 'Passenger and booking records', ar: 'سجلات المسافرين والحجوزات' }, v: [3, 2, 2, 3] },
        { icon: 'pin', label: { en: 'Baggage and cargo tracking events', ar: 'أحداث تتبع الأمتعة والشحنات' }, v: [3, 3, 2, 2] },
        { icon: 'pulse', label: { en: 'Aircraft and engine sensor data', ar: 'بيانات حساسات الطائرات والمحركات' }, v: [2, 3, 3, 2] },
        { icon: 'doc', label: { en: 'Maintenance records', ar: 'سجلات الصيانة' }, v: [2, 2, 3, 3] },
        { icon: 'list', label: { en: 'Ticketing and fare transactions', ar: 'معاملات التذاكر والأجرة' }, v: [3, 2, 3, 3] }
      ]
    }
  };

  /* ------------------------------------------------------------------ tab 2: eight use cases (proposed applications) */
  const USE_CASES = [
    { id: 'airport-ops', icon: 'grid', kind: 'proposed', products: ['flasharray-x', 'evergreen-forever', 'pure1'],
      title: { en: 'Airport operational database and resource management', ar: 'قاعدة البيانات التشغيلية للمطار وإدارة الموارد' },
      summary: { en: 'The data behind every stand, gate and belt allocation, answering in real time on the busiest day.', ar: 'البيانات التي تقف خلف كل تخصيص لمواقف الطائرات والبوابات وسيور الأمتعة، تستجيب لحظياً في أكثر الأيام ازدحاماً.' },
      challenge: { en: 'The airport operational database (AODB) and resource planning systems update stands, gates and staff with every schedule change. A slow or unavailable database leaves aircraft waiting for a stand.', ar: 'تُحدّث قاعدة البيانات التشغيلية للمطار (AODB) وأنظمة تخطيط الموارد مواقف الطائرات والبوابات والموظفين مع كل تغيير في الجدول. وأي بطء أو انقطاع في قاعدة البيانات يُبقي الطائرات في انتظار موقف.' },
      requirements: [
        { en: 'Consistently low latency for operational databases, including during arrival waves', ar: 'زمن استجابة منخفض وثابت لقواعد البيانات التشغيلية، بما في ذلك أثناء موجات الوصول' },
        { en: 'Continuous availability, with replication between two sites', ar: 'إتاحة مستمرة مع النسخ المتماثل بين موقعين' },
        { en: 'Upgrades and expansion without an operational outage', ar: 'ترقيات وتوسعات دون أي توقف تشغيلي' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Hosts the AODB and resource management databases on all-flash block storage, with synchronous replication between two sites.', ar: 'يستضيف قاعدة البيانات التشغيلية وقواعد بيانات إدارة الموارد على تخزين كتل بالفلاش بالكامل، مع نسخ متماثل متزامن بين موقعين.' } },
        { p: 'evergreen-forever', how: { en: 'Keeps the arrays current with non-disruptive upgrades, so refreshes do not need a migration window.', ar: 'يُبقي المصفوفات محدّثة بترقيات دون انقطاع، فلا تحتاج عمليات التحديث إلى نافذة ترحيل.' } },
        { p: 'pure1', how: { en: 'Shows capacity and performance trends ahead of peak seasons.', ar: 'يعرض اتجاهات السعة والأداء قبل مواسم الذروة.' } }
      ],
      value: [
        { en: 'The airport’s planning tools get a predictable response from their data, in the peak hour as at night', ar: 'تحصل أدوات التخطيط لدى المطار على استجابة ثابتة من بياناتها، في ساعة الذروة كما في الليل' },
        { en: 'Operational systems stay in service through maintenance and upgrades', ar: 'تبقى الأنظمة التشغيلية في الخدمة أثناء الصيانة والترقيات' }
      ] },

    { id: 'flight-ops', icon: 'plane', kind: 'proposed', products: ['flasharray-x', 'safemode', 'fusion'],
      title: { en: 'Airline operations control, flight and crew data', ar: 'مركز التحكم التشغيلي للناقل وبيانات الرحلات والطواقم' },
      summary: { en: 'The system of record for flights, aircraft rotations and crew, replicated and protected.', ar: 'سجل النظام للرحلات وتناوب الطائرات والطواقم، منسوخ ومحمي.' },
      challenge: { en: 'Operations control, flight planning and crew management systems are consulted all day and rewritten in minutes when the day is disrupted. They cannot lose an update and must be available to every base.', ar: 'تُستشار أنظمة التحكم التشغيلي وتخطيط الرحلات وإدارة الطواقم طوال اليوم، وتُعاد كتابتها في دقائق عند اضطراب يوم التشغيل. ولا يجوز أن تفقد أي تحديث، ويجب أن تكون متاحة لكل قاعدة تشغيل.' },
      requirements: [
        { en: 'No data loss if a site fails', ar: 'عدم فقدان أي بيانات عند تعطل أحد المواقع' },
        { en: 'Recovery points that cannot be altered', ar: 'نقاط استعادة لا يمكن تعديلها' },
        { en: 'Consistent policies across sites', ar: 'سياسات موحدة عبر المواقع' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the flight, crew and operations control databases with synchronous replication between two sites.', ar: 'يشغّل قواعد بيانات الرحلات والطواقم والتحكم التشغيلي مع نسخ متماثل متزامن بين موقعين.' } },
        { p: 'safemode', how: { en: 'Keeps immutable recovery points of the operational records.', ar: 'يحتفظ بنقاط استعادة غير قابلة للتغيير للسجلات التشغيلية.' } },
        { p: 'fusion', how: { en: 'Applies the same protection and placement policies across arrays and sites.', ar: 'يطبق سياسات الحماية والتوزيع نفسها عبر المصفوفات والمواقع.' } }
      ],
      value: [
        { en: 'Controllers keep working from current data, even when a site is lost', ar: 'يواصل المراقبون العمل على بيانات محدّثة حتى عند فقدان أحد المواقع' },
        { en: 'Recovery points the airline controls, under its own retention rules', ar: 'نقاط استعادة يتحكم بها الناقل وفق قواعد الاحتفاظ الخاصة به' }
      ] },

    { id: 'passenger-digital', icon: 'user', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'evergreen-one'],
      title: { en: 'Passenger digital services on Kubernetes', ar: 'الخدمات الرقمية للمسافرين على Kubernetes' },
      summary: { en: 'Persistent, protected data for booking, check-in and travel apps built as cloud-native services.', ar: 'بيانات دائمة ومحمية لتطبيقات الحجز وإنهاء الإجراءات والسفر المبنية كخدمات سحابية أصلية.' },
      challenge: { en: 'Apps, websites and notifications must scale with demand, especially when a disruption sends every passenger to their phone at once. New services are built as containerized microservices that still hold bookings, profiles and messages.', ar: 'يجب أن تتوسع التطبيقات والمواقع والإشعارات مع الطلب، خاصة عندما يدفع أي اضطراب جميع المسافرين إلى هواتفهم في اللحظة نفسها. وتُبنى الخدمات الجديدة كخدمات مصغّرة في حاويات، لكنها تظل تحتفظ بالحجوزات والملفات الشخصية والرسائل.' },
      requirements: [
        { en: 'Persistent storage for stateful applications on Kubernetes', ar: 'تخزين دائم للتطبيقات ذات الحالة على Kubernetes' },
        { en: 'Backup and disaster recovery for containerized applications with their data', ar: 'نسخ احتياطي وتعافٍ من الكوارث للتطبيقات المعبأة في حاويات مع بياناتها' },
        { en: 'Self-service for development teams, consistent across on-premises and cloud', ar: 'خدمة ذاتية لفرق التطوير، بشكل موحد بين البيئة المحلية والسحابة' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides the Kubernetes data services: persistent volumes, backup, disaster recovery and data mobility across clusters.', ar: 'يوفر خدمات بيانات Kubernetes: وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث وتنقلاً للبيانات بين المجموعات.' } },
        { p: 'flasharray-x', how: { en: 'Provides the all-flash storage underneath the Kubernetes clusters.', ar: 'يوفر تخزين الفلاش بالكامل الذي تعمل عليه مجموعات Kubernetes.' } },
        { p: 'evergreen-one', how: { en: 'Lets capacity follow seasonal demand as a subscription, paying for what is used.', ar: 'يتيح للسعة أن تتبع الطلب الموسمي كاشتراك، مع الدفع مقابل ما يُستخدم.' } }
      ],
      value: [
        { en: 'Development teams release new features without waiting for storage requests', ar: 'تطلق فرق التطوير الميزات الجديدة دون انتظار طلبات التخزين' },
        { en: 'Containerized services recover with their data, not only their code', ar: 'تتعافى الخدمات المعبأة في حاويات مع بياناتها، وليس مع شيفرتها فقط' }
      ] },

    { id: 'maintenance', icon: 'pulse', kind: 'proposed', products: ['flashblade-s', 'flashblade-e', 'flasharray-c'],
      title: { en: 'Aircraft maintenance and engine sensor data', ar: 'صيانة الطائرات وبيانات حساسات المحركات' },
      summary: { en: 'Engine and aircraft data ready for engineering analysis, and maintenance records kept for the life of the fleet.', ar: 'بيانات المحركات والطائرات جاهزة للتحليل الهندسي، وسجلات الصيانة محفوظة طوال عمر الأسطول.' },
      challenge: { en: 'Every flight adds sensor data that engineers and their tools analyse to plan maintenance. Maintenance records must stay complete and retrievable for as long as the aircraft flies.', ar: 'تضيف كل رحلة بيانات حساسات يحللها المهندسون وأدواتهم لتخطيط الصيانة. ويجب أن تبقى سجلات الصيانة مكتملة وقابلة للاسترجاع ما دامت الطائرة في الخدمة.' },
      requirements: [
        { en: 'High throughput for analysing large volumes of sensor files', ar: 'إنتاجية عالية لتحليل كميات كبيرة من ملفات الحساسات' },
        { en: 'Long, efficient retention for records and historic data', ar: 'احتفاظ طويل وفعّال بالسجلات والبيانات التاريخية' },
        { en: 'Fast retrieval for audits and investigations', ar: 'استرجاع سريع لأعمال التدقيق والتحقيق' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Holds the sensor data on high-performance file and object storage shared by the engineering analytics tools.', ar: 'يحتفظ ببيانات الحساسات على تخزين عالي الأداء للملفات والكائنات تتشاركه أدوات التحليل الهندسي.' } },
        { p: 'flashblade-e', how: { en: 'Keeps historic sensor data and scanned records at scale on all-flash capacity.', ar: 'يحتفظ ببيانات الحساسات التاريخية والسجلات الممسوحة على نطاق واسع بسعة فلاش بالكامل.' } },
        { p: 'flasharray-c', how: { en: 'Serves the maintenance and engineering systems’ capacity-heavy data that still needs flash response.', ar: 'يخدم بيانات أنظمة الصيانة والهندسة كبيرة الحجم التي تحتاج إلى استجابة الفلاش.' } }
      ],
      value: [
        { en: 'Engineers work on the full history of each engine, without waiting for data to be restored', ar: 'يعمل المهندسون على التاريخ الكامل لكل محرك، دون انتظار استعادة البيانات' },
        { en: 'Lower power and floor space than spinning disk for the same data', ar: 'استهلاك أقل للطاقة والمساحة مقارنة بالأقراص الدوارة للبيانات نفسها' }
      ],
      note: { en: 'Maintenance decisions are made by the airline’s certified engineers; Everpure provides the data infrastructure.', ar: 'تُتخذ قرارات الصيانة من قبل المهندسين المعتمدين لدى الناقل؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'baggage-cargo', icon: 'pin', kind: 'proposed', products: ['flasharray-x', 'flasharray-c', 'pure1'],
      title: { en: 'Baggage and cargo tracking', ar: 'تتبع الأمتعة والشحنات' },
      summary: { en: 'Every scan of every bag and shipment recorded the moment it happens, and kept for claims and analysis.', ar: 'كل مسح لكل حقيبة وشحنة يُسجَّل لحظة حدوثه، ويُحفظ للمطالبات والتحليل.' },
      challenge: { en: 'Bags and shipments are scanned at each handover, from acceptance to arrival. Transfers leave minutes to act, so tracking data has to be written and shared immediately.', ar: 'تُمسح الأمتعة والشحنات عند كل عملية تسليم، من القبول إلى الوصول. ولا تترك عمليات التحويل سوى دقائق للتصرف، لذا يجب كتابة بيانات التتبع ومشاركتها فوراً.' },
      requirements: [
        { en: 'Fast writes for a constant stream of scan events', ar: 'كتابة سريعة لتدفق مستمر من أحداث المسح' },
        { en: 'Room to keep event history for claims and performance analysis', ar: 'سعة للاحتفاظ بسجل الأحداث للمطالبات وتحليل الأداء' },
        { en: 'Visibility of capacity as volumes grow', ar: 'رؤية واضحة للسعة مع نمو الأحجام' }
      ],
      fit: [
        { p: 'flasharray-x', how: { en: 'Runs the tracking and handling databases that record each scan as it happens.', ar: 'يشغّل قواعد بيانات التتبع والمناولة التي تسجّل كل مسح لحظة حدوثه.' } },
        { p: 'flasharray-c', how: { en: 'Keeps the growing event history online for claims and analysis.', ar: 'يُبقي سجل الأحداث المتنامي متاحاً للمطالبات والتحليل.' } },
        { p: 'pure1', how: { en: 'Monitors performance and capacity across both platforms.', ar: 'يراقب الأداء والسعة عبر المنصتين.' } }
      ],
      value: [
        { en: 'Handlers and passengers see each bag’s last scan without delay', ar: 'يرى العاملون في المناولة والمسافرون آخر مسح لكل حقيبة دون تأخير' },
        { en: 'One history for operations, claims and partners', ar: 'سجل واحد للعمليات والمطالبات والشركاء' }
      ] },

    { id: 'transit-ticketing', icon: 'hub', kind: 'proposed', portworx: true, products: ['portworx', 'flasharray-x', 'safemode'],
      title: { en: 'Public transport and rail operations and ticketing', ar: 'تشغيل النقل العام والسكك الحديدية وأنظمة التذاكر' },
      summary: { en: 'Real-time vehicle data, journey planning and fare systems on resilient, cloud-native infrastructure.', ar: 'بيانات المركبات اللحظية وتخطيط الرحلات وأنظمة الأجرة على بنية سحابية أصلية ومرنة.' },
      challenge: { en: 'Metro, rail and bus operators publish live locations and schedules to riders and process fares on every journey. Many of these services now run as containers, and fare data cannot be lost.', ar: 'ينشر مشغلو المترو والسكك الحديدية والحافلات المواقع والجداول اللحظية للركاب، ويعالجون الأجرة في كل رحلة. ويعمل كثير من هذه الخدمات اليوم في حاويات، ولا يجوز فقدان بيانات الأجرة.' },
      requirements: [
        { en: 'Persistent data and recovery for operations and fare services on Kubernetes', ar: 'بيانات دائمة وتعافٍ لخدمات التشغيل والأجرة على Kubernetes' },
        { en: 'Low latency for location updates and transactions', ar: 'زمن استجابة منخفض لتحديثات المواقع والمعاملات' },
        { en: 'Immutable recovery points for fare and account data', ar: 'نقاط استعادة غير قابلة للتغيير لبيانات الأجرة والحسابات' }
      ],
      fit: [
        { p: 'portworx', how: { en: 'Provides persistent volumes, backup and disaster recovery for the operator’s services on Kubernetes.', ar: 'يوفر وحدات تخزين دائمة ونسخاً احتياطياً وتعافياً من الكوارث لخدمات المشغّل على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Runs the fare and operations databases on low-latency all-flash storage.', ar: 'يشغّل قواعد بيانات الأجرة والتشغيل على تخزين فلاش بالكامل منخفض زمن الاستجابة.' } },
        { p: 'safemode', how: { en: 'Keeps immutable snapshots of fare and account data.', ar: 'يحتفظ بلقطات غير قابلة للتغيير لبيانات الأجرة والحسابات.' } }
      ],
      value: [
        { en: 'Riders get current information on every channel', ar: 'يحصل الركاب على معلومات محدّثة عبر جميع القنوات' },
        { en: 'Ticketing services recover with their data after an incident', ar: 'تتعافى خدمات التذاكر مع بياناتها بعد أي حادث' }
      ] },

    { id: 'ai-ops', icon: 'aispark', kind: 'proposed', portworx: true, products: ['flashblade-s', 'portworx', 'flasharray-x'],
      title: { en: 'Predictive analytics and AI for operations', ar: 'التحليلات التنبؤية والذكاء الاصطناعي للعمليات' },
      summary: { en: 'The data pipelines behind the organisation’s own models for delays, demand and maintenance.', ar: 'مسارات البيانات التي تعتمد عليها نماذج المؤسسة الخاصة بالتأخير والطلب والصيانة.' },
      challenge: { en: 'Airlines, airports and operators train models, for example to anticipate delays, passenger flows or component wear, on years of operational and sensor data.', ar: 'تدرّب شركات الطيران والمطارات والمشغلون نماذج، مثل التنبؤ بالتأخير أو تدفق المسافرين أو تآكل المكونات، على سنوات من البيانات التشغيلية وبيانات الحساسات.' },
      requirements: [
        { en: 'Throughput that keeps GPUs busy during training', ar: 'إنتاجية تُبقي وحدات معالجة الرسوميات مشغولة أثناء التدريب' },
        { en: 'Controlled, versioned copies of training data', ar: 'نسخ مضبوطة ومرقّمة من بيانات التدريب' },
        { en: 'Data services for the machine learning platform on Kubernetes', ar: 'خدمات بيانات لمنصة تعلم الآلة على Kubernetes' }
      ],
      fit: [
        { p: 'flashblade-s', how: { en: 'Feeds training and evaluation data to the GPU servers.', ar: 'يغذي خوادم وحدات معالجة الرسوميات ببيانات التدريب والتقييم.' } },
        { p: 'portworx', how: { en: 'Provides persistent data, backup and recovery for the machine learning platform on Kubernetes.', ar: 'يوفر البيانات الدائمة والنسخ الاحتياطي والتعافي لمنصة تعلم الآلة على Kubernetes.' } },
        { p: 'flasharray-x', how: { en: 'Provides instant, space-efficient copies of operational databases for model testing.', ar: 'يوفر نسخاً فورية وموفرة للمساحة من قواعد البيانات التشغيلية لاختبار النماذج.' } }
      ],
      value: [
        { en: 'Models are trained on the full operational history, where the data already is', ar: 'تُدرَّب النماذج على التاريخ التشغيلي الكامل، حيث توجد البيانات أصلاً' },
        { en: 'Training runs are not held back by data access', ar: 'لا يتأخر التدريب بسبب الوصول إلى البيانات' }
      ],
      note: { en: 'The models and their use are the organisation’s; Everpure provides the data infrastructure.', ar: 'النماذج واستخدامها تعود إلى المؤسسة؛ وتوفر Everpure بنية البيانات.' } },

    { id: 'cyber-resilience', icon: 'shield', kind: 'proposed', products: ['safemode', 'fusion', 'pure1'],
      title: { en: 'Cyber resilience and continuity of transport systems', ar: 'المرونة السيبرانية واستمرارية أنظمة النقل' },
      summary: { en: 'Recovery points an attacker cannot change, for every operational system.', ar: 'نقاط استعادة لا يستطيع المهاجم تغييرها، لكل الأنظمة التشغيلية.' },
      challenge: { en: 'If ransomware reaches operational systems, flights and services stop. The organisation must restore quickly, from data it can trust.', ar: 'إذا وصلت برامج الفدية إلى الأنظمة التشغيلية توقفت الرحلات والخدمات. ويجب أن تتعافى المؤسسة بسرعة، من بيانات يمكنها الوثوق بها.' },
      requirements: [
        { en: 'Immutable recovery points for every critical data set', ar: 'نقاط استعادة غير قابلة للتغيير لكل مجموعة بيانات حيوية' },
        { en: 'Fast restore at scale', ar: 'استعادة سريعة على نطاق واسع' },
        { en: 'The same protection policies on every site and array', ar: 'سياسات الحماية نفسها في كل موقع وكل مصفوفة' }
      ],
      fit: [
        { p: 'safemode', how: { en: 'Takes snapshots that cannot be erased, altered or encrypted, and restores from them at scale.', ar: 'يلتقط لقطات لا يمكن محوها أو تعديلها أو تشفيرها، ويستعيد منها على نطاق واسع.' } },
        { p: 'fusion', how: { en: 'Applies the protection policies consistently across arrays and sites, so no critical data set is left out.', ar: 'يطبق سياسات الحماية بشكل موحد عبر المصفوفات والمواقع، فلا تُستثنى أي مجموعة بيانات حيوية.' } },
        { p: 'pure1', how: { en: 'Gives the operations team one view of the storage estate during an incident.', ar: 'يمنح فريق العمليات رؤية موحدة لبيئة التخزين أثناء الحادث.' } }
      ],
      value: [
        { en: 'A clean copy is always available, whatever the attacker changed', ar: 'تتوفر دائماً نسخة سليمة، مهما غيّر المهاجم' },
        { en: 'Shorter disruption to flights and services after an incident', ar: 'تعطل أقصر للرحلات والخدمات بعد أي حادث' }
      ] }
  ];

  /* ------------------------------------------------------------------ tab 3: illustrative architecture (one flagship scenario)
     Coordinates are in a 1000 × 560 box (mirrored in Arabic). Kinds: source, app (organisation or partner),
     everpure, portworx, protect, human. Steps light edges [from, to]; nothing moves unless a step is played. */
  const ARCHITECTURE = {
    kind: 'illustrative',
    title: { en: 'A delayed arrival at a hub airport: the data path behind the turnaround', ar: 'رحلة متأخرة في مطار محوري: مسار البيانات خلف تجهيز الطائرة' },
    scenario: { en: 'An inbound flight is running late at a busy hub. Follow the data as the stand is reassigned, bags and services are re-planned, engine data is analysed, and everything is protected.', ar: 'رحلة قادمة متأخرة عن موعدها في مطار محوري مزدحم. تابع البيانات أثناء إعادة تخصيص موقف الطائرة وإعادة تخطيط الأمتعة والخدمات وتحليل بيانات المحرك، وكيف يُحمى كل ذلك.' },
    nodes: [
      { id: 'flights', kind: 'source', x: 150, y: 70, icon: 'radar', name: { en: 'Flight movements', ar: 'حركة الرحلات' },
        role: { en: 'Schedules and live arrival estimates from the airline and air navigation.', ar: 'الجداول وتقديرات الوصول اللحظية من شركة الطيران والملاحة الجوية.' },
        holds: { en: 'Schedule, estimated and actual times', ar: 'الجدول والأوقات المقدّرة والفعلية' } },
      { id: 'bags', kind: 'source', x: 500, y: 70, icon: 'pin', name: { en: 'Baggage and ground handling', ar: 'الأمتعة والخدمات الأرضية' },
        role: { en: 'Bag scans and ground handling milestones at each handover.', ar: 'مسح الأمتعة ومراحل الخدمات الأرضية عند كل عملية تسليم.' },
        holds: { en: 'Scan events, task status', ar: 'أحداث المسح وحالة المهام' } },
      { id: 'aircraft', kind: 'source', x: 850, y: 70, icon: 'plane', name: { en: 'Aircraft and engine data', ar: 'بيانات الطائرة والمحرك' },
        role: { en: 'Sensor data downloaded from the aircraft after it lands.', ar: 'بيانات الحساسات التي تُنزَّل من الطائرة بعد هبوطها.' },
        holds: { en: 'Engine and system parameters', ar: 'مؤشرات المحرك والأنظمة' } },
      { id: 'aodb', kind: 'app', x: 150, y: 215, icon: 'grid', name: { en: 'AODB and resource management', ar: 'قاعدة البيانات التشغيلية وإدارة الموارد' },
        role: { en: 'The airport’s systems plan stands, gates, belts and staff against the latest flight times.', ar: 'تخطط أنظمة المطار مواقف الطائرات والبوابات والسيور والموظفين وفق أحدث أوقات الرحلات.' },
        holds: { en: 'Reads and writes the operational plan', ar: 'تقرأ الخطة التشغيلية وتكتبها' } },
      { id: 'turn', kind: 'app', x: 500, y: 215, icon: 'cube', name: { en: 'Turnaround and passenger services', ar: 'تجهيز الطائرة وخدمات المسافرين' },
        role: { en: 'The airline’s and handlers’ cloud-native services on Kubernetes: turnaround tasks, bag reconciliation and passenger notifications.', ar: 'خدمات سحابية أصلية لدى الناقل ومقدمي الخدمات الأرضية على Kubernetes: مهام التجهيز ومطابقة الأمتعة وإشعارات المسافرين.' },
        holds: { en: 'Task, bag and notification data', ar: 'بيانات المهام والأمتعة والإشعارات' } },
      { id: 'mro', kind: 'app', x: 850, y: 215, icon: 'analytics', name: { en: 'Maintenance engineering analytics', ar: 'التحليلات الهندسية للصيانة' },
        role: { en: 'The airline’s engineering tools compare engine data with the fleet history.', ar: 'تقارن أدوات الهندسة لدى الناقل بيانات المحرك بتاريخ الأسطول.' },
        holds: { en: 'Reads sensor history, writes findings', ar: 'تقرأ تاريخ الحساسات وتكتب النتائج' } },
      { id: 'manager', kind: 'human', x: 325, y: 140, icon: 'user', name: { en: 'Airport duty manager', ar: 'مدير المناوبة في المطار' },
        role: { en: 'Reviews the proposed changes with the airline and makes the decision.', ar: 'يراجع التغييرات المقترحة مع الناقل ويتخذ القرار.' },
        holds: { en: 'Sees the plan the applications present', ar: 'يطّلع على الخطة كما تعرضها التطبيقات' } },
      { id: 'fa', kind: 'everpure', x: 150, y: 365, icon: 'stack', name: { en: 'FlashArray//X', ar: 'FlashArray//X' }, products: ['flasharray-x'],
        sub: { en: 'Operational databases', ar: 'قواعد البيانات التشغيلية' },
        role: { en: 'Low-latency block storage for the AODB, flight and baggage databases, replicated synchronously to a second site.', ar: 'تخزين كتل منخفض زمن الاستجابة لقاعدة البيانات التشغيلية وقواعد بيانات الرحلات والأمتعة، مع نسخ متماثل متزامن إلى موقع ثانٍ.' },
        holds: { en: 'Operational plan, flight and baggage records', ar: 'الخطة التشغيلية وسجلات الرحلات والأمتعة' } },
      { id: 'px', kind: 'portworx', x: 500, y: 365, icon: 'cube', name: { en: 'Portworx', ar: 'Portworx' }, products: ['portworx'],
        sub: { en: 'Kubernetes data services', ar: 'خدمات بيانات Kubernetes' },
        role: { en: 'Persistent volumes, backup and disaster recovery for the services on Kubernetes.', ar: 'وحدات تخزين دائمة ونسخ احتياطي وتعافٍ من الكوارث للخدمات العاملة على Kubernetes.' },
        holds: { en: 'Container volumes and their backups', ar: 'وحدات تخزين الحاويات ونسخها الاحتياطية' } },
      { id: 'fb', kind: 'everpure', x: 850, y: 365, icon: 'layers', name: { en: 'FlashBlade//S', ar: 'FlashBlade//S' }, products: ['flashblade-s'],
        sub: { en: 'Sensor, analytics and AI data', ar: 'بيانات الحساسات والتحليل والذكاء الاصطناعي' },
        role: { en: 'Unified file and object storage for sensor history, analytics, AI training data and backups.', ar: 'تخزين موحد للملفات والكائنات لتاريخ الحساسات والتحليلات وبيانات تدريب الذكاء الاصطناعي والنسخ الاحتياطية.' },
        holds: { en: 'Engine data, analytics, backups', ar: 'بيانات المحركات والتحليلات والنسخ الاحتياطية' } },
      { id: 'safemode', kind: 'protect', x: 500, y: 490, icon: 'shield', name: { en: 'SafeMode snapshots', ar: 'لقطات SafeMode' }, products: ['safemode'],
        role: { en: 'Immutable recovery points that cannot be erased, altered or encrypted.', ar: 'نقاط استعادة غير قابلة للتغيير لا يمكن محوها أو تعديلها أو تشفيرها.' },
        holds: { en: 'Point-in-time copies of every protected data set', ar: 'نسخ لحظية من كل مجموعة بيانات محمية' } },
      { id: 'dr', kind: 'protect', x: 150, y: 490, icon: 'sites', name: { en: 'Second site', ar: 'الموقع الثاني' }, products: ['flasharray-x', 'fusion'],
        role: { en: 'A synchronous replica, so operations continue without data loss if the first site fails.', ar: 'نسخة متماثلة متزامنة، فتستمر العمليات دون فقدان البيانات إذا تعطل الموقع الأول.' },
        holds: { en: 'Replica of the operational databases', ar: 'نسخة متماثلة من قواعد البيانات التشغيلية' } }
    ],
    steps: [
      { edges: [['flights', 'aodb']], text: { en: 'The inbound flight’s estimated arrival moves back by 40 minutes. The new time reaches the airport’s operational database.', ar: 'يتأخر الوقت المقدّر لوصول الرحلة 40 دقيقة، ويصل الوقت الجديد إلى قاعدة البيانات التشغيلية للمطار.' } },
      { edges: [['aodb', 'fa'], ['fa', 'aodb']], text: { en: 'Resource management recalculates stands, gates and staff, reading and writing the plan on FlashArray//X. Many flights change at once, so every update has to be fast.', ar: 'تعيد إدارة الموارد حساب مواقف الطائرات والبوابات والموظفين، فتقرأ الخطة وتكتبها على FlashArray//X. تتغير رحلات كثيرة في اللحظة نفسها، لذا يجب أن يكون كل تحديث سريعاً.' } },
      { edges: [['aodb', 'manager'], ['manager', 'turn']], text: { en: 'The system proposes a new stand. The duty manager reviews it with the airline and decides; the applications and storage support the decision, they do not make it.', ar: 'يقترح النظام موقفاً جديداً للطائرة، فيراجعه مدير المناوبة مع الناقل ويتخذ القرار. تدعم التطبيقات والتخزين القرار ولا تتخذه.' } },
      { edges: [['bags', 'turn'], ['turn', 'px']], text: { en: 'Bag scans and ground handling tasks update the turnaround services on Kubernetes, which re-plan transfers and notify passengers. Portworx gives them persistent volumes.', ar: 'تُحدّث عمليات مسح الأمتعة ومهام الخدمات الأرضية خدمات التجهيز على Kubernetes، التي تعيد تخطيط التحويلات وتُبلغ المسافرين. ويوفر لها Portworx وحدات تخزين دائمة.' } },
      { edges: [['px', 'fa'], ['turn', 'aodb']], text: { en: 'Portworx places the container volumes on FlashArray//X, and turnaround milestones flow back to the operational plan.', ar: 'يضع Portworx وحدات تخزين الحاويات على FlashArray//X، وتعود مراحل التجهيز إلى الخطة التشغيلية.' } },
      { edges: [['aircraft', 'mro'], ['mro', 'fb']], text: { en: 'After landing, engine data is downloaded and the airline’s engineering tools compare it with the fleet history on FlashBlade//S. Certified engineers decide on any inspection.', ar: 'بعد الهبوط تُنزَّل بيانات المحرك، وتقارنها أدوات الهندسة لدى الناقل بتاريخ الأسطول على FlashBlade//S. ويقرر المهندسون المعتمدون أي فحص لازم.' } },
      { edges: [['fa', 'dr']], text: { en: 'Every change to the operational plan is replicated synchronously to the second site, so nothing is lost if a site fails.', ar: 'يُنسخ كل تغيير في الخطة التشغيلية بشكل متزامن إلى الموقع الثاني، فلا يُفقد شيء إذا تعطل أحد المواقع.' } },
      { edges: [['fa', 'safemode'], ['fb', 'safemode'], ['px', 'fb']], text: { en: 'SafeMode keeps immutable snapshots, and Portworx backs up the containerized services to object storage. After an attack, systems are restored from copies the attacker could not change.', ar: 'يحتفظ SafeMode بلقطات غير قابلة للتغيير، وينسخ Portworx الخدمات المعبأة في حاويات احتياطياً إلى تخزين الكائنات. وبعد أي هجوم، تُستعاد الأنظمة من نسخ لم يتمكن المهاجم من تغييرها.' } }
    ]
  };

  /* ------------------------------------------------------------------ tab 4: documented customer implementations (adjacent transportation and travel) */
  const STORIES = [
    { id: 'ardot', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'Arkansas Department of Transportation (ARDOT)', ar: 'وزارة النقل في ولاية أركنساس (ARDOT)' },
      title: { en: 'Reliable infrastructure for 24/7 traffic management and emergency response', ar: 'بنية تحتية موثوقة لإدارة حركة المرور والاستجابة للطوارئ على مدار الساعة' },
      products: ['evergreen-one', 'flasharray-c', 'flasharray-x', 'flashblade-e', 'flashblade-s', 'safemode'],
      productsNote: { en: 'Listed on the story as Evergreen//One, FlashArray//C, FlashArray//X, FlashBlade//E and FlashBlade//S; the text also describes FlashArray with SafeMode Snapshots.', ar: 'مدرجة في القصة: Evergreen//One وFlashArray//C وFlashArray//X وFlashBlade//E وFlashBlade//S؛ ويذكر النص أيضاً FlashArray مع لقطات SafeMode.' },
      challenge: { en: 'Critical traffic management systems run 24/7. Legacy disaster recovery was slow, costly and complicated, growing cyber threats demanded immutable backups, and IT costs were hard to forecast.', ar: 'تعمل أنظمة إدارة حركة المرور الحيوية على مدار الساعة. وكان التعافي من الكوارث القديم بطيئاً ومكلفاً ومعقداً، وتطلبت التهديدات السيبرانية المتزايدة نسخاً احتياطية غير قابلة للتغيير، وكان التنبؤ بتكاليف تقنية المعلومات صعباً.' },
      solution: { en: 'Evergreen//One for storage as a service and disaster recovery as a service, with FlashArray and SafeMode Snapshots, and FlashBlade//S for backups and analytics, including road sensor and drone imagery data.', ar: 'Evergreen//One للتخزين كخدمة وللتعافي من الكوارث كخدمة، مع FlashArray ولقطات SafeMode، وFlashBlade//S للنسخ الاحتياطية والتحليلات، بما في ذلك بيانات حساسات الطرق وصور الطائرات المسيّرة.' },
      results: [
        { en: 'Zero support tickets opened since the Everpure deployment', ar: 'صفر طلبات دعم منذ نشر Everpure', src: 'ep-ardot' },
        { en: 'Disaster recovery time under four hours for critical systems', ar: 'زمن تعافٍ من الكوارث أقل من أربع ساعات للأنظمة الحيوية', src: 'ep-ardot' },
        { en: 'Millions of dollars saved by eliminating the need for a second data center', ar: 'توفير ملايين الدولارات بالاستغناء عن مركز بيانات ثانٍ', src: 'ep-ardot' },
        { en: 'All maintenance and upgrades are nondisruptive, performed during business hours', ar: 'جميع أعمال الصيانة والترقيات تتم دون انقطاع وخلال ساعات العمل', src: 'ep-ardot' }
      ],
      relevance: { en: 'A transport authority running always-on operational systems, camera and sensor data, and immutable recovery: the pattern of airport operations and cyber resilience here.', ar: 'جهة نقل تشغّل أنظمة تشغيلية تعمل دون توقف وبيانات كاميرات وحساسات وتعافياً من نسخ غير قابلة للتغيير، وهو نمط عمليات المطارات والمرونة السيبرانية هنا.' },
      src: ['ep-ardot'] },

    { id: 'via', kind: 'documented', region: { en: 'North America', ar: 'أمريكا الشمالية' },
      customer: { en: 'VIA Metropolitan Transit', ar: 'VIA Metropolitan Transit' },
      title: { en: 'Reliable mass transit data for riders across every channel', ar: 'بيانات موثوقة للنقل العام تصل إلى الركاب عبر كل القنوات' },
      products: ['flasharray-x', 'evergreen-forever'],
      productsNote: { en: 'Listed on the story as FlashArray and the Evergreen Storage subscription model.', ar: 'مدرجة في القصة: FlashArray ونموذج الاشتراك Evergreen Storage.' },
      challenge: { en: 'Smart transit services in San Antonio depend on fast, accurate schedule and location data for riders, and on internal systems that must keep running through upgrades.', ar: 'تعتمد خدمات النقل الذكي في سان أنطونيو على بيانات جداول ومواقع سريعة ودقيقة للركاب، وعلى أنظمة داخلية يجب أن تستمر في العمل أثناء الترقيات.' },
      solution: { en: 'Critical systems run on FlashArray, delivering schedules and GPS locations to riders across channels and supporting VDI, payroll and other internal systems, with storage upgrades under the Evergreen Storage subscription model.', ar: 'تعمل الأنظمة الحيوية على FlashArray، فتوصل الجداول ومواقع GPS إلى الركاب عبر القنوات، وتدعم البيئات الافتراضية لأجهزة المستخدمين والرواتب وأنظمة داخلية أخرى، مع ترقيات التخزين ضمن نموذج الاشتراك Evergreen Storage.' },
      results: [
        { en: 'Supports nearly 100,000 rides each day by delivering schedules and GPS locations to riders across channels', ar: 'يدعم قرابة 100,000 رحلة يومياً بإيصال الجداول ومواقع GPS إلى الركاب عبر القنوات', src: 'ep-via' },
        { en: 'Collects millions of data points every day from hundreds of buses and vans', ar: 'يجمع ملايين نقاط البيانات يومياً من مئات الحافلات والمركبات', src: 'ep-via' },
        { en: 'Captures GPS data every six seconds, up from data refreshing every few minutes', ar: 'يلتقط بيانات GPS كل ست ثوانٍ، بعد أن كان تحديث البيانات يتم كل بضع دقائق', src: 'ep-via' },
        { en: 'Completed a non-disruptive storage upgrade with minimal time and resources', ar: 'أنجز ترقية للتخزين دون انقطاع وبأقل وقت وموارد', src: 'ep-via' }
      ],
      relevance: { en: 'A public transport operator serving live vehicle data to riders on every channel: the pattern of the public transport and passenger digital use cases here.', ar: 'مشغّل نقل عام يقدّم بيانات المركبات اللحظية للركاب عبر كل القنوات، وهو نمط حالات النقل العام والخدمات الرقمية للمسافرين هنا.' },
      src: ['ep-via'] },

    { id: 'despegar', kind: 'documented', region: { en: 'Latin America', ar: 'أمريكا اللاتينية' },
      customer: { en: 'Despegar.com', ar: 'Despegar.com' },
      title: { en: 'Faster releases and sub-millisecond latency for an online travel platform', ar: 'إصدارات أسرع وزمن استجابة أقل من جزء من الألف من الثانية لمنصة سفر إلكترونية' },
      products: [],
      productsNote: { en: 'The story refers to “integrated Everpure arrays” with a KVM OpenStack platform, supporting Oracle, MySQL and Cassandra databases; it does not name a product model.', ar: 'تشير القصة إلى “مصفوفات Everpure المتكاملة” مع منصة KVM OpenStack، لدعم قواعد بيانات Oracle وMySQL وCassandra؛ ولا تذكر طراز المنتج.' },
      challenge: { en: 'Latin America’s leading travel website, where customers book airline tickets, hotels and more, had to add features continually. An aging infrastructure limited new applications, and rising storage latency threatened the responsiveness of the website.', ar: 'كان على موقع السفر الرائد في أمريكا اللاتينية، حيث يحجز العملاء تذاكر الطيران والفنادق وغيرها، أن يضيف ميزات باستمرار. وكانت البنية القديمة تحدّ من التطبيقات الجديدة، وهدد ارتفاع زمن استجابة التخزين سرعة استجابة الموقع.' },
      solution: { en: 'A new KVM OpenStack-based infrastructure with integrated Everpure arrays, supporting the company’s Oracle, MySQL and Cassandra databases.', ar: 'بنية تحتية جديدة قائمة على KVM OpenStack مع مصفوفات Everpure متكاملة، تدعم قواعد بيانات Oracle وMySQL وCassandra لدى الشركة.' },
      results: [
        { en: 'Updates and new application deployments increased from 3 to 5 a week to 2,000', ar: 'ارتفعت التحديثات ونشر التطبيقات الجديدة من 3 إلى 5 أسبوعياً إلى 2,000', src: 'ep-despegar' },
        { en: 'Latencies slashed from 50 ms to less than 1 ms', ar: 'انخفض زمن الاستجابة من 50 جزءاً من الألف من الثانية إلى أقل من جزء واحد', src: 'ep-despegar' },
        { en: 'Data center space allocated to storage streamlined by 45%', ar: 'تقلّصت مساحة مركز البيانات المخصصة للتخزين بنسبة 45%', src: 'ep-despegar' }
      ],
      relevance: { en: 'A travel platform selling airline tickets, where customer-facing services must stay fast while features change constantly: the pattern of passenger digital services here.', ar: 'منصة سفر تبيع تذاكر الطيران، يجب أن تبقى خدماتها للعملاء سريعة مع تغيّر الميزات باستمرار، وهو نمط الخدمات الرقمية للمسافرين هنا.' },
      src: ['ep-despegar'] }
  ];

  /* ------------------------------------------------------------------ tab 5: indicative outlook */
  const OUTLOOK = [
    { h: 'near', kind: 'indicative', title: { en: 'Every bag tracked at every handover', ar: 'تتبع كل حقيبة عند كل عملية تسليم' },
      text: { en: 'IATA Resolution 753 asks airlines to track baggage at a minimum of four points, from acceptance to arrival, and to share that data.', ar: 'يطلب قرار إياتا رقم 753 من شركات الطيران تتبع الأمتعة في أربع نقاط على الأقل، من القبول إلى الوصول، ومشاركة هذه البيانات.' },
      data: { en: 'More tracking events, written in real time and shared between airlines and airports.', ar: 'مزيد من أحداث التتبع تُكتب لحظياً وتُشارك بين شركات الطيران والمطارات.' }, src: ['iata-baggage-tracking'] },
    { h: 'mid', kind: 'indicative', title: { en: 'Predictive maintenance across the fleet', ar: 'صيانة تنبؤية على مستوى الأسطول' },
      text: { en: 'More engine and component data analysed after every flight, to plan maintenance before faults cause delays.', ar: 'تحليل مزيد من بيانات المحركات والمكونات بعد كل رحلة، لتخطيط الصيانة قبل أن تتسبب الأعطال في التأخير.' },
      data: { en: 'Sensor history kept for the life of each aircraft and available to analytics at speed.', ar: 'تاريخ حساسات محفوظ طوال عمر كل طائرة، ومتاح للتحليل بسرعة.' } },
    { h: 'mid', kind: 'indicative', title: { en: 'AI-assisted disruption recovery, under human control', ar: 'تعافٍ من الاضطرابات بمساعدة الذكاء الاصطناعي، تحت إشراف بشري' },
      text: { en: 'Operations centres use more AI to propose recovery plans for aircraft, crews and passengers, with controllers making the decisions.', ar: 'تستخدم مراكز العمليات الذكاء الاصطناعي بشكل أكبر لاقتراح خطط التعافي للطائرات والطواقم والمسافرين، مع بقاء القرار للمراقبين.' },
      data: { en: 'AI-ready pipelines that combine operational and historic data without copying it between silos.', ar: 'مسارات بيانات جاهزة للذكاء الاصطناعي تجمع البيانات التشغيلية والتاريخية دون نسخها بين الجزر المنفصلة.' } },
    { h: 'long', kind: 'indicative', title: { en: 'Connected, multimodal journeys', ar: 'رحلات متصلة متعددة الوسائط' },
      text: { en: 'Air, rail and urban transport planned and ticketed as one journey for the traveller.', ar: 'تخطيط النقل الجوي والسكك الحديدية والنقل الحضري وإصدار تذاكرها كرحلة واحدة للمسافر.' },
      data: { en: 'Secure data exchange between operators, with each keeping control of its own data.', ar: 'تبادل آمن للبيانات بين المشغلين، مع احتفاظ كل منهم بالتحكم في بياناته.' } }
  ];

  return {
    id: 'aviation', reviewed: '2026-12-03',
    intro: {
      en: 'Airlines, airports and transport operators move passengers and cargo around the clock, and every movement runs on data. The applications and decisions are the organisation’s own; Everpure provides the data infrastructure underneath them: fast, always available, protected and ready for AI.',
      ar: 'تنقل شركات الطيران والمطارات ومشغلو النقل المسافرين والشحنات على مدار الساعة، وكل حركة تعتمد على البيانات. التطبيقات والقرارات ملك للمؤسسة نفسها؛ وتوفر Everpure بنية البيانات التي تعمل عليها: سريعة ومتاحة دائماً ومحمية وجاهزة للذكاء الاصطناعي.'
    },
    storiesScope: 'adjacent', // no published Everpure implementation at an airline or airport was found
    storiesNote: {
      en: 'No published Everpure implementation at an airline or airport was found. The stories below come from adjacent transportation and travel organisations: a state transportation department, a public transit operator and an online travel company.',
      ar: 'لم يُعثر على تطبيق منشور لـ Everpure لدى شركة طيران أو مطار. وتأتي القصص أدناه من مؤسسات مجاورة في النقل والسفر: وزارة نقل في إحدى الولايات، ومشغّل نقل عام، وشركة سفر إلكترونية.'
    },
    sources: SOURCES, stats: STATS, challenges: CHALLENGES, useCases: USE_CASES, architecture: ARCHITECTURE, stories: STORIES, outlook: OUTLOOK
  };
});
