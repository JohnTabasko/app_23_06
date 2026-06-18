import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Play,
  BookOpen,
  Bookmark,
  StickyNote,
  Trophy,
  Settings as SettingsIcon,
  BarChart3,
} from 'lucide-react';
import { useAppStore } from '@stores/appStore';
import { cn } from '@lib/utils';
import type { Module, SidebarSection } from '../types';

interface SidebarProps {
  modules: Module[];
  currentModuleId: number | null;
  currentLessonId: string | null;
  onSelectLesson: (moduleId: number, lessonId: string) => void;
  isOpen: boolean;
}

export function Sidebar({ modules, currentModuleId, currentLessonId, onSelectLesson, isOpen }: SidebarProps) {
  const { progress, isLessonCompleted, getModuleProgress, sidebarSection, setSidebarSection, bookmarkedLessons } = useAppStore();
  const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set([1]));

  const toggleModule = (moduleId: number) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  const bookmarkedItems = useMemo(() => {
    const items: { module: Module; lesson: Module['lessons'][0] }[] = [];
    for (const module of modules) {
      for (const lesson of module.lessons) {
        if (bookmarkedLessons.has(`${module.id}-${lesson.id}`)) {
          items.push({ module, lesson });
        }
      }
    }
    return items;
  }, [modules, bookmarkedLessons]);

  const sections: { id: SidebarSection; label: string; icon: React.ReactNode }[] = [
    { id: 'modules', label: 'Moduły', icon: <BookOpen size={16} /> },
    { id: 'bookmarks', label: 'Zakładki', icon: <Bookmark size={16} /> },
    { id: 'notes', label: 'Notatki', icon: <StickyNote size={16} /> },
    { id: 'achievements', label: 'Osiągnięcia', icon: <Trophy size={16} /> },
  ];

  if (!isOpen) return null;

  return (
    <aside className="w-64 flex flex-col border-r border-border bg-sidebar shrink-0">
      {/* Section tabs */}
      <div className="flex border-b border-border px-1 pt-1 gap-0.5">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setSidebarSection(section.id)}
            className={cn(
              'flex-1 flex flex-col items-center gap-0.5 py-2 rounded-t-md text-[10px] transition-colors',
              sidebarSection === section.id
                ? 'bg-background text-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
            )}
          >
            {section.icon}
            <span className="hidden lg:inline">{section.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Modules section */}
        {sidebarSection === 'modules' && (
          <div className="py-2">
            {modules.map((module) => {
              const progress = getModuleProgress(module.id, module.lessons.length);
              const isExpanded = expandedModules.has(module.id);
              const isActive = currentModuleId === module.id;

              return (
                <div key={module.id} className="mb-0.5">
                  {/* Module header */}
                  <button
                    onClick={() => toggleModule(module.id)}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent/50 transition-colors',
                      isActive && 'bg-accent'
                    )}
                  >
                    {isExpanded ? <ChevronDown size={14} className="text-muted-foreground shrink-0" /> : <ChevronRight size={14} className="text-muted-foreground shrink-0" />}
                    <span className="mr-1">{module.icon}</span>
                    <div className="flex-1 text-left min-w-0">
                      <div className="font-medium text-xs truncate">{module.title}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-muted-foreground">{progress}%</span>
                      </div>
                    </div>
                  </button>

                  {/* Lessons */}
                  {isExpanded && (
                    <div className="ml-2">
                      {module.lessons.map((lesson) => {
                        const completed = isLessonCompleted(module.id, lesson.id);
                        const isCurrentLesson = currentModuleId === module.id && currentLessonId === lesson.id;

                        return (
                          <button
                            key={lesson.id}
                            onClick={() => onSelectLesson(module.id, lesson.id)}
                            className={cn(
                              'w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors rounded-md mx-1 my-0.5',
                              isCurrentLesson
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'hover:bg-accent/50 text-muted-foreground'
                            )}
                          >
                            {completed ? (
                              <CheckCircle2 size={14} className="text-green-500 shrink-0" />
                            ) : (
                              <Circle size={14} className="text-muted-foreground/50 shrink-0" />
                            )}
                            <span className="flex-1 text-left truncate">{lesson.title}</span>
                            <span className="text-[10px] text-muted-foreground shrink-0">{lesson.duration}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bookmarks section */}
        {sidebarSection === 'bookmarks' && (
          <div className="py-2">
            {bookmarkedItems.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-muted-foreground">
                <Bookmark size={24} className="mx-auto mb-2 opacity-30" />
                <p>Brak zakładek</p>
                <p className="mt-1">Kliknij 🔖 w lekcji aby dodać</p>
              </div>
            ) : (
              bookmarkedItems.map(({ module, lesson }) => (
                <button
                  key={`${module.id}-${lesson.id}`}
                  onClick={() => onSelectLesson(module.id, lesson.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-accent/50 transition-colors"
                >
                  <Bookmark size={14} className="text-amber-400 shrink-0" />
                  <span className="flex-1 text-left truncate">{lesson.title}</span>
                  <span className="text-[10px] text-muted-foreground shrink-0">M{module.id}</span>
                </button>
              ))
            )}
          </div>
        )}

        {/* Notes section */}
        {sidebarSection === 'notes' && (
          <div className="py-2">
            {Object.entries(progress)
              .filter(([, p]) => p.completed)
              .slice(0, 10)
              .map(([key]) => {
                const [moduleId, lessonId] = key.split('-');
                const module = modules.find((m) => m.id === parseInt(moduleId));
                const lesson = module?.lessons.find((l) => l.id === lessonId);
                if (!lesson) return null;
                return (
                  <button
                    key={key}
                    onClick={() => onSelectLesson(parseInt(moduleId), lessonId)}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-accent/50 transition-colors"
                  >
                    <CheckCircle2 size={14} className="text-green-500 shrink-0" />
                    <span className="flex-1 text-left truncate">{lesson.title}</span>
                  </button>
                );
              })}
          </div>
        )}

        {/* Achievements section */}
        {sidebarSection === 'achievements' && (
          <div className="py-2">
            <div className="px-3 py-2">
              <BarChart3 size={16} className="inline mr-2 text-primary" />
              <span className="text-sm font-medium">Osiągnięcia</span>
            </div>
            <div className="px-3 space-y-2 mt-2">
              {[
                { id: 'first-lesson', icon: '🎯', title: 'Pierwszy krok', desc: 'Ukończ pierwszą lekcję' },
                { id: 'module-1-complete', icon: '🏗️', title: 'Fundamenty zaliczone', desc: 'Ukończ Moduł 1' },
                { id: 'quiz-master', icon: '🏆', title: 'Mistrz Quizów', desc: '3 quizy na 100%' },
                { id: 'code-warrior', icon: '⚔️', title: 'Wojownik Kodu', desc: '10 ćwiczeń' },
                { id: 'streak-7', icon: '🔥', title: 'Tydzień z Playwright', desc: 'Passa 7 dni' },
              ].map((ach) => {
                const unlocked = useAppStore.getState().unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={cn(
                      'flex items-center gap-2 p-2 rounded-md text-xs transition-colors',
                      unlocked ? 'bg-primary/5' : 'opacity-40 grayscale'
                    )}
                  >
                    <span className="text-lg">{ach.icon}</span>
                    <div>
                      <div className="font-medium">{ach.title}</div>
                      <div className="text-[10px] text-muted-foreground">{ach.desc}</div>
                    </div>
                    {unlocked && <CheckCircle2 size={12} className="text-green-500 ml-auto shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer with progress */}
      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-purple-400 rounded-full transition-all duration-500"
              style={{
                width: `${(() => {
                  let total = 0;
                  let completed = 0;
                  for (const m of modules) {
                    for (const l of m.lessons) {
                      total++;
                      if (isLessonCompleted(m.id, l.id)) completed++;
                    }
                  }
                  return total > 0 ? Math.round((completed / total) * 100) : 0;
                })()}%`,
              }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground">
            {(() => {
              let completed = 0;
              let total = 0;
              for (const m of modules) {
                for (const l of m.lessons) {
                  total++;
                  if (isLessonCompleted(m.id, l.id)) completed++;
                }
              }
              return `${completed}/${total}`;
            })()}
          </span>
        </div>
      </div>
    </aside>
  );
}