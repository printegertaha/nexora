"use client";

import Link from "next/link";
import { useState } from "react";
import { OS_MODULES } from "@/data/os/modules";
import { OS_PRACTICE_DRILLS } from "@/data/os/practiceDrills";
import { useStudentProgress } from "@/hooks/useStudentProgress";
import { RichText } from "@/components/RichText";
import { CheckCircleIcon } from "@/components/Icons";

export function PracticeClient() {
  const { progress, hydrated, markDrillComplete } = useStudentProgress();
  const [selectedModule, setSelectedModule] = useState("all");
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});

  const visibleDrills =
    selectedModule === "all"
      ? OS_PRACTICE_DRILLS
      : OS_PRACTICE_DRILLS.filter((d) => d.moduleId === selectedModule);

  const solvedCount = hydrated ? progress.completedDrills.length : 0;

  const handleCheck = (drill) => {
    if (answers[drill.id] === undefined) return;
    setChecked((prev) => ({ ...prev, [drill.id]: true }));
    if (answers[drill.id] === drill.correctIndex) {
      markDrillComplete(drill.id);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6">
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
            التمارين
          </li>
        </ol>
      </nav>

      <section className="studio-hero rounded-[22px] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p dir="ltr" lang="en" className="text-sm font-bold tracking-wide text-[var(--cyan)]">
              OS PRACTICE DRILLS
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-[var(--text)] sm:text-3xl">
              تمارين وسيناريوهات أنظمة التشغيل
            </h1>
            <p className="mt-2 max-w-3xl text-base text-[var(--text-body)]">
              اختبر نفسك في مواقف عملية لأنظمة التشغيل مع تصحيح فوري وشرح مفصل لكل سيناريو.
            </p>
          </div>
          <span className="inline-flex self-start rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-3.5 py-1 text-sm font-semibold text-[var(--success-text)]">
            تم حل {solvedCount} من {OS_PRACTICE_DRILLS.length} سيناريو
          </span>
        </div>
      </section>

      <div className="space-y-5">
          {/* Topic group filter */}
          <div className="flex flex-wrap gap-2 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-4">
            <button
              type="button"
              onClick={() => setSelectedModule("all")}
              className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${
                selectedModule === "all"
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--blue)]"
              }`}
            >
              كل المحاور ({OS_PRACTICE_DRILLS.length})
            </button>
            {OS_MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModule(m.id)}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${
                  selectedModule === m.id
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--blue)]"
                }`}
              >
                المحور {m.number}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {visibleDrills.map((drill) => {
              const mod = OS_MODULES.find((m) => m.id === drill.moduleId);
              const selected = answers[drill.id];
              const isChecked = Boolean(checked[drill.id]);
              const isSolved =
                hydrated && progress.completedDrills.includes(drill.id);

              return (
                <article
                  key={drill.id}
                  className="studio-panel flex flex-col justify-between rounded-[18px] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--line)] bg-[var(--panel-2)] px-3 py-0.5 text-sm font-semibold text-[var(--blue)]">
                        المحور {mod?.number}: {mod?.title}
                      </span>
                      {isSolved && (
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--green)]">
                          <CheckCircleIcon className="h-4 w-4" />
                          <span>مكتمل</span>
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-[var(--text)]">
                      <RichText text={drill.title} />
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-[var(--text-body)]">
                      <RichText text={drill.prompt} />
                    </p>

                    <fieldset className="mt-4 space-y-2.5">
                      <legend className="sr-only">خيارات التمرين</legend>
                      {drill.options.map((opt, idx) => {
                        const chosen = selected === idx;
                        const correct = idx === drill.correctIndex;
                        let cls =
                          "border-[var(--line)] bg-[var(--panel-inset)] text-[var(--text-body)] hover:border-[var(--blue)]";
                        if (isChecked) {
                          if (correct) {
                            cls =
                              "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]";
                          } else if (chosen) {
                            cls =
                              "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]";
                          }
                        } else if (chosen) {
                          cls =
                            "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]";
                        }
                        return (
                          <label
                            key={idx}
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-base ${cls}`}
                          >
                            <input
                              type="radio"
                              name={drill.id}
                              checked={chosen}
                              onChange={() => {
                                setAnswers((prev) => ({ ...prev, [drill.id]: idx }));
                                setChecked((prev) => ({ ...prev, [drill.id]: false }));
                              }}
                              className="mt-1 h-4 w-4 shrink-0 accent-[var(--cyan)]"
                            />
                            <span>
                              <RichText text={opt} />
                            </span>
                          </label>
                        );
                      })}
                    </fieldset>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      disabled={selected === undefined}
                      onClick={() => handleCheck(drill)}
                      className="min-h-11 rounded-xl px-5 py-2 text-base font-bold disabled:opacity-45 transition-opacity hover:opacity-95"
                      style={{
                        background: "var(--cta-os-bg)",
                        color: "var(--cta-os-text)",
                      }}
                    >
                      تحقق من الحل
                    </button>

                    {isChecked && (
                      <div
                        role="status"
                        className={`mt-3 rounded-xl border p-3.5 text-base leading-relaxed ${
                          selected === drill.correctIndex
                            ? "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]"
                            : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]"
                        }`}
                      >
                        <p className="font-bold">
                          {selected === drill.correctIndex
                            ? "✔ أحسنت!"
                            : "✘ راجع الفكرة:"}
                        </p>
                        <p className="mt-1">
                          <RichText text={drill.explanation} />
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
    </div>
  );
}
