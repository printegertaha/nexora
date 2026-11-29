"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "nexora_os_progress_v1";

const DEFAULT_PROGRESS = {
  completedLessons: [],
  knowledgeChecksPassed: [],
  completedDrills: [],
  lastLessonSlug: null,
  examAttempts: [],
};

const ProgressContext = createContext(null);
const listeners = new Set();
let cachedRaw = null;
let cachedParsed = DEFAULT_PROGRESS;

function sanitizeProgress(raw) {
  if (!raw || typeof raw !== "object") return DEFAULT_PROGRESS;
  return {
    completedLessons: Array.isArray(raw.completedLessons)
      ? raw.completedLessons
      : [],
    knowledgeChecksPassed: Array.isArray(raw.knowledgeChecksPassed)
      ? raw.knowledgeChecksPassed
      : [],
    completedDrills: Array.isArray(raw.completedDrills)
      ? raw.completedDrills
      : [],
    lastLessonSlug:
      typeof raw.lastLessonSlug === "string" ? raw.lastLessonSlug : null,
    examAttempts: Array.isArray(raw.examAttempts) ? raw.examAttempts : [],
  };
}

function getSnapshot() {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedParsed = raw ? sanitizeProgress(JSON.parse(raw)) : DEFAULT_PROGRESS;
    }
    return cachedParsed;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function getServerSnapshot() {
  return DEFAULT_PROGRESS;
}

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (e) => {
    if (e.key === STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function writeProgress(next) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedParsed = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore quota / privacy mode errors
    }
  }
  listeners.forEach((cb) => cb());
}

const emptySubscribe = () => () => {};

export function ProgressProvider({ children }) {
  const progress = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const updateProgress = useCallback((updater) => {
    const current = getSnapshot();
    const next = typeof updater === "function" ? updater(current) : updater;
    writeProgress(next);
  }, []);

  const markLessonVisited = useCallback(
    (slug) => {
      if (!slug) return;
      updateProgress((prev) => {
        if (prev.lastLessonSlug === slug) return prev;
        return { ...prev, lastLessonSlug: slug };
      });
    },
    [updateProgress]
  );

  const toggleLessonComplete = useCallback(
    (slug) => {
      if (!slug) return;
      updateProgress((prev) => {
        const exists = prev.completedLessons.includes(slug);
        const completedLessons = exists
          ? prev.completedLessons.filter((item) => item !== slug)
          : [...prev.completedLessons, slug];
        return {
          ...prev,
          completedLessons,
          lastLessonSlug: slug,
        };
      });
    },
    [updateProgress]
  );

  const markLessonComplete = useCallback(
    (slug) => {
      if (!slug) return;
      updateProgress((prev) => {
        if (prev.completedLessons.includes(slug)) {
          return prev.lastLessonSlug === slug
            ? prev
            : { ...prev, lastLessonSlug: slug };
        }
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, slug],
          lastLessonSlug: slug,
        };
      });
    },
    [updateProgress]
  );

  const markKnowledgeCheckPassed = useCallback(
    (slug) => {
      if (!slug) return;
      updateProgress((prev) => {
        if (prev.knowledgeChecksPassed.includes(slug)) return prev;
        return {
          ...prev,
          knowledgeChecksPassed: [...prev.knowledgeChecksPassed, slug],
        };
      });
    },
    [updateProgress]
  );

  const markDrillComplete = useCallback(
    (drillId) => {
      if (!drillId) return;
      updateProgress((prev) => {
        if (prev.completedDrills.includes(drillId)) return prev;
        return {
          ...prev,
          completedDrills: [...prev.completedDrills, drillId],
        };
      });
    },
    [updateProgress]
  );

  const recordExamAttempt = useCallback(
    (attempt) => {
      updateProgress((prev) => ({
        ...prev,
        examAttempts: [attempt, ...prev.examAttempts].slice(0, 20),
      }));
    },
    [updateProgress]
  );

  const resetProgress = useCallback(() => {
    writeProgress(DEFAULT_PROGRESS);
  }, []);

  const value = useMemo(
    () => ({
      progress,
      hydrated,
      markLessonVisited,
      toggleLessonComplete,
      markLessonComplete,
      markKnowledgeCheckPassed,
      markDrillComplete,
      recordExamAttempt,
      resetProgress,
    }),
    [
      progress,
      hydrated,
      markLessonVisited,
      toggleLessonComplete,
      markLessonComplete,
      markKnowledgeCheckPassed,
      markDrillComplete,
      recordExamAttempt,
      resetProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useStudentProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useStudentProgress must be used within ProgressProvider");
  }
  return ctx;
}
