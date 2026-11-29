"use client";

import { useState } from "react";
import { ResetIcon } from "@/components/Icons";

const INITIAL_PAGES = [
  { page: 0, label: "Code (main)", frame: 3, present: true },
  { page: 1, label: "Data (globals)", frame: 7, present: true },
  { page: 2, label: "Heap Chunk A", frame: 11, present: true },
  { page: 3, label: "Heap Chunk B (Idle)", frame: null, present: false },
  { page: 4, label: "Stack Frame", frame: 15, present: true },
];

export function MemoryPagingLab() {
  const [stackFrames, setStackFrames] = useState(["main()"]);
  const [heapAllocations, setHeapAllocations] = useState(["userObj (64 KB)"]);
  const [pages, setPages] = useState(INITIAL_PAGES);
  const [pageMsg, setPageMsg] = useState(
    "اضغط على أي Virtual Page عشان تحولها لـ Physical Frame في الـ RAM."
  );

  const pushStack = () => {
    if (stackFrames.length >= 4) {
      setPageMsg("تحذير تعليمي: الامتلاء المفرط للـ Stack بيسبب Stack Overflow!");
      return;
    }
    const fnNames = ["parseInput()", "validateUser()", "formatOutput()"];
    const nextFn = fnNames[stackFrames.length - 1] || `fn_${stackFrames.length}()`;
    setStackFrames((prev) => [...prev, nextFn]);
  };

  const popStack = () => {
    if (stackFrames.length <= 1) return;
    setStackFrames((prev) => prev.slice(0, -1));
  };

  const allocHeap = () => {
    if (heapAllocations.length >= 4) return;
    setHeapAllocations((prev) => [
      ...prev,
      `buffer_${prev.length + 1} (256 KB)`,
    ]);
  };

  const freeHeap = () => {
    if (heapAllocations.length <= 1) return;
    setHeapAllocations((prev) => prev.slice(0, -1));
  };

  const accessPage = (pageIndex) => {
    const target = pages.find((p) => p.page === pageIndex);
    if (!target) return;
    if (target.present) {
      setPageMsg(
        `✔ Page Hit: الـ MMU ترجم Virtual Page #${target.page} (${target.label}) مباشرة إلى RAM Frame #${target.frame}.`
      );
    } else {
      const assignedFrame = 19;
      setPages((prev) =>
        prev.map((p) =>
          p.page === pageIndex ? { ...p, present: true, frame: assignedFrame } : p
        )
      );
      setPageMsg(
        `⚡ Page Fault! الصفحة #${target.page} كانت على القرص (Present=0). الـ OS حمّلها إلى RAM Frame #${assignedFrame} وحدّث الـ Page Table.`
      );
    }
  };

  const resetPaging = () => {
    setPages(INITIAL_PAGES);
    setStackFrames(["main()"]);
    setHeapAllocations(["userObj (64 KB)"]);
    setPageMsg("تمت إعادة ضبط الذاكرة وجدول الصفحات.");
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[var(--text)]">
              نمو الـ <span dir="ltr">Stack</span> والـ <span dir="ltr">Heap</span>
            </h4>
            <button
              type="button"
              onClick={resetPaging}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-2.5 py-1 text-sm font-medium text-[var(--text-body)] hover:border-[var(--cyan)]"
            >
              <ResetIcon className="h-3.5 w-3.5" />
              <span>إعادة</span>
            </button>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-3">
              <div className="flex items-center justify-between">
                <strong dir="ltr" className="text-[var(--callout-text)]">Stack ↓ (LIFO)</strong>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={pushStack}
                    className="rounded-lg border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-2.5 py-1 text-sm font-semibold text-[var(--pill-active-text)] hover:opacity-90"
                  >
                    + Call
                  </button>
                  <button
                    type="button"
                    onClick={popStack}
                    className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] px-2.5 py-1 text-sm font-semibold text-[var(--blue)]"
                  >
                    - Return
                  </button>
                </div>
              </div>
              <div className="mt-2 space-y-1" dir="ltr">
                {[...stackFrames].reverse().map((frame, i) => (
                  <div key={i} className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[var(--text)]">
                    {frame}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3">
              <div className="flex items-center justify-between">
                <strong dir="ltr" className="text-[var(--success-text)]">Heap ↑ (Dynamic)</strong>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={allocHeap}
                    className="rounded-lg border border-[var(--success-border)] bg-[var(--panel)] px-2.5 py-1 text-sm font-semibold text-[var(--success-text)]"
                  >
                    + malloc
                  </button>
                  <button
                    type="button"
                    onClick={freeHeap}
                    className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-2.5 py-1 text-sm font-semibold text-[var(--text-body)]"
                  >
                    - free
                  </button>
                </div>
              </div>
              <div className="mt-2 space-y-1" dir="ltr">
                {heapAllocations.map((item, i) => (
                  <div key={i} className="rounded-lg border border-[var(--success-border)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[var(--text)]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <h4 className="text-base font-bold text-[var(--text)]">
            جدول الصفحات (<span dir="ltr">Page Table</span>) و <span dir="ltr">Page Fault</span>
          </h4>
          <p className="mt-1 text-sm text-[var(--muted)]">
            اضغط على <span dir="ltr" className="font-semibold text-[var(--danger-text)]">Page #3</span> عشان تختبر الـ Page Fault!
          </p>

          <div className="mt-3 space-y-2">
            {pages.map((p) => (
              <button
                key={p.page}
                type="button"
                onClick={() => accessPage(p.page)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                  p.present
                    ? "border-[var(--line)] bg-[var(--panel)] text-[var(--text)] hover:border-[var(--cyan)]"
                    : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)] hover:opacity-90"
                }`}
              >
                <span dir="ltr" className="font-mono font-semibold">
                  Page #{p.page} ({p.label})
                </span>
                <span dir="ltr" className="font-mono font-bold">
                  {p.present ? `RAM Frame #${p.frame} ✔` : "On Disk (Present=0) ⚠"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p role="status" className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-2.5 text-sm font-medium text-[var(--callout-text)]">
        {pageMsg}
      </p>
    </div>
  );
}

export function StorageIOLab() {
  const [driveType, setDriveType] = useState("ssd");
  const [ioStep, setIoStep] = useState(0);

  const steps = [
    {
      threadA: "Running (يطلب read('video.mp4'))",
      threadB: "Ready (في الطابور)",
      device: "خامل",
      note: "التطبيق بدأ طلب قراءة ملف عبر System Call للنظام.",
    },
    {
      threadA: "Waiting / Blocked (يسيب المعالج!)",
      threadB: "Running (استغل الـ CPU فوراً!)",
      device:
        driveType === "ssd"
          ? "SSD Controller يقرأ البلوكات إلكترونياً (< 0.1ms) للـ Buffer"
          : "HDD يلف الأسطوانة ويحرك الإبرة الميكانيكية (~10ms) للـ Buffer",
      note: "بدل ما الـ CPU يقف في Busy Waiting، نقلنا الخيط A لـ Waiting وشغلنا الخيط B.",
    },
    {
      threadA: "Ready (وصل Hardware Interrupt ✔)",
      threadB: "Running / Ready",
      device: "اكتمل النقل في RAM Buffer",
      note: "أرسل الجهاز إشارة Interrupt للمعالج، فرجع الخيط A لطابور Ready ومعاه البيانات!",
    },
  ];

  const current = steps[ioStep];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-3.5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setDriveType("ssd")}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              driveType === "ssd"
                ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
            dir="ltr"
          >
            NVMe SSD (إلكتروني)
          </button>
          <button
            type="button"
            onClick={() => setDriveType("hdd")}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              driveType === "hdd"
                ? "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
            dir="ltr"
          >
            HDD (ميكانيكي)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIoStep((s) => (s + 1) % steps.length)}
          className="min-h-10 rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
          style={{
            background: "var(--cta-os-bg)",
            color: "var(--cta-os-text)",
          }}
        >
          {ioStep === steps.length - 1 ? "إعادة من البداية" : "الخطوة التالية في I/O"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-sm">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-2)] p-3.5">
          <p className="font-bold text-[var(--text)]" dir="ltr">Thread A (Video App)</p>
          <p className="mt-1.5 font-medium text-[var(--blue)]">{current.threadA}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-2)] p-3.5">
          <p className="font-bold text-[var(--text)]" dir="ltr">Thread B (Music / UI)</p>
          <p className="mt-1.5 font-medium text-[var(--green)]">{current.threadB}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-2)] p-3.5">
          <p className="font-bold text-[var(--text)]" dir="ltr">Driver + Buffer + Device</p>
          <p className="mt-1.5 font-medium text-[var(--amber)]">{current.device}</p>
        </div>
      </div>

      <p role="status" className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-2.5 text-sm font-medium text-[var(--callout-text)]">
        المرحلة {ioStep + 1} من {steps.length}: {current.note}
      </p>
    </div>
  );
}

export function SyscallTracerLab() {
  const [kind, setKind] = useState("syscall");
  const [step, setStep] = useState(0);

  const flows = {
    syscall: [
      { mode: "User Mode (Ring 3)", desc: "التطبيق ينفذ كوده العادي، ثم يستدعي read(fd, buf, 100)." },
      { mode: "Trap -> Kernel Mode (Ring 0)", desc: "تعليمة syscall تقلب Mode Bit إلى 0 وتنتقل لعنوان النواة." },
      { mode: "Kernel Mode (Ring 0)", desc: "النواة تفحص رقم الملف والصلاحيات وتطلب من Driver قراءة البيانات." },
      { mode: "Return -> User Mode (Ring 3)", desc: "المعالج يرجع الوضع إلى 1 ويعود للسطر التالي في تطبيقك بالبيانات." },
    ],
    interrupt: [
      { mode: "User Mode (Ring 3)", desc: "التطبيق يحسب أرقام في حلقة عادية بدون ما يطلب أي خدمة." },
      { mode: "Async Hardware Interrupt", desc: "كارت الشبكة أو المؤقت يرسل إشارة مقاطعة مفاجئة للمعالج." },
      { mode: "Kernel Mode (Ring 0)", desc: "المعالج يحفظ الموضع الحالي وينفذ Interrupt Handler في النواة." },
      { mode: "Resume -> User Mode (Ring 3)", desc: "بعد معالجة المقاطعة، يرجع الوضع لـ User Mode ويكمل التنفيذ." },
    ],
  };

  const currentFlow = flows[kind];
  const current = currentFlow[step];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-3.5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setKind("syscall");
              setStep(0);
            }}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              kind === "syscall"
                ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
          >
            System Call (متزامن)
          </button>
          <button
            type="button"
            onClick={() => {
              setKind("interrupt");
              setStep(0);
            }}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              kind === "interrupt"
                ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
          >
            Hardware Interrupt (غير متزامن)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % currentFlow.length)}
          className="min-h-10 rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
          style={{
            background: "var(--cta-os-bg)",
            color: "var(--cta-os-text)",
          }}
        >
          {step === currentFlow.length - 1 ? "إعادة التتبع" : "الخطوة التالية"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
        {currentFlow.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-xl border p-3 text-sm ${
              idx === step
                ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--muted)]"
            }`}
          >
            <p dir="ltr" className="font-mono text-sm font-bold">
              {idx + 1}. {item.mode}
            </p>
          </div>
        ))}
      </div>

      <p role="status" className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-2.5 text-sm font-medium text-[var(--callout-text)]">
        {current.desc}
      </p>
    </div>
  );
}

export function SyncDeadlockLab() {
  const [mutexEnabled, setMutexEnabled] = useState(false);
  const [balanceResult, setBalanceResult] = useState(null);

  const [lockAOwner, setLockAOwner] = useState(null);
  const [lockBOwner, setLockBOwner] = useState(null);
  const [p1WaitingFor, setP1WaitingFor] = useState(null);
  const [p2WaitingFor, setP2WaitingFor] = useState(null);
  const [lockOrdering, setLockOrdering] = useState(false);

  const runBalanceTest = () => {
    if (mutexEnabled) {
      setBalanceResult({
        final: 1300,
        ok: true,
        detail:
          "مع Mutex: T1 دخل Critical Section، قرأ 1000 وكتب 1100 ثم عمل unlock(). بعدها T2 دخل، قرأ 1100 وكتب 1300 ✔",
      });
    } else {
      setBalanceResult({
        final: 1100,
        ok: false,
        detail:
          "بدون Mutex (Race Condition!): T1 و T2 قرأوا 1000 مع بعض! T2 كتب 1200 وبعدين T1 كتب فوقه 1100 وضاعت 200 جنيه ✘",
      });
    }
  };

  const resetDeadlock = () => {
    setLockAOwner(null);
    setLockBOwner(null);
    setP1WaitingFor(null);
    setP2WaitingFor(null);
  };

  const acquire = (proc, lock) => {
    if (lockOrdering && proc === "P2" && lock === "B" && lockBOwner === null && lockAOwner !== "P2") {
      if (lockAOwner === null) {
        setLockAOwner("P2");
      } else {
        setP2WaitingFor("Lock A");
      }
      return;
    }

    if (lock === "A") {
      if (lockAOwner === null) setLockAOwner(proc);
      else if (lockAOwner !== proc) {
        if (proc === "P1") setP1WaitingFor("Lock A");
        else setP2WaitingFor("Lock A");
      }
    } else {
      if (lockBOwner === null) setLockBOwner(proc);
      else if (lockBOwner !== proc) {
        if (proc === "P1") setP1WaitingFor("Lock B");
        else setP2WaitingFor("Lock B");
      }
    }
  };

  const isDeadlocked =
    lockAOwner === "P1" &&
    lockBOwner === "P2" &&
    p1WaitingFor === "Lock B" &&
    p2WaitingFor === "Lock A";

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-[var(--text)]">
            1) محاكاة الـ Race Condition vs Mutex (الرصيد الابتدائي = 1000)
          </h4>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-1.5 text-sm font-semibold text-[var(--text)]">
            <input
              type="checkbox"
              checked={mutexEnabled}
              onChange={(e) => {
                setMutexEnabled(e.target.checked);
                setBalanceResult(null);
              }}
              className="h-4 w-4 accent-[var(--cyan)]"
            />
            <span>تفعيل حماية الـ Mutex</span>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={runBalanceTest}
            className="min-h-10 rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
            style={{
              background: "var(--cta-os-bg)",
              color: "var(--cta-os-text)",
            }}
          >
            نفّذ T1 (+100) و T2 (+200) بالتزامن
          </button>
          {balanceResult && (
            <span
              className={`rounded-lg border px-3 py-1.5 text-sm font-bold ${
                balanceResult.ok
                  ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                  : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
              }`}
              dir="ltr"
            >
              Final Balance = {balanceResult.final} (Expected 1300)
            </span>
          )}
        </div>
        {balanceResult && (
          <p className="mt-2.5 text-sm font-medium text-[var(--text-body)]">{balanceResult.detail}</p>
        )}
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-[var(--text)]">
              2) مختبر الـ Deadlock: اصنع الجمود ثم امنعه!
            </h4>
            <p className="text-sm text-[var(--muted)]">
              جرّب تخلي P1 يمسك Lock A و P2 يمسك Lock B، وبعدين كل واحد يطلب قفل التاني.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1.5 text-sm font-semibold text-[var(--success-text)]">
              <input
                type="checkbox"
                checked={lockOrdering}
                onChange={(e) => {
                  setLockOrdering(e.target.checked);
                  resetDeadlock();
                }}
                className="h-4 w-4 accent-[var(--green)]"
              />
              <span>فرض Lock Ordering (منع الجمود)</span>
            </label>
            <button
              type="button"
              onClick={resetDeadlock}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1.5 text-sm font-medium text-[var(--text)] hover:border-[var(--cyan)]"
            >
              <ResetIcon className="h-4 w-4" />
              <span>إعادة</span>
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 text-sm">
          <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--panel)] p-3.5 space-y-2.5">
            <p dir="ltr" className="font-bold text-[var(--blue)]">Process 1 (P1)</p>
            <p className="text-[var(--text-body)]">
              يمتلك:{" "}
              <strong dir="ltr" className="text-[var(--text)]">
                {[lockAOwner === "P1" && "Lock A", lockBOwner === "P1" && "Lock B"]
                  .filter(Boolean)
                  .join(", ") || "لا شيء"}
              </strong>{" "}
              | ينتظر: <strong dir="ltr" className="text-[var(--danger-text)]">{p1WaitingFor || "لا شيء"}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => acquire("P1", "A")}
                className="min-h-9 rounded-lg border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-3 py-1.5 font-semibold text-[var(--pill-active-text)] hover:opacity-90"
              >
                P1 يطلب Lock A
              </button>
              <button
                type="button"
                onClick={() => acquire("P1", "B")}
                className="min-h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1.5 font-semibold text-[var(--blue)] hover:border-[var(--cyan)]"
              >
                P1 يطلب Lock B
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--pill-active-border)] bg-[var(--panel)] p-3.5 space-y-2.5">
            <p dir="ltr" className="font-bold text-[var(--violet)]">Process 2 (P2)</p>
            <p className="text-[var(--text-body)]">
              يمتلك:{" "}
              <strong dir="ltr" className="text-[var(--text)]">
                {[lockAOwner === "P2" && "Lock A", lockBOwner === "P2" && "Lock B"]
                  .filter(Boolean)
                  .join(", ") || "لا شيء"}
              </strong>{" "}
              | ينتظر: <strong dir="ltr" className="text-[var(--danger-text)]">{p2WaitingFor || "لا شيء"}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => acquire("P2", "B")}
                className="min-h-9 rounded-lg border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] px-3 py-1.5 font-semibold text-[var(--pill-active-text)] hover:opacity-90"
              >
                {lockOrdering ? "P2 يطلب Lock A أولاً (بالترتيب)" : "P2 يطلب Lock B"}
              </button>
              <button
                type="button"
                onClick={() => acquire("P2", "A")}
                className="min-h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1.5 font-semibold text-[var(--violet)] hover:border-[var(--cyan)]"
              >
                P2 يطلب Lock A
              </button>
            </div>
          </div>
        </div>

        <div
          role="status"
          className={`mt-3 rounded-xl border px-3.5 py-2.5 text-sm font-semibold ${
            isDeadlocked
              ? "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
              : "border-[var(--line)] bg-[var(--panel)] text-[var(--text-body)]"
          }`}
        >
          {isDeadlocked
            ? "🚨 حصل DEADLOCK! تحققت الشروط الأربعة: Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait (P1 مستني P2، و P2 مستني P1 للأبد!)."
            : lockOrdering
              ? "✔ Lock Ordering مفعل: كل العمليات بتطلب Lock A الأول، فكسرنا شرط Circular Wait ومستحيل يحصل Deadlock."
              : "الحالة طبيعية حالياً. جرّب سيناريو التعارض بين P1 و P2."}
        </div>
      </div>
    </div>
  );
}
