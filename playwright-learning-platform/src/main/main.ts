import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron';
import * as path from 'path';
import Database from 'better-sqlite3';

let mainWindow: BrowserWindow | null = null;
let db: Database.Database | null = null;

function getDbPath(): string {
  const userDataPath = app.getPath('userData');
  return path.join(userDataPath, 'playwright-learning.db');
}

function initDatabase(): void {
  if (db) return;

  db = new Database(getDbPath());
  db.pragma('journal_mode = WAL');

  db.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      module_id INTEGER NOT NULL,
      lesson_id TEXT NOT NULL,
      completed BOOLEAN DEFAULT 0,
      score REAL DEFAULT 0,
      time_spent INTEGER DEFAULT 0,
      last_accessed TEXT,
      UNIQUE(module_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS quiz_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      module_id INTEGER NOT NULL,
      lesson_id TEXT NOT NULL,
      score REAL NOT NULL,
      total_questions INTEGER NOT NULL,
      correct_answers INTEGER NOT NULL,
      completed_at TEXT DEFAULT (datetime('now')),
      answers JSON
    );

    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      module_id INTEGER NOT NULL,
      lesson_id TEXT NOT NULL,
      content TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      UNIQUE(module_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      module_id INTEGER NOT NULL,
      lesson_id TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      UNIQUE(module_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      achievement_id TEXT UNIQUE NOT NULL,
      unlocked_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_points (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      points INTEGER DEFAULT 0,
      streak INTEGER DEFAULT 0,
      last_activity_date TEXT,
      total_time_spent INTEGER DEFAULT 0
    );
  `);

  // Insert default user_points row if not exists
  const pointsRow = db.prepare('SELECT COUNT(*) as cnt FROM user_points').get() as any;
  if (pointsRow.cnt === 0) {
    db.prepare('INSERT INTO user_points (points, streak, last_activity_date, total_time_spent) VALUES (0, 0, ?, 0)').run(new Date().toISOString());
  }
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: '🎭 Playwright Learning Platform',
    icon: path.join(__dirname, '../../resources/icon.png'),
    frame: true,
    titleBarStyle: 'default',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#0a0a0b',
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
    mainWindow?.focus();
  });

  if (process.env.NODE_ENV === 'development' || process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// ============ IPC Handlers ============

// Progress
ipcMain.handle('db:getProgress', (_, moduleId: number, lessonId: string) => {
  initDatabase();
  const row = db!.prepare('SELECT * FROM progress WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId) as any;
  return row || null;
});

ipcMain.handle('db:updateProgress', (_, moduleId: number, lessonId: string, data: any) => {
  initDatabase();
  const existing = db!.prepare('SELECT id FROM progress WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId) as any;

  if (existing) {
    db!.prepare(
      'UPDATE progress SET completed = ?, score = ?, time_spent = time_spent + ?, last_accessed = ? WHERE module_id = ? AND lesson_id = ?'
    ).run(data.completed ? 1 : 0, data.score || 0, data.timeSpent || 0, new Date().toISOString(), moduleId, lessonId);
  } else {
    db!.prepare(
      'INSERT INTO progress (module_id, lesson_id, completed, score, time_spent, last_accessed) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(moduleId, lessonId, data.completed ? 1 : 0, data.score || 0, data.timeSpent || 0, new Date().toISOString());
  }

  // Update user points
  if (data.completed) {
    db!.prepare('UPDATE user_points SET points = points + 10, total_time_spent = total_time_spent + ?, last_activity_date = ? WHERE id = 1')
      .run(data.timeSpent || 0, new Date().toISOString());
  }

  return { success: true };
});

ipcMain.handle('db:getAllProgress', () => {
  initDatabase();
  return db!.prepare('SELECT * FROM progress').all();
});

// Quiz
ipcMain.handle('db:saveQuizResult', (_, data: any) => {
  initDatabase();
  const result = db!.prepare(
    'INSERT INTO quiz_results (module_id, lesson_id, score, total_questions, correct_answers, answers) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(data.moduleId, data.lessonId, data.score, data.totalQuestions, data.correctAnswers, JSON.stringify(data.answers || []));

  // Add points
  const earnedPoints = Math.floor(data.score * 5);
  db!.prepare('UPDATE user_points SET points = points + ?, last_activity_date = ? WHERE id = 1')
    .run(earnedPoints, new Date().toISOString());

  return { success: true, id: result.lastInsertRowid, earnedPoints };
});

ipcMain.handle('db:getQuizResults', (_, moduleId: number, lessonId: string) => {
  initDatabase();
  return db!.prepare(
    'SELECT * FROM quiz_results WHERE module_id = ? AND lesson_id = ? ORDER BY completed_at DESC'
  ).all(moduleId, lessonId);
});

// Notes
ipcMain.handle('db:getNote', (_, moduleId: number, lessonId: string) => {
  initDatabase();
  const row = db!.prepare('SELECT * FROM notes WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId) as any;
  return row || null;
});

ipcMain.handle('db:saveNote', (_, moduleId: number, lessonId: string, content: string) => {
  initDatabase();
  const existing = db!.prepare('SELECT id FROM notes WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId) as any;

  if (existing) {
    db!.prepare('UPDATE notes SET content = ?, updated_at = ? WHERE module_id = ? AND lesson_id = ?')
      .run(content, new Date().toISOString(), moduleId, lessonId);
  } else {
    db!.prepare('INSERT INTO notes (module_id, lesson_id, content) VALUES (?, ?, ?)')
      .run(moduleId, lessonId, content);
  }

  return { success: true };
});

// Bookmarks
ipcMain.handle('db:toggleBookmark', (_, moduleId: number, lessonId: string) => {
  initDatabase();
  const existing = db!.prepare('SELECT id FROM bookmarks WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId) as any;

  if (existing) {
    db!.prepare('DELETE FROM bookmarks WHERE module_id = ? AND lesson_id = ?').run(moduleId, lessonId);
    return { bookmarked: false };
  } else {
    db!.prepare('INSERT INTO bookmarks (module_id, lesson_id) VALUES (?, ?)').run(moduleId, lessonId);
    return { bookmarked: true };
  }
});

ipcMain.handle('db:getBookmarks', () => {
  initDatabase();
  return db!.prepare('SELECT * FROM bookmarks ORDER BY created_at DESC').all();
});

ipcMain.handle('db:isBookmarked', (_, moduleId: number, lessonId: string) => {
  initDatabase();
  const row = db!.prepare('SELECT id FROM bookmarks WHERE module_id = ? AND lesson_id = ?').get(moduleId, lessonId);
  return !!row;
});

// Settings
ipcMain.handle('db:getSetting', (_, key: string) => {
  initDatabase();
  const row = db!.prepare('SELECT value FROM settings WHERE key = ?').get(key) as any;
  return row?.value || null;
});

ipcMain.handle('db:setSetting', (_, key: string, value: string) => {
  initDatabase();
  const existing = db!.prepare('SELECT key FROM settings WHERE key = ?').get(key) as any;
  if (existing) {
    db!.prepare('UPDATE settings SET value = ? WHERE key = ?').run(value, key);
  } else {
    db!.prepare('INSERT INTO settings (key, value) VALUES (?, ?)').run(key, value);
  }
  return { success: true };
});

// Achievements
ipcMain.handle('db:unlockAchievement', (_, achievementId: string) => {
  initDatabase();
  try {
    db!.prepare('INSERT INTO achievements (achievement_id) VALUES (?)').run(achievementId);
    return { success: true, newlyUnlocked: true };
  } catch {
    return { success: true, newlyUnlocked: false };
  }
});

ipcMain.handle('db:getAchievements', () => {
  initDatabase();
  return db!.prepare('SELECT * FROM achievements ORDER BY unlocked_at DESC').all();
});

// User stats
ipcMain.handle('db:getUserStats', () => {
  initDatabase();
  return db!.prepare('SELECT * FROM user_points WHERE id = 1').get() as any;
});

// Export/Import
ipcMain.handle('app:exportData', async () => {
  initDatabase();
  const data = {
    progress: db!.prepare('SELECT * FROM progress').all(),
    quizResults: db!.prepare('SELECT * FROM quiz_results').all(),
    notes: db!.prepare('SELECT * FROM notes').all(),
    bookmarks: db!.prepare('SELECT * FROM bookmarks').all(),
    achievements: db!.prepare('SELECT * FROM achievements').all(),
    settings: db!.prepare('SELECT * FROM settings').all(),
    userPoints: db!.prepare('SELECT * FROM user_points').all(),
    exportedAt: new Date().toISOString(),
  };

  const result = await dialog.showSaveDialog(mainWindow!, {
    title: 'Eksportuj dane',
    defaultPath: 'playwright-learning-backup.json',
    filters: [{ name: 'JSON', extensions: ['json'] }],
  });

  if (!result.canceled && result.filePath) {
    const fs = require('fs');
    fs.writeFileSync(result.filePath, JSON.stringify(data, null, 2), 'utf-8');
    return { success: true, path: result.filePath };
  }
  return { success: false };
});

ipcMain.handle('app:importData', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    title: 'Importuj dane',
    filters: [{ name: 'JSON', extensions: ['json'] }],
    properties: ['openFile'],
  });

  if (!result.canceled && result.filePaths[0]) {
    const fs = require('fs');
    const raw = fs.readFileSync(result.filePaths[0], 'utf-8');
    const data = JSON.parse(raw);

    initDatabase();

    const insertProgress = db!.prepare(
      'INSERT OR REPLACE INTO progress (module_id, lesson_id, completed, score, time_spent, last_accessed) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const p of data.progress || []) {
      insertProgress.run(p.module_id, p.lesson_id, p.completed, p.score, p.time_spent, p.last_accessed);
    }

    const insertNotes = db!.prepare(
      'INSERT OR REPLACE INTO notes (module_id, lesson_id, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?)'
    );
    for (const n of data.notes || []) {
      insertNotes.run(n.module_id, n.lesson_id, n.content, n.created_at, n.updated_at);
    }

    return { success: true };
  }
  return { success: false };
});

// External links
ipcMain.handle('app:openExternal', (_, url: string) => {
  shell.openExternal(url);
});

// ============ App Lifecycle ============

app.whenReady().then(() => {
  initDatabase();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (db) {
    db.close();
    db = null;
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (db) {
    db.close();
    db = null;
  }
});