import { Suspense } from "react";
import { OsSubNav } from "@/components/os/OsSubNav";
import { GlossaryClient } from "@/components/os/GlossaryClient";

export const metadata = {
  title: "قاموس مصطلحات أنظمة التشغيل",
  description:
    "قاموس تفاعلي قابل للبحث يضم مصطلحات أنظمة التشغيل بالعامية المصرية والمصطلحات الإنجليزية.",
};

export default function GlossaryPage() {
  return (
    <>
      <OsSubNav />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-base text-[var(--muted)]">
            جاري تحميل قاموس المصطلحات...
          </div>
        }
      >
        <GlossaryClient />
      </Suspense>
    </>
  );
}
