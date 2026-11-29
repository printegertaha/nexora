"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NexoraXMark } from "@/components/BrandMark";

const GLOBAL_FOOTER_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/courses/os", label: "Operating System", ltr: true },
];

const OS_FOOTER_LINKS = [
  { href: "/courses/os", label: "المحاكي" },
  { href: "/courses/os/topics", label: "الموضوعات" },
  { href: "/courses/os/glossary", label: "المصطلحات" },
  { href: "/courses/os/practice", label: "التمارين" },
  { href: "/courses/os/exam", label: "الامتحان" },
  { href: "/courses/os/progress", label: "التقدم" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const isOsSection = pathname.startsWith("/courses/os");
  const links = isOsSection ? OS_FOOTER_LINKS : GLOBAL_FOOTER_LINKS;

  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-5 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--panel)]">
            <NexoraXMark className="h-5 w-5" />
          </span>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <p
              dir="ltr"
              lang="en"
              className="font-[family-name:var(--font-display)] text-base font-bold tracking-[0.06em] text-[var(--text)]"
            >
              NE<span className="text-[var(--violet)]">X</span>ORA
            </p>
            <span className="text-sm font-bold text-[var(--muted)]">
              نـِكسورا
            </span>
            <span
              dir="ltr"
              lang="en"
              className="text-[0.8125rem] font-medium tracking-[0.05em] text-[var(--muted)]"
            >
              Learn Different.
            </span>
          </div>
        </div>

        <nav
          aria-label="روابط سريعة"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[var(--muted)]"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              dir={item.ltr ? "ltr" : undefined}
              className="hover:text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
