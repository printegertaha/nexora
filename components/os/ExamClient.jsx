"use client";

import Link from "next/link";
import { useState } from "react";
import { OS_QUESTION_BANK } from "@/data/os/questionBank";
import { getLessonBySlug, getModuleForLesson } from "@/data/os/lessons";
import { generateExamQuestions } from "@/lib/examEngine";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import { RichText } from "@/components/RichText";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  ResetIcon,
} from "@/components/Icons";

const DIFFICULTY_LABEL = {
  easy: {
    text: "أساسي",
    cls: "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]",
  },
  medium: {
    text: "متوسط",
    cls: "border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-text)]",
  },
  hard: {
    text: "متقدم",
    cls: "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]",
  },
};

export function ExamClient() {
  const { recordExamAttempt, progress } = useStudentProgress();

  const [phase, setPhase] = useState("instructions");
  const [examData, setExamData] = useState(null);
  const [lastSignature, setLastSignature] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const startNewExam = () => {
    const generated = generateExamQuestions(lastSignature);
    setExamData(generated);
    setLastSignature(generated.signature);
    setCurrentIdx(0);
    setAnswers({});
    setPhase("taking");
  };

  const questions = examData?.questions || [];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = questions.length === 6 && answeredCount === 6;

  const handleSelectOption = (questionId, optionIdx) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleSubmitExam = () => {
    if (!allAnswered) return;

    let correctCount = 0;
    const weakLessonsMap = new Map();

    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      } else {
        const lesson = getLessonBySlug(q.lessonSlug);
        if (lesson && !weakLessonsMap.has(lesson.slug)) {
          weakLessonsMap.set(lesson.slug, {
            slug: lesson.slug,
            title: lesson.title,
          });
        }
      }
    }

    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);

    recordExamAttempt({
      id: `attempt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      score: correctCount,
      total,
      percentage,
      weakLessons: Array.from(weakLessonsMap.values()),
    });

    setPhase("results");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6">
      <nav aria-label="مسار التنقل" className="text-sm font-medium text-[var(--muted)]">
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
            الامتحان التقييمي
          </li>
        </ol>
      </nav>

      {/* PHASE 1: INSTRUCTIONS */}
      {phase === "instructions" && (
        <section className="studio-hero rounded-[22px] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: "var(--cta-os-bg)",
                color: "var(--cta-os-text)",
              }}
            >
              <ClipboardCheckIcon className="h-6 w-6" />
            </span>
            <div>
              <p dir="ltr" lang="en" className="text-sm font-bold tracking-wide text-[var(--cyan)]">
                ASSESSMENT SYSTEM
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[var(--text)] sm:text-3xl">
                الامتحان التقييمي في أنظمة التشغيل
              </h1>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-body)] sm:text-lg">
                نظام تقييم متجدد مبني على بنك يضم{" "}
                <strong className="text-[var(--text)]">{OS_QUESTION_BANK.length} سؤالاً</strong>{" "}
                يغطي كل محاور وموضوعات أنظمة التشغيل.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 text-base">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
              <p className="font-bold text-[var(--text)]">6 أسئلة متجددة</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                في كل محاولة يتم اختيار 6 أسئلة عشوائية متنوعة بدون تكرار من مواضيع مختلفة.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
              <p className="font-bold text-[var(--text)]">مستويات متدرجة</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                الأسئلة موزعة بين الأساسي والمتوسط والمتقدم مع خلط ترتيب الاختيارات.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
              <p className="font-bold text-[var(--text)]">تقييم بعد التسليم</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                النتيجة والتفسيرات والموضوعات المقترحة للمراجعة بتظهر بعد الإجابة على كل الأسئلة.
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-2 text-base text-[var(--text-body)]">
            <li>• تقدر تتنقل بين الأسئلة الستة وتراجع إجاباتك بحرية قبل التسليم.</li>
            <li>• لن يظهر لك هل الإجابة صح أم خطأ أثناء الامتحان، ولن يتاح التسليم إلا بعد حل الـ 6 أسئلة بالكامل.</li>
            {progress.examAttempts.length > 0 && (
              <li className="font-semibold text-[var(--cyan)]">
                • عندك {progress.examAttempts.length} محاولة سابقة محفوظة في صفحة التقدم.
              </li>
            )}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-5">
            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-opacity hover:opacity-95"
              style={{
                background: "var(--cta-os-bg)",
                color: "var(--cta-os-text)",
              }}
            >
              <span>ابدأ الامتحان الآن (6 أسئلة)</span>
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <Link
              href="/courses/os/progress"
              className="inline-flex min-h-12 items-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-5 py-3 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
            >
              سجل محاولاتي السابقة
            </Link>
          </div>
        </section>
      )}

      {/* PHASE 2: TAKING EXAM */}
      {phase === "taking" && questions.length === 6 && (() => {
        const currentQ = questions[currentIdx];
        const diffMeta = DIFFICULTY_LABEL[currentQ.difficulty] || DIFFICULTY_LABEL.medium;
        const selectedOpt = answers[currentQ.id];
        const lessonMeta = getLessonBySlug(currentQ.lessonSlug);
        const modMeta = getModuleForLesson(lessonMeta);

        return (
          <div className="space-y-6">
            <section className="studio-panel rounded-[20px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-[var(--text)]">
                    امتحان أنظمة التشغيل — السؤال {currentIdx + 1} من 6
                  </h1>
                  <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">
                    أجبت {answeredCount} من أصل 6 أسئلة
                  </p>
                </div>

                <div className="flex flex-wrap gap-2" role="navigation" aria-label="أرقام الأسئلة">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === currentIdx;
                    const isAnswered = answers[q.id] !== undefined;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        aria-current={isCurrent ? "step" : undefined}
                        aria-label={`السؤال ${idx + 1}${isAnswered ? " (تمت الإجابة)" : " (لم يُجب)"}`}
                        className={`min-h-10 min-w-10 rounded-xl border px-3 text-base font-bold transition-colors ${
                          isCurrent
                            ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                            : isAnswered
                              ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                              : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-4 h-2.5 w-full overflow-hidden rounded-full border border-[var(--line)] bg-[var(--panel-2)]"
                role="progressbar"
                aria-valuenow={answeredCount}
                aria-valuemin={0}
                aria-valuemax={6}
                aria-label="تقدم الإجابة على أسئلة الامتحان"
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${(answeredCount / 6) * 100}%`,
                    background: "var(--cta-os-bg)",
                  }}
                />
              </div>
            </section>

            <section className="studio-panel rounded-[20px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--line)] bg-[var(--panel-2)] px-3 py-1 text-sm font-semibold text-[var(--blue)]">
                  {modMeta ? `المحور ${modMeta.number}: ${modMeta.title}` : "موضوع عام"}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 text-sm font-semibold ${diffMeta.cls}`}
                >
                  المستوى: {diffMeta.text}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold leading-relaxed text-[var(--text)] sm:text-2xl">
                <RichText text={currentQ.question} />
              </h2>

              <fieldset className="mt-6 space-y-3">
                <legend className="sr-only">اختيارات السؤال {currentIdx + 1}</legend>
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedOpt === idx;
                  return (
                    <label
                      key={idx}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-base leading-relaxed transition-colors sm:text-lg ${
                        chosen
                          ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                          : "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--text-body)] hover:border-[var(--blue)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`exam-${currentQ.id}`}
                        checked={chosen}
                        onChange={() => handleSelectOption(currentQ.id, idx)}
                        className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--cyan)]"
                      />
                      <span>
                        <RichText text={opt} />
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              <div className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2 text-base font-semibold text-[var(--text)] disabled:opacity-40 hover:border-[var(--cyan)]"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                    <span>السابق</span>
                  </button>

                  <button
                    type="button"
                    disabled={currentIdx === questions.length - 1}
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                    }
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2 text-base font-semibold text-[var(--text)] disabled:opacity-40 hover:border-[var(--cyan)]"
                  >
                    <span>التالي</span>
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <button
                    type="button"
                    disabled={!allAnswered}
                    onClick={handleSubmitExam}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-40 transition-opacity hover:opacity-95"
                    style={{
                      background: "var(--cta-os-bg)",
                      color: "var(--cta-os-text)",
                    }}
                  >
                    <CheckCircleIcon className="h-5 w-5" />
                    <span>تسليم الامتحان وعرض النتيجة</span>
                  </button>
                  {!allAnswered && (
                    <p className="text-sm font-medium text-[var(--muted)]">
                      متبقي {6 - answeredCount} سؤال قبل تفعيل زر التسليم.
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>
        );
      })()}

      {/* PHASE 3: RESULTS */}
      {phase === "results" && questions.length === 6 && (() => {
        const correctCount = questions.filter(
          (q) => answers[q.id] === q.correctIndex
        ).length;
        const incorrectCount = questions.length - correctCount;
        const pct = Math.round((correctCount / questions.length) * 100);

        const lessonsToReview = [];
        const seenSlugs = new Set();
        for (const q of questions) {
          if (answers[q.id] !== q.correctIndex && !seenSlugs.has(q.lessonSlug)) {
            seenSlugs.add(q.lessonSlug);
            const lesson = getLessonBySlug(q.lessonSlug);
            if (lesson) lessonsToReview.push(lesson);
          }
        }

        return (
          <div className="space-y-6">
            <section className="studio-hero rounded-[22px] p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 py-1 text-sm font-semibold text-[var(--cyan)]">
                    نتيجة المحاولة
                  </span>
                  <h1 className="mt-2 text-2xl font-bold text-[var(--text)] sm:text-3xl">
                    {pct >= 80
                      ? "ممتاز! فاهم الأساسيات بعمق"
                      : pct >= 50
                        ? "مستوى جيد، راجع النقاط اللي فاتتك"
                        : "بداية كويسة — راجع الموضوعات المقترحة وجرب تاني"}
                  </h1>
                </div>

                <div className="rounded-2xl border border-[var(--success-border)] bg-[var(--success-bg)] px-6 py-4 text-center">
                  <p className="text-3xl font-bold text-[var(--success-text)]" dir="ltr">
                    {pct}%
                  </p>
                  <p className="text-sm font-semibold text-[var(--success-text)] opacity-85">النسبة المئوية</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 text-center">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-4">
                  <p className="text-sm font-medium text-[var(--muted)]">الدرجة الإجمالية</p>
                  <p className="mt-1 text-2xl font-bold text-[var(--text)]" dir="ltr">
                    {correctCount} / 6
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--success-border)] bg-[var(--success-bg)] p-4">
                  <p className="text-sm font-medium text-[var(--success-text)]">إجابات صحيحة</p>
                  <p className="mt-1 text-2xl font-bold text-[var(--success-text)]">{correctCount}</p>
                </div>
                <div className="rounded-2xl border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4">
                  <p className="text-sm font-medium text-[var(--danger-text)]">إجابات خاطئة</p>
                  <p className="mt-1 text-2xl font-bold text-[var(--danger-text)]">{incorrectCount}</p>
                </div>
              </div>

              {lessonsToReview.length > 0 && (
                <div className="mt-6 rounded-2xl border border-[var(--analogy-border)] bg-[var(--analogy-bg)] p-5">
                  <h2 className="text-lg font-bold text-[var(--analogy-title)]">
                    موضوعات يُنصح بمراجعتها بناءً على إجاباتك:
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {lessonsToReview.map((lesson) => (
                      <Link
                        key={lesson.slug}
                        href={`/courses/os/lessons/${lesson.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--analogy-border)] bg-[var(--panel)] px-3.5 py-2 text-sm font-bold text-[var(--analogy-title)] hover:border-[var(--cyan)]"
                      >
                        <span>
                          الموضوع {lesson.order}: {lesson.title}
                        </span>
                        <ChevronLeftIcon className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--line)] pt-5">
                <button
                  type="button"
                  onClick={startNewExam}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold transition-opacity hover:opacity-95"
                  style={{
                    background: "var(--cta-os-bg)",
                    color: "var(--cta-os-text)",
                  }}
                >
                  <ResetIcon className="h-4 w-4" />
                  <span>محاولة جديدة بأسئلة مختلفة</span>
                </button>
                <Link
                  href="/courses/os/progress"
                  className="inline-flex min-h-11 items-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-5 py-2.5 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
                >
                  عرض سجل التقدم
                </Link>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[var(--text)]">
                مراجعة الأسئلة والتفسير الكامل
              </h2>

              {questions.map((q, idx) => {
                const userAnswerIdx = answers[q.id];
                const isCorrect = userAnswerIdx === q.correctIndex;
                const lesson = getLessonBySlug(q.lessonSlug);

                return (
                  <article
                    key={q.id}
                    className={`studio-panel rounded-[18px] border p-6 ${
                      isCorrect
                        ? "border-[var(--success-border)]"
                        : "border-[var(--danger-border)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 text-sm font-bold ${
                          isCorrect
                            ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                            : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
                        }`}
                      >
                        السؤال {idx + 1}: {isCorrect ? "✔ إجابة صحيحة" : "✘ إجابة خاطئة"}
                      </span>
                      {lesson && (
                        <Link
                          href={`/courses/os/lessons/${lesson.slug}`}
                          className="text-sm font-semibold text-[var(--blue)] hover:underline"
                        >
                          راجع: {lesson.title}
                        </Link>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[var(--text)]">
                      <RichText text={q.question} />
                    </h3>

                    <div className="mt-3 space-y-2 text-base">
                      {!isCorrect && (
                        <p className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3.5 py-2 text-[var(--danger-text)]">
                          <strong>إجابتك: </strong>
                          <RichText text={q.options[userAnswerIdx]} />
                        </p>
                      )}
                      <p className="rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] px-3.5 py-2 text-[var(--success-text)]">
                        <strong>الإجابة الصحيحة: </strong>
                        <RichText text={q.options[q.correctIndex]} />
                      </p>
                      <p className="rounded-xl border border-[var(--line)] bg-[var(--panel-inset)] px-3.5 py-2.5 text-[var(--text-body)]">
                        <strong className="text-[var(--text)]">التفسير: </strong>
                        <RichText text={q.explanation} />
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </div>
        );
      })()}
    </div>
  );
}
