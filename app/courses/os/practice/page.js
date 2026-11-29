import { OsSubNav } from "@/components/os/OsSubNav";
import { PracticeClient } from "@/components/os/PracticeClient";

export const metadata = {
  title: "تمارين أنظمة التشغيل",
  description:
    "سيناريوهات وتمارين تطبيقية عبر موضوعات أنظمة التشغيل مع تصحيح فوري وشرح.",
};

export default function PracticePage() {
  return (
    <>
      <OsSubNav />
      <PracticeClient />
    </>
  );
}
