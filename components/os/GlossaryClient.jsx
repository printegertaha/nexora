"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GLOSSARY_CATEGORIES, OS_GLOSSARY } from "@/data/os/glossary";
import { RichText } from "@/components/RichText";
import { CloseIcon, SearchBookIcon } from "@/components/Icons";

let cachedSupportsDisplayTransition;
function canTransitionDisplay() {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

async function closeDialogAnimated(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    if (dialog.hasAttribute("data-closing")) return;
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  if (dialog.open) {
    dialog.close();
  }
}

function GlossaryContent({ initialQuery }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");
  const [selectedLetter, setSelectedLetter] = useState("ALL");
  const [selectedEntry, setSelectedEntry] = useState(null);
  const dialogRef = useRef(null);

  const letters = useMemo(() => {
    const set = new Set(
      OS_GLOSSARY.map((entry) => entry.term.charAt(0).toUpperCase()),
    );
    return ["ALL", ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OS_GLOSSARY.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (
        selectedLetter !== "ALL" &&
        entry.term.charAt(0).toUpperCase() !== selectedLetter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, category, selectedLetter]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSelectedLetter("ALL");
  };

  const openEntryModal = (entry) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.removeAttribute("data-closing");
    setSelectedEntry(entry);
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  const closeEntryModal = useCallback(() => {
    closeDialogAnimated(dialogRef.current);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e) => {
      e.preventDefault();
      closeDialogAnimated(dialog);
    };
    dialog.addEventListener("cancel", handleCancel);

    // Light-dismiss fallback for browsers without native `closedby="any"` (e.g. Safari)
    let handleBackdropClick = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInsideContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInsideContent) {
          closeDialogAnimated(dialog);
        }
      };
      dialog.addEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      if (handleBackdropClick) {
        dialog.removeEventListener("click", handleBackdropClick);
      }
    };
  }, []);

  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - y) * 7).toFixed(2) + "deg";
    const ry = ((x - 0.5) * 7).toFixed(2) + "deg";
    el.style.setProperty("--mx", `${Math.round(x * 100)}%`);
    el.style.setProperty("--my", `${Math.round(y * 100)}%`);
    el.style.setProperty("--rx", rx);
    el.style.setProperty("--ry", ry);
  };

  const handlePointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const handleRelatedInModal = (relTerm) => {
    const exactMatch = OS_GLOSSARY.find(
      (item) => item.term.toLowerCase() === relTerm.toLowerCase(),
    );
    if (exactMatch) {
      setSelectedEntry(exactMatch);
      return;
    }
    setQuery(relTerm);
    setCategory("all");
    setSelectedLetter("ALL");
    closeEntryModal();
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6">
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
            قاموس المصطلحات
          </li>
        </ol>
      </nav>

      {/* Dictionary Hero */}
      <section className="studio-hero rounded-[22px] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mt-1.5 text-2xl font-bold text-[var(--text)] sm:text-3xl">
              قاموس مصطلحات أنظمة التشغيل
            </h1>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--text-body)]">
              المصطلح بالإنجليزي ومعناه بالعربي المبسط وتشبيه يثبّته (
              {OS_GLOSSARY.length} مصطلح) — اضغط على أي كارت للتركيز وقراءته
              بوضوح.
            </p>
          </div>
          <span className="inline-flex self-start rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-1 text-sm font-semibold text-[var(--blue)]">
            النتائج المعروضة: {filtered.length}
          </span>
        </div>
      </section>

      {/* Search & Filters */}
      <section
        aria-label="أدوات البحث والتصفية"
        className="studio-panel rounded-[20px] p-5 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <label
              htmlFor="glossary-search"
              className="mb-1.5 block text-sm font-bold text-[var(--text)]"
            >
              ابحث بالمصطلح الإنجليزي أو المعنى العربي
            </label>
            <div className="relative">
              <SearchBookIcon className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 text-[var(--muted)]" />
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="دوّر على مصطلح… مثال: Process أو Paging أو الذاكرة"
                className="min-h-11 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--panel-inset)] pr-11 pl-4 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--cyan)]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-wrap gap-2">
            {GLOSSARY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  category === cat.id
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-[var(--line)] bg-[var(--panel-2)] text-[var(--text-body)] hover:border-[var(--blue)] hover:text-[var(--text)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Alphabetical bar */}
        <div
          aria-label="التصفح بالحرف الأبجدي"
          className="flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-3"
          dir="ltr"
        >
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`min-h-9 min-w-9 rounded-lg border px-2.5 py-1 text-sm font-semibold transition-colors ${
                selectedLetter === letter
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-transparent bg-[var(--panel-2)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
              }`}
            >
              {letter === "ALL" ? "All" : letter}
            </button>
          ))}
        </div>
      </section>

      {/* Results Grid with Homepage-style 3D Portal Hover */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--line-strong)] bg-[var(--panel)] p-10 text-center">
          <p className="text-lg font-bold text-[var(--text)]">
            ملقيناش المصطلح ده حالياً
          </p>
          <p className="mt-2 text-base text-[var(--muted)]">
            جرّب كلمة تانية أو امسح الفلاتر لعرض كل الـ {OS_GLOSSARY.length}{" "}
            مصطلح.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-xl px-5 py-2 text-base font-bold transition-opacity hover:opacity-95"
            style={{
              background: "var(--cta-os-bg)",
              color: "var(--cta-os-text)",
            }}
          >
            عرض كل المصطلحات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              onClick={() => openEntryModal(entry)}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className="portal-card studio-panel group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[18px] p-5 hover:border-[#38bdf8] hover:shadow-[0_20px_50px_rgba(37,99,235,0.22)]"
            >
              {/* Cursor-tracked radial spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(280px circle at var(--mx, 50%) var(--my, 35%), rgba(56, 189, 248, 0.2), transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEntryModal(entry);
                    }}
                    className="text-start focus-visible:rounded-lg"
                  >
                    <h2
                      dir="ltr"
                      lang="en"
                      className="font-mono text-lg font-bold text-[var(--blue)] transition-colors group-hover:text-[var(--cyan)]"
                    >
                      {entry.term}
                    </h2>
                  </button>
                  <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--panel-2)] px-2.5 py-0.5 text-sm font-medium text-[var(--muted)]">
                    {
                      GLOSSARY_CATEGORIES.find((c) => c.id === entry.category)
                        ?.label
                    }
                  </span>
                </div>

                <p className="mt-3 text-base leading-relaxed text-[var(--text-body)]">
                  <RichText text={entry.definition} />
                </p>

                <div className="mt-3 border-t border-[var(--line)] pt-2.5 text-sm leading-relaxed text-[var(--success-text)]">
                  <strong>مثال: </strong>
                  <RichText text={entry.example} />
                </div>
              </div>

              {entry.related?.length > 0 && (
                <div className="relative z-10 mt-4 border-t border-[var(--line)] pt-3">
                  <p className="mb-1.5 text-sm font-semibold text-[var(--muted)]">
                    مرتبط بـ:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {entry.related.map((rel) => (
                      <button
                        key={rel}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuery(rel);
                          setCategory("all");
                          setSelectedLetter("ALL");
                        }}
                        dir="ltr"
                        lang="en"
                        className="rounded-lg border border-[var(--term-border)] bg-[var(--term-bg)] px-2.5 py-1 font-mono text-sm font-medium text-[var(--term-text)] hover:border-[var(--cyan)]"
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Focused Glossary Card Popup with Smooth Entry/Exit & Light Dismiss */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="glossary-modal-title"
        className="cosmic-dialog w-full rounded-[24px] border border-[var(--line-strong)] bg-[var(--panel)] p-0 text-[var(--text)] shadow-2xl"
      >
        {selectedEntry && (
          <div className="relative overflow-hidden p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 h-56 w-56 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(56, 189, 248, 0.7), rgba(139, 92, 246, 0.35), transparent 72%)",
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-3.5 py-1 text-sm font-semibold text-[var(--cyan)] sm:text-base">
                  {
                    GLOSSARY_CATEGORIES.find(
                      (c) => c.id === selectedEntry.category,
                    )?.label
                  }
                </span>
                <h2
                  id="glossary-modal-title"
                  dir="ltr"
                  lang="en"
                  className="mt-3 font-mono text-3xl font-bold text-[var(--blue)] sm:text-4xl"
                >
                  {selectedEntry.term}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeEntryModal}
                aria-label="إغلاق نافذة المصطلح"
                autoFocus
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] text-[var(--text)] transition-colors hover:border-[var(--cyan)]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative z-10 mt-6 space-y-6">
              <p className="text-xl leading-[1.9] text-[var(--text)] sm:text-2xl">
                <RichText text={selectedEntry.definition} />
              </p>

              <div className="rounded-2xl border border-[var(--success-border)] bg-[var(--success-bg)] p-5 text-lg leading-relaxed text-[var(--success-text)] sm:text-xl">
                <strong className="font-bold">مثال يثبّت الفكرة: </strong>
                <RichText text={selectedEntry.example} />
              </div>

              {selectedEntry.related?.length > 0 && (
                <div className="border-t border-[var(--line)] pt-5">
                  <p className="mb-2.5 text-base font-semibold text-[var(--muted)]">
                    مصطلحات مرتبطة (اضغط للانتقال):
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedEntry.related.map((rel) => (
                      <button
                        key={rel}
                        type="button"
                        onClick={() => handleRelatedInModal(rel)}
                        dir="ltr"
                        lang="en"
                        className="rounded-xl border border-[var(--term-border)] bg-[var(--term-bg)] px-3.5 py-2 font-mono text-base font-semibold text-[var(--term-text)] transition-colors hover:border-[var(--cyan)]"
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export function GlossaryClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  return <GlossaryContent key={initialQuery} initialQuery={initialQuery} />;
}
