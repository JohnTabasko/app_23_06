import React, { useEffect, useState, useCallback } from 'react';
import { useAppStore } from '@stores/appStore';
import { Sidebar } from '@components/Sidebar';
import { MainContent } from '@components/MainContent';
import { SearchDialog } from '@components/SearchDialog';
import { TopBar } from '@components/TopBar';
import { Toaster } from '@components/Toaster';
import { AchievementPopup } from '@components/AchievementPopup';
import { allModules } from '@content/modules';

export default function App() {
  const {
    theme,
    setTheme,
    fontSize,
    setFontSize,
    sidebarOpen,
    toggleSidebar,
    searchOpen,
    setSearchOpen,
    currentModuleId,
    currentLessonId,
    setCurrentLesson,
    setProgress,
    setBookmarks,
    setAchievements,
    setUserStats,
  } = useAppStore();

  const [loading, setLoading] = useState(true);
  const [showAchievement, setShowAchievement] = useState<{ title: string; icon: string } | null>(null);

  // Initialize from DB
  useEffect(() => {
    async function init() {
      try {
        // Load settings
        const savedTheme = await window.electronAPI?.getSetting('theme');
        if (savedTheme) setTheme(savedTheme as 'light' | 'dark');

        const savedFontSize = await window.electronAPI?.getSetting('fontSize');
        if (savedFontSize) setFontSize(savedFontSize as 'small' | 'medium' | 'large');

        // Load progress
        const progressData: any[] = await (window.electronAPI?.getAllProgress() ?? []);
        if (progressData) {
          const progressMap: Record<string, any> = {};
          for (const p of progressData) {
            progressMap[`${p.module_id}-${p.lesson_id}`] = {
              moduleId: p.module_id,
              lessonId: p.lesson_id,
              completed: !!p.completed,
              score: p.score,
              timeSpent: p.time_spent,
              lastAccessed: p.last_accessed,
            };
          }
          setProgress(progressMap);
        }

        // Load bookmarks
        const bookmarks = await window.electronAPI?.getBookmarks() as any[];
        if (bookmarks) {
          setBookmarks(bookmarks.map((b: any) => `${b.module_id}-${b.lesson_id}`));
        }

        // Load achievements
        const achievements = await window.electronAPI?.getAchievements() as any[];
        if (achievements) {
          setAchievements(achievements.map((a: any) => a.achievement_id));
        }

        // Load user stats
        const stats = await window.electronAPI?.getUserStats();
        if (stats) {
          setUserStats(stats);
        }
      } catch (err) {
        console.error('Failed to initialize app:', err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl+K or Cmd/Ctrl+P for search
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'p')) {
        e.preventDefault();
        setSearchOpen(true);
      }
      // Cmd/Ctrl+B for sidebar toggle
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        toggleSidebar();
      }
      // Escape to close search
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar, setSearchOpen, searchOpen]);

  const handleToggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  }, [theme, setTheme]);

  const handleSelectLesson = useCallback((moduleId: number, lessonId: string) => {
    setCurrentLesson(moduleId, lessonId);
    setSearchOpen(false);
  }, [setCurrentLesson, setSearchOpen]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="text-5xl animate-bounce">🎭</div>
          <div className="text-lg font-medium text-muted-foreground animate-pulse-slow">
            Ładowanie Playwright Learning Platform...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Top Bar */}
      <TopBar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onToggleSidebar={toggleSidebar}
        onOpenSearch={() => setSearchOpen(true)}
        sidebarOpen={sidebarOpen}
      />

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden p-2 gap-2">
        {/* Sidebar */}
        <Sidebar
          modules={allModules}
          currentModuleId={currentModuleId}
          currentLessonId={currentLessonId}
          onSelectLesson={handleSelectLesson}
          isOpen={sidebarOpen}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-hidden flex flex-col rounded-2xl app-surface">
          <MainContent
            modules={allModules}
            currentModuleId={currentModuleId}
            currentLessonId={currentLessonId}
          />
        </main>
      </div>

      {/* Search Dialog */}
      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        modules={allModules}
        onSelectLesson={handleSelectLesson}
      />

      {/* Achievement Popup */}
      {showAchievement && (
        <AchievementPopup
          title={showAchievement.title}
          icon={showAchievement.icon}
          onClose={() => setShowAchievement(null)}
        />
      )}

      <Toaster />
    </div>
  );
}