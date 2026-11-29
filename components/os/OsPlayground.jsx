"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  APP_CATALOG,
  KERNEL_RAM_MB,
  QUANTUM_MAX_MS,
  QUANTUM_MIN_MS,
  QUANTUM_STEP_MS,
  TOTAL_RAM_MB,
  appendLogEvent,
  configurePlayground,
  createInitialPlaygroundState,
  formatQuantumArabic,
  formatQuantumLabel,
  getSliceStepMs,
  startApplication,
  stepPlayground,
  stopApplication,
  triggerEditorDiskSave,
} from "@/lib/playgroundEngine";
import {
  PauseIcon,
  PlayIcon,
  ResetIcon,
  StepForwardIcon,
} from "@/components/Icons";

const SPEED_FACTOR = {
  slow: 1.5,
  normal: 1.0,
  fast: 0.6,
};

const QUICK_TOPICS = [
  { slug: "program-vs-process", title: "Program vs Process" },
  { slug: "what-is-a-thread", title: "Threads & Shared Space" },
  { slug: "multitasking-and-time-sharing", title: "Time Sharing & Quantum" },
  { slug: "smp-architecture", title: "SMP vs AMP" },
  { slug: "virtual-memory-and-paging", title: "Virtual Memory & Paging" },
  { slug: "system-calls-and-modes", title: "System Calls & Interrupts" },
  { slug: "deadlock-and-prevention", title: "Mutex & Deadlocks" },
];

function getClockTime() {
  return new Date().toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function createDefaultPlaygroundState() {
  let init = createInitialPlaygroundState();
  init = startApplication(init, "browser");
  init = startApplication(init, "editor");
  init = startApplication(init, "audio");
  init = stepPlayground(init);
  return init;
}

export function OsPlayground() {
  const [sim, setSim] = useState(createDefaultPlaygroundState);
  const [autoPlay, setAutoPlay] = useState(true);
  const [speed, setSpeed] = useState("normal");

  const tickIntervalMs = Math.max(
    140,
    Math.round(getSliceStepMs(sim.quantum) * (SPEED_FACTOR[speed] || 1.0))
  );

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setSim((prev) => stepPlayground(prev, getClockTime()));
    }, tickIntervalMs);
    return () => window.clearInterval(timer);
  }, [autoPlay, tickIntervalMs]);

  const handleTogglePlay = () => {
    const nextPlay = !autoPlay;
    setAutoPlay(nextPlay);
    setSim((prev) =>
      appendLogEvent(prev, {
        bold: "المحاكاة",
        text: nextPlay ? "اشتغلت تلقائياً." : "اتوقفت مؤقتاً.",
        time: getClockTime(),
      })
    );
  };

  const handleReset = () => {
    const time = getClockTime();
    let fresh = createInitialPlaygroundState();
    fresh = startApplication(fresh, "browser", time);
    fresh = startApplication(fresh, "editor", time);
    fresh = startApplication(fresh, "audio", time);
    fresh = stepPlayground(fresh, time);
    fresh = appendLogEvent(fresh, {
      bold: "إعادة ضبط",
      text: "رجعنا لإعدادات البداية (2 Cores · SMP · 800 ms).",
      time,
    });
    setSim(fresh);
    setAutoPlay(true);
  };

  const activeProcesses = Object.values(sim.processes).filter(
    (p) => p.status !== "terminated"
  );
  const usedAppRamMb = activeProcesses.reduce((sum, p) => sum + p.ramMb, 0);
  const totalUsedRamMb = KERNEL_RAM_MB + usedAppRamMb;

  const allThreads = Object.values(sim.threads);
  const waitingThreads = allThreads.filter((t) => t.state === "Waiting");
  const terminatedThreads = allThreads.filter((t) => t.state === "Terminated");

  const threadStateClass = (state) => {
    switch (state) {
      case "Running":
        return "border-[var(--running-border)] bg-[var(--running-bg)] text-[var(--running-text)] font-semibold";
      case "Ready":
        return "border-[var(--line-strong)] bg-[var(--panel-2)] text-[var(--text-body)]";
      case "Waiting":
        return "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]";
      default:
        return "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--muted)]";
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-5 sm:px-6 lg:px-8 space-y-5">
      {/* Intro Strip */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="studio-hero lg:col-span-8 xl:col-span-9 rounded-[20px] p-6 relative overflow-hidden">
          <p className="text-sm font-bold tracking-wide text-[var(--cyan)]">
            من البرنامج لحد الأنوية
          </p>
          <h1 className="heading-balance mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl">
            شغّل برامجك… وشوف المعالج بيوزّع الشغل إزاي
          </h1>
          <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-[var(--text-body)]">
            افتح المتصفح ومحرر الأكواد ومشغل الصوت. غيّر عدد الأنوية، وراقب الـ{" "}
            <strong className="text-[var(--text)]" dir="ltr">Threads</strong> وهي بتدخل طابور الانتظار وتتوزّع على الـ{" "}
            <strong className="text-[var(--text)]" dir="ltr">Cores</strong> قدام عينك.
          </p>
        </div>

        <aside className="studio-panel lg:col-span-4 xl:col-span-3 flex flex-col justify-center gap-2 rounded-[20px] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--cyan)]">الفكرة في جملة</span>
            <span
              dir="ltr"
              className="rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-0.5 font-mono text-sm text-[var(--text)]"
            >
              Tick {sim.tick}
            </span>
          </div>
          <p className="text-base leading-relaxed text-[var(--text-body)]">
            البرنامج وهو شغال اسمه <strong className="text-[var(--text)]" dir="ltr">Process</strong>، وجواه مسارات تنفيذ اسمها{" "}
            <strong className="text-[var(--text)]" dir="ltr">Threads</strong>. نظام التشغيل بينظّم مين يشتغل، والمعالج ينفّذ.
          </p>
        </aside>
      </section>

      {/* Control Bar */}
      <section
        aria-label="إعدادات المحاكاة"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-3.5 sm:p-4 shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-medium text-[var(--muted)]">عدد الأنوية</span>
          <div className="flex gap-1 rounded-[13px] border border-[var(--line)] bg-[var(--panel-inset)] p-1">
            {[1, 2, 4].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() =>
                  setSim((prev) =>
                    configurePlayground(prev, { coreCount: count }, getClockTime())
                  )
                }
                dir="ltr"
                className={`rounded-[9px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                  sim.coreCount === count
                    ? "border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                }`}
              >
                {count} {count === 1 ? "Core" : "Cores"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-medium text-[var(--muted)]">تعدد المعالجات</span>
          <div className="flex gap-1 rounded-[13px] border border-[var(--line)] bg-[var(--panel-inset)] p-1">
            {[
              { id: "smp", label: "SMP" },
              { id: "amp", label: "AMP" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() =>
                  setSim((prev) =>
                    configurePlayground(prev, { mode: m.id }, getClockTime())
                  )
                }
                dir="ltr"
                className={`rounded-[9px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                  sim.mode === m.id
                    ? "border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-[var(--muted)]">تقسيم الوقت</span>
          <div className="flex gap-1 rounded-[13px] border border-[var(--line)] bg-[var(--panel-inset)] p-1">
            <button
              type="button"
              onClick={() =>
                setSim((prev) =>
                  configurePlayground(prev, { timeSharing: true }, getClockTime())
                )
              }
              className={`rounded-[9px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                sim.timeSharing
                  ? "border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
              }`}
            >
              Time Sharing: ON
            </button>
            <button
              type="button"
              onClick={() =>
                setSim((prev) =>
                  configurePlayground(prev, { timeSharing: false }, getClockTime())
                )
              }
              className={`rounded-[9px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                !sim.timeSharing
                  ? "border border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
              }`}
            >
              OFF
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <label htmlFor="pg-quantum" dir="ltr" className="font-medium">
              Quantum
            </label>
            <span dir="ltr" className="font-mono text-xs text-[var(--muted)]">
              4 ms
            </span>
            <input
              id="pg-quantum"
              type="range"
              min={QUANTUM_MIN_MS}
              max={QUANTUM_MAX_MS}
              step={QUANTUM_STEP_MS}
              value={sim.quantum}
              aria-valuetext={formatQuantumArabic(sim.quantum)}
              onChange={(e) =>
                setSim((prev) =>
                  configurePlayground(
                    prev,
                    { quantum: Number(e.target.value) },
                    getClockTime()
                  )
                )
              }
              className="w-32 accent-[var(--cyan)]"
            />
            <span dir="ltr" className="font-mono text-xs text-[var(--muted)]">
              1.5 s
            </span>
            <strong
              dir="ltr"
              className="min-w-[4.25rem] rounded-lg border border-[var(--line)] bg-[var(--panel-inset)] px-2 py-0.5 text-center font-mono text-sm text-[var(--cyan)]"
            >
              {formatQuantumLabel(sim.quantum)}
            </strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-[var(--cta-os-text)]"
            style={{ background: "var(--cta-os-bg)" }}
          >
            {autoPlay ? (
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
            disabled={autoPlay}
            onClick={() => setSim((prev) => stepPlayground(prev, getClockTime()))}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-45 hover:border-[var(--cyan)]"
          >
            <StepForwardIcon className="h-4 w-4" />
            <span>خطوة</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] px-3 py-2 text-sm font-semibold text-[var(--text-body)] hover:border-[var(--line-strong)]"
          >
            <ResetIcon className="h-4 w-4" />
            <span>إعادة ضبط</span>
          </button>

          <div className="flex rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-0.5 text-sm">
            {[
              { id: "slow", label: "بطيء" },
              { id: "normal", label: "عادي" },
              { id: "fast", label: "سريع" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpeed(s.id)}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  speed === s.id
                    ? "bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main 2-column Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* PRIMARY COLUMN */}
        <div className="lg:col-span-8 space-y-5 min-w-0">
          {/* Applications */}
          <section className="studio-panel rounded-[20px] p-5">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">
                  البرامج اللي شغّالة
                </h2>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  كل كارت بيمثل <span dir="ltr">Process</span> مستقل، وجواه <span dir="ltr">Threads</span> بتنفّذ مهام مختلفة.
                </p>
              </div>
              <span className="rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-semibold text-[var(--text)]">
                {activeProcesses.length} Processes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {APP_CATALOG.map((app) => {
                const proc = sim.processes[app.id];
                const isAlive =
                  proc && (proc.status === "running" || proc.status === "paused");
                const appThreads = allThreads.filter((t) => t.appId === app.id);

                return (
                  <article
                    key={app.id}
                    className={`rounded-2xl border p-3.5 transition-all ${
                      isAlive
                        ? "border-[var(--line-strong)] bg-[var(--panel-2)]"
                        : "border-[var(--line)] bg-[var(--panel-inset)] opacity-60"
                    }`}
                  >
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--panel)] text-lg"
                        aria-hidden="true"
                      >
                        {app.icon}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold text-[var(--text)]">
                          {app.nameAr}
                        </h3>
                        <p dir="ltr" className="text-sm text-[var(--muted)]">
                          {app.name}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={Boolean(isAlive)}
                        aria-label={
                          isAlive ? `إغلاق ${app.nameAr}` : `تشغيل ${app.nameAr}`
                        }
                        onClick={() => {
                          const time = getClockTime();
                          if (isAlive) {
                            setSim((prev) => stopApplication(prev, app.id, time));
                          } else {
                            setSim((prev) => startApplication(prev, app.id, time));
                          }
                        }}
                        className={`mr-auto flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                          isAlive
                            ? "justify-end bg-[var(--green)]"
                            : "justify-start bg-[var(--line-strong)]"
                        }`}
                      >
                        <span className="h-4 w-4 rounded-full bg-white shadow-xs" />
                      </button>
                    </div>

                    <div className="mb-2 flex items-center justify-between text-sm text-[var(--muted)]">
                      <span dir="ltr">Threads</span>
                      <strong dir="ltr" className="text-[var(--text)]">
                        {isAlive ? appThreads.length : 0} / {app.threads.length}
                      </strong>
                    </div>

                    <div className="flex min-h-8 flex-wrap gap-1.5">
                      {!isAlive ? (
                        <span className="rounded-lg border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 text-sm text-[var(--muted)]">
                          متوقف (على SSD)
                        </span>
                      ) : (
                        appThreads.map((t) => (
                          <span
                            key={t.id}
                            dir="ltr"
                            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-sm transition-colors ${threadStateClass(
                              t.state
                            )}`}
                          >
                            {t.state === "Running" && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[var(--running-border)]"
                              />
                            )}
                            <span>
                              {t.short}
                              {t.state === "Running" && t.coreId !== null
                                ? ` · C${t.coreId + 1}`
                                : t.state === "Waiting"
                                  ? " · Wait"
                                  : ""}
                            </span>
                          </span>
                        ))
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5 text-sm">
                      <span dir="ltr" className="font-mono text-[var(--muted)]">
                        RAM: {isAlive ? (app.ramMb / 1024).toFixed(2) : "0.00"} GB
                      </span>
                      <span dir="ltr" className="font-mono text-xs text-[var(--muted)]">
                        PID {app.pid}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* CPU Shell */}
          <section className="studio-panel rounded-[20px] p-5">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">
                  المعالج CPU — ساحة التنفيذ
                </h2>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  كل Core ينفّذ Thread واحدة في نفس اللحظة في المحاكاة التعليمية دي.
                </p>
              </div>
              <span
                dir="ltr"
                className="rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-semibold text-[var(--text)]"
              >
                {sim.mode === "smp" ? "Symmetric · SMP" : "Master / Workers · AMP"}
              </span>
            </div>

            <div className="rounded-[18px] border border-[var(--line-strong)] bg-[var(--panel-inset)] p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] text-sm font-extrabold text-[var(--blue)]">
                    CPU
                  </div>
                  <div>
                    <b className="text-base text-[var(--text)]" dir="ltr">Processor</b>
                    <span className="block text-sm text-[var(--muted)]">
                      {sim.mode === "smp"
                        ? "الأنوية متساوية وبتاخد شغل من نفس الطابور"
                        : sim.coreCount === 1
                          ? "نواة واحدة تدير وتنفذ بالتناوب"
                          : "Core 1 للتنسيق والجدولة (Master)، والباقي للتنفيذ (Workers)"}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1 text-sm font-semibold text-[var(--text)]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      autoPlay ? "bg-[var(--green)]" : "bg-[var(--amber)]"
                    }`}
                  />
                  <span>{autoPlay ? "نشط" : "متوقف مؤقتاً"}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {sim.cores.slice(0, sim.coreCount).map((core) => {
                  const isMasterAmp =
                    sim.mode === "amp" && sim.coreCount > 1 && core.id === 0;
                  const runningThread = core.threadId
                    ? sim.threads[core.threadId]
                    : null;
                  const parentApp = runningThread
                    ? APP_CATALOG.find((a) => a.id === runningThread.appId)
                    : null;
                  const isBusy = Boolean(runningThread || isMasterAmp);
                  const slicePct = isMasterAmp
                    ? 100
                    : runningThread
                      ? Math.min(
                          100,
                          Math.max(
                            14,
                            Math.round(((core.sliceMs || 0) / sim.quantum) * 100)
                          )
                        )
                      : 0;

                  return (
                    <div
                      key={core.id}
                      className={`relative overflow-hidden rounded-[13px] border p-3.5 transition-all ${
                        isMasterAmp
                          ? "border-[var(--warn-border)] bg-[var(--warn-bg)]"
                          : isBusy
                            ? "core-busy-bar border-[var(--running-border)] bg-[var(--panel)]"
                            : "border-[var(--line)] bg-[var(--panel)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span dir="ltr" className="font-extrabold text-[var(--text)]">
                          Core {core.id + 1}
                        </span>
                        <span
                          dir="ltr"
                          className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${
                            isMasterAmp
                              ? "border border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]"
                              : isBusy
                                ? "border border-[var(--running-border)] bg-[var(--running-bg)] text-[var(--running-text)]"
                                : "border border-[var(--line)] bg-[var(--panel-2)] text-[var(--muted)]"
                          }`}
                        >
                          {isMasterAmp
                            ? "Master"
                            : isBusy
                              ? "Running"
                              : "Idle"}
                        </span>
                      </div>

                      <div className="mt-3 flex min-h-14 flex-col items-center justify-center gap-1 text-center">
                        {isMasterAmp ? (
                          <>
                            <span className="text-xl" aria-hidden="true">⚙️</span>
                            <b className="text-sm text-[var(--warn-text)]">نظام التشغيل (OS)</b>
                            <small className="text-sm text-[var(--warn-text)]">تنظيم وجدولة</small>
                          </>
                        ) : runningThread && parentApp ? (
                          <>
                            <span className="text-xl" aria-hidden="true">{parentApp.icon}</span>
                            <b className="max-w-full truncate text-sm text-[var(--text)]">
                              {parentApp.nameAr} (PID {parentApp.pid})
                            </b>
                            <small dir="ltr" className="font-mono text-sm text-[var(--running-text)]">
                              {runningThread.short} · {runningThread.role}
                            </small>
                          </>
                        ) : (
                          <span className="text-sm text-[var(--muted)]">
                            في انتظار Thread
                          </span>
                        )}
                      </div>

                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--panel-2)]">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${slicePct}%`,
                            background: isMasterAmp
                              ? "var(--amber)"
                              : "linear-gradient(90deg, var(--green), var(--cyan))",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--muted)]">
                <span>
                  Scheduler:{" "}
                  <strong className="text-[var(--text)]">
                    {sim.timeSharing
                      ? "Time Sharing · Round Robin"
                      : "تشغيل مستمر · بدون تبديل زمني"}
                  </strong>
                </span>
                <span>
                  زمن الشريحة:{" "}
                  <strong className="text-[var(--text)]">
                    {formatQuantumArabic(sim.quantum)}
                  </strong>
                </span>
                <span>
                  الأنوية النشطة:{" "}
                  <strong className="text-[var(--text)]">{sim.coreCount}</strong>
                </span>
              </div>

              {/* Queues */}
              <div className="mt-4 space-y-3">
                <div className="rounded-[13px] border border-dashed border-[var(--line-strong)] bg-[var(--panel)] p-3.5">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-bold text-[var(--text)]">
                      ⏳ <span dir="ltr">Ready Queue</span> — طابور الـ Threads الجاهزة
                    </span>
                    <span className="text-[var(--muted)]">
                      {sim.readyQueue.length} منتظر
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sim.readyQueue.length === 0 ? (
                      <span className="text-sm text-[var(--muted)]">
                        مفيش Threads منتظرة — كل المتاح بيتنفّذ أو البرامج متوقفة.
                      </span>
                    ) : (
                      sim.readyQueue.map((tid) => {
                        const t = sim.threads[tid];
                        const app = APP_CATALOG.find((a) => a.id === t?.appId);
                        return (
                          <span
                            key={tid}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-medium text-[var(--text)]"
                          >
                            <span aria-hidden="true">{app?.icon}</span>
                            <span>{app?.nameAr}</span>
                            <span dir="ltr" className="text-[var(--blue)]">
                              · {t?.short}
                            </span>
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                  <div className="rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] p-3">
                    <p className="font-bold text-[var(--warn-text)]" dir="ltr">
                      Waiting / Blocked ({waitingThreads.length})
                    </p>
                    {waitingThreads.length === 0 ? (
                      <p className="mt-1 text-[var(--warn-text)] opacity-85">
                        لا يوجد خيوط منتظرة للـ I/O
                      </p>
                    ) : (
                      <ul className="mt-1.5 space-y-1 text-[var(--warn-text)]">
                        {waitingThreads.map((t) => (
                          <li key={t.id} dir="ltr" className="font-mono">
                            {t.label} (I/O {t.waitTicksLeft}t)
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3">
                    <p className="font-bold text-[var(--muted)]" dir="ltr">
                      Terminated ({terminatedThreads.length})
                    </p>
                    {terminatedThreads.length === 0 ? (
                      <p className="mt-1 text-[var(--muted)]">لا توجد خيوط منتهية</p>
                    ) : (
                      <ul className="mt-1.5 space-y-1 text-[var(--muted)]">
                        {terminatedThreads.slice(0, 3).map((t) => (
                          <li key={t.id} dir="ltr" className="font-mono line-through">
                            {t.label}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SIDEBAR COLUMN */}
        <aside className="lg:col-span-4 space-y-5 min-w-0">
          {/* RAM & Storage */}
          <section className="studio-panel rounded-[20px] p-5">
            <h2 className="text-lg font-bold text-[var(--text)]">الذاكرة والتخزين</h2>
            <p className="mb-4 mt-0.5 text-sm text-[var(--muted)]">كل جزء ليه وظيفة مختلفة.</p>

            <div className="mb-3 rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2 text-sm">
                <strong className="text-[var(--text)]">🧠 RAM — الذاكرة المؤقتة</strong>
                <span dir="ltr" className="font-mono text-[var(--blue)]">
                  {(totalUsedRamMb / 1024).toFixed(2)} / 8.00 GB
                </span>
              </div>

              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-[var(--line)]" dir="ltr">
                <div
                  style={{ width: `${(KERNEL_RAM_MB / TOTAL_RAM_MB) * 100}%` }}
                  className="bg-[#7e91ad] transition-all"
                  title="OS Kernel"
                />
                {activeProcesses.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      width: `${(p.ramMb / TOTAL_RAM_MB) * 100}%`,
                      backgroundColor: p.colorHex,
                    }}
                    className="transition-all"
                    title={`${p.nameAr}: ${(p.ramMb / 1024).toFixed(2)} GB`}
                  />
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#7e91ad]" /> النظام
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#62a7ff]" /> المتصفح
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#55d6a0]" /> المحرر
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#f58ac4]" /> الصوت
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--panel)] text-lg" aria-hidden="true">
                💽
              </div>
              <div className="min-w-0 flex-1">
                <strong className="block text-sm text-[var(--text)]" dir="ltr">
                  SSD / Hard Disk
                </strong>
                <span className="block text-sm text-[var(--muted)]">
                  التخزين الدائم — البرامج والملفات
                </span>
              </div>
              <span
                aria-label={sim.diskActive ? "القرص نشط" : "القرص هادئ"}
                className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                  sim.diskActive
                    ? "bg-[var(--amber)] shadow-[0_0_0_5px_rgba(255,198,109,0.25)]"
                    : "bg-[var(--line-strong)]"
                }`}
              />
            </div>

            <p className="mt-2.5 min-h-5 text-sm font-medium text-[var(--amber)]">
              {sim.storageActivity ||
                "التخزين هادي — مفيش قراءة أو كتابة دلوقتي."}
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              المعالج بيتعامل مع البرامج المحملة في الـ <span dir="ltr">RAM</span> فقط، ولا ينفذ التعليمات مباشرة من الـ <span dir="ltr">SSD</span>.
            </p>

            <button
              type="button"
              onClick={() =>
                setSim((prev) => triggerEditorDiskSave(prev, getClockTime()))
              }
              className="mt-3 w-full min-h-10 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--amber)]"
            >
              💾 احفظ ملف من محرر الأكواد على الـ SSD
            </button>
          </section>

          {/* Reference-style Live Event Log */}
          <section className="studio-panel rounded-[20px] p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">سجل الأحداث</h2>
                <p className="text-sm text-[var(--muted)]">كل ما تغيّر حاجة، راقب النظام عمل إيه.</p>
              </div>
              <button
                type="button"
                onClick={() => setSim((prev) => ({ ...prev, events: [] }))}
                className="rounded-lg border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]"
              >
                مسح
              </button>
            </div>

            <div className="max-h-[420px] space-y-2 overflow-y-auto pl-1">
              {sim.events.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">لسه مفيش أحداث.</p>
              ) : (
                sim.events.map((ev, idx) => (
                  <div
                    key={ev.id || idx}
                    className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                      idx === 0
                        ? "border-[var(--callout-border)] bg-[var(--callout-bg)] text-[var(--callout-text)]"
                        : "border-transparent bg-[var(--panel-inset)] text-[var(--text-body)]"
                    }`}
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--cyan)]" />
                    <time
                      dir="ltr"
                      className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-[var(--muted)]"
                    >
                      {ev.time || "البدء"}
                    </time>
                    <span className="leading-relaxed">
                      {ev.bold ? (
                        <strong className="font-semibold text-[var(--text)]">
                          {ev.bold}{" "}
                        </strong>
                      ) : null}
                      {ev.text}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>
        </aside>
      </div>

      {/* Direct Topic Jump Strip */}
      <section className="studio-panel rounded-[20px] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[var(--text)]">
            استكشف المفاهيم مباشرة حسب اهتمامك
          </h2>
          <Link
            href="/courses/os/topics"
            className="text-sm font-semibold text-[var(--blue)] hover:underline"
          >
            عرض كل الموضوعات ←
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_TOPICS.map((t) => (
            <Link
              key={t.slug}
              href={`/courses/os/lessons/${t.slug}`}
              dir="ltr"
              className="rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--cyan)]"
            >
              {t.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
