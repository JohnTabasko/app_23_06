# 🎭 Playwright Learning Platform

Kompleksowa aplikacja desktopowa do nauki Playwright 1.60 z TypeScript.

## 🚀 Szybki start

```bash
# Instalacja zależności
npm install

# Development
npm run dev

# Build
npm run build

# Package do dystrybucji
npm run package
```

## 📊 Stan projektu

| Element | Status |
|---------|--------|
| TypeScript (main) | ✅ Kompiluje się |
| TypeScript (renderer) | ✅ Kompiluje się |
| Vite build | ✅ Buduje się (7.9s) |
| Linie kodu | 5,690+ |
| Moduł 1 | ✅ 5 lekcji |

## 📚 Moduł 1: Wprowadzenie i Setup (8-10h)

- ✅ **Lekcja 1.1** (45 min): Czym jest Playwright? — Historia, architektura, porównanie z konkurencją, browser engines
- ✅ **Lekcja 1.2** (60 min): Instalacja i konfiguracja — Node.js, npm/yarn/pnpm, VS Code, TypeScript, troubleshooting
- ✅ **Lekcja 1.3** (90 min): Struktura projektu — Foldery, naming conventions, organization strategies, POM
- ✅ **Lekcja 1.4** (120 min): Konfiguracja playwright.config.ts — Timeouty, projects, reportery, webServer, performance
- ✅ **Lekcja 1.5** (60 min): Pierwszy test — Anatomia testu, assertions, debugowanie, hooks

Każda lekcja zawiera:
- 🎯 Cel lekcji
- 📖 Teorię z code snippets (TypeScript)
- 💻 Przykładowy kod
- 🏋️ Ćwiczenia praktyczne
- 📝 Quiz (10-15 pytań z wyjaśnieniami)
- 📚 Referencje do dokumentacji
- 💡 Tips & Tricks
- ⚠️ Common mistakes

## 🎯 Funkcje aplikacji

| Funkcja | Opis |
|---------|------|
| 📖 Teoria | Markdown z syntax highlighting |
| 🏋️ Ćwiczenia | Monaco Editor z live preview |
| 📝 Quizy | Punktacja, śledzenie postępów |
| 🎮 Playground | Eksperymentuj z kodem Playwright |
| 🔖 Zakładki | Zapisz ulubione lekcje |
| ✍️ Notatki | Osobiste notatki per lekcja |
| 🏆 Osiągnięcia | Gamifikacja z 10 achievementami |
| 🔍 Wyszukiwanie | Globalne fuzzy search (Ctrl+K) |
| 🌗 Dark/Light | Przełącznik trybu |
| 💾 Export/Import | Backup danych JSON |
| 📊 Progress | Wizualny tracker postępów |

## 🛠️ Stack technologiczny

| Technologia | Zastosowanie |
|------------|--------------|
| Electron 31 | Desktop app framework |
| React 18 | UI framework |
| TypeScript 5.5 | Type-safe code |
| Tailwind CSS 3.4 | Styling |
| Monaco Editor 0.50 | Code editor |
| Zustand 4.5 | State management |
| SQLite (better-sqlite3) | Progress database |
| React Markdown | Content rendering |
| Radix UI | Accessible components |
| Fuse.js | Fuzzy search |
| Vite 5.3 | Build tool |

## 🏗️ Struktura projektu

```
src/
├── main/              # Electron main process
│   ├── main.ts        # Główny proces, IPC handlers, SQLite
│   └── preload.ts     # Context bridge
├── renderer/          # React frontend
│   ├── App.tsx        # Root component
│   ├── types.ts       # TypeScript types
│   ├── components/    # 10 komponentów UI
│   ├── stores/        # Zustand store
│   ├── lib/           # Utilities
│   └── styles/        # Tailwind CSS
└── content/           # Treści edukacyjne
    └── modules/
        └── module-1/  # 5 lekcji modułu 1
```

## 📄 Licencja

MIT
