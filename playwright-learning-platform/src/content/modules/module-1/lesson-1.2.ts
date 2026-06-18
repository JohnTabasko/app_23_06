import type { Lesson } from '../../../renderer/types';

export const lesson1_2: Lesson = {
  id: '1.2',
  moduleId: 1,
  title: 'Instalacja i konfiguracja środowiska',
  duration: '60 min',
  description: 'Zainstaluj Playwright, skonfiguruj TypeScript i przygotuj środowisko do pisania testów',
  order: 2,
  difficulty: 'beginner',
  tags: ['instalacja', 'konfiguracja', 'npm', 'typescript', 'vscode', 'troubleshooting'],
  content: {
    objective: `Po ukończeniu tej lekcji będziesz umiał:
- Zainstalować Playwright na różnych systemach operacyjnych
- Skonfigurować TypeScript do pracy z Playwright
- Skonfigurować VS Code do efektywnego pisania testów
- Zarządzać zmiennymi środowiskowymi
- Rozwiązywać typowe problemy z instalacją
- Aktualizować Playwright bezpiecznie`,

    theory: `# 1.2: Instalacja i konfiguracja środowiska

## Wymagania systemowe

### Node.js
- **Minimum**: Node.js 16+
- **Rekomendowane**: Node.js 18 LTS lub 20 LTS
- Sprawdź wersję: \`node --version\`

### RAM i dysk
| Scenariusz | RAM | Dysk |
|-----------|-----|------|
| Podstawowy (1 browser) | 2 GB | ~500 MB |
| Standard (3 browsery) | 4 GB | ~1.5 GB |
| CI/CD (headless) | 1 GB | ~500 MB |
| Z nagraniami/traces | 8 GB | ~5-10 GB |

### Zależności systemowe (Linux)
Ubuntu/Debian:
\`\`\`bash
sudo apt-get update
sudo apt-get install -y \\
  libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 \\
  libcups2 libdrm2 libdbus-1-3 libxkbcommon0 \\
  libxcomposite1 libxdamage1 libxfixes3 \\
  libxrandr2 libgbm1 libpango-1.0-0 \\
  libcairo2 libasound2 libatspi2.0-0
\`\`\`

## Metody instalacji

### Metoda 1: \`npm init playwright\` (rekomendowana)
\`\`\`bash
npm init playwright@latest
\`\`\`
Interaktywny setup zapyta o:
- Język (TypeScript/JavaScript)
- Folder na testy
- Czy dodać GitHub Actions workflow
- Czy zainstalować wszystkie przeglądarki

### Metoda 2: Instalacja ręczna
\`\`\`bash
# Instaluj Playwright Test
npm install -D @playwright/test

# Instaluj przeglądarki
npx playwright install

# Instaluj tylko Chromium
npx playwright install chromium
\`\`\`

### Metoda 3: Do istniejącego projektu
\`\`\`bash
npm install -D @playwright/test
npx playwright install --with-deps
\`\`\`

Flaga \`--with-deps\` instaluje zależności systemowe (Linux).

## TypeScript Setup

### tsconfig.json
\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@pages/*": ["./pages/*"],
      "@fixtures/*": ["./fixtures/*"],
      "@utils/*": ["./utils/*"]
    }
  },
  "include": ["**/*.ts"],
  "exclude": ["node_modules"]
}
\`\`\`

### Path aliases
\`\`\`typescript
// Zamiast:
import { LoginPage } from '../../../pages/login';

// Używasz:
import { LoginPage } from '@pages/login';
\`\`\`

## VS Code Integration

Zainstaluj rozszerzenie **Playwright Test for VS Code**:
- Test Explorer: przeglądaj i uruchamiaj testy z UI
- Debug: ustaw breakpointy bezpośrednio w edytorze
- Snippety: szybkie generowanie testów

### launch.json dla debugowania
\`\`\`json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Playwright: Debug Test",
      "type": "node",
      "request": "launch",
      "program": "\${workspaceFolder}/node_modules/.bin/playwright",
      "args": ["test", "\${file}"],
      "console": "integratedTerminal"
    }
  ]
}
\`\`\`

## Environment Setup

### .env files
\`\`\`bash
# .env
BASE_URL=https://dev.example.com
ADMIN_USER=admin@example.com
ADMIN_PASSWORD=secret123
\`\`\`

### Integracja z Playwright
\`\`\`typescript
import dotenv from 'dotenv';
dotenv.config();

const config: PlaywrightTestConfig = {
  use: {
    baseURL: process.env.BASE_URL,
  },
};
\`\`\`

> ⚠️ **Nigdy nie commituj .env plików!** Dodaj je do .gitignore.

## Troubleshooting

| Problem | Rozwiązanie |
|---------|------------|
| Browser download fails | Ustaw proxy: \`PLAYWRIGHT_DOWNLOAD_HOST\` |
| Brakujące zależności Linux | \`npx playwright install --with-deps\` |
| Permission denied (macOS) | \`sudo chown -R $(whoami) ~/Library/Caches/ms-playwright\` |
| Port zajęty | Zmień port w \`webServer\` config |
| Antivirus blokuje | Dodaj wyjątek dla folderu cache przeglądarek |

## Updates i maintenance

\`\`\`bash
# Sprawdź dostępne aktualizacje
npm outdated @playwright/test

# Aktualizuj
npm install -D @playwright/test@latest
npx playwright install

# Sprawdź zainstalowane wersje
npx playwright --version
\`\`\``,

    codeExamples: [
      `// Konfiguracja .env z dotenv
// .env
BASE_URL=https://example.com
USER_EMAIL=test@example.com
USER_PASSWORD=Test123!

// playwright.config.ts
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// ładuj .env zależnie od środowiska
const envFile = process.env.TEST_ENV 
  ? \`.env.\${process.env.TEST_ENV}\` 
  : '.env';
dotenv.config({ path: path.resolve(__dirname, envFile) });

export default defineConfig({
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});`,
      `// Przykład: Używanie zmiennych środowiskowych w testach
import { test, expect } from '@playwright/test';

test('logowanie z danymi z .env', async ({ page }) => {
  const email = process.env.USER_EMAIL!;
  const password = process.env.USER_PASSWORD!;
  
  await page.goto('/login');
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');
  
  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('.welcome')).toContainText(email);
});`,
    ],

    exercises: [
      {
        id: 'ex-1.2-1',
        title: 'Zainstaluj Playwright przez npm init playwright',
        description: 'Uruchom \`npm init playwright@latest\` i przejdź przez interaktywny setup.',
        hints: ['Wybierz TypeScript', 'Nazwij folder testów "tests"', 'Zainstaluj wszystkie przeglądarki'],
      },
      {
        id: 'ex-1.2-2',
        title: 'Skonfiguruj TypeScript z path aliases',
        description: 'Dodaj \`@pages\`, \`@fixtures\` i \`@utils\` jako path aliases w tsconfig.json.',
        startingCode: `// tsconfig.json - dodaj sekcję paths:
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      // TODO: Dodaj swoje aliases
    }
  }
}`,
      },
      {
        id: 'ex-1.2-3',
        title: 'Skonfiguruj VS Code do debugowania testów',
        description: 'Stwórz \`.vscode/launch.json\` z konfiguracją do debugowania Playwright testów.',
      },
      {
        id: 'ex-1.2-4',
        title: 'Stwórz pliki .env dla 3 środowisk',
        description: 'Stwórz \`.env.dev\`, \`.env.staging\`, \`.env.prod\` z różnymi \`BASE_URL\`.',
        startingCode: `# .env.dev
BASE_URL=https://dev.example.com

# .env.staging  
BASE_URL=https://staging.example.com

# .env.prod
BASE_URL=https://example.com`,
      },
      {
        id: 'ex-1.2-5',
        title: 'Zainstaluj tylko Chromium',
        description: 'Wykonaj czystą instalację Playwright tylko z Chromium browser.',
        hints: ['Użyj: npx playwright install chromium'],
      },
    ],

    quiz: [
      {
        id: 'q1.2-1',
        question: 'Jaka jest minimalna wersja Node.js dla Playwright?',
        options: ['Node.js 12', 'Node.js 14', 'Node.js 16', 'Node.js 20'],
        correctAnswer: 2,
      },
      {
        id: 'q1.2-2',
        question: 'Czym różni się \`npm init playwright\` od \`npm install @playwright/test\`?',
        options: [
          'Nie ma różnicy',
          '\`npm init playwright\` przeprowadza interaktywny setup, instaluje przeglądarki i tworzy pliki konfiguracyjne, podczas gdy \`npm install\` instaluje tylko pakiet',
          '\`npm init playwright\` jest szybsze',
          '\`npm install @playwright/test\` instaluje też przeglądarki',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-3',
        question: 'Do czego służy flaga \`--with-deps\`?',
        options: [
          'Instaluje zależności systemowe potrzebne przeglądarkom (głównie Linux)',
          'Instaluje dodatkowe pakiety npm',
          'Instaluje wszystkie przeglądarki',
          'Dodaje GitHub Actions workflow',
        ],
        correctAnswer: 0,
      },
      {
        id: 'q1.2-4',
        question: 'Gdzie Playwright przechowuje pobrane przeglądarki?',
        options: [
          'W node_modules',
          'W domyślnym cache (\`~/Library/Caches/ms-playwright\` na macOS, \`%USERPROFILE%/AppData/Local/ms-playwright\` na Windows)',
          'W folderze projektu',
          'W /usr/local/bin',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-5',
        question: 'Jak zainstalować tylko jeden konkretny browser?',
        options: [
          'Nie da się - zawsze instalują się wszystkie',
          '\`npx playwright install chromium\` (lub firefox, webkit)',
          '\`npm install --browser=chromium\`',
          'Trzeba edytować plik konfiguracyjny przed instalacją',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-6',
        question: 'Co to jest path alias w TypeScript?',
        options: [
          'Alternatywna nazwa dla pliku',
          'Krótka ścieżka importu zamiast długich ścieżek względnych (np. \`@pages/login\` zamiast \`../../../pages/login\`)',
          'Nazwa zmiennej środowiskowej',
          'Skrót do node_modules',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-7',
        question: 'Jak sprawdzić zainstalowane wersje przeglądarek Playwright?',
        options: [
          'Sprawdzając w package.json',
          '\`npx playwright --version\`',
          'Nie da się sprawdzić',
          'Otwierając każdą przeglądarkę ręcznie',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-8',
        question: 'Co zrobić gdy browser download zawiedzie?',
        options: [
          'Zainstalować przeglądarkę ręcznie',
          'Użyć flagi \`PLAYWRIGHT_DOWNLOAD_HOST\` do ustawienia mirrora lub skonfigurować proxy',
          'Zrezygnować z Playwright',
          'Zainstalować starszą wersję',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-9',
        question: 'Jak zaktualizować przeglądarki bez aktualizacji Playwright?',
        options: [
          'Nie da się - musisz zaktualizować cały Playwright',
          '\`npx playwright install\` - pobierze najnowsze kompatybilne wersje przeglądarek',
          '\`npm update browsers\`',
          'Usuń i zainstaluj Playwright ponownie',
        ],
        correctAnswer: 1,
      },
      {
        id: 'q1.2-10',
        question: 'Dlaczego .env pliki powinny być w .gitignore?',
        options: [
          'Są za duże dla git',
          'Mogą zawierać sekrety (hasła, klucze API) których nie powinno być w repozytorium',
          'Git nie obsługuje plików .env',
          'Spowalniają działanie git',
        ],
        correctAnswer: 1,
      },
    ],

    references: [
      {
        title: 'Playwright Installation Guide',
        url: 'https://playwright.dev/docs/intro',
        description: 'Oficjalny przewodnik instalacji',
      },
      {
        title: 'Playwright Browsers',
        url: 'https://playwright.dev/docs/browsers',
        description: 'Zarządzanie przeglądarkami w Playwright',
      },
      {
        title: 'VS Code Extension for Playwright',
        url: 'https://playwright.dev/docs/getting-started-vscode',
        description: 'Konfiguracja VS Code z Playwright',
      },
      {
        title: 'Node.js Download',
        url: 'https://nodejs.org/',
        description: 'Pobierz Node.js',
      },
    ],

    tipsAndTricks: [
      '💡 Używaj \`npx playwright install --with-deps\` na Linux - unikniesz problemów z brakującymi bibliotekami.',
      '💡 Na macOS z Apple Silicon (M1/M2/M3) Playwright działa natywnie, bez Rosetty.',
      '💡 W CI/CD używaj tylko jednej przeglądarki (\`chromium\`) - reszta to strata czasu i miejsca.',
      '💡 Path aliases oszczędzają refactoringu - zmiana struktury folderów nie wymaga zmiany wszystkich importów.',
      '💡 Trzymaj \`.env.example\` w repo jako szablon bez prawdziwych wartości.',
      '🔧 Gdy aktualizujesz Playwright, zawsze uruchom \`npx playwright install\` ponownie - przeglądarki też mogą wymagać aktualizacji.',
    ],

    commonMistakes: [
      {
        mistake: 'Instalowanie Playwright globalnie (\`npm install -g\`)',
        solution: 'Zawsze instaluj Playwright jako devDependency w projekcie (\`npm install -D\`). Globalna instalacja powoduje problemy z wersjami między projektami.',
      },
      {
        mistake: 'Zapominanie o \`--with-deps\` na Linux w CI/CD',
        solution: 'W Docker i CI/CD zawsze używaj \`npx playwright install --with-deps chromium\`. Bez tego testy będą failować na brakujących bibliotekach systemowych.',
      },
      {
        mistake: 'Używanie \`process.env\` bez fallbacku',
        solution: 'Zawsze dawaj domyślne wartości dla zmiennych środowiskowych: \`process.env.BASE_URL || "http://localhost:3000"\`.',
      },
    ],
  },
};