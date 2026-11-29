import { notFound } from "next/navigation";
import {
  OS_LESSONS,
  getLessonBySlug,
  getLessonNeighbors,
  getModuleForLesson,
} from "@/data/os/lessons";
import { OsSubNav } from "@/components/os/OsSubNav";
import { LessonView } from "@/components/os/LessonView";

export function generateStaticParams() {
  return OS_LESSONS.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return { title: "الدرس غير موجود" };
  }
  return {
    title: `${lesson.title} | أنظمة التشغيل`,
    description: lesson.whyItMatters,
  };
}

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  const moduleInfo = getModuleForLesson(lesson);
  const { prev, next } = getLessonNeighbors(slug);

  return (
    <>
      <OsSubNav />
      <LessonView
        lesson={lesson}
        moduleInfo={moduleInfo}
        prevLesson={prev}
        nextLesson={next}
      />
    </>
  );
}
