"use client";

import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const isLight = mounted && theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "التبديل إلى الوضع الليلي" : "التبديل إلى الوضع الفاتح"}
      title={isLight ? "الوضع الليلي" : "الوضع الفاتح"}
      className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--panel-2)] px-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--cyan)]"
    >
      {isLight ? (
        <svg
          aria-hidden="true"
          className="h-4.5 w-4.5 text-[var(--violet)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          className="h-4.5 w-4.5 text-[var(--amber)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      )}
      
    </button>
  );
}
