export const OS_LESSONS_PART_3 = [
  // =========================================================================
  // MODULE 7: Memory Management (Lessons 29 - 32)
  // =========================================================================
  {
    slug: "ram-and-process-start",
    moduleId: "module-7",
    order: 29,
    title: "ما هي الـ RAM؟ وإيه اللي بيحصل في الذاكرة لما العملية تبدأ؟",
    englishTitle: "What is RAM & What Happens When a Process Starts?",
    estimatedMinutes: 7,
    whyItMatters:
      "كل برنامج شغال محتاج مكان سريع يتحط فيه الكود والمتغيرات بتاعته. فهم دور الـ `RAM` بيكشفلك ليه حجم الرامات بيفرق لما تفتح تطبيقات كتير.",
    objectives: [
      "تعرف طبيعة الـ `RAM` (`Random Access Memory`) كذاكرة عمل مؤقتة وسريعة جداً.",
      "تتبع خطوات تخصيص الذاكرة (`Memory Allocation`) عند بدء `Process` جديدة.",
    ],
    explanation: [
      "الـ `RAM` (ذاكرة الوصول العشوائي) هي «طاولة العمل» بتاعة الكمبيوتر. المعالج يقدر يوصل لأي بايت في الـ `RAM` بنفس السرعة تقريباً (عشان كده اسمها Random Access)، وبسرعة توصل لمئات المرات أسرع من الـ `SSD`. لكن ليها صفتين مهمين: أولاً هي `Volatile` (متطايرة — لو الكهربا فصلت كل اللي عليها بيتمسح). ثانياً مساحتها أصغر بكتير من مساحة التخزين الدائم.",
      "لما تشغل تطبيق، نظام التشغيل ما بيديش الـ `Process` الجديدة الـ `RAM` كلها! بيعمل `Memory Allocation`: بيحجز ليها مساحة معزولة تكفي الكود بتاعها، بياناتها الأولية، ومساحة بداية للـ `Stack` والـ `Heap`.",
      "لو الـ `Process` احتاجت ذاكرة إضافية وهي شغالة (مثلاً فتحت ملف ضخم أو صورة)، بتطلب من الـ `OS` تخصيص صفحات ذاكرة إضافية، ولما تقفل الـ `OS` بيحرر المساحة دي فوراً عشان تطبيقات تانية تستخدمها.",
    ],
    analogy: {
      title: "تشبيه مكتب العمل vs دولاب الأرشيف",
      text: "دولاب الأرشيف (`SSD/HDD`) بيساع آلاف الملفات بشكل دائم، بس بطيء تروح وتفتح الدرج كل ثانية. سطح المكتب (`RAM`) مساحته أصغر بكتير بس في متناول إيدك فوراً. كل ما تشتغل على ملف، بتطلعه من الدولاب تحطه على المكتب (`Memory Allocation`)، ولما تخلص شغل بترجعه وتنضف المكتب.",
    },
    technicalExample: {
      title: "تخصيص الذاكرة عند تشغيل تطبيقين",
      description:
        "مشهد للـ `RAM` وهي بتتوزع بين نظام التشغيل والتطبيقات:",
      code: `Physical RAM (16 GB):
  [ 0.0 -  2.5 GB ] -> OS Kernel Space (محجوز للنواة)
  [ 2.5 -  4.0 GB ] -> Web Browser Process (Code + Heap + Tabs)
  [ 4.0 -  4.8 GB ] -> Code Editor Process (Code + Project Index)
  [ 4.8 - 16.0 GB ] -> Free Memory Frames (متاحة لعمليات جديدة)`,
    },
    diagramType: "memory-layout",
    interactiveType: "memory-paging",
    interactivePrompt:
      "جرب تضغط «تخصيص متغيرات» في مختبر الذاكرة وشوف استهلاك أجزاء العملية في الـ `RAM`.",
    keyTerms: ["RAM", "Memory Allocation", "Volatile Memory", "Process"],
    misconceptions: [
      {
        myth: "لو مساحة الـ `RAM` عندي 16 GB وفاضي منها 10 GB، يبقى الجهاز أبطأ من لو كان فاضي 14 GB.",
        reality:
          "الرامات الفاضية مش بتسرّع المعالج؛ بالعكس الـ `OS` الذكي بيستغل الـ `RAM` الفاضية كـ `Disk Cache` عشان تسريع قراءة الملفات المتكررة.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "زمن الوصول للبيانات في `CPU Cache` هو ~1–10 نانوثانية، وفي الـ `RAM` ~50–100 نانوثانية، أما في `NVMe SSD` فعشرات الميكروثواني (أبطأ بحوالي 500–1000 مرة!).",
        "إعادة تشغيل الجهاز بتفضي الـ `RAM` تماماً وتبدأ الـ `Processes` من جديد.",
      ],
    },
    knowledgeCheck: {
      question: "لما الكهربا تفصل فجأة عن الكمبيوتر، إيه اللي بيحصل للبيانات الموجودة في الـ `RAM`؟",
      options: [
        "بتفضل محفوظة في الـ `RAM` زي ما هي",
        "بتتمسح لأن الـ `RAM` ذاكرة متطايرة (`Volatile`)",
        "بتتنقل أوتوماتيك للشاشة",
        "بتتحول لـ `Kernel`",
      ],
      correctIndex: 1,
      explanation:
        "الـ `RAM` ذاكرة متطايرة (`Volatile Memory`) بتفقد محتواها فور انقطاع الطاقة، على عكس الـ `SSD` والـ `HDD`.",
    },
    summary:
      "الـ `RAM` هي ذاكرة العمل السريعة والمؤقتة اللي بيتحط فيها كل `Process` شغالة عبر `Memory Allocation` يديره نظام التشغيل.",
  },
  {
    slug: "process-memory-layout",
    moduleId: "module-7",
    order: 30,
    title: "تشريح ذاكرة العملية: Address Space, Stack & Heap",
    englishTitle: "Process Address Space, Stack & Heap Basics",
    estimatedMinutes: 8,
    whyItMatters:
      "عمرك شفت خطأ `Stack Overflow` أو `Out of Memory (Heap)`؟ عشان تفهمهم، لازم تشوف الـ 4 مناطق اللي جوا ذاكرة أي `Process`.",
    objectives: [
      "تتعرف على تقسيم الـ `Process Address Space`: `Text/Code`, `Data`, `Heap`, `Stack`.",
      "تفرق بدقة بين الـ `Stack` (تلقائي وسريع لدوال ومتغيرات محلية) والـ `Heap` (ديناميكي لبيانات مرنة الحجم).",
    ],
    explanation: [
      "مساحة العناوين (`Address Space`) الخاصة بأي `Process` مش سايحة على بعضها؛ نظام التشغيل والمترجم بيقسموها لـ 4 مناطق منظمة من تحت لفوق: أولاً الـ `Text / Code Section` وده فيه تعليمات البرنامج المترجمة وبيكون للقراءة فقط (`Read-Only`) عشان الكود ما يبوظش نفسه.",
      "ثانياً الـ `Data Section`: وده بيخزن المتغيرات العامة والثوابت (`Global & Static Variables`) اللي معروفة من قبل التشغيل. ثالثاً الـ `Heap`: ودي مساحة مرنة بتنمو لأعلى؛ لما برنامجك يطلب ذاكرة ديناميكياً وقت التشغيل (زي ما تنشئ مصفوفة كبيرة أو تقرأ ملف حجمه مش معروف مسبقاً بـ `malloc` أو `new` أو كائنات JS/Python)، البيانات دي بتتحط في الـ `Heap`.",
      "رابعاً الـ `Stack`: وده في قمة الذاكرة وبينمو لأسفل! الـ `Stack` بيشتغل بنظام `LIFO` (اللي يدخل آخر يخرج أول) لتنظيم استدعاءات الدوال (`Function Calls`): كل دالة بتناديها بتحجز لنفسها `Stack Frame` فيه متغيراتها المحلية وعنوان الرجوع، وأول ما الدالة ترجع (`return`) الـ `Frame` بيتشال فوراً. ولو دالة نادت نفسها بلا نهاية (`Infinite Recursion`) الـ `Stack` بيتملي ويحصل `Stack Overflow`!",
    ],
    analogy: {
      title: "تشبيه كومة الأطباق (`Stack`) vs مخزن البضائع (`Heap`)",
      text: "الـ `Stack` زي كومة أطباق على الكاونتر: كل ما تبدأ مهمة فرعية (دالة) بتحط طبق فوق، ولما تخلصها بتشيل الطبق اللي فوق فوراً — سريع ومنظم جداً بس مساحته محدودة. الـ `Heap` زي قاعة تخزين واسعة بتحجز فيها مساحات بأحجام مختلفة وتسيبها لحد ما تقرر تفضيها.",
    },
    technicalExample: {
      title: "فين بيتخزن كل متغير في الكود ده؟",
      description:
        "توزيع متغيرات برنامج بسيط على مناطق الـ `Address Space`:",
      code: `int global_count = 0;        // Data Section (عالمي ثابت طول حياة العملية)

void greet() {
  int local_x = 10;          // Stack (بيتحجز عند دخول الدالة ويتمسح عند الخروج)
  int *arr = malloc(4000);   // Pointer في Stack بيشاور على مساحة كبيرة في Heap
}`,
    },
    diagramType: "memory-layout",
    interactiveType: "memory-paging",
    interactivePrompt:
      "جرب في المختبر تستدعي دوال متداخلة (`Push Stack Frame`) وتعمل تخصيص ديناميكي (`Allocate Heap`) عشان تشوفهم بينموا في اتجاهين متقابلين!",
    keyTerms: ["Address Space", "Stack", "Heap", "Code Section", "Data Section"],
    misconceptions: [
      {
        myth: "الـ `Stack` والـ `Heap` بيتشاركوهم كل الـ `Processes` مع بعض.",
        reality:
          "كل `Process` ليها `Heap` خاص بيها، وجوا الـ `Process` كل `Thread` ليه `Stack` خاص بيه بينما الـ `Heap` مشترك بين الـ `Threads`.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "نسيان تحرير الذاكرة في الـ `Heap` (في لغات زي C/C++) أو الاحتفاظ بمراجع غير ضرورية (في JS/Java/Python) بيسبب `Memory Leak`.",
        "حجم الـ `Stack` الافتراضي للـ `Thread` بيكون عادة محدود (مثلاً `1 MB` إلى `8 MB`)، بينما الـ `Heap` يقدر يكبر لحد حدود الذاكرة المتاحة.",
      ],
    },
    knowledgeCheck: {
      question: "لو دالة فضلت تنادي نفسها بلا توقف (`Infinite Recursion`)، أنهي منطقة ذاكرة هتتملي الأول وتسبب خطأ؟",
      options: [
        "الـ `Code Section`",
        "الـ `Stack` (يحصل `Stack Overflow`)",
        "الـ `SSD`",
        "الـ `Data Section`",
      ],
      correctIndex: 1,
      explanation:
        "كل استدعاء دالة بيضيف `Stack Frame` جديد في الـ `Stack`، فالتكرار اللانهائي بيملاه بسرعة ويسبب `Stack Overflow`.",
    },
    summary:
      "ذاكرة العملية متقسمة إلى `Code` (للقراءة والتنفيذ)، `Data` (للمتغيرات العامة)، `Heap` (للتخصيص الديناميكي المرن)، و `Stack` (لاستدعاءات الدوال والمتغيرات المحلية).",
  },
  {
    slug: "virtual-memory-and-paging",
    moduleId: "module-7",
    order: 31,
    title: "الذاكرة الافتراضية والـ Paging والـ Page Faults",
    englishTitle: "Virtual Memory, Paging & Page Faults",
    estimatedMinutes: 9,
    whyItMatters:
      "إزاي بتفتح برامج مجموعها 20 جيجا على جهاز راماته 8 جيجا؟ وإزاي الـ `OS` بيحط عملية في الـ `RAM` من غير ما يحتاج لها قطعة واحدة متصلة؟",
    objectives: [
      "تفهم فكرة `Virtual Memory` كطبقة تجريد ذكية فوق الـ `RAM` الحقيقية.",
      "تشرح نظام الـ `Paging`: تقسيم الذاكرة الافتراضية لـ `Pages` والفيزيائية لـ `Frames` والربط بـ `Page Table`.",
      "تفهم إيه هو الـ `Page Fault` وإزاي نظام التشغيل بيتصرف لما يحصل.",
    ],
    explanation: [
      "تخيل لو اضطرينا نحط كل `Process` في قطعة متصلة واحدة جوا الـ `RAM`. لو فتحت وقفت برامج، الذاكرة هتتقطع فراغات صغيرة متفرقة (`External Fragmentation`) وما تلاقيش حتة متصلة تكفي برنامج جديد! الحل الأذكى اسمه `Virtual Memory` مع الـ `Paging`.",
      "فكرة الـ `Paging` بسيطة وعبقرية: نظام التشغيل بيقسم مساحة العناوين الافتراضية لأي `Process` لمكعبات صغيرة متساوية الحجم (عادة `4 KB`) اسمها `Pages`. وفي نفس الوقت بيقسم الـ `RAM` الحقيقية لمكعبات بنفس الحجم بالظبط اسمها `Frames`. بعدين جدول خاص اسمه `Page Table` مع وحدة هاردوير في المعالج اسمها `MMU` بيخزن خريطة: «`Page 0` محطوطة في `Frame 7`، و `Page 1` محطوطة في `Frame 22`» — مش مهم يبقوا جنب بعض في الـ `RAM`!",
      "مش بس كده! مش لازم كل الـ `Pages` بتاعة البرنامج تبقى في الـ `RAM` طول الوقت؛ الصفحات اللي مش مستخدمة حالياً تقدر تستنى على القرص (`Swap / Page File`). لو البرنامج حاول يقرأ `Page` مش موجودة في الـ `RAM` حالياً، الـ `MMU` بيطلع تنبيه اسمه `Page Fault`. هنا الـ `OS` بيوقف الـ `Thread` لحظة، يجيب الصفحة من القرص يحطها في `Frame` فاضي في الـ `RAM`، يحدث الـ `Page Table`، ويكمل تنفيذ عادي!",
    ],
    analogy: {
      title: "تشبيه صفحات كتاب في أرفف متفرقة",
      text: "إنت كقارئ شايف الكتاب مترقم صفحات 1، 2، 3 بالترتيب (`Virtual Pages`). لكن أمين المكتبة (`MMU + OS`) حاطط صفحة 1 في الدرج رقم 9، وصفحة 2 في الدرج رقم 3 (`Physical Frames`) وعنده فهرس (`Page Table`). ولو صفحة لسه في المخزن (`SSD`) وجيت تطلبها (`Page Fault`)، بيجيبها يحطها في درج فاضي ويحدث الفهرس.",
    },
    technicalExample: {
      title: "ترجمة عنوان افتراضي ووقوع `Page Fault`",
      description:
        "لما عملية تحاول تقرأ `Page #2` و `Page #3` من جدول الصفحات:",
      code: `Page Table (Process A):
  Page 0 -> Frame 5   (Present = 1)  <-- جاهزة في RAM
  Page 1 -> Frame 14  (Present = 1)  <-- جاهزة في RAM
  Page 2 -> On Disk   (Present = 0)  <-- طلبها يسبب Page Fault!
     ==> OS يحمّل Page 2 من SSD لـ Free Frame 9 ويخلي Present = 1`,
    },
    diagramType: "paging",
    interactiveType: "memory-paging",
    interactivePrompt:
      "اضغط على `Pages` المختلفة في محاكي الـ `Paging` وجرب تطلب صفحة مش في الـ `RAM` عشان تشوف حدوث الـ `Page Fault` ومعالجته.",
    keyTerms: ["Virtual Memory", "Paging", "Page Table", "Page Fault", "MMU"],
    misconceptions: [
      {
        myth: "`Page Fault` معناه إن البرنامج عمل غلطة قاتلة وانهار (`Crash`).",
        reality:
          "في الغالب لأ! `Page Fault` الطبيعي معناه ببساطة إن الصفحة المطلوبة لسه على القرص ومحتاجة تتحمل في `RAM` (اسمه Hard/Major Page Fault). الخطأ القاتل بيحصل بس لو الصفحة أصلاً غير قانونية (`Invalid Access` / `Segfault`).",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "لما الـ `RAM` تتملي جداً والنظام يقضي وقته بينقل صفحات رايح جاي من الـ `SSD/HDD`، الأداء بينهار — الظاهرة دي اسمها `Thrashing`.",
        "لتسريع الترجمة، المعالج فيه كاش خاص لآخر ترجمات جدول الصفحات اسمه `TLB` (`Translation Lookaside Buffer`).",
      ],
    },
    knowledgeCheck: {
      question: "إيه اللي بيحصل بالظبط لما يحصل `Page Fault` شرعي (الصفحة تابعة للعملية بس لسه مش محملة في الـ `RAM`)؟",
      options: [
        "نظام التشغيل يقفل الجهاز فوراً",
        "نظام التشغيل يحمل الصفحة المطلوبة من التخزين لـ `Frame` في الـ `RAM` ويحدث الـ `Page Table` ويكمل التنفيذ",
        "المعالج بيمسح كل الـ `Pages` التانية",
        "البرنامج بيشتغل من غير ذاكرة",
      ],
      correctIndex: 1,
      explanation:
        "الـ `Page Fault` بيستدعي نظام التشغيل عشان يجيب الصفحة الناقصة من القرص للرام ويكمل البرنامج طبيعي.",
    },
    summary:
      "الـ `Virtual Memory` والـ `Paging` بيقسموا الذاكرة لـ `Pages` و `Frames` متصلة عبر `Page Table`، وعند نقص صفحة في الـ `RAM` بيحصل `Page Fault` يعالجه الـ `OS` بتحميلها.",
  },
  {
    slug: "ram-vs-storage-management",
    moduleId: "module-7",
    order: 32,
    title: "الفرق بين الـ RAM والتخزين وإزاي الـ OS بيدير الذاكرة",
    englishTitle: "Why RAM & Storage are Different & OS Memory Management",
    estimatedMinutes: 7,
    whyItMatters:
      "ليه ما ندمجش الـ `RAM` والـ `SSD` في حاجة واحدة وخلاص؟ وليه مهم كمبرمج ومستخدم تفهم دور كل طبقة في هرم الذاكرة؟",
    objectives: [
      "تقارن بين الـ `RAM` والـ `SSD/HDD` في السرعة والتكلفة والبقاء (`Volatility`) وطريقة العنونة.",
      "تلخص آليات الـ `OS` لإدارة الذاكرة (التخصيص، الحماية، التبديل `Swapping`، واسترجاع المساحات).",
    ],
    explanation: [
      "ناس كتير بتتلخبط لما تسمع «جهازي مساحته 512 جيجا وراماته 16 جيجا» وتقول: ما الاتنين اسمهم ذاكرة! الفرق الأساسي في الفيزياء والوظيفة: الـ `RAM` مصممة عشان المعالج يقرأ ويكتب فيها أي بايت مباشرة (`Byte-Addressable`) بسرعة نانوثانية، بس تكلفتها عالية ومساحتها محدودة وبتتمسح لما تفصل الكهربا.",
      "أما الـ `SSD` أو `HDD` فمصمم للتخزين الدائم (`Non-Volatile`) بمساحات ضخمة وسعر أرخص بكتير للجيجابايت، بس بيتقرأ ويتكتب على شكل كتل (`Blocks`) وأبطأ من الـ `RAM` بمئات لآلاف المرات. عشان كده الـ `CPU` ما ينفعش ينفذ برامج مباشرة من الـ `SSD` — لازم تمر بالـ `RAM`.",
      "دور الـ `OS` في إدارة الذاكرة هو المايسترو اللي بيحافظ على التوازن ده: يتتبع كل `Frame` فاضي ومشغول، يضمن العزل بين العمليات، ينفذ `Demand Paging` عشان ما يضيعش الرام في أجزاء غير مستخدمة، ولو الرام اتزحمت ينقل الصفحات الخاملة مؤقتاً لملف الـ `Swap` على التخزين.",
    ],
    analogy: {
      title: "تشبيه جيبك vs حسابك في البنك",
      text: "الفلوس اللي في إيدك وجيبك (`RAM`) تقدر تدفع بيها في ثانية في أي محل، بس صعب تشيل مليون جنيه في جيبك. حسابك في البنك (`SSD/HDD`) بيشيل مبالغ ضخمة بأمان حتى لو نمت، بس عشان تصرف منها لازم تسحب الأول تحط في جيبك.",
    },
    technicalExample: {
      title: "هرم الذاكرة (`Memory Hierarchy`)",
      description:
        "كل ما نطلع لفوق السرعة بتزيد جداً، الحجم بيقل، والسعر للبايت بيزيد:",
      code: `CPU Registers  -> أسرع ما يمكن (< 1ns)   | بضع بايتات
CPU Cache L1-3 -> سريع جداً (1-15ns)     | ميجابايتس
RAM (DRAM)     -> سريع (50-100ns)        | جيجابايتس (Volatile)
SSD / HDD      -> أبطأ بآلاف المرات       | تيرابايتس (Persistent)`,
    },
    diagramType: "memory-layout",
    interactiveType: "memory-paging",
    interactivePrompt:
      "قارن في المحاكي بين الصفحات الموجودة في الـ `RAM` والصفحات المخزنة مؤقتاً على الـ `Disk/Swap`.",
    keyTerms: ["RAM", "Storage", "Virtual Memory", "Swapping"],
    misconceptions: [
      {
        myth: "تحويل جزء من الـ `SSD` لـ `Virtual Memory / Swap` بيخلي الجهاز سريع زي لو اشتريت `RAM` حقيقية.",
        reality:
          "الـ `Swap` شبكة أمان تمنع التطبيقات من الانهيار لما الـ `RAM` تتملي، لكنه أبطأ بكتير من الـ `RAM` الحقيقية فلو اعتمدت عليه دايماً الجهاز هيتقل.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "الأنظمة الحديثة زي `macOS` و `Linux (zram)` و `Windows` بتعمل أحياناً ضغط للذاكرة (`Memory Compression`) في الـ `RAM` قبل ما تلجأ للكتابة على القرص لأن الضغط بالمعالج أسرع من الـ `SSD`.",
        "الـ `OS` برضه بيميز بين `Clean Pages` (موجودة نسخة مطابقة ليها على القرص) و `Dirty Pages` (اتعدلت في الرام ولسه ماتكتبتش).",
      ],
    },
    knowledgeCheck: {
      question: "أيه السبب الرئيسي إن الـ `CPU` ما بيشغلش البرامج مباشرة من الـ `SSD` من غير `RAM`؟",
      options: [
        "الـ `SSD` مافيهوش مساحة كافية",
        "الـ `SSD` أبطأ بمئات لآلاف المرات من الـ `RAM` وبيتعامل بكتل (`Blocks`) مش ببايتات سريعة للمعالج",
        "الـ `SSD` بيتمسح كل ما تقفل البرنامج",
        "الـ `SSD` للشاشات فقط",
      ],
      correctIndex: 1,
      explanation:
        "المعالج السريع محتاج ذاكرة `Byte-Addressable` بزمن وصول بالنانوثانية زي الـ `RAM` عشان ما يفضلش واقف مستني التخزين البطئ.",
    },
    summary:
      "الـ `RAM` سريعة ومتطايرة للعمل اللحظي، والتخزين (`SSD/HDD`) دائم وواسع بس أبطأ بكتير؛ ونظام التشغيل بيدير الانتقال والحماية بينهم بكفاءة.",
  },

  // =========================================================================
  // MODULE 8: Storage and Input/Output (Lessons 33 - 35)
  // =========================================================================
  {
    slug: "hdd-vs-ssd-and-filesystems",
    moduleId: "module-8",
    order: 33,
    title: "التخزين ونظام الملفات: HDD vs SSD & File Systems",
    englishTitle: "HDD vs SSD, Files, Directories & File Systems",
    estimatedMinutes: 8,
    whyItMatters:
      "وحدات التخزين من جواها مجرد ملايين من البلوكات والأصفار والوحايد! إيه اللي بيحولها لملفات ومجلدات ليها أسماء وصلاحيات؟ الـ `File System`.",
    objectives: [
      "تقارن بين القرص الميكانيكي `HDD` والقرص الإلكتروني `SSD`.",
      "تفهم دور الـ `File System` في تنظيم الـ `Files` والـ `Directories` على البلوكات الفيزيائية.",
    ],
    explanation: [
      "في نوعين مشهورين من التخزين الدائم: الـ `HDD` (`Hard Disk Drive`) وده فيه أسطوانات مغناطيسية بتدور وإبرة ميكانيكية بتتحرك عشان تقرأ؛ عشان كده الوصول لملفات متفرقة فيه بطيء لأن الإبرة بتستنى الدوران (`Seek Time + Rotational Latency`). أما الـ `SSD` (`Solid State Drive`) فشرائح ذاكرة إلكترونية (`NAND Flash`) من غير أي أجزاء متحركة، فبيوصل لأي مكان فوراً وأسرع بمراحل.",
      "سواء `HDD` أو `SSD`، الهاردوير نفسه ما يعرفش يعني إيه «ملف PDF» أو «مجلد المشاريع»؛ الهاردوير شايف بلوكات مرقمة من `0` لحد الملايين. هنا بيجي دور `File System` جوا نظام التشغيل (زي `NTFS` في ويندوز، `ext4` في لينكس، أو `APFS` في ماك).",
      "الـ `File System` هو اللي بيخلقلك مفهوم الـ `Files` والـ `Directories` (المجلدات)، وبيسجل بيانات وصفية (`Metadata`) لكل ملف: اسمه، حجمه، تاريخه، صلاحياته، والأهم: خريطة بتقول الملف ده متخزن في أنهي `Blocks` على القرص!",
    ],
    analogy: {
      title: "تشبيه فهرس الكتاب وأرض المخازن",
      text: "الهاردوير (`SSD`) عامل زي مخزن فيه مليون صندوق مرقم من 1 لمليون. الـ `File System` هو أمين المخزن ومعاه دفتر الفهرس: إنت تقوله عايز ملف «تقرير_الشغل»، فيفتح الدفتر ويلاقي إنه متقسم في صندوق 40، 41، و 105 ويجيبهولك كملف واحد متماسك.",
    },
    technicalExample: {
      title: "مقارنة `HDD` و `SSD` + خريطة `File System`",
      description:
        "إزاي نظام الملفات بيربط اسم الملف بالبلوكات الفيزيائية:",
      code: `Directory: /projects/
  └── notes.txt -> Inode #482 (Size: 6 KB, Owner: taha)
                     └── Data Blocks: [ Block 1204, Block 1205 ]

HDD: أجزاء متحركة، ~100-150 IOPS، زمن وصول ~10ms
SSD: إلكتروني بالكامل، عشرات الآلاف من IOPS، زمن وصول < 0.1ms`,
    },
    diagramType: "io-interrupt",
    interactiveType: "storage-io",
    interactivePrompt:
      "جرب في محاكي التخزين تقرأ نفس الملف من `HDD` ومن `SSD` وراقب فرق زمن البحث والـ `Latency`.",
    keyTerms: ["HDD", "SSD", "File System", "Files", "Directories"],
    misconceptions: [
      {
        myth: "لما تمسح ملف، نظام التشغيل بيمسح كل حروفه من على القرص في نفس الثانية.",
        reality:
          "في الحذف السريع العادي، الـ `File System` بيشيل عنوان الملف من الفهرس ويعلم البلوكات بتاعته إنها «متاحة للكتابة فوقها»، عشان كده أحياناً برامج استعادة الملفات بتلاقيها قبل ما تتكتب فوقها بيانات جديدة.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "أنظمة الملفات الحديثة بتستخدم `Journaling` (تسجيل النية قبل التعديل) عشان لو الكهربا قطعت في نص حفظ ملف، الـ `File System` ما يبوظش.",
        "تقنية `TRIM` في أنظمة التشغيل بتبلغ الـ `SSD` بالبلوكات اللي اتمسحت عشان يجهزها للكتابة السريعة بعدين.",
      ],
    },
    knowledgeCheck: {
      question: "أيه المسؤول عن تحويل البلوكات الفيزيائية المرقمة على الـ `SSD` إلى مجلدات وملفات بأسماء وصلاحيات؟",
      options: [
        "الـ `CPU Cache`",
        "نظام الملفات (`File System`)",
        "الـ `ALU`",
        "كابل الشاشة",
      ],
      correctIndex: 1,
      explanation:
        "الـ `File System` هو الطبقة البرمجية اللي بتنظم المساحة الفيزيائية في شكل ملفات ومجلدات وتحتفظ ببياناتها الوصفية وأماكن بلوكاتها.",
    },
    summary:
      "الـ `SSD` أسرع بمراحل من `HDD` لعدم وجود أجزاء ميكانيكية، والـ `File System` هو اللي بينظم البلوكات الفيزيائية في صورة ملفات ومجلدات منظمة.",
  },
  {
    slug: "io-devices-and-drivers",
    moduleId: "module-8",
    order: 34,
    title: "أجهزة الإدخال والإخراج وبرامج التعريف: I/O & Device Drivers",
    englishTitle: "I/O Operations, I/O Devices & Device Drivers",
    estimatedMinutes: 7,
    whyItMatters:
      "ليه لما تشتري طابعة جديدة أو كارت شاشة جديد بتنزل لها `Driver`؟ وإزاي نظام التشغيل بيكلم آلاف أنواع الأجهزة من غير ما يتغير كوده لكل جهاز؟",
    objectives: [
      "تعرف مفهوم عمليات الـ `I/O` وأنواع الأجهزة (`Block`, `Character`, `Network`).",
      "تفهم دور الـ `Device Driver` كمترجم متخصص بين الـ `OS` والـ `Hardware Controller`.",
    ],
    explanation: [
      "كل ما هو بره المعالج والـ `RAM` يُعتبر من عالم الـ `Input / Output (I/O)`: الكيبورد، الماوس، الشاشة، القرص، الميكروفون، الطابعة، وكارت الشبكة. بعض الأجهزة بتتعامل بحرف بحرف (`Character Devices` زي الكيبورد والماوس)، وبعضها بكتل بيانات (`Block Devices` زي الـ `SSD` والـ `USB`)، وفيه أجهزة شبكات.",
      "المشكلة إن كل شركة تصنيع هاردوير بتصمم دائرة التحكم (`Device Controller`) جوا جهازها بطريقة وأوامر مختلفة. مستحيل مبرمجي `Windows` أو `Linux` يكتبوا جوا النواة الأساسية أكواد لكل طابعة وكاميرا هتتصنع في المستقبل!",
      "الحل المعياري في هندسة أنظمة التشغيل هو الـ `Device Driver`: برنامج مترجم متخصص (غالباً بتكتبه الشركة المصنعة للجهاز) بيتوصل بواجهة قياسية في الـ `OS`. نظام التشغيل يقول للـ `Driver` أمر موحد زي `read()` أو `write()`، والـ `Driver` يترجمه لإشارات ومسجلات يفهمها الجهاز المعين ده.",
    ],
    analogy: {
      title: "تشبيه الفيشة والمحول العالمي",
      text: "نظام التشغيل عنده واجهة قياسية موحدة (`Standard Interface`) زي مقبس الكهربا في الحيط. كل جهاز جديد جاي من دولة مختلفة ليه فيشة شكلها مختلف (`Hardware Controller`). الـ `Device Driver` هو المحول (`Adapter`) اللي بيربط الفيشة الغريبة بالمقبس الموحد.",
    },
    technicalExample: {
      title: "رحلة أمر طباعة موحد إلى جهازين مختلفين",
      description:
        "التطبيق والـ `OS` بينفذوا نفس الواجهة، والاختلاف كله متغلف جوا الـ `Driver`:",
      code: `App -> System Call: write(printer_fd, document)
  └── OS I/O Subsystem (واجهة موحدة)
        ├── لو طابعة HP   --> HP Printer Driver   --> أوامر HP الخاصة
        └── لو طابعة Canon--> Canon Printer Driver--> أوامر Canon الخاصة`,
    },
    diagramType: "io-interrupt",
    interactiveType: "storage-io",
    interactivePrompt:
      "شغل طلب `I/O` في المختبر وتتبع انتقاله من التطبيق ← `OS` ← `Device Driver` ← الجهاز الفيزيائي.",
    keyTerms: ["I/O", "Device Driver", "Hardware", "Operating System"],
    misconceptions: [
      {
        myth: "الـ `Device Driver` هو جهاز هاردوير صغير جوا الكمبيوتر.",
        reality:
          "الـ `Device Driver` هو برنامج (`Software`) بيشتغل غالباً بصلاحيات النواة عشان يترجم بين نظام التشغيل وبين وحدة تحكم الهاردوير (`Device Controller`).",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "لأن أغلب الـ `Drivers` بتشتغل جوا `Kernel Space` لأسباب السرعة، أي عطل خطير في `Driver` رديء ممكن يسبب `BSOD` أو `Kernel Panic`!",
        "كثير من الأجهزة البسيطة (زي الفلاشات والكيبوردات) بتستخدم تعريفات قياسية (`USB Mass Storage / HID`) مدمجة أصلاً في النظام، فبتشتغل `Plug & Play` من غير تثبيت إضافي.",
      ],
    },
    knowledgeCheck: {
      question: "أيه الفائدة الهندسية من فصل الـ `Device Drivers` عن القلب الأساسي لنظام التشغيل؟",
      options: [
        "عشان نظام التشغيل يقدر يدعم أجهزة جديدة ومختلفة من شركات كتير عبر واجهة موحدة من غير ما نعيد كتابة الـ `OS` كله",
        "عشان نقلل سرعة القراءة من القرص",
        "عشان نخلي التطبيقات تكلم الطابعة من غير `OS`",
        "عشان نستغنى عن الـ `RAM`",
      ],
      correctIndex: 0,
      explanation:
        "فصل الـ `Device Driver` بيحقق التعميم والتوسع: النواة تتكلم بلغة موحدة، وكل جهاز جديد يجيب المترجم (`Driver`) بتاعه.",
    },
    summary:
      "عمليات الـ `I/O` بتغطي التواصل مع العالم الخارجي، والـ `Device Drivers` هي البرامج الوسيطة اللي بتترجم أوامر النظام الموحدة للغة كل قطعة عتاد.",
  },
  {
    slug: "interrupts-and-buffering",
    moduleId: "module-8",
    order: 35,
    title: "المقاطعات والتخزين المؤقت: Interrupts, Buffering & I/O Waiting",
    englishTitle: "Interrupts, Buffering & Why Apps Wait for I/O",
    estimatedMinutes: 8,
    whyItMatters:
      "لما تطبيق يطلب ملف من القرص أو الشبكة، ليه ما ينفعش المعالج يفضل واقف يسأل كل ثانية «خلصت؟ خلصت؟»؟ وليه أحياناً التطبيق بيستنى؟",
    objectives: [
      "تفهم آلية الـ `Hardware Interrupt` ومقارنتها بالانتظار العشوائي (`Polling`).",
      "تعرف دور الـ `Buffering` في تلطيف فرق السرعة بين الـ `CPU` وأجهزة الـ `I/O`.",
      "تفهم ليه التطبيقات بتستنى في حالة `Waiting` أثناء الـ `I/O`.",
    ],
    explanation: [
      "سرعة المعالج مقارنة بالقرص الصلب أو الشبكة زي سرعة صاروخ مقارنة بسحلفاة! لو تطبيق طلب يقرأ ملف كبير والـ `CPU` قعد يسأل الـ `SSD` في حلقة تكرار (`Polling`): «جبت البيانات؟ لأ. جبت البيانات؟ لأ»، كده ضيعنا ملايين الدورات من المعالج ع الفاضي!",
      "بدل كده بنستخدم `Interrupts`: الـ `OS` بيبعت الأمر لمتحكم الجهاز (أو عبر `DMA` ينقل البيانات للـ `RAM` مباشرة)، وينقل الـ `Thread` الطالب لحالة `Waiting`، ويشغل `Thread` تاني خالص على الـ `CPU`! وأول ما الجهاز يخلص شغله، بيبعت إشارة كهربائية للـ `CPU` اسمها `Hardware Interrupt` (مقاطعة). المعالج بيوقف اللي في إيده لحظة، ينفذ دالة المعالجة (`Interrupt Handler`) اللي بتصحّي الخيط المنتظر وتحطه في `Ready Queue`.",
      "وعشان نقلل عدد المقاطعات ونعوض فرق السرعة بين سرعة تدفق البيانات وسرعة استخدامها، النظام بيستخدم `Buffering` (مخزن مؤقت في الـ `RAM`) بيجمع البيانات المتقطعة (مثلاً ثواني قادمة من فيديو أو صوت أو حروف كيبورد) قبل ما يسلمها للتطبيق دفعة واحدة.",
    ],
    analogy: {
      title: "تشبيه جرس الفرن (`Interrupt`) vs الوقفة قدام الفرن (`Polling`)",
      text: "لما تحط كيكة في الفرن تاخد نص ساعة: في الـ `Polling` بتقف فاتح الباب تبص كل 10 ثواني ومش بتعمل أي حاجة تانية. في الـ `Interrupt` بتظبط تايمر الفرن (`Hardware Interrupt`) وتروح تذاكر أو تنضف الأوضة (`Threads تانية`)؛ أول ما الجرس يرن، بتقوم تطلعها.",
    },
    technicalExample: {
      title: "خط سير قراءة ملف من غير تضييع `CPU`",
      description:
        "التعاون بين حالة `Waiting`، و `DMA/Buffer`، و `Interrupt`:",
      code: `1. Thread T1 يطلب read(file) -> الـ OS يحط T1 في حالة Waiting
2. Disk Controller يقرأ البلوكات ويحطها في RAM Buffer
3. الـ CPU فاضي فبيشغل Thread T2 في نفس الوقت!
4. لما القراءة تخلص -> Disk يبعت Hardware Interrupt
5. Interrupt Handler يرفع T1 من Waiting إلى Ready Queue`,
    },
    diagramType: "io-interrupt",
    interactiveType: "storage-io",
    interactivePrompt:
      "شغل محاكاة قراءة `I/O` ولاحظ إن الـ `Thread` بيتنقل لـ `Waiting` وبيسيب الـ `CPU` فاضي لتطبيق تاني لحد ما يوصل الـ `Interrupt`!",
    keyTerms: ["Interrupt", "Buffering", "Waiting", "I/O", "Polling"],
    misconceptions: [
      {
        myth: "الـ `Interrupt` ده عيب أو خطأ لازم نتجنبه في الكمبيوتر.",
        reality:
          "بالعكس تماماً! الـ `Interrupts` هي عصب كفاءة نظام التشغيل الحديث — هي اللي بتخلي الـ `CPU` ما يهدرش وقته في انتظار الأجهزة البطيئة.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "تقنية `DMA` (`Direct Memory Access`) بتسمح لمتحكم القرص أو الشبكة يكتب البيانات في الـ `RAM` مباشرة من غير ما يشغل الـ `CPU` في نقل كل بايت، وبعدين يبعت `Interrupt` واحد لما الدفعة تخلص.",
        "الكتابة على القرص كمان بتستفيد من `Buffering`: لما تدوس Save، الـ `OS` غالباً بيحط البيانات في `Buffer` في الـ `RAM` ويرد عليك فوراً، وبعدين يكتبها على القرص بترتيب فعال.",
      ],
    },
    knowledgeCheck: {
      question: "ليه نظام التشغيل بينقل الـ `Thread` لحالة `Waiting` لما يطلب قراءة ملف كبير، وبعدين يعتمد على `Interrupt`؟",
      options: [
        "عشان يستهلك كهربا أكتر",
        "عشان ما يضيعش وقت الـ `CPU` في الانتظار الفارغ ويسمح لخيوط تانية تشتغل لحد ما الجهاز ينبهه عند الانتهاء",
        "عشان يمسح الـ `Buffer`",
        "عشان يعطل باقي التطبيقات",
      ],
      correctIndex: 1,
      explanation:
        "استخدام `Waiting` + `Interrupt` بيمنع هدر دورات المعالج ويستغل وقت انتظار الـ `I/O` في تشغيل مهام جاهزة تانية.",
    },
    summary:
      "الـ `Interrupt` بينبه المعالج فور انتهاء جهاز الـ `I/O` بدل الانتظار المضيّع للوقت، والـ `Buffering` بيمتص فرق السرعة، وأثناء الانتظار الـ `Thread` بيقعد في `Waiting`.",
  },

  // =========================================================================
  // MODULE 9: System Calls and OS Communication (Lessons 36 - 37)
  // =========================================================================
  {
    slug: "system-calls-and-modes",
    moduleId: "module-9",
    order: 36,
    title: "نداءات النظام ووضعي التشغيل: System Calls & User vs Kernel Mode",
    englishTitle: "What are System Calls? & User Mode vs Kernel Mode",
    estimatedMinutes: 8,
    whyItMatters:
      "عرفنا في الوحدة الأولى إن التطبيقات محجوزة في `User Space` وممنوع تكلم العتاد. إومال إزاي في الآخر بتفتح ملفات وبتفتح سوكيت شبكة؟ الإجابة: `System Calls` وتبديل وضع المعالج!",
    objectives: [
      "تعرف تعريف `System Call` كالواجهة الرسمية لطلب خدمات النواة.",
      "تفرق بين `User Mode` و `Kernel Mode` على مستوى الـ `CPU` (عبر `Mode Bit`).",
      "تتبع آلية `Dual-Mode Operation` في حماية النظام.",
    ],
    explanation: [
      "برامج المستخدم شغالة في وضع مقيد على المعالج اسمه `User Mode` (في معالجات x86 بيتسمى `Ring 3`). في الوضع ده، أي تعليمة خطيرة — زي تغيير جدول الذاكرة، إيقاف المقاطعات، أو الكتابة المباشرة على الهارد — المعالج بيرفض تنفيذها!",
      "طب لو برنامجك عايز يفتح ملف أو يعمل `Process` جديدة أو يطلب ذاكرة؟ بيستخدم آلية اسمها `System Call`. الـ `System Call` هي طلب رسمي من البرنامج لنظام التشغيل عشان النواة تنفذ خدمة بالنيابة عنه. عادة المبرمج مش بيكتبها بلغة التجميع؛ مكتبات اللغة (زي `libc` في C أو `fs` في Node.js أو `os` في Python) بتغلفها في دوال مريحة بتنفذ في الآخر تعليمة معالج خاصة (`Trap / syscall`).",
      "لحظة تنفيذ تعليمة `syscall`، المعالج بيقلب مؤشر داخلي (`Mode Bit`) من `User Mode` إلى `Kernel Mode` (`Ring 0`) وينط لعنوان محدد جوا الـ `Kernel`. النواة تتحقق من صحة الطلب وصلاحيات العملية، تنفذ الخدمة بأمان، وبعدين ترجّع النتيجة وتقلب المعالج تاني لـ `User Mode`!",
    ],
    analogy: {
      title: "تشبيه شباك الجوازات في المطار",
      text: "المسافر (`User Mode`) ما يقدرش يدخل وراء الكاونتر يطبع تأشيرة على النظام بنفسه. بيقدم الطلب والمستندات لموظف الجوازات عبر الشباك (`System Call`). الموظف بيدخل ببطاقة صلاحيته (`Kernel Mode`)، يتأكد إن الأوراق سليمة، يختم الجواز، ويرجعه للمسافر.",
    },
    technicalExample: {
      title: "انتقال الوضع (`Mode Switch`) أثناء استدعاء `read()`",
      description:
        "خطوات تنفيذ قراءة ملف من لغة برمجة لحد النواة والعودة:",
      code: `1. [User Mode]   App calls read(fd, buf, 100)  (مكتبة C القياسية)
2. [Trap/Syscall] تعليمة CPU خاصة تقلب Mode Bit -> Kernel Mode (0)
3. [Kernel Mode]  OS يفحص fd والصلاحيات، يتواصل مع File System و Driver
4. [Return]       البيانات توضع في buf، المعالج يرجع -> User Mode (1)
5. [User Mode]   App يكمل السطر التالي ومعاه البيانات!`,
    },
    diagramType: "syscall-flow",
    interactiveType: "syscall-tracer",
    interactivePrompt:
      "امشِ خطوة بخطوة في متتبع الـ `System Call` وشوف إزاي الـ `Mode Bit` بيتغير من `User Mode` لـ `Kernel Mode` ويرجع تاني.",
    keyTerms: ["System Call", "User Mode", "Kernel Mode", "Trap"],
    misconceptions: [
      {
        myth: "استدعاء دالة عادية زي `Math.max(a, b)` بيعتبر `System Call`.",
        reality:
          "لأ! الدوال الحسابية أو المنطقية العادية بتتنفذ بالكامل جوا `User Mode` من غير تدخل النواة. الـ `System Call` بتحصل بس لما تحتاج مورد أو خدمة محمية من الـ `OS`.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "الـ `Mode Switch` (من User إلى Kernel وبالعكس) أسرع بكتير من الـ `Context Switch` الكامل بين عمليتين، لكنه برضه ليه تكلفة؛ عشان كده قراءة 4KB مرة واحدة أسرع بكتير من عمل 4000 `System Call` كل واحدة ببايت!",
        "تقدر تشوف كل الـ `System Calls` اللي بيعملها أي برنامج في لينكس باستخدام أداة `strace`.",
      ],
    },
    knowledgeCheck: {
      question: "متى يتحول الـ `CPU` من `User Mode` إلى `Kernel Mode` أثناء تشغيل برنامج عادي؟",
      options: [
        "لما البرنامج يجمع رقمين صحيحين",
        "لما البرنامج ينفذ `System Call` (أو يحصل `Interrupt` / استثناء) فالنواة تستلم التنفيذ",
        "لما المستخدم يحرك الماوس بس من غير أي برنامج",
        "الـ `CPU` دايماً في `Kernel Mode` في التطبيقات العادية",
      ],
      correctIndex: 1,
      explanation:
        "التحول لـ `Kernel Mode` بيحصل عند حدوث `Trap / System Call` أو `Interrupt` عشان النواة تنفذ عمليات محمية ثم تعيد الوضع لـ `User Mode`.",
    },
    summary:
      "الـ `System Calls` هي البوابة الآمنة لطلب خدمات النواة، والـ `Dual-Mode` (`User Mode` vs `Kernel Mode`) بيحمي النظام من تنفيذ تعليمات خطيرة من التطبيقات.",
  },
  {
    slug: "system-call-categories-and-flow",
    moduleId: "module-9",
    order: 37,
    title: "أنواع الـ System Calls والفرق بينها وبين الـ Interrupts",
    englishTitle: "System Call Categories, Flow & Interrupts vs System Calls",
    estimatedMinutes: 7,
    whyItMatters:
      "عشان تبقى الصورة كاملة، محتاج تعرف أشهر فئات الـ `System Calls` اللي بتستخدمها كل برامجك، وكمان تفرق بدقة بين `System Call` و `Hardware Interrupt`.",
    objectives: [
      "تصنف الـ `System Calls` لفئاتها الرئيسية (إدارة العمليات، الملفات، الأجهزة، المعلومات، التواصل).",
      "تفرق بوضوح بين الـ `System Call` (طلب متعمد من البرنامج) والـ `Hardware Interrupt` (إشارة غير متزامنة من عتاد خارجي).",
    ],
    explanation: [
      "رغم إن عدد الـ `System Calls` في نظام زي لينكس بيوصل لحوالي 300+ نداء، كلهم بيتصنفوا تحت 5 أو 6 عائلات واضحة: 1) التحكم في العمليات (`Process Control`: زي `fork`, `exec`, `exit`, `wait`). 2) إدارة الملفات (`File Management`: زي `open`, `read`, `write`, `close`). 3) إدارة الأجهزة (`Device Management`). 4) المعلومات والصيانة (`Information Maintenance`: زي جلب الوقت الحالي أو رقم الـ `PID`). 5) التواصل (`Communication`: زي `pipe`, `socket`, `shmget`).",
      "كتير من الطلاب بيلخبطوا بين `System Call` و `Interrupt` لأن الاتنين بيدخلوا المعالج في `Kernel Mode`! لكن في فرق جوهري في السبب والتوقيت:",
      "الـ `System Call` بتكون متزامنة ومقصودة (`Synchronous`): الكود بتاعك هو اللي قرر في السطر ده إنه يطلب خدمة من النواة (أو بنسميها `Software Trap`). أما الـ `Hardware Interrupt` فبيكون غير متزامن (`Asynchronous`) وجاي من بره البرنامج — زي ضغطة زر على الكيبورد أو وصول باكت من الراوتر أو انتهاء قراءة القرص — وبيقاطع أي برنامج شغال وقتها أياً كان السطر اللي بيوصله.",
    ],
    analogy: {
      title: "تشبيه طلب خدمة الغرف vs رنة جرس الباب",
      text: "الـ `System Call` زي إنك ترفع سماعة الأوضة وتطلب خدمة الغرف (`Synchronous` — إنت اللي قررت تطلب في اللحظة دي). الـ `Hardware Interrupt` زي إن جرس الباب يرن فجأة وإنت بتتفرج على التلفزيون (`Asynchronous` — حدث خارجي قاطعك ومستني رد فعل).",
    },
    technicalExample: {
      title: "أمثلة أشهر `System Calls` ومقارنتها مع الـ `Interrupt`",
      description:
        "نظرة مركزة على الفئات والفرق الزمني:",
      code: `فئات System Calls (أمثلة POSIX / Linux):
  Process Control : fork(), execve(), exit(), wait()
  File Management : open(), read(), write(), close()
  Communication   : pipe(), socket(), send(), recv()
  Info            : getpid(), time()

مقارنة سريعة:
  System Call        -> مقصود من كود التطبيق، متزامن مع التنفيذ
  Hardware Interrupt -> حدث من العتاد (Timer, Disk, Keyboard)، غير متزامن`,
    },
    diagramType: "syscall-flow",
    interactiveType: "syscall-tracer",
    interactivePrompt:
      "بدّل في المختبر بين تتبع `System Call (open/read)` وبين استقبال `Hardware Interrupt (Timer/Disk)` وشوف الفرق في نقطة البداية.",
    keyTerms: ["System Call", "Interrupt", "Kernel Mode", "Trap"],
    misconceptions: [
      {
        myth: "الـ `Hardware Interrupt` والـ `System Call` بيحصلوا دايماً بنفس السبب.",
        reality:
          "الاتنين بيسلموا التحكم للـ `Kernel`، لكن `System Call` بيطلبها التطبيق نفسه في لحظة محددة، بينما `Hardware Interrupt` بيبعتها جهاز خارجي في أي وقت.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "فيه فئة تالتة اسمها `Exceptions / Faults` (زي القسمة على صفر أو `Page Fault`) ودي بتحصل بشكل متزامن مع تعليمة غلط أو محتاجة تدخل الـ `OS`، لكنها مش مقصودة كـ `System Call`.",
        "الـ `System Call` في النهاية بتمر عبر جدول من المؤشرات في النواة اسمه `System Call Table` يوجه كل رقم نداء لدالته في الـ `Kernel`.",
      ],
    },
    knowledgeCheck: {
      question: "أي من الأحداث التالية يُعتبر غير متزامن (`Asynchronous`) وبيجي من بره البرنامج اللي شغال حالياً؟",
      options: [
        "استدعاء دالة `write()` لحفظ ملف",
        "إشارة من كارت الشبكة بوصول بيانات جديدة (`Hardware Interrupt`)",
        "استدعاء `getpid()`",
        "جمع رقمين في متغير محلي",
      ],
      correctIndex: 1,
      explanation:
        "وصول إشارة من كارت الشبكة أو الكيبورد أو القرص هو `Hardware Interrupt` غير متزامن مع السطر البرمجي الجاري تنفيذه.",
    },
    summary:
      "الـ `System Calls` بتغطي إدارة العمليات والملفات والأجهزة والتواصل، وهي طلبات مقصودة ومتزامنة من البرنامج بعكس الـ `Hardware Interrupts` الخارجية غير المتزامنة.",
  },

  // =========================================================================
  // MODULE 10: Synchronization and Deadlocks (Lessons 38 - 40)
  // =========================================================================
  {
    slug: "race-conditions-and-critical-sections",
    moduleId: "module-10",
    order: 38,
    title: "سباق البيانات والمنطقة الحرجة: Race Conditions & Critical Sections",
    englishTitle: "Race Conditions, Critical Sections & Mutual Exclusion",
    estimatedMinutes: 8,
    whyItMatters:
      "لو اتنين `Threads` عدّلوا نفس الرصيد البنكي في نفس اللحظة من غير تنسيق، النتيجة ممكن تضيع فلوس بجد! هنا بداية علم الـ `Synchronization`.",
    objectives: [
      "تفهم إزاي بتحصل الـ `Race Condition` على مستوى تعليمات المعالج.",
      "تعرف يعني إيه `Critical Section` (المنطقة الحرجة).",
      "تفهم قاعدة `Mutual Exclusion` لحماية البيانات المشتركة.",
    ],
    explanation: [
      "تخيل إن رصيد حساب بنكي في الـ `Heap` هو `1000` جنيه، وفيه `Thread A` عايز يضيف `100` و `Thread B` عايز يضيف `200` في نفس الوقت. في لغة البرمجة بتكتب سطر شكله بسيط: `balance = balance + 100`. لكن المعالج بينفذه في 3 خطوات منفصلة: 1) اقرأ `balance` من الـ `RAM` في `Register`. 2) اجمع عليه. 3) اكتب النتيجة في الـ `RAM`.",
      "لو حصل `Context Switch` في النص! `Thread A` قرأ `1000`، وقبل ما يكتب، الـ `CPU` اتبدل لـ `Thread B`! `Thread B` قرأ برضه `1000`، جمع `200`، وكتب `1200`. بعدين رجع `Thread A` اللي لسه فاكر الرقم `1000` في الـ `Register` بتاعه، جمع `100`، وكتب `1100` — وضاع إيداع الـ `200` جنيه! الكارثة دي اسمها `Race Condition`: النتيجة النهائية بقت بتعتمد على توقيت تبديل الخيوط العشوائي.",
      "الجزء من الكود اللي بيقرأ أو يعدل بيانات مشتركة ممكن يحصل فيها التضارب ده اسمه `Critical Section` (المنطقة الحرجة). الحل المعماري المطلوب هو `Mutual Exclusion` (الاستبعاد المتبادل): نضمن إنه لو `Thread` واحد دخل الـ `Critical Section`، ممنوع أي `Thread` تاني يدخلها لحد ما الأول يخلص ويخرج.",
    ],
    analogy: {
      title: "تشبيه الحمام بقفل واحد (`Critical Section`)",
      text: "لو موظفين دخلوا يعدوا الفلوس في نفس الدرج (`Critical Section`) في نفس اللحظة، الحساب هيتلخبط (`Race Condition`). القاعدة هي `Mutual Exclusion`: واحد بس يدخل يقفل الباب على نفسه، يخلص التعديل، ويطلع يسيب غيره يدخل.",
    },
    technicalExample: {
      title: "ليه `balance += 100` مش ذرية (`Non-Atomic`)؟",
      description:
        "تداخل الـ 3 خطوات عند حدوث `Context Switch` بدون حماية:",
      code: `Initial balance = 1000
T1: LOAD balance  (R1 = 1000)
--- Context Switch to T2! ---
T2: LOAD balance  (R2 = 1000)
T2: ADD  200      (R2 = 1200)
T2: STORE balance (balance = 1200)
--- Context Switch back to T1! ---
T1: ADD  100      (R1 = 1100)
T1: STORE balance (balance = 1100!) <-- الـ 200 ضاعت!`,
    },
    diagramType: "race-mutex",
    interactiveType: "sync-deadlock",
    interactivePrompt:
      "جرب سيناريو `Race Condition (بدون قفل)` في المختبر وشوف ضياع التحديث، وبعدين فعّل الـ `Mutex` عشان تشوف الـ `Mutual Exclusion` بيحمي النتيجة.",
    keyTerms: ["Race Condition", "Critical Section", "Mutual Exclusion", "Thread"],
    misconceptions: [
      {
        myth: "الـ `Race Condition` بتحصل بس على أجهزة الـ `Multi-core`.",
        reality:
          "لأ! تقدر تحصل على نواة واحدة (`Single Core`) عادي جداً لو حصل `Preemptive Context Switch` في نص خطوات الـ `Critical Section`.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "الحل الصحيح لمشكلة `Critical Section` لازم يحقق 3 شروط: `Mutual Exclusion` (واحد بس جوا)، `Progress` (ما نعطلش الكل لو فاضي)، و `Bounded Waiting` (محدش يستنى للأبد).",
        "أبسط عمليات المعالج غير القابلة للتقسيم اسمها `Atomic Operations` (زي `Compare-And-Swap`) وبنبني فوقها الأقفال الكبيرة.",
      ],
    },
    knowledgeCheck: {
      question: "أيه اللي بيسبب حدوث `Race Condition` بين خيطين؟",
      options: [
        "إن الخيطين بيشتغلوا بالترتيب واحد بعد التاني تماماً",
        "إن الخيطين بيوصلوا ويعدلوا نفس البيانات المشتركة بالتزامن من غير `Mutual Exclusion` فبتتوقف النتيجة على توقيت التنفيذ",
        "إن حجم الـ `SSD` كبير جداً",
        "إن الخيوط بتقرأ فقط ثوابت مش بتتغير",
      ],
      correctIndex: 1,
      explanation:
        "التنافس غير المنظم على تعديل نفس المورد المشترك في الـ `Critical Section` هو سبب الـ `Race Condition`.",
    },
    summary:
      "الـ `Race Condition` بتحصل لما تتداخل خيوط في تعديل بيانات مشتركة (`Critical Section`)، وعلاجها فرض `Mutual Exclusion` بحيث يدخل خيط واحد فقط في نفس الوقت.",
  },
  {
    slug: "mutex-and-semaphore",
    moduleId: "module-10",
    order: 39,
    title: "أدوات التزامن: Mutex & Semaphore",
    englishTitle: "Mutex & Semaphore",
    estimatedMinutes: 8,
    whyItMatters:
      "لما نعوز نطبق `Mutual Exclusion` أو نتحكم في عدد الخيوط اللي بتستخدم مورد محدود، الأداتين الأشهر في أنظمة التشغيل هما `Mutex` و `Semaphore`.",
    objectives: [
      "تفهم طريقة عمل الـ `Mutex` (مفتاح الملكية الفردية: `lock` و `unlock`).",
      "تفهم طريقة عمل الـ `Semaphore` (عداد الإشارات: `wait/P` و `signal/V`).",
      "تميز الفرق العملي بين `Mutex` و `Semaphore`.",
    ],
    explanation: [
      "الـ `Mutex` (اختصار `Mutual Exclusion`) عبارة عن قفل بسيط ليه حالتين: مفتوح أو مقفول، ومعاه مفهوم «الملكية» (`Ownership`). لما `Thread A` عايز يدخل الـ `Critical Section` بينادي `mutex.lock()`. لو القفل فاضي بياخده ويدخل. لو جه `Thread B` ونادى `mutex.lock()`، بيتنقل لحالة `Waiting` لحد ما `Thread A` نفسه ينادي `mutex.unlock()` ويحرره!",
      "أما الـ `Semaphore` فهو أداة أعم عبارة عن عداد صحيح (`Counter`) بيدعم عمليتين ذريتين: `wait()` (أو `P`) اللي بتنقص العداد ولو بقى سالب أو صفر توقف الخيط في الانتظار، و `signal()` (أو `V`) اللي بتزود العداد وتصحّي خيط منتظر. لو قيمة العداد الأولية `N = 3` (Counting Semaphore)، معناها مسموح لـ 3 خيوط بس يستخدموا المورد (زي 3 اتصالات قاعدة بيانات) في نفس الوقت!",
      "الفرق الجوهري بينهم: الـ `Mutex` مفتاح قفل لمورد واحد وبيملكه الخيط اللي قفله (هو اللي لازم يفتحه). الـ `Semaphore` آلية عدّ وتنبيه (`Signaling`) — يقدر خيط يعمل `wait()` وخيط تاني خالص يعمل `signal()` لتنسيق ترتيب الأحداث (مثلاً المنتج ينبه المستهلك).",
    ],
    analogy: {
      title: "تشبيه مفتاح الأوضة (`Mutex`) vs كروت دخول الجراج (`Semaphore`)",
      text: "الـ `Mutex` زي مفتاح حمام فردي: اللي بياخد المفتاح بيقفل على نفسه، وهو بس اللي معاه المفتاح عشان يطلّع نفسه ويعلقه تاني. الـ `Semaphore` زي شاشة جراج فيها 5 أماكن فاضية (`Count = 5`): كل عربية داخلة تاخد مكان والعداد يقل 1، لو وصل 0 العربيات بتستنى بره، وأي عربية تطلع تزود العداد 1.",
    },
    technicalExample: {
      title: "حماية الرصيد بـ `Mutex` وتنسيق الموارد بـ `Semaphore`",
      description:
        "استخدام عملي للأداتين في الكود:",
      code: `// 1. Mutex لحماية Critical Section
balanceMutex.lock();
balance = balance + 100;   // خيط واحد فقط هنا في نفس اللحظة
balanceMutex.unlock();

// 2. Counting Semaphore (مثلاً 3 اتصالات DB متاحة)
dbSemaphore.wait();        // ينقص العداد (لو 0 يستنى)
queryDatabase();
dbSemaphore.signal();      // يزود العداد ويصحّي خيط مستني`,
    },
    diagramType: "race-mutex",
    interactiveType: "sync-deadlock",
    interactivePrompt:
      "فعّل وضع الـ `Mutex` في المختبر وجرب تشغيل الخيطين عشان تلاحظ إن التاني بيدخل طابور الانتظار لحد ما الأول يعمل `unlock()`.",
    keyTerms: ["Mutex", "Semaphore", "Critical Section", "Mutual Exclusion"],
    misconceptions: [
      {
        myth: "الـ `Binary Semaphore` والـ `Mutex` متطابقين تماماً في كل التفاصيل.",
        reality:
          "حتى لو الاتنين بيسمحوا بـ 1 في المرة، الـ `Mutex` فيه ملكية (`Ownership`: الخيط اللي قفله بس هو اللي يفتحه) وبيساعد يمنع مشاكل زي `Priority Inversion`، بينما الـ `Semaphore` آلية إشارة بدون ملكية.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "استخدام `Mutex` بيجعل الخيط اللي مستني ينام (`Waiting`) بدل ما يحرق دورات المعالج، بعكس `Spinlock` اللي بيفضل يلف يتأكد القفل اتفتح ولا لأ (والمفيد فقط لفترات انتظار بالنانوثانية على `Multi-core`).",
        "مشكلة `Producer-Consumer` الكلاسيكية من أشهر الأمثلة على استخدام `Semaphores` لتنسيق مليء وتفريغ الـ `Buffer`.",
      ],
    },
    knowledgeCheck: {
      question: "لو عايز تسمح لحد أقصى 4 `Threads` فقط يفتحوا اتصالات متزامنة مع قاعدة البيانات في نفس الوقت، أنهي أداة أنسب؟",
      options: [
        "`Counting Semaphore` بقيمة ابتدائية 4",
        "`Program Counter`",
        "`Stack Overflow`",
        "`File System`",
      ],
      correctIndex: 0,
      explanation:
        "الـ `Counting Semaphore` بقيمة ابتدائية 4 بيسمح لـ 4 خيوط بالدخول ويحط الخيط الخامس في الانتظار لحد ما واحد يخلص ويعمل `signal()`.",
    },
    summary:
      "الـ `Mutex` قفل بملكية فردية لحماية `Critical Section`، والـ `Semaphore` عداد مرن لتقييد عدد المستخدمين لمورد أو تنسيق الإشارات بين الخيوط.",
  },
  {
    slug: "deadlock-and-prevention",
    moduleId: "module-10",
    order: 40,
    title: "الجمود: Deadlock وشروطه وطرق الوقاية الأساسية",
    englishTitle: "Deadlock, Deadlock Conditions & Prevention Basics",
    estimatedMinutes: 9,
    whyItMatters:
      "الأقفال بتحل `Race Condition`، بس لو استخدمنا قفلين غلط ممكن كل الخيوط تقف تستنى بعضها للأبد! ده الـ `Deadlock` — نهاية خطيرة بس قابلة للمنع تماماً.",
    objectives: [
      "تفهم سيناريو الـ `Deadlock` عملياً بين عمليتين وموردين.",
      "تتعرف على الشروط الأربعة الضرورية لحدوثه (`Coffman Conditions`).",
      "تطبق أبسط قاعدة وقائية لمنعه (ترتيب الأقفال `Lock Ordering` وكسر `Circular Wait`).",
    ],
    explanation: [
      "تخيل `Process 1` محتاجة `Lock A` و `Lock B` مع بعض عشان تكمل شغلها، و `Process 2` برضه محتاجة نفس القفلين `Lock A` و `Lock B`. لو `P1` مسكت `Lock A`، وفي نفس اللحظة `P2` مسكت `Lock B`: دلوقتي `P1` مستنية `Lock B` ومش هتسيب `A` غير لما تخلص، و `P2` مستنية `Lock A` ومش هتسيب `B` غير لما تخلص! الاتنين وقفوا للأبد ومفيش أي تقدم — ده اسمه `Deadlock`.",
      "عشان يحصل `Deadlock`، لازم الـ 4 شروط دول (شروط Coffman) يتحققوا مع بعض في نفس اللحظة: 1) `Mutual Exclusion` (المورد ما ينفعش يتشارك، واحد بس ياخده). 2) `Hold and Wait` (العملية ماسكة مورد ومستنية مورد تاني). 3) `No Preemption` (النظام ما يقدرش ياخد المورد غصب من اللي ماسكه). 4) `Circular Wait` (سلسلة دائرية: `P1` مستنية `P2` و `P2` مستنية `P1`).",
      "القاعدة الذهبية للوقاية (`Prevention`): لو كسرت شرط واحد بس من الأربعة، الـ `Deadlock` مستحيل يحصل! أسهل وأشهر طريقة عملية في البرمجة هي كسر شرط `Circular Wait` عن طريق `Lock Ordering`: نتفق إن الكل دايماً يطلب `Lock A` الأول وبعدين `Lock B` بنفس الترتيب! وطرق تانية بتستخدم `Timeouts` (`tryLock`) أو خوارزميات تجنب زي `Banker's Algorithm` على مستوى النظري.",
    ],
    analogy: {
      title: "تشبيه كوبري ضيق بعربيتين وش بعض",
      text: "عربية جاية من اليمين (`P1`) وعربية جاية من الشمال (`P2`) دخلوا كوبري حارة واحدة من الناحيتين، ولا واحدة راضية ترجع بضهرها (`No Preemption` + `Hold & Wait` + `Circular Wait`). النتيجة: الشارع كله مات (`Deadlock`)!",
    },
    technicalExample: {
      title: "وقوع الـ `Deadlock` vs منعه بـ `Lock Ordering`",
      description:
        "تغيير ترتيب سطرين بس بيحول الكود من قنبلة `Deadlock` لكود آمن تماماً:",
      code: `// كود بيسبب Deadlock (ترتيب متعاكس):
Thread 1: lock(A); -> lock(B);   // مسك A ومستني B
Thread 2: lock(B); -> lock(A);   // مسك B ومستني A  ==> DEADLOCK!

// الحل بكسر Circular Wait (Lock Ordering):
Thread 1: lock(A); -> lock(B);
Thread 2: lock(A); -> lock(B);   // الاتنين يطلبوا A الأول، فواحد يسبق ويكمل!`,
    },
    diagramType: "deadlock",
    interactiveType: "sync-deadlock",
    interactivePrompt:
      "جرّب بنفسك في مختبر الـ `Deadlock`: خلي `P1` يمسك `Lock A` و `P2` يمسك `Lock B` وشوف حالة الجمود، وبعدين جرّب وضع `Lock Ordering`!",
    keyTerms: [
      "Deadlock",
      "Mutual Exclusion",
      "Hold and Wait",
      "No Preemption",
      "Circular Wait",
    ],
    misconceptions: [
      {
        myth: "الـ `Deadlock` بيحصل دايماً أول ما تشغل البرنامج في كل مرة.",
        reality:
          "ممكن البرنامج يشتغل سليم 100 مرة، وفي المرة 101 يحصل تزامن توقيت معين يخلي الخيطين يمسكوا الأقفال بالعكس ويحصل الجمود فجأة — عشان كده الوقاية الهندسية بالترتيب الموحد أساسية.",
      },
    ],
    extraInfo: {
      title: "عايز تعرف أكتر؟",
      points: [
        "فيه حالة شبيهة اسمها `Livelock`: الخيطين مش نايمين، بس بيفضلوا يتنازلوا لبعض طول الوقت (زي شخصين بيتفادوا بعض في ممر بنفس الاتجاه رايح جاي) فبرضه مفيش شغل بيتقدم!",
        "كثير من أنظمة تشغيل المستهلكين (زي ويندوز ولينكس) بتتبع سياسة «تجاهل الـ Deadlock للتطبيقات» (`Ostrich Algorithm`) وتسيب مسؤولية تجنب `Deadlock` الأقفال لمطوري التطبيقات، لأن فحصه المستمر لكل عملية مكلف جداً.",
      ],
    },
    knowledgeCheck: {
      question: "أنهي إجراء عملي بيكسر شرط الـ `Circular Wait` ويمنع الـ `Deadlock` بين خيطين محتاجين قفلين `A` و `B`؟",
      options: [
        "نخلي الخيط الأول يطلب `A` ثم `B`، والخيط التاني يطلب `B` ثم `A`",
        "إلزام كل الخيوط تطلب الأقفال بنفس الترتيب العالمي الثابت (`A` الأول ثم `B`)",
        "مسح الـ `RAM`",
        "تحويل الخيوط إلى `Single Core`",
      ],
      correctIndex: 1,
      explanation:
        "ترتيب الأقفال (`Lock Ordering`) بيكسر إمكانية وجود دائرة انتظار (`Circular Wait`)، وبالتالي بيمنع وقوع الـ `Deadlock` نهائياً.",
    },
    summary:
      "الـ `Deadlock` بيحصل لما تتوفر 4 شروط مع بعض (`Mutual Exclusion`, `Hold and Wait`, `No Preemption`, `Circular Wait`)، وبنمنعه بكسر أي شرط منهم وأشهرها `Lock Ordering`.",
  },
];
