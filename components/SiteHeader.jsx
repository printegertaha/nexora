"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { NexoraXMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";

const GLOBAL_NAV_LINKS = [
  { href: "/", label: "الرئيسية", exact: true },
  {
    href: "/courses/os",
    label: "Operating System",
    matchPrefix: "/courses/os",
    ltr: true,
  },
];

const OS_NAV_LINKS = [
  { href: "/", label: "الرئيسية", exact: true },
  {
    href: "/courses/os",
    label: "المحاكي",
    matchPaths: ["/courses/os", "/courses/os/playground"],
  },
  {
    href: "/courses/os/topics",
    label: "الموضوعات",
    matchPrefix: "/courses/os/lessons",
  },
  { href: "/courses/os/glossary", label: "المصطلحات" },
  { href: "/courses/os/practice", label: "التمارين" },
  { href: "/courses/os/exam", label: "الامتحان" },
  { href: "/courses/os/progress", label: "التقدم" },
];

const SECTION_NAV_MAP = [
  {
    prefix: "/courses/os",
    links: OS_NAV_LINKS,
    label: "تنقل قسم أنظمة التشغيل",
  },
  {
    prefix: "/courses/algorithms",
    links: GLOBAL_NAV_LINKS,
    label: "تنقل قسم الخوارزميات",
  },
  {
    prefix: "/courses/data-structures",
    links: GLOBAL_NAV_LINKS,
    label: "تنقل قسم هياكل البيانات",
  },
  {
    prefix: "/courses/machine-learning",
    links: GLOBAL_NAV_LINKS,
    label: "تنقل قسم تعلم الآلة",
  },
];

function getNavForPath(pathname) {
  const matched = SECTION_NAV_MAP.find((section) =>
    pathname.startsWith(section.prefix),
  );
  if (matched) return matched;
  return { links: GLOBAL_NAV_LINKS, label: "التنقل الرئيسي" };
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const { links, label: navAriaLabel } = getNavForPath(pathname);

  const isActive = (item) => {
    if (item.matchPaths) return item.matchPaths.includes(pathname);
    if (item.exact) return pathname === item.href;
    if (pathname === item.href) return true;
    if (item.matchPrefix && pathname.startsWith(item.matchPrefix)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1720px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Identity: Custom X mark + NEXORA + Learn Different. */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl px-1 py-0.5 text-[var(--text)] transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)]">
            <NexoraXMark className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="flex items-baseline gap-1.5">
              <span
                dir="ltr"
                lang="en"
                className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.06em] text-[var(--text)]"
              >
                NE<span className="text-[var(--violet)]">X</span>ORA
              </span>
              <span className="text-sm font-bold text-[var(--muted)]">
                نـِكسورا
              </span>
            </span>
            <span
              dir="ltr"
              lang="en"
              className="text-[0.75rem] font-medium tracking-[0.05em] text-[var(--muted)] sm:text-[0.8125rem]"
            >
              Learn Different.
            </span>
          </span>
        </Link>

        {/* Section-scoped Pill Navigation */}
        <nav
          aria-label={navAriaLabel}
          className="hidden items-center gap-1 rounded-2xl border border-[var(--line)] bg-[var(--panel-inset)] p-1 lg:flex"
        >
          {links.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                dir={item.ltr ? "ltr" : undefined}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                    : "border-transparent text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-2.5 text-[var(--text)] transition-colors hover:border-[var(--cyan)] lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id={mobileMenuId}
          className="border-t border-[var(--line)] bg-[var(--panel)] px-4 py-3 shadow-xl lg:hidden"
        >
          <nav
            aria-label="قائمة التنقل على الموبايل"
            className="flex flex-col gap-1.5"
          >
            {links.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between rounded-xl border px-3.5 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                      : "border-transparent text-[var(--text-body)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
                  }`}
                >
                  <span dir={item.ltr ? "ltr" : undefined}>{item.label}</span>
                  {active && (
                    <span className="text-sm font-semibold text-[var(--cyan)]">
                      الحالية
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
