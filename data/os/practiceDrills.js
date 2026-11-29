export const OS_PRACTICE_DRILLS = [
  {
    id: "drill-1",
    moduleId: "module-1",
    title: "أين يقع هذا الإجراء: `User Space` أم `Kernel Space`؟",
    prompt:
      "تخيل برنامج بيحسب مجموع أرقام في مصفوفة، وبعدين بيطلب حفظ النتيجة في ملف على الـ `SSD`. أنهي خطوة بتحتاج تدخل `Kernel Space` وليه؟",
    options: [
      "الاتنين بيشتغلوا في `User Space` لأن المصفوفة والملف ملك للبرنامج",
      "حساب المجموع بيتم في `User Space` عادي، أما حفظ الملف فبيطلب `System Call` للـ `Kernel Space` لحماية القرص والصلاحيات",
      "حساب المجموع بيحتاج `Kernel Mode` وحفظ الملف بيتم في `User Mode`",
      "الاتنين بيتنفذوا جوا الـ `Device Driver`",
    ],
    correctIndex: 1,
    explanation:
      "العمليات الحسابية على بيانات التطبيق نفسه آمنة وتتم في `User Space`، بينما الكتابة على `SSD` مورد مشترك ومحمى فلازم تتم عبر `System Call` للـ `Kernel`.",
  },
  {
    id: "drill-2",
    moduleId: "module-2",
    title: "تتبع حالة `Process` أثناء انتظار الشبكة",
    prompt:
      "خيط في المتصفح كان في حالة `Running` على `Core 0`، وفجأة طلب تحميل صفحة ويب من الإنترنت. إيه التسلسل الصحيح لحالته لحد ما يرجع يشتغل تاني؟",
    options: [
      "`Running` ← `Ready` ← `Running`",
      "`Running` ← `Waiting` ← `Ready` ← `Running`",
      "`Running` ← `Terminated` ← `New` ← `Running`",
      "`Running` ← `Waiting` ← `Running` مباشرة بدون طابور",
    ],
    correctIndex: 1,
    explanation:
      "عند طلب `I/O` بينتقل إلى `Waiting` عشان يسيب المعالج لغيره؛ ولما توصل البيانات بـ `Interrupt` بيرجع لطابور `Ready` الأول لحد ما يختاره الـ `Scheduler` للـ `Running`.",
  },
  {
    id: "drill-3",
    moduleId: "module-3",
    title: "اختيار معمارية التطبيق المناسبة",
    prompt:
      "بتصمم أداة تطوير (`IDE`) بتشغل إضافات (`Plugins`) كاتبينها مبرمجين من بره. عايز لو إضافة منهم فيها خطأ فادح وقعت، المحرر نفسه وباقي ملفاتك ما تقفلش. تختار إيه؟",
    options: [
      "`Single-process` بكل الإضافات في خيط واحد",
      "تشغيل الإضافات في `Processes` معزولة (`Multi-process`) والتواصل عبر `IPC`",
      "إلغاء الـ `Address Space`",
      "تشغيل الإضافات جوا `Kernel Mode`",
    ],
    correctIndex: 1,
    explanation:
      "نموذج `Multi-process` بيعزل كل إضافة في `Address Space` مستقل؛ لو وقعت ما توقعش باقي البرنامج وتقدر تتواصل عبر `IPC`.",
  },
  {
    id: "drill-4",
    moduleId: "module-4",
    title: "تمييز الممتلكات الخاصة والمشتركة للـ `Thread`",
    prompt:
      "اتنين `Threads` شغالين جوا نفس الـ `Process`. لو `Thread 1` عدّل عنصر جوا `Array` محجوزة في الـ `Heap`، هل `Thread 2` هيشوف التعديل؟ وماذا عن متغير محلي جوا دالة `Thread 1`؟",
    options: [
      "`Thread 2` هيشوف تعديل الـ `Heap`، لكنه مش هيشوف المتغير المحلي لأنه جوا `Stack` الخاص بـ `Thread 1`",
      "`Thread 2` مش هيشوف ولا حاجة لأن كل `Thread` معزول في `Address Space` لوحده",
      "`Thread 2` هيشوف المتغير المحلي فقط ومش هيشوف الـ `Heap`",
      "الاتنين ليهم نفس الـ `Stack` ونفس الـ `Program Counter`",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Heap` مشترك بين كل خيوط نفس العملية، بينما كل خيط بيمتلك `Stack` و `Registers` و `Program Counter` مستقلين.",
  },
  {
    id: "drill-5",
    moduleId: "module-5",
    title: "تحليل `Time Quantum` في `Round Robin`",
    prompt:
      "عندك 3 خيوط جاهزة على نواة واحدة، كل خيط محتاج `4ms` عشان يخلص، والـ `Time Quantum = 2ms` (وبدون حساب وقت تبديل). إيه الترتيب اللي هيشتغلوا بيه لحد ما التلاتة يخلصوا؟",
    options: [
      "`T1` يخلص الـ `4ms` كلها الأول ثم `T2` ثم `T3`",
      "`T1(2ms) -> T2(2ms) -> T3(2ms) -> T1(2ms) -> T2(2ms) -> T3(2ms)`",
      "`T3` فقط يشتغل والباقي يقع",
      "التلاتة يخلصوا في `2ms` إجمالي",
    ],
    correctIndex: 1,
    explanation:
      "في `Round Robin` بـ `Quantum = 2ms`، كل خيط ياخد `2ms` في اللفة الأولى ويتبقى له `2ms`، وبعدين ياخد الـ `2ms` المتبقية في اللفة التانية.",
  },
  {
    id: "drill-6",
    moduleId: "module-6",
    title: "تحقيق `Concurrency` vs `Parallelism`",
    prompt:
      "سيرفر عليه معالج `Dual-Core` (نواتين) ومفتوح عليه 6 خيوط جاهزة (`Ready`). في أي لحظة واحدة، أقصى عدد خيوط بتتنفذ `Parallel` فعلياً هو كام؟",
    options: [
      "6 خيوط في نفس النانوثانية",
      "2 خيوط فقط في نفس اللحظة (واحد على كل نواة)، والـ 6 بيتقدموا `Concurrent` بالتناوب",
      "خيط واحد فقط لأن `SMP` بيقفل النواة التانية",
      "12 خيط أوتوماتيك",
    ],
    correctIndex: 1,
    explanation:
      "عدد الخيوط المنفذة بالتوازي اللحظي (`Parallel`) ما يقدرش يتجاوز عدد أنوية التنفيذ المتاحة (2)، والباقي يتناوب via `Time Sharing`.",
  },
  {
    id: "drill-7",
    moduleId: "module-7",
    title: "تحديد مصير العناوين في `Virtual Memory`",
    prompt:
      "برنامج حاول يقرأ عنوان في `Page #4` بتاعته، لكن جدول الصفحات (`Page Table`) بيقول إن `Present = 0` وموجودة في الـ `Swap` على الـ `SSD`. إيه اللي هيحصل؟",
    options: [
      "هيحصل `Page Fault`، والـ `OS` هيحمل `Page #4` لـ `Frame` فاضي في الـ `RAM` ويحدث الجدول ويكمل البرنامج",
      "الـ `CPU` هيقرأ البيانات من الـ `SSD` مباشرة من غير ما ينقلها للـ `RAM`",
      "الهارد ديسك هيتفرمت",
      "هيتنقل الـ `Page` لـ `Cache` الكيبورد",
    ],
    correctIndex: 0,
    explanation:
      "غياب الصفحة الشرعية من الـ `RAM` يطلق `Page Fault` يعالجه الـ `OS` بجلب الصفحة للـ `RAM` وتحديث الـ `Page Table`.",
  },
  {
    id: "drill-8",
    moduleId: "module-8",
    title: "ليه القرص والـ `Driver` بيحتاجوا `Interrupt`؟",
    prompt:
      "تخيل مبرمج كتب نظام تشغيل تجريبي وبدل الـ `Interrupts` خلى الـ `CPU` يلف في `while (!disk.isReady()) {}` عشان ينتظر الـ `SSD`. إيه النتيجة السلبية المباشرة؟",
    options: [
      "هدر وقت المعالج بالكامل في انتظار فارغ (`Busy Waiting`) وتعطيل باقي التطبيقات أثناء كل عملية `I/O`",
      "الملفات هتتحفظ في الـ `Stack`",
      "القراءة هتبقى أسرع 100 مرة",
      "هيحصل `SMP` تلقائياً",
    ],
    correctIndex: 0,
    explanation:
      "الـ `Busy Waiting` / `Polling` بيحرق دورات الـ `CPU` على الفاضي؛ استخدام `Waiting + Interrupt` بيحرر المعالج لشغل مفيد لحد ما القرص يخلص.",
  },
  {
    id: "drill-9",
    moduleId: "module-9",
    title: "تصنيف `System Call` vs `Interrupt`",
    prompt:
      "وأنت فاتح الآلة الحاسبة وبتدوس على زرار رقم 5 في الكيبورد، الكيبورد بيبعت إشارة كهربائية للمعالج. الإشارة دي اسمها إيه؟ وهل كانت بسبب سطر كود في الآلة الحاسبة؟",
    options: [
      "`System Call` لأن الآلة الحاسبة طلبت الزرار في السطر ده",
      "`Hardware Interrupt` غير متزامن جاي من عتاد خارجي مستقل عن السطر الجاري تنفيذه",
      "`Page Fault` في الـ `Heap`",
      "`Deadlock` بين الكيبورد والشاشة",
    ],
    correctIndex: 1,
    explanation:
      "ضغطة الكيبورد حدث خارجي غير متزامن فبيوصل كـ `Hardware Interrupt`، عكس الـ `System Call` اللي بيطلبه البرنامج نفسه بشكل متزامن.",
  },
  {
    id: "drill-10",
    moduleId: "module-10",
    title: "تشخيص ومنع `Deadlock` في الكود",
    prompt:
      "في برنامج بنكي: دالة التحويل `transfer(from, to)` بتقفل حساب `from` الأول وبعدين حساب `to`. لو خيط 1 عمل `transfer(A, B)` وخيط 2 عمل `transfer(B, A)` في نفس اللحظة، إيه المشكلة المتوقعة وإزاي تمنعها؟",
    options: [
      "هيحصل `Page Fault`، والحل نزود `RAM`",
      "ممكن يحصل `Deadlock` (`Circular Wait`)، والحل نعمل `Lock Ordering` بقفل الحساب صاحب الـ `ID` الأصغر الأول دايماً",
      "مفيش مشكلة لأن `Mutex` بيمنع `Deadlock` لوحده",
      "الحل نحولهم لـ `User-Level Threads`",
    ],
    correctIndex: 1,
    explanation:
      "استخدام الأقفال بترتيب متعاكس (`A->B` و `B->A`) ممكن يسبب `Deadlock`؛ توحيد ترتيب الأقفال حسب رقم الحساب يكسر `Circular Wait` تماماً.",
  },
];
