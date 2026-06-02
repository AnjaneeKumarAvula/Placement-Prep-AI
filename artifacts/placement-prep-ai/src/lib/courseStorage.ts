import { useLocalStorage } from "@/lib/storage";
export type { CourseProgress, TopicProgress } from "@/lib/courses/types";
import type { CourseProgress, TopicProgress } from "@/lib/courses/types";

const STORAGE_KEY = "ppa_course_progress";

export function useCourseProgress() {
  return useLocalStorage<Record<string, CourseProgress>>(STORAGE_KEY, {});
}

export function getCourseProgress(courseId: string): CourseProgress | null {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return all[courseId] || null;
  } catch { return null; }
}

export function saveCourseProgress(courseId: string, progress: CourseProgress) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    all[courseId] = progress;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

export function isTopicUnlocked(courseId: string, topicId: string, allTopicIds: string[]): boolean {
  const progress = getCourseProgress(courseId);
  const topicIndex = allTopicIds.indexOf(topicId);
  if (topicIndex === 0) return true;
  if (!progress) return false;
  const prevTopicId = allTopicIds[topicIndex - 1];
  const prev = progress.topicProgress[prevTopicId];
  return !!prev && prev.bestScore >= 70;
}

export function getCompletedCount(courseId: string): number {
  const progress = getCourseProgress(courseId);
  if (!progress) return 0;
  return Object.values(progress.topicProgress).filter(p => p.completed).length;
}