"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  getLessonBySlug,
  getLessonsByModule,
  TOTAL_LESSONS_COUNT,
} from "@/data/os/lessons";
import { OS_PRACTICE_DRILLS } from "@/data/os/practiceDrills";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ClipboardCheckIcon,
  CloseIcon,
  ResetIcon,
} from "@/components/Icons";

export function ProgressClient() {
  const { progress, hydrated, resetProgress } = useStudentProgress();
  const confirmDialogRef = useRef(null);

  const modules = getLessonsByModule();
  const completedSet = new Set(progress.completedLessons);
  const completedCount = hydrated ? completedSet.size : 0;
  const pct = Math.round((completedCount / TOTAL_LESSONS_COUNT) * 100);

  const attempts = hydrated ? progress.examAttempts : [];
  const avgScore =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length
        )
      : null;

  const weakLessons = [];
  const seenWeak = new Set();
  for (const att of attempts) {
    for (const wl of att.weakLessons || []) {
      if (!seenWeak.has(wl.slug)) {
        seenWeak.add(wl.slug);
        weakLessons.push(wl);
      }
    }
  }

  const lastLesson =
    hydrated && progress.lastLessonSlug
      ? getLessonBySlug(progress.lastLessonSlug)
      : null;

  const openResetConfirm = () => {
    confirmDialogRef.current?.showModal();
  };

  const confirmReset = () => {
    resetProgress();
    confirmDialogRef.current?.close();
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav aria-label="مسار التنقل" className="mb-3 text-sm font-medium text-[var(--muted)]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[var(--cyan)]">الرئيسية</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/courses/os" className="hover:text-[var(--cyan)]">أنظمة التشغيل</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[var(--text)]">
                تقدمك
              </li>
            </ol>
          </nav>

          <h1 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">
            ملخص تقدمك في أنظمة التشغيل
          </h1>
          <p className="mt-1 text-base text-[var(--muted)]">
            متابعة الموضوعات المكتملة، نتائج الاختبارات، ونقاط المراجعة المقترحة (محفوظة محلياً على جهازك).
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {lastLesson && (
            <Link
              href={`/courses/os/lessons/${lastLesson.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-base font-bold transition-opacity hover:opacity-95"
              style={{
                background: "var(--cta-os-bg)",
                color: "var(--cta-os-text)",
              }}
            >
              <span>استكمل: {lastLesson.title}</span>
              <ChevronLeftIcon className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={openResetConfirm}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
          >
            <ResetIcon className="h-4 w-4" />
            <span>إعادة ضبط التقدم</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="studio-panel rounded-2xl p-5">
          <p className="text-sm font-medium text-[var(--muted)]">الموضوعات المكتملة</p>
          <p className="mt-1 text-3xl font-bold text-[var(--cyan)]">{pct}%</p>
          <p className="mt-1 text-sm text-[var(--text-body)]">
            {completedCount} من {TOTAL_LESSONS_COUNT} موضوع
          </p>
        </div>
        <div className="studio-panel rounded-2xl p-5">
          <p className="text-sm font-medium text-[var(--muted)]">اختبارات الفهم السريعة</p>
          <p className="mt-1 text-3xl font-bold text-[var(--green)]">
            {hydrated ? progress.knowledgeChecksPassed.length : 0}
          </p>
          <p className="mt-1 text-sm text-[var(--text-body)]">
            تم اجتيازها داخل الموضوعات
          </p>
        </div>
        <div className="studio-panel rounded-2xl p-5">
          <p className="text-sm font-medium text-[var(--muted)]">التمارين التطبيقية</p>
          <p className="mt-1 text-3xl font-bold text-[var(--violet)]">
            {hydrated ? progress.completedDrills.length : 0} / {OS_PRACTICE_DRILLS.length}
          </p>
          <p className="mt-1 text-sm text-[var(--text-body)]">سيناريوهات محلولة</p>
        </div>
        <div className="studio-panel rounded-2xl p-5">
          <p className="text-sm font-medium text-[var(--muted)]">أداء الامتحانات</p>
          <p className="mt-1 text-3xl font-bold text-[var(--text)]">
            {avgScore !== null ? `${avgScore}%` : "—"}
          </p>
          <p className="mt-1 text-sm text-[var(--text-body)]">
            {attempts.length} محاولة امتحان
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="studio-panel lg:col-span-7 rounded-[20px] p-6">
          <h2 className="text-xl font-bold text-[var(--text)]">
            تقدمك حسب المحور
          </h2>
          <div className="mt-4 space-y-3.5">
            {modules.map((mod) => {
              const done = hydrated
                ? mod.lessons.filter((l) => completedSet.has(l.slug)).length
                : 0;
              const modPct = Math.round((done / mod.lessons.length) * 100);
              const firstLesson = mod.lessons[0];

              return (
                <div
                  key={mod.id}
                  className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/courses/os/lessons/${firstLesson.slug}`}
                      className="text-base font-bold text-[var(--text)] hover:text-[var(--cyan)]"
                    >
                      {mod.number}. {mod.title}
                    </Link>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue)]">
                      {modPct === 100 && (
                        <CheckCircleIcon className="h-4 w-4 text-[var(--green)]" />
                      )}
                      <span>
                        {done} / {mod.lessons.length} ({modPct}%)
                      </span>
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full border border-[var(--line)] bg-[var(--panel-2)]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${modPct}%`,
                        background:
                          modPct === 100
                            ? "var(--green)"
                            : "var(--cta-os-bg)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-6">
          <div className="studio-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[var(--text)]">سجل الامتحانات</h2>
              <Link
                href="/courses/os/exam"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--cyan)] hover:underline"
              >
                <ClipboardCheckIcon className="h-4 w-4" />
                <span>امتحان جديد</span>
              </Link>
            </div>

            {attempts.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-[var(--line-strong)] bg-[var(--panel-inset)] p-5 text-center">
                <p className="text-base text-[var(--text-body)]">
                  لسه ما أخدتش أي امتحان تقييمي حتى الآن.
                </p>
                <Link
                  href="/courses/os/exam"
                  className="mt-3 inline-flex min-h-10 items-center rounded-xl px-4 py-2 text-sm font-bold transition-opacity hover:opacity-95"
                  style={{
                    background: "var(--cta-os-bg)",
                    color: "var(--cta-os-text)",
                  }}
                >
                  ابدأ أول امتحان (6 أسئلة)
                </Link>
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {attempts.slice(0, 8).map((att, idx) => (
                  <li
                    key={att.id || idx}
                    className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-[var(--text)]">
                        الدرجة: <span dir="ltr">{att.score}/{att.total}</span>
                      </p>
                      <p className="text-[var(--muted)]">
                        {new Date(att.timestamp).toLocaleDateString("ar-EG", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className={`rounded-full border px-3 py-1 font-bold ${
                        att.percentage >= 80
                          ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                          : att.percentage >= 50
                            ? "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]"
                            : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
                      }`}
                    >
                      {att.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="studio-panel rounded-[20px] p-6">
            <h2 className="text-xl font-bold text-[var(--text)]">نقاط تحتاج مراجعة</h2>
            {weakLessons.length === 0 ? (
              <p className="mt-3 text-base text-[var(--muted)]">
                مفيش موضوعات مسجلة للمراجعة حالياً. لو غلطت في سؤال أثناء الامتحان، موضوعه هيظهرلك هنا تلقائياً.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {weakLessons.map((wl) => (
                  <li key={wl.slug}>
                    <Link
                      href={`/courses/os/lessons/${wl.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[var(--analogy-border)] bg-[var(--analogy-bg)] px-3.5 py-2.5 text-base font-medium text-[var(--analogy-title)] hover:border-[var(--cyan)]"
                    >
                      <span>{wl.title}</span>
                      <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <dialog
        ref={confirmDialogRef}
        aria-labelledby="reset-dialog-title"
        className="w-full rounded-[20px] border border-[var(--line-strong)] bg-[var(--panel)] p-0 text-[var(--text)] shadow-2xl"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 id="reset-dialog-title" className="text-xl font-bold text-[var(--text)]">
              تأكيد مسح التقدم المحلي؟
            </h2>
            <button
              type="button"
              onClick={() => confirmDialogRef.current?.close()}
              aria-label="إغلاق"
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--cyan)]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-body)]">
            الإجراء ده هيمسح سجل الموضوعات المكتملة ونتائج الاختبارات المحفوظة في المتصفح ده بس.
          </p>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              autoFocus
              onClick={() => confirmDialogRef.current?.close()}
              className="min-h-11 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
            >
              إلغاء والاحتفاظ بتقدمي
            </button>
            <button
              type="button"
              onClick={confirmReset}
              className="min-h-11 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-2 text-base font-semibold text-[var(--danger-text)] hover:opacity-90"
            >
              نعم، امسح التقدم
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
