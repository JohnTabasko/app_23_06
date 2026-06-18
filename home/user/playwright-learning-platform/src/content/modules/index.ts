import { module1 } from './module-1';
import { module2 } from './module-2';
import type { Module } from '../../renderer/types';

export const allModules: Module[] = [
  module1,
  module2,
];

export const MODULES_MAP = new Map<number, Module>(
  allModules.map((m) => [m.id, m])
);

export function getModuleById(id: number): Module | undefined {
  return MODULES_MAP.get(id);
}

export function getLessonById(moduleId: number, lessonId: string) {
  const module = getModuleById(moduleId);
  return module?.lessons.find((l) => l.id === lessonId);
}

export function getNextLesson(moduleId: number, lessonId: string): { moduleId: number; lessonId: string } | null {
  const module = getModuleById(moduleId);
  if (!module) return null;

  const currentIndex = module.lessons.findIndex((l) => l.id === lessonId);
  if (currentIndex === -1) return null;

  // Next lesson in same module
  if (currentIndex < module.lessons.length - 1) {
    return { moduleId, lessonId: module.lessons[currentIndex + 1].id };
  }

  // Next module
  const nextModule = getModuleById(moduleId + 1);
  if (nextModule && nextModule.lessons.length > 0) {
    return { moduleId: nextModule.id, lessonId: nextModule.lessons[0].id };
  }

  return null;
}

export function getPrevLesson(moduleId: number, lessonId: string): { moduleId: number; lessonId: string } | null {
  const module = getModuleById(moduleId);
  if (!module) return null;

  const currentIndex = module.lessons.findIndex((l) => l.id === lessonId);
  if (currentIndex === -1) return null;

  // Previous lesson in same module
  if (currentIndex > 0) {
    return { moduleId, lessonId: module.lessons[currentIndex - 1].id };
  }

  // Previous module
  const prevModule = getModuleById(moduleId - 1);
  if (prevModule && prevModule.lessons.length > 0) {
    return { moduleId: prevModule.id, lessonId: prevModule.lessons[prevModule.lessons.length - 1].id };
  }

  return null;
}

export function searchLessons(query: string): { module: Module; lesson: Module['lessons'][0] }[] {
  const results: { module: Module; lesson: Module['lessons'][0] }[] = [];
  const lowerQuery = query.toLowerCase();

  for (const module of allModules) {
    for (const lesson of module.lessons) {
      if (
        lesson.title.toLowerCase().includes(lowerQuery) ||
        lesson.description.toLowerCase().includes(lowerQuery) ||
        lesson.tags?.some((t) => t.toLowerCase().includes(lowerQuery)) ||
        lesson.content.objective.toLowerCase().includes(lowerQuery)
      ) {
        results.push({ module, lesson });
      }
    }
  }

  return results;
}

export function getAllLessons(): { module: Module; lesson: Module['lessons'][0] }[] {
  const results: { module: Module; lesson: Module['lessons'][0] }[] = [];
  for (const module of allModules) {
    for (const lesson of module.lessons) {
      results.push({ module, lesson });
    }
  }
  return results;
}

export function getTotalLessonsCount(): number {
  return allModules.reduce((acc, m) => acc + m.lessons.length, 0);
}