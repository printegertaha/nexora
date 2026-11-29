"use client";

import { useEffect, useState } from "react";
import { PauseIcon, PlayIcon, ResetIcon, StepForwardIcon } from "@/components/Icons";

const PROCESS_THREADS = [
  {
    id: "ui",
    name: "UI Thread (TID 1)",
    role: "يرسم الواجهة ويستجيب لضغطات الكيبورد والماوس 60 مرة في الثانية.",
    pc: "0x00402200",
    stackTop: "0x7FFA0010 (renderFrame -> drawText)",
    regs: "RAX=60, RBX=1920, RSP=0x7FFA0010",
    state: "Running",
  },
  {
    id: "network",
    name: "Network Thread (TID 2)",
    role: "بيجيب البيانات والتحديثات من السيرفر في الخلفية من غير ما يجمد الشاشة.",
    pc: "0x00409B40",
    stackTop: "0x7FF50080 (fetchUpdate -> recvSocket)",
    regs: "RAX=0, RCX=4096, RSP=0x7FF50080",
    state: "Waiting (I/O)",
  },
  {
    id: "autosave",
    name: "AutoSave Thread (TID 3)",
    role: "بيقرأ نص المشروع من الـ Heap المشترك ويحفظ نسخة احتياطية كل مدة.",
    pc: "0x0040D118",
    stackTop: "0x7FF10040 (serializeDoc -> writeFile)",
    regs: "RAX=1, RDX=1280, RSP=0x7FF10040",
    state: "Ready",
  },
];

export function ThreadInspectorLab() {
  const [selectedId, setSelectedId] = useState("ui");
  const [mappingModel, setMappingModel] = useState("one-to-one");
  const [blockingIo, setBlockingIo] = useState(false);

  const selected =
    PROCESS_THREADS.find((t) => t.id === selectedId) || PROCESS_THREADS[0];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
          <div>
            <p dir="ltr" lang="en" className="text-sm font-bold text-[var(--text)]">
              Process: Code Editor (PID 5100)
            </p>
            <p className="text-sm text-[var(--muted)]">
              اضغط على أي Thread جوا العملية عشان تشوف الخاص بيه والمشترك.
            </p>
          </div>
          <span className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] px-3 py-1 text-sm font-semibold text-[var(--blue)]" dir="ltr">
            Shared Address Space
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {PROCESS_THREADS.map((t) => {
              const active = t.id === selectedId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-start transition-colors ${
                    active
                      ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                      : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--blue)]"
                  }`}
                >
                  <span dir="ltr" lang="en" className="text-sm font-bold">
                    {t.name}
                  </span>
                  <span
                    dir="ltr"
                    lang="en"
                    className={`text-sm ${active ? "opacity-85" : "text-[var(--muted)]"}`}
                  >
                    {t.state}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--callout-border)] bg-[var(--callout-bg)] p-3.5">
              <p className="text-sm font-bold text-[var(--cyan)]">
                خاص بهذا الـ <span dir="ltr" lang="en">Thread</span> فقط
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-body)]">
                <li>
                  <strong className="text-[var(--text)]">الدور:</strong> {selected.role}
                </li>
                <li dir="ltr">
                  <strong className="text-[var(--text)]">PC:</strong>{" "}
                  <span className="font-mono text-[var(--blue)]">{selected.pc}</span>
                </li>
                <li dir="ltr">
                  <strong className="text-[var(--text)]">Stack:</strong>{" "}
                  <span className="font-mono text-[var(--blue)]">{selected.stackTop}</span>
                </li>
                <li dir="ltr">
                  <strong className="text-[var(--text)]">Registers:</strong>{" "}
                  <span className="font-mono text-[var(--blue)]">{selected.regs}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3.5">
              <p className="text-sm font-bold text-[var(--success-text)]">
                مشترك مع كل خيوط العملية
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[var(--success-text)]">
                <li dir="ltr">• Code Section (Executable Instructions)</li>
                <li dir="ltr">• Global &amp; Static Data</li>
                <li dir="ltr">• Heap (Document Buffer &amp; Objects)</li>
                <li dir="ltr">• Open Files &amp; Network Sockets</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-[var(--text)]">
            تجربة Blocking I/O في نماذج الربط
          </h4>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMappingModel("many-to-one")}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                mappingModel === "many-to-one"
                  ? "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
              }`}
            >
              Many-to-One
            </button>
            <button
              type="button"
              onClick={() => setMappingModel("one-to-one")}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                mappingModel === "one-to-one"
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
              }`}
            >
              One-to-One (الحديث)
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setBlockingIo((b) => !b)}
            className="min-h-10 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
          >
            {blockingIo ? "إنهاء طلب الـ I/O" : "خيط 2 يطلب Blocking I/O الآن"}
          </button>
          <span className="text-sm font-medium text-[var(--text-body)]">
            {!blockingIo
              ? "كل الخيوط التلاتة قابلة للتنفيذ."
              : mappingModel === "many-to-one"
                ? "⚠ في Many-to-One: الـ Kernel شايف خيط واحد فقط، فالعملية كلها (بما فيها UI Thread!) وقفت!"
                : "✔ في One-to-One: خيط 2 بس وقف في Waiting، وخيط الواجهة وخيط الحفظ شغالين عادي حتى على أنوية متعددة!"}
          </span>
        </div>
      </div>
    </div>
  );
}

const TS_TASKS = [
  {
    id: "T1",
    label: "Browser",
    color: "border-[var(--callout-border)] bg-[var(--callout-bg)] text-[var(--callout-text)]",
  },
  {
    id: "T2",
    label: "Editor",
    color: "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]",
  },
  {
    id: "T3",
    label: "Music",
    color: "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]",
  },
];

export function TimeSharingLab() {
  const [quantum, setQuantum] = useState(2);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [queue, setQueue] = useState(["T1", "T2", "T3"]);
  const [activeId, setActiveId] = useState("T1");
  const [sliceUsed, setSliceUsed] = useState(0);
  const [switches, setSwitches] = useState(0);
  const [timeline, setTimeline] = useState([]);

  const stepSimulation = () => {
    setTick((t) => t + 1);
    setTimeline((prev) => [...prev.slice(-17), activeId]);

    const nextSlice = sliceUsed + 1;
    if (nextSlice >= quantum) {
      const remainingQueue = queue.filter((id) => id !== activeId);
      const nextQueue = [...remainingQueue, activeId];
      const nextActive = nextQueue[0];
      setQueue(nextQueue);
      setActiveId(nextActive);
      setSliceUsed(0);
      setSwitches((s) => s + 1);
    } else {
      setSliceUsed(nextSlice);
    }
  };

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(stepSimulation, 650);
    return () => window.clearInterval(timer);
  });

  const reset = () => {
    setRunning(false);
    setTick(0);
    setQueue(["T1", "T2", "T3"]);
    setActiveId("T1");
    setSliceUsed(0);
    setSwitches(0);
    setTimeline([]);
  };

  const activeTask = TS_TASKS.find((t) => t.id === activeId);
  const overheadPct =
    tick > 0 ? Math.min(45, Math.round((switches / (tick + switches)) * 100)) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
            style={{
              background: "var(--cta-os-bg)",
              color: "var(--cta-os-text)",
            }}
          >
            {running ? (
              <>
                <PauseIcon className="h-4 w-4" />
                <span>إيقاف مؤقت</span>
              </>
            ) : (
              <>
                <PlayIcon className="h-4 w-4" />
                <span>تشغيل</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={stepSimulation}
            disabled={running}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-45 hover:border-[var(--cyan)]"
          >
            <StepForwardIcon className="h-4 w-4" />
            <span>خطوة (1 tick)</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm font-medium text-[var(--text-body)] hover:border-[var(--cyan)]"
          >
            <ResetIcon className="h-4 w-4" />
            <span>إعادة</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="ts-quantum" className="text-sm font-semibold text-[var(--text)]">
            Time Quantum: <span dir="ltr" className="font-mono text-[var(--cyan)]">{quantum}</span>
          </label>
          <input
            id="ts-quantum"
            type="range"
            min="1"
            max="4"
            value={quantum}
            onChange={(e) => {
              setQuantum(Number(e.target.value));
              setSliceUsed(0);
            }}
            className="accent-[var(--cyan)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
        <div className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-4">
          <p className="font-bold text-[var(--success-text)]" dir="ltr">Single CPU Core (Core 0)</p>
          <div className="mt-2 flex items-center justify-between rounded-lg border border-[var(--success-border)] bg-[var(--panel)] px-3 py-2.5">
            <span dir="ltr" className="font-bold text-[var(--text)]">
              {activeTask?.id} — {activeTask?.label}
            </span>
            <span dir="ltr" className="font-mono font-bold text-[var(--green)]">
              {sliceUsed}/{quantum}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <p className="font-bold text-[var(--text)]" dir="ltr">Ready Queue</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {queue
              .filter((id) => id !== activeId)
              .map((id) => {
                const task = TS_TASKS.find((t) => t.id === id);
                return (
                  <span
                    key={id}
                    dir="ltr"
                    className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1.5 font-semibold text-[var(--text)]"
                  >
                    {task?.id} ({task?.label})
                  </span>
                );
              })}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
          <p className="font-bold text-[var(--text)]">إحصائيات التبديل</p>
          <p className="mt-1.5 text-[var(--text-body)]">
            الخطوات (Ticks): <strong dir="ltr" className="text-[var(--text)]">{tick}</strong>
          </p>
          <p className="text-[var(--text-body)]">
            عدد الـ Context Switches: <strong dir="ltr" className="text-[var(--text)]">{switches}</strong>{" "}
            <span className="text-[var(--muted)]">(~{overheadPct}% overhead)</span>
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
        <p className="mb-2 text-sm font-bold text-[var(--text)]">
          الخط الزمني للتنفيذ (<span dir="ltr">Timeline — 1 Core</span>)
        </p>
        {timeline.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">اضغط «تشغيل» أو «خطوة» لمشاهدة توزيع الشرائح الزمنية.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {timeline.map((id, idx) => {
              const task = TS_TASKS.find((t) => t.id === id);
              return (
                <span
                  key={idx}
                  className={`inline-flex h-8 min-w-10 items-center justify-center rounded-md border px-2 text-sm font-bold ${task?.color}`}
                >
                  {id}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const MC_THREADS = [
  { id: "B-1", app: "Browser UI", type: "task" },
  { id: "B-2", app: "Browser JS", type: "task" },
  { id: "E-1", app: "Code Editor", type: "task" },
  { id: "M-1", app: "Music Audio", type: "task" },
  { id: "OS-Sched", app: "OS Kernel / I/O", type: "kernel" },
];

export function MultiCoreLab() {
  const [cores, setCores] = useState(4);
  const [mode, setMode] = useState("smp");
  const [offset, setOffset] = useState(0);

  const assignCore = (coreIndex) => {
    if (mode === "amp") {
      if (coreIndex === 0) {
        return {
          title: "OS Kernel & Scheduler (Master)",
          badge: "إدارة النظام وتوزيع المهام",
          isMaster: true,
        };
      }
      const workers = MC_THREADS.filter((t) => t.type === "task");
      const chosen = workers[(coreIndex - 1 + offset) % workers.length];
      return {
        title: `${chosen.id} — ${chosen.app}`,
        badge: "Worker Core",
        isMaster: false,
      };
    }

    const chosen = MC_THREADS[(coreIndex + offset) % MC_THREADS.length];
    return {
      title: `${chosen.id} — ${chosen.app}`,
      badge: "Peer Core (OS + Tasks)",
      isMaster: false,
    };
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[var(--text)]">عدد الأنوية:</span>
          {[1, 2, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCores(n)}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                cores === n
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
              }`}
              dir="ltr"
            >
              {n} {n === 1 ? "Core" : "Cores"}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("smp")}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              mode === "smp"
                ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
          >
            SMP (متماثل)
          </button>
          <button
            type="button"
            onClick={() => setMode("amp")}
            className={`min-h-9 rounded-lg border px-3 py-1.5 text-sm font-semibold ${
              mode === "amp"
                ? "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]"
                : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)]"
            }`}
          >
            AMP (نموذج كلاسيكي)
          </button>
          <button
            type="button"
            onClick={() => setOffset((o) => o + 1)}
            className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-[var(--panel)] px-3 py-1.5 text-sm font-semibold text-[var(--blue)] hover:border-[var(--cyan)]"
          >
            <StepForwardIcon className="h-4 w-4" />
            <span>تقدم دورة</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: cores }).map((_, idx) => {
          const info = assignCore(idx);
          return (
            <div
              key={idx}
              className={`rounded-xl border p-4 ${
                info.isMaster
                  ? "border-[var(--warn-border)] bg-[var(--warn-bg)]"
                  : "border-[var(--callout-border)] bg-[var(--panel)]"
              }`}
            >
              <div className="flex items-center justify-between text-sm">
                <span dir="ltr" className="font-bold text-[var(--text)]">
                  Core {idx}
                </span>
                <span dir="ltr" className="text-[var(--muted)]">
                  {info.badge}
                </span>
              </div>
              <p dir="ltr" className="mt-2 font-mono text-sm font-bold text-[var(--cyan)]">
                {info.title}
              </p>
            </div>
          );
        })}
      </div>

      <p className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] px-4 py-2.5 text-sm text-[var(--text-body)]">
        {mode === "amp" && cores === 1
          ? "في نواة واحدة، نفس النواة تدير النظام وتنفذ المهام بالتناوب. زوّد لـ 2 أو 4 أنوية لرؤية Master-Worker في AMP الكلاسيكي."
          : mode === "amp"
            ? "نموذج AMP الكلاسيكي (نموذج معماري متخصص): Core 0 محجوز لإدارة الـ OS والجدولة، والأنوية التانية تنفذ المهام المرسلة منه."
            : `نموذج SMP على ${cores} ${cores === 1 ? "نواة" : "أنوية"}: كل الأنوية متكافئة وتقدر تنفذ الخيوط بالتوازي الحقيقي (${cores} Threads في نفس اللحظة).`}
      </p>
    </div>
  );
}
