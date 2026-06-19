import { module1 } from './module-1';
import { module2 } from './module-2';
import { module3 } from './module-3';
import { module4 } from './module-4';
import { module5 } from './module-5';
import { module6 } from './module-6';
import { module7 } from './module-7';
import { module8 } from './module-8';
import { module9 } from './module-9';
import { module10 } from './module-10';
import { module11 } from './module-11';
import { module12 } from './module-12';
import { module13 } from './module-13';
import { module14 } from './module-14';
import { module15 } from './module-15';
import { module16 } from './module-16';
import { module17 } from './module-17';
import { module18 } from './module-18';
import { module19 } from './module-19';
import { module20 } from './module-20';
import { module21 } from './module-21';
import { module22 } from './module-22';
import { module23 } from './module-23';
import { module24 } from './module-24';
import { module25 } from './module-25';
import { module26 } from './module-26';
import { module27 } from './module-27';
import { module28 } from './module-28';
import type { Module } from '../../renderer/types';

export const allModules: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
  module14,
  module15,
  module16,
  module17,
  module18,
  module19,
  module20,
  module21,
  module22,
  module23,
  module24,
  module25,
  module26,
  module27,
  module28,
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
