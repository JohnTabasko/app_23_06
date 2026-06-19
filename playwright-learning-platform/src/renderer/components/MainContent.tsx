import React, { lazy, Suspense, useEffect, useMemo, useState, useCallback } from 'react';
import { useAppStore } from '@stores/appStore';
import { getNextLesson, getPrevLesson, loadLessonById } from '@content/modules';
import { cn } from '@lib/utils';
import type { Module, ViewMode } from '../types';
import { BookOpen, Code2, HelpCircle, Play, Bookmark, StickyNote, ArrowLeft, ArrowRight, CheckCircle2, TrendingUp, Clock } from 'lucide-react';

const LessonView = lazy(() => import('./LessonView').then((m) => ({ default: m.LessonView })));
const QuizView = lazy(() => import('./QuizView').then((m) => ({ default: m.QuizView })));
const Playground = lazy(() => import('./Playground').then((m) => ({ default: m.Playground })));
const NotesPanel = lazy(() => import('./NotesPanel').then((m) => ({ default: m.NotesPanel })));
const ResumeTracker = lazy(() => import('./ResumeTracker').then((m) => ({ default: m.ResumeTracker })));

function ContentFallback() {
  return <div className="h-full flex items-center justify-center text-xs text-muted-foreground animate-pulse">Ładowanie...</div>;
}

interface MainContentProps {
  modules: Module[];
  currentModuleId: number | null;
  currentLessonId: string | null;
}

export function MainContent({ modules, currentModuleId, currentLessonId }: MainContentProps) {
  const {
    currentView,
    setCurrentView,
    isBookmarked,
    toggleBookmark,
    isLessonCompleted,
    markLessonComplete,
    addAchievement,
  } = useAppStore();

  const [showNotes, setShowNotes] = useState(false);

  const currentModule = useMemo(
    () => modules.find((m) => m.id === currentModuleId),
    [modules, currentModuleId]
  );

  const [currentLesson, setCurrentLessonContent] = useState<Module['lessons'][0] | undefined>();
  const [lessonLoading, setLessonLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function loadLesson() {
      if (!currentModuleId || !currentLessonId) {
        setCurrentLessonContent(undefined);
        return;
      }
      setLessonLoading(true);
      const lesson = await loadLessonById(currentModuleId, currentLessonId);
      if (!cancelled) {
        setCurrentLessonContent(lesson);
        setLessonLoading(false);
      }
    }
    loadLesson();
    return () => {
      cancelled = true;
    };
  }, [currentModuleId, currentLessonId]);

  const bookmarkKey = currentModuleId && currentLessonId
    ? `${currentModuleId}-${currentLessonId}`
    : '';

  const bookmarked = bookmarkKey ? isBookmarked(currentModuleId!, currentLessonId!) : false;

  const nextLesson = useMemo(
    () => (currentModuleId && currentLessonId ? getNextLesson(currentModuleId, currentLessonId) : null),
    [currentModuleId, currentLessonId]
  );

  const prevLesson = useMemo(
    () => (currentModuleId && currentLessonId ? getPrevLesson(currentModuleId, currentLessonId) : null),
    [currentModuleId, currentLessonId]
  );

  const handleComplete = useCallback(async () => {
    if (!currentModuleId || !currentLessonId) return;
    markLessonComplete(currentModuleId, currentLessonId);
    addAchievement('first-lesson');

    // Check if all Module 1 lessons completed
    const module = modules.find((m) => m.id === 1);
    if (module) {
      const allCompleted = module.lessons.every((l) => isLessonCompleted(1, l.id));
      if (allCompleted || (isLessonCompleted(1, currentLessonId) && module.lessons.slice(0, -1).every((l) => isLessonCompleted(1, l.id)))) {
        addAchievement('module-1-complete');
      }
    }
  }, [currentModuleId, currentLessonId, markLessonComplete, addAchievement, modules, isLessonCompleted]);

  const handleBookmarkToggle = useCallback(() => {
    if (bookmarkKey) {
      toggleBookmark(bookmarkKey);
    }
  }, [bookmarkKey, toggleBookmark]);

  const handleNavigate = useCallback(
    (moduleId: number, lessonId: string) => {
      const store = useAppStore.getState();
      store.setCurrentLesson(moduleId, lessonId);
    },
    []
  );

  if (lessonLoading) {
    return <ContentFallback />;
  }

  if (!currentModule || !currentLesson) {
    return (
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-muted-foreground max-w-md px-4">
            <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">Wybierz lekcje z panelu bocznego</p>
            <p className="text-sm mt-1">lub uzyj wyszukiwania (⌘K)</p>
          </div>
        </div>
        {/* Resume tracker on the side */}
        <div className="w-72 border-l border-border shrink-0 hidden lg:block">
          <Suspense fallback={<ContentFallback />}><ResumeTracker /></Suspense>
        </div>
      </div>
    );
  }

  const completed = currentModuleId && currentLessonId
    ? isLessonCompleted(currentModuleId, currentLessonId)
    : false;

  const tabs: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'theory', label: 'Teoria', icon: <BookOpen size={15} /> },
    { id: 'practice', label: 'Ćwiczenia', icon: <Code2 size={15} /> },
    { id: 'quiz', label: 'Quiz', icon: <HelpCircle size={15} /> },
    { id: 'playground', label: 'Playground', icon: <Play size={15} /> },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Lesson header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card shrink-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Moduł {currentModule.id} · {currentModule.title}
            </span>
            <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
              {currentLesson.difficulty === 'beginner' ? '🟢 Podstawowy' : currentLesson.difficulty === 'intermediate' ? '🔵 Średni' : currentLesson.difficulty === 'advanced' ? '🟣 Zaawansowany' : '🟡 Expert'}
            </span>
          </div>
          <h1 className="text-base font-semibold truncate">{currentLesson.title}</h1>
        </div>

        <div className="flex items-center gap-1">
          {/* Notes toggle */}
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={cn(
              'p-1.5 rounded-md transition-colors',
              showNotes ? 'bg-primary/10 text-primary' : 'hover:bg-accent text-muted-foreground'
            )}
            title="Notatki"
          >
            <StickyNote size={16} />
          </button>

          {/* Bookmark toggle */}
          <button
            onClick={handleBookmarkToggle}
            className={cn(
              'p-1.5 rounded-md transition-colors',
              bookmarked ? 'bg-amber-400/10 text-amber-400' : 'hover:bg-accent text-muted-foreground'
            )}
            title={bookmarked ? 'Usuń zakładkę' : 'Dodaj zakładkę'}
          >
            <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>

          {/* Complete button */}
          <button
            onClick={handleComplete}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all',
              completed
                ? 'bg-green-500/10 text-green-500'
                : 'bg-primary/10 text-primary hover:bg-primary/20'
            )}
          >
            <CheckCircle2 size={14} />
            <span className="hidden sm:inline">{completed ? 'Ukończone ✅' : 'Oznacz jako ukończone'}</span>
          </button>
        </div>
      </div>

      {/* View tabs */}
      <div className="flex items-center gap-0.5 px-2 py-1 border-b border-border bg-card/50 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentView(tab.id)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
              currentView === tab.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main content */}
        <div className={cn('flex-1 overflow-hidden', showNotes && 'border-r border-border')}>
          {currentView === 'theory' && <Suspense fallback={<ContentFallback />}><LessonView lesson={currentLesson} /></Suspense>}
          {currentView === 'practice' && <Suspense fallback={<ContentFallback />}><LessonView lesson={currentLesson} showExercises /></Suspense>}
          {currentView === 'quiz' && (
            <Suspense fallback={<ContentFallback />}>
              <QuizView
                moduleId={currentLesson.moduleId}
                lessonId={currentLesson.id}
                questions={currentLesson.content.quiz}
              />
            </Suspense>
          )}
          {currentView === 'playground' && <Suspense fallback={<ContentFallback />}><Playground /></Suspense>}
        </div>

        {/* Notes panel */}
        {showNotes && (
          <div className="w-72 shrink-0">
            <Suspense fallback={<ContentFallback />}><NotesPanel moduleId={currentModule.id} lessonId={currentLesson.id} /></Suspense>
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-card shrink-0">
        <button
          onClick={() => prevLesson && handleNavigate(prevLesson.moduleId, prevLesson.lessonId)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors',
            prevLesson
              ? 'hover:bg-accent text-muted-foreground hover:text-foreground'
              : 'opacity-30 cursor-not-allowed text-muted-foreground'
          )}
          disabled={!prevLesson}
        >
          <ArrowLeft size={14} />
          Poprzednia lekcja
        </button>

        <span className="text-xs text-muted-foreground">{currentLesson.duration}</span>

        <button
          onClick={() => nextLesson && handleNavigate(nextLesson.moduleId, nextLesson.lessonId)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
            nextLesson
              ? 'bg-primary/10 text-primary hover:bg-primary/20'
              : 'opacity-30 cursor-not-allowed text-muted-foreground'
          )}
          disabled={!nextLesson}
        >
          Następna lekcja
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}