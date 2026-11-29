import { OsSubNav } from "@/components/os/OsSubNav";
import { OsOverviewClient } from "@/components/os/OsOverviewClient";

export const metadata = {
  title: "موضوعات أنظمة التشغيل",
  description:
    "تصفح موضوعات ومفاهيم أنظمة التشغيل مباشرة: العمليات، الخيوط، الجدولة، الذاكرة، الـ I/O، والتزامن.",
};

export default function OsTopicsPage() {
  return (
    <>
      <OsSubNav />
      <OsOverviewClient />
    </>
  );
}
