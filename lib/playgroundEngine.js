export const TOTAL_RAM_MB = 8192; // 8 GB clean educational model matching reference meter
export const KERNEL_RAM_MB = 1228; // ~1.20 GB reserved for OS Kernel

export const QUANTUM_MIN_MS = 4;
export const QUANTUM_MAX_MS = 1500;
export const QUANTUM_STEP_MS = 1;
export const DEFAULT_QUANTUM_MS = 800;

export const APP_CATALOG = [
  {
    id: "browser",
    name: "Browser",
    nameAr: "المتصفح",
    icon: "🌐",
    pid: 2010,
    ramMb: 1229, // ~1.20 GB
    diskMb: 480,
    colorHex: "#62a7ff",
    dotClass: "bg-[#62a7ff]",
    badgeClass: "bg-[#1a3a66] text-[#9fd3ff] border border-[#3d6da5]",
    threads: [
      {
        id: "browser-ui",
        short: "UI",
        label: "Browser: UI Thread",
        role: "واجهة المستخدم",
        ioInterval: 0,
      },
      {
        id: "browser-render",
        short: "Render",
        label: "Browser: Render Thread",
        role: "عرض الصفحة",
        ioInterval: 0,
      },
      {
        id: "browser-net",
        short: "Network",
        label: "Browser: Network Thread",
        role: "جلب الشبكة (I/O)",
        ioInterval: 5,
      },
    ],
  },
  {
    id: "editor",
    name: "Code Editor",
    nameAr: "محرر الأكواد",
    icon: "💻",
    pid: 2045,
    ramMb: 922, // ~0.90 GB
    diskMb: 310,
    colorHex: "#55d6a0",
    dotClass: "bg-[#55d6a0]",
    badgeClass: "bg-[#153e37] text-[#9bf0d2] border border-[#287a71]",
    threads: [
      {
        id: "editor-ui",
        short: "Editor",
        label: "Editor: Typing UI",
        role: "تحرير الكود",
        ioInterval: 0,
      },
      {
        id: "editor-lang",
        short: "Language",
        label: "Editor: Language Server",
        role: "تحليل الكود",
        ioInterval: 0,
      },
      {
        id: "editor-save",
        short: "Disk I/O",
        label: "Editor: AutoSave I/O",
        role: "الحفظ على SSD",
        ioInterval: 6,
      },
    ],
  },
  {
    id: "audio",
    name: "Audio Player",
    nameAr: "مشغل الصوت",
    icon: "🎵",
    pid: 2080,
    ramMb: 358, // ~0.35 GB
    diskMb: 140,
    colorHex: "#f58ac4",
    dotClass: "bg-[#f58ac4]",
    badgeClass: "bg-[#4a2638] text-[#ffd9e9] border border-[#874359]",
    threads: [
      {
        id: "audio-playback",
        short: "Playback",
        label: "Audio: Playback Decoder",
        role: "تشغيل الصوت",
        ioInterval: 0,
      },
      {
        id: "audio-io",
        short: "Audio I/O",
        label: "Audio: Buffer I/O",
        role: "إدخال / إخراج",
        ioInterval: 6,
      },
    ],
  },
];

function clampQuantum(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return DEFAULT_QUANTUM_MS;
  return Math.min(QUANTUM_MAX_MS, Math.max(QUANTUM_MIN_MS, Math.round(num)));
}

export function getSliceStepMs(quantumMs) {
  const q = clampQuantum(quantumMs);
  if (q >= 800) return Math.ceil(q / 4);
  if (q >= 250) return Math.ceil(q / 2);
  return q;
}

export function formatQuantumLabel(val) {
  const q = clampQuantum(val);
  if (q >= 1000) {
    const secs = Number((q / 1000).toFixed(2));
    return `${secs} s`;
  }
  return `${q} ms`;
}

export function formatQuantumArabic(val) {
  const q = clampQuantum(val);
  if (q >= 1000) {
    const secs = Number((q / 1000).toFixed(2));
    return `${secs} ثانية`;
  }
  return `${q} مللي ثانية`;
}

function appendEvent(events, { tick, time = null, bold = "", text }) {
  const nextSeq = (events[0]?.seq || events.length) + 1;
  const entry = {
    seq: nextSeq,
    id: `ev-${nextSeq}-${tick}`,
    tick,
    time,
    bold,
    text,
  };
  return [entry, ...events].slice(0, 14);
}

export function appendLogEvent(state, { bold = "", text, time = null }) {
  return {
    ...state,
    events: appendEvent(state.events, {
      tick: state.tick,
      time,
      bold,
      text,
    }),
  };
}

export function createInitialPlaygroundState() {
  return {
    tick: 0,
    coreCount: 2, // 1 | 2 | 4
    mode: "smp", // "smp" | "amp"
    timeSharing: true,
    quantum: DEFAULT_QUANTUM_MS, // 4 ms .. 1500 ms (1.5 s)
    processes: {},
    threads: {},
    readyQueue: [],
    cores: Array.from({ length: 4 }, (_, i) => ({
      id: i,
      threadId: null,
      sliceMs: 0,
      role: "peer",
    })),
    storageActivity: null,
    diskActive: false,
    events: [
      {
        seq: 2,
        id: "ev-init-2",
        tick: 0,
        time: null,
        bold: "الـ Scheduler",
        text: "وزّع الـ Threads الجاهزة على الأنوية المتاحة.",
      },
      {
        seq: 1,
        id: "ev-init-1",
        tick: 0,
        time: null,
        bold: "النظام بدأ",
        text: "تحميل البرامج من الـ SSD إلى الـ RAM وتجهيز الطابور.",
      },
    ],
  };
}

export function startApplication(state, appId, logTime = null) {
  const spec = APP_CATALOG.find((a) => a.id === appId);
  if (!spec) return state;

  const existing = state.processes[appId];
  if (existing && existing.status !== "terminated") {
    return state;
  }

  const nextProcesses = {
    ...state.processes,
    [appId]: {
      id: spec.id,
      pid: spec.pid,
      name: spec.name,
      nameAr: spec.nameAr,
      icon: spec.icon,
      ramMb: spec.ramMb,
      diskMb: spec.diskMb,
      colorHex: spec.colorHex,
      dotClass: spec.dotClass,
      badgeClass: spec.badgeClass,
      status: "running",
      loadingTicksLeft: 2,
    },
  };

  const nextThreads = { ...state.threads };
  const newlyReady = [];

  for (const t of spec.threads) {
    nextThreads[t.id] = {
      id: t.id,
      appId: spec.id,
      pid: spec.pid,
      short: t.short,
      label: t.label,
      role: t.role,
      ioInterval: t.ioInterval,
      state: "Ready",
      workTicks: 0,
      waitTicksLeft: 0,
      coreId: null,
      pausedByUser: false,
    };
    newlyReady.push(t.id);
  }

  return {
    ...state,
    processes: nextProcesses,
    threads: nextThreads,
    readyQueue: [...state.readyQueue, ...newlyReady],
    diskActive: true,
    storageActivity: `قراءة ${spec.nameAr} (${spec.diskMb} MB) من الـ SSD وتحميله في الـ RAM…`,
    events: appendEvent(state.events, {
      tick: state.tick,
      time: logTime,
      bold: spec.nameAr,
      text: `اتفتح (PID ${spec.pid}): قراءة من الـ SSD إلى الـ RAM وإضافة ${spec.threads.length} Threads لـ Ready Queue.`,
    }),
  };
}

export function stopApplication(state, appId, logTime = null) {
  const proc = state.processes[appId];
  if (!proc || proc.status === "terminated") return state;

  const nextThreads = { ...state.threads };
  const removedIds = new Set();

  for (const [tid, t] of Object.entries(nextThreads)) {
    if (t.appId === appId) {
      removedIds.add(tid);
      nextThreads[tid] = {
        ...t,
        state: "Terminated",
        coreId: null,
        waitTicksLeft: 0,
      };
    }
  }

  const nextCores = state.cores.map((core) =>
    core.threadId && removedIds.has(core.threadId)
      ? { ...core, threadId: null, sliceMs: 0 }
      : core
  );

  return {
    ...state,
    processes: {
      ...state.processes,
      [appId]: { ...proc, status: "terminated", loadingTicksLeft: 0 },
    },
    threads: nextThreads,
    readyQueue: state.readyQueue.filter((id) => !removedIds.has(id)),
    cores: nextCores,
    events: appendEvent(state.events, {
      tick: state.tick,
      time: logTime,
      bold: proc.nameAr,
      text: `اتقفل: الـ Threads وقفت واتحررت ${(proc.ramMb / 1024).toFixed(2)} GB من الـ RAM (الملفات تظل على SSD).`,
    }),
  };
}

export function togglePauseApplication(state, appId, logTime = null) {
  const proc = state.processes[appId];
  if (!proc || proc.status === "terminated") return state;

  const pausing = proc.status === "running";
  const nextStatus = pausing ? "paused" : "running";
  const nextThreads = { ...state.threads };
  const affectedIds = new Set();
  const resumedReady = [];

  for (const [tid, t] of Object.entries(nextThreads)) {
    if (t.appId === appId && t.state !== "Terminated") {
      affectedIds.add(tid);
      if (pausing) {
        nextThreads[tid] = {
          ...t,
          state: "Waiting",
          coreId: null,
          pausedByUser: true,
        };
      } else {
        nextThreads[tid] = {
          ...t,
          state: t.waitTicksLeft > 0 ? "Waiting" : "Ready",
          pausedByUser: false,
        };
        if (t.waitTicksLeft <= 0) resumedReady.push(tid);
      }
    }
  }

  const nextCores = pausing
    ? state.cores.map((c) =>
        c.threadId && affectedIds.has(c.threadId)
          ? { ...c, threadId: null, sliceMs: 0 }
          : c
      )
    : state.cores;

  const nextQueue = pausing
    ? state.readyQueue.filter((id) => !affectedIds.has(id))
    : [...state.readyQueue, ...resumedReady];

  return {
    ...state,
    processes: {
      ...state.processes,
      [appId]: { ...proc, status: nextStatus },
    },
    threads: nextThreads,
    readyQueue: nextQueue,
    cores: nextCores,
    events: appendEvent(state.events, {
      tick: state.tick,
      time: logTime,
      bold: proc.nameAr,
      text: pausing
        ? "اتعمل له إيقاف مؤقت — خيوطه دخلت Waiting."
        : "استُؤنف التشغيل — خيوطه رجعت لـ Ready Queue.",
    }),
  };
}

export function triggerEditorDiskSave(state, logTime = null) {
  const editorProc = state.processes.editor;
  if (!editorProc || editorProc.status !== "running") {
    return {
      ...state,
      events: appendEvent(state.events, {
        tick: state.tick,
        time: logTime,
        bold: "تنبيه",
        text: "افتح وشغّل محرر الأكواد الأول عشان تحفظ ملف على الـ SSD.",
      }),
    };
  }

  const saveThreadId = "editor-save";
  const saveThread = state.threads[saveThreadId];
  const nextThreads = { ...state.threads };
  let nextQueue = [...state.readyQueue];
  let nextCores = state.cores.map((c) => ({ ...c }));

  if (saveThread && saveThread.state !== "Terminated") {
    nextThreads[saveThreadId] = {
      ...saveThread,
      state: "Waiting",
      waitTicksLeft: 2,
      coreId: null,
    };
    nextQueue = nextQueue.filter((id) => id !== saveThreadId);
    nextCores = nextCores.map((c) =>
      c.threadId === saveThreadId ? { ...c, threadId: null, sliceMs: 0 } : c
    );
  }

  return {
    ...state,
    threads: nextThreads,
    readyQueue: nextQueue,
    cores: nextCores,
    diskActive: true,
    storageActivity: "كتابة ملف الكود من الـ RAM إلى الـ SSD (عملية Disk I/O)…",
    events: appendEvent(state.events, {
      tick: state.tick,
      time: logTime,
      bold: "محرر الأكواد",
      text: "بيكتب ملف على الـ SSD: دخل Disk I/O Thread في Waiting لحين انتهاء الكتابة.",
    }),
  };
}

export function configurePlayground(state, updates, logTime = null) {
  const nextCoreCount = updates.coreCount ?? state.coreCount;
  const nextMode = updates.mode ?? state.mode;
  const nextQuantum =
    updates.quantum !== undefined ? clampQuantum(updates.quantum) : state.quantum;
  const nextTimeSharing =
    updates.timeSharing !== undefined ? updates.timeSharing : state.timeSharing;

  const nextThreads = { ...state.threads };
  const nextQueue = [...state.readyQueue];

  const nextCores = state.cores.map((core, idx) => {
    const disabledCore = idx >= nextCoreCount;
    const ampMasterOccupied =
      nextMode === "amp" && nextCoreCount > 1 && idx === 0;

    if ((disabledCore || ampMasterOccupied) && core.threadId) {
      const tid = core.threadId;
      if (nextThreads[tid] && nextThreads[tid].state === "Running") {
        nextThreads[tid] = { ...nextThreads[tid], state: "Ready", coreId: null };
        if (!nextQueue.includes(tid)) nextQueue.push(tid);
      }
      return { ...core, threadId: null, sliceMs: 0 };
    }
    return core;
  });

  const isQuantumOnlyChange =
    updates.quantum !== undefined &&
    nextQuantum !== state.quantum &&
    nextCoreCount === state.coreCount &&
    nextMode === state.mode &&
    nextTimeSharing === state.timeSharing;

  let nextEvents = state.events;

  if (isQuantumOnlyChange) {
    const qText = `اتضبط على ${formatQuantumArabic(nextQuantum)}.`;
    if (nextEvents[0]?.bold === "Time Quantum") {
      nextEvents = [
        { ...nextEvents[0], time: logTime, text: qText },
        ...nextEvents.slice(1),
      ];
    } else {
      nextEvents = appendEvent(nextEvents, {
        tick: state.tick,
        time: logTime,
        bold: "Time Quantum",
        text: qText,
      });
    }
  } else {
    let logBold = "تحديث الإعدادات";
    let logText = `${nextCoreCount} Cores | ${nextMode.toUpperCase()} | Quantum ${formatQuantumLabel(nextQuantum)}`;

    if (updates.coreCount !== undefined && updates.coreCount !== state.coreCount) {
      logBold = "عدد الأنوية";
      logText = `اتغيّر إلى ${nextCoreCount} ${nextCoreCount === 1 ? "Core" : "Cores"}.`;
    } else if (updates.mode !== undefined && updates.mode !== state.mode) {
      logBold = "تنظيم الأنوية";
      logText = `بقينا على نظام ${nextMode.toUpperCase()}.`;
    } else if (
      updates.timeSharing !== undefined &&
      updates.timeSharing !== state.timeSharing
    ) {
      logBold = nextTimeSharing ? "Time Sharing اتفعّل" : "Time Sharing اتوقف";
      logText = nextTimeSharing
        ? "كل Thread بتاخد شريحة زمنية، وبعدها الدور ينتقل لغيرها."
        : "المحاكاة هتثبّت التوزيع الحالي بدل تبديل الشريحة الزمنية.";
    }

    nextEvents = appendEvent(nextEvents, {
      tick: state.tick,
      time: logTime,
      bold: logBold,
      text: logText,
    });
  }

  return {
    ...state,
    coreCount: nextCoreCount,
    mode: nextMode,
    quantum: nextQuantum,
    timeSharing: nextTimeSharing,
    threads: nextThreads,
    readyQueue: nextQueue,
    cores: nextCores,
    events: nextEvents,
  };
}

export function stepPlayground(state, logTime = null) {
  const nextTick = state.tick + 1;
  const nextProcesses = { ...state.processes };
  const nextThreads = { ...state.threads };
  const nextQueue = [...state.readyQueue];
  let nextEvents = [...state.events];
  let storageNote = null;
  let diskActive = false;

  // 1. SSD -> RAM initial loading completion
  for (const [appId, proc] of Object.entries(nextProcesses)) {
    if (proc.loadingTicksLeft > 0) {
      const left = proc.loadingTicksLeft - 1;
      nextProcesses[appId] = { ...proc, loadingTicksLeft: left };
      diskActive = true;
      storageNote = `جاري تحميل ${proc.nameAr} من الـ SSD إلى الـ RAM…`;
    }
  }

  // 2. Progress Waiting (I/O) threads
  for (const [tid, thread] of Object.entries(nextThreads)) {
    if (
      thread.state === "Waiting" &&
      !thread.pausedByUser &&
      thread.waitTicksLeft > 0
    ) {
      const left = thread.waitTicksLeft - 1;
      if (left === 0) {
        nextThreads[tid] = { ...thread, state: "Ready", waitTicksLeft: 0 };
        if (!nextQueue.includes(tid)) nextQueue.push(tid);
        nextEvents = appendEvent(nextEvents, {
          tick: nextTick,
          time: logTime,
          bold: "Interrupt",
          text:
            tid === "editor-save"
              ? `تم حفظ الملف على الـ SSD — ${thread.label} رجع إلى Ready Queue.`
              : `انتهاء I/O لـ ${thread.label} ← رجع إلى Ready Queue.`,
        });
      } else {
        nextThreads[tid] = { ...thread, waitTicksLeft: left };
        diskActive = true;
        storageNote = storageNote || `عملية I/O نشطة لـ ${thread.label} على التخزين / الشبكة…`;
      }
    }
  }

  const sliceStep = getSliceStepMs(state.quantum);

  // 3. Advance currently running threads on active cores
  const nextCores = state.cores.map((core, idx) => {
    if (idx >= state.coreCount) return { ...core, threadId: null, sliceMs: 0 };

    // Classical AMP (> 1 core): Core 0 is Master Coordinator
    if (state.mode === "amp" && state.coreCount > 1 && idx === 0) {
      if (core.threadId && nextThreads[core.threadId]) {
        const prevT = nextThreads[core.threadId];
        nextThreads[core.threadId] = { ...prevT, state: "Ready", coreId: null };
        if (!nextQueue.includes(prevT.id)) nextQueue.push(prevT.id);
      }
      return { ...core, threadId: null, sliceMs: 0, role: "master" };
    }

    if (!core.threadId || !nextThreads[core.threadId]) {
      return { ...core, threadId: null, sliceMs: 0, role: "peer" };
    }

    const thread = nextThreads[core.threadId];
    const nextWork = thread.workTicks + 1;
    const nextSliceMs = core.sliceMs + sliceStep;

    // Trigger deterministic I/O wait if applicable
    if (thread.ioInterval > 0 && nextWork % thread.ioInterval === 0) {
      nextThreads[thread.id] = {
        ...thread,
        workTicks: nextWork,
        state: "Waiting",
        waitTicksLeft: 2,
        coreId: null,
      };
      diskActive = true;
      storageNote = storageNote || `${thread.label} طلب I/O وانتقل لحالة Waiting.`;
      nextEvents = appendEvent(nextEvents, {
        tick: nextTick,
        time: logTime,
        bold: thread.label,
        text: `طلب I/O على Core ${idx + 1} ← انتقل إلى Waiting وحرر النواة.`,
      });
      return { ...core, threadId: null, sliceMs: 0, role: "peer" };
    }

    // Time Sharing preemption when elapsed slice >= quantum (4 ms .. 1500 ms)
    if (
      state.timeSharing &&
      nextSliceMs >= state.quantum &&
      nextQueue.length > 0
    ) {
      nextThreads[thread.id] = {
        ...thread,
        workTicks: nextWork,
        state: "Ready",
        coreId: null,
      };
      nextQueue.push(thread.id);
      nextEvents = appendEvent(nextEvents, {
        tick: nextTick,
        time: logTime,
        bold: "Context Switch",
        text: `انتهى Quantum (${formatQuantumLabel(state.quantum)}) على Core ${idx + 1}: نقل ${thread.label} إلى Ready Queue.`,
      });
      return { ...core, threadId: null, sliceMs: 0, role: "peer" };
    }

    nextThreads[thread.id] = {
      ...thread,
      workTicks: nextWork,
    };
    return {
      ...core,
      sliceMs: state.timeSharing ? nextSliceMs : Math.min(nextSliceMs, state.quantum),
      role: "peer",
    };
  });

  // 4. Scheduler assigns Ready Queue threads to idle worker/peer cores
  const finalCores = nextCores.map((core, idx) => {
    if (idx >= state.coreCount) return core;
    if (state.mode === "amp" && state.coreCount > 1 && idx === 0) {
      return { ...core, role: "master" };
    }
    if (core.threadId === null && nextQueue.length > 0) {
      const nextTid = nextQueue.shift();
      if (nextTid && nextThreads[nextTid]) {
        nextThreads[nextTid] = {
          ...nextThreads[nextTid],
          state: "Running",
          coreId: idx,
        };
        return { ...core, threadId: nextTid, sliceMs: 0, role: "peer" };
      }
    }
    return core;
  });

  return {
    ...state,
    tick: nextTick,
    processes: nextProcesses,
    threads: nextThreads,
    readyQueue: nextQueue,
    cores: finalCores,
    diskActive,
    storageActivity: storageNote,
    events: nextEvents,
  };
}
