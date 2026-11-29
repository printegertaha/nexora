"use client";

import { useState } from "react";
import { ResetIcon } from "@/components/Icons";

const ARCH_LAYERS = [
  {
    id: "apps",
    title: "التطبيقات (User Space)",
    en: "Applications — Ring 3",
    desc: "المتصفح، محرر الكود، مشغل الصوت. تشتغل بصلاحيات مقيدة وممنوعة من لمس الهاردوير أو ذاكرة غيرها مباشرة.",
    example: "تكتب `fs.writeFile` في كودك -> تتحول لطلب رسمي للنظام.",
  },
  {
    id: "syscall",
    title: "بوابة نداءات النظام",
    en: "System Call Interface",
    desc: "الوسيط الرسمي الآمن اللي بيستقبل طلبات التطبيقات، يفحص الأذونات، وينقل المعالج من `User Mode` إلى `Kernel Mode`.",
    example: "نداءات مثل `open()`, `read()`, `fork()`, `exit()`.",
  },
  {
    id: "kernel",
    title: "النواة (Kernel Space)",
    en: "OS Kernel — Ring 0",
    desc: "القلب الإداري للنظام: يضم مدير العمليات والـ `Scheduler`، مدير الذاكرة، نظام الملفات، والـ `Device Drivers`.",
    example: "توزيع وقت المعالج على الخيوط وحماية `Address Space` لكل عملية.",
  },
  {
    id: "hardware",
    title: "العتاد الفيزيائي",
    en: "Hardware (CPU, RAM, SSD, I/O)",
    desc: "الشرائح والأجهزة الحقيقية: أنوية المعالج، ذاكرة الـ `RAM`، أقراص التخزين، وكروت الشبكة والصوت.",
    example: "تنفيذ التعليمات على السيليكون وتخزين الشحنات.",
  },
];

export function ArchLayersLab() {
  const [selected, setSelected] = useState("kernel");
  const [bypassAttempt, setBypassAttempt] = useState(false);

  const current = ARCH_LAYERS.find((l) => l.id === selected) || ARCH_LAYERS[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-2">
          {ARCH_LAYERS.map((layer) => {
            const active = selected === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  setSelected(layer.id);
                  setBypassAttempt(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-start transition-colors ${
                  active
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--blue)]"
                }`}
              >
                <span className="text-base font-bold">{layer.title}</span>
                <span
                  dir="ltr"
                  lang="en"
                  className={`font-mono text-sm ${
                    active ? "text-[var(--pill-active-text)] opacity-85" : "text-[var(--muted)]"
                  }`}
                >
                  {layer.en}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <div>
            <p dir="ltr" lang="en" className="text-sm font-bold text-[var(--cyan)]">
              {current.en}
            </p>
            <h4 className="mt-1 text-lg font-bold text-[var(--text)]">{current.title}</h4>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-body)]">{current.desc}</p>
            <div className="mt-3 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-2.5 text-sm text-[var(--text-body)]">
              <strong className="text-[var(--text)]">مثال: </strong>
              {current.example}
            </div>
          </div>

          <div className="mt-4 border-t border-[var(--line)] pt-3">
            <button
              type="button"
              onClick={() => setBypassAttempt((prev) => !prev)}
              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2 text-sm font-semibold text-[var(--danger-text)] hover:opacity-90"
            >
              {bypassAttempt
                ? "إخفاء محاولة التجاوز"
                : "جرّب: تطبيق يحاول يلمس الهاردوير مباشرة بدون OS!"}
            </button>
            {bypassAttempt && (
              <div
                role="status"
                className="mt-2.5 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-sm text-[var(--danger-text)]"
              >
                <strong>تم المنع فوراً (Access Denied / Protection Fault):</strong> المعالج شغال في{" "}
                <span dir="ltr" lang="en" className="font-mono font-semibold">User Mode</span>، فالنواة والـ{" "}
                <span dir="ltr" lang="en" className="font-mono font-semibold">Control Program</span> بيوقفوا المحاولة ويحموا العتاد!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const INITIAL_PROCESSES = [
  {
    pid: 1042,
    name: "Code Editor",
    state: "Running",
    pc: "0x004018A0",
    r1: 18,
    r2: 94,
    files: ["main.js", "package.json"],
  },
  {
    pid: 1088,
    name: "Web Browser",
    state: "Ready",
    pc: "0x0082F110",
    r1: 7,
    r2: 204,
    files: ["cache.db", "socket:443"],
  },
];

export function ProcessLifecycleLab() {
  const [processes, setProcesses] = useState(INITIAL_PROCESSES);
  const [selectedPid, setSelectedPid] = useState(1042);
  const [nextPid, setNextPid] = useState(1120);
  const [log, setLog] = useState("اختر أي عملية وحرك حالتها باستخدام الأزرار عشان تشوف تحديث الـ PCB.");

  const selected = processes.find((p) => p.pid === selectedPid) || processes[0];

  const updateState = (pid, action) => {
    setProcesses((prev) => {
      const target = prev.find((p) => p.pid === pid);
      if (!target) return prev;

      if (action === "dispatch") {
        setLog(`تم اختيار PID ${pid} (${target.name}) من Ready Queue للتنفيذ على الـ CPU (Context Switch).`);
        return prev.map((p) => {
          if (p.pid === pid) {
            return { ...p, state: "Running", pc: "0x004019C4", r1: p.r1 + 3 };
          }
          if (p.state === "Running") {
            return { ...p, state: "Ready" };
          }
          return p;
        });
      }

      if (action === "quantum") {
        setLog(`انتهى الـ Time Quantum لـ PID ${pid}: تم حفظ سياقه في الـ PCB ورجع إلى Ready Queue.`);
        return prev.map((p) => (p.pid === pid ? { ...p, state: "Ready" } : p));
      }

      if (action === "io_wait") {
        setLog(`PID ${pid} طلب قراءة I/O: انتقل إلى Waiting وساب الـ CPU لباقي العمليات.`);
        return prev.map((p) => (p.pid === pid ? { ...p, state: "Waiting" } : p));
      }

      if (action === "io_done") {
        setLog(`وصل Interrupt بانتهاء I/O لـ PID ${pid}: انتقل من Waiting إلى Ready Queue (مش Running مباشرة).`);
        return prev.map((p) => (p.pid === pid ? { ...p, state: "Ready" } : p));
      }

      if (action === "terminate") {
        setLog(`تم إنهاء PID ${pid} (Terminated) وتحرير ذاكرته وملفاته المفتوحة.`);
        return prev.map((p) =>
          p.pid === pid ? { ...p, state: "Terminated", files: [] } : p
        );
      }

      return prev;
    });
  };

  const spawnApp = () => {
    const newProc = {
      pid: nextPid,
      name: `Music Player #${nextPid - 1119}`,
      state: "Ready",
      pc: "0x00100000",
      r1: 0,
      r2: 1,
      files: ["track.mp3"],
    };
    setProcesses((prev) => [...prev, newProc]);
    setSelectedPid(nextPid);
    setNextPid((n) => n + 14);
    setLog(`تم تحميل البرنامج من SSD للـ RAM وإنشاء PCB جديد برقم PID ${newProc.pid} في حالة Ready.`);
  };

  const resetLab = () => {
    setProcesses(INITIAL_PROCESSES);
    setSelectedPid(1042);
    setNextPid(1120);
    setLog("تمت إعادة ضبط المحاكي للحالة الابتدائية.");
  };

  const stateBadge = (state) => {
    switch (state) {
      case "Running":
        return "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]";
      case "Ready":
        return "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]";
      case "Waiting":
        return "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]";
      default:
        return "border-[var(--line-strong)] bg-[var(--panel-2)] text-[var(--muted)]";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={spawnApp}
          className="inline-flex min-h-10 items-center rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
          style={{
            background: "var(--cta-os-bg)",
            color: "var(--cta-os-text)",
          }}
        >
          + فتح تطبيق جديد (إنشاء Process)
        </button>
        <button
          type="button"
          onClick={resetLab}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
        >
          <ResetIcon className="h-4 w-4" />
          <span>إعادة ضبط</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-2">
          {processes.map((proc) => {
            const isSel = selected?.pid === proc.pid;
            return (
              <button
                key={proc.pid}
                type="button"
                onClick={() => setSelectedPid(proc.pid)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-start transition-colors ${
                  isSel
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)]"
                    : "border-[var(--line)] bg-[var(--panel-2)] hover:border-[var(--blue)]"
                }`}
              >
                <div>
                  <p
                    dir="ltr"
                    lang="en"
                    className={`text-base font-bold ${
                      isSel ? "text-[var(--pill-active-text)]" : "text-[var(--text)]"
                    }`}
                  >
                    {proc.name}
                  </p>
                  <p dir="ltr" lang="en" className="font-mono text-sm text-[var(--muted)]">
                    PID: {proc.pid}
                  </p>
                </div>
                <span
                  dir="ltr"
                  lang="en"
                  className={`rounded-full border px-3 py-1 text-sm font-semibold ${stateBadge(
                    proc.state
                  )}`}
                >
                  {proc.state}
                </span>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="lg:col-span-6 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
              <h4 className="text-base font-bold text-[var(--text)]">
                فحص الـ <span dir="ltr" lang="en">PCB</span> —{" "}
                <span dir="ltr" lang="en">{selected.name}</span>
              </h4>
              <span dir="ltr" lang="en" className="font-mono text-sm font-bold text-[var(--cyan)]">
                PID {selected.pid}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-2.5">
                <dt className="text-[var(--muted)]" dir="ltr">State</dt>
                <dd className="mt-0.5 font-bold text-[var(--text)]" dir="ltr">{selected.state}</dd>
              </div>
              <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-2.5">
                <dt className="text-[var(--muted)]" dir="ltr">Program Counter</dt>
                <dd className="mt-0.5 font-mono font-bold text-[var(--text)]" dir="ltr">{selected.pc}</dd>
              </div>
              <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-2.5">
                <dt className="text-[var(--muted)]" dir="ltr">Registers (R1, R2)</dt>
                <dd className="mt-0.5 font-mono font-bold text-[var(--text)]" dir="ltr">
                  {selected.r1}, {selected.r2}
                </dd>
              </div>
              <div className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-2.5">
                <dt className="text-[var(--muted)]" dir="ltr">Open Files</dt>
                <dd className="mt-0.5 truncate font-mono text-[var(--text)]" dir="ltr">
                  {selected.files.length ? selected.files.join(", ") : "None (Freed)"}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={selected.state !== "Ready"}
                onClick={() => updateState(selected.pid, "dispatch")}
                className="min-h-9 rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--success-text)] disabled:opacity-35 hover:opacity-90"
              >
                تشغيل (Dispatch)
              </button>
              <button
                type="button"
                disabled={selected.state !== "Running"}
                onClick={() => updateState(selected.pid, "quantum")}
                className="min-h-9 rounded-lg border border-[var(--warn-border)] bg-[var(--warn-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--warn-text)] disabled:opacity-35 hover:opacity-90"
              >
                انتهاء Quantum
              </button>
              <button
                type="button"
                disabled={selected.state !== "Running"}
                onClick={() => updateState(selected.pid, "io_wait")}
                className="min-h-9 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--danger-text)] disabled:opacity-35 hover:opacity-90"
              >
                طلب I/O
              </button>
              <button
                type="button"
                disabled={selected.state !== "Waiting"}
                onClick={() => updateState(selected.pid, "io_done")}
                className="min-h-9 rounded-lg border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--pill-active-text)] disabled:opacity-35 hover:opacity-90"
              >
                اكتمال I/O
              </button>
              <button
                type="button"
                disabled={selected.state === "Terminated"}
                onClick={() => updateState(selected.pid, "terminate")}
                className="min-h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1.5 text-sm font-semibold text-[var(--text-body)] disabled:opacity-35 hover:border-[var(--cyan)]"
              >
                إنهاء (Terminate)
              </button>
            </div>
          </div>
        )}
      </div>

      <p role="status" className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-2.5 text-sm font-medium text-[var(--callout-text)]">
        {log}
      </p>
    </div>
  );
}

const TERMS_5 = [
  {
    name: "Multiprogramming",
    scope: "ذاكرة + CPU",
    desc: "تحميل عدة برامج في الـ RAM بحيث لو واحد وقف لـ I/O المعالج يشغل غيره وما يقعدش فاضي.",
  },
  {
    name: "Multitasking",
    scope: "تبديل زمني سريع",
    desc: "تبديل الـ CPU بين المهام كل كام مللي ثانية (`Time Sharing`) عشان كل البرامج تستجيب مع بعض حتى على نواة واحدة.",
  },
  {
    name: "Multithreading",
    scope: "داخل نفس Process",
    desc: "تشغيل عدة `Threads` جوا نفس العملية بتتشارك الـ `Heap` والكود ولكل واحد `Stack` و `PC` مستقل.",
  },
  {
    name: "Multiprocess",
    scope: "بنية التطبيق",
    desc: "تقسيم التطبيق لعدة `Processes` معزولة (زي تابات Chrome) لتقليل تأثير الأعطال وزيادة الأمان.",
  },
  {
    name: "Multiprocessing",
    scope: "هاردوير (Multi-core)",
    desc: "وجود أكتر من وحدة معالجة/نواة (`Cores`) تنفذ خيوط مختلفة بالتوازي الحقيقي في نفس اللحظة.",
  },
];

export function ProcessModelsLab() {
  const [model, setModel] = useState("multi-process");
  const [crashedTab2, setCrashedTab2] = useState(false);
  const [ipcMode, setIpcMode] = useState("message");

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-base font-bold text-[var(--text)]">
            تجربة العزل: ماذا يحدث لو تعطل التاب رقم 2؟
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setModel("single-process");
                setCrashedTab2(false);
              }}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                model === "single-process"
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
              }`}
            >
              Single-process
            </button>
            <button
              type="button"
              onClick={() => {
                setModel("multi-process");
                setCrashedTab2(false);
              }}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                model === "multi-process"
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
              }`}
            >
              Multi-process
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 text-sm">
          {[1, 2, 3].map((tabNum) => {
            const isDown =
              crashedTab2 &&
              (model === "single-process" || tabNum === 2);
            return (
              <div
                key={tabNum}
                className={`rounded-xl border p-3.5 ${
                  isDown
                    ? "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
                    : "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                }`}
              >
                <p className="font-bold" dir="ltr">
                  Tab {tabNum}{" "}
                  {model === "multi-process"
                    ? `(PID ${3010 + tabNum})`
                    : "(Shared PID 3010)"}
                </p>
                <p className="mt-1">
                  {isDown
                    ? tabNum === 2
                      ? "توقف بسبب خطأ فادح (Crash)!"
                      : "انهار مع التاب 2 لأنهم في نفس الـ Process!"
                    : "شغال طبيعي ومعزول تماماً ✔"}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCrashedTab2(true)}
            className="min-h-10 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2 text-sm font-semibold text-[var(--danger-text)] hover:opacity-90"
          >
            أوقع Tab 2 (Simulate Crash)
          </button>
          <button
            type="button"
            onClick={() => setCrashedTab2(false)}
            className="min-h-10 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
          >
            إعادة تشغيل
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[var(--text)]">مقارنة طرق الـ IPC</h4>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setIpcMode("message")}
                className={`rounded-lg border px-2.5 py-1 text-sm font-semibold ${
                  ipcMode === "message"
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-[var(--line)] bg-[var(--panel)] text-[var(--muted)]"
                }`}
              >
                Message Passing
              </button>
              <button
                type="button"
                onClick={() => setIpcMode("shared")}
                className={`rounded-lg border px-2.5 py-1 text-sm font-semibold ${
                  ipcMode === "shared"
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-[var(--line)] bg-[var(--panel)] text-[var(--muted)]"
                }`}
              >
                Shared Memory
              </button>
            </div>
          </div>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-body)]">
            {ipcMode === "message"
              ? "العملية الأولى بتبعت رسالة عبر الـ Kernel (زي Pipe أو Socket) للعملية التانية. أسهل في التزامن وآمن، لكن نسخ الرسائل المتكرر أبطأ في البيانات الضخمة."
              : "الـ Kernel بيسمح لمنطقة ذاكرة حقيقية واحدة تظهر في الـ Address Space للعمليتين. فائق السرعة للبيانات الضخمة، بس محتاج تزامن (Mutex/Semaphore)."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <h4 className="text-base font-bold text-[var(--text)]">فك الاشتباك بين الـ 5 مصطلحات</h4>
          <ul className="mt-2.5 space-y-2 text-sm">
            {TERMS_5.map((t) => (
              <li key={t.name} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2">
                <span dir="ltr" lang="en" className="font-bold text-[var(--cyan)]">
                  {t.name}
                </span>{" "}
                <span className="text-[var(--muted)]">({t.scope}):</span>{" "}
                <span className="text-[var(--text-body)]">{t.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
