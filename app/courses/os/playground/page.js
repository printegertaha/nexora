import { OsSubNav } from "@/components/os/OsSubNav";
import { OsPlayground } from "@/components/os/OsPlayground";

export const metadata = {
  title: "Operating System — OS Playground",
  description:
    "محاكاة تفاعلية لإدارة العمليات والخيوط والـ CPU (Time Sharing / SMP / AMP) والـ RAM والتخزين.",
};

export default function OsPlaygroundPage() {
  return (
    <>
      <OsSubNav />
      <OsPlayground />
    </>
  );
}
