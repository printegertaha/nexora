"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const OS_TABS = [
  { href: "/courses/os", label: "المحاكي (OS Playground)", matchExact: true },
  {
    href: "/courses/os/topics",
    label: "الموضوعات والمفاهيم",
    matchPrefix: "/courses/os/lessons",
  },
  { href: "/courses/os/glossary", label: "المصطلحات" },
  { href: "/courses/os/practice", label: "التمارين" },
  { href: "/courses/os/exam", label: "اختبر نفسك" },
  { href: "/courses/os/progress", label: "التقدم" },
];

export function OsSubNav() {
  const pathname = usePathname();

  const isActive = (tab) => {
    if (tab.matchExact) {
      return pathname === "/courses/os" || pathname === "/courses/os/playground";
    }
    if (pathname === tab.href) return true;
    if (tab.matchPrefix && pathname.startsWith(tab.matchPrefix)) return true;
    return false;
  };

  return (
    <div className="mx-auto w-full max-w-[1720px] px-4 pt-4 sm:px-6 lg:hidden">
      <nav
        aria-label="أقسام بيئة أنظمة التشغيل"
        className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-1.5 shadow-sm"
      >
        {OS_TABS.map((tab) => {
          const active = isActive(tab);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-xl border px-3.5 py-2 text-sm font-bold transition-colors ${
                active
                  ? "border-[var(--pill-active-border)] bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]"
                  : "border-transparent text-[var(--muted)] hover:bg-[var(--panel-2)] hover:text-[var(--text)]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
