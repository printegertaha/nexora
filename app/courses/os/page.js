import { OsSubNav } from "@/components/os/OsSubNav";
import { OsPlayground } from "@/components/os/OsPlayground";

export const metadata = {
  title: "Operating System — المحاكي التفاعلي",
  description:
    "بيئة تعلم ومحاكاة تفاعلية لأنظمة التشغيل: إدارة العمليات والخيوط والأنوية والذاكرة والتخزين.",
};

export default function OsCoursePage() {
  return (
    <>
      <OsSubNav />
      <OsPlayground />
    </>
  );
}
