"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SUBJECTS, UPCOMING_SUBJECT_MESSAGE } from "@/data/subjects";
import { CloseIcon } from "@/components/Icons";

function PortalArtwork({ theme }) {
  switch (theme) {
    case "blue":
      return (
        <svg aria-hidden="true" viewBox="0 0 180 140" className="h-32 w-full" fill="none">
          <circle cx="90" cy="70" r="52" stroke="url(#os-ring)" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="90" cy="70" r="36" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="68" y="48" width="44" height="44" rx="10" stroke="#60a5fa" strokeWidth="2" fill="rgba(56,189,248,0.1)" />
          <rect x="79" y="59" width="22" height="22" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#52d7e8" strokeWidth="1.5" />
          <path d="M90 18V32M90 108V122M38 70H52M128 70H142" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="os-ring" x1="38" y1="18" x2="142" y2="122" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38bdf8" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "violet":
      return (
        <svg aria-hidden="true" viewBox="0 0 180 140" className="h-32 w-full" fill="none">
          <path d="M35 98 C65 30, 115 110, 145 42" stroke="url(#alg-line)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M35 46 L90 70 L145 96" stroke="#8b5cf6" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="35" cy="98" r="8" fill="#8b5cf6" fillOpacity="0.3" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="90" cy="70" r="10" fill="#38bdf8" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="2" />
          <circle cx="145" cy="42" r="8" fill="#ec4899" fillOpacity="0.28" stroke="#f472b6" strokeWidth="2" />
          <defs>
            <linearGradient id="alg-line" x1="35" y1="98" x2="145" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="0.5" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "indigo":
      return (
        <svg aria-hidden="true" viewBox="0 0 180 140" className="h-32 w-full" fill="none">
          <path d="M90 30 L52 68 M90 30 L128 68 M52 68 L34 108 M52 68 L72 108 M128 68 L108 108 M128 68 L146 108" stroke="#818cf8" strokeOpacity="0.65" strokeWidth="2" />
          <circle cx="90" cy="30" r="9" fill="#6366f1" fillOpacity="0.35" stroke="#a5b4fc" strokeWidth="2" />
          <circle cx="52" cy="68" r="8" fill="#8b5cf6" fillOpacity="0.35" stroke="#c4b5fd" strokeWidth="2" />
          <circle cx="128" cy="68" r="8" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="34" cy="108" r="6" fill="#818cf8" fillOpacity="0.4" stroke="#a5b4fc" strokeWidth="1.5" />
          <circle cx="72" cy="108" r="6" fill="#818cf8" fillOpacity="0.4" stroke="#a5b4fc" strokeWidth="1.5" />
          <circle cx="108" cy="108" r="6" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="146" cy="108" r="6" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 180 140" className="h-32 w-full" fill="none">
          <path d="M40 42 L90 34 L140 50 M40 42 L90 70 L140 50 M40 98 L90 70 L140 96 M40 98 L90 108 L140 96" stroke="#ec4899" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="40" cy="42" r="6" fill="#a855f7" fillOpacity="0.45" stroke="#c084fc" strokeWidth="1.5" />
          <circle cx="40" cy="98" r="6" fill="#a855f7" fillOpacity="0.45" stroke="#c084fc" strokeWidth="1.5" />
          <circle cx="90" cy="34" r="7" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="90" cy="70" r="9" fill="#ec4899" fillOpacity="0.4" stroke="#f472b6" strokeWidth="2" />
          <circle cx="90" cy="108" r="7" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="140" cy="50" r="7" fill="#ec4899" fillOpacity="0.45" stroke="#f472b6" strokeWidth="2" />
          <circle cx="140" cy="96" r="7" fill="#ec4899" fillOpacity="0.45" stroke="#f472b6" strokeWidth="2" />
        </svg>
      );
  }
}

const PORTAL_ACCENTS = {
  blue: {
    ring: "hover:border-[#38bdf8] focus-visible:border-[#38bdf8]",
    glow: "rgba(56, 189, 248, 0.24)",
    shadow: "hover:shadow-[0_20px_50px_rgba(37,99,235,0.28)]",
    titleAccent: "group-hover:text-[#38bdf8] [html[data-theme='light']_&]:group-hover:text-[#2563eb]",
  },
  violet: {
    ring: "hover:border-[#8b5cf6] focus-visible:border-[#8b5cf6]",
    glow: "rgba(139, 92, 246, 0.24)",
    shadow: "hover:shadow-[0_20px_50px_rgba(109,40,217,0.26)]",
    titleAccent: "group-hover:text-[#a78bfa] [html[data-theme='light']_&]:group-hover:text-[#6d28d9]",
  },
  indigo: {
    ring: "hover:border-[#818cf8] focus-visible:border-[#818cf8]",
    glow: "rgba(99, 102, 241, 0.24)",
    shadow: "hover:shadow-[0_20px_50px_rgba(79,70,229,0.26)]",
    titleAccent: "group-hover:text-[#a5b4fc] [html[data-theme='light']_&]:group-hover:text-[#4338ca]",
  },
  pink: {
    ring: "hover:border-[#ec4899] focus-visible:border-[#ec4899]",
    glow: "rgba(236, 72, 153, 0.22)",
    shadow: "hover:shadow-[0_20px_50px_rgba(219,39,119,0.24)]",
    titleAccent: "group-hover:text-[#f472b6] [html[data-theme='light']_&]:group-hover:text-[#db2777]",
  },
};

export function SubjectGrid() {
  const dialogRef = useRef(null);
  const [selectedUpcoming, setSelectedUpcoming] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }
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

  const openUpcomingDialog = (subject) => {
    setSelectedUpcoming(subject);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SUBJECTS.map((subject, index) => {
          const accent = PORTAL_ACCENTS[subject.portalTheme] || PORTAL_ACCENTS.blue;

          const cardInner = (
            <>
              {/* Interactive cursor spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 35%), ${accent.glow}, transparent 70%)`,
                }}
              />

              {/* Top status row */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="font-mono text-sm font-semibold text-[var(--muted)]"
                >
                  0{index + 1}
                </span>

                {subject.available ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-bg)] px-2.5 py-0.5 text-sm font-semibold text-[var(--success-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)]" />
                    <span dir="ltr">OPEN</span>
                  </span>
                ) : (
                  <span
                    dir="ltr"
                    className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--panel-2)] px-2.5 py-0.5 text-sm font-semibold tracking-wider text-[var(--muted)]"
                  >
                    SOON
                  </span>
                )}
              </div>

              {/* Central Portal Visual */}
              <div className="relative z-10 my-auto flex items-center justify-center py-4 transition-transform duration-300 group-hover:scale-105">
                <PortalArtwork theme={subject.portalTheme} />
              </div>

              {/* Bottom Subject Name */}
              <div className="relative z-10 border-t border-[var(--line)] pt-4">
                <h2
                  dir="ltr"
                  lang="en"
                  className={`font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text)] transition-colors sm:text-2xl ${accent.titleAccent}`}
                >
                  {subject.titleEn}
                </h2>
                <p className="mt-1 text-base font-medium text-[var(--muted)]">
                  {subject.titleAr}
                </p>
              </div>
            </>
          );

          const baseClass = `portal-card group relative flex min-h-[290px] sm:min-h-[330px] lg:min-h-[370px] flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--panel)]/95 p-6 text-start ${accent.ring} ${accent.shadow}`;

          if (subject.available && subject.href) {
            return (
              <Link
                key={subject.id}
                href={subject.href}
                onMouseMove={handlePointerMove}
                onMouseLeave={handlePointerLeave}
                className={baseClass}
              >
                {cardInner}
              </Link>
            );
          }

          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => openUpcomingDialog(subject)}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              className={baseClass}
            >
              {cardInner}
            </button>
          );
        })}
      </div>

      {/* Upcoming Subject Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="upcoming-dialog-title"
        className="w-full rounded-[22px] border border-[var(--line-strong)] bg-[var(--panel)] p-0 text-[var(--text)] shadow-2xl"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              {selectedUpcoming && (
                <p dir="ltr" lang="en" className="text-sm font-bold tracking-wide text-[var(--violet)]">
                  {selectedUpcoming.titleEn} · SOON
                </p>
              )}
              <h1
                id="upcoming-dialog-title"
                className="mt-1 text-xl font-bold text-[var(--text)]"
              >
                {selectedUpcoming ? selectedUpcoming.titleAr : "قريباً"}
              </h1>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="إغلاق النافذة"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] text-[var(--text)] hover:border-[var(--cyan)]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] p-4 text-base leading-relaxed text-[var(--warn-text)]">
            {UPCOMING_SUBJECT_MESSAGE}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeDialog}
              autoFocus
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-4 py-2 text-base font-semibold text-[var(--text)] hover:border-[var(--cyan)]"
            >
              حسناً
            </button>
            <Link
              href="/courses/os"
              onClick={closeDialog}
              className="inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2 text-base font-bold text-white"
              style={{ background: "var(--cta-bg)" }}
            >
              افتح Operating System
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
