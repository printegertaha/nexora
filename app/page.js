import { CosmicBackdrop } from "@/components/CosmicBackdrop";
import { SubjectGrid } from "@/components/SubjectGrid";
import { NexoraXMark } from "@/components/BrandMark";

export default function HomePage() {
  return (
    <div className="relative flex min-h-[calc(100dvh-132px)] flex-col justify-center overflow-hidden">
      <CosmicBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Minimal, Art-Directed Brand Header — zero marketing clutter */}
        <section
          aria-labelledby="home-heading"
          className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--line-strong)] bg-[var(--panel)] shadow-lg">
              <NexoraXMark className="h-8 w-8" />
            </span>
            <div>
              <h1
                id="home-heading"
                className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
              >
                حابب تتعلم إيه؟
              </h1>
              <p dir="ltr" lang="en" className="mt-0.5 text-sm font-medium tracking-[0.06em] text-[var(--muted)]">
                NEXORA · Learn Different.
              </p>
            </div>
          </div>
        </section>

        {/* Four Futuristic Subject Portal Cards */}
        <section aria-label="المسارات العلمية">
          <SubjectGrid />
        </section>
      </div>
    </div>
  );
}
