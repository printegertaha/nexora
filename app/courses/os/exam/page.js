import { OsSubNav } from "@/components/os/OsSubNav";
import { ExamClient } from "@/components/os/ExamClient";

export const metadata = {
  title: "الامتحان التقييمي في أنظمة التشغيل",
  description:
    "اختبار متجدد في موضوعات أنظمة التشغيل مع تصحيح وشرح مفصل وتحديد الموضوعات المقترحة للمراجعة.",
};

export default function ExamPage() {
  return (
    <>
      <OsSubNav />
      <ExamClient />
    </>
  );
}
