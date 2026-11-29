"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLessonsByModule } from "@/data/os/lessons";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/Icons";

export function CourseSidebar({ currentSlug }) {
  const modulesWithLessons = getLessonsByModule();
  const { progress, hydrated } = useStudentProgress();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen]);

  const currentModuleId =
    modulesWithLessons.find((m) =>
      m.lessons.some((l) => l.slug === currentSlug)
    )?.id || modulesWithLessons[0]?.id;

  const [expandedModules, setExpandedModules] = useState(() => ({
    [currentModuleId]: true,
  }));

  const toggleModule = (modId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const renderTree = (onSelect) => (
    <div className="space-y-2">
      {modulesWithLessons.map((mod) => {
        const isOpen = Boolean(expandedModules[mod.id] || mod.id === currentModuleId);
        const completedInModule = hydrated
          ? mod.lessons.filter((l) => progress.completedLessons.includes(l.slug)).length
          : 0;

        return (
          <div
            key={mod.id}
            className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]"
          >
            <button
              type="button"
              onClick={() => toggleModule(mod.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-start transition-colors hover:bg-[var(--panel-2)]"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--text)]">
                  {mod.number}. {mod.title}
                </p>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  {completedInModule} / {mod.lessons.length} موضوعات
                </p>
              </div>
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <ul className="space-y-1 border-t border-[var(--line)] bg-[var(--panel-inset)] p-1.5">
                {mod.lessons.map((lesson) => {
                  const active = lesson.slug === currentSlug;
                  const done =
                    hydrated && progress.completedLessons.includes(lesson.slug);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/courses/os/lessons/${lesson.slug}`}
                        onClick={onSelect}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-start gap-2.5 rounded-lg border px-2.5 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                            : "border-transparent text-[var(--text-body)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircleIcon
                              className={`h-4 w-4 ${
                                active ? "text-[var(--pill-active-text)]" : "text-[var(--green)]"
                              }`}
                            />
                          ) : (
                            <span
                              className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-sm font-semibold ${
                                active
                                  ? "bg-[var(--panel)] text-[var(--cyan)]"
                                  : "bg-[var(--panel-2)] text-[var(--muted)]"
                              }`}
                            >
                              {lesson.order}
                            </span>
                          )}
                        </span>
                        <span className="leading-snug">{lesson.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Curriculum Trigger */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] px-4 py-2.5 text-base font-semibold text-[var(--text)] hover:bg-[var(--panel-2)]"
        >
          <span className="flex items-center gap-2">
            <MenuIcon className="h-5 w-5 text-[var(--cyan)]" />
            <span>فهرس موضوعات أنظمة التشغيل</span>
          </span>
          <span className="text-sm font-semibold text-[var(--blue)]">تصفح</span>
        </button>
      </div>

      {/* Mobile / Tablet Overlay Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="فهرس موضوعات أنظمة التشغيل"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)] p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h2 className="text-lg font-bold text-[var(--text)]">
                موضوعات أنظمة التشغيل
              </h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="إغلاق الفهرس"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] text-[var(--text)]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {renderTree(() => setMobileDrawerOpen(false))}
          </div>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="فهرس موضوعات أنظمة التشغيل"
        className="hidden shrink-0 lg:block lg:w-80 xl:w-84"
      >
        <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pl-1">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-base font-bold text-[var(--text)]">فهرس الموضوعات</h2>
            <Link
              href="/courses/os/topics"
              className="text-sm font-semibold text-[var(--cyan)] hover:underline"
            >
              كل الموضوعات
            </Link>
          </div>
          {renderTree()}
        </div>
      </aside>
    </>
  );
}
