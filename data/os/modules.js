export const OS_MODULES = [
  {
    id: "module-1",
    number: 1,
    title: "أساسيات أنظمة التشغيل",
    englishTitle: "Operating System Fundamentals",
    description:
      "مقدمة شاملة عن دور نظام التشغيل كوسيط بين البرامج والعتاد، والفرق بين User Space و Kernel Space.",
  },
  {
    id: "module-2",
    number: 2,
    title: "البرامج والـ Processes",
    englishTitle: "Programs and Processes",
    description:
      "إزاي البرنامج بيتحول من ملف ساكن على الهارد لـ Process حية ليها PCB وحالات تنفيذ مختلفة.",
  },
  {
    id: "module-3",
    number: 3,
    title: "نماذج الـ Processes",
    englishTitle: "Process Models",
    description:
      "الفرق الدقيق بين Single-process و Multi-process و Multithreaded، ومفهوم الـ Address Space والعزل و الـ IPC.",
  },
  {
    id: "module-4",
    number: 4,
    title: "الـ Threads والـ Multithreading",
    englishTitle: "Threads and Multithreading",
    description:
      "تركيب الـ Thread، إيه اللي بيتشارك مع الـ Process وإيه اللي بيخصه لوحده، ونماذج الربط مع الـ Kernel.",
  },
  {
    id: "module-5",
    number: 5,
    title: "تعدد المهام ومشاركة الوقت",
    englishTitle: "Multitasking and Time Sharing",
    description:
      "إزاي نواة معالج واحدة بتشغل عشرات البرامج بالتناوب السريع عبر Time Quantum و Preemptive Scheduling.",
  },
  {
    id: "module-6",
    number: 6,
    title: "المعالجات متعددة الأنوية",
    englishTitle: "Multiprocessing and CPU Architecture",
    description:
      "الفرق بين Single-core و Multi-core، ونموذجي SMP و AMP، والتمييز الدقيق بين Concurrency و Parallelism.",
  },
  {
    id: "module-7",
    number: 7,
    title: "إدارة الذاكرة",
    englishTitle: "Memory Management",
    description:
      "دور الـ RAM، تقسيم الذاكرة بين Code و Data و Heap و Stack، والذاكرة الافتراضية والـ Paging.",
  },
  {
    id: "module-8",
    number: 8,
    title: "التخزين والإدخال والإخراج",
    englishTitle: "Storage and Input/Output",
    description:
      "الفرق بين HDD و SSD، أنظمة الملفات، برامج التعريف (Device Drivers)، والـ Interrupts والـ Buffering.",
  },
  {
    id: "module-9",
    number: 9,
    title: "نداءات النظام والتواصل مع الـ OS",
    englishTitle: "System Calls and OS Communication",
    description:
      "إزاي التطبيقات بتطلب خدمات من النواة بأمان عبر System Calls، والانتقال بين User Mode و Kernel Mode.",
  },
  {
    id: "module-10",
    number: 10,
    title: "التزامن والجمود",
    englishTitle: "Synchronization and Deadlocks",
    description:
      "مشاكل التزامن زي Race Conditions والـ Critical Section، والحلول بـ Mutex و Semaphore، وظاهرة الـ Deadlock.",
  },
];
