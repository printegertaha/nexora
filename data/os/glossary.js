export const GLOSSARY_CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "fundamentals", label: "أساسيات النظام" },
  { id: "processes", label: "العمليات والخيوط" },
  { id: "scheduling", label: "الجدولة والمعالجات" },
  { id: "memory", label: "إدارة الذاكرة" },
  { id: "io", label: "التخزين والـ I/O" },
  { id: "sync", label: "التزامن والجمود" },
];

export const OS_GLOSSARY = [
  {
    id: "operating-system",
    term: "Operating System",
    category: "fundamentals",
    definition:
      "البرنامج الأساسي اللي بيدير كل موارد الكمبيوتر (`CPU`، `RAM`، التخزين، الأجهزة) وبيوفر بيئة منظمة وآمنة لتشغيل التطبيقات.",
    example: "زي إدارة الفندق اللي بتنظم الغرف والموارد للضيوف (`Applications`) من غير ما كل ضيف يتعامل مع المرافق بنفسه.",
    related: ["Kernel", "Hardware", "System Call"],
  },
  {
    id: "kernel",
    term: "Kernel",
    category: "fundamentals",
    definition:
      "القلب الأساسي لنظام التشغيل اللي بيفضل شغال طول الوقت بصلاحيات كاملة لإدارة المعالج والذاكرة والعتاد.",
    example: "غرفة التحكم الرئيسية في المصنع؛ باقي التطبيقات بتطلب منها الخدمات وممنوع تدخلها مباشرة.",
    related: ["Kernel Space", "User Space", "Operating System"],
  },
  {
    id: "hardware",
    term: "Hardware",
    category: "fundamentals",
    definition:
      "المكونات المادية الملموسة في الكمبيوتر زي المعالج، الرامات، القرص الصلب، كارت الشاشة، والكيبورد.",
    example: "المبنى والأجهزة في المستشفى، بينما نظام التشغيل هو الفريق الإداري اللي بيشغلها.",
    related: ["Operating System", "Device Driver", "CPU Core"],
  },
  {
    id: "user-space",
    term: "User Space",
    category: "fundamentals",
    definition:
      "مساحة الذاكرة والتنفيذ المخصصة للتطبيقات العادية بصلاحيات مقيدة لحماية النظام من الأعطال والتجاوزات.",
    example: "صالة العملاء في البنك: مسموح فيها بالتعامل العادي، بس مش مسموح فتح الخزنة.",
    related: ["Kernel Space", "User Mode", "Process Isolation"],
  },
  {
    id: "kernel-space",
    term: "Kernel Space",
    category: "fundamentals",
    definition:
      "مساحة الذاكرة المحمية اللي بتشتغل فيها النواة وبرامج التعريف الأساسية بصلاحيات كاملة على العتاد.",
    example: "الخزنة وغرفة التحكم في البنك اللي ما بيدخلهاش غير موظفي النواة المعتمدين.",
    related: ["Kernel", "User Space", "Kernel Mode"],
  },
  {
    id: "user-view",
    term: "User View",
    category: "fundamentals",
    definition:
      "النظر لنظام التشغيل من زاوية المستخدم اللي يهمه سهولة الاستخدام، سرعة الاستجابة، وتجربة الواجهة.",
    example: "رؤية السائق للعربية: النعومة وسرعة الاستجابة والتكييف.",
    related: ["System View", "Operating System"],
  },
  {
    id: "system-view",
    term: "System View",
    category: "fundamentals",
    definition:
      "النظر لنظام التشغيل من زاوية الموارد وتنظيم التنفيذ: إزاي النظام بيخصص العتاد ويراقب البرامج بكفاءة.",
    example: "رؤية مهندس الميكانيكا للموتور: توزيع الطاقة ومنع السخونة والهدر.",
    related: ["User View", "Resource Allocator", "Control Program"],
  },
  {
    id: "resource-allocator",
    term: "Resource Allocator",
    category: "fundamentals",
    definition:
      "دور نظام التشغيل في توزيع الموارد المحدودة (`CPU`، `RAM`، `I/O`) بين التطبيقات بعدالة وكفاءة.",
    example: "منظم الملاعب اللي بيوزع مواعيد الماتشات على الملاعب المتاحة.",
    related: ["Control Program", "System View", "Scheduler"],
  },
  {
    id: "control-program",
    term: "Control Program",
    category: "fundamentals",
    definition:
      "دور نظام التشغيل في مراقبة تنفيذ البرامج ومنع الأخطاء والتدخلات غير القانونية في الذاكرة أو الأجهزة.",
    example: "حكم المباراة اللي بيوقف أي مخالفة فنية فوراً.",
    related: ["Resource Allocator", "Process Isolation", "Kernel Mode"],
  },
  {
    id: "shell",
    term: "Shell",
    category: "fundamentals",
    definition:
      "الواجهة (النصية أو الرسومية) اللي بتستقبل أوامر المستخدم وتطلب من نظام التشغيل تنفيذها.",
    example: "أداة `bash` أو `PowerShell` لما تكتب فيها أمر فتح برنامج أو استعراض ملفات.",
    related: ["Operating System", "System Call"],
  },
  {
    id: "program",
    term: "Program",
    category: "processes",
    definition:
      "ملف ساكن متخزن على وحدة التخزين (`SSD/HDD`) بيحتوي على التعليمات والبيانات قبل تشغيله.",
    example: "وصفة أكل مكتوبة في كتاب على الرف قبل ما تبدأ تطبخها.",
    related: ["Process", "Loader", "SSD"],
  },
  {
    id: "process",
    term: "Process",
    category: "processes",
    definition:
      "نسخة حية وشغالة من البرنامج جوا الـ `RAM` ليها مساحة عناوين مستقلة وسجل `PCB` وموارد مخصصة.",
    example: "لما تفتح المتصفح `Chrome` أو نسختين من محرر النصوص، كل واحدة ليها `Process` شغالة.",
    related: ["Program", "PCB", "Thread", "Address Space"],
  },
  {
    id: "pid",
    term: "PID",
    category: "processes",
    definition:
      "اختصار `Process ID` — رقم تعريفي فريد بيديه نظام التشغيل لكل `Process` شغالة عشان يميزها ويديرها.",
    example: "رقم البطاقة الشخصية أو رقم الملف الطبي لكل عملية جوا قائمة `Task Manager`.",
    related: ["Process", "PCB"],
  },
  {
    id: "pcb",
    term: "PCB",
    category: "processes",
    definition:
      "اختصار `Process Control Block` — سجل بيانات في الـ `Kernel` بيحفظ كل معلومات العملية: حالتها، الـ `PID`، `Program Counter`، قيم الـ `Registers`، ومعلومات الذاكرة.",
    example: "ملف المتابعة الطبي اللي بيكتبه الدكتور عشان يكمل علاج المريض من نفس النقطة بعدين.",
    related: ["Process", "Context Switch", "Program Counter"],
  },
  {
    id: "program-counter",
    term: "Program Counter",
    category: "processes",
    definition:
      "مؤشر جوا المعالج (وبيتحفظ في الـ `PCB` أو `TCB`) بيحدد عنوان التعليمة الجاية اللي عليها الدور في التنفيذ.",
    example: "فاصل الصفحة (`Bookmark`) اللي بيحدد وقفت فين في الكتاب.",
    related: ["PCB", "Context Switch", "CPU Registers"],
  },
  {
    id: "process-state",
    term: "Process State",
    category: "processes",
    definition:
      "الوضع الحالي للعملية أو الخيط في دورة حياته: `New`، `Ready`، `Running`، `Waiting`، أو `Terminated`.",
    example: "حالة العميل في المحل: داخل، واقف في الطابور، بيتحاسب، مستني مكالمة، أو خلص.",
    related: ["Ready Queue", "Waiting", "Running"],
  },
  {
    id: "ready-state",
    term: "Ready",
    category: "processes",
    definition:
      "حالة الخيط أو العملية لما تكون جاهزة تماماً للتنفيذ ومش ناقصها غير إن الـ `Scheduler` يفضيلها نواة معالج.",
    example: "لاعب جاهز لابس لبسه وقاعد على دكة الاحتياط مستني إشارة المدرب ينزل الملعب.",
    related: ["Ready Queue", "Running", "Scheduler"],
  },
  {
    id: "running-state",
    term: "Running",
    category: "processes",
    definition:
      "الحالة اللي بتتنفذ فيها تعليمات الخيط حالياً على نواة من أنوية الـ `CPU`.",
    example: "العميل اللي واقف قدام الكاشير بيتحاسب فعلياً في اللحظة دي.",
    related: ["CPU Core", "Ready", "Waiting"],
  },
  {
    id: "waiting-state",
    term: "Waiting",
    category: "processes",
    definition:
      "حالة الخيط (تسمى أيضاً `Blocked`) لما يقف مؤقتاً في انتظار حدث خارجي زي قراءة ملف `I/O` أو تحرير `Mutex`.",
    example: "راكب واقف على جنب مستني شنطته تطلع من السير عشان يكمل طريقه.",
    related: ["I/O", "Interrupt", "Mutex"],
  },
  {
    id: "terminated-state",
    term: "Terminated",
    category: "processes",
    definition:
      "الحالة النهائية للعملية بعد ما تخلص شغلها أو تتقفل، وفيها نظام التشغيل بيسترد الذاكرة والموارد.",
    example: "إغلاق التطبيق وتحرير مساحته من الـ `RAM`.",
    related: ["Process", "PCB"],
  },
  {
    id: "thread",
    term: "Thread",
    category: "processes",
    definition:
      "أصغر وحدة تنفيذ بيجدولها الـ `OS` جوا الـ `Process`؛ بيتشارك الكود والـ `Heap` مع خيوط نفس العملية وليه `Stack` و `Registers` خاصين بيه.",
    example: "شيف جوا مطبخ مشترك: بيستخدم نفس الثلاجة مع زملائه بس معاه وصفته وأدواته الخاصة.",
    related: ["Process", "Multi Threading", "TCB", "Stack"],
  },
  {
    id: "tcb",
    term: "TCB",
    category: "processes",
    definition:
      "اختصار `Thread Control Block` — سجل مصغر لكل `Thread` بيحفظ حالته و الـ `Program Counter` و الـ `Registers` ومؤشر الـ `Stack` بتاعه.",
    example: "بطاقة مهمة لكل شيف في المطبخ عشان لو قام ورجع يعرف وصل لأي خطوة.",
    related: ["Thread", "PCB", "Context Switch"],
  },
  {
    id: "single-process",
    term: "Single-process",
    category: "processes",
    definition:
      "تطبيق بيشتغل كله جوا `Process` واحدة فقط (وممكن عادي يكون جواها خيط واحد أو عدة `Threads`).",
    example: "محرر نصوص بسيط بيشتغل في عملية واحدة من غير تقسيم التابات لعمليات مستقلة.",
    related: ["Multi-process", "Multi Threading"],
  },
  {
    id: "multi-process",
    term: "Multi-process",
    category: "processes",
    definition:
      "بنية تطبيق بتتقسم فيها الأجزاء لعدة `Processes` مستقلة لتعزيز العزل والأمان، زي فتح كل تاب في عملية منفصلة.",
    example: "متصفح `Chrome` اللي بيفصل التابات عشان لو تاب وقع التاني ما يقعش معاه.",
    related: ["Process Isolation", "IPC", "Single-process"],
  },
  {
    id: "multi-threading",
    term: "Multi Threading",
    category: "processes",
    definition:
      "وجود وتشغيل عدة `Threads` جوا نفس الـ `Process` لتحقيق استجابة عالية ومشاركة سريعة للذاكرة.",
    example: "مشغل موسيقى فيه خيط يعرض الواجهة وخيط يفك ضغط الصوت وخيط ينزل الأغاني.",
    related: ["Thread", "Multithreaded", "Concurrency"],
  },
  {
    id: "user-level-threads",
    term: "User-Level Threads",
    category: "processes",
    definition:
      "خيوط بتديرها مكتبة برمجية في `User Space` من غير معرفة الـ `Kernel`؛ سريعة في التبديل بس أي `Blocking I/O` فيها بيوقف الكل.",
    example: "موظفين بينظموا شغلهم داخلياً قدام مدير مش شايفهم غير موظف واحد.",
    related: ["Kernel-Level Threads", "Thread"],
  },
  {
    id: "kernel-level-threads",
    term: "Kernel-Level Threads",
    category: "processes",
    definition:
      "خيوط بيعرفها الـ `Kernel` ويجدولها مباشرة على أنوية الـ `CPU`، فبتستفيد من الـ `Multi-core` ومش بتوقف الكل عند `I/O`.",
    example: "نظام `Windows` و `Linux` الحديث اللي بيجدول كل خيط على الأنوية بحرية.",
    related: ["User-Level Threads", "Scheduler", "SMP"],
  },
  {
    id: "process-isolation",
    term: "Process Isolation",
    category: "processes",
    definition:
      "فصل كل `Process` عن غيرها بحيث ما تقدرش تقرأ أو تعدل ذاكرة عملية تانية إلا عبر قنوات رسمية.",
    example: "شقق معزولة بجدران في عمارة واحدة؛ كل ساكن محمي في شقته.",
    related: ["Address Space", "Multi-process", "IPC"],
  },
  {
    id: "ipc",
    term: "IPC",
    category: "processes",
    definition:
      "اختصار `Inter-Process Communication` — مجموعة الآليات (زي `Pipes`، `Sockets`، `Message Queues`، `Shared Memory`) اللي بتتبادل بيها العمليات المعزولة البيانات.",
    example: "تمرير مخرجات أمر `cat` لمدخلات `grep` في التيرمينال عبر الـ `Pipe`.",
    related: ["Process Isolation", "Shared Memory", "Message Passing"],
  },
  {
    id: "message-passing",
    term: "Message Passing",
    category: "processes",
    definition:
      "أسلوب `IPC` بتبعت فيه عملية رسائل لعملية تانية عبر نظام التشغيل (`send/receive`) بدون مشاركة ذاكرة مباشرة.",
    example: "مكتبين بيتبادلوا جوابات رسمية عن طريق ساعي البريد (`Kernel`).",
    related: ["IPC", "Shared Memory"],
  },
  {
    id: "shared-memory",
    term: "Shared Memory",
    category: "processes",
    definition:
      "أسلوب `IPC` سريع بيسمح فيه الـ `OS` لعمليتين يشوفوا نفس منطقة الذاكرة الحقيقية لتبادل البيانات مباشرة.",
    example: "شباك مشترك بين مكتبين على نفس السبورة، مع استخدام أقفال لتنظيم الكتابة.",
    related: ["IPC", "Message Passing", "Mutex"],
  },
  {
    id: "scheduler",
    term: "Scheduler",
    category: "scheduling",
    definition:
      "المكون في النواة اللي بيختار أنهي `Thread` جاهز من الـ `Ready Queue` هيدخل يتنفذ على نواة الـ `CPU` دلوقتي.",
    example: "مراقب الحركة الجوية اللي بيحدد أنهي طيارة تطلع على المدرج دلوقتي.",
    related: ["Ready Queue", "CPU Scheduling", "Context Switch"],
  },
  {
    id: "ready-queue",
    term: "Ready Queue",
    category: "scheduling",
    definition:
      "طابور البيانات اللي بتقف فيه كل الخيوط أو العمليات اللي في حالة `Ready` ومستنية دورها على المعالج.",
    example: "طابور الانتظار قدام شبابيك الخدمة قبل ما تنادي عليك.",
    related: ["Ready", "Scheduler", "Round Robin"],
  },
  {
    id: "context-switch",
    term: "Context Switch",
    category: "scheduling",
    definition:
      "عملية إيقاف خيط/عملية شغالة وحفظ حالتها في سجلها (`PCB/TCB`) وتحميل حالة الخيط التالي على المعالج.",
    example: "تبديل الطبيب لملف المريض الأول بملف المريض التاني قبل ما يكمل كشف.",
    related: ["PCB", "Time Sharing", "Overhead"],
  },
  {
    id: "time-sharing",
    term: "Time Sharing",
    category: "scheduling",
    definition:
      "تقنية تقسيم وقت المعالج إلى شرائح زمنية متناوبة بين المهام بحيث كل التطبيقات والمستخدمين ياخدوا استجابة فورية.",
    example: "أستاذ الشطرنج اللي بيلعب نقلة على كل ترابيزة بالتناوب السريع.",
    related: ["Multi Tasking", "Time Quantum", "Preemptive Scheduling"],
  },
  {
    id: "time-quantum",
    term: "Time Quantum",
    category: "scheduling",
    definition:
      "أقصى مدة زمنية (بالمللي ثانية) مسموح للـ `Thread` يفضل فيها شغال على المعالج قبل ما الـ `Scheduler` يبدله.",
    example: "ساعة رملية لمدة دقيقتين لكل متحدث في الندوة.",
    related: ["Time Sharing", "Preemptive Scheduling", "Round Robin"],
  },
  {
    id: "multi-tasking",
    term: "Multi Tasking",
    category: "scheduling",
    definition:
      "قدرة نظام التشغيل على تشغيل وإدارة عدة مهام بالتناوب السريع (`Time Sharing`) فتتقدم كلها مع بعض في نفس الفترة.",
    example: "تشغيل متصفح ومشغل أغاني ومحرر كود مع بعض حتى لو المعالج بنواة واحدة.",
    related: ["Time Sharing", "Multi Processing", "Concurrency"],
  },
  {
    id: "multiprogramming",
    term: "Multiprogramming",
    category: "scheduling",
    definition:
      "تحميل عدة برامج في الـ `RAM` في نفس الوقت عشان لو برنامج وقف ينتظر `I/O`، المعالج يشغل برنامج تاني وما يفضلش عاطل.",
    example: "طباخ حط حلة على النار ولحد ما تغلي بدأ يقطع السلطة بدل ما يقف يتفرج.",
    related: ["Multi Tasking", "Waiting", "CPU Utilization"],
  },
  {
    id: "preemptive-scheduling",
    term: "Preemptive Scheduling",
    category: "scheduling",
    definition:
      "سياسة جدولة بتدي نظام التشغيل الحق في سحب المعالج إجبارياً من خيط شغال لما يخلص وقته أو يجي خيط بأولوية أعلى.",
    example: "سحب المايك من متحدث رغا بعد انتهاء وقته عشان غيره يتكلم.",
    related: ["Time Quantum", "Timer Interrupt", "Scheduler"],
  },
  {
    id: "round-robin",
    term: "Round Robin",
    category: "scheduling",
    definition:
      "خوارزمية جدولة عادلة بتدي كل خيط في الـ `Ready Queue` شريحة `Time Quantum` متساوية بالترتيب الدائري.",
    example: "لعبة كروت كل لاعب بياخد فيها لفة واحدة متساوية بالترتيب.",
    related: ["Time Quantum", "Ready Queue", "Preemptive Scheduling"],
  },
  {
    id: "cpu-core",
    term: "CPU Core",
    category: "scheduling",
    definition:
      "وحدة المعالجة الفيزيائية المستقلة جوا شريحة الـ `CPU`؛ كل نواة تقدر تنفذ `Thread` واحد في اللحظة.",
    example: "موظف مستقل جوا مكتب البريد؛ لو فيه 4 موظفين يبقى يخدموا 4 عملاء في نفس اللحظة.",
    related: ["Multi-core", "Single Core", "Multi Processing", "Logical Processor"],
  },
  {
    id: "logical-processor",
    term: "Logical Processor",
    category: "scheduling",
    definition:
      "وحدة تنفيذ منطقية بيعرضها المعالج لنظام التشغيل؛ وممكن أكتر من وحدة منطقية تشترك في نفس الـ `CPU Core` الفيزيائية عبر تقنية `SMT`.",
    example: "لو معالجك فيه 4 أنوية فيزيائية مع `SMT`، نظام التشغيل بيشوفهم 8 معالجات منطقية في `Task Manager`.",
    related: ["CPU Core", "SMT", "Hyper-Threading"],
  },
  {
    id: "smt",
    term: "SMT",
    category: "scheduling",
    definition:
      "اختصار `Simultaneous Multithreading` — تقنية هاردوير بتسمح للنواة المادية الواحدة تستقبل خيطين تنفيذ لاستغلال لحظات الفراغ الدقيقة داخل وحدات النواة.",
    example: "شيف واحد عنده حلتين على النار: وقت ما حلة بتسخن، إيده بتقلب في التانية بدل ما يقف فاضي.",
    related: ["Logical Processor", "Hyper-Threading", "CPU Core"],
  },
  {
    id: "hyper-threading",
    term: "Hyper-Threading",
    category: "scheduling",
    definition:
      "الاسم التجاري من شركة Intel لتطبيق تقنية `SMT` اللي بتخلي كل نواة فيزيائية تظهر كـ 2 `Logical Processors`.",
    example: "معالج Intel بـ 4 أنوية و `Hyper-Threading` بيظهر للنظام كـ 8 مسارات منطقية.",
    related: ["SMT", "Logical Processor"],
  },
  {
    id: "multi-processing",
    term: "Multi Processing",
    category: "scheduling",
    definition:
      "تشغيل النظام على أكتر من وحدة معالجة أو نواة (`Multi-core` / `Multi-CPU`) لتنفيذ عدة تعليمات بالتوازي الحقيقي.",
    example: "4 طباخين شغالين في نفس الثانية على 4 طلبات مختلفة.",
    related: ["SMP", "AMP", "Parallelism", "CPU Core"],
  },
  {
    id: "smp",
    term: "SMP",
    category: "scheduling",
    definition:
      "اختصار `Symmetric Multiprocessing` — نموذج تتساوى فيه كل أنوية المعالج في الصلاحيات وتقدر تشغل نظام التشغيل وتشارك الذاكرة بالتكافؤ.",
    example: "أغلب أجهزة اللابتوب والديسكتوب الحديثة اللي كل أنويتها بتشارك في تنفيذ المهام والنظام.",
    related: ["AMP", "Multi Processing", "Load Balancing"],
  },
  {
    id: "amp",
    term: "AMP",
    category: "scheduling",
    definition:
      "اختصار `Asymmetric Multiprocessing` — نموذج معماري كلاسيكي بتكون فيه الأنوية غير متساوية الأدوار (مثلاً نواة `Master` تدير النظام ونويات `Workers` تنفذ المهام).",
    example: "شيف رئيسي واحد بيستلم كل الطلبات ويوزع مهام فرعية على المساعدين.",
    related: ["SMP", "Multi Processing"],
  },
  {
    id: "concurrency",
    term: "Concurrency",
    category: "scheduling",
    definition:
      "قدرة النظام على التعامل مع عدة مهام والتقدم فيها خلال نفس الفترة الزمنية (بالـ `Time Sharing` على نواة واحدة أو على عدة أنوية).",
    example: "باريستا واحد بيعمل قهوة على مكنة ولحد ما تنزل بيجهز ساندويتش لعميل تاني.",
    related: ["Parallelism", "Multi Tasking", "Time Sharing"],
  },
  {
    id: "parallelism",
    term: "Parallelism",
    category: "scheduling",
    definition:
      "تنفيذ مهمتين أو أكتر فعلياً في نفس اللحظة بالظبط باستخدام عدة أنوية أو معالجات (`Multi-core`).",
    example: "اتنين باريستا واقفين على مكنتين بيعملوا قهوة في نفس الثانية.",
    related: ["Concurrency", "Multi Processing", "CPU Core"],
  },
  {
    id: "ram",
    term: "RAM",
    category: "memory",
    definition:
      "ذاكرة الوصول العشوائي الرئيسية السريعة والمتطايرة (`Volatile`) اللي بتتحمل فيها البرامج المفتوحة وبياناتها أثناء التشغيل.",
    example: "سطح المكتب اللي بتحط عليه الكتب اللي بتذاكر فيها دلوقتي.",
    related: ["Virtual Memory", "Paging", "Storage"],
  },
  {
    id: "address-space",
    term: "Address Space",
    category: "memory",
    definition:
      "نطاق عناوين الذاكرة المخصص لعملية معينة وبيضم مناطق `Code` و `Data` و `Heap` و `Stack`.",
    example: "أرقام الأوض جوا شقة مستقلة؛ كل عملية عندها عالمها المعزول.",
    related: ["Process Isolation", "Stack", "Heap", "Virtual Memory"],
  },
  {
    id: "stack",
    term: "Stack",
    category: "memory",
    definition:
      "منطقة ذاكرة سريعة ومنظمة بنظام `LIFO` خاصة بكل `Thread` لتخزين استدعاءات الدوال (`Stack Frames`) والمتغيرات المحلية.",
    example: "كومة أطباق بتحط فوقها وتشيل من فوقها أول بأول.",
    related: ["Heap", "Thread", "Address Space"],
  },
  {
    id: "heap",
    term: "Heap",
    category: "memory",
    definition:
      "منطقة ذاكرة مرنة في الـ `Address Space` لتخصيص البيانات ديناميكياً أثناء التشغيل (`malloc` / `new` / كائنات) وبتشاركها خيوط نفس العملية.",
    example: "مخزن مفتوح بتحجز فيه مساحات مختلفة وقت ما تحتاج وتفضيها لما تخلص.",
    related: ["Stack", "Address Space", "Memory Allocation"],
  },
  {
    id: "virtual-memory",
    term: "Virtual Memory",
    category: "memory",
    definition:
      "تجريد من نظام التشغيل والعتاد بيوهم كل عملية إن عندها ذاكرة متصلة كبيرة ومعزولة، مع الاستعانة بالقرص للبيانات غير النشطة.",
    example: "فهرس ذكي بيخلي 10 برامج كل واحد شايف مساحة واسعة ومنظمة رغم محدودية الـ `RAM`.",
    related: ["Paging", "Page Fault", "MMU", "RAM"],
  },
  {
    id: "paging",
    term: "Paging",
    category: "memory",
    definition:
      "أسلوب إدارة ذاكرة بيقسم الذاكرة الافتراضية لـ `Pages` والـ `RAM` الحقيقية لـ `Frames` بنفس الحجم، بحيث تتوزع العملية في أي مكان فاضي من غير تقطيع.",
    example: "تقسيم كتاب لصفحات متساوية وحفظ كل صفحة في درج فاضي متسجل في جدول الفهرس.",
    related: ["Page", "Page Table", "Page Fault", "Virtual Memory"],
  },
  {
    id: "page",
    term: "Page",
    category: "memory",
    definition:
      "كتلة ثابتة الحجم (عادة `4 KB`) من مساحة العناوين الافتراضية للعملية في نظام الـ `Paging`.",
    example: "ورقة واحدة من صفحات الكتاب المرقمة افتراضياً.",
    related: ["Paging", "Page Fault", "Page Table"],
  },
  {
    id: "page-table",
    term: "Page Table",
    category: "memory",
    definition:
      "جدول خاص بكل عملية بيخزنه الـ `OS` عشان يترجم رقم كل `Virtual Page` إلى رقم الـ `Physical Frame` في الـ `RAM`.",
    example: "دليل ترجمة بيقولك صفحة 3 موجودة في درج رقم 19 في الرام.",
    related: ["Paging", "MMU", "Page Fault"],
  },
  {
    id: "page-fault",
    term: "Page Fault",
    category: "memory",
    definition:
      "إشعار بيرفعه الـ `MMU` لما العملية تطلب `Page` شرعية مش موجودة حالياً في الـ `RAM`، فيقوم الـ `OS` بتحميلها من القرص.",
    example: "تطلب صفحة من الكتاب فيقولك أمين المكتبة لحظة هجيبها من المخزن واحطها على المكتب.",
    related: ["Paging", "Virtual Memory", "Swapping"],
  },
  {
    id: "mmu",
    term: "MMU",
    category: "memory",
    definition:
      "اختصار `Memory Management Unit` — وحدة هاردوير في المعالج بتترجم العناوين الافتراضية إلى عناوين فيزيائية في الـ `RAM` وتفحص الصلاحيات.",
    example: "المترجم الفوري اللي بيحول عنوان الشقة الافتراضي للموقع الحقيقي على الخريطة.",
    related: ["Virtual Memory", "Page Table", "Process Isolation"],
  },
  {
    id: "io",
    term: "I/O",
    category: "io",
    definition:
      "اختصار `Input/Output` — كل عمليات تبادل البيانات بين الكمبيوتر والأجهزة الطرفية أو التخزين أو الشبكة.",
    example: "قراءة ملف من الـ `SSD`، استلام ضغطة كيبورد، أو إرسال بيانات على كارت الواي فاي.",
    related: ["Device Driver", "Interrupt", "Buffering"],
  },
  {
    id: "device-driver",
    term: "Device Driver",
    category: "io",
    definition:
      "برنامج متخصص بيترجم أوامر نظام التشغيل العامة إلى تعليمات يفهمها جهاز هاردوير معين (زي طابعة أو كارت شاشة).",
    example: "محول الفيشة اللي بيسمح لأي جهاز يشتغل على مقبس الكهربا الموحد.",
    related: ["I/O", "Hardware", "Kernel"],
  },
  {
    id: "file-system",
    term: "File System",
    category: "io",
    definition:
      "النظام جوا الـ `OS` اللي بينظم البلوكات الخام على القرص في صورة ملفات ومجلدات ليها أسماء وصلاحيات ومواقع تخزين.",
    example: "أنظمة `NTFS` و `ext4` و `APFS`.",
    related: ["SSD", "HDD", "I/O"],
  },
  {
    id: "ssd",
    term: "SSD",
    category: "io",
    definition:
      "اختصار `Solid State Drive` — وحدة تخزين دائمة إلكترونية بشرائح فلاش من غير أجزاء متحركة، أسرع بكتير من الـ `HDD`.",
    example: "القرص اللي بيتخزن عليه النظام والملفات عشان تفتح في ثواني وتفضل محفوظة بعد قفل الجهاز.",
    related: ["HDD", "File System", "RAM"],
  },
  {
    id: "hdd",
    term: "HDD",
    category: "io",
    definition:
      "اختصار `Hard Disk Drive` — قرص تخزين دائم ميكانيكي بيعتمد على أسطوانات مغناطيسية دوارة ورأس قراءة متحرك.",
    example: "قرص أرخص للمساحات الضخمة لكن زمن وصوله أبطأ بسبب الحركة الميكانيكية.",
    related: ["SSD", "File System", "I/O"],
  },
  {
    id: "interrupt",
    term: "Interrupt",
    category: "io",
    definition:
      "إشارة من الهاردوير (أو مؤقت النظام) بتنبه المعالج فوراً لحدث خارجي عشان يوقف مؤقتاً ويعالج الحدث بدل ما يضيع وقته في الانتظار.",
    example: "رنة جرس الفرن اللي تنبهك إن الأكل استوى بدل ما تقف تبص عليه كل ثانية.",
    related: ["System Call", "I/O", "Waiting"],
  },
  {
    id: "buffering",
    term: "Buffering",
    category: "io",
    definition:
      "تخزين البيانات مؤقتاً في منطقة في الـ `RAM` أثناء نقلها بين جهاز بطيء وجهاز سريع لتنعيم الفروق وتقليل التقطيع.",
    example: "تحميل الثواني الجاية من الفيديو في الرام عشان ما يقطعش مع تذبذب السرعة.",
    related: ["I/O", "RAM", "Interrupt"],
  },
  {
    id: "system-call",
    term: "System Call",
    category: "fundamentals",
    definition:
      "الطلب البرمجي الرسمي اللي بيبعته تطبيق في `User Space` إلى الـ `Kernel` عشان ينفذ خدمة محمية زي فتح ملف أو إنشاء عملية.",
    example: "استدعاء دوال زي `open()` و `read()` و `fork()`.",
    related: ["Kernel Mode", "User Mode", "Interrupt"],
  },
  {
    id: "user-mode",
    term: "User Mode",
    category: "fundamentals",
    definition:
      "وضع التشغيل المقيد على المعالج (`Ring 3`) اللي بتشتغل فيه تطبيقات المستخدم ومن غير صلاحيات مباشرة على العتاد.",
    example: "تشغيل كود التطبيق العادي مع منع تعليمات التحكم في الذاكرة الكلية.",
    related: ["Kernel Mode", "System Call", "User Space"],
  },
  {
    id: "kernel-mode",
    term: "Kernel Mode",
    category: "fundamentals",
    definition:
      "وضع التشغيل صاحب الصلاحيات الكاملة على المعالج (`Ring 0`) اللي بتدخل فيه النواة عند تنفيذ `System Call` أو معالجة `Interrupt`.",
    example: "دخول المعالج لصلاحيات الإدارة الكاملة لجدولة المهام أو الوصول للقرص.",
    related: ["User Mode", "System Call", "Kernel"],
  },
  {
    id: "race-condition",
    term: "Race Condition",
    category: "sync",
    definition:
      "خطأ خطير بيحصل لما خيطين أو أكتر يحاولوا يعدلوا نفس البيانات المشتركة بالتزامن من غير تنسيق، فتتوقف النتيجة على توقيت التبديل العشوائي.",
    example: "خيطين يقرأوا رصيد 1000 ويضيفوا عليه، فيكتب التاني فوق الأول ويضيع إيداع!",
    related: ["Critical Section", "Mutual Exclusion", "Mutex"],
  },
  {
    id: "critical-section",
    term: "Critical Section",
    category: "sync",
    definition:
      "الجزء من الكود اللي بيتعامل فيه الخيط مع بيانات أو موارد مشتركة ما ينفعش يدخلها أكتر من خيط في نفس اللحظة.",
    example: "أسطر قراءة وتحديث رصيد الحساب البنكي المشترك.",
    related: ["Race Condition", "Mutual Exclusion", "Mutex"],
  },
  {
    id: "mutual-exclusion",
    term: "Mutual Exclusion",
    category: "sync",
    definition:
      "مبدأ يضمن إن خيط واحد فقط يكون جوا الـ `Critical Section` في أي لحظة زمنية لمنع تضارب البيانات.",
    example: "قفل غرفة فردي: واحد بس يدخل يخلص ويقفل وراه يطلع يدخل غيره.",
    related: ["Mutex", "Critical Section", "Race Condition"],
  },
  {
    id: "mutex",
    term: "Mutex",
    category: "sync",
    definition:
      "أداة قفل ثنائية بملكية (`lock/unlock`) بتحمي الـ `Critical Section` بحيث الخيط اللي قفل المورد هو اللي لازم يحرره.",
    example: "مفتاح واحد لقاعة اجتماعات: اللي خده وقفل بيه هو اللي يرجعه.",
    related: ["Mutual Exclusion", "Semaphore", "Deadlock"],
  },
  {
    id: "semaphore",
    term: "Semaphore",
    category: "sync",
    definition:
      "أداة تزامن معتمدة على عداد صحيح وعمليتي `wait()` و `signal()` للتحكم في عدد الخيوط المسموح لها بالوصول أو لإرسال إشارات تنسيق.",
    example: "لوحة جراج فيها 3 أماكن متاحة: كل سيارة داخلة تنقص العداد وكل خارجة تزوده.",
    related: ["Mutex", "Critical Section", "Mutual Exclusion"],
  },
  {
    id: "deadlock",
    term: "Deadlock",
    category: "sync",
    definition:
      "حالة جمود دائمة بتحصل لما عمليتين أو أكتر يمسكوا موارد وكل واحدة تقف مستنية مورد ماسكاه التانية للأبد.",
    example: "عربيتين وش في وش على كوبري حارة واحدة ومفيش واحدة راضية ترجع.",
    related: ["Circular Wait", "Hold and Wait", "Mutex"],
  },
  {
    id: "circular-wait",
    term: "Circular Wait",
    category: "sync",
    definition:
      "أحد الشروط الأربعة للـ `Deadlock`: وجود حلقة مغلقة من العمليات كل واحدة فيها مستنية مورد ماسكاه اللي بعدها؛ وكسره بترتيب الأقفال يمنع الـ `Deadlock`.",
    example: "`P1` مستني مورد مع `P2`، و `P2` مستني مورد مع `P1`.",
    related: ["Deadlock", "Mutex"],
  },
];
