"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import { CourseSidebar } from "@/components/os/CourseSidebar";
import { LessonDiagram } from "@/components/os/LessonDiagram";
import { LessonInteractiveLab } from "@/components/os/LessonInteractiveLab";
import { RichText } from "@/components/RichText";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LightbulbIcon,
  PlayLabIcon,
} from "@/components/Icons";
import { TOTAL_LESSONS_COUNT } from "@/data/os/lessons";

export function LessonView({ lesson, moduleInfo, prevLesson, nextLesson }) {
  const {
    progress,
    hydrated,
    markLessonVisited,
    toggleLessonComplete,
    markKnowledgeCheckPassed,
    markLessonComplete,
  } = useStudentProgress();

  const [extraOpen, setExtraOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submittedCheck, setSubmittedCheck] = useState(false);
  const extraPanelId = useId();

  useEffect(() => {
    markLessonVisited(lesson.slug);
  }, [lesson.slug, markLessonVisited]);

  const isCompleted =
    hydrated && progress.completedLessons.includes(lesson.slug);
  const kcPassedAlready =
    hydrated && progress.knowledgeChecksPassed.includes(lesson.slug);

  const handleSubmitCheck = () => {
    if (selectedOption === null) return;
    setSubmittedCheck(true);
    if (selectedOption === lesson.knowledgeCheck.correctIndex) {
      markKnowledgeCheckPassed(lesson.slug);
      markLessonComplete(lesson.slug);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Breadcrumbs */}
      <nav aria-label="مسار التنقل" className="mb-5 text-sm font-medium text-[var(--muted)]">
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
          <li>
            <Link href="/courses/os/topics" className="hover:text-[var(--cyan)]">
              الموضوعات
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {moduleInfo && (
            <>
              <li className="text-[var(--muted)]">
                المحور {moduleInfo.number}: {moduleInfo.title}
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li aria-current="page" className="font-semibold text-[var(--text)]">
            الموضوع {lesson.order}
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
        <CourseSidebar currentSlug={lesson.slug} />

        <article className="min-w-0 flex-1 space-y-6">
          {/* Topic Head */}
          <header className="studio-hero rounded-[20px] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/courses/os/topics"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--blue)] hover:underline"
              >
                <ChevronRightIcon className="h-4 w-4" />
                <span>الرجوع لدليل الموضوعات</span>
              </Link>

              <button
                type="button"
                onClick={() => toggleLessonComplete(lesson.slug)}
                aria-pressed={isCompleted}
                className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
                  isCompleted
                    ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                    : "border-[var(--line-strong)] bg-[var(--panel-2)] text-[var(--text)] hover:border-[var(--cyan)]"
                }`}
              >
                <CheckCircleIcon
                  className={`h-4 w-4 ${
                    isCompleted ? "text-[var(--green)]" : "text-[var(--muted)]"
                  }`}
                />
                <span>{isCompleted ? "تم دراسة الموضوع ✔" : "علّم الموضوع كمكتمل"}</span>
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span dir="ltr" lang="en" className="text-sm font-bold tracking-wide text-[var(--cyan)]">
                TOPIC {String(lesson.order).padStart(2, "0")} / {TOTAL_LESSONS_COUNT}
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--panel-2)] px-3 py-0.5 text-sm font-medium text-[var(--text-body)]">
                ~{lesson.estimatedMinutes} دقائق
              </span>
              {moduleInfo && (
                <span className="rounded-full border border-[var(--line)] bg-[var(--panel-inset)] px-3 py-0.5 text-sm font-medium text-[var(--blue)]">
                  المحور {moduleInfo.number}
                </span>
              )}
            </div>

            <h1 className="heading-balance mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl lg:text-4xl">
              {lesson.title}
            </h1>
            <p dir="ltr" lang="en" className="mt-1 text-sm font-semibold text-[var(--blue)]">
              {lesson.englishTitle}
            </p>

            <div className="mt-4 rounded-xl border-r-[3px] border border-[var(--line)] border-r-[var(--callout-border)] bg-[var(--callout-bg)] px-4 py-3 text-base leading-relaxed text-[var(--callout-text)]">
              <strong className="text-[var(--text)]">ليه الموضوع ده مهم؟ </strong>
              <RichText text={lesson.whyItMatters} />
            </div>

            <div className="mt-5">
              <h2 className="text-base font-bold text-[var(--text)]">
                هتطلع فاهم إيه من الموضوع ده؟
              </h2>
              <ul className="mt-2.5 space-y-2 text-base text-[var(--text-body)]">
                {lesson.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--cyan)]" aria-hidden="true" />
                    <span>
                      <RichText text={obj} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Main Explanation */}
          <section
            aria-labelledby="explanation-heading"
            className="studio-panel rounded-[18px] p-6 sm:p-7"
          >
            <h2
              id="explanation-heading"
              className="text-xl font-bold text-[var(--text)] sm:text-2xl"
            >
              الشرح المبسط
            </h2>
            <div className="lesson-prose mt-4 max-w-[68ch] space-y-4">
              {lesson.explanation.map((para, i) => (
                <p key={i} className="whitespace-pre-line">
                  <RichText text={para} />
                </p>
              ))}
            </div>

            {/* Warm Analogy Box */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--analogy-border)] bg-[var(--analogy-bg)] p-4 sm:p-5">
              <LightbulbIcon className="mt-0.5 h-6 w-6 shrink-0 text-[var(--amber)]" />
              <div>
                <h3 className="text-base font-bold text-[var(--analogy-title)] sm:text-lg">
                  {lesson.analogy.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[var(--analogy-text)]">
                  <RichText text={lesson.analogy.text} />
                </p>
              </div>
            </div>
          </section>

          {/* Visual Diagram & Technical Example */}
          <section
            aria-labelledby="visual-heading"
            className="studio-panel rounded-[18px] p-6 sm:p-7 space-y-6"
          >
            <div>
              <h2
                id="visual-heading"
                className="text-xl font-bold text-[var(--text)] sm:text-2xl"
              >
                تصور بصري ومثال تقني
              </h2>
              <div className="mt-4">
                <LessonDiagram type={lesson.diagramType} />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[var(--text)]">
                <RichText text={lesson.technicalExample.title} />
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-[var(--text-body)]">
                <RichText text={lesson.technicalExample.description} />
              </p>
              {lesson.technicalExample.code && (
                <pre className="code-surface mt-3 p-4 text-sm leading-relaxed sm:text-[15px]">
                  <code>{lesson.technicalExample.code}</code>
                </pre>
              )}
            </div>
          </section>

          {/* Interactive Lesson Lab */}
          <section
            aria-labelledby="lab-heading"
            className="rounded-[18px] border border-[var(--pill-active-border)] bg-[var(--panel)] p-6 sm:p-7 shadow-[var(--card-shadow)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-semibold text-[var(--cyan)]">
                  <PlayLabIcon className="h-4 w-4" />
                  <span>تجربة تفاعلية</span>
                </span>
                <h2
                  id="lab-heading"
                  className="mt-2 text-xl font-bold text-[var(--text)] sm:text-2xl"
                >
                  جرّب بنفسك عشان تثبت الفكرة
                </h2>
              </div>
              <Link
                href="/courses/os/playground"
                className="text-sm font-semibold text-[var(--blue)] hover:underline"
              >
                افتح المحاكي الشامل ←
              </Link>
            </div>

            <p className="mt-2 mb-5 text-base text-[var(--text-body)]">
              <RichText text={lesson.interactivePrompt} />
            </p>

            <LessonInteractiveLab type={lesson.interactiveType} />
          </section>

          {/* Key Terms & Misconceptions */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <section
              aria-labelledby="terms-heading"
              className="studio-panel rounded-[18px] p-6"
            >
              <h2 id="terms-heading" className="text-lg font-bold text-[var(--text)]">
                مصطلحات مهمة في الموضوع
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                اضغط على أي مصطلح لقراءة تعريفه الكامل في القاموس.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {lesson.keyTerms.map((term) => (
                  <Link
                    key={term}
                    href={`/courses/os/glossary?q=${encodeURIComponent(term)}`}
                    dir="ltr"
                    lang="en"
                    className="inline-flex items-center rounded-lg border border-[var(--term-border)] bg-[var(--term-bg)] px-3 py-1.5 font-mono text-sm font-semibold text-[var(--term-text)] transition-colors hover:border-[var(--cyan)]"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="myths-heading"
              className="studio-panel rounded-[18px] p-6"
            >
              <div className="flex items-center gap-2 text-[var(--danger-text)]">
                <AlertTriangleIcon className="h-5 w-5 shrink-0 text-[var(--danger)]" />
                <h2 id="myths-heading" className="text-lg font-bold text-[var(--text)]">
                  أخطاء ومفاهيم شائعة
                </h2>
              </div>
              <div className="mt-3 space-y-3">
                {lesson.misconceptions.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3.5 text-sm leading-relaxed sm:text-base"
                  >
                    <p className="font-bold text-[var(--danger-text)]">
                      ✘ الشائع غلط: <RichText text={item.myth} />
                    </p>
                    <p className="mt-1.5 text-[var(--text)]">
                      <strong className="text-[var(--success-text)]">✔ الصح: </strong>
                      <RichText text={item.reality} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Expandable "عايز تعرف أكتر؟" */}
          <section className="studio-panel overflow-hidden rounded-[18px]">
            <h2 className="sr-only">معلومات إضافية</h2>
            <button
              type="button"
              onClick={() => setExtraOpen((prev) => !prev)}
              aria-expanded={extraOpen}
              aria-controls={extraPanelId}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start transition-colors hover:bg-[var(--panel-2)]"
            >
              <span className="text-lg font-bold text-[var(--text)]">
                {lesson.extraInfo.title} (تعمّق اختياري)
              </span>
              <ChevronDownIcon
                className={`h-5 w-5 shrink-0 text-[var(--muted)] transition-transform ${
                  extraOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {extraOpen && (
              <div
                id={extraPanelId}
                className="border-t border-[var(--line)] bg-[var(--panel-inset)] px-6 py-5"
              >
                <ul className="space-y-2.5 text-base leading-relaxed text-[var(--text-body)]">
                  {lesson.extraInfo.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--violet)]" aria-hidden="true" />
                      <span>
                        <RichText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Short Knowledge Check */}
          <section
            aria-labelledby="kc-heading"
            className="studio-panel rounded-[18px] p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="kc-heading" className="text-xl font-bold text-[var(--text)]">
                تأكيد سريع للفهم
              </h2>
              {kcPassedAlready && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3 py-1 text-sm font-semibold text-[var(--success-text)]">
                  <CheckCircleIcon className="h-4 w-4" />
                  <span>اتحل صح</span>
                </span>
              )}
            </div>

            <p className="mt-3 text-base font-semibold leading-relaxed text-[var(--text)] sm:text-lg">
              <RichText text={lesson.knowledgeCheck.question} />
            </p>

            <fieldset className="mt-4 space-y-2.5">
              <legend className="sr-only">اختر الإجابة الصحيحة</legend>
              {lesson.knowledgeCheck.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === lesson.knowledgeCheck.correctIndex;

                let optionStyle =
                  "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--text-body)] hover:border-[var(--blue)]";
                if (submittedCheck) {
                  if (isCorrect) {
                    optionStyle =
                      "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]";
                  } else if (isSelected && !isCorrect) {
                    optionStyle =
                      "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]";
                  }
                } else if (isSelected) {
                  optionStyle =
                    "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]";
                }

                return (
                  <label
                    key={idx}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-base transition-colors ${optionStyle}`}
                  >
                    <input
                      type="radio"
                      name={`kc-${lesson.slug}`}
                      checked={isSelected}
                      onChange={() => {
                        setSelectedOption(idx);
                        setSubmittedCheck(false);
                      }}
                      className="mt-1 h-4 w-4 shrink-0 accent-[var(--cyan)]"
                    />
                    <span className="leading-relaxed">
                      <RichText text={opt} />
                    </span>
                  </label>
                );
              })}
            </fieldset>

            <div className="mt-4">
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitCheck}
                className="min-h-11 rounded-xl px-5 py-2 text-base font-bold disabled:opacity-45 transition-opacity hover:opacity-95"
                style={{
                  background: "var(--cta-os-bg)",
                  color: "var(--cta-os-text)",
                }}
              >
                تحقق من الإجابة
              </button>
            </div>

            {submittedCheck && (
              <div
                role="status"
                className={`mt-4 rounded-xl border p-4 text-base leading-relaxed ${
                  selectedOption === lesson.knowledgeCheck.correctIndex
                    ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                    : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
                }`}
              >
                <p className="font-bold">
                  {selectedOption === lesson.knowledgeCheck.correctIndex
                    ? "✔ إجابة ممتازة!"
                    : "✘ إجابة غير دقيقة، راجع التفسير:"}
                </p>
                <p className="mt-1">
                  <RichText text={lesson.knowledgeCheck.explanation} />
                </p>
              </div>
            )}
          </section>

          {/* Summary Callout */}
          <section
            aria-labelledby="summary-heading"
            className="rounded-[18px] border border-[var(--line-strong)] border-r-4 border-r-[var(--callout-border)] bg-[var(--callout-bg)] p-6 sm:p-7"
          >
            <h2 id="summary-heading" className="text-lg font-bold text-[var(--cyan)]">
              خلاصة الموضوع في سطرين
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--callout-text)] sm:text-lg">
              <RichText text={lesson.summary} />
            </p>
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="التنقل بين الموضوعات"
            className="flex flex-col gap-3 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            {prevLesson ? (
              <Link
                href={`/courses/os/lessons/${prevLesson.slug}`}
                className="flex min-h-12 items-center gap-3 rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] px-4 py-3 text-[var(--text)] transition-colors hover:border-[var(--cyan)] sm:max-w-[46%]"
              >
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--muted)]" />
                <div className="min-w-0">
                  <p className="text-sm text-[var(--muted)]">الموضوع السابق</p>
                  <p className="truncate text-base font-bold text-[var(--text)]">
                    {prevLesson.title}
                  </p>
                </div>
              </Link>
            ) : (
              <Link
                href="/courses/os/topics"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--panel)] px-4 py-3 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
              >
                <ChevronRightIcon className="h-5 w-5 text-[var(--muted)]" />
                <span>العودة لدليل الموضوعات</span>
              </Link>
            )}

            {nextLesson ? (
              <Link
                href={`/courses/os/lessons/${nextLesson.slug}`}
                onClick={() => markLessonComplete(lesson.slug)}
                className="flex min-h-12 items-center justify-between gap-3 rounded-xl px-5 py-3 transition-opacity hover:opacity-95 sm:max-w-[46%]"
                style={{
                  background: "var(--cta-os-bg)",
                  color: "var(--cta-os-text)",
                }}
              >
                <div className="min-w-0 text-start">
                  <p className="text-sm font-semibold opacity-85">الموضوع التالي</p>
                  <p className="truncate text-base font-bold">{nextLesson.title}</p>
                </div>
                <ChevronLeftIcon className="h-5 w-5 shrink-0" />
              </Link>
            ) : (
              <Link
                href="/courses/os/exam"
                onClick={() => markLessonComplete(lesson.slug)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-5 py-3 text-base font-bold text-[var(--success-text)] hover:opacity-95"
              >
                <span>انتهيت من استكشاف الموضوعات! اختبر نفسك</span>
                <ChevronLeftIcon className="h-5 w-5" />
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
