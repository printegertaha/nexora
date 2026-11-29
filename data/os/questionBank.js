export const OS_QUESTION_BANK = [
  // Module 1 (Questions 1 - 7)
  {
    id: "q-m1-01",
    moduleId: "module-1",
    lessonSlug: "what-is-an-os",
    difficulty: "easy",
    question: "إيه الدور الرئيسي لنظام التشغيل (`Operating System`) في الحاسب؟",
    options: [
      "إدارة موارد الـ `Hardware` وتوفير بيئة منظمة وآمنة لتشغيل التطبيقات",
      "ترجمة الكود إلى لغة الآلة مرة واحدة قبل البيع فقط",
      "تخزين الملفات بشكل دائم بدل الـ `SSD`",
      "تزويد تردد الكهرباء الواصل للمعالج",
    ],
    correctIndex: 0,
    explanation:
      "نظام التشغيل هو الطبقة الوسيطة اللي بتدير المعالج والذاكرة والأجهزة وبتقدم واجهات آمنة وموحدة للتطبيقات.",
  },
  {
    id: "q-m1-02",
    moduleId: "module-1",
    lessonSlug: "why-computers-need-an-os",
    difficulty: "easy",
    question: "ليه مش بنسيب كل تطبيق يتعامل مع الـ `RAM` والقرص الصلب مباشرة بدون `OS`؟",
    options: [
      "عشان التطبيقات تقدر تكتب فوق بيانات بعضها وتحتكر المعالج ويزيد تعقيد التعامل مع الهاردوير",
      "عشان الكيبورد مش بيشتغل لو شالوا نظام التشغيل",
      "عشان الـ `RAM` مش بتخزن غير الأرقام الموجبة بدون `OS`",
      "عشان لغات البرمجة بتمنع استخدام الـ `RAM`",
    ],
    correctIndex: 0,
    explanation:
      "من غير `OS` يفرض العزل ويجدول التنفيذ ويوحد واجهات العتاد، التطبيقات هتصطدم ببعضها في الذاكرة وتحتكر الموارد.",
  },
  {
    id: "q-m1-03",
    moduleId: "module-1",
    lessonSlug: "user-view-vs-system-view",
    difficulty: "medium",
    question: "أي من المعايير التالية يعبر عن الـ `System View` لنظام التشغيل أكتر من الـ `User View`؟",
    options: [
      "جمال ألوان النوافذ وحجم الأيقونات على سطح المكتب",
      "توزيع دورات الـ `CPU` والـ `RAM` بين عشرات العمليات بأقل هدر ممكن",
      "اختيار خط مريح لقراءة المقالات",
      "وجود شاشة لمس سهلة الاستخدام",
    ],
    correctIndex: 1,
    explanation:
      "الـ `System View` بتركز على إدارة الموارد وتنظيم التنفيذ بكفاءة وعدالة، بينما الـ `User View` بتركز على تجربة المستخدم.",
  },
  {
    id: "q-m1-04",
    moduleId: "module-1",
    lessonSlug: "os-resource-allocator-and-control",
    difficulty: "medium",
    question: "عندما يوقف نظام التشغيل برنامجاً حاول القراءة من منطقة ذاكرة غير مصرح له بها، فأي دور يمارسه؟",
    options: [
      "مترجم اللغة (`Compiler`)",
      "برنامج التحكم (`Control Program`)",
      "مخزن مؤقت (`Buffer`)",
      "محرك البحث",
    ],
    correctIndex: 1,
    explanation:
      "مراقبة تنفيذ البرامج ومنع الأخطاء والتدخلات غير المصرح بها هو جوهر دور الـ `Control Program`.",
  },
  {
    id: "q-m1-05",
    moduleId: "module-1",
    lessonSlug: "kernel-vs-user-space",
    difficulty: "medium",
    question: "ما الفرق الأساسي بين `Kernel Space` و `User Space`؟",
    options: [
      "`User Space` ليها صلاحيات كاملة على العتاد و `Kernel Space` محجوزة للألعاب",
      "`Kernel Space` تشتغل فيها النواة بصلاحيات كاملة على العتاد، بينما `User Space` معزولة ومقيدة للتطبيقات العادية",
      "الاتنين ليهم نفس الصلاحيات بالظبط",
      "`Kernel Space` موجودة على الـ `SSD` فقط",
    ],
    correctIndex: 1,
    explanation:
      "فصل المساحتين بيحمي النواة والعتاد؛ فأي خطأ في تطبيق بـ `User Space` ما يهددش النظام كله.",
  },
  {
    id: "q-m1-06",
    moduleId: "module-1",
    lessonSlug: "kernel-vs-user-space",
    difficulty: "hard",
    question: "لو حصل خطأ فادح غير معالج في تطبيق في `User Space` مقابل خطأ برمجي داخل `Kernel Space`، ما النتيجة المعتادة؟",
    options: [
      "الاتنين بيوقفوا الجهاز كله فوراً",
      "خطأ `User Space` يقفل التطبيق فقط، بينما خطأ `Kernel Space` ممكن يسبب انهيار النظام كله (`Kernel Panic / BSOD`)",
      "خطأ `Kernel Space` بيتصلح لوحده من المتصفح",
      "خطأ `User Space` بيمسح الهارد ديسك",
    ],
    correctIndex: 1,
    explanation:
      "عزل التطبيقات في `User Space` بيحصر ضرر انهيارها جواها، بينما النواة بتدير كل النظام فأي عطل داخلي خطير فيها بيوقف النظام.",
  },
  {
    id: "q-m1-07",
    moduleId: "module-1",
    lessonSlug: "os-architecture",
    difficulty: "easy",
    question: "أي مكون داخل معمارية الـ `OS` يتولى ترجمة أوامر النظام العامة إلى تعليمات يفهمها عتاد محدد مثل طابعة معينة؟",
    options: [
      "الـ `Shell`",
      "الـ `Device Driver`",
      "الـ `Stack`",
      "الـ `Ready Queue`",
    ],
    correctIndex: 1,
    explanation:
      "الـ `Device Driver` هو البرنامج الوسيط المخصص للترجمة بين أوامر الـ `OS` القياسية ووحدة تحكم جهاز معين.",
  },

  // Module 2 (Questions 8 - 14)
  {
    id: "q-m2-01",
    moduleId: "module-2",
    lessonSlug: "program-vs-process",
    difficulty: "easy",
    question: "أيه أدق فرق بين الـ `Program` والـ `Process`؟",
    options: [
      "الـ `Program` كيان ساكن على التخزين، بينما الـ `Process` نسخة حية قيد التشغيل في الذاكرة ليها موارد وحالة",
      "الـ `Program` بيشتغل في الـ `RAM` والـ `Process` ملف على الهارد",
      "الـ `Program` لازم يكون ليه `PID` حتى لو مش مفتوح",
      "مفيش أي فرق بينهم",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Program` ملف تعليمات ساكن (`Passive`)، وبمجرد تحميله وتشغيله يصبح `Process` حي (`Active`).",
  },
  {
    id: "q-m2-02",
    moduleId: "module-2",
    lessonSlug: "program-vs-process",
    difficulty: "medium",
    question: "لو فتحت نفس برنامج تحرير النصوص في نافذتين مستقلتين، إيه اللي بيكون في الذاكرة؟",
    options: [
      "`Process` واحدة ليها نفس الـ `PID`",
      "`2 Processes` منفصلين كل واحدة ليها `PID` و `PCB` مستقلين رغم إنهم من نفس ملف الـ `Program`",
      "`2 Programs` على الـ `SSD` بدون أي `Process`",
      "التانية بتوقف الأولى عن العمل",
    ],
    correctIndex: 1,
    explanation:
      "ملف `Program` واحد يقدر يولد أكتر من `Process` مستقلة في الـ `RAM`، لكل واحدة رقم `PID` وسياقها الخاص.",
  },
  {
    id: "q-m2-03",
    moduleId: "module-2",
    lessonSlug: "opening-an-application",
    difficulty: "easy",
    question: "عشان الـ `CPU` يبدأ تنفيذ برنامج جديد فتحته من على الـ `SSD`، إيه اللي لازم يحصل الأول؟",
    options: [
      "ينسخ الـ `Loader` كود البرنامج من الـ `SSD` إلى الـ `RAM` ويجهز الـ `Process`",
      "يقرأ الـ `CPU` كل سطر من الـ `SSD` مباشرة بدون `RAM`",
      "يتبعت البرنامج على الإنترنت الأول",
      "يتحذف البرنامج من الـ `SSD`",
    ],
    correctIndex: 0,
    explanation:
      "المعالج ينفذ التعليمات من الـ `RAM` (والـ `Cache`)، فالتحميل من التخزين إلى الـ `RAM` خطوة أساسية قبل البدء.",
  },
  {
    id: "q-m2-04",
    moduleId: "module-2",
    lessonSlug: "process-control-block",
    difficulty: "medium",
    question: "أيه وظيفة الـ `Process Control Block (PCB)` في نظام التشغيل؟",
    options: [
      "ضغط الصور والفيديوهات على القرص",
      "حفظ كل بيانات تعريف وحالة العملية (`PID`, `State`, `Program Counter`, `Registers`, معلومات الذاكرة) لإدارتها واستئنافها",
      "رسم أزرار النافذة للمستخدم",
      "تنظيف مروحة المعالج",
    ],
    correctIndex: 1,
    explanation:
      "الـ `PCB` هو السجل المركزي في الـ `Kernel` اللي بيحفظ كل ما يلزم لتتبع العملية وإيقافها واستئنافها بدقة.",
  },
  {
    id: "q-m2-05",
    moduleId: "module-2",
    lessonSlug: "process-states",
    difficulty: "medium",
    question: "لما عملية تكون في حالة `Running` وتطلب قراءة ملف كبير من القرص، لأي حالة بتنتقل فوراً؟",
    options: [
      "`New`",
      "`Waiting` (أو `Blocked`)",
      "`Terminated`",
      "تفضل `Running` على الـ `CPU` من غير حركة",
    ],
    correctIndex: 1,
    explanation:
      "لأن عملية الـ `I/O` بطيئة مقارنة بالـ `CPU`، النظام ينقلها لـ `Waiting` حتى يكتمل القرص، عشان يشغل غيرها.",
  },
  {
    id: "q-m2-06",
    moduleId: "module-2",
    lessonSlug: "process-states",
    difficulty: "hard",
    question: "بعد ما عملية كانت في حالة `Waiting` ووصلت إشارة انتهاء الـ `I/O`، لأي حالة بتتنقل الأول؟",
    options: [
      "`Running` مباشرة على الفور حتى لو النواة مشغولة",
      "`Ready` (وتدخل الـ `Ready Queue` مستنية دورها من الـ `Scheduler`)",
      "`New`",
      "`Terminated`",
    ],
    correctIndex: 1,
    explanation:
      "انتهاء الـ `I/O` يرجّع العملية لحالة `Ready` وليس `Running` مباشرة، لأن المعالج قد يكون مشغولاً بتنفيذ خيط آخر.",
  },
  {
    id: "q-m2-07",
    moduleId: "module-2",
    lessonSlug: "context-switching",
    difficulty: "medium",
    question: "ليه بنسمي وقت الـ `Context Switch` في أنظمة التشغيل `Overhead`؟",
    options: [
      "لأن المعالج بيزود فيه تردده للضعف",
      "لأن المعالج خلال لحظة الحفظ والاستعادة مش بينفذ كود مفيد للتطبيقات بل بيعمل شغل إداري للنظام",
      "لأن العملية بتستهلك فيه مساحة `SSD` إضافية",
      "لأن الـ `RAM` بتفصل الكهربا مؤقتاً",
    ],
    correctIndex: 1,
    explanation:
      "وقت `Context Switch` ضروري للتبديل بين المهام، لكنه وقت إداري لا تتقدم فيه التطبيقات نفسها.",
  },

  // Module 3 (Questions 15 - 21)
  {
    id: "q-m3-01",
    moduleId: "module-3",
    lessonSlug: "single-vs-multi-process",
    difficulty: "medium",
    question: "هل يقدر تطبيق مصمم كـ `Single-process application` إنه يشغل أكتر من `Thread` في نفس الوقت؟",
    options: [
      "لأ، مستحيل: `Single-process` يعني دايماً `Single-thread`",
      "أيوة طبعاً؛ `Process` واحدة تقدر تكون `Multithreaded` وتحتوي على عدة `Threads`",
      "فقط لو فصلنا الـ `RAM`",
      "فقط لو حولناه إلى `AMP`",
    ],
    correctIndex: 1,
    explanation:
      "`Single-process` يصف عدد العمليات (واحدة)، لكن جواها ممكن يشتغل خيط واحد أو عدة خيوط (`Multithreaded Process`).",
  },
  {
    id: "q-m3-02",
    moduleId: "module-3",
    lessonSlug: "single-vs-multi-process",
    difficulty: "easy",
    question: "ما الميزة الرئيسية لتصميم متصفح الويب بنموذج `Multi-process` (عملية لكل تاب)؟",
    options: [
      "عزل الأعطال والأمان: لو تاب واحد وقع أو اتهنج مش بيوقع المتصفح كله ولا يقرأ ذاكرة تاب تاني",
      "إن التابات مش بتحتاج `RAM` خالص",
      "منع المستخدم من فتح أكتر من صفحة",
      "إلغاء الحاجة لـ `Device Drivers`",
    ],
    correctIndex: 0,
    explanation:
      "العزل (`Process Isolation`) بيحمي باقي التابات والعملية الرئيسية من أعطال أو ثغرات أي تاب واحد.",
  },
  {
    id: "q-m3-03",
    moduleId: "module-3",
    lessonSlug: "multithreaded-process-model",
    difficulty: "medium",
    question: "أيه الميزة اللي بتخلي إنشاء وتبادل البيانات بين `Threads` نفس الـ `Process` أسرع من عدة `Processes` منفصلة؟",
    options: [
      "إن الـ `Threads` بتتشارك نفس الـ `Address Space` والـ `Heap` من غير ما تحتاج `IPC` عبر الـ `Kernel`",
      "إن الـ `Threads` ما بتستخدمش الـ `CPU`",
      "إن الـ `Processes` بتتخزن على `HDD` بس",
      "إن الـ `Threads` ملهاش `Registers`",
    ],
    correctIndex: 0,
    explanation:
      "الخيوط جوا نفس العملية بتتشارك الـ `Heap` والبيانات العامة، فبتتواصل مباشرة وبسرعة من غير تكلفة الـ `IPC`.",
  },
  {
    id: "q-m3-04",
    moduleId: "module-3",
    lessonSlug: "address-space-and-isolation",
    difficulty: "medium",
    question: "إيه المقصود بـ `Process Isolation`؟",
    options: [
      "منع العملية من العمل على الإنترنت",
      "حماية مساحة عناوين كل `Process` بحيث ما تقدرش تقرأ أو تعدل ذاكرة `Process` تانية عشوائياً",
      "تشغيل عملية واحدة فقط على الجهاز كله",
      "حفظ العملية في مجلد سري على `SSD`",
    ],
    correctIndex: 1,
    explanation:
      "عزل العمليات بيضمن إن كل `Process` معزولة في عالم عناوينها (`Address Space`) ولا تتدخل في ذاكرة غيرها.",
  },
  {
    id: "q-m3-05",
    moduleId: "module-3",
    lessonSlug: "inter-process-communication",
    difficulty: "easy",
    question: "لما عمليتين معزولتين يحتاجوا يتبادلوا بيانات، إيه المصطلح اللي بيوصف الآليات المستخدمة زي `Pipes` و `Shared Memory`؟",
    options: [
      "`IPC` (`Inter-Process Communication`)",
      "`Page Fault`",
      "`Deadlock`",
      "`Time Quantum`",
    ],
    correctIndex: 0,
    explanation:
      "`IPC` هي مجموعة القنوات الرسمية اللي بيوفرها نظام التشغيل لتبادل البيانات بين العمليات المعزولة.",
  },
  {
    id: "q-m3-06",
    moduleId: "module-3",
    lessonSlug: "inter-process-communication",
    difficulty: "hard",
    question: "أي عبارة بتفرق بدقة بين `Multiprogramming` و `Multitasking` و `Multiprocessing`؟",
    options: [
      "التلاتة معناهم وجود 4 أنوية في المعالج",
      "`Multiprogramming` لاستغلال المعالج عند انتظار الـ `I/O`، و `Multitasking` للتبديل الزمني التفاعلي، و `Multiprocessing` لوجود أكتر من وحدة معالجة/نواة في العتاد",
      "`Multitasking` بيتطلب عدة أجهزة كمبيوتر متصلة بالشبكة",
      "`Multiprogramming` معناها كتابة الكود بأكتر من لغة برمجة",
    ],
    correctIndex: 1,
    explanation:
      "`Multiprogramming` و `Multitasking` أساليب إدارة على معالج واحد أو أكتر، بينما `Multiprocessing` يعني تعدد وحدات المعالجة نفسها في العتاد.",
  },
  {
    id: "q-m3-07",
    moduleId: "module-3",
    lessonSlug: "inter-process-communication",
    difficulty: "hard",
    question: "ليه `Shared Memory` في الـ `IPC` عادةً أسرع من `Message Passing` في نقل كميات بيانات ضخمة؟",
    options: [
      "لأن البيانات مش بتتنسخ عبر الـ `Kernel` في كل مرة قراءة وكتابة بعد إعداد المنطقة المشتركة",
      "لأن `Shared Memory` بتستخدم الـ `SSD` بدل الـ `RAM`",
      "لأن `Message Passing` ممنوعة في لينكس وويندوز",
      "لأن `Shared Memory` مش بتحتاج أي تزامن حتى لو الاتنين بيكتبوا في نفس اللحظة",
    ],
    correctIndex: 0,
    explanation:
      "في `Shared Memory` العمليتين بيقرأوا ويكتبوا في نفس الذاكرة مباشرة بدون استدعاء نظام متكرر ونسخ للبيانات في كل رسالة (مع ضرورة التزامن).",
  },

  // Module 4 (Questions 22 - 27)
  {
    id: "q-m4-01",
    moduleId: "module-4",
    lessonSlug: "what-is-a-thread",
    difficulty: "easy",
    question: "أيه اللي بتتشاركه الـ `Threads` الموجودة جوا نفس الـ `Process`؟",
    options: [
      "الكود (`Code`) والـ `Heap` والبيانات العامة والملفات المفتوحة",
      "نفس الـ `Stack` ونفس الـ `Program Counter` بالظبط",
      "كل حاجة بتتشارك ومفيش أي حاجة خاصة بكل `Thread`",
      "مش بيتشاركوا أي حاجة خالص",
    ],
    correctIndex: 0,
    explanation:
      "الخيوط بتتشارك موارد الـ `Process` (الكود والـ `Data` والـ `Heap` والملفات) بينما تحتفظ بـ `Stack` و `Registers` و `Program Counter` خاصين.",
  },
  {
    id: "q-m4-02",
    moduleId: "module-4",
    lessonSlug: "what-is-a-thread",
    difficulty: "medium",
    question: "ليه كل `Thread` لازم يكون ليه `Stack` مستقل خاص بيه؟",
    options: [
      "عشان كل `Thread` بينفذ مسار دوال مختلف بمتغيراته المحلية وعناوين رجوعه الخاصة",
      "عشان يحفظ فيه صور الواجهة الرسومية",
      "عشان يستغنى عن الـ `RAM`",
      "عشان يزيد استهلاك الـ `HDD`",
    ],
    correctIndex: 0,
    explanation:
      "سلسلة استدعاء الدوال (`Call Stack`) ومتغيراتها المحلية مستقلة لكل مسار تنفيذ (`Thread`) ولا يمكن دمجها في `Stack` واحد.",
  },
  {
    id: "q-m4-03",
    moduleId: "module-4",
    lessonSlug: "thread-execution-and-scheduling",
    difficulty: "medium",
    question: "لماذا يكون التبديل (`Context Switch`) بين خيطين في نفس الـ `Process` أسرع من التبديل بين عمليتين مختلفتين؟",
    options: [
      "لأن نظام التشغيل مش بيضطر يغير الـ `Address Space` وجداول صفحات الذاكرة",
      "لأن الخيط التاني بيتمسح من الذاكرة",
      "لأن المعالج مش بيحفظ الـ `Registers`",
      "لأن الخيط مش بيستخدم `Program Counter`",
    ],
    correctIndex: 0,
    explanation:
      "بقاء الـ `Address Space` كما هو يوفر تكلفة تبديل جداول الذاكرة وتفريغ ذاكرة الترجمة السريعة (`TLB`).",
  },
  {
    id: "q-m4-04",
    moduleId: "module-4",
    lessonSlug: "user-vs-kernel-threads",
    difficulty: "hard",
    question: "ما العيب الأساسي لنموذج `Many-to-One` في ربط `User-Level Threads` بـ `Kernel-Level Threads`؟",
    options: [
      "إن إنشاء الخيوط بطيء جداً",
      "إن أي `Blocking System Call` من خيط واحد بيوقف العملية كلها، ومينفعش توزيع الخيوط على عدة أنوية",
      "إن الخيوط بتاخد مساحة تخزين كبيرة على الـ `SSD`",
      "إن النظام مش بيسمح بأكتر من خيطين",
    ],
    correctIndex: 1,
    explanation:
      "لأن الـ `Kernel` شايف خيط واحد فقط، فحظره يوقف الجميع ولا تستطيع الأنوية المتعددة تشغيل خيوط هذه العملية بالتوازي.",
  },
  {
    id: "q-m4-05",
    moduleId: "module-4",
    lessonSlug: "user-vs-kernel-threads",
    difficulty: "medium",
    question: "أيه النموذج اللي بتعتمده أغلب أنظمة التشغيل الحديثة (`Windows`, `Linux`) لربط خيوط التطبيق بخيوط النواة؟",
    options: [
      "`One-to-One` (كل خيط مستخدم يقابله خيط نواة)",
      "`Many-to-Zero`",
      "`Zero-to-One`",
      "عدم استخدام الخيوط نهائياً",
    ],
    correctIndex: 0,
    explanation:
      "نموذج `One-to-One` بيسمح للـ `Kernel` بجدولة كل خيط بشكل مستقل على أي نواة متاحة بدون حظر بقية الخيوط عند الـ `I/O`.",
  },
  {
    id: "q-m4-06",
    moduleId: "module-4",
    lessonSlug: "multithreading-benefits-sync",
    difficulty: "easy",
    question: "أيه الفائدة اللي بتخلي واجهة التطبيق تفضل سريعة الاستجابة للمستخدم حتى أثناء تنفيذ مهمة تقيلة في الخلفية؟",
    options: [
      "الاستجابة (`Responsiveness`) بفصل المهمة التقيلة في `Thread` مستقل عن الـ `UI Thread`",
      "تحويل الواجهة لصورة ثابتة",
      "تعطيل الكيبورد والماوس مؤقتاً",
      "تشغيل التطبيق في `Kernel Mode`",
    ],
    correctIndex: 0,
    explanation:
      "توزيع المهام على خيوط بيحرر خيط الواجهة ليتفاعل مع المستخدم فوراً بدل ما يتجمد.",
  },

  // Module 5 (Questions 28 - 34)
  {
    id: "q-m5-01",
    moduleId: "module-5",
    lessonSlug: "multitasking-and-time-sharing",
    difficulty: "easy",
    question: "ما الفكرة الأساسية وراء `Time Sharing`؟",
    options: [
      "تقسيم وقت المعالج لشرائح زمنية قصيرة متناوبة بين المهام الجاهزة لتحقيق استجابة سريعة للجميع",
      "تقسيم الشاشة لـ 4 مربعات",
      "إن كل برنامج يشتغل يوم في الأسبوع",
      "نقل البيانات على الإنترنت",
    ],
    correctIndex: 0,
    explanation:
      "`Time Sharing` بيوزع شرائح زمنية صغيرة بالمللي ثانية بالتناوب السريع بين الخيوط الجاهزة.",
  },
  {
    id: "q-m5-02",
    moduleId: "module-5",
    lessonSlug: "single-core-illusion",
    difficulty: "medium",
    question: "على معالج `Single-Core` (نواة واحدة)، كام `Thread` فعلياً يتنفذ على النواة في نفس اللحظة بالظبط؟",
    options: [
      "`Thread` واحد فقط في كل لحظة زمنية محددة",
      "خيطين دائماً",
      "كل الخيوط المفتوحة مع بعض في نفس النانوثانية",
      "صفر",
    ],
    correctIndex: 0,
    explanation:
      "النواة الواحدة لا تستطيع تنفيذ أكثر من مسار تعليمات واحد في أي لحظة، والتشغيل المتزامن الظاهري سببه التبديل السريع.",
  },
  {
    id: "q-m5-03",
    moduleId: "module-5",
    lessonSlug: "quantum-and-preemptive-scheduling",
    difficulty: "medium",
    question: "ماذا يعني مصطلح `CPU Time Quantum`؟",
    options: [
      "أقصى عدد ملفات مسموح فتحها",
      "المدة الزمنية القصوى المخصصة للخيط على المعالج في الدور الواحد قبل استعادته بواسطة الـ `Scheduler`",
      "سرعة مروحة الـ `CPU`",
      "حجم الذاكرة الافتراضية",
    ],
    correctIndex: 1,
    explanation:
      "الـ `Time Quantum` هو طول الشريحة الزمنية التي يحصل عليها كل خيط في الجدولة الزمنية الدورية.",
  },
  {
    id: "q-m5-04",
    moduleId: "module-5",
    lessonSlug: "quantum-and-preemptive-scheduling",
    difficulty: "medium",
    question: "إيه الفرق بين `Preemptive Scheduling` و `Non-Preemptive Scheduling`؟",
    options: [
      "في `Preemptive` يقدر الـ `OS` يسحب المعالج من الخيط الشغال إجبارياً بعد انتهاء وقته أو وصول أولوية أعلى؛ في `Non-Preemptive` يستنى الخيط يسيب المعالج بمزاجه",
      "`Non-Preemptive` أسرع دائماً للاستجابة الفورية",
      "الاتنين نفس الآلية بدون فرق",
      "`Preemptive` لا يستخدم `Ready Queue`",
    ],
    correctIndex: 0,
    explanation:
      "الجدولة الاستباقية (`Preemptive`) تمنع أي برنامج من احتكار الـ `CPU` وبتضمن عدالة التناوب.",
  },
  {
    id: "q-m5-05",
    moduleId: "module-5",
    lessonSlug: "quantum-and-preemptive-scheduling",
    difficulty: "easy",
    question: "ما اسم الطابور الذي تنتظر فيه الخيوط الجاهزة للتنفيذ دورها على المعالج؟",
    options: [
      "`Ready Queue`",
      "`Page Table`",
      "`Recycle Bin`",
      "`Stack Frame`",
    ],
    correctIndex: 0,
    explanation:
      "كل الخيوط اللي في حالة `Ready` بتصطف في الـ `Ready Queue` ليختار منها الـ `Scheduler`.",
  },
  {
    id: "q-m5-06",
    moduleId: "module-5",
    lessonSlug: "cpu-scheduling-and-overhead",
    difficulty: "hard",
    question: "ما الأثر السلبي لو صغّرنا الـ `Time Quantum` جداً جداً (مثلاً أقل بكتير من المعقول)؟",
    options: [
      "بتزيد عدد الـ `Context Switches` جداً، وبالتالي نسبة كبيرة من وقت الـ `CPU` بتضيع في الـ `Overhead` الإداري",
      "بتضيع ملفات الـ `SSD`",
      "بيتحول المعالج لـ `Multi-core`",
      "البرنامج بيخلص في خطوة واحدة",
    ],
    correctIndex: 0,
    explanation:
      "التبديل المفرط بيرفع نسبة الوقت الضائع في حفظ واستعادة السياق وتفريغ الكاش بدل تنفيذ البرامج.",
  },
  {
    id: "q-m5-07",
    moduleId: "module-5",
    lessonSlug: "cpu-scheduling-and-overhead",
    difficulty: "medium",
    question: "أيه الجملة الصحيحة حول تكلفة التبديل (`Context Switch Overhead`)؟",
    options: [
      "الـ `Context Switch` لا يستهلك أي وقت معالجة نهائياً",
      "توازن حجم الـ `Time Quantum` مهم لتقليل نسبة الـ `Overhead` مع الحفاظ على سرعة الاستجابة",
      "كلما زاد التبديل كلما زاد الوقت الفعلي المتاح لحسابات التطبيقات",
      "الـ `Overhead` يحدث فقط عند إغلاق الجهاز",
    ],
    correctIndex: 1,
    explanation:
      "لازم `Time Quantum` يكون أكبر بمراحل من وقت `Context Switch` عشان تبقى نسبة الـ `Overhead` صغيرة ومقبولة.",
  },

  // Module 6 (Questions 35 - 41)
  {
    id: "q-m6-01",
    moduleId: "module-6",
    lessonSlug: "single-core-vs-multi-core",
    difficulty: "easy",
    question: "ماذا يتيح المعالج متعدد الأنوية (`Multi-core`) مقارنةً بالمعالج ذي النواة الواحدة؟",
    options: [
      "تنفيذ عدة `Threads` فعلياً بالتوازي (`Parallel Execution`) في نفس اللحظة، كل خيط على نواة",
      "تخزين الملفات بشكل دائم بدون `SSD`",
      "إلغاء الـ `RAM` تماماً",
      "تشغيل خيط واحد أسرع بعدد لا نهائي بدون حدود حرارة",
    ],
    correctIndex: 0,
    explanation:
      "كل نواة وحدة معالجة مستقلة، فوجود `N` أنوية بيسمح بتنفيذ `N` خيوط معاً في نفس اللحظة.",
  },
  {
    id: "q-m6-02",
    moduleId: "module-6",
    lessonSlug: "smp-architecture",
    difficulty: "medium",
    question: "في نظام `Symmetric Multiprocessing (SMP)`، كيف يتم توزيع الصلاحيات بين الأنوية؟",
    options: [
      "نواة واحدة فقط تدير الـ `OS` والباقي ممنوع من الجدولة",
      "كل الأنوية متساوية في الصلاحيات وتشارك الذاكرة وتستطيع تشغيل كود الـ `OS` وجدولة الخيوط",
      "نواة واحدة للشبكة والتانية للوحة المفاتيح فقط",
      "الأنوية لا تتشارك نفس الـ `RAM`",
    ],
    correctIndex: 1,
    explanation:
      "في `SMP` كل الأنوية متكافئة (`Peers`) وتقدر تنفذ أي مهمة ونظام التشغيل بشكل متوازن.",
  },
  {
    id: "q-m6-03",
    moduleId: "module-6",
    lessonSlug: "amp-architecture",
    difficulty: "medium",
    question: "في النموذج الكلاسيكي لـ `Asymmetric Multiprocessing (AMP)`، كيف تعمل المعالجات أو الأنوية؟",
    options: [
      "معالج/نواة رئيسية (`Master`) تدير النظام والجدولة وتوزع المهام على معالجات/أنوية تابعة (`Workers`)",
      "كل نواة تعمل بنظام تشغيل مختلف من غير تواصل",
      "مفيش أي تنسيق ولا رئيس ولا جدول",
      "الـ `RAM` تتحكم في المعالج",
    ],
    correctIndex: 0,
    explanation:
      "الـ `AMP` الكلاسيكي بيخصص أدوار غير متماثلة، أشهرها علاقة `Master-Worker` لإدارة النظام من وحدة واحدة.",
  },
  {
    id: "q-m6-04",
    moduleId: "module-6",
    lessonSlug: "amp-architecture",
    difficulty: "hard",
    question: "هل نموذج `AMP` الكلاسيكي (نواة واحدة محتكرة لإدارة الـ `OS`) يصف تصميم أنظمة تشغيل الحواسيب واللابتوبات الحديثة؟",
    options: [
      "أيوة، كل لابتوب حديث بيستخدم `AMP` الكلاسيكي",
      "لأ، هو نموذج معماري كلاسيكي/متخصص، بينما أنظمة الحواسيب الحديثة تعتمد نموذج `SMP` على أنوية متعاونة",
      "لأ، لأن الحواسيب الحديثة فيها نواة واحدة فقط",
      "أيوة، ويندوز وماك ممنوعين من `SMP`",
    ],
    correctIndex: 1,
    explanation:
      "الأجهزة الاستهلاكية الحديثة تعتمد `SMP` في نظام التشغيل، ونموذج `AMP` الكلاسيكي نموذج تاريخي أو مخصص لبعض الأنظمة المدمجة.",
  },
  {
    id: "q-m6-05",
    moduleId: "module-6",
    lessonSlug: "multi-core-scheduling-and-parallelism",
    difficulty: "medium",
    question: "ما الفرق الدقيق بين `Concurrency` و `Parallelism`؟",
    options: [
      "`Concurrency` يعني إدارة وتقدم عدة مهام معاً (ولو بالتناوب على نواة واحدة)، بينما `Parallelism` يعني تنفيذها فعلياً في نفس اللحظة على عدة أنوية",
      "`Parallelism` ينفع على نواة واحدة بدون مشاكل",
      "`Concurrency` يتطلب 4 أنوية على الأقل",
      "الاتنين نفس المعنى الحرفي تماماً",
    ],
    correctIndex: 0,
    explanation:
      "`Concurrency` يتعلق بالهيكلة والتناوب الزمني، بينما `Parallelism` تنفيذ متزامن فعلي يتطلب عدة وحدات معالجة.",
  },
  {
    id: "q-m6-06",
    moduleId: "module-6",
    lessonSlug: "multi-core-scheduling-and-parallelism",
    difficulty: "hard",
    question: "جهاز فيه `4 Cores` شغال عليه `12 Runnable Threads` تحت نظام تشغيل حديث. ما الذي يحدث فعلياً؟",
    options: [
      "4 خيوط بس بتشتغل والـ 8 التانيين بيتمسحوا",
      "يتم تنفيذ 4 خيوط معاً بالتوازي (`Parallel`) على الـ 4 أنوية، مع تبديل زمني (`Time Sharing`) لإعطاء الدور لباقي الـ 12 خيط",
      "12 خيط بتشتغل في نفس اللحظة الحرفية بدون أي تبديل",
      "نواة واحدة بتشغل الـ 12 و 3 أنوية مطفيين",
    ],
    correctIndex: 1,
    explanation:
      "أنظمة التشغيل الحديثة بتجمع بين `Multi-core Parallelism` وبين `Time Sharing` على كل نواة لخدمة عدد خيوط أكبر من عدد الأنوية.",
  },
  {
    id: "q-m6-07",
    moduleId: "module-6",
    lessonSlug: "smp-architecture",
    difficulty: "hard",
    question: "ليه الـ `Scheduler` في أنظمة `SMP` بيفضل أحياناً يرجع الـ `Thread` لنفس النواة اللي كان شغال عليها (`Processor Affinity`)؟",
    options: [
      "لأن بيانات الـ `Thread` لسه ممكن تكون دافية في الـ `CPU Cache` بتاع النواة دي فتسرع الأداء",
      "لأن النواة التانية ما بتعرفش تقرأ الـ `RAM`",
      "لأن الـ `Thread` محفور على النواة فيزيائياً",
      "عشان يقلل حجم الـ `SSD`",
    ],
    correctIndex: 0,
    explanation:
      "بقاء الخيط على نفس النواة بيستفيد من `Cache Warmth` ويقلل نقل البيانات بين كاشات الأنوية.",
  },

  // Module 7 (Questions 42 - 48)
  {
    id: "q-m7-01",
    moduleId: "module-7",
    lessonSlug: "ram-and-process-start",
    difficulty: "easy",
    question: "ليه الـ `RAM` مناسبة لتشغيل العمليات النشطة أكثر من الـ `SSD`؟",
    options: [
      "لأن زمن الوصول فيها أسرع بمئات لآلاف المرات وتدعم الوصول السريع المباشر بالبايت للمعالج",
      "لأنها بتحفظ البيانات بعد فصل الكهرباء",
      "لأن مساحتها أكبر من الهارد ديسك دايماً",
      "لأنها مش محتاجة كهرباء أصلاً",
    ],
    correctIndex: 0,
    explanation:
      "المعالج السريع محتاج ذاكرة بزمن وصول بالنانوثانية زي الـ `RAM`، عكس التخزين الدائم الأبطأ بكتير.",
  },
  {
    id: "q-m7-02",
    moduleId: "module-7",
    lessonSlug: "process-memory-layout",
    difficulty: "medium",
    question: "فين بتتخزن المتغيرات المحلية (`Local Variables`) وعناوين الرجوع عند استدعاء الدوال؟",
    options: [
      "في الـ `Stack`",
      "في الـ `Heap`",
      "في الـ `Code Section`",
      "في الـ `File System`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Stack` بيحجز `Stack Frame` لكل استدعاء دالة عشان يخزن متغيراتها المحلية وعنوان الرجوع بنظام `LIFO`.",
  },
  {
    id: "q-m7-03",
    moduleId: "module-7",
    lessonSlug: "process-memory-layout",
    difficulty: "medium",
    question: "إيه الفرق الأساسي بين الـ `Heap` والـ `Stack` في مساحة عناوين العملية؟",
    options: [
      "الـ `Stack` منظم وتلقائي لاستدعاءات الدوال وحجمه محدود، بينما الـ `Heap` مخصص للتخصيص الديناميكي المرن وقت التشغيل",
      "الـ `Heap` للقراءة فقط زي الـ `Code Section`",
      "الـ `Stack` بيتشاركوه كل التطبيقات مع بعض",
      "الـ `Heap` هو اللي بيحصل فيه `Stack Overflow`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Stack` أوتوماتيكي وسريع لبيانات الدوال المؤقتة، والـ `Heap` مرن لتخصيص كائنات ومصفوفات بأحجام وعمر غير محددين مسبقاً.",
  },
  {
    id: "q-m7-04",
    moduleId: "module-7",
    lessonSlug: "virtual-memory-and-paging",
    difficulty: "medium",
    question: "إيه الفائدة المباشرة لنظام الـ `Paging` في إدارة الذاكرة؟",
    options: [
      "يسمح بتوزيع صفحات العملية (`Pages`) على أي `Frames` فاضية في الـ `RAM` من غير ما نحتاج مساحة متصلة واحدة",
      "يمسح كل الـ `Processes` أول ما الرام توصل للنص",
      "يلغي الـ `Page Table` تماماً",
      "يخلي حجم كل البرامج 4 كيلوبايت بالظبط",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Paging` بيقضي على التشتت الخارجي (`External Fragmentation`) عن طريق تقسيم الذاكرة لوحدات متساوية الحجم.",
  },
  {
    id: "q-m7-05",
    moduleId: "module-7",
    lessonSlug: "virtual-memory-and-paging",
    difficulty: "hard",
    question: "متى يحدث `Page Fault` أثناء تشغيل برنامج؟",
    options: [
      "لما البرنامج يحاول يوصل لـ `Page` افتراضية غير محملة حالياً في الـ `RAM` (أو غير مسموح بها)",
      "لما بطارية اللابتوب تقل عن 50%",
      "لما نغير الخلفية",
      "لما يشتغل معالج `Multi-core`",
    ],
    correctIndex: 0,
    explanation:
      "إذا حاول الـ `MMU` ترجمة عنوان صفحة ليست موجودة حالياً في `Physical RAM`، بيرفع `Page Fault` عشان الـ `OS` يحملها من القرص.",
  },
  {
    id: "q-m7-06",
    moduleId: "module-7",
    lessonSlug: "ram-vs-storage-management",
    difficulty: "easy",
    question: "أي عبارة تصف العلاقة بين الـ `RAM` والتخزين (`SSD/HDD`) بشكل سليم؟",
    options: [
      "الـ `RAM` متطايرة وسريعة لتشغيل العمليات النشطة، والتخزين دائم وأبطأ لحفظ الملفات والبرامج حتى بعد قفل الجهاز",
      "الاتنين دائمين بس الـ `RAM` أبطأ",
      "الـ `CPU` ينفذ البرامج من الـ `SSD` مباشرة بدون نسخ للـ `RAM`",
      "لو الـ `SSD` كبير مش محتاجين `RAM`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `RAM` للعمل اللحظي وتفقد محتواها بانقطاع الطاقة، أما التخزين فدائم (`Non-Volatile`) وأبطأ بكتير.",
  },
  {
    id: "q-m7-07",
    moduleId: "module-7",
    lessonSlug: "virtual-memory-and-paging",
    difficulty: "hard",
    question: "ما اسم المكون الهاردوير داخل المعالج الذي يتولى ترجمة `Virtual Address` إلى `Physical Address` بسرعة بمساعدة الـ `Page Table`؟",
    options: [
      "`MMU` (`Memory Management Unit`)",
      "`SSD Controller`",
      "`Print Spooler`",
      "`Mutex`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `MMU` هو وحدة الهاردوير التي تترجم العناوين الافتراضية لفيزيائية وتتحقق من صلاحيات كل صفحة.",
  },

  // Module 8 (Questions 49 - 54)
  {
    id: "q-m8-01",
    moduleId: "module-8",
    lessonSlug: "hdd-vs-ssd-and-filesystems",
    difficulty: "easy",
    question: "ليه الـ `SSD` أسرع بكتير في الوصول العشوائي للملفات من الـ `HDD`؟",
    options: [
      "لأن الـ `SSD` إلكتروني بشرائح فلاش بدون أجزاء ميكانيكية متحركة أو رأس قراءة يدور",
      "لأنه بيتصل بكارت الشاشة",
      "لأنه مش بيحتاج `File System`",
      "لأنه ذاكرة متطايرة زي الـ `RAM`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `HDD` بيعاني من تأخير حركة الرأس الميكانيكي ودوران الأسطوانة، بينما الـ `SSD` وصوله إلكتروني فوري.",
  },
  {
    id: "q-m8-02",
    moduleId: "module-8",
    lessonSlug: "hdd-vs-ssd-and-filesystems",
    difficulty: "medium",
    question: "إيه وظيفة الـ `File System`؟",
    options: [
      "تنظيم بلوكات التخزين الخام في شكل ملفات ومجلدات ليها أسماء وبيانات وصفية وصلاحيات",
      "تبريد شريحة المعالج",
      "تحديد الـ `Time Quantum` للـ `CPU`",
      "ترجمة لغة `HTML` في المتصفح",
    ],
    correctIndex: 0,
    explanation:
      "الـ `File System` هو الطبقة اللي بتخلي مساحة القرص المرقمة تظهر كمجلدات وملفات مرتبة وسهلة الإدارة.",
  },
  {
    id: "q-m8-03",
    moduleId: "module-8",
    lessonSlug: "io-devices-and-drivers",
    difficulty: "easy",
    question: "ما هو الـ `Device Driver`؟",
    options: [
      "برنامج مترجم متخصص بين واجهة نظام التشغيل العامة وبين جهاز عتاد محدد",
      "القرص الصلب نفسه",
      "المستخدم اللي بيشغل الكمبيوتر",
      "كابل توصيل الشاشة",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Device Driver` هو السوفتوير اللي بيعرف لغة جهاز هاردوير معين ويترجمها لأوامر موحدة يفهمها الـ `OS`.",
  },
  {
    id: "q-m8-04",
    moduleId: "module-8",
    lessonSlug: "interrupts-and-buffering",
    difficulty: "medium",
    question: "كيف يساعد الـ `Hardware Interrupt` في رفع كفاءة المعالج أثناء عمليات الـ `I/O`؟",
    options: [
      "يخلي المعالج يشتغل على مهام تانية بدل ما يلف في انتظار، ولما الجهاز يخلص يبعت له إشارة تنبيه",
      "يخلي المعالج يقف ما يعملش أي حاجة لحد ما القرص يخلص",
      "يلغي استخدام الـ `RAM` في النقل",
      "يضاعف سرعة دوران القرص الميكانيكي",
    ],
    correctIndex: 0,
    explanation:
      "المقاطعات (`Interrupts`) تغني عن `Polling` المضيّع للوقت وتسمح باستغلال المعالج أثناء انتظار الأجهزة البطيئة.",
  },
  {
    id: "q-m8-05",
    moduleId: "module-8",
    lessonSlug: "interrupts-and-buffering",
    difficulty: "medium",
    question: "إيه الهدف من استخدام الـ `Buffering` في عمليات الـ `I/O`؟",
    options: [
      "امتصاص فرق السرعة وتدفق البيانات بين الأجهزة البطيئة والمعالج السريع وتجميع البيانات في الـ `RAM`",
      "منع تشغيل الصوت والفيديو",
      "تغيير الـ `PID` بتاع العملية",
      "مسح الملفات المؤقتة قبل استخدامها",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Buffer` بيجمع البيانات مؤقتاً في `RAM` عشان يقلل تكرار المقاطعات ويمنع تقطيع التدفق زي الصوت والفيديو.",
  },
  {
    id: "q-m8-06",
    moduleId: "module-8",
    lessonSlug: "interrupts-and-buffering",
    difficulty: "hard",
    question: "ليه استخدام حلقة انتظار (`Polling` / `Busy Waiting`) بدل `Interrupt` لقراءة ملف كبير بيعتبر تصميم سيئ غالباً؟",
    options: [
      "لأن المعالج بيهدر ملايين الدورات في فحص حالة القرص بدلاً من تنفيذ خيوط أخرى جاهزة",
      "لأن الـ `Polling` بيمسح `PCB` العملية",
      "لأن القرص لا يقرأ إلا مع `Deadlock`",
      "لأن الـ `Polling` يتطلب 8 أنوية",
    ],
    correctIndex: 0,
    explanation:
      "في `Busy Waiting` المعالج يظل مشغولاً بفحص لا فائدة منه، بينما وضع الخيط في `Waiting` وانتظار `Interrupt` يحرر النواة.",
  },

  // Module 9 (Questions 55 - 60)
  {
    id: "q-m9-01",
    moduleId: "module-9",
    lessonSlug: "system-calls-and-modes",
    difficulty: "easy",
    question: "إيه هي الـ `System Call`؟",
    options: [
      "الطلب البرمجي الرسمي الذي يرسله تطبيق في `User Space` إلى الـ `Kernel` لتنفيذ خدمة نظام محمية",
      "مكالمة فيديو عبر الإنترنت",
      "دالة حسابية بتجمع رقمين في متغير محلي",
      "كابل ربط المعالج باللوحة الأم",
    ],
    correctIndex: 0,
    explanation:
      "الـ `System Call` هي الواجهة المنظمة التي تطلب بها البرامج خدمات مثل فتح الملفات أو إنشاء العمليات من النواة.",
  },
  {
    id: "q-m9-02",
    moduleId: "module-9",
    lessonSlug: "system-calls-and-modes",
    difficulty: "medium",
    question: "ما الذي يتغير في المعالج لحظة تنفيذ `System Call` (مثل `open()` أو `read()`)؟",
    options: [
      "يتحول المعالج من `User Mode` إلى `Kernel Mode` لتنفيذ الخدمة بأمان ثم يعود لـ `User Mode`",
      "يتحول الجهاز إلى وضع الإيقاف",
      "تتوقف الـ `RAM` عن العمل",
      "يظل المعالج في `User Mode` وينفذ تعليمات الهاردوير مباشرة",
    ],
    correctIndex: 0,
    explanation:
      "بفضل `Dual-Mode Operation`، تعليمة الـ `Trap / syscall` تنقل المعالج إلى `Kernel Mode` وتسمح للنواة بتنفيذ الخدمة المحمية ثم إرجاع الوضع.",
  },
  {
    id: "q-m9-03",
    moduleId: "module-9",
    lessonSlug: "system-call-categories-and-flow",
    difficulty: "easy",
    question: "دوال مثل `open()`, `read()`, `write()`, `close()` بتنتمي لأي فئة من الـ `System Calls`؟",
    options: [
      "إدارة الملفات (`File Management`)",
      "تلوين النوافذ",
      "جدولة الأنوية",
      "حسابات الجبر الخطي",
    ],
    correctIndex: 0,
    explanation:
      "هذه النداءات الأساسية مسؤولة عن فتح وقراءة وكتابة وإغلاق الملفات عبر نظام الملفات.",
  },
  {
    id: "q-m9-04",
    moduleId: "module-9",
    lessonSlug: "system-call-categories-and-flow",
    difficulty: "hard",
    question: "أيه أدق مقارنة بين الـ `System Call` والـ `Hardware Interrupt`؟",
    options: [
      "الـ `System Call` طلب متزامن ومقصود من البرنامج، بينما `Hardware Interrupt` إشارة غير متزامنة من عتاد خارجي",
      "الـ `Hardware Interrupt` بيكتبه المبرمج في سطر كود محدد ليطلب فتح ملف",
      "الـ `System Call` لا يدخل `Kernel Mode` أبداً",
      "الاتنين متطابقين في السبب والتوقيت",
    ],
    correctIndex: 0,
    explanation:
      "التطبيق يطلب `System Call` عمداً عند نقطة معينة في الكود (`Synchronous`)، أما المقاطعة فحدث خارجي في أي وقت (`Asynchronous`).",
  },
  {
    id: "q-m9-05",
    moduleId: "module-9",
    lessonSlug: "system-calls-and-modes",
    difficulty: "medium",
    question: "هل استدعاء دالة `Math.sqrt(16)` في تطبيق مستخدم يتطلب بالضرورة `System Call`؟",
    options: [
      "لأ، دي عملية حسابية بحتة بتتنفذ جوا `User Mode` من غير حاجة لخدمات النواة",
      "أيوة، أي سطر كود لازم يعمل `System Call`",
      "أيوة، لازم يفتح ملف على `SSD` الأول",
      "لأ، لأنها بتتنفذ على كارت الشبكة",
    ],
    correctIndex: 0,
    explanation:
      "الحسابات العادية على بيانات البرنامج لا تمس موارد محمية ولا تحتاج دخول `Kernel Mode`.",
  },
  {
    id: "q-m9-06",
    moduleId: "module-9",
    lessonSlug: "system-call-categories-and-flow",
    difficulty: "medium",
    question: "ليه مكتبات اللغة القياسية (زي `libc`) بتغلف الـ `System Calls` في دوال جاهزة للمبرمج؟",
    options: [
      "لتسهيل الاستخدام وإخفاء تفاصيل تعليمات التجميع (`Assembly / Trap`) الخاصة بكل معالج ونظام",
      "لتعطيل الـ `OS`",
      "لإلغاء الـ `Kernel Mode`",
      "لتحويل كل البرامج لـ `Single-process`",
    ],
    correctIndex: 0,
    explanation:
      "مكتبات النظام بتوفر واجهة سهلة ومتوافقة وبتتولى هي وضع أرقام النداء وتنفيذ تعليمة الـ `Trap / syscall`.",
  },

  // Module 10 (Questions 61 - 66)
  {
    id: "q-m10-01",
    moduleId: "module-10",
    lessonSlug: "race-conditions-and-critical-sections",
    difficulty: "easy",
    question: "ماذا نسمي الموقف الذي تعتمد فيه النتيجة النهائية لبيانات مشتركة على التوقيت العشوائي لتبديل الخيوط التي تعدلها؟",
    options: [
      "`Race Condition`",
      "`Page Fault`",
      "`Time Sharing`",
      "`Load Balancing`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Race Condition` بتحصل لما تتسابق الخيوط على تعديل بيانات مشتركة في غياب التزامن الصحيح.",
  },
  {
    id: "q-m10-02",
    moduleId: "module-10",
    lessonSlug: "race-conditions-and-critical-sections",
    difficulty: "medium",
    question: "ما المقصود بمبدأ `Mutual Exclusion` لحماية الـ `Critical Section`؟",
    options: [
      "منع وجود أكثر من خيط واحد داخل الـ `Critical Section` لنفس المورد المشترك في نفس اللحظة",
      "تشغيل كل الخيوط في نفس الـ `Critical Section` معاً",
      "منع الخيوط من استخدام الـ `Heap` نهائياً",
      "مسح المورد المشترك عند بدء البرنامج",
    ],
    correctIndex: 0,
    explanation:
      "`Mutual Exclusion` يضمن الدخول الحصري لخيط واحد فقط لمنع تضارب التعديلات.",
  },
  {
    id: "q-m10-03",
    moduleId: "module-10",
    lessonSlug: "mutex-and-semaphore",
    difficulty: "medium",
    question: "أيه أهم فرق بين الـ `Mutex` والـ `Semaphore`؟",
    options: [
      "الـ `Mutex` قفل بملكية فردية (اللي قفله هو اللي يفتحه)، بينما `Semaphore` عداد مرن (`wait/signal`) يصلح لتقييد عدد من المستخدمين أو التنبيه",
      "الـ `Semaphore` بيستخدم للذاكرة بس والـ `Mutex` للشبكة بس",
      "الـ `Mutex` بيسمح بـ 10 خيوط يدخلوا سوا",
      "مفيش أي فرق بين الاتنين نهائياً",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Mutex` يرتبط بمفهوم الملكية وحماية مورد حصري، بينما `Semaphore` آلية عدّ وتنسيق إشارات.",
  },
  {
    id: "q-m10-04",
    moduleId: "module-10",
    lessonSlug: "deadlock-and-prevention",
    difficulty: "easy",
    question: "متى تقع عمليتان في حالة `Deadlock`؟",
    options: [
      "لما كل عملية تكون ماسكة مورد ومستنية مورد تاني ماسكاه العملية التانية ومحدش فيهم هيسيبه للأبد",
      "لما عملية تخلص شغلها وتنتهي بنجاح",
      "لما المعالج يبدل بين مهمتين بالـ `Time Sharing`",
      "لما يزيد حجم الـ `RAM`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Deadlock` هو انتظار دائري مغلق بين عمليات متنافسة على موارد غير قابلة للمشاركة، فبتقف للأبد.",
  },
  {
    id: "q-m10-05",
    moduleId: "module-10",
    lessonSlug: "deadlock-and-prevention",
    difficulty: "hard",
    question: "أي من الشروط الأربعة التالية ليس من شروط حدوث `Deadlock` (Coffman Conditions)؟",
    options: [
      "`Mutual Exclusion`",
      "`Hold and Wait`",
      "`Time Sharing`",
      "`Circular Wait`",
    ],
    correctIndex: 2,
    explanation:
      "الشروط الأربعة هي: `Mutual Exclusion`, `Hold and Wait`, `No Preemption`, و `Circular Wait`. الـ `Time Sharing` مش شرط للـ `Deadlock`.",
  },
  {
    id: "q-m10-06",
    moduleId: "module-10",
    lessonSlug: "deadlock-and-prevention",
    difficulty: "hard",
    question: "إزاي تقنية `Lock Ordering` (توحيد ترتيب طلب الأقفال لكل الخيوط) بتمنع الـ `Deadlock`؟",
    options: [
      "بتكسر شرط الـ `Circular Wait` لأن مستحيل عملية تمسك قفل رقمه أكبر وتطلب قفل رقمه أصغر في نفس الدورة",
      "بتلغي الـ `Mutex` وتسمح بـ `Race Condition`",
      "بتوقف الـ `Multi-core`",
      "بتحول الأقفال إلى ملفات على الـ `SSD`",
    ],
    correctIndex: 0,
    explanation:
      "ترتيب طلب الأقفال بترتيب عالمي موحد يمنع تشكل دائرة انتظار مغلقة (`Circular Wait`)، وبالتالي يستحيل حدوث `Deadlock`.",
  },
];
