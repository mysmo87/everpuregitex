/* =====================================================================
   EVERPURE EXPERIENCE: LEARNING PATH 03, CLOUD-NATIVE & KUBERNETES
   (endorsed "Portworx by Everpure")

   Content for the learning template (learning.js): four modules (virtual machines to
   containers, Kubernetes concepts, stateful applications and persistent storage, Portworx),
   one illustrative scenario (a stateful pod's node fails and a replicated persistent volume
   supports recovery), a three-question knowledge check and official resources.

   - Product statements come from official pages fetched on 3 December 2026:
     everpuredata.com (Portworx Kubernetes Storage, What Are Containers?, What Is Kubernetes?)
     and portworx.com (Portworx Enterprise, Portworx Backup, Portworx Disaster Recovery,
     FlashArray + Portworx and two Knowledge Hub articles). docs.portworx.com could not be fetched from this environment and is not cited.
   - General concepts (virtual machines, containers, Kubernetes, PV, PVC, StorageClass, CSI)
     follow upstream Kubernetes behaviour and need no product source.
   - The scenario is illustrative: not a customer deployment or a reference architecture.
     Recovery depends on replication settings, StorageClass, application design and cluster
     capacity; wording stays conditional ("can", "with replication configured").
   - Kubernetes, the applications and the compute belong to the organisation and its partners;
     Portworx by Everpure and Everpure provide the data layer only. No guarantees, no recovery
     times, no certification language, British spelling, no em dashes.
   ===================================================================== */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.EP_PATH_CONTENT = root.EP_PATH_CONTENT || {}; const c = factory(); root.EP_PATH_CONTENT[c.id] = c; }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SOURCES = {
    'ep-portworx': {
      title: { en: 'Portworx Kubernetes Storage', ar: 'Portworx لتخزين Kubernetes' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Overview of the Portworx platform: Enterprise, Edge, Backup and DR, supported platforms and FlashArray.', ar: 'نظرة عامة على منصة Portworx: Enterprise وEdge وBackup وDR، والمنصات المدعومة، والتكامل مع FlashArray.' },
      url: 'https://www.everpuredata.com/products/kubernetes-data-management.html', type: 'product', checked: '2026-12-03'
    },
    'ep-containers': {
      title: { en: 'What Are Containers?', ar: 'ما هي الحاويات؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Explainer on containers, and how they compare with virtual machines.', ar: 'شرح مبسّط للحاويات ومقارنتها بالأجهزة الافتراضية.' },
      url: 'https://www.everpuredata.com/knowledge/what-are-containers.html', type: 'guide', checked: '2026-12-03'
    },
    'ep-kubernetes': {
      title: { en: 'What Is Kubernetes?', ar: 'ما هو Kubernetes؟' },
      publisher: { en: 'Everpure', ar: 'Everpure' },
      about: { en: 'Explainer on Kubernetes: control plane, worker nodes, pods, services and declarative configuration.', ar: 'شرح لـ Kubernetes: مستوى التحكم وعُقد العمل وpods والخدمات والتهيئة التصريحية.' },
      url: 'https://www.everpuredata.com/knowledge/what-is-kubernetes.html', type: 'guide', checked: '2026-12-03'
    },
    'px-statefulsets': {
      title: { en: 'Understanding StatefulSets in Kubernetes', ar: 'فهم StatefulSets في Kubernetes' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'Guide to StatefulSets, persistent volumes and claims, with a replicated database example.', ar: 'دليل إلى StatefulSets ووحدات التخزين الدائمة وطلباتها، مع مثال لقاعدة بيانات بنسخ متماثلة.' },
      url: 'https://portworx.com/knowledge-hub/understanding-statefulsets-in-kubernetes/', type: 'guide', checked: '2026-12-03'
    },
    'px-persistent': {
      title: { en: 'Kubernetes Persistent Storage: Definition and Examples', ar: 'التخزين الدائم في Kubernetes: التعريف والأمثلة' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'How persistent volumes, claims and StorageClasses give containers lasting storage.', ar: 'كيف توفّر وحدات التخزين الدائمة وطلباتها وStorageClass تخزيناً يدوم للحاويات.' },
      url: 'https://portworx.com/knowledge-hub/kubernetes-persistent-storage-definition-and-examples/', type: 'guide', checked: '2026-12-03'
    },
    'px-enterprise': {
      title: { en: 'Portworx Enterprise', ar: 'Portworx Enterprise' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'Product page: Kubernetes storage with high availability, automated capacity management and security.', ar: 'صفحة المنتج: تخزين Kubernetes مع إتاحة عالية وإدارة مؤتمتة للسعة وضوابط أمنية.' },
      url: 'https://portworx.com/products/portworx-enterprise/', type: 'product', checked: '2026-12-03'
    },
    'px-backup': {
      title: { en: 'Portworx Backup', ar: 'Portworx Backup' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'Product page: application-aware backup and restore for Kubernetes containers and VMs.', ar: 'صفحة المنتج: نسخ احتياطي واستعادة يراعيان التطبيقات للحاويات والأجهزة الافتراضية على Kubernetes.' },
      url: 'https://portworx.com/products/portworx-backup/', type: 'product', checked: '2026-12-03'
    },
    'px-dr': {
      title: { en: 'Portworx Disaster Recovery', ar: 'Portworx Disaster Recovery' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'Product page: synchronous and asynchronous disaster recovery between Kubernetes clusters.', ar: 'صفحة المنتج: تعافٍ من الكوارث بنمطين متزامن وغير متزامن بين مجموعات Kubernetes.' },
      url: 'https://portworx.com/products/portworx-disaster-recovery/', type: 'product', checked: '2026-12-03'
    },
    'px-flasharray': {
      title: { en: 'FlashArray + Portworx', ar: 'FlashArray مع Portworx' },
      publisher: { en: 'Portworx by Everpure', ar: 'Portworx من Everpure' },
      about: { en: 'How Portworx provisions FlashArray volumes for containers, VMs and AI workloads on Kubernetes.', ar: 'كيف يهيّئ Portworx وحدات تخزين FlashArray للحاويات والأجهزة الافتراضية وأحمال الذكاء الاصطناعي على Kubernetes.' },
      url: 'https://portworx.com/solutions/pure-flasharray-portworx-data-platform/', type: 'product', checked: '2026-12-03'
    }
  };

  /* ------------------------------------------------------------------ hero */
  const INTRO = {
    en: 'Discover how applications moved from virtual machines to containers, how Kubernetes runs them, and how stateful applications keep their data when pods move.',
    ar: 'اكتشف كيف انتقلت التطبيقات من الأجهزة الافتراضية إلى الحاويات، وكيف يشغّلها Kubernetes، وكيف تحتفظ التطبيقات ذات الحالة ببياناتها عند انتقال الـ pods.'
  };

  const OBJECTIVES = [
    { en: 'Explain how containers differ from virtual machines', ar: 'توضيح الفرق بين الحاويات والأجهزة الافتراضية' },
    { en: 'Describe how Kubernetes keeps applications in their desired state', ar: 'وصف كيف يحافظ Kubernetes على التطبيقات في حالتها المطلوبة' },
    { en: 'Recognise how persistent storage helps stateful apps recover', ar: 'إدراك دور التخزين الدائم في تعافي التطبيقات ذات الحالة' }
  ];

  /* ------------------------------------------------------------------ modules */
  const MODULES = [
    {
      id: 'vms-to-containers', icon: 'container', minutes: 1,
      title: { en: 'From Virtual Machines to Containers', ar: 'من الأجهزة الافتراضية إلى الحاويات' },
      lead: { en: 'Virtual machines made one server act like many. Containers go a step further: they package just the application, so it starts quickly and runs the same everywhere.', ar: 'جعلت الأجهزة الافتراضية الخادم الواحد يعمل كخوادم متعددة. وتذهب الحاويات خطوة أبعد، إذ تحزم التطبيق وحده، فيبدأ بسرعة ويعمل بالطريقة نفسها في أي مكان.' },
      visual: {
        type: 'split',
        left: { en: 'Virtual machines', ar: 'الأجهزة الافتراضية' },
        right: { en: 'Containers', ar: 'الحاويات' },
        items: [
          { icon: 'layers', tone: 'third', label: { en: 'Hypervisor', ar: 'برنامج المحاكاة (Hypervisor)' }, tag: { en: 'Shares the hardware', ar: 'يقسّم العتاد' },
            text: { en: 'Software such as VMware ESXi or KVM divides one physical server into several virtual machines, each with its own share of processor, memory and storage.', ar: 'برمجيات مثل VMware ESXi أو KVM تقسّم الخادم المادي الواحد إلى عدة أجهزة افتراضية، لكل منها حصتها من المعالج والذاكرة والتخزين.' } },
          { icon: 'vm', tone: 'plain', label: { en: 'Full guest OS', ar: 'نظام تشغيل كامل' }, tag: { en: 'One per VM', ar: 'لكل جهاز افتراضي' },
            text: { en: 'Each VM runs its own complete operating system. That gives strong isolation, but uses more memory and storage and takes longer to start.', ar: 'يشغّل كل جهاز افتراضي نظام تشغيل كاملاً خاصاً به. يمنح ذلك عزلاً قوياً، لكنه يستهلك ذاكرة وتخزيناً أكثر ويستغرق وقتاً أطول في الإقلاع.' } },
          { icon: 'briefcase', tone: 'plain', label: { en: 'Where VMs fit', ar: 'مكانة الأجهزة الافتراضية' }, tag: { en: 'Still widely used', ar: 'ما زالت شائعة' },
            text: { en: 'Many applications depend on a specific operating system or were never built for containers, so VMs remain common, often running alongside containers.', ar: 'تعتمد تطبيقات كثيرة على نظام تشغيل بعينه أو لم تُصمَّم للحاويات، لذا تبقى الأجهزة الافتراضية شائعة، وغالباً ما تعمل جنباً إلى جنب مع الحاويات.' } },
          { icon: 'cpu', tone: 'plain', label: { en: 'Shared kernel', ar: 'نواة مشتركة' }, tag: { en: 'One OS, many apps', ar: 'نظام واحد وتطبيقات عدة' },
            text: { en: 'Containers share the host’s operating system kernel and isolate only the application, so they are much lighter than virtual machines.', ar: 'تتشارك الحاويات نواة نظام تشغيل المضيف وتعزل التطبيق وحده، لذا فهي أخف بكثير من الأجهزة الافتراضية.' } },
          { icon: 'container', tone: 'plain', label: { en: 'Container image', ar: 'صورة الحاوية' }, tag: { en: 'Portable package', ar: 'حزمة قابلة للنقل' },
            text: { en: 'The app is packaged with its libraries and settings, so the same image can run on a laptop, in a data centre or in the cloud.', ar: 'يُحزم التطبيق مع مكتباته وإعداداته، فتعمل الصورة نفسها على حاسوب محمول أو في مركز بيانات أو في السحابة.' } },
          { icon: 'spark', tone: 'plain', label: { en: 'Faster releases', ar: 'إصدارات أسرع' }, tag: { en: 'Density and speed', ar: 'كثافة وسرعة' },
            text: { en: 'Containers start quickly and pack densely onto servers, which helps teams ship small changes often and scale parts of an app independently.', ar: 'تبدأ الحاويات بسرعة وتتكدّس بكثافة على الخوادم، ما يساعد الفرق على إطلاق تحديثات صغيرة باستمرار وتوسيع أجزاء التطبيق كلٌّ على حدة.' } }
        ],
        caption: { en: 'Many organisations run both, and Kubernetes can also host VMs through KubeVirt.', ar: 'تشغّل مؤسسات كثيرة النوعين معاً، ويمكن لـ Kubernetes أيضاً استضافة الأجهزة الافتراضية عبر KubeVirt.' }
      },
      points: [
        { en: 'A virtual machine virtualises a whole computer, with its own operating system, on top of a hypervisor.', ar: 'يحاكي الجهاز الافتراضي حاسوباً كاملاً بنظام تشغيله الخاص، فوق برنامج المحاكاة (Hypervisor).' },
        { en: 'A container packages just the app and its dependencies and shares the host’s kernel.', ar: 'تحزم الحاوية التطبيق واعتمادياته فقط، وتتشارك نواة نظام المضيف.' },
        { en: 'Teams adopt containers for portability, density and faster releases; VMs still suit many existing workloads.', ar: 'تتبنى الفرق الحاويات لسهولة نقلها وكثافتها وتسريع الإصدارات، بينما تظل الأجهزة الافتراضية ملائمة لكثير من الأحمال القائمة.' }
      ],
      src: ['ep-containers']
    },
    {
      id: 'kubernetes', icon: 'wheel', minutes: 1,
      title: { en: 'Understanding Kubernetes', ar: 'فهم Kubernetes' },
      lead: { en: 'Kubernetes is open-source software that runs containers across a cluster of machines. You declare the state you want, and Kubernetes keeps working to make the cluster match it.', ar: 'Kubernetes برمجية مفتوحة المصدر تشغّل الحاويات على مجموعة من الأجهزة (cluster). تحدد الحالة التي تريدها، ويعمل Kubernetes باستمرار ليطابق الواقعُ تلك الحالة.' },
      visual: {
        type: 'cards',
        items: [
          { icon: 'wheel', tone: 'third', label: { en: 'Control plane', ar: 'مستوى التحكم' }, tag: { en: 'The brain', ar: 'العقل المدبّر' },
            text: { en: 'Stores the desired state, decides which node runs each pod and runs controllers that react whenever something changes.', ar: 'يحفظ الحالة المطلوبة، ويقرر العقدة التي يعمل عليها كل pod، ويشغّل وحدات تحكم تستجيب لأي تغيير.' } },
          { icon: 'cpu', tone: 'third', label: { en: 'Worker nodes', ar: 'عُقد العمل' }, tag: { en: 'The machines', ar: 'الأجهزة المنفِّذة' },
            text: { en: 'Physical or virtual machines that run the containers. An agent on each node, the kubelet, starts the pods it is given and reports their health.', ar: 'أجهزة مادية أو افتراضية تشغّل الحاويات. ويتولى وكيل على كل عقدة، يُسمى kubelet، تشغيل الـ pods المسندة إليها والإبلاغ عن حالتها.' } },
          { icon: 'pod', tone: 'plain', label: { en: 'Pods', ar: 'Pods' }, tag: { en: 'Smallest unit', ar: 'أصغر وحدة' },
            text: { en: 'One or more containers that share network and storage. Pods are disposable: Kubernetes can stop one and start a replacement elsewhere.', ar: 'حاوية أو أكثر تتشارك الشبكة والتخزين. والـ pods قابلة للاستبدال، إذ يمكن لـ Kubernetes إيقاف أحدها وتشغيل بديل في مكان آخر.' } },
          { icon: 'layers', tone: 'plain', label: { en: 'Workloads', ar: 'أنواع الأحمال' }, tag: { en: 'Deployments, StatefulSets', ar: 'Deployments وStatefulSets' },
            text: { en: 'Describe how many copies of a pod to run and how to update them. Deployments suit stateless apps; StatefulSets give each pod a stable name and its own storage.', ar: 'تحدد عدد نسخ الـ pod وطريقة تحديثها. تناسب Deployments التطبيقات عديمة الحالة، بينما تمنح StatefulSets كل pod اسماً ثابتاً وتخزيناً خاصاً به.' } },
          { icon: 'network', tone: 'plain', label: { en: 'Services', ar: 'الخدمات (Services)' }, tag: { en: 'Stable address', ar: 'عنوان ثابت' },
            text: { en: 'A stable network address for a changing group of pods, so users and other apps can reach them even as pods move.', ar: 'عنوان شبكي ثابت لمجموعة متغيرة من الـ pods، ليصل إليها المستخدمون والتطبيقات الأخرى حتى عند انتقالها.' } },
          { icon: 'reset', tone: 'protect', label: { en: 'Self-healing', ar: 'المعالجة الذاتية' }, tag: { en: 'Desired state', ar: 'الحالة المطلوبة' },
            text: { en: 'When a pod or node fails, controllers see the gap between desired and actual state and start replacement pods on healthy nodes, if capacity allows.', ar: 'عند تعطل pod أو عقدة، ترصد وحدات التحكم الفجوة بين الحالة المطلوبة والفعلية، فتشغّل pods بديلة على عُقد سليمة متى توفرت السعة.' } }
        ],
        caption: { en: 'A cluster is a control plane plus worker nodes, running the pods you declare.', ar: 'المجموعة (cluster) مستوى تحكم وعُقد عمل، تشغّل الـ pods التي تحددها.' }
      },
      points: [
        { en: 'A cluster has a control plane that decides and worker nodes that run the containers.', ar: 'تضم المجموعة مستوى تحكم يتخذ القرارات، وعُقد عمل تشغّل الحاويات.' },
        { en: 'You describe the desired state in configuration; Kubernetes keeps working to match it.', ar: 'تصف الحالة المطلوبة في ملفات التهيئة، ويعمل Kubernetes باستمرار على مطابقتها.' },
        { en: 'If a node fails, Kubernetes can reschedule its pods elsewhere, but it does not move the data stored on that node by itself.', ar: 'عند تعطل عقدة، يمكن لـ Kubernetes إعادة جدولة الـ pods في مكان آخر، لكنه لا ينقل وحده البيانات المخزنة على تلك العقدة.' }
      ],
      src: ['ep-kubernetes']
    },
    {
      id: 'stateful-storage', icon: 'disk', minutes: 2,
      title: { en: 'Stateful Applications and Persistent Storage', ar: 'التطبيقات ذات الحالة والتخزين الدائم' },
      lead: { en: 'A stateless app can restart anywhere. A stateful app, such as a database, needs its data to follow it. Kubernetes handles this with persistent volumes that outlive any single pod.', ar: 'يمكن للتطبيق عديم الحالة أن يُعاد تشغيله في أي مكان، أما التطبيق ذو الحالة، كقاعدة البيانات، فيحتاج إلى أن تنتقل بياناته معه. ويعالج Kubernetes ذلك بوحدات تخزين دائمة تدوم أطول من أي pod.' },
      visual: {
        type: 'chain',
        items: [
          { icon: 'pod', tone: 'third', label: { en: 'Stateful pod', ar: 'Pod ذو حالة' }, tag: { en: 'The application', ar: 'التطبيق' },
            text: { en: 'A database, message queue or AI pipeline stage running in a pod. Files written inside the container disappear when the pod is replaced, so its data belongs on a persistent volume.', ar: 'قاعدة بيانات أو طابور رسائل أو مرحلة من خط بيانات للذكاء الاصطناعي تعمل داخل pod. تختفي الملفات المكتوبة داخل الحاوية عند استبدال الـ pod، لذا يجب حفظ بياناته في وحدة تخزين دائمة.' } },
          { icon: 'doc', tone: 'plain', label: { en: 'Claim (PVC)', ar: 'الطلب (PVC)' }, tag: { en: 'The request', ar: 'طلب التخزين' },
            text: { en: 'A PersistentVolumeClaim is the app’s request for storage: how much capacity, which access mode and which StorageClass. Kubernetes binds it to a matching volume.', ar: 'PersistentVolumeClaim هو طلب التطبيق للتخزين: السعة ونمط الوصول وStorageClass المطلوبة. ويربطه Kubernetes بوحدة تخزين مطابقة.' } },
          { icon: 'list', tone: 'plain', label: { en: 'StorageClass', ar: 'StorageClass' }, tag: { en: 'The policy', ar: 'السياسة' },
            text: { en: 'A named tier of storage defined by the platform team. It sets the provisioner and parameters such as performance, encryption or the number of replicas.', ar: 'فئة تخزين مسماة يحددها فريق المنصة، وتعيّن مزوّد التخزين ومعاييره مثل الأداء أو التشفير أو عدد النسخ المتماثلة.' } },
          { icon: 'link', tone: 'plain', label: { en: 'CSI driver', ar: 'مشغّل CSI' }, tag: { en: 'The connector', ar: 'حلقة الوصل' },
            text: { en: 'A Container Storage Interface plug-in lets Kubernetes create, attach and remove volumes on a storage system. Basic drivers focus on that volume life cycle.', ar: 'إضافة Container Storage Interface تتيح لـ Kubernetes إنشاء وحدات التخزين وربطها وإزالتها على نظام التخزين. وتركّز المشغّلات الأساسية على دورة حياة الوحدة هذه.' } },
          { icon: 'disk', tone: 'plain', label: { en: 'Volume (PV)', ar: 'وحدة التخزين (PV)' }, tag: { en: 'The data', ar: 'البيانات' },
            text: { en: 'The PersistentVolume is the actual storage, and it exists independently of any pod. When a pod is rescheduled, it reconnects to the same claim and volume.', ar: 'PersistentVolume هي وحدة التخزين الفعلية، وهي مستقلة عن أي pod. وعند إعادة جدولة الـ pod، يعود للارتباط بالطلب نفسه ووحدة التخزين نفسها.' } }
        ],
        caption: { en: 'Request, policy, connector, volume: the data lives outside the pod.', ar: 'طلب وسياسة وحلقة وصل ووحدة تخزين: البيانات تعيش خارج الـ pod.' }
      },
      points: [
        { en: 'Stateless apps keep no data in the pod; stateful apps such as databases, queues and AI pipelines must keep it.', ar: 'لا تحتفظ التطبيقات عديمة الحالة ببيانات داخل الـ pod، أما ذات الحالة كقواعد البيانات والطوابير وخطوط الذكاء الاصطناعي فيجب أن تحتفظ بها.' },
        { en: 'A container’s own filesystem is temporary: data written there is gone when the pod is replaced, unless it sits on a persistent volume.', ar: 'نظام ملفات الحاوية مؤقت: تزول البيانات المكتوبة فيه عند استبدال الـ pod، ما لم تكن على وحدة تخزين دائمة.' },
        { en: 'StatefulSets give each pod a stable identity and its own claim, so a rescheduled pod reconnects to the same volume.', ar: 'تمنح StatefulSets كل pod هوية ثابتة وطلب تخزين خاصاً به، فيعود الـ pod المُعاد جدولته إلى وحدة التخزين نفسها.' }
      ],
      src: ['px-persistent', 'px-statefulsets']
    },
    {
      id: 'portworx', icon: 'layers', minutes: 2,
      title: { en: 'Portworx and Cloud-Native Data Management', ar: 'Portworx وإدارة البيانات السحابية الأصلية' },
      lead: { en: 'Kubernetes reschedules pods, but it does not replicate or protect their data by itself. Portworx by Everpure adds that data layer: storage, backup and disaster recovery built for Kubernetes.', ar: 'يعيد Kubernetes جدولة الـ pods، لكنه لا ينسخ بياناتها ولا يحميها بمفرده. ويضيف Portworx من Everpure طبقة البيانات هذه: تخزيناً ونسخاً احتياطياً وتعافياً من الكوارث مصممة لـ Kubernetes.' },
      visual: {
        type: 'compare',
        items: [
          { icon: 'layers', tone: 'portworx', label: { en: 'Portworx Enterprise', ar: 'Portworx Enterprise' }, tag: { en: 'Kubernetes storage', ar: 'تخزين Kubernetes' },
            text: { en: 'Software-defined storage and data management for Kubernetes. It pools storage, can keep volume replicas on several nodes for high availability, and grows capacity by policy.', ar: 'تخزين وإدارة بيانات معرّفان بالبرمجيات لـ Kubernetes. يجمع موارد التخزين، ويمكنه الاحتفاظ بنسخ متماثلة من وحدات التخزين على عدة عُقد لإتاحة عالية، ويوسّع السعة وفق سياسات محددة.' },
            facts: [
              { en: 'Replicated volumes for high availability', ar: 'وحدات تخزين بنسخ متماثلة لإتاحة عالية' },
              { en: 'Rule-based automated capacity management', ar: 'إدارة مؤتمتة للسعة وفق قواعد' },
              { en: 'Containers and KubeVirt VMs', ar: 'الحاويات والأجهزة الافتراضية عبر KubeVirt' }
            ] },
          { icon: 'snapshot', tone: 'protect', label: { en: 'Portworx Backup', ar: 'Portworx Backup' }, tag: { en: 'Backup and restore', ar: 'نسخ احتياطي واستعادة' },
            text: { en: 'Application-aware backup built for Kubernetes: it captures an application’s data, configuration and objects together, and can restore them in another cluster or cloud.', ar: 'نسخ احتياطي مصمم لـ Kubernetes ويراعي التطبيقات: يلتقط بيانات التطبيق وإعداداته وكائناته معاً، ويمكنه استعادتها في مجموعة أخرى أو سحابة أخرى.' },
            facts: [
              { en: 'Application-aware, container-granular', ar: 'يراعي التطبيق ويعمل على مستوى الحاوية' },
              { en: 'Restore to another cluster or cloud', ar: 'استعادة في مجموعة أو سحابة أخرى' },
              { en: 'RBAC, encryption and immutability options', ar: 'صلاحيات وتشفير وخيارات لعدم القابلية للتعديل' }
            ] },
          { icon: 'sites', tone: 'protect', label: { en: 'Portworx DR', ar: 'Portworx DR' }, tag: { en: 'Disaster recovery', ar: 'التعافي من الكوارث' },
            text: { en: 'Replicates applications and data between Kubernetes clusters so they can be recovered at another site. Synchronous mode suits one metro region; asynchronous mode replicates on a schedule.', ar: 'ينسخ التطبيقات والبيانات بين مجموعات Kubernetes لتمكين استعادتها في موقع آخر. يناسب النمط المتزامن النطاق الحضري الواحد، بينما يجري النمط غير المتزامن النسخ وفق جدول.' },
            facts: [
              { en: 'Synchronous DR within a metro region', ar: 'تعافٍ متزامن داخل نطاق حضري واحد' },
              { en: 'Scheduled asynchronous DR across regions', ar: 'تعافٍ غير متزامن مجدول بين المناطق' },
              { en: 'Uses Portworx storage services', ar: 'يعتمد على خدمات تخزين Portworx' }
            ] }
        ],
        caption: { en: 'Runs on OpenShift, EKS, AKS, GKE, SUSE Rancher and upstream Kubernetes.', ar: 'يعمل على OpenShift وEKS وAKS وGKE وSUSE Rancher وKubernetes الأساسي.' }
      },
      points: [
        { en: 'Portworx works across Kubernetes distributions, on-premises and in public clouds.', ar: 'يعمل Portworx عبر توزيعات Kubernetes المختلفة، في المراكز المحلية وفي السحابات العامة.' },
        { en: 'It can use FlashArray, cloud or other on-premises storage underneath, adding Kubernetes-native data services on top.', ar: 'يمكنه الاعتماد على FlashArray أو التخزين السحابي أو غيره من التخزين المحلي، مضيفاً فوقه خدمات بيانات أصيلة في Kubernetes.' },
        { en: 'With KubeVirt, Portworx can serve virtual machines and containers side by side on one platform.', ar: 'مع KubeVirt، يمكن لـ Portworx خدمة الأجهزة الافتراضية والحاويات جنباً إلى جنب على منصة واحدة.' }
      ],
      products: ['portworx-enterprise', 'portworx-backup', 'portworx-dr', 'flasharray'],
      note: { en: 'Capabilities vary by product, version, configuration and subscription.', ar: 'تختلف القدرات بحسب المنتج والإصدار والتهيئة والاشتراك.' },
      src: ['ep-portworx', 'px-enterprise', 'px-backup', 'px-dr']
    }
  ];

  /* ------------------------------------------------------------------ scenario: a stateful pod's node fails
     Three rows in a 1000 × 560 box, mirrored in Arabic. Top: the failure (left) and the users
     (right). Middle: the Kubernetes cluster, worker node 1 | control plane | worker node 2. Bottom:
     backup and DR (left), the Portworx volume with its replicas (centre), the backing storage
     (right). The story reads down from node 1, across to node 2 and back up to the users. */
  const SCENARIO = {
    kind: 'illustrative',
    title: { en: 'When a stateful pod’s node fails', ar: 'عندما تتعطل عقدة pod ذي حالة' },
    intro: { en: 'A database runs in a pod on worker node 1. Follow how Kubernetes and a replicated persistent volume can help the application recover when that node fails, in an appropriately configured environment.', ar: 'تعمل قاعدة بيانات داخل pod على عقدة العمل 1. تابع كيف يمكن لـ Kubernetes ووحدة تخزين دائمة بنسخ متماثلة أن يساعدا التطبيق على التعافي عند تعطل تلك العقدة، في بيئة مهيّأة على النحو المناسب.' },
    zones: [
      { label: { en: 'Incident', ar: 'الحادث' }, tone: 'plain', x: 12, y: 12, w: 470, h: 148 },
      { label: { en: 'Users', ar: 'المستخدمون' }, tone: 'human', x: 497, y: 12, w: 491, h: 148 },
      { label: { en: 'Kubernetes cluster', ar: 'مجموعة Kubernetes' }, tone: 'site', x: 12, y: 180, w: 976, h: 168 },
      { label: { en: 'Protection', ar: 'الحماية' }, tone: 'protect', x: 12, y: 395, w: 318, h: 153 },
      { label: { en: 'Portworx data layer', ar: 'طبقة بيانات Portworx' }, tone: 'portworx', x: 345, y: 395, w: 310, h: 153 },
      { label: { en: 'Underlying storage', ar: 'التخزين الأساسي' }, tone: 'data', x: 670, y: 395, w: 318, h: 153 }
    ],
    nodes: [
      { id: 'fail', kind: 'risk', icon: 'alert', x: 180, y: 100,
        name: { en: 'Node failure', ar: 'تعطل العقدة' }, sub: { en: 'Hardware or OS fault', ar: 'عطل في العتاد أو النظام' },
        role: { en: 'An unplanned fault, such as a hardware or operating system failure, takes worker node 1 offline.', ar: 'عطل غير مخطط له، كخلل في العتاد أو نظام التشغيل، يُخرج عقدة العمل 1 من الخدمة.' } },
      { id: 'users', kind: 'source', icon: 'users', x: 820, y: 100,
        name: { en: 'Users', ar: 'المستخدمون' }, sub: { en: 'Apps and clients', ar: 'التطبيقات والعملاء' },
        role: { en: 'People and applications that read and write through the database’s Kubernetes Service, a stable address that follows the pod.', ar: 'أشخاص وتطبيقات يقرؤون ويكتبون عبر خدمة Kubernetes الخاصة بقاعدة البيانات، وهي عنوان ثابت يتبع الـ pod.' } },
      { id: 'w1', kind: 'app', icon: 'pod', x: 180, y: 270,
        name: { en: 'Worker node 1', ar: 'عقدة العمل 1' }, sub: { en: 'Database pod', ar: 'Pod قاعدة البيانات' },
        role: { en: 'Runs the organisation’s database in a pod managed by a StatefulSet. The database and its software are not provided by Everpure.', ar: 'تشغّل قاعدة بيانات المؤسسة داخل pod تديره StatefulSet. ولا توفّر Everpure قاعدة البيانات ولا برمجياتها.' },
        holds: { en: 'The running database pod', ar: 'Pod قاعدة البيانات العامل' } },
      { id: 'cp', kind: 'compute', icon: 'wheel', x: 500, y: 270,
        name: { en: 'Control plane', ar: 'مستوى التحكم' }, sub: { en: 'Kubernetes', ar: 'Kubernetes' },
        role: { en: 'Watches node and pod health and schedules pods to match the declared state. Operated by the organisation or its cloud provider.', ar: 'يراقب سلامة العُقد والـ pods ويجدولها لتطابق الحالة المعلنة. تشغّله المؤسسة أو مزوّدها السحابي.' } },
      { id: 'w2', kind: 'compute', icon: 'cpu', x: 820, y: 270,
        name: { en: 'Worker node 2', ar: 'عقدة العمل 2' }, sub: { en: 'Spare capacity', ar: 'سعة احتياطية' },
        role: { en: 'A healthy node with enough capacity to take over the database pod. It already holds a replica of the volume.', ar: 'عقدة سليمة لديها سعة كافية لاستقبال pod قاعدة البيانات، وتحمل مسبقاً نسخة متماثلة من وحدة التخزين.' },
        holds: { en: 'A replica of the database volume', ar: 'نسخة متماثلة من وحدة تخزين قاعدة البيانات' } },
      { id: 'bdr', kind: 'protect', icon: 'shield', x: 180, y: 470, products: ['portworx-backup', 'portworx-dr'],
        name: { en: 'Backup and DR', ar: 'النسخ الاحتياطي والتعافي' }, sub: { en: 'Separate capabilities', ar: 'قدرات مستقلة' },
        role: { en: 'Portworx Backup keeps application-aware copies; Portworx Disaster Recovery replicates to another cluster. Both are configured separately from node replicas.', ar: 'يحتفظ Portworx Backup بنسخ تراعي التطبيقات، ويجري Portworx Disaster Recovery النسخ إلى مجموعة أخرى. ويُهيّأ كلاهما بمعزل عن النسخ المتماثلة على العُقد.' },
        holds: { en: 'Backups and DR copies', ar: 'النسخ الاحتياطية ونسخ التعافي' } },
      { id: 'px', kind: 'portworx', icon: 'layers', x: 500, y: 470, products: ['portworx-enterprise'],
        name: { en: 'Portworx volume', ar: 'وحدة تخزين Portworx' }, sub: { en: 'Replicas on two nodes', ar: 'نسخ على عقدتين' },
        role: { en: 'Portworx Enterprise provides the database’s persistent volume and, with replication set in the StorageClass, keeps a replica on more than one node.', ar: 'يوفّر Portworx Enterprise وحدة التخزين الدائمة لقاعدة البيانات، ويحتفظ بنسخة متماثلة على أكثر من عقدة متى ضُبط النسخ في StorageClass.' },
        holds: { en: 'The database volume and its replicas', ar: 'وحدة تخزين قاعدة البيانات ونسخها المتماثلة' } },
      { id: 'fa', kind: 'everpure', icon: 'stack', x: 820, y: 470, products: ['flasharray'],
        name: { en: 'FlashArray', ar: 'FlashArray' }, sub: { en: 'Optional backing storage', ar: 'تخزين أساسي اختياري' },
        role: { en: 'Portworx can provision FlashArray volumes for Kubernetes workloads. It can also run on cloud or other on-premises storage.', ar: 'يمكن لـ Portworx تهيئة وحدات تخزين FlashArray لأحمال Kubernetes، كما يمكنه العمل على التخزين السحابي أو غيره من التخزين المحلي.' } }
    ],
    edges: [
      { id: 'e1', from: 'users', to: 'w1', label: { en: 'App requests', ar: 'طلبات التطبيق' } },
      { id: 'e2', from: 'w1', to: 'px', label: { en: 'Writes data', ar: 'كتابة البيانات' } },
      { id: 'e3', from: 'px', to: 'w2', label: { en: 'Volume replica', ar: 'نسخة متماثلة' } },
      { id: 'e4', from: 'fail', to: 'w1', label: { en: 'Node goes down', ar: 'توقف العقدة' } },
      { id: 'e5', from: 'cp', to: 'w1', label: { en: 'Health check', ar: 'فحص السلامة' } },
      { id: 'e6', from: 'cp', to: 'w2', label: { en: 'Reschedules pod', ar: 'إعادة جدولة' } },
      { id: 'e7', from: 'users', to: 'w2', label: { en: 'Service resumes', ar: 'استئناف الخدمة' } },
      { id: 'e8', from: 'px', to: 'fa', label: { en: 'Backing storage', ar: 'تخزين أساسي' } },
      { id: 'e9', from: 'px', to: 'bdr', label: { en: 'Protected copies', ar: 'نسخ محمية' } }
    ],
    steps: [
      { title: { en: 'Normal operation', ar: 'التشغيل الاعتيادي' },
        text: { en: 'Users reach the database through a Kubernetes Service. The pod on worker node 1 writes to its persistent volume, provided by Portworx.', ar: 'يصل المستخدمون إلى قاعدة البيانات عبر خدمة Kubernetes، ويكتب الـ pod على عقدة العمل 1 في وحدة تخزينه الدائمة التي يوفّرها Portworx.' },
        nodes: ['users', 'w1', 'px'], edges: ['e1', 'e2'] },
      { title: { en: 'Replica on a second node', ar: 'نسخة على عقدة ثانية' },
        text: { en: 'With replication configured in the StorageClass, Portworx keeps a replica of the volume on worker node 2. The volume can sit on FlashArray or other storage.', ar: 'مع ضبط النسخ المتماثل في StorageClass، يحتفظ Portworx بنسخة من وحدة التخزين على عقدة العمل 2. ويمكن أن تقوم وحدة التخزين على FlashArray أو على تخزين آخر.' },
        nodes: ['px', 'w2', 'fa'], edges: ['e3', 'e8'] },
      { title: { en: 'Worker node fails', ar: 'تعطل عقدة العمل' },
        text: { en: 'A fault takes worker node 1 offline and the database pod stops. The control plane notices that the node no longer reports as healthy.', ar: 'يُخرج عطلٌ عقدة العمل 1 من الخدمة فيتوقف pod قاعدة البيانات، ويلاحظ مستوى التحكم أن العقدة لم تعد تُبلغ عن سلامتها.' },
        nodes: ['fail', 'w1', 'cp'], edges: ['e4', 'e5'] },
      { title: { en: 'Pod rescheduled', ar: 'إعادة جدولة الـ pod' },
        text: { en: 'Once the node is treated as lost, Kubernetes starts a replacement database pod on worker node 2, which has spare capacity.', ar: 'بمجرد اعتبار العقدة مفقودة، يشغّل Kubernetes pod بديلاً لقاعدة البيانات على عقدة العمل 2 التي تتوفر لديها سعة.' },
        nodes: ['cp', 'w2'], edges: ['e6'] },
      { title: { en: 'Volume reattached', ar: 'إعادة ربط وحدة التخزين' },
        text: { en: 'The new pod claims the same persistent volume. Because a replica already sits on node 2, Portworx can serve the data from there.', ar: 'يطلب الـ pod الجديد وحدة التخزين الدائمة نفسها، ولأن نسخة متماثلة موجودة مسبقاً على العقدة 2، يمكن لـ Portworx تقديم البيانات منها.' },
        nodes: ['w2', 'px'], edges: ['e3'] },
      { title: { en: 'Application resumes', ar: 'استئناف التطبيق' },
        text: { en: 'The Service now routes users to the new pod, and the database can carry on from the data on its volume.', ar: 'توجّه الخدمة المستخدمين الآن إلى الـ pod الجديد، ويمكن لقاعدة البيانات المتابعة من البيانات الموجودة على وحدة تخزينها.' },
        nodes: ['users', 'w2'], edges: ['e7'] },
      { title: { en: 'Beyond one cluster', ar: 'ما يتجاوز المجموعة الواحدة' },
        text: { en: 'Node replicas do not cover accidental deletion, corruption or the loss of a whole site. Portworx Backup and Portworx DR address those as separately configured capabilities.', ar: 'لا تغطي النسخ المتماثلة على العُقد الحذف غير المقصود أو تلف البيانات أو فقدان موقع كامل، ويعالج Portworx Backup وPortworx DR هذه الحالات كقدرات تُهيّأ بشكل مستقل.' },
        nodes: ['px', 'bdr'], edges: ['e9'] }
    ],
    limitations: {
      en: 'Illustrative only. Recovery depends on the replication settings, StorageClass, application design and spare cluster capacity. The time Kubernetes takes to treat a node as lost and reschedule its pods varies with configuration. Data consistency after a failure also depends on the database itself. Backup and disaster recovery are separate capabilities with their own configuration.',
      ar: 'سيناريو توضيحي فقط. يعتمد التعافي على إعدادات النسخ المتماثل وStorageClass وتصميم التطبيق والسعة الاحتياطية في المجموعة. ويتفاوت الوقت الذي يستغرقه Kubernetes لاعتبار العقدة مفقودة وإعادة جدولة الـ pods بحسب التهيئة. كما يعتمد اتساق البيانات بعد العطل على قاعدة البيانات نفسها. والنسخ الاحتياطي والتعافي من الكوارث قدرتان مستقلتان لكل منهما تهيئتها الخاصة.'
    }
  };

  /* ------------------------------------------------------------------ knowledge check */
  const QUIZ = [
    { q: { en: 'What is the key difference between a container and a virtual machine?', ar: 'ما الفرق الجوهري بين الحاوية والجهاز الافتراضي؟' },
      options: [
        { en: 'Containers need a hypervisor; virtual machines do not', ar: 'تحتاج الحاويات إلى برنامج محاكاة، والأجهزة الافتراضية لا تحتاج إليه' },
        { en: 'Containers share the host’s kernel; each VM runs its own full operating system', ar: 'تتشارك الحاويات نواة المضيف، بينما يشغّل كل جهاز افتراضي نظام تشغيل كاملاً خاصاً به' },
        { en: 'Containers can only run in the public cloud', ar: 'لا تعمل الحاويات إلا في السحابة العامة' },
        { en: 'Virtual machines start faster than containers', ar: 'تبدأ الأجهزة الافتراضية أسرع من الحاويات' }
      ],
      answer: 1,
      explain: { en: 'A VM virtualises a whole machine with its own operating system on a hypervisor. A container packages only the app and its dependencies and shares the host kernel, which makes it lighter and portable.', ar: 'يحاكي الجهاز الافتراضي حاسوباً كاملاً بنظام تشغيله فوق برنامج المحاكاة، أما الحاوية فتحزم التطبيق واعتمادياته فقط وتتشارك نواة المضيف، ما يجعلها أخف وأسهل نقلاً.' } },
    { q: { en: 'A database pod is rescheduled to another node. What lets it keep its data?', ar: 'أُعيدت جدولة pod قاعدة بيانات على عقدة أخرى. ما الذي يتيح له الاحتفاظ ببياناته؟' },
      options: [
        { en: 'Files written inside the container’s own filesystem', ar: 'الملفات المكتوبة في نظام ملفات الحاوية نفسها' },
        { en: 'A Kubernetes Service in front of the pod', ar: 'خدمة Kubernetes أمام الـ pod' },
        { en: 'A persistent volume bound to the pod’s claim (PVC)', ar: 'وحدة تخزين دائمة مرتبطة بطلب الـ pod (PVC)' },
        { en: 'Running more copies of the pod in a Deployment', ar: 'تشغيل نسخ أكثر من الـ pod ضمن Deployment' }
      ],
      answer: 2,
      explain: { en: 'Data inside the container disappears when the pod is replaced. A persistent volume exists independently of the pod, and the claim reconnects the new pod to it. A Service only routes traffic.', ar: 'تزول البيانات داخل الحاوية عند استبدال الـ pod. أما وحدة التخزين الدائمة فمستقلة عنه، ويعيد الطلب ربط الـ pod الجديد بها. ودور الخدمة يقتصر على توجيه الحركة.' } },
    { q: { en: 'Volume replicas on two nodes help when a node fails. What do they not replace?', ar: 'تساعد النسخ المتماثلة على عقدتين عند تعطل عقدة. فما الذي لا تغني عنه؟' },
      options: [
        { en: 'Backup and disaster recovery, for deletion, corruption or losing a whole site', ar: 'النسخ الاحتياطي والتعافي من الكوارث، لحالات الحذف أو التلف أو فقدان موقع كامل' },
        { en: 'The control plane’s scheduling of pods', ar: 'جدولة الـ pods من قِبل مستوى التحكم' },
        { en: 'A StorageClass that sets the number of replicas', ar: 'StorageClass التي تحدد عدد النسخ المتماثلة' }
      ],
      answer: 0,
      explain: { en: 'A replica mirrors the volume, so a deletion or corruption is copied too, and both nodes sit in one cluster. Backups and DR copies at another site are separate, configured protections.', ar: 'تعكس النسخة المتماثلة وحدة التخزين، فيُنسخ الحذف أو التلف إليها أيضاً، وكلتا العقدتين في مجموعة واحدة. أما النسخ الاحتياطية ونسخ التعافي في موقع آخر فهي حماية مستقلة تُهيّأ بذاتها.' } }
  ];

  return {
    id: 'cloud-native-kubernetes', reviewed: '2026-12-03',
    intro: INTRO, objectives: OBJECTIVES, modules: MODULES, scenario: SCENARIO, quiz: QUIZ,
    resources: ['ep-kubernetes', 'px-statefulsets', 'ep-portworx', 'px-enterprise', 'px-dr', 'px-flasharray'],
    sources: SOURCES
  };
});
