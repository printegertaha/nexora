import { OS_MODULES } from "@/data/os/modules";
import { OS_LESSONS_PART_1 } from "@/data/os/lessons/part1";
import { OS_LESSONS_PART_2 } from "@/data/os/lessons/part2";
import { OS_LESSONS_PART_3 } from "@/data/os/lessons/part3";

export const OS_LESSONS = [
  ...OS_LESSONS_PART_1,
  ...OS_LESSONS_PART_2,
  ...OS_LESSONS_PART_3,
];

export const TOTAL_LESSONS_COUNT = OS_LESSONS.length;

export function getLessonBySlug(slug) {
  return OS_LESSONS.find((lesson) => lesson.slug === slug) || null;
}

export function getLessonNeighbors(slug) {
  const index = OS_LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) return { prev: null, next: null, index: -1 };
  return {
    prev: index > 0 ? OS_LESSONS[index - 1] : null,
    next: index < OS_LESSONS.length - 1 ? OS_LESSONS[index + 1] : null,
    index,
  };
}

export function getModuleForLesson(lesson) {
  if (!lesson) return null;
  return OS_MODULES.find((mod) => mod.id === lesson.moduleId) || null;
}

export function getLessonsByModule() {
  return OS_MODULES.map((mod) => ({
    ...mod,
    lessons: OS_LESSONS.filter((lesson) => lesson.moduleId === mod.id),
  }));
}
