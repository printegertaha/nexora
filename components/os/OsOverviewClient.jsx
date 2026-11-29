"use client";

import Link from "next/link";
import { getLessonsByModule, TOTAL_LESSONS_COUNT } from "@/data/os/lessons";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import {
  BookOpenIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ClipboardCheckIcon,
  PlayLabIcon,
  SearchBookIcon,
  TargetPracticeIcon,
} from "@/components/Icons";
import { RichText } from "@/components/RichText";

export function OsOverviewClient() {
  const modules = getLessonsByModule();
  const { progress, hydrated } = useStudentProgress();

  const completedSet = new Set(progress.completedLessons);
  const completedCount = hydrated ? completedSet.size : 0;
  const pct = Math.round((completedCount / TOTAL_LESSONS_COUNT) * 100);

  const firstIncompleteLesson =
    modules
      .flatMap((m) => m.lessons)
      .find((lesson) => !completedSet.has(lesson.slug)) ||
    modules[0]?.lessons[0];

  const resumeSlug =
    (hydrated && progress.lastLessonSlug) || firstIncompleteLesson?.slug;

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label="مسار التنقل"
        className="text-sm font-medium text-[var(--muted)]"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--cyan)]">
              الرئيسية
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/courses/os" className="hover:text-[var(--cyan)]">
              أنظمة التشغيل
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[var(--text)]">
            الموضوعات والمفاهيم
          </li>
        </ol>
      </nav>

      {/* Topic Explorer Header */}
      <section className="studio-hero rounded-[22px] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h1 className="heading-balance mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl lg:text-4xl">
              استكشف موضوعات أنظمة التشغيل بالطريقة اللي تناسبك
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-body)] sm:text-lg">
              افتح أي موضوع مباشرة حسب اهتمامك أو احتياجك — سواء كنت بتفهم الـ{" "}
          
              ، أو الذاكرة والتخزين والتزامن.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/courses/os"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold transition-opacity hover:opacity-95"
                style={{
                  background: "var(--cta-os-bg)",
                  color: "var(--cta-os-text)",
                }}
              >
                <PlayLabIcon className="h-5 w-5" />
                <span>افتح المحاكي التفاعلي</span>
              </Link>
              {resumeSlug && (
                <Link
                  href={`/courses/os/lessons/${resumeSlug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2.5 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
                >
                  <span>
                    {completedCount > 0 ? "كمّل آخر موضوع" : "ابدأ بأول موضوع"}
                  </span>
                  <ChevronLeftIcon className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/courses/os/exam"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2.5 text-base font-semibold text-[var(--text)] hover:border-[var(--green)]"
              >
                <ClipboardCheckIcon className="h-5 w-5 text-[var(--green)]" />
                <span>اختبر نفسك</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-[var(--text)]">
                إنجازك في الموضوعات
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-0.5 text-sm font-bold text-[var(--cyan)]">
                {pct}%
              </span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--panel-2)] border border-[var(--line)]"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="نسبة الموضوعات المكتملة في أنظمة التشغيل"
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${pct}%`,
                  background: "var(--cta-os-bg)",
                }}
              />
            </div>
            <p className="text-sm text-[var(--muted)]">
              أتممت {completedCount} من {TOTAL_LESSONS_COUNT} موضوعاً
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm">
              <Link
                href="/courses/os/glossary"
                className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 font-medium text-[var(--text)] hover:border-[var(--cyan)]"
              >
                <SearchBookIcon className="h-4 w-4 shrink-0 text-[var(--cyan)]" />
                <span>المصطلحات</span>
              </Link>
              <Link
                href="/courses/os/practice"
                className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 font-medium text-[var(--text)] hover:border-[var(--amber)]"
              >
                <TargetPracticeIcon className="h-4 w-4 shrink-0 text-[var(--amber)]" />
                <span>التمارين</span>
              </Link>
              <Link
                href="/courses/os/progress"
                className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 font-medium text-[var(--text)] hover:border-[var(--green)]"
              >
                <ChartBarIcon className="h-4 w-4 shrink-0 text-[var(--green)]" />
                <span>سجل التقدم ونتائج الاختبارات</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Topic Directory */}
      <section aria-labelledby="topics-heading" className="pt-2">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="topics-heading"
              className="text-2xl font-bold text-[var(--text)]"
            >
              دليل الموضوعات والمفاهيم
            </h2>
            <p className="mt-1 text-base text-[var(--muted)]">
              اختر أي موضوع مباشرة لفتحه مع الرسم التوضيحي والتجربة التفاعلية
              الخاصة به.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue)]">
            <BookOpenIcon className="h-4 w-4 text-[var(--cyan)]" />
            <span>{TOTAL_LESSONS_COUNT} موضوعاً متاحاً مباشرة</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {modules.map((mod) => {
            const modDone = hydrated
              ? mod.lessons.filter((l) => completedSet.has(l.slug)).length
              : 0;
            const modComplete = modDone === mod.lessons.length;

            return (
              <article
                key={mod.id}
                className={`flex flex-col rounded-[18px] border p-5 sm:p-6 transition-colors ${
                  modComplete
                    ? "border-[var(--success-border)] bg-[var(--success-bg)]/45"
                    : "studio-panel"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--panel-2)] px-3 py-0.5 text-sm font-semibold text-[var(--text-body)]">
                        المحور {mod.number}
                      </span>
                      <span
                        dir="ltr"
                        lang="en"
                        className="text-sm font-medium text-[var(--muted)]"
                      >
                        {mod.englishTitle}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-[var(--text)]">
                      {mod.title}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-sm font-bold ${
                      modComplete
                        ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                        : "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--green)]"
                    }`}
                  >
                    {modDone} / {mod.lessons.length}
                  </span>
                </div>

                <p className="mt-2 text-base leading-relaxed text-[var(--text-body)]">
                  <RichText text={mod.description} />
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-4">
                  {mod.lessons.map((lesson) => {
                    const isDone = hydrated && completedSet.has(lesson.slug);
                    const isLast =
                      hydrated && progress.lastLessonSlug === lesson.slug;

                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={`/courses/os/lessons/${lesson.slug}`}
                          className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                            isLast
                              ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                              : "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--text)] hover:border-[var(--cyan)] hover:bg-[var(--panel-2)]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {isDone ? (
                              <CheckCircleIcon className="h-5 w-5 shrink-0 text-[var(--green)]" />
                            ) : (
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                                  isLast
                                    ? "bg-[var(--panel)] text-[var(--pill-active-text)]"
                                    : "bg-[var(--panel-2)] text-[var(--blue)] group-hover:text-[var(--cyan)]"
                                }`}
                              >
                                {lesson.order}
                              </span>
                            )}
                            <span className="truncate text-base font-medium">
                              {lesson.title}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 text-sm ${
                              isLast
                                ? "text-[var(--pill-active-text)]"
                                : "text-[var(--muted)]"
                            }`}
                          >
                            {lesson.estimatedMinutes} د
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
