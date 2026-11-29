/**
 * Theme-aware visual diagrams using semantic CSS custom properties
 * for crisp legibility across Dark and Light themes.
 */
export function LessonDiagram({ type }) {
  switch (type) {
    case "os-layers":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <p className="mb-3 text-center text-sm font-bold text-[var(--blue)]">
            شوف الطبقات فوق بعض
          </p>
          <div className="mx-auto max-w-2xl space-y-2.5 text-center text-sm">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-2.5 text-[var(--callout-text)]">
              <p dir="ltr" lang="en" className="font-bold">
                User Applications (Browser, Editor, Player) — User Space
              </p>
            </div>
            <div className="font-bold text-[var(--cyan)]">
              ↕ بوابة النظام (<span dir="ltr" lang="en">System Call Interface</span>)
            </div>
            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-3 text-[var(--success-text)]">
              <p dir="ltr" lang="en" className="font-bold">
                Operating System Kernel — Kernel Space
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium text-[var(--text)]" dir="ltr">Process Mgmt</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium text-[var(--text)]" dir="ltr">Memory Mgmt</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium text-[var(--text)]" dir="ltr">File System</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium text-[var(--text)]" dir="ltr">Device Drivers</span>
              </div>
            </div>
            <div className="font-bold text-[var(--cyan)]">↕ تحكم مباشر في العتاد</div>
            <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2.5 text-[var(--text)]">
              <p dir="ltr" lang="en" className="font-bold">
                Hardware (CPU, RAM, SSD/HDD, Network, I/O)
              </p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            طبقات الحاسب: النواة (<span dir="ltr" lang="en">Kernel</span>) بتفصل التطبيقات عن التعامل المباشر والفوضوي مع الهاردوير.
          </figcaption>
        </figure>
      );

    case "program-process":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <p className="mb-3 text-center text-sm font-bold text-[var(--blue)]">
            من ملف على التخزين لعملية شغالة
          </p>
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-7 text-sm">
            <div className="md:col-span-2 rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-3.5 text-center">
              <p dir="ltr" lang="en" className="font-bold text-[var(--callout-text)]">Program (Passive)</p>
              <p className="mt-1 text-[var(--text-body)]">ملف ساكن على <span dir="ltr" lang="en">SSD</span></p>
            </div>
            <div className="text-center font-bold text-[var(--cyan)] md:col-span-1">
              <span className="inline-block rounded-full border border-[var(--line-strong)] bg-[var(--panel)] px-2.5 py-1">Loader ←</span>
            </div>
            <div className="md:col-span-4 rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3.5">
              <p dir="ltr" lang="en" className="text-center font-bold text-[var(--success-text)]">
                Process in RAM (Active)
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-center text-[var(--text)]">
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium" dir="ltr">Code + Data</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium" dir="ltr">Heap + Stack</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium" dir="ltr">PCB (PID)</span>
                <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2 py-1.5 font-medium" dir="ltr">Ready Queue</span>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            البرنامج ملف ساكن على القرص، ولحظة تحميله للـ <span dir="ltr" lang="en">RAM</span> بيتحول لعملية حية ليها <span dir="ltr" lang="en">PCB</span>.
          </figcaption>
        </figure>
      );

    case "pcb":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="mx-auto max-w-xl overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--panel)]">
            <div className="border-b border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-4 py-2.5 text-center text-sm font-bold text-[var(--pill-active-text)]" dir="ltr" lang="en">
              Process Control Block (PCB) — Stored in Kernel Space
            </div>
            <div className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:divide-x-reverse text-sm text-[var(--text-body)]">
              <div className="p-3.5 space-y-2">
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">PID:</strong> تعريف فريد للعملية</p>
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">State:</strong> <span dir="ltr" lang="en">Ready / Running / Waiting</span></p>
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">Program Counter:</strong> عنوان التعليمة القادمة</p>
              </div>
              <div className="p-3.5 space-y-2">
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">CPU Registers:</strong> قيم المسجلات المحفوظة</p>
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">Memory Info:</strong> حدود / <span dir="ltr" lang="en">Page Table</span></p>
                <p><strong className="text-[var(--blue)]" dir="ltr" lang="en">Open Files:</strong> الملفات والموارد المفتوحة</p>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            كل <span dir="ltr" lang="en">Process</span> ليها بطاقة <span dir="ltr" lang="en">PCB</span> داخل النواة بتحفظ سياقها كامل عند التبديل.
          </figcaption>
        </figure>
      );

    case "process-states":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <p className="mb-3 text-center text-sm font-bold text-[var(--blue)]">
            دورة حياة العملية (5 حالات)
          </p>
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[540px] flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 text-sm font-bold">
                <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-3.5 py-2 text-[var(--callout-text)]">New</div>
                <span className="text-[var(--cyan)]">←</span>
                <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] px-3.5 py-2 text-[var(--warn-text)]">Ready</div>
                <span className="text-[var(--cyan)]">⇄</span>
                <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-2 text-[var(--success-text)]">Running (CPU)</div>
                <span className="text-[var(--cyan)]">←</span>
                <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-[var(--text-body)]">Terminated</div>
              </div>
              <div className="flex justify-center">
                <div className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-2 text-sm font-semibold text-[var(--danger-text)]">
                  Waiting / Blocked (انتظار I/O أو حدث — ترجع لـ Ready عند الانتهاء)
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            انتهاء الـ <span dir="ltr" lang="en">I/O</span> بينقل من <span dir="ltr" lang="en">Waiting</span> إلى <span dir="ltr" lang="en">Ready</span> مش <span dir="ltr" lang="en">Running</span> مباشرة.
          </figcaption>
        </figure>
      );

    case "context-switch":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-sm">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--callout-text)]">1. Save Process A</p>
              <p className="mt-1 text-[var(--text-body)]">حفظ الـ <span dir="ltr" lang="en">Registers</span> و <span dir="ltr" lang="en">PC</span> في <span dir="ltr" lang="en">PCB_A</span></p>
            </div>
            <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--warn-text)]">2. Kernel Switch (Overhead)</p>
              <p className="mt-1 text-[var(--text-body)]">اختيار العملية التالية وتبديل جداول الذاكرة</p>
            </div>
            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--success-text)]">3. Restore Process B</p>
              <p className="mt-1 text-[var(--text-body)]">تحميل سياق <span dir="ltr" lang="en">PCB_B</span> واستكمال التنفيذ</p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            خطوات الـ <span dir="ltr" lang="en">Context Switch</span> الثلاث: حفظ، تبديل في النواة، ثم استعادة.
          </figcaption>
        </figure>
      );

    case "process-models":
    case "ipc":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-sm">
            <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="font-bold text-[var(--text)]">Multi-process Model</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-2.5 text-center">
                  <span dir="ltr" lang="en" className="font-bold text-[var(--callout-text)]">Process 1</span>
                  <p className="mt-1 text-[var(--text-body)]">ذاكرة معزولة</p>
                </div>
                <div className="font-bold text-[var(--cyan)]" dir="ltr">⇄ IPC</div>
                <div className="flex-1 rounded-xl border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] p-2.5 text-center">
                  <span dir="ltr" lang="en" className="font-bold text-[var(--pill-active-text)]">Process 2</span>
                  <p className="mt-1 text-[var(--text-body)]">ذاكرة معزولة</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="font-bold text-[var(--text)]">Multithreaded Process</p>
              <div className="mt-3 rounded-xl border border-dashed border-[var(--line-strong)] bg-[var(--panel-2)] p-3 text-center">
                <p className="font-bold text-[var(--success-text)]" dir="ltr">Single Address Space (Shared Heap)</p>
                <div className="mt-2.5 flex flex-wrap justify-center gap-2">
                  <span className="rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1 font-medium text-[var(--success-text)]" dir="ltr">Thread 1</span>
                  <span className="rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1 font-medium text-[var(--success-text)]" dir="ltr">Thread 2</span>
                  <span className="rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1 font-medium text-[var(--success-text)]" dir="ltr">Thread 3</span>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            في <span dir="ltr" lang="en">Multi-process</span> الذاكرة معزولة والتواصل عبر <span dir="ltr" lang="en">IPC</span>، بينما في <span dir="ltr" lang="en">Multithreaded</span> الخيوط بتتشارك نفس مساحة العناوين.
          </figcaption>
        </figure>
      );

    case "process-threads":
    case "thread-models":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="mx-auto max-w-2xl rounded-xl border border-dashed border-[var(--line-strong)] bg-[var(--panel)] p-4 text-sm">
            <p className="text-center font-bold text-[var(--text)]" dir="ltr">Process Address Space</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] p-2 font-medium text-[var(--callout-text)]" dir="ltr">Code (Shared)</div>
              <div className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] p-2 font-medium text-[var(--callout-text)]" dir="ltr">Data (Shared)</div>
              <div className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] p-2 font-medium text-[var(--callout-text)]" dir="ltr">Heap &amp; Files (Shared)</div>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {["Thread 1", "Thread 2", "Thread 3"].map((t) => (
                <div key={t} className="rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] p-2.5 text-center">
                  <p dir="ltr" lang="en" className="font-bold text-[var(--success-text)]">{t}</p>
                  <p className="mt-1 text-[var(--text-body)]" dir="ltr">Own Stack + PC + Registers</p>
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            كل <span dir="ltr" lang="en">Thread</span> يشارك الـ <span dir="ltr" lang="en">Code/Data/Heap</span>، لكن له <span dir="ltr" lang="en">Stack</span> و <span dir="ltr" lang="en">Registers</span> و <span dir="ltr" lang="en">PC</span> مستقلين.
          </figcaption>
        </figure>
      );

    case "time-sharing":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="overflow-x-auto">
            <div className="min-w-[480px] space-y-2 text-sm">
              <div className="flex items-center gap-3 font-semibold text-[var(--text)]">
                <span className="w-24 shrink-0" dir="ltr">1 CPU Core:</span>
                <div className="flex flex-1 overflow-hidden rounded-xl border border-[var(--line-strong)] text-center font-bold">
                  <div className="flex-1 bg-[var(--callout-bg)] text-[var(--callout-text)] py-2" dir="ltr">T1 (Q)</div>
                  <div className="w-7 border-x border-[var(--line)] bg-[var(--panel-2)] py-2 text-[var(--muted)]" title="Context Switch">⇄</div>
                  <div className="flex-1 bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] py-2" dir="ltr">T2 (Q)</div>
                  <div className="w-7 border-x border-[var(--line)] bg-[var(--panel-2)] py-2 text-[var(--muted)]" title="Context Switch">⇄</div>
                  <div className="flex-1 bg-[var(--success-bg)] text-[var(--success-text)] py-2" dir="ltr">T3 (Q)</div>
                  <div className="w-7 border-x border-[var(--line)] bg-[var(--panel-2)] py-2 text-[var(--muted)]" title="Context Switch">⇄</div>
                  <div className="flex-1 bg-[var(--callout-bg)] text-[var(--callout-text)] py-2" dir="ltr">T1 (Q)</div>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            خط زمني يوضح تقسيم وقت نواة واحدة بالتناوب السريع عبر <span dir="ltr" lang="en">Time Quantum</span> و <span dir="ltr" lang="en">Context Switches</span>.
          </figcaption>
        </figure>
      );

    case "smp-amp":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-sm">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="font-bold text-[var(--blue)]">SMP (Symmetric)</p>
              <p className="mt-1 text-[var(--text-body)]">كل الأنوية متساوية وتدير الجدولة والنظام</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-center text-[var(--callout-text)]" dir="ltr">
                <span className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] py-1.5 font-semibold">Core 0 (OS+Task)</span>
                <span className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] py-1.5 font-semibold">Core 1 (OS+Task)</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="font-bold text-[var(--amber)]">AMP (Classical Model)</p>
              <p className="mt-1 text-[var(--text-body)]">نواة رئيسية تدير الـ OS وتوجه التوابع</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-center" dir="ltr">
                <span className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-bg)] py-1.5 font-semibold text-[var(--warn-text)]">Core 0 (Master)</span>
                <span className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] py-1.5 font-semibold text-[var(--callout-text)]">Core 1 (Worker)</span>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            الفرق المعماري بين التكافؤ في <span dir="ltr" lang="en">SMP</span> ونموذج القائد والتابع الكلاسيكي في <span dir="ltr" lang="en">AMP</span>.
          </figcaption>
        </figure>
      );

    case "memory-layout":
    case "paging":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-sm">
            <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="text-center font-bold text-[var(--text)]">Process Address Space</p>
              <div className="mt-2.5 space-y-1.5 text-center font-medium">
                <div className="rounded-lg border border-[var(--callout-border)] bg-[var(--callout-bg)] py-1.5 text-[var(--callout-text)]" dir="ltr">Stack ↓ (ينمو لأسفل)</div>
                <div className="rounded-lg border border-dashed border-[var(--line-strong)] py-1.5 text-[var(--muted)]">مساحة نمو حرة</div>
                <div className="rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] py-1.5 text-[var(--success-text)]" dir="ltr">Heap ↑ (ينمو لأعلى)</div>
                <div className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-bg)] py-1.5 text-[var(--warn-text)]" dir="ltr">Data (Global/Static)</div>
                <div className="rounded-lg border border-[var(--line)] bg-[var(--panel-2)] py-1.5 text-[var(--text-body)]" dir="ltr">Code / Text (Read-Only)</div>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] p-4">
              <p dir="ltr" lang="en" className="text-center font-bold text-[var(--text)]">Virtual Paging (MMU)</p>
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--panel-2)] px-3 py-2" dir="ltr">
                  <span className="text-[var(--text)]">Page 0</span><span className="text-[var(--cyan)]">→</span><span className="font-semibold text-[var(--green)]">RAM Frame 5</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--panel-2)] px-3 py-2" dir="ltr">
                  <span className="text-[var(--text)]">Page 1</span><span className="text-[var(--cyan)]">→</span><span className="font-semibold text-[var(--green)]">RAM Frame 14</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3 py-2" dir="ltr">
                  <span className="text-[var(--danger-text)]">Page 2</span><span className="text-[var(--danger-text)]">→</span><span className="font-semibold text-[var(--danger-text)]">Disk (Page Fault!)</span>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            تنظيم مناطق الذاكرة الداخلية وترجمة الصفحات الافتراضية إلى إطارات <span dir="ltr" lang="en">RAM</span> عبر <span dir="ltr" lang="en">Page Table</span>.
          </figcaption>
        </figure>
      );

    case "io-interrupt":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            <span className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-3.5 py-2 text-[var(--callout-text)]" dir="ltr">App: read()</span>
            <span className="text-[var(--cyan)]">←</span>
            <span className="rounded-xl border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-3.5 py-2 text-[var(--pill-active-text)]" dir="ltr">OS Driver + Buffer</span>
            <span className="text-[var(--cyan)]">←</span>
            <span className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-[var(--text)]" dir="ltr">SSD/Device</span>
            <span className="text-[var(--cyan)]">←</span>
            <span className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-3.5 py-2 text-[var(--success-text)]" dir="ltr">Hardware Interrupt!</span>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            نظام التشغيل بينقل الخيط لـ <span dir="ltr" lang="en">Waiting</span> أثناء قراءة الجهاز، ولما يخلص الـ <span dir="ltr" lang="en">Interrupt</span> بيصحّيه.
          </figcaption>
        </figure>
      );

    case "syscall-flow":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-center text-sm">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--callout-text)]">User Mode (Ring 3)</p>
              <p className="mt-1 text-[var(--text-body)]">تطبيق ينفذ <span dir="ltr" lang="en">syscall</span></p>
            </div>
            <div className="rounded-xl border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--pill-active-text)]">Kernel Mode (Ring 0)</p>
              <p className="mt-1 text-[var(--text-body)]">النواة تفحص الصلاحيات وتنفذ الطلب</p>
            </div>
            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3.5">
              <p dir="ltr" lang="en" className="font-bold text-[var(--success-text)]">Return to User Mode</p>
              <p className="mt-1 text-[var(--text-body)]">إرجاع النتيجة واستكمال كود التطبيق</p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            تحول وضع المعالج (<span dir="ltr" lang="en">Mode Switch</span>) لضمان حماية العمليات الحساسة.
          </figcaption>
        </figure>
      );

    case "race-mutex":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-3 text-center text-sm">
            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3">
              <p dir="ltr" lang="en" className="font-bold text-[var(--success-text)]">Thread 1</p>
              <p className="mt-1 text-[var(--text-body)]" dir="ltr">mutex.lock() ✔</p>
            </div>
            <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] p-3">
              <p dir="ltr" lang="en" className="font-bold text-[var(--warn-text)]">Critical Section</p>
              <p className="mt-1 text-[var(--text-body)]">خيط واحد فقط في نفس اللحظة</p>
            </div>
            <div className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3">
              <p dir="ltr" lang="en" className="font-bold text-[var(--danger-text)]">Thread 2</p>
              <p className="mt-1 text-[var(--danger-text)]" dir="ltr">Waiting for unlock...</p>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            الـ <span dir="ltr" lang="en">Mutex</span> يفرض <span dir="ltr" lang="en">Mutual Exclusion</span> فيمنع <span dir="ltr" lang="en">Race Condition</span>.
          </figcaption>
        </figure>
      );

    case "deadlock":
      return (
        <figure className="rounded-2xl border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4 sm:p-5">
          <div className="mx-auto max-w-lg rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4 text-sm">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--panel)] p-3">
                <p dir="ltr" lang="en" className="font-bold text-[var(--blue)]">Process 1</p>
                <p className="mt-1 text-[var(--text-body)]">ماسكة <span dir="ltr" lang="en">Lock A</span></p>
                <p className="font-semibold text-[var(--danger-text)]">مستنية <span dir="ltr" lang="en">Lock B</span></p>
              </div>
              <div className="rounded-xl border border-[var(--pill-active-border)] bg-[var(--panel)] p-3">
                <p dir="ltr" lang="en" className="font-bold text-[var(--violet)]">Process 2</p>
                <p className="mt-1 text-[var(--text-body)]">ماسكة <span dir="ltr" lang="en">Lock B</span></p>
                <p className="font-semibold text-[var(--danger-text)]">مستنية <span dir="ltr" lang="en">Lock A</span></p>
              </div>
            </div>
            <p className="mt-3 text-center font-bold text-[var(--danger-text)]" dir="ltr">
              Circular Wait ➔ DEADLOCK (No Progress)
            </p>
          </div>
          <figcaption className="mt-3 text-center text-sm text-[var(--muted)]">
            تشكّل دائرة الانتظار (<span dir="ltr" lang="en">Circular Wait</span>) عند طلب الأقفال بترتيب متعاكس.
          </figcaption>
        </figure>
      );

    default:
      return null;
  }
}
