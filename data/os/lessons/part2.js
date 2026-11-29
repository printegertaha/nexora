export const OS_LESSONS_PART_2 = [
  // =========================================================================
  // MODULE 4: Threads and Multithreading (Lessons 17 - 20)
  // =========================================================================
  {
    slug: "what-is-a-thread",
    moduleId: "module-4",
    order: 17,
    title: "ما هو الـ Thread؟ والفرق بينه وبين الـ Process",
    englishTitle: "What is a Thread? & Process vs Thread",
    estimatedMinutes: 8,
    whyItMatters:
      "أحياناً بنقول «الـ Process بتشتغل»، لكن جوا نظام التشغيل الحديث اللي بيتجدول على نواة الـ `CPU` فعلياً هو الـ `Thread`!",
    objectives: [
      "تفهم تعريف الـ `Thread` كأصغر وحدة تنفيذ بيجدولها نظام التشغيل.",
      "تميز بالظبط إيه اللي الـ `Threads` بتتشاركه جوا نفس الـ `Process` وإيه اللي بيخص كل `Thread` لوحده.",
    ],
    explanation: [
      "الـ `Thread` (خيط التنفيذ) هو مسار تنفيذ مستقل جوا الـ `Process`. أي `Process` لما بتتعمل، بيكون جواها على الأقل `Thread` واحد رئيسي (`Main Thread`)، وممكن تضيف `Threads` تانية عشان تنفذ كذا وظيفة جوا نفس البرنامج في نفس الوقت.",
      "الفرق العبقري بين `Process` و `Thread` في الموارد: الـ `Threads` اللي جوا نفس الـ `Process` عايشين في نفس البيت؛ فبيتشاركوا مساحة الكود (`Code`)، والبيانات العامة (`Global Data`)، والـ `Heap`، والملفات المفتوحة (`Open Files`). ده بيخلي إنشاء `Thread` وتبادل البيانات جواها خفيف وسريع جداً.",
      "بس إيه اللي ما ينفعش يتشاركوه؟ كل `Thread` لازم يكون ليه `Program Counter` خاص (عشان كل واحد ممكن يكون واقف في سطر كود مختلف)، ومجموعة `Registers` خاصة، و `Stack` خاص بيه لتخزين استدعاءات الدوال والمتغيرات المحلية بتاعته، وحالة تنفيذ خاصة (`Ready / Running / Waiting`).",
    ],
    analogy: {
      title: "تشبيه شيفات في مطبخ واحد",
      text: "المطبخ كله بالثلاجة والتوابل والأدوات هو الـ `Process` (الموارد المشتركة). الشيفات اللي جوا المطبخ هما الـ `Threads`: كل شيف واقف عند خطوة مختلفة في وصفته (`Program Counter`) ومعاه طبق ومعلقة خاصة بيه (`Stack & Registers`)، بس كلهم بياخدوا المكونات من نفس الثلاجة (`Heap & Data`).",
    },
    technicalExample: {
      title: "تشريح `Code Editor` بـ 3 `Threads` جوا نفس الـ `Process`",
      description:
        "كل الـ `Threads` التلاتة شايفين نفس نصوص الملف المفتوح في الـ `Heap`، لكن كل واحد بينفذ سطر مختلف:",
      code: `Process: Code Editor (PID 5100)
  ├── Shared: Code Section, Heap (ملف الكود المفتوح), Open Files
  ├── Thread 1 (UI)       -> Stack 1, PC=0x1040 (رسم الكتابة فوراً)
  ├── Thread 2 (Linter)   -> Stack 2, PC=0x2890 (اكتشاف الأخطاء)
  └── Thread 3 (AutoSave) -> Stack 3, PC=0x3120 (حفظ النسخة كل 10 ثواني)`,
    },
    diagramType: "process-threads",
    interactiveType: "thread-inspector",
    interactivePrompt:
      "اضغط على أي `Thread` جوا الـ `Process` عشان تشوف إيه الموارد الخاصة بيه وإيه الموارد المشتركة.",
    keyTerms: ["Thread", "Process", "Stack", "Heap", "Program Counter"],
    misconceptions: [
      {
        myth: "الـ `Threads` جوا نفس الـ `Process` بيتشاركوا نفس الـ `Stack`.",
        reality:
          "غلط! كل `Thread` لازم يكون ليه `Stack` مستقل، لأن كل `Thread` بينادي دوال مختلفة وبيرجع منها بترتيب مختلف.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "الـ `Thread` بيتسمى أحياناً `Lightweight Process` (`LWP`) لأن تكلفة إنشائه والتبديل بينه أقل بكتير من `Process` كاملة.",
        "لو `Thread` واحد غيّر قيمة متغير في الـ `Heap`، التغيير ده بيبان فوراً لباقي الـ `Threads` في نفس الـ `Process`.",
      ],
    },
    knowledgeCheck: {
      question:
        "أي من المكونات التالية بيخص كل `Thread` لوحده ومش بيتشاركه مع باقي الـ `Threads` في نفس الـ `Process`؟",
      options: [
        "الـ `Heap` والمتغيرات العامة (`Global Data`)",
        "الـ `Stack` و الـ `Registers` و الـ `Program Counter`",
        "الملفات المفتوحة (`Open Files`)",
        "كود البرنامج الأساسي (`Code Section`)",
      ],
      correctIndex: 1,
      explanation:
        "كل `Thread` محتاج `Stack` خاص لاستدعاء الدوال، و `Program Counter` و `Registers` لمتابعة موقعه الشخصي في التنفيذ.",
    },
    summary:
      "الـ `Thread` هو وحدة التنفيذ جوا الـ `Process`: بيتشارك مع إخواته في الكود والـ `Heap` والملفات، لكنه بيمتلك `Stack` و `Registers` و `Program Counter` خاصين بيه.",
  },
  {
    slug: "thread-execution-and-scheduling",
    moduleId: "module-4",
    order: 18,
    title: "التحكم في الـ Threads وتنفيذها وجدولتها",
    englishTitle: "Thread Control, Execution & Scheduling",
    estimatedMinutes: 7,
    whyItMatters:
      "بما إن الـ `Thread` هو اللي بيشتغل فعلاً على النواة، لازم نعرف إزاي نظام التشغيل بيتابع حالته وبيبدل بين الـ `Threads` بسرعة.",
    objectives: [
      "تتعرف على `Thread Control Block (TCB)` ودوره.",
      "تفهم إن الـ `Scheduler` الحديث بيجدول الـ `Threads` مش الـ `Processes` ككتلة واحدة.",
      "تعرف ليه التبديل بين `Threads` من نفس الـ `Process` أسرع بكتير.",
    ],
    explanation: [
      "زي ما كل `Process` ليها `PCB`، كل `Thread` ليه سجل أصغر اسمه `Thread Control Block (TCB)`. الـ `TCB` بيحفظ الـ `Thread ID`، حالة الـ `Thread` (`Ready / Running / Waiting`)، قيم الـ `Registers`، الـ `Program Counter`، ومؤشر على الـ `Stack` بتاعه، بالإضافة لمؤشر على الـ `PCB` بتاع الـ `Process` الأم.",
      "في أنظمة التشغيل الحديثة (زي `Windows` و `Linux` و `macOS`)، وحدة الجدولة اللي بتدخل على الـ `Ready Queue` وتقف على نواة المعالج هي الـ `Thread`! لو عندك متصفح فيه 4 `Threads` جاهزة، يقدروا يشتغلوا بالتناوب أو حتى في نفس اللحظة على 4 أنوية مختلفة.",
      "وكمان لو حصل `Thread Context Switch` بين اتنين `Threads` تبع نفس الـ `Process`، نظام التشغيل مش بيحتاج يغير جداول الذاكرة (`Page Table` / `Address Space`) لأنهم في نفس البيت أصلاً — وده أسرع بكتير من التبديل بين عمليتين مختلفتين.",
    ],
    analogy: {
      title: "تشبيه تبديل الموظفين على نفس المكتب",
      text: "لما شيف يبدل مع شيف تاني في نفس المطبخ، الأدوات والثلاجة في مكانهم؛ يدوب التاني بيلبس مريلته ويمسك السكينة (`TCB Switch`). أما لو نقلنا لمطبخ شركة تانية خالص، لازم نشيل العدة ونغير المكان كله (`Process Switch`).",
    },
    technicalExample: {
      title: "التبديل بين `Thread` وآخر في نفس العملية",
      description:
        "خطوات خفيفة بدون تغيير خريطة الذاكرة (`Address Space`):",
      code: `Switch Thread T1 -> Thread T2 (Same Process P1):
  1. Save T1 Registers + PC + SP into TCB_1
  2. Keep Process P1 Address Space (No Page Table flush!)
  3. Load T2 Registers + PC + SP from TCB_2
  4. Resume T2 on CPU Core`,
    },
    diagramType: "process-threads",
    interactiveType: "thread-inspector",
    interactivePrompt:
      "اختبر اختيار عدة `Threads` جوا نفس العملية ولاحظ إن رقم الـ `Address Space` بيفضل ثابت بينما كل `TCB` ليه مؤشر مستقل.",
    keyTerms: ["Thread", "TCB", "Scheduler", "Context Switch"],
    misconceptions: [
      {
        myth: "الـ `Threads` اللي جوا نفس الـ `Process` ما ينفعش يشتغلوا على أنوية `CPU` مختلفة في نفس اللحظة.",
        reality:
          "لو فيه أكتر من نواة متاحة ونظام التشغيل بيدعم `Kernel-Level Threads`، تقدر كل نواة تنفذ `Thread` مختلف من نفس الـ `Process` في نفس اللحظة فعلاً!",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "حالة `Waiting` بتحصل على مستوى الـ `Thread`: لو `Thread` واحد طلب قراءة ملف ووقف ينتظر، باقي الـ `Threads` في نفس الـ `Process` تقدر تكمل شغل عادي.",
        "تطبيق مشهور زي مشغل الموسيقى بيخلي `Thread` لفك ضغط الصوت و `Thread` للواجهة عشان لو حركت النافذة الصوت ما يقطعش.",
      ],
    },
    knowledgeCheck: {
      question:
        "ليه الـ `Context Switch` بين اتنين `Threads` في نفس الـ `Process` أسرع من التبديل بين عمليتين مختلفتين؟",
      options: [
        "لأنهم ما عندهمش `Registers`",
        "لأنهم بيتشاركوا نفس الـ `Address Space` فمش محتاجين تغيير جداول الذاكرة",
        "لأن نظام التشغيل بيتجاهل حفظ الـ `Program Counter`",
        "لأن `Thread` التاني بيمسح الأول",
      ],
      correctIndex: 1,
      explanation:
        "وجود الـ `Threads` في نفس الـ `Address Space` بيوفر تكلفة تبديل جداول الذاكرة وتنظيف الـ `TLB`.",
    },
    summary:
      "الـ `Threads` بتتجدول باستخدام الـ `TCB` الخاص بكل خيط، والتبديل بين خيوط نفس العملية سريع لأنها بتتشارك نفس الـ `Address Space`.",
  },
  {
    slug: "user-vs-kernel-threads",
    moduleId: "module-4",
    order: 19,
    title: "خيوط المستخدم والنواة ونماذج الربط: Multithreading Models",
    englishTitle: "User-Level Threads, Kernel-Level Threads & Models",
    estimatedMinutes: 8,
    whyItMatters:
      "مش كل الـ `Threads` بتتعمل جوا النواة! أحياناً مكتبات البرمجة بتدير خيوط في `User Space`، وأحياناً الـ `OS` نفسه بيديرها. الفرق ده بيحدد هل البرنامج يستفيد من الـ `Multi-core` ولا لأ.",
    objectives: [
      "تفرق بين `User-Level Threads` و `Kernel-Level Threads`.",
      "تفهم الـ 3 نماذج الأساسية للربط: `Many-to-One`, `One-to-One`, `Many-to-Many`.",
      "تعرف مشكلة الـ `Blocking System Call` في نموذج `Many-to-One`.",
    ],
    explanation: [
      "في نوعين من الـ `Threads`: أول نوع `User-Level Threads (ULT)` ودي خيوط بتديرها مكتبة برمجية في `User Space` من غير ما الـ `Kernel` يحس بيهم — الـ `Kernel` شايفهم `Process` واحدة بس! ميزتها إنها سريعة جداً في الإنشاء والتبديل من غير `System Call`، بس عيبها القاتل: لو `Thread` واحد عمل طلب `I/O` بيوقف، الـ `Kernel` بيوقف الـ `Process` كلها! وكمان ما تقدرش توزعها على أنوية كتير.",
      "النوع التاني هو `Kernel-Level Threads (KLT)` ودي خيوط الـ `Kernel` عارفها وبيديرها ويجدولها بنفسه. لو `Thread` وقف للـ `I/O`، النواة بتشغل غيره عادي، وكمان بتتوزع على عدة أنوية `CPU` في نفس الوقت — وده اللي بتستخدمه أنظمة `Windows` و `Linux` الحديثة.",
      "العلاقة بينهم بتتلخص في 3 نماذج: `Many-to-One` (كل خيوط المستخدم راكبة على خيط نواة واحد)، `One-to-One` (كل خيط مستخدم قصاده خيط نواة مستقل — ده الأشهر في الأنظمة الحديثة)، و `Many-to-Many` (عدد من خيوط المستخدم بيتوزع على مجموعة من خيوط النواة).",
    ],
    analogy: {
      title: "تشبيه أتوبيس برقم واحد vs عربيات فردية",
      text: "في `Many-to-One`، 5 ركاب (`User Threads`) راكبين ميكروباص واحد (`Kernel Thread`). لو راكب واحد وقف يسأل المرور على عنوان، الميكروباص كله بيقف ومينفعش يمشي في حارتين في نفس الوقت. في `One-to-One`، كل راكب معاه عربيته، لو واحد وقف الباقي بيكمل ويمشوا على كذا حارة (`Cores`).",
    },
    technicalExample: {
      title: "مقارنة النماذج التلاتة",
      description:
        "كيف يرى نظام التشغيل الخيوط في كل نموذج:",
      code: `Many-to-One  : 4 User Threads ──▶ 1 Kernel Thread (نواة واحدة بس، Blocking يوقف الكل)
One-to-One   : 4 User Threads ──▶ 4 Kernel Threads (استغلال كامل للـ Multi-core)
Many-to-Many : N User Threads ──▶ M Kernel Threads (مرونة عالية، إدارة أعقد)`,
    },
    diagramType: "thread-models",
    interactiveType: "thread-inspector",
    interactivePrompt:
      "جرب في محول النماذج تضغط «طلب I/O من خيط 1» تحت `Many-to-One` وتحت `One-to-One` وراقب الفرق.",
    keyTerms: [
      "User-Level Threads",
      "Kernel-Level Threads",
      "One-to-One",
      "Many-to-One",
    ],
    misconceptions: [
      {
        myth: "بما إن `User-Level Threads` أسرع في التبديل، فهي دايماً أحسن للسيرفرات الحديثة.",
        reality:
          "في المعالجات الحديثة متعددة الأنوية، نموذج `One-to-One` (أو أنظمة هجينة ذكية زي Go Goroutines على `M:N`) مطلوب عشان تستغل كل الأنوية وما تتعطلش عند أول `I/O`.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "لغات حديثة زي `Go` (بـ `Goroutines`) بتبني طبقة خفيفة شبيهة بـ `Many-to-Many` فوق خيوط نظام التشغيل.",
        "في لينكس، `pthread_create` بينشئ خيط `One-to-One` بيشوفه الـ `Kernel` وبيجدوله على الأنوية.",
      ],
    },
    knowledgeCheck: {
      question:
        "في نموذج `Many-to-One`، إيه اللي هيحصل لو `User Thread` واحد نفذ `Blocking System Call` عشان يقرأ من القرص؟",
      options: [
        "باقي الـ `User Threads` بتشتغل أسرع",
        "العملية كلها بتتوقف لأن الـ `Kernel` شايفها `Thread` واحد بس",
        "الـ `Kernel` بينشئ 4 أنوية جديدة",
        "الذاكرة بتتمسح",
      ],
      correctIndex: 1,
      explanation:
        "لأن الـ `Kernel` لا يرى سوى خيط نواة واحد، حظره يؤدي لحظر باقي الخيوط الراكبة عليه.",
    },
    summary:
      "الربط بين `User-Level` و `Kernel-Level Threads` بيتم عبر 3 نماذج: `Many-to-One`، `One-to-One` (الأكثر شيوعاً في أنظمة التشغيل)، و `Many-to-Many`.",
  },
  {
    slug: "multithreading-benefits-sync",
    moduleId: "module-4",
    order: 20,
    title: "فوائد الـ Multithreading وأساسيات التزامن",
    englishTitle: "Benefits of Multithreading & Thread Synchronization Basics",
    estimatedMinutes: 7,
    whyItMatters:
      "ليه بنتعب نفسنا بكتابة برامج متعددة الخيوط رغم إن تنسيقها محتاج حذر؟ عشان 4 فوائد ضخمة، بس ليها شرط واحد: التزامن الصحيح.",
    objectives: [
      "تعدد الـ 4 فوائد الرئيسية للـ `Multithreading`: الاستجابة، المشاركة، الاقتصادية، وقابلية التوسع (`Scalability`).",
      "تدرك إن مشاركة الذاكرة بين الخيوط بتحتاج تنسيق (`Synchronization`) عشان البيانات ما تبوظش.",
    ],
    explanation: [
      "استخدام الـ `Multithreading` بيدي التطبيق 4 مميزات قوية جداً: 1) الاستجابة (`Responsiveness`): لو شغال على برنامج تقيل بيعمل تحميل من الإنترنت في `Thread` جانبي، واجهة البرنامج (`UI Thread`) بتفضل شغالة وبتستجيب للماوس من غير ما الشاشة تتجمد (`Not Responding`).",
      "2) مشاركة الموارد (`Resource Sharing`): الخيوط بتتشارك ذاكرة نفس الـ `Process` أوتوماتيك من غير ما تحتاج `IPC` معقد. 3) الاقتصادية (`Economy`): إنشاء وتبديل `Thread` أرخص بكتير في الوقت والـ `RAM` من إنشاء `Process` كاملة. 4) قابلية التوسع (`Scalability`): على معالج فيه 4 أو 8 أنوية، الخيوط تقدر تتنفذ بالتوازي الحقيقي فتخلص أسرع.",
      "لكن القوة دي جاية مع مسؤولية: بما إن خيطين يقدروا يعدلوا نفس المتغير في الـ `Heap` في نفس الوقت، ممكن يكتبوا فوق شغل بعض! عشان كده بنحتاج أساسيات الـ `Thread Synchronization` (التزامن) اللي بتضمن إن خيط واحد بس يلمس البيانات الحرجة في نفس اللحظة، وده اللي هنفك شفرته بالكامل في الوحدة العاشرة.",
    ],
    analogy: {
      title: "تشبيه تحديث نفس الجدول على السبورة",
      text: "لو اتنين محاسبين (`Threads`) جوا نفس الأوضة بيبصوا على نفس الخانة في السبورة (`Shared Heap`) عشان يزودوا الرصيد في نفس اللحظة، ممكن كل واحد يقرا الرقم القديم ويكتب رقم غلط. الحل إنهم يتفقوا على دور (`Synchronization`) — واحد يمسك القلم ويخلص ويسيبه للتاني.",
    },
    technicalExample: {
      title: "فصل الـ `UI Thread` عن الـ `Worker Thread`",
      description:
        "ليه تحميل ملف 500 MB في متصفح مش بيجمد زر الإلغاء أو السكرول:",
      code: `UI Thread     : شغال 60 مرة في الثانية يرسم الصفحة ويسمع الكليكات
Download Thread: واقف يستنى باكتات الشبكة ويكتب في القرص (Waiting/Running)
// لو الاتنين كانوا في Thread واحد، الصفحة كانت هتتجمد طول وقت التحميل!`,
    },
    diagramType: "process-threads",
    interactiveType: "thread-inspector",
    interactivePrompt:
      "فحص خيط الواجهة vs خيط الخلفية في المحاكي بيبينلك إزاي التطبيق يفضل مستجيب حتى لو خيط منهم دخل حالة `Waiting`.",
    keyTerms: ["Multithreading", "Responsiveness", "Scalability", "Synchronization"],
    misconceptions: [
      {
        myth: "إضافة 100 `Threads` لأي برنامج بتخليه أسرع 100 مرة تلقائياً.",
        reality:
          "لو جهازك فيه 4 أنوية، فوق حد معين زيادة الـ `Threads` بتزود تكلفة التبديل والتنسيق وممكن تبطئ البرنامج بدل ما تسرعه.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "في تطبيقات الويب والموبايل، القاعدة الذهبية هي: «ما تعملش عمليات تقيلة أو شبكة على الـ `Main/UI Thread` أبداً».",
        "تقنية `Thread Pool` بتعمل عدد مناسب من الخيوط الجاهزة وتعيد استخدامها بدل ما تنشئ وتمسح خيوط طول الوقت.",
      ],
    },
    knowledgeCheck: {
      question: "أيه الفائدة اللي بتخلي واجهة التطبيق تفضل تتحرك وتستجيب للمستخدم حتى أثناء تحميل ملف كبير؟",
      options: [
        "الاستجابة (`Responsiveness`) بفضل فصل الشغل الثقيل في `Thread` جانبي",
        "إلغاء الـ `RAM`",
        "تحويل الملف لصيغة نصية",
        "تقليل حجم الشاشة",
      ],
      correctIndex: 0,
      explanation:
        "تشغيل العمليات الطويلة في خيوط خلفية بيخلي خيط الواجهة (`UI Thread`) حر يستقبل تفاعلات المستخدم فوراً.",
    },
    summary:
      "الـ `Multithreading` بيدي استجابة عالية، مشاركة سهلة، تكلفة خفيفة، واستغلال لأنوية المعالج، لكنه بيتطلب تزامن (`Synchronization`) لحماية البيانات المشتركة.",
  },

  // =========================================================================
  // MODULE 5: Multitasking and Time Sharing (Lessons 21 - 24)
  // =========================================================================
  {
    slug: "multitasking-and-time-sharing",
    moduleId: "module-5",
    order: 21,
    title: "تعدد المهام ومشاركة الوقت: Multitasking & Time Sharing",
    englishTitle: "What is Multitasking & Time Sharing?",
    estimatedMinutes: 7,
    whyItMatters:
      "عمرك فكرت إزاي كمبيوتر قديم بنواة معالج واحدة كان بيشغلك أغنية، وبرامج شغالة، وساعة بتعد في نفس الوقت؟ السر هو مشاركة الوقت!",
    objectives: [
      "تفهم معنى `Multitasking` كامتداد لـ `Multiprogramming`.",
      "تعرف مفهوم `Time Sharing` كآلية لتقسيم وقت الـ `CPU` لشرائح سريعة بين المهام.",
    ],
    explanation: [
      "زمان في أنظمة الـ `Multiprogramming` الأولى، لو برنامج مسك الـ `CPU` وما عملش أي `I/O`، كان ممكن يفضل شغال لوحده بالـ 10 دقايق قبل ما يسيب الدور لغيره. ده ممتاز لإشغال المعالج، بس كارثة لمستخدم قاعد قدام الشاشة مستني الكيبورد يرد!",
      "عشان كده اتولد مفهوم `Multitasking` عن طريق آلية اسمها `Time Sharing`: بدل ما نسيب برنامج واحد يكمل للآخر، نظام التشغيل بيقسم وقت الـ `CPU` لأجزاء زمنية صغيرة جداً (بالمللي ثانية). كل `Thread` جاهز بياخد نوبة قصيرة، وبعدين الـ `Scheduler` ينقله ويدي النوبة للي بعده في دورة مستمرة.",
      "التكرار السريع ده بين المهام بيخلي كل التطبيقات تتقدم مع بعضها بشكل متناوب (`Concurrent`) وبيدي للمستخدم إحساس فوري إن كل حاجة شغالة في وقت واحد، رغم إن كل برنامج بياخد شرائح متقطعة من وقت المعالج.",
    ],
    analogy: {
      title: "تشبيه أستاذ الشطرنج ضد 5 لاعبين",
      text: "أستاذ شطرنج محترف (`1 CPU Core`) بيلعب ضد 5 لاعبين على 5 ترابيزات في نفس القاعة. بيمشي من ترابيزة 1 يلعب نقلة في ثانيتين، يروح لترابيزة 2 يلعب نقلة، وهكذا. كل لاعب حاسس إن المباراة شغالة معاه طول الوقت، رغم إن الأستاذ ما لعبش غير نقلة واحدة في نفس اللحظة!",
    },
    technicalExample: {
      title: "توزيع 30ms على 3 مهام بـ `Time Sharing`",
      description:
        "بافتراض شريحة زمنية 5ms على نواة واحدة:",
      code: `00-05ms: Browser   | 05-10ms: Editor | 10-15ms: Music
15-20ms: Browser   | 20-25ms: Editor | 25-30ms: Music
// خلال 30 مللي ثانية (0.03 ثانية)، الـ 3 تطبيقات اشتغلوا مرتين!`,
    },
    diagramType: "time-sharing",
    interactiveType: "time-sharing",
    interactivePrompt:
      "شغل محاكي الـ `Time Sharing` على نواة واحدة وراقب المخطط الزمني (`Timeline`) وهو بيبدل بين المهام.",
    keyTerms: ["Multitasking", "Time Sharing", "Time Quantum", "CPU"],
    misconceptions: [
      {
        myth: "الـ `Multitasking` مستحيل يحصل إلا لو الجهاز عنده أكتر من نواة (`Multi-core`).",
        reality:
          "لا! `Multitasking` بيحصل على نواة واحدة بفضل الـ `Time Sharing` السريع جداً بين الخيوط.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "أنظمة `Time Sharing` بدأت في الستينات عشان أكتر من مستخدم يتشاركوا جهاز Mainframe واحد من خلال عدة شاشات (`Terminals`).",
        "النقطة الأهم إن `Multitasking` بيدينا `Concurrency` (تقدم متناوب للمهام) حتى على نواة واحدة، مش بالضرورة `Parallelism`.",
      ],
    },
    knowledgeCheck: {
      question: "إيه الهدف الأساسي من الـ `Time Sharing` في أنظمة التشغيل التفاعلية؟",
      options: [
        "إن برنامج واحد يخلص بالكامل قبل ما غيره يبدأ",
        "توزيع وقت المعالج على شرائح قصيرة عشان كل البرامج تستجيب بسرعة للمستخدم",
        "إلغاء الحاجة للـ `Ready Queue`",
        "تشغيل الكود من القرص الصلب مباشرة",
      ],
      correctIndex: 1,
      explanation:
        "الـ `Time Sharing` بيضمن تبديل سريع ودوري يخلي كل التطبيقات تستجيب للمستخدم في وقت قصير جداً.",
    },
    summary:
      "الـ `Multitasking` عن طريق `Time Sharing` بيقسم وقت المعالج لشرائح زمنية قصيرة بالتناوب، عشان كذا برنامج يتقدموا سوا وتبقى استجابة الجهاز سريعة.",
  },
  {
    slug: "single-core-illusion",
    moduleId: "module-5",
    order: 22,
    title: "ليه معالج بنواة واحدة بيبان كأنه بيشغل برامج كتير مع بعض؟",
    englishTitle: "Why a Single-Core CPU Appears Simultaneous",
    estimatedMinutes: 6,
    whyItMatters:
      "ده بيفسر خدعة بصرية زمنية بتحصل قدام عينيك كل يوم — وبيوضح الفرق الدقيق بين التزامن الظاهري (`Concurrency`) والتوازي الحقيقي (`Parallelism`).",
    objectives: [
      "تفسر مقياس السرعة بين المعالج (النانوثانية/المللي ثانية) وإدراك العين البشرية.",
      "تميز بين `Concurrency` على نواة واحدة وبين `Parallelism`.",
    ],
    explanation: [
      "قاعدة فيزيائية حديدية: نواة `CPU` واحدة في أي لحظة زمنية محددة (`t`) ما تقدرش تنفذ غير `Thread` واحد فقط! مستحيل عقلياً وبرمجياً إن نواة واحدة تحسب سطرين من برنامجين مختلفين في نفس النانوثانية.",
      "إومال إزاي بنسمع أغنية وبنكتب كود وبنحمل ملف في نفس الوقت على جهاز بنواة واحدة؟ السر في فرق مقياس الزمن: العين والأذن البشرية ما بتلاحظش الفواصل لو أقل من 20 لـ 50 مللي ثانية (فكر في السينما اللي هي 24 صورة ثابتة في الثانية وبنشوفها حركة متصلة).",
      "نواة المعالج الحديثة بتنفذ مليارات العمليات في الثانية! فلما الـ `OS` يبدل بين مشغل الموسيقى ومحرر الكود والمتصفح كل كام مللي ثانية، عقلك بيدمج الفترات المتقطعة دي ويشوفها كأنها شغالة «في نفس اللحظة». المفهوم ده في علوم الكمبيوتر اسمه `Concurrency` (تداخل وتناوب المهام)، وهو مختلف عن `Parallelism` (تنفيذ متوازي فعلي في نفس اللحظة على عدة أنوية).",
    ],
    analogy: {
      title: "تشبيه لمبة الفيلم أو المروحة",
      text: "ريش المروحة التلاتة منفصلين، بس لما تلف بسرعة عالية عينك بتشوف دايرة متصلة! وبالمثل المعالج السريع لما يتنقل بين 5 مهام 100 مرة في الثانية، عينك بتشوفهم كلهم شغالين سوا.",
    },
    technicalExample: {
      title: "حقيقة النواة الواحدة عند أي لحظة زمنية `t`",
      description:
        "لقطة بالـ Microsecond بتوريك إن في أي لحظة واحدة بس شغال:",
      code: `t = 1.00ms : Core 0 ينفذ Browser Thread (Editor و Music في Ready Queue)
t = 5.00ms : Core 0 ينفذ Editor Thread  (Browser و Music في Ready Queue)
t = 9.00ms : Core 0 ينفذ Music Thread   (Browser و Editor في Ready Queue)
// للمستخدم بعد ثانية واحدة: التلاتة أنجزوا شغل وبانوا متزامنين!`,
    },
    diagramType: "time-sharing",
    interactiveType: "time-sharing",
    interactivePrompt:
      "جرب تضبط سرعة المحاكاة في مختبر الـ `Time Sharing` على بطيء عشان تشوف النواة الواحدة وهي بتشيل خيط واحد بس في المرة.",
    keyTerms: ["Single Core", "Concurrency", "Parallelism", "Time Sharing"],
    misconceptions: [
      {
        myth: "بما إن الأغنية شغالة وأنا بكتب في نفس الوقت، يبقى النواة الواحدة بتعمل حاجتين في نفس اللحظة.",
        reality:
          "هي بتنفذ جزء صغير من فك ضغط الصوت وتحطه في `Buffer` كارت الصوت، وبعدين تنقز فوراً تاخد ضغطة الكيبورد وترسم الحرف، بسرعة تفوق إدراكك.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "عبارة شهيرة في علوم الكمبيوتر للباحث Rob Pike: «`Concurrency` هو التعامل مع حاجات كتير في نفس الوقت؛ `Parallelism` هو تنفيذ حاجات كتير في نفس اللحظة».",
        "كارت الصوت وكارت الشبكة عندهم `Buffers` مستقلة، فحتى لو الـ `CPU` مشغول مللي ثانية في الكود، كارت الصوت بيكمل إخراج الصوت من الـ `Buffer` من غير تقطيع.",
      ],
    },
    knowledgeCheck: {
      question: "لو عندك معالج `Single-Core` واحد فقط، أي جملة صحيحة عن تنفيذ 3 برامج؟",
      options: [
        "النواة الواحدة بتنفذ الـ 3 برامج في نفس النانوثانية فعلاً",
        "النواة بتنفذ `Thread` واحد فقط في كل لحظة لكنها بتبدل بينهم بسرعة فائقة (`Concurrency`)",
        "لازم تقفل برنامجين عشان التالت يشتغل",
        "الـ `RAM` هي اللي بتنفذ البرنامجين التانيين",
      ],
      correctIndex: 1,
      explanation:
        "النواة الواحدة لا تنفذ إلا خيطاً واحداً في أي لحظة، والوهم بالتزامن ناتج عن سرعة الـ `Time Sharing`.",
    },
    summary:
      "نواة معالج واحدة بتنفذ خيط واحد بس في كل لحظة، لكن التبديل السريع بمعدل أسرع من إدراك البشر بيخلق وهم التشغيل المتزامن (`Concurrency`).",
  },
  {
    slug: "quantum-and-preemptive-scheduling",
    moduleId: "module-5",
    order: 23,
    title: "الشريحة الزمنية والجدولة الاستباقية: Time Quantum & Preemptive Scheduling",
    englishTitle: "CPU Time Quantum, Preemptive Scheduling & Ready Queue",
    estimatedMinutes: 8,
    whyItMatters:
      "لو برنامج دخل في `Infinite Loop` (`while(true) {}`)، ليه جهازك ما بيتجمدش للأبد زي زمان؟ بفضل `Preemptive Scheduling` و `Time Quantum`!",
    objectives: [
      "تفهم معنى `Time Quantum` (أو `Time Slice`).",
      "تفرق بين `Preemptive Scheduling` (الجدولة الاستباقية) و `Non-Preemptive`.",
      "تشوف دور الـ `Timer Interrupt` والـ `Ready Queue` في فرض النظام.",
    ],
    explanation: [
      "الـ `CPU Time Quantum` هو أقصى مدة زمنية مسموح للـ `Thread` يقعدها على المعالج في المرة الواحدة (مثلاً `4ms` أو `10ms`). كل ما المدة دي تخلص، رقاقة مؤقت في الهاردوير (`Hardware Timer`) بتبعت `Interrupt` للمعالج عشان تسحب التحكم لنظام التشغيل.",
      "هنا بيظهر الفرق الكبير بين نوعين من الجدولة: في `Non-Preemptive Scheduling` (غير الاستباقية)، نظام التشغيل بيستنى العملية تسيب المعالج بمزاجها (لما تخلص أو تطلب `I/O`). تخيل بقى لو عملية علقت في `while(true)`؛ هتمسك المعالج للأبد!",
      "أما في `Preemptive Scheduling` (الجدولة الاستباقية — وهي المعيار في كل أنظمة التشغيل الحديثة)، الـ `OS` من حقه يسحب المعالج غصب عن الـ `Thread` اللي شغال لما الـ `Time Quantum` يخلص أو لما يجي `Thread` تاني أولويته أعلى، ويرجع الخيط المسحوب للـ `Ready Queue` يستنى دوره الجاي.",
    ],
    analogy: {
      title: "تشبيه ميكروفون الندوة بوقت محدد",
      text: "في `Non-Preemptive`، المتحدث بيفضل ماسك المايك لحد ما يخلص كلامه — لو رغا ساعتين الباقي ينام. في `Preemptive`، فيه منظم ومعاه ساعة رملية (`Time Quantum`): أول ما الـ 3 دقايق يرنوا جرس (`Timer Interrupt`)، المنظم بياخد المايك غصب ويديه للي عليه الدور في الطابور (`Ready Queue`).",
    },
    technicalExample: {
      title: "تأثير حجم الـ `Time Quantum` على السلوك",
      description:
        "الموازنة الحساسة عند اختيار قيمة الـ `Quantum` (مثال خوارزمية `Round Robin`):",
      code: `Quantum صغير جداً (مثلاً 1ms):
  + استجابة لحظية فائقة للكل
  - Context Switches كتيرة جداً (Overhead عالي!)

Quantum كبير جداً (مثلاً 200ms):
  + Overhead قليل جداً
  - الجهاز يحس بالتقطيع والبطء لو في 10 برامج مستنية`,
    },
    diagramType: "time-sharing",
    interactiveType: "time-sharing",
    interactivePrompt:
      "غيّر قيمة الـ `Time Quantum` في المختبر (`1` vs `3` vs `5`) وراقب عدد الـ `Context Switches` وسرعة استجابة المهام!",
    keyTerms: [
      "Time Quantum",
      "Preemptive Scheduling",
      "Ready Queue",
      "Timer Interrupt",
    ],
    misconceptions: [
      {
        myth: "تقليل الـ `Time Quantum` لأصغر رقم ممكن دايماً بيخلي الجهاز أسرع.",
        reality:
          "لو بقى صغير أوي، المعالج هيقضي نسبة كبيرة من وقته بيعمل `Context Switch` بدل ما ينفذ كود البرامج نفسه.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "لو الخيط خلص شغله أو طلب `I/O` قبل ما الـ `Time Quantum` يخلص، نظام التشغيل مش بيستنى نهاية الـ Quantum — بيبدل فوراً لخيط تاني!",
        "شريحة الوقت النموذجية في أنظمة الديسكتوب الحديثة بتكون عادة بين `10ms` و `100ms` تقريباً حسب السياسة والأولويات.",
      ],
    },
    knowledgeCheck: {
      question: "أيه اللي بيمنع برنامج عالق في `Infinite Loop` إنه يوقف الجهاز كله في الأنظمة الحديثة؟",
      options: [
        "إن الـ `OS` بيمسح الكود قبل التشغيل",
        "الجدولة الاستباقية (`Preemptive Scheduling`) بمساعدة `Timer Interrupt` بعد كل `Time Quantum`",
        "إن لغة البرمجة ما فيهاش Loops",
        "إن الـ `SSD` بيفصل الكهربا",
      ],
      correctIndex: 1,
      explanation:
        "المؤقت بيدّي إشارة `Interrupt` لما يخلص الـ `Time Quantum` فنظام التشغيل بيسحب المعالج غصب (`Preemption`) ويدي فرص لباقي العمليات.",
    },
    summary:
      "الـ `Time Quantum` هو الحصة الزمنية للخيط على المعالج، و `Preemptive Scheduling` هي اللي بتسمح للنظام بسحب المعالج عند انتهاء الحصة وحفظ العدالة في `Ready Queue`.",
  },
  {
    slug: "cpu-scheduling-and-overhead",
    moduleId: "module-5",
    order: 24,
    title: "جدولة المعالج وتكلفة التبديل: CPU Scheduling & Overhead",
    englishTitle: "CPU Scheduling & Context Switching Overhead",
    estimatedMinutes: 8,
    whyItMatters:
      "إزاي الـ `Scheduler` بيقرر مين يخش المعالج الأول؟ هل اللي جه الأول؟ ولا الأقصر؟ ولا صاحب الأولوية؟ وإزاي بنقيس جودة الجدولة؟",
    objectives: [
      "تتعرف على دور الـ `CPU Scheduler` وأشهر معايير التقييم (`Turnaround`, `Waiting`, `Response Time`).",
      "تاخد فكرة واضحة عن سياسات مشهورة زي `FCFS` و `SJF` و `Round Robin` و `Priority`.",
      "تحسب تأثير `Context Switching Overhead` على الكفاءة الكلية.",
    ],
    explanation: [
      "لما يبقى في الـ `Ready Queue` 5 خيوط كلها مستعدة تشتغل، الـ `CPU Scheduler` هو الحكم اللي بيختار مين هيدخل على النواة دلوقتي. القرار ده مش عشوائي؛ الخوارزمية اللي بيستخدمها الـ `Scheduler` بتوازن بين أهداف متضاربة: أقصى استغلال للـ `CPU` (`CPU Utilization`)، سرعة إنهاء المهام (`Turnaround Time`)، وتقليل وقت الانتظار (`Waiting Time`) وسرعة أول رد (`Response Time`).",
      "أبسط خوارزمية هي `FCFS` (اللي يجي الأول يشتغل الأول)، بس عيبها لو مهمة طويلة جت الأول هتعطل مهام قصيرة وراها (`Convoy Effect`). خوارزمية `Round Robin` بتدي كل واحد `Time Quantum` متساوي وبتدور عليهم بالترتيب ودي ممتازة للاستجابة. وفيه جدولة بالأولويات (`Priority Scheduling`) والجدولة متعددة الطوابير (`Multilevel Feedback Queue`) اللي بتجمع بين المزايا دي في الأنظمة الحقيقية.",
      "وفي أي خوارزمية، لازم ننتبه إن كل تبديل بياخد `Context Switch Overhead`. لو الـ `Quantum` هو `10ms` ووقت الـ `Context Switch` هو `1ms`، فده معناه `~9%` من وقت المعالج رايح في التبديل. تقليل التبديلات غير الضرورية بيرفع الأداء الفعلي.",
    ],
    analogy: {
      title: "تشبيه طابور الطوارئ vs طابور البريد",
      text: "في مكتب البريد (`FCFS`)، لو واحد قدامك جاي يدفع 50 فاتورة، إنت ومعاك جواب واحد هتستناه يخلص. في `Round Robin` كل عميل ياخد دقيقتين ويلف، وفي المستشفى (`Priority`) الحالات الحرجة بتدخل قبل الزكام.",
    },
    technicalExample: {
      title: "تأثير الـ `Overhead` في حساب الكفاءة",
      description:
        "مقارنة بسيطة لنسبة الوقت الضائع في التبديل:",
      code: `Case A: Quantum = 2ms,  Switch Overhead = 1ms -> 2ms شغل / 3ms إجمالي (66% كفاءة)
Case B: Quantum = 19ms, Switch Overhead = 1ms -> 19ms شغل / 20ms إجمالي (95% كفاءة)`,
    },
    diagramType: "time-sharing",
    interactiveType: "time-sharing",
    interactivePrompt:
      "قارن في المحاكي بين `Quantum = 1` و `Quantum = 4` وشوف نسبة الوقت المستهلك في التبديل (`Switch Overhead`).",
    keyTerms: [
      "CPU Scheduling",
      "Round Robin",
      "Context Switch Overhead",
      "Response Time",
    ],
    misconceptions: [
      {
        myth: "الأنظمة الحديثة بتستخدم خوارزمية بسيطة واحدة زي `FCFS` بس.",
        reality:
          "أنظمة زي لينكس (`EEVDF` / `CFS`) وويندوز بتستخدم جداول معقدة وذكية بتوازن بين العدالة، الأولويات التفاعلية، وتكلفة التبديل.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "مشكلة مشهورة في الجدولة بالأولويات اسمها `Starvation` (الجوع): عملية بأولوية قليلة ممكن ما تاخدش المعالج أبداً لو فيه عمليات بأولوية عالية بتوصل طول الوقت. الحل هو `Aging` (نزود أولوية العملية كل ما تستنى أكتر).",
        "برامج الصوت والفيديو بتاخد أولوية تفاعلية أعلى عشان أي تأخير بسيط بيظهر كتقطيع مسموع.",
      ],
    },
    knowledgeCheck: {
      question:
        "لو `Time Quantum = 4ms` ووقت الـ `Context Switch = 1ms`، تقريباً كام في المية من الوقت بيضيع في التبديل لو التبديل بيحصل كل شريحة؟",
      options: ["0%", "20% (1ms من كل 5ms)", "50%", "80%"],
      correctIndex: 1,
      explanation:
        "كل دورة بتاخد `4ms` شغل + `1ms` تبديل = `5ms` إجمالي، يعني `1/5 = 20%` وقت إداري (`Overhead`).",
    },
    summary:
      "خوارزميات الـ `CPU Scheduling` بتحدد ترتيب اختيار الخيوط من الـ `Ready Queue`، ولازم توازن بين سرعة الاستجابة وتقليل `Context Switch Overhead`.",
  },

  // =========================================================================
  // MODULE 6: Multiprocessing and CPU Architecture (Lessons 25 - 28)
  // =========================================================================
  {
    slug: "single-core-vs-multi-core",
    moduleId: "module-6",
    order: 25,
    title: "معالج بنواة واحدة vs متعدد الأنوية والـ Multiprocessing",
    englishTitle: "Single-core vs Multi-core Processors & Multiprocessing",
    estimatedMinutes: 7,
    whyItMatters:
      "ليه المعالجات بطلت تزيد سرعتها في الجيجاهرتز زي زمان، واتجهت لإضافة 4 و 8 و 16 نواة جوا نفس الشريحة؟",
    objectives: [
      "تفرق بين الـ `CPU` كشريحة والـ `CPU Core` كوحدة تنفيذ.",
      "تفهم يعني إيه `Multiprocessing` سواء بعدة شرائح أو بشريحة `Multi-core`.",
      "تعرف ليه الشركات اتجهت للـ `Multi-core` (جدار الحرارة والطاقة).",
    ],
    explanation: [
      "زمان لما كنا نقول كمبيوتر فيه `CPU`، كان المعالج كله فيه نواة حساب وتحكم واحدة (`Single-Core Processor`). يعني دايماً فيه خط تنفيذ واحد بس شغال في أي لحظة، وكل التعددية بتحصل بالـ `Time Sharing`.",
      "في منتصف الألفينات، العلماء خبطوا في حد فيزيائي للحرارة واستهلاك الكهربا: لو زودنا تردد النواة الواحدة أكتر، الشريحة هتسخن جداً! فالحل الذكي كان نحط أكتر من نواة مستقلة جوا نفس شريحة المعالج (`Multi-core Processor` زي `Dual-Core` أو `Quad-Core`). كل `Core` عنده مسجلاته ووحدات حسابه (`ALU`) وبيقدر ينفذ `Thread` مستقل تماماً.",
      "المفهوم العام لوجود أكتر من وحدة معالجة بتشتغل مع بعض في نفس الجهاز هو `Multiprocessing` — سواء كان عندك معالجين منفصلين على اللوحة الأم (`Multi-socket` في السيرفرات) أو معالج واحد جواه عدة أنوية (`Multi-core`).",
    ],
    analogy: {
      title: "تشبيه توسيع المطعم بعدة طباخين",
      text: "لو عندك طباخ واحد (`Single-Core`) وعايز تطلع طلبات أسرع: ممكن تخليه يجري أسرع، بس هيتعب ويتحرق عند حد معين! الحل إنك تجيب 4 طباخين (`Quad-Core`) جوا نفس المطبخ: كل طباخ يمسك أوردر ويطبخه فعلاً في نفس اللحظة.",
    },
    technicalExample: {
      title: "مقارنة `1 Core` مع `4 Cores` في لحظة واحدة",
      description:
        "عدد الـ `Threads` اللي تقدر تتنفذ في نفس اللحظة بالظبط (`Parallelism`):",
      code: `Single-Core CPU (1 Core):
  t = 10ms -> Core 0: [Browser Thread 1]   (الحد الأقصى = 1 Thread لحظياً)

Quad-Core CPU (4 Cores):
  t = 10ms -> Core 0: [Browser Thread 1]
              Core 1: [Browser Thread 2]
              Core 2: [Code Editor Thread]
              Core 3: [Music Player Thread] (4 Threads شغالة مع بعض فعلياً!)`,
    },
    diagramType: "smp-amp",
    interactiveType: "multicore",
    interactivePrompt:
      "غيّر عدد الأنوية بين `1 Core` و `2 Cores` و `4 Cores` وشوف عدد الخيوط اللي بتتنفذ بالتوازي الحقيقي.",
    keyTerms: ["Single Core", "Multi-core", "CPU Core", "Multiprocessing"],
    misconceptions: [
      {
        myth: "جهاز بـ 4 أنوية هيشغل أي برنامج عادي أسرع 4 مرات أوتوماتيك.",
        reality:
          "لو البرنامج مكتوب بـ `Thread` واحد فقط (`Single-threaded`)، ففي أي لحظة هياخد نواة واحدة بس والـ 3 أنوية التانية مش هيسرعوه (إلا لو بتشغل برامج تانية جنبه).",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "تقنيات زي `Hyper-Threading` / `SMT` بتخلي النواة الفيزيائية الواحدة تبان لنظام التشغيل كأنها نواتين منطقيتين (`Logical Cores`) عشان تستغل أوقات الانتظار الدقيقة جوا النواة.",
        "في اللابتوبات والموبايلات الحديثة فيه أنوية قوية للأداء (`P-Cores`) وأنوية خفيفة لتوفير البطارية (`E-Cores`).",
      ],
    },
    knowledgeCheck: {
      question: "لو عندك معالج `Quad-Core` (4 أنوية) وفتحت برنامج واحد مصمم بـ `Single Thread`، كام نواة هتشتغل على تنفيذ البرنامج ده في نفس اللحظة؟",
      options: [
        "4 أنوية بتقسم السطر الواحد",
        "نواة واحدة في اللحظة الواحدة",
        "صفر أنوية",
        "نواتين دايماً",
      ],
      correctIndex: 1,
      explanation:
        "الخيط الواحد (`Single Thread`) عبارة عن تسلسل تعليمات متتالي، فلا يمكن تشغيله إلا على نواة واحدة في اللحظة الواحدة.",
    },
    summary:
      "الـ `Multi-core` بيحط عدة أنوية معالجة مستقلة في شريحة واحدة لتحقيق `Multiprocessing` وتنفيذ عدة خيوط فعلياً في نفس اللحظة بدون ارتفاع حرارة غير معقول.",
  },
  {
    slug: "smp-architecture",
    moduleId: "module-6",
    order: 26,
    title: "تعدد المعالجة المتماثل: Symmetric Multiprocessing (SMP)",
    englishTitle: "Symmetric Multiprocessing (SMP)",
    estimatedMinutes: 7,
    whyItMatters:
      "إزاي نظام التشغيل عندك — ويندوز أو لينكس أو ماك — بيوزع الشغل على 4 أو 8 أنوية من غير ما نواة واحدة تبقى «الرئيس» والباقي عبيد؟ ده نموذج `SMP`!",
    objectives: [
      "تفهم مبدأ `Symmetric Multiprocessing (SMP)` إن كل الأنوية متساوية في الصلاحيات.",
      "تعرف إزاي الأنوية بتتشارك نفس الـ `RAM` وتنفذ كود الـ `OS` بنفسها.",
      "تفهم مشكلة توازن الحمل (`Load Balancing`) ومشاكل الـ `Cache` في `SMP`.",
    ],
    explanation: [
      "في نموذج `Symmetric Multiprocessing (SMP)`، كلمة `Symmetric` (متماثل) معناها إن كل الأنوية أو المعالجات في الجهاز ليها نفس الصلاحيات والمكانة ونفس القدرة على الوصول للـ `RAM` وأجهزة الـ `I/O`. مفيش «نواة مديرة» بتوزع الشغل على نويات تابعة.",
      "بدل كده، كل نواة بتشغل نسخة من مجدول الـ `OS` (`Scheduler`)، وبتسحب الخيوط الجاهزة (`Threads`) يا إما من `Ready Queue` مشترك، أو كل نواة عندها طابورها الخاص مع آلية `Load Balancing` عشان لو نواة فضيت تاخد شغل من نواة مزدحمة.",
      "ده النموذج القياسي في أغلب أجهزة الديسكتوب واللابتوب والسيرفرات الحديثة. النقطة اللي نظام التشغيل بياخد باله منها هي `Processor Affinity`: يفضل لو خيط اتوقف ورجع يكمل على نفس النواة اللي كان عليها عشان يستفيد من البيانات اللي لسه في الـ `Cache` بتاعها.",
    ],
    analogy: {
      title: "تشبيه 4 كاشيرات بصلاحيات متساوية",
      text: "في السوبرماركت، الـ 4 كاشيرات كلهم متماثلين (`SMP`): كل واحد عنده مكنة، شايف نفس قاعدة بيانات الأسعار (`Shared RAM`)، وبيدخلّوا الزبائن من طابور عام أو طوابير متوازنة من غير ما كاشير واحد يشتغل مدير بس من غير ما يحاسب.",
    },
    technicalExample: {
      title: "توزيع الخيوط في `SMP` على 4 أنوية",
      description:
        "أي نواة تقدر تنفذ أي خيط من أي تطبيق وكمان تقدر تنفذ كود الـ `Kernel`:",
      code: `Shared RAM + Shared I/O + OS Kernel
   ├── Core 0 (Peer) -> Running: Browser-T1 (أو يقدر يدخل Kernel Mode)
   ├── Core 1 (Peer) -> Running: Editor-T1
   ├── Core 2 (Peer) -> Running: Music-T1
   └── Core 3 (Peer) -> Running: Browser-T2`,
    },
    diagramType: "smp-amp",
    interactiveType: "multicore",
    interactivePrompt:
      "اختر وضع `SMP` مع 4 أنوية وشوف كل الأنوية وهي بتسحب وتنفذ الخيوط بتكافؤ تام.",
    keyTerms: ["SMP", "Multi-core", "Load Balancing", "Scheduler"],
    misconceptions: [
      {
        myth: "في أنظمة `SMP`، فيه نواة واحدة بس مسموح لها تشغل كود الـ `Kernel`.",
        reality:
          "في `SMP`، أي نواة تقدر تنفذ كود الـ `Kernel` وتستقبل مقاطعات وتدير الجدولة؛ عشان كده لازم حماية جداول النواة بأقفال تزامن.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "رغم إن `SMP` بسيط ومرن، لو عدد الأنوية زاد جداً (مثلاً 64+ نواة في سيرفر ضخم)، الوصول لنفس الطابور المشترك بيعمل زحمة؛ عشان كده الأنظمة الحديثة بتدي كل نواة طابور محلي وتعمل توازن دوري.",
        "الـ `SMP` بيحتاج تزامن دقيق جوا النواة نفسها عشان نواتين ما يسحبوش نفس الـ `Thread` في نفس اللحظة!",
      ],
    },
    knowledgeCheck: {
      question: "إيه السمة الأساسية لنموذج `Symmetric Multiprocessing (SMP)`؟",
      options: [
        "نواة واحدة بس رئيسية هي اللي بتشغل نظام التشغيل والباقي ممنوعين",
        "كل الأنوية متكافئة في الصلاحيات وتقدر تنفذ المهام ونظام التشغيل بالتساوي",
        "كل نواة ليها ذاكرة `RAM` منفصلة ما تتواصلش مع غيرها",
        "بيشتغل فقط على نواة واحدة",
      ],
      correctIndex: 1,
      explanation:
        "في `SMP` كل المعالجات/الأنوية متماثلة (Peers) وتقدر تتشارك الذاكرة وتنفذ كود الـ `OS` والتطبيقات بتكافؤ.",
    },
    summary:
      "في `SMP` كل الأنوية متساوية في الدور والصلاحيات، بتتشارك الذاكرة الرئيسية، وبتتوزع عليها الخيوط بالتكافؤ عبر الـ `Scheduler`.",
  },
  {
    slug: "amp-architecture",
    moduleId: "module-6",
    order: 27,
    title: "تعدد المعالجة غير المتماثل: Asymmetric Multiprocessing (AMP)",
    englishTitle: "Asymmetric Multiprocessing (AMP)",
    estimatedMinutes: 7,
    whyItMatters:
      "مقابل `SMP` فيه نموذج كلاسيكي تاني اسمه `AMP` — مهم جداً تفهمه عشان تقارن بين الفلسفتين وتفهم فين بيتطبق وماتخلطوش بتصميم كل الأجهزة الحديثة.",
    objectives: [
      "تفهم النموذج الكلاسيكي لـ `Asymmetric Multiprocessing (AMP)` (علاقة `Master-Worker` أو تخصيص أدوار مختلفة).",
      "تفرق بين `AMP` و `SMP` في توزيع مسؤوليات الـ `OS` والجدولة.",
      "تعرف إن نموذج `AMP` الكلاسيكي هو تنظيم تاريخي/متخصص ومش وصف لمعظم حواسيب المستهلكين اليوم.",
    ],
    explanation: [
      "في نموذج `Asymmetric Multiprocessing (AMP)` الكلاسيكي، المعالجات أو الأنوية مش متساوية في الأدوار (`Asymmetric` = غير متماثل). هنا كل معالج بيكون ليه وظيفة محددة أو علاقة رئيس ومرؤوس (`Master-Worker`): معالج واحد هو الرئيسي (`Master Processor`)، وده الوحيد اللي بيشغل نظام التشغيل، بياخد قرارات الجدولة، وبيدير الـ `I/O`، وبعدين يبعت مهام تنفيذية لباقي المعالجات (`Worker Processors`).",
      "ليه الناس اخترعت `AMP` أصلاً زمان؟ لأنه أبسط بكتير في البرمجة! بما إن معالج واحد بس هو اللي بيعدل جداول النواة وبيوزع الشغل، مش هتحتاج حماية معقدة للـ `Kernel` بين عدة معالجات. لكن عيبه واضح: لو المعالج الرئيسي انشغل أو احتكر الـ `I/O` بيبقى عنق زجاجة (`Bottleneck`) وممكن باقي الأنوية تقعد فاضية مستنية أوامر.",
      "نقطة دقة مهمة جداً: نموذج `AMP` الكلاسيكي ده هو نموذج معماري تاريخي أو مخصص لبعض الأنظمة المدمجة (`Embedded Systems`، أو معالجات مساعدة محددة الوظيفة)، ومش وصف لكل أجهزة اللابتوب والموبايل الحديثة (اللي بتشغل `SMP` في نظام التشغيل الأساسي حتى لو الأنوية متدرجة في السرعة زي `big.LITTLE` / `P+E cores`).",
    ],
    analogy: {
      title: "تشبيه القائد والموظفين المتخصصين",
      text: "في مطبخ بنموذج `AMP`، فيه شيف رئيسي واحد (`Master Core`) هو الوحيد اللي يستلم الطلبات من الجرسون ويجهز جدول الطبخ ويدي تعليمات للطباخين المساعدين (`Worker Cores`). ده منظم وبسيط، بس لو زحمت الطلبات على الشيف الرئيسي، المساعدين بيقفوا مستنيين.",
    },
    technicalExample: {
      title: "مقارنة `SMP` vs `AMP` (النموذج الكلاسيكي)",
      description:
        "الاختلاف في دور النواة ومسؤولية الجدولة:",
      code: `SMP (أغلب الحواسيب الحديثة):
  Core 0, Core 1, Core 2, Core 3 -> كلهم متكافئين، كلهم يديروا الجدولة ويشغلوا أي Thread

AMP الكلاسيكي (Master-Worker / Specialized):
  Core 0 (Master)  -> يدير OS والـ Scheduler والـ I/O فقط ويوجه الباقي
  Core 1 (Worker)  -> ينفذ المهام المرسلة من Master فقط
  Core 2 (Worker)  -> ينفذ المهام المرسلة من Master فقط`,
    },
    diagramType: "smp-amp",
    interactiveType: "multicore",
    interactivePrompt:
      "حوّل المحاكي من `SMP` إلى `AMP (Classical Model)` ولاحظ إن `Core 0` بيتحول لمنسق رئيسي (`Master`) والأنوية التانية بتستلم المهام منه.",
    keyTerms: ["AMP", "SMP", "Master Processor", "Multiprocessing"],
    misconceptions: [
      {
        myth: "بما إن معالجات Apple Silicon أو Intel الجديدة فيها أنوية قوية وأنوية موفرة للطاقة، فهي بتطبق `AMP` الكلاسيكي بحيث نواة واحدة بس بتدير الـ `OS`.",
        reality:
          "نظام التشغيل فيها مازال بيشتغل بنموذج `SMP` معدل (`Heterogeneous SMP` أو `HMP`) يراعي قدرات كل نواة في الجدولة، وليس `AMP` الكلاسيكي اللي بتحتكر فيه نواة واحدة النظام.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "نموذج `AMP` الكلاسيكي لسه مفيد في أنظمة `Embedded` اللي فيها معالج رئيسي بيشغل `Linux` ومعالج مساعد صغير (`DSP` أو `MCU`) بيعالج الصوت أو الإشارات بدقة زمنية (`Real-time`).",
        "مع تطور أنظمة التشغيل، `SMP` انتصر في الحواسيب العامة لأنه بيستغل كل الأنوية من غير عنق زجاجة واحد.",
      ],
    },
    knowledgeCheck: {
      question: "في النموذج الكلاسيكي لـ `Asymmetric Multiprocessing (AMP)`، مين المسؤول عن إدارة النظام وجدولة المهام؟",
      options: [
        "كل الأنوية بالتساوي بدون أي تنسيق مركزي",
        "المعالج الرئيسي (`Master Processor`) بينما باقي المعالجات بتنفذ المهام الموكلة ليها",
        "كارت الشاشة دايماً",
        "المستخدم بنفسه بيكتب أوامر الجدولة",
      ],
      correctIndex: 1,
      explanation:
        "في `AMP` الكلاسيكي، فيه معالج رئيسي (`Master`) بيتولى إدارة النظام وتوزيع المهام على المعالجات التابعة (`Workers`).",
    },
    summary:
      "الـ `AMP` هو نموذج غير متماثل بتختص فيه نواة رئيسية بالإدارة وتوجيه باقي الأنوية؛ وهو نموذج كلاسيكي أبسط في التزامن لكنه أقل مرونة من `SMP` السائد اليوم.",
  },
  {
    slug: "multi-core-scheduling-and-parallelism",
    moduleId: "module-6",
    order: 28,
    title: "جدولة الأنوية المتعددة: Concurrency vs Parallelism",
    englishTitle: "Multi-core Scheduling & Concurrency vs Parallelism",
    estimatedMinutes: 8,
    whyItMatters:
      "هنا بنقفل رحلة المعالج بأوضح تفريق بين مصطلحين بيتخلطوا طول الوقت، وبنشوف إزاي الـ `OS` بيجمع بين `Time Sharing` والـ `Multi-core` في وقت واحد.",
    objectives: [
      "ترسم الفرق القاطع بين `Concurrency` (التزامن في التنظيم) و `Parallelism` (التوازي في اللحظة).",
      "تفهم إزاي أنظمة التشغيل الحديثة بتشغل 100 خيط على 4 أنوية عن طريق دمج `SMP` مع `Time Sharing`.",
    ],
    explanation: [
      "خلينا نحط المقارنة النهائية قدام عينك بوضوح تام: `Concurrency` يعني إن النظام بيعرف يتعامل مع عدة مهام وتقدم فيها خلال نفس الفترة الزمنية (ممكن بالتبديل على نواة واحدة، وممكن على كذا نواة). أما `Parallelism` يعني إن مهمتين فعلاً بيتنفذوا في نفس الثانية ونفس النانوثانية حرفياً — وده مستحيل يحصل من غير أكتر من وحدة معالجة (`Multi-core`).",
      "ببساطة: كل `Parallelism` هو `Concurrency`، بس مش كل `Concurrency` هو `Parallelism`! لو عندك مهمة واحدة بنواة واحدة بتشغل برنامجين بالتناوب: ده `Concurrent` ومش `Parallel`. لو عندك نواتين كل واحدة شغالة على خيط في نفس اللحظة: ده `Parallel` وكمان `Concurrent`.",
      "طب في اللابتوب بتاعك اللي فيه مثلاً 4 أنوية وعليه 80 `Thread` جاهز للتشغيل، الـ `OS` بيعمل إيه؟ بيدمج الفكرتين! كل نواة من الـ 4 بتشتغل في نفس اللحظة (`Parallelism`)، وعلى كل نواة الـ `Scheduler` بيعمل `Time Sharing` بين مجموعة خيوط (`Concurrency`). ده هو سر أداء الأجهزة الحديثة.",
    ],
    analogy: {
      title: "تشبيه شبابيك التذاكر في المحطة",
      text: "لو فيه شباك تذاكر واحد (`1 Core`) وبيخدم طابورين بالتناوب (واحد من اليمين وواحد من الشمال): ده `Concurrency` بدون `Parallelism`. لو فتحنا شباكين (`2 Cores`) وشخصين بيقطعوا تذاكر في نفس اللحظة بالظبط: ده `Parallelism`!",
    },
    technicalExample: {
      title: "دمج الـ 4 أنوية مع الـ `Time Sharing`",
      description:
        "مشهد واقعي من نظام تشغيل حديث بيدير 8 خيوط على 4 أنوية:",
      code: `Time 0-5ms : Core0(T1) | Core1(T2) | Core2(T3) | Core3(T4)  <-- 4 خيوط مع بعض (Parallel)
Time 5-10ms: Core0(T5) | Core1(T6) | Core2(T7) | Core3(T8)  <-- Time Sharing على كل نواة`,
    },
    diagramType: "smp-amp",
    interactiveType: "multicore",
    interactivePrompt:
      "جرب وضع 4 أنوية ومعاه 6 تطبيقات/خيوط شغالة في نفس الوقت وشوف التوازي بين الأنوية مع الـ `Time Sharing`.",
    keyTerms: ["Concurrency", "Parallelism", "Multi-core", "Time Sharing"],
    misconceptions: [
      {
        myth: "`Concurrency` و `Parallelism` كلمتين مترادفتين بنفس المعنى.",
        reality:
          "`Concurrency` يتعلق بهيكلة وتناوب التقدم بين المهام (ينفع على نواة واحدة)، بينما `Parallelism` يتعلق بالتنفيذ المتزامن لحظياً على عتاد متعدد الأنوية.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "في `Data Parallelism` نفس العملية بتتطبق على أجزاء مختلفة من البيانات على عدة أنوية (زي تعديل ألوان ملايين البكسلات في صورة).",
        "في `Task Parallelism` أنوية مختلفة بتنفذ وظائف مختلفة تماماً في نفس اللحظة (زي نواة للصوت ونواة للشبكة).",
      ],
    },
    knowledgeCheck: {
      question: "أي وصف يميز الـ `Parallelism` عن الـ `Concurrency` بدقة؟",
      options: [
        "الـ `Parallelism` يقدر يحصل على نواة معالج واحدة عادي",
        "الـ `Parallelism` بيتطلب أكتر من وحدة تنفيذ (`Multi-core`) عشان مهمتين يتنفذوا حرفياً في نفس اللحظة",
        "الـ `Concurrency` أسرع دايماً من الـ `Parallelism`",
        "مفيش فرق بينهم غير في الاسم",
      ],
      correctIndex: 1,
      explanation:
        "التنفيذ المتوازي اللحظي (`Parallelism`) يتطلب أكثر من نواة أو معالج، بينما `Concurrency` تتحقق بالتناوب حتى على نواة واحدة.",
    },
    summary:
      "`Concurrency` هو إدارة وتقدم عدة مهام معاً (ولو بالتناوب)، أما `Parallelism` فهو تنفيذها فعلياً في نفس اللحظة على عدة أنوية — وأنظمة التشغيل بتدمج الاتنين مع بعض.",
  },
];
