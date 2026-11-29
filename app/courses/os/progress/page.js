import { OsSubNav } from "@/components/os/OsSubNav";
import { ProgressClient } from "@/components/os/ProgressClient";

export const metadata = {
  title: "تقدمك في أنظمة التشغيل",
  description:
    "متابعة الموضوعات المكتملة ونتائج الاختبارات والموضوعات المقترحة للمراجعة في أنظمة التشغيل.",
};

export default function ProgressPage() {
  return (
    <>
      <OsSubNav />
      <ProgressClient />
    </>
  );
}
